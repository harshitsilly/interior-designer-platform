const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");

function load(path, mocks = {}) {
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  new Function("exports", "require", source)(
    exports,
    (name) => mocks[name] ?? require(name),
  );
  return exports;
}
const user = {id:"owner", role:"CONTRACTOR"};
let query;
const prisma = {
  project: {
    findMany(args) { query=args.where; return []; },
    findFirst() { return {id:"p",contractorId:"owner"}; },
    update() { throw Error("Unexpected project update"); }
  },
  user: {
    findFirst() { return null; },
    findMany(args) { query=args.where; return []; }
  }
};
const mocks = {
  "@/lib/prisma": { prisma },
  "@/lib/auth": { getAuthSession:async()=>({user}) },
  "@/lib/worker-media": { workerStorage:()=>{ throw Error("Storage unexpectedly reached"); } }
};
const utils=load("src/app/api/_utils.ts", mocks);
mocks["@/app/api/_utils"]=utils;
const api=path=>load("src/app/api/"+path+"/route.ts", mocks);
const request={nextUrl:new URL("https://example.test/?contractorId=other")};
const params=Promise.resolve({projectId:"p"});
(async()=>{
  assert.equal(utils.apiErrorResponse(Error("ACTIVE_PROJECT_LIMIT")).status,409);
  assert.equal(api("users").GET().status,403);
  assert.equal(api("users/[userId]").DELETE().status,403);
  assert.equal((await api("projects").GET(request)).status,200);
  assert.deepEqual(query.AND,[{contractorId:"owner"}]);
  for(const body of [{clientUserId:"unrelated"},{contractorId:"other"}]){
    const response=await api("projects/[projectId]").PATCH({json:async()=>body},{params});
    assert.equal(response.status,403);
  }
  assert.equal((await api("labor").GET(request)).status,200);
  assert.deepEqual(query,utils.workspaceWorkers("owner"));
  assert.equal(query.OR[0].projectMemberships.some.project.contractorId,"owner");
  const media=api("upload");
  assert.equal((await media.GET({nextUrl:new URL("https://example.test/?media=bad")})).status,404);
  const form=new FormData();
  form.set("file",new File(["x"],"file.png",{type:"image/png"}));
  form.set("bucket","another-bucket");
  assert.equal((await media.POST({formData:async()=>form})).status,400);
  user.role="USER";
  assert.equal((await api("labor").GET(request)).status,403);
  assert.equal((await api("attendance").GET(request)).status,403);
  assert.deepEqual(utils.projectVisibilityWhere(user),{clientUserId:"owner"});
  user.role="LABOR";
  assert.equal(utils.projectVisibilityWhere(user).OR[0].members.some.role,"LABOR");
  console.log("Workspace role, project, limit and attachment tests passed");
})().catch(error=>{ console.error(error);process.exitCode=1; });
