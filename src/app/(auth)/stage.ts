"use server";
import {createHmac} from "node:crypto";
import {hash} from "bcryptjs";
import {prisma} from "@/lib/prisma";
import {isStaging} from "@/lib/stage-mode";

export async function loadStage(){
 const key=process.env.NEXTAUTH_SECRET;
 if(!isStaging()||!key)throw Error("Unavailable");
 function fixture(role:"CONTRACTOR"|"LABOR"|"USER",name:string){
   const id="qa-stage-"+role.toLowerCase();
   const digest=(purpose:string)=>createHmac("sha256",key!).update("staging-login/v1/"+purpose+"/"+id).digest("hex");
   return {role,id,name,email:role.toLowerCase()+"-"+digest("address").slice(0,10)+"@staging.invalid",password:digest("password").slice(0,36)};
 }
 const accounts={CONTRACTOR:fixture("CONTRACTOR","Sample Studio"),LABOR:fixture("LABOR","Sample Worker"),USER:fixture("USER","Sample Client")};
 const rows=Object.values(accounts);
 const present=await prisma.user.findMany({where:{id:{in:rows.map(x=>x.id)}},select:{id:true,email:true,role:true}});
 if(!present.length){
   const data=await Promise.all(rows.map(async ({password,...u})=>({...u,passwordHash:await hash(password,10)})));
   await prisma.$transaction(async tx=>{
     const {CONTRACTOR:c,LABOR:w,USER:u}=accounts;
     const created=await tx.user.createMany({data,skipDuplicates:true});
     if(created.count!==3)throw Error("Retry");
     await tx.$executeRaw`INSERT INTO interior_ops.workspaces(owner_id,business,phone,plan,status) VALUES (${c.id},'Staging sample studio','','pro','legacy')`;
     const p=await tx.project.create({data:{name:"Sample 4 BHK · Noida",contractorId:c.id,clientUserId:u.id,status:"ACTIVE"}});
     await tx.projectMember.createMany({data:[w,u].map(x=>({projectId:p.id,userId:x.id,role:x.role}))});
     const base={projectId:p.id,createdById:c.id};
     const order=await tx.workOrder.create({data:{...base,title:"Bedroom wardrobe",description:"Install shelves and share a progress photo."}});
     await tx.laborAssignment.create({data:{projectId:p.id,assignedById:c.id,laborUserId:w.id,workOrderId:order.id}});
     await tx.estimate.create({data:{...base,title:"Wardrobe estimate",amount:45000,status:"SUBMITTED"}});
   },{timeout:15000});
 }else if(!rows.every(x=>present.some(y=>y.id===x.id&&y.role===x.role&&y.email===x.email)))throw Error("Check staging configuration");
 return accounts;
}