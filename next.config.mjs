const gated = [
  "floor-plan.html",
  "walk.html",
  "survey-demo.html",
  "inspection.js",
  "studio.js",
  "material-catalogue.js",
];
/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "/api/studio-assets/*": gated.map((name) => "./public/" + name),
  },
  async rewrites() {
    return {
      beforeFiles: gated.map((name) => ({
        source: "/" + name,
        destination: "/api/studio-assets/" + name,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};
export default nextConfig;
