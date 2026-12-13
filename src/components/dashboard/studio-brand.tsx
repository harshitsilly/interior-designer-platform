import { PanelsTopLeft } from "lucide-react";

export function StudioBrand() {
  return <div className="inline-flex items-center gap-3">
    <span className="grid size-11 place-items-center rounded-xl bg-amber-200 text-emerald-950"><PanelsTopLeft size={24} aria-hidden="true" /></span>
    <span className="font-serif text-2xl tracking-tight">Interior Studio</span>
  </div>;
}
