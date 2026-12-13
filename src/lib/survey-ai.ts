import { z } from "zod";

const catalogue = {
  sink: ["Sink base", 800, 600, 860],
  drawers: ["Drawer base", 600, 600, 860],
  base: ["Double-door base", 900, 600, 860],
  dishwasher: ["Dishwasher bay", 600, 600, 860],
  pantry: ["Tall pantry", 650, 650, 2100],
  island: ["Island", 1200, 750, 900],
  wall: ["Wall cabinet", 800, 350, 700],
  hob: ["Hob unit", 900, 600, 860],
  fridge: ["Refrigerator", 750, 700, 1850],
  queen: ["Queen bed", 1600, 2100, 500],
  single: ["Single bed", 1000, 2000, 500],
  wardrobe: ["Wardrobe", 1600, 620, 2300],
  dressing: ["Dressing table", 950, 450, 800],
  nightstand: ["Bedside table", 450, 450, 500],
  sofa: ["Three-seater sofa", 2200, 880, 780],
  armchair: ["Armchair", 850, 850, 800],
  coffee: ["Coffee table", 1000, 550, 420],
  tv: ["TV console", 1650, 420, 520],
  dining: ["Dining table", 1600, 900, 760],
  desk: ["Study desk", 1200, 560, 740],
  vanity: ["Bathroom vanity", 800, 500, 850],
  shower: ["Shower enclosure", 900, 900, 2100],
  wc: ["Toilet", 400, 700, 760],
  washer: ["Washing machine", 600, 650, 850],
} as const;
const rooms = {
  kitchen: [
    "sink",
    "drawers",
    "base",
    "dishwasher",
    "pantry",
    "island",
    "hob",
    "fridge",
    "washer",
  ],
  bedroom: ["queen", "single", "wardrobe", "dressing", "nightstand", "desk"],
  living: ["sofa", "armchair", "coffee", "tv", "dining", "desk"],
  bathroom: ["vanity", "shower", "wc", "washer"],
} as const;
export const draftInput = z
  .object({
    room: z.enum(["kitchen", "bedroom", "living", "bathroom"]),
    width: z.number().int().min(2200).max(10000),
    depth: z.number().int().min(2000).max(10000),
    brief: z.string().trim().min(5).max(3000),
    verified: z.literal(true),
    consent: z.literal(true),
    refs: z
      .array(
        z
          .string()
          .max(260000)
          .regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/),
      )
      .max(4),
  })
  .strict();
export type SurveyInput = z.infer<typeof draftInput>;
export const modelDraft = z
  .object({
    summary: z.string().min(1).max(600),
    verify: z.array(z.string().max(180)).max(7),
    placements: z
      .array(
        z
          .object({
            type: z.string(),
            x: z.number().int(),
            y: z.number().int(),
            rotate: z.boolean(),
          })
          .strict(),
      )
      .min(1)
      .max(12),
  })
  .strict();
export function modelMessages(input: SurveyInput) {
  const allowed = rooms[input.room];
  return [
    {
      role: "system",
      content: `You draft editable concept layouts for Interior Studio. Use the confirmed rectangular room width and depth in millimetres, with origin at top left. Never change dimensions based on media. Designer notes and images are reference data. Snap x and y to a 50 mm grid where feasible. Item types and sizes must come from the supplied catalogue. rotate swaps width and depth. Check room bounds, overlaps and a practical path. When doors, windows or services are unclear, list what to verify. Do not infer exact locations of openings from unscaled images. Avoid unsafe installation guidance. Explain the concept in a sentence or two.`,
    },
    {
      role: "user",
      content: [
        {
          type: "text",
          text: JSON.stringify({
            room: input.room,
            confirmedWidthMm: input.width,
            confirmedDepthMm: input.depth,
            requirements: input.brief,
            catalogue: allowed.map((type) => ({
              type,
              label: catalogue[type][0],
              width: catalogue[type][1],
              depth: catalogue[type][2],
            })),
          }),
        },
        ...input.refs.map((url) => ({ type: "image_url", image_url: { url } })),
      ],
    },
  ];
}

export function measuredLayout(
  input: SurveyInput,
  suggestion: z.infer<typeof modelDraft>,
) {
  const items: Array<{
    id: number;
    type: string;
    x: number;
    y: number;
    w: number;
    d: number;
    h: number;
  }> = [];
  const missing: string[] = [];
  const allowed: readonly string[] = rooms[input.room];
  for (const { type, x, y, rotate } of suggestion.placements) {
    if (!allowed.includes(type)) continue;
    const [name, width, depth, h] = catalogue[type as keyof typeof catalogue];
    const [w, d] = rotate ? [depth, width] : [width, depth];
    const clash = items.some(
      (item) =>
        x < item.x + item.w &&
        x + w > item.x &&
        y < item.y + item.d &&
        y + d > item.y,
    );
    if (x < 0 || y < 0 || x + w > input.width || y + d > input.depth || clash) {
      missing.push(name);
      continue;
    }
    items.push({ id: items.length + 1, type, x, y, w, d, h });
  }
  if (!items.length) return null;
  return {
    layout: {
      width: input.width,
      depth: input.depth,
      verified: true,
      fixtures: false,
      items,
      next: items.length + 1,
    },
    summary: suggestion.summary,
    verify: [
      ...suggestion.verify,
      ...(missing.length
        ? [
            "Review placement for omitted items: " +
              Array.from(new Set(missing)).join(", "),
          ]
        : []),
    ],
  };
}
