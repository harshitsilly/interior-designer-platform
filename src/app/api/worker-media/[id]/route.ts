import { prisma } from "@/lib/prisma";
import { workerBucket, workerStorage } from "@/lib/worker-media";
import { jsonError, requireSessionUser } from "@/app/api/_utils";

export async function GET(request: Request, {params}:{params:Promise<{id:string}>}) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  const {id} = await params;
  const match = /^([a-f0-9]{64})-(photo|voice)$/.exec(id);
  if (!match || session.user.role !== "CONTRACTOR") return jsonError("Attachment not found",404);
  const item = await prisma.progressUpdate.findFirst({
    where:{id:"issue-media-"+id,project:{contractorId:session.user.id}},
    select:{mediaUrl:true},
  });
  const hash = new URL(request.url).searchParams.get("v");
  if (!hash || !/^[a-f0-9]{64}$/.test(hash) || item?.mediaUrl !== "/api/worker-media/"+id+"?v="+hash)
    return jsonError("Attachment not found",404);
  const {data,error} = await workerStorage().from(workerBucket).download(match[1]+"/"+match[2]+"-"+hash);
  if (error || !data) return jsonError("Attachment unavailable",404);
  return new Response(data,{headers:{"Content-Type":data.type||"application/octet-stream","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
}
