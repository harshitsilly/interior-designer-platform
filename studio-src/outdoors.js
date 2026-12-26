// Flat geometry uses millimetres. Match facing, parallel edge spans across a
// wall-thickness gap. Coordinates are relative to the active room's edge.
function isBalcony(r){
 return r.kind==='balcony'||((!r.kind||r.kind==='other')&&/\b(?:balcony|balconies|verandah?)\b|बालकनी/i.test(r.name||''))
}
function perimeter(r){
 const p=r.outline||[{x:0,y:0},{x:r.width,y:0},{x:r.width,y:r.depth},{x:0,y:r.depth}];
 const sign=Math.sign(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a.x*b.y-b.x*a.y},0))||1;
 return p.map((a,i)=>{
  const b=p[(i+1)%p.length],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
  return {i,x:a.x,y:a.y,len,ux:dx/len,uy:dy/len,nx:sign*dy/len,ny:-sign*dx/len,sign}
 })
}
function envelope(r,rooms=[r]){
 const balcony=isBalcony(r),edges=perimeter(r);
 for(const e of edges){
  const spans=[];
  for(const other of rooms){
   if(other===r||isBalcony(other)===balcony)continue;
   for(const b of perimeter(other)){
    if(e.nx*b.nx+e.ny*b.ny>-.995)continue;
    const dx=(other.x||0)+b.x-(r.x||0)-e.x,dy=(other.y||0)+b.y-(r.y||0)-e.y;
    const gap=dx*e.nx+dy*e.ny;
    if(gap< -40||gap>330)continue;
    const origin=dx*e.ux+dy*e.uy,dir=e.ux*b.ux+e.uy*b.uy;
    const end=origin+dir*b.len,lo=Math.max(0,Math.min(origin,end)),hi=Math.min(e.len,Math.max(origin,end));
    if(hi-lo>=170)spans.push({lo,hi,other,origin,dir,edge:b.i})
   }
  }
  e.spans=spans.sort((a,b)=>a.lo-b.lo);
  e.explicit=(r.openings||[]).filter(o=>o.edge===e.i&&o.offset>=0&&o.width>0&&o.offset+o.width<=e.len+1).sort((a,b)=>a.offset-b.offset)
 }
 // When an opening was edited on one side, project its coordinates onto
 // the opposite wall. Explicit data on the active side always wins.
 for(const e of edges){
  if(e.explicit.length)continue;
  for(const s of e.spans)for(const opening of s.other.openings||[]){
   if(opening.edge!==s.edge)continue;
   const a=s.origin+s.dir*opening.offset,b=a+s.dir*opening.width;
   const hi=Math.min(s.hi,Math.max(a,b)),lo=Math.max(s.lo,Math.min(a,b));
   if(hi-lo>=300)e.explicit.push({...opening,edge:e.i,offset:lo,width:hi-lo})
  }
  e.explicit.sort((a,b)=>a.offset-b.offset)
 }
 // Only infer a sliding opening for presentation. Never store or price it
 // as a measured opening. Keep builder-specified windows and doors intact.
 for(const e of edges){
  const parts=e.parts=[];
  const panel=(lo,hi,kind='wall',other)=>{if(hi-lo>.5)parts.push({lo,hi,kind,other})};
  const outside=balcony?(r.surfaces?.balcony==='upvc'?'upvc':'rail'):'wall';
  const fill=(a,b)=>{
   let offset=a;
   for(const s of e.spans){
    const lo=Math.max(offset,s.lo),hi=Math.min(b,s.hi);
    if(hi<=lo)continue;
    panel(offset,lo,outside);
    const interior=balcony?s.other:r;
    const deck=balcony?r:s.other;
    const service=/\b(kitchen|utility|service)\b/i.test(deck.name||'');
    if(hi-lo<820||e.explicit.length||['bath','dressing'].includes(interior.kind)||
       (service&&['bedroom','living'].includes(interior.kind))){
     panel(lo,hi)
    }else{
     const w=Math.min(2750,(hi-lo)*.86),x=(hi+lo-w)/2;
     panel(lo,x);panel(x,x+w,'slider',s.other);panel(x+w,hi)
    }
    offset=hi
   }
   panel(offset,b,outside)
  };
  let prev=0;
  for(const o of e.explicit){
   if(o.offset<prev)continue;
   fill(prev,o.offset);
   const end=Math.min(o.offset+o.width,e.len);
   panel(o.offset,end,o.kind,e.spans.find(s=>s.lo<end&&s.hi>o.offset)?.other);
   prev=end
  }
  fill(prev,e.len)
 }
 return edges
}
function outlook(edges){
 let best=null;
 for(const e of edges)for(const p of e.parts){
  if(!['rail','upvc','window','slider'].includes(p.kind))continue;
  const size=p.hi-p.lo;
  const score=size*(['rail','upvc'].includes(p.kind)?10:1);
  if(!best||best.score<score)best={...e,score,size,cx:e.x+e.ux*(p.lo+p.hi)/2,cy:e.y+e.uy*(p.lo+p.hi)/2}
 }
 return best
}
// Generated NCR scenery, only for presentation. No outside asset requests.
function skyline(day,image){
 const c=document.createElement('canvas');c.width=3072;c.height=1536;
 const g=c.getContext('2d');
 const gradient=g.createLinearGradient(0,0,0,1536);
 gradient.addColorStop(0,'#6791bd');gradient.addColorStop(.48,'#f1e6d8');gradient.addColorStop(.56,'#7a9052');gradient.addColorStop(1,'#33432d');
 g.fillStyle=gradient;g.fillRect(0,0,c.width,c.height);
 if(image?.naturalWidth){
  // Mirror at the back of the sphere. Feather the upper and lower poles.
  g.save();g.translate(1536,0);
  for(let i=0;i<2;i++){
   g.scale(-1,1);
   g.drawImage(image,0,476,1536,512)
  }
  g.restore();
  for(const [y,h,color] of [[476,80,'#7ea4cc'],[988,-112,'#485a34']]){
   const fade=g.createLinearGradient(0,y,0,y+h);fade.addColorStop(0,color);fade.addColorStop(1,color+'00');
   g.fillStyle=fade;g.fillRect(0,y,c.width,h);
   g.fillStyle=color;g.fillRect(0,y,c.width,h>0?-y:1536-y)
  }
 }
 if(!day){g.fillStyle='#091832cc';g.fillRect(0,0,c.width,c.height)}
 return c
}
