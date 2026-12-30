import { getWorkspace } from "./workspace";
import { enabled } from "./plans";
export async function canDesign(owner: string) {
  return !!enabled(await getWorkspace(owner))?.design;
}
