// The walk mesh is derived only for presentation. Rooms and quotes stay unchanged.
// All distances are in mm. Here y is the plan axis that becomes WebGL z.
function walkLayout(rooms) {
 const radius=155;
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
 const along=(e,u,v=0)=>({x:e.X+u*e.ux+v*e.nx,y:e.Y+u*e.uy+v*e.ny});
 const spaces=[],links=[],candidates=[];
 let next=0;
 for(const [i,r] of rooms.entries()){
  const positioned=Number.isFinite(r.x)&&Number.isFinite(r.y);
  let x=positioned?r.x:next,y=positioned?r.y:0;
  let isolated=!positioned;
  if(spaces.some(s=>s.x===x&&s.y===y)){
   x=next;isolated=true
  }
  next=Math.max(next,x+r.width+1000);
  const edges=envelope(r,rooms);
  for(const e of edges){
   e.X=x+e.x;e.Y=y+e.y;e.cuts=[];
   // Only an actual connection may create a passable opening.
   for(const p of e.parts)if(p.kind==='slider')p.kind='wall';
  }
  const blocks=r.items.filter(t=>(t.mountHeight??(/Light$|^ledStrip$/.test(t.type)?2000:0))<1730&&t.h>45)
    .map(t=>({x:x+t.x,y:y+t.y,w:t.w,h:t.d}));
  spaces.push({r,x,y,i,isolated,edges,blocks,doors:[],walls:[],group:i});
 }
 const bounds={l:Math.min(...spaces.map(s=>s.x)),t:Math.min(...spaces.map(s=>s.y)),
  r:Math.max(...spaces.map(s=>s.x+s.r.width)),b:Math.max(...spaces.map(s=>s.y+s.r.depth))};
 function within(s,x,y){
  if(x<s.x||x>s.x+s.r.width||y<s.y||y>s.y+s.r.depth)return false;
  let inside=false;
  for(const e of s.edges)if((e.Y>y)!==(e.Y+e.uy*e.len>y)&&x<e.X+(y-e.Y)*e.ux/e.uy)inside=!inside;
  return inside
 }
 function clearItems(s,x,y,pad){
  return !s.blocks.some(b=>x>b.x-pad&&x<b.x+b.w+pad&&y>b.y-pad&&y<b.y+b.h+pad)
 }
 function clearEntry(s,e,u){
  for(const depth of [12,205,363]){
   const p=along(e,u,-depth);
   if(!within(s,p.x,p.y)||!clearItems(s,p.x,p.y,radius+8))return false
  }
  return true
 }
 // Doors from the plan take priority. In their absence connect adjacent
 // spaces conservatively, through a clear span shared by opposing walls.
 function match(a,b,e,f){
  if(e.nx*f.nx+e.ny*f.ny>-.99999)return;
  const dx=f.X-e.X,dy=f.Y-e.Y,gap=dx*e.nx+dy*e.ny;
  if(gap< -1||gap>330)return;
  const base=dx*e.ux+dy*e.uy,dir=e.ux*f.ux+e.uy*f.uy;
  const end=base+dir*f.len,lo=Math.max(0,Math.min(base,end)),hi=Math.min(e.len,Math.max(base,end));
  if(hi-lo<440)return;
  const outside=isBalcony(a.r)||isBalcony(b.r);
  const add=(l,h,inferred,rank)=>{
   if(h-l<420)return;
   const u=(l+h)*.5;
   const L=(l-base)/dir,R=(h-base)/dir;
   candidates.push({a,b,e,f,lo:l,hi:h,otherLo:Math.min(L,R),otherHi:Math.max(L,R),
    outside,gap:Math.max(0,gap),inferred,rank,center:along(e,u,gap/2)})
  };
  const spans=(edge,origin,sign)=>edge.explicit.map(o=>{
   const u=origin+o.offset*sign,v=u+sign*o.width;
   return {lo:Math.max(lo,Math.min(u,v)),hi:Math.min(hi,Math.max(u,v)),kind:o.kind}
  }).filter(o=>o.hi>o.lo);
  const A=spans(e,0,1),B=spans(f,base,dir);
  if(A.length||B.length){
   const full=[{lo,hi,kind:'door'}];
   for(const p of A.length?A:full)for(const q of B.length?B:full){
    if(p.kind==='door'&&q.kind==='door')add(Math.max(p.lo,q.lo),Math.min(p.hi,q.hi),false,0)
   }
   return
  }
  if(hi-lo<620)return;
  const pair=[a.r.kind,b.r.kind],has=k=>pair.includes(k);
  if(outside){
   const deck=isBalcony(a.r)?a.r:b.r;
   if(has('bath')||has('dressing')||(/kitchen|service|utility/i.test(deck.name)&&!has('kitchen')))return
  }else{
   if(has('bath')&&(has('kitchen')||pair.every(k=>k==='bath')))return;
   if(pair.every(k=>k==='bedroom')||has('bedroom')&&has('kitchen'))return;
  }
  const rank=outside?6:has('dressing')&&!has('bath')?1:has('living')||has('passage')?2:has('bath')?4:3;
  const width=Math.min(hi-lo-50,outside?2020:has('kitchen')?1300:895);
  let best=null;
  const steps=Math.ceil((hi-lo-520)/38);
  for(let j=0;j<=steps;j++){
   const u=lo+260+j*(hi-lo-520)/steps;
   if(!clearEntry(a,e,u)||!clearEntry(b,f,(u-base)/dir))continue;
   const w=Math.min(width,2*Math.min(u-lo-18,hi-u-18));
   const score=w-0.26*Math.abs(u-(lo+hi)*.5);
   if(!best||score>best.score)best={score,u,w}
  }
  if(best)add(best.u-best.w/2,best.u+best.w/2,true,rank+gap/5000-best.w/10000)
 }
 for(const a of spaces)for(const b of spaces){
  if(a.i>=b.i||a.isolated||b.isolated||isBalcony(a.r)&&isBalcony(b.r))continue;
  if(a.x+a.r.width+330<b.x||b.x+b.r.width+330<a.x||a.y+a.r.depth+330<b.y||b.y+b.r.depth+330<a.y)continue;
  for(const e of a.edges)for(const f of b.edges)match(a,b,e,f)
 }
 for(const link of candidates.sort((p,q)=>p.rank-q.rank)){
  const {a,b,e,f,lo,hi,otherLo,otherHi,inferred,outside}=link;
  if(inferred&&((a.group===b.group&&!outside)||a.doors.some(l=>l.a===a&&l.b===b)))continue;
  if(e.cuts.some(p=>p.hi>lo&&p.lo<hi)||f.cuts.some(p=>p.hi>otherLo&&p.lo<otherHi))continue;
  e.cuts.push({lo,hi,link});f.cuts.push({lo:otherLo,hi:otherHi,link});
  a.doors.push(link);b.doors.push(link);links.push(link);
  const old=b.group;for(const s of spaces)if(s.group===old)s.group=a.group
 }
 for(const s of spaces)for(const e of s.edges){
  const parts=[];
  function slice(l,h){
   for(const p of e.parts){
    const lo=Math.max(l,p.lo),hi=Math.min(h,p.hi);
    if(hi-lo<.1)continue;
    const kind=p.kind==='door'?'closed':p.kind;
    const prev=parts.at(-1);
    if(prev&&prev.kind===kind&&kind==='wall')prev.hi=hi;
    else parts.push({lo,hi,kind});
   }
   if(h>l)s.walls.push({e,lo:l,hi:h})
  }
  let pos=0;
  for(const cut of e.cuts.sort((p,q)=>p.lo-q.lo)){
   slice(pos,cut.lo);parts.push({...cut,kind:'passage'});pos=cut.hi
  }
  slice(pos,e.len);e.parts=parts
 }
 const roomAt=(x,y)=>spaces.find(s=>within(s,x,y));
 function valid(x,y){
  let s=roomAt(x,y);
  // The short threshold between two outlines belongs to both rooms.
  if(!s)for(const {a,b,e,lo,hi,gap} of links){
   const u=(x-e.X)*e.ux+(y-e.Y)*e.uy,v=(x-e.X)*e.nx+(y-e.Y)*e.ny;
   if(u>=lo&&u<=hi&&v>=-.01&&v<=gap+.01){s=v<gap/2?a:b;break}
  }
  if(!s)return null;
  for(const near of spaces){
   if(x<near.x-radius||x>near.x+near.r.width+radius||y<near.y-radius||y>near.y+near.r.depth+radius)continue;
   if(!clearItems(near,x,y,radius))return null;
   for(const {e,lo,hi} of near.walls){
    const dx=x-e.X,dy=y-e.Y,u=clamp(dx*e.ux+dy*e.uy,lo,hi);
    if((dx-u*e.ux)**2+(dy-u*e.uy)**2<radius**2)return null
   }
  }
  return s
 }
 function straight(p,q){
  const n=Math.max(1,Math.ceil(dist(p,q)/39));
  for(let j=1;j<=n;j++)if(!valid(p.x+(q.x-p.x)*j/n,p.y+(q.y-p.y)*j/n))return false;
  return true
 }
 function step(p,dx,dy){
  const n=Math.ceil(Math.hypot(dx,dy)/39);
  for(let j=0;j<n;j++){
   const x=p.x+dx/n,y=p.y+dy/n;
   if(valid(x,y)){p.x=x;p.y=y}
   else if(valid(x,p.y))p.x=x;
   else if(valid(p.x,y))p.y=y
  }
  return valid(p.x,p.y)
 }
 function entry(s,near){
  if(near&&valid(near.x,near.y)===s)return {...near};
  const focal=s.r.items.find(t=>['sofa','queen','island','sink','vanityMirror','mirrorDresser'].includes(t.type));
  let target={x:s.x+(focal?focal.x+focal.w/2:s.r.width/2),y:s.y+(focal?focal.y+focal.d/2:s.r.depth/2)};
  const edge=isBalcony(s.r)&&outlook(s.edges);
  if(edge)target={x:s.x+edge.cx+edge.nx*1400,y:s.y+edge.cy+edge.ny*1400};
  let best=-Infinity,p;
  for(let i=1;i<24;i++)for(let j=1;j<24;j++){
   const x=s.x+i*s.r.width/24,y=s.y+j*s.r.depth/24;
   if(valid(x,y)!==s||!within(s,x,y))continue;
   const aim=Math.atan2(target.x-x,y-target.y),d=dist({x,y},target);
   const visibility=clearSight(s.edges,x-s.x,y-s.y,target.x-s.x,target.y-s.y)||edge;
   const distance=Math.min(s.r.width,s.r.depth)*.54;
   const score=near?-dist({x,y},near):(visibility?1e4:0)-Math.abs(d-distance)-Math.abs(x-s.x-s.r.width/2)*.25+
     (clearItems(s,x,y,340)?250:0)+Math.min(i,j,24-i,24-j)*22;
   if(score>best){best=score;p={x,y,yaw:near?.yaw??aim,pitch:near?.pitch??-.14}}
  }
  return p
 }
 // Search the free area on demand, then remove unnecessary bends. Every
 // segment of the finished path uses the same test as manual movement.
 function path(p,q){
  const src=valid(p.x,p.y),dest=valid(q.x,q.y);
  if(!src||!dest||src.group!==dest.group)return null;
  if(straight(p,q))return [q];
  const queue=[{x:p.x,y:p.y,i:0,j:0}],seen=new Set([0]);
  for(let n=0;n<queue.length&&n<26000;n++){
   const a=queue[n];
   if(dist(a,q)<170&&straight(a,q)){
    const points=[q];for(let v=a;v;v=v.prev)points.push(v);
    const route=[];
    for(let i=points.length-1;i>0;){
     let j=0;while(j<i-1&&!straight(points[i],points[j]))j++;
     route.push({x:points[j].x,y:points[j].y});i=j
    }
    return route
   }
   for(const [di,dj] of [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
    const i=a.i+di,j=a.j+dj,k=i*100000+j;
    if(seen.has(k))continue;
    const next={i,j,x:p.x+i*85,y:p.y+j*85,prev:a};
    if(!valid(next.x,next.y)){seen.add(k);continue}
    if(straight(a,next)){queue.push(next);seen.add(k)}
   }
  }
  return null
 }
 return {spaces,links,bounds,roomAt,valid,entry,step,path,straight,along}
}
