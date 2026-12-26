import { z } from "zod";
export const furnitureTypes=["sink","drawers","base","dishwasher","pantry","island","wall","hob","fridge","queen","single","wardrobe","dressing","nightstand","sofa","armchair","coffee","tv","dining","desk","vanity","shower","wc","washer","television","lamp","rangeHood","chair","diningSet","microwave","oven","microTall","ovenTower","wfh","mirrorDresser","mandir","shoes","crockery","custom","wallTv","mirror","glassWall","vanityMirror","panelLight","surfaceLight","ledStrip","coveLight","pendantLight"] as const;
export const finishSchema=z.enum(["laminate","wood","matte","gloss","glass","fabric"]);
export const materialRefSchema=z.object({label:z.string().trim().min(1).max(80),kind:z.enum(["Paint","Laminate","Flooring","Fabric","Countertop"]),color:z.string().regex(/^#[0-9a-fA-F]{6}$/),finish:finishSchema,brand:z.string().max(80).optional(),code:z.string().max(80).optional(),
 grain:z.enum(["vertical","horizontal"]).optional(),
 texture:z.enum(["warm","dark"]).optional(),
 rate:z.number().min(0).max(100000).optional(),
 photo:z.string().max(48000).regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/).optional()
}).strict();
export const surfacesSchema=z.object({balcony:z.enum(["open","upvc"]).optional(),wall:materialRefSchema.optional(),floor:materialRefSchema.optional()}).strict();
export const appearance={
 parts:z.object({front:materialRefSchema.optional(),side:materialRefSchema.optional(),loft:materialRefSchema.optional(),top:materialRefSchema.optional()}).strict().optional(),
 materialRef:materialRefSchema.optional(),mountHeight:z.number().int().min(0).max(3990).optional(),color:z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),finish:finishSchema.optional(),doors:z.number().int().min(0).max(6).optional(),facing:z.number().int().min(0).max(3).optional(),doorStyle:z.enum(["hinged","sliding"]).optional()};
export const itemSchema=z.object({id:z.number().int().positive().max(1000000),type:z.enum(furnitureTypes),x:z.number().int().min(0).max(20000),y:z.number().int().min(0).max(20000),w:z.number().int().min(200).max(4000),d:z.number().int().min(10).max(4000),h:z.number().int().min(10).max(2900),...appearance}).strict();
export const outlineSchema=z.array(z.object({x:z.number().int().min(0).max(10000),y:z.number().int().min(0).max(10000)}).strict()).min(3).max(30);
type Point={x:number;y:number};
const cross=(a:Point,b:Point,c:Point)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
const onSegment=(a:Point,b:Point,p:Point)=>cross(a,b,p)===0&&p.x>=Math.min(a.x,b.x)&&p.x<=Math.max(a.x,b.x)&&p.y>=Math.min(a.y,b.y)&&p.y<=Math.max(a.y,b.y);
const edges=(p:Point[])=>p.map((a,i)=>[a,p[(i+1)%p.length]] as const);
export function validOutline(p:Point[]|undefined,width:number,depth:number){
 if(!p)return true;if(p.some(v=>v.x<0||v.y<0||v.x>width||v.y>depth)||new Set(p.map(v=>v.x+","+v.y)).size!==p.length)return false;
 if(Math.abs(edges(p).reduce((s,[a,b])=>s+a.x*b.y-b.x*a.y,0))<200000)return false;
 const e=edges(p);
 return !e.some(([a,b],i)=>e.some(([c,d],j)=>Math.abs(i-j)>1&&!(i===0&&j===e.length-1)&&!(j===0&&i===e.length-1)&&((cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0)||onSegment(a,b,c)||onSegment(a,b,d)||onSegment(c,d,a)||onSegment(c,d,b))));
}
export function pointInside(p:Point[],x:number,y:number){let inside=false;for(const [a,b] of edges(p)){if(onSegment(a,b,{x,y}))return true;if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;}return inside;}
export function roomsOverlap(a:{x:number;y:number;width:number;depth:number;outline?:Point[]},b:{x:number;y:number;width:number;depth:number;outline?:Point[]}){
 if(a.x>=b.x+b.width||a.x+a.width<=b.x||a.y>=b.y+b.depth||a.y+a.depth<=b.y)return false;
 const global=(r:typeof a)=>(r.outline||[{x:0,y:0},{x:r.width,y:0},{x:r.width,y:r.depth},{x:0,y:r.depth}]).map(v=>({x:v.x+r.x,y:v.y+r.y}));
 const A=global(a),B=global(b);const strict=(p:Point[],v:Point)=>!edges(p).some(([x,y])=>onSegment(x,y,v))&&pointInside(p,v.x,v.y);
 return A.some(v=>strict(B,v))||B.some(v=>strict(A,v))||edges(A).some(([x,y])=>edges(B).some(([u,v])=>cross(x,y,u)*cross(x,y,v)<0&&cross(u,v,x)*cross(u,v,y)<0))||[...edges(A),...edges(B)].some(([x,y])=>{const v={x:(x.x+y.x)/2,y:(x.y+y.y)/2};return strict(A,v)&&strict(B,v);})||(!a.outline&&!b.outline);
}
export function fitsOutline(p:Point[]|undefined,i:{x:number;y:number;w:number;d:number}){if(!p)return true;return [[i.x,i.y],[i.x+i.w,i.y],[i.x,i.y+i.d],[i.x+i.w,i.y+i.d]].every(([x,y])=>pointInside(p,x,y))&&!p.some(v=>v.x>i.x&&v.x<i.x+i.w&&v.y>i.y&&v.y<i.y+i.d);}
export const openingSchema=z.object({kind:z.enum(["door","window"]),edge:z.number().int().min(0).max(29),offset:z.number().int().min(0).max(15000),width:z.number().int().min(300).max(10000)}).strict();
export const roomSchema=z.object({id:z.string().regex(/^[a-z0-9-]{1,40}$/),name:z.string().trim().min(1).max(80),kind:z.enum(["kitchen","bedroom","living","bath","balcony","dressing","other"]),x:z.number().int().min(0).max(25000),y:z.number().int().min(0).max(25000),width:z.number().int().min(1000).max(10000),depth:z.number().int().min(1000).max(10000),height:z.number().int().min(2100).max(4000),surfaces:surfacesSchema.optional(),openings:z.array(openingSchema).max(24).optional(),outline:outlineSchema.optional(),basis:z.enum(["drawing-label","estimated"]),notes:z.string().max(600),items:z.array(itemSchema).max(40)}).strict();
export const inspectionSchema=z.object({summary:z.string().max(2000),brief:z.string().max(5000),cautions:z.array(z.string().max(400)).max(12),rooms:z.array(roomSchema).min(1).max(20),source:z.enum(["ai","sample","reference"])}).strict().superRefine((v,ctx)=>{if(new Set(v.rooms.map(r=>r.id)).size!==v.rooms.length)ctx.addIssue({code:"custom",message:"Duplicate room IDs"});for(const room of v.rooms){if(!validOutline(room.outline,room.width,room.depth))ctx.addIssue({code:"custom",message:"Invalid room outline"});if(room.x+room.width>30000||room.y+room.depth>30000)ctx.addIssue({code:"custom",message:"Room outside flat bounds"});if(new Set(room.items.map(i=>i.id)).size!==room.items.length||room.items.some(i=>i.x+i.w>room.width||i.y+i.d>room.depth||(i.mountHeight!==undefined&&i.mountHeight+i.h>room.height)||!fitsOutline(room.outline,i)))ctx.addIssue({code:"custom",message:"Item outside room or duplicated"});}});
export type Inspection=z.infer<typeof inspectionSchema>;
