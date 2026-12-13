import { DemoWorkspace } from "./workspace";

export default async function Demo({searchParams}: {searchParams:Promise<{ role?: string }>}) {
  const { role } = await searchParams;
  return <DemoWorkspace role={role==="labour"||role==="client"?role:"contractor"} />;
}
