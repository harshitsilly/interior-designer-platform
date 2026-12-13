// Run from the project root with node tests/daily.cjs
const assert=require("node:assert/strict"),ts=require("typescript"),fs=require("node:fs")
const rows=new Map()
let role="LABOR", assigned=true
const tx={
 laborAssignment:{findFirst:async({where})=>{
 assert.equal(where.laborUserId,"worker")
 assert.equal(where.workOrderId,"doors")
 return assigned?{projectId:"site",workOrder:{projectId:"site"}}:null}},
 progressUpdate:{
 upsert:async({where,create,update})=>{rows.set(where.id,rows.has(where.id)?{...rows.get(where.id),...update}:create);return where},
 deleteMany:async({where})=>rows.delete(where.id),
 findMany:async({where,select})=>{
 assert.equal(where.project.clientUserId,"client")
 assert.equal(where.id.startsWith,"daily-")
 assert(!select.authorId&&!select.mediaUrl)
 return [...rows.values()].filter(r=>r.id.startsWith(where.id.startsWith)).map(r=>({message:r.message}))}
 }}
const mocks={
 "@/lib/prisma":{prisma:{...tx,$transaction:f=>f(tx)}},
 "@/app/api/_utils":{requireSessionUser:async()=>({ok:true,user:{role,id:role==="LABOR"?"worker":"client"}}),requireAnyRole:(u,list)=>list.includes(u.role)?null:403,jsonError:(_,code)=>code,jsonOk:x=>x,apiErrorResponse:e=>{if(e.name==="ZodError")return 400;throw e},parsePagination:()=>({skip:0,take:10})}
}
function load(file){
 const mod={}
 const js=ts.transpileModule(fs.readFileSync("src/"+file+".ts","utf8"),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText
 new Function("exports","require",js)(mod,k=>mocks[k]??require(k))
 return mod
}
const daily=mocks["./daily"]=mocks["@/lib/daily"]=load("lib/daily")
mocks["@/lib/daily-server"]=load("lib/daily-server")
const {POST}=load("app/api/daily/route"),{GET}=load("app/api/progress-updates/route")
const post=(extra={})=>POST({json:async()=>({day:daily.indiaDay(new Date()),order:"doors",area:"Kitchen",doors:2,status:"Paused",reason:"Materials needed",...extra})})
;(async()=>{
 assert.equal(daily.indiaDay(new Date("2026-12-13T18:31:00Z")),"2026-12-14")
 assert.equal(await post({day:"2000-01-01"}),409)
 assert.equal(await post({doors:-1}),400)
 assert.equal(await post({message:"private"}),400)
 assigned=false;assert.equal(await post(),403);assigned=true
 await post();await post();assert.equal(rows.size,2)
 role="USER";assert.equal(await post(),403)
 const result=await GET({nextUrl:new URL("https://example.org")})
 assert.deepEqual(result.items,[{message:"Kitchen · 2 cabinet doors fitted · Paused"}])
 role="LABOR";await post({doors:1,status:"Continuing"})
 assert.equal(rows.size,1);assert.match([...rows.values()][0].message,/1 cabinet door fitted · Continuing/)
 console.log("Daily reporting checks passed")
})()
