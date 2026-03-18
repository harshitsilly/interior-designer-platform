import { NextResponse } from "next/server";

import { getSessionDiagnostics } from "@/lib/auth";

export async function GET() {
  const diagnostics = await getSessionDiagnostics();
  return NextResponse.json({ data: diagnostics });
}
