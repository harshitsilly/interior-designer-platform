import { jsonError } from "@/app/api/_utils";

// Accounts are enrolled through project invitations only.
export function GET() {
  return jsonError("Use the Team page for project invitations.", 403);
}
export const POST = GET;
