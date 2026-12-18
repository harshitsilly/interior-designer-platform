import { NextResponse } from "next/server";
function moved() {
  const response = NextResponse.redirect(
    "https://interior-designer-platform.vercel.app/contractor/studio#ai",
    303,
  );
  for (const name of ["__Host-interior-router", "__Host-interior-flow"])
    response.cookies.set(name, "", {
      path: "/",
      secure: true,
      httpOnly: true,
      sameSite: "lax",
      maxAge: 0,
    });
  return response;
}
export async function GET() {
  return moved();
}
export async function POST() {
  return moved();
}
