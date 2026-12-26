// Reusable finishes and accessory geometry. Everything here belongs to the
// render tree only. No furniture, dimensions or quote lines are written.
function textilePattern(kind) {
 const c=document.createElement('canvas');c.width=c.height=512;
 const ctx=c.getContext('2d');
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
 if(kind==='rug'){
  rect(0,0,512,512,'#d5bea2');
  for(const i of [8,14,33,38,43]){
   ctx.strokeStyle=i===33?'#f9e9cd':'#88745c';ctx.lineWidth=i===33?5:2;
   ctx.strokeRect(i,i,512-i*2,512-i*2)
  }
  ctx.translate(256,256);ctx.rotate(Math.PI/4);
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   if(Math.abs(i)+Math.abs(j)>4)continue;
   const x=i*54,y=j*54;ctx.strokeStyle='#af9172';ctx.lineWidth=2;
   ctx.strokeRect(x-23,y-23,46,46);rect(x-6,y-6,12,12,(i+j)%2?'#a88967':'#fff0d5')
  }
  ctx.resetTransform()
 }else if(kind==='tile'){
  rect(0,0,512,512,'#dcd4c8');
  for(let i=0;i<70;i++){
   ctx.beginPath();
   for(let x=0;x<513;x+=3)ctx.lineTo(x,80+i*13-.57*x+10*Math.sin(x*.035+i)+3*Math.sin(.31*x));
   ctx.strokeStyle=i%11===0?'#fff9ee59':'#bfb6a934';ctx.lineWidth=i%3+1;ctx.stroke()
  }
  rect(0,0,512,2,'#aea89e');rect(0,0,2,512,'#aea89e')
 }else{
  rect(0,0,512,512,'#fffefa');
  for(let i=0;i<512;i+=4){
   rect(i,0,1,512,'#59473a38');rect(0,i,512,1,'#50413725')
  }
  for(const y of [21,29,47,462,474,488])rect(0,y,512,y%3?4:10,'#eee1bbaf')
 }
 const data=ctx.getImageData(0,0,512,512);
 let seed=9;
 for(let i=0;i<data.data.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const n=(seed/4294967296-.5)*(kind==='tile'?11:29);
  for(let a=0;a<3;a++)data.data[i+a]+=n
 }
 ctx.putImageData(data,0,0);return c
}
function framedPrint(side,tint){
 const c=document.createElement('canvas');c.width=400;c.height=540;
 const g=c.getContext('2d');
 g.fillStyle='#f5ebd9';g.fillRect(0,0,400,540);
 g.beginPath();g.rect(26,26,348,488);g.clip();
 const disc=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
 if(tint){
  const blue=parseInt(tint,16)%3;
  g.fillStyle=['#bd8360','#ac7763','#415e59'][blue];
  if(side)g.fillRect(25,321,370,220);
  disc(side?125:260,side?338:204,146,g.fillStyle);
  g.strokeStyle=side?'#d8b780':'#385044';g.lineWidth=5;
  for(let i=0;i<11;i++){
   const r=60+i*11;
   g.beginPath();g.arc(side?279:104,side?184:324,r,Math.PI,Math.PI*2);
   g.lineTo((side?279:104)+r,580);g.moveTo((side?279:104)-r,side?184:324);
   g.lineTo((side?279:104)-r,580);g.stroke()
  }
  return c
 }
 disc(side?134:257,165,79,side?'#e2b574':'#c4714a');
 for(let j=0;j<4;j++){
  g.fillStyle=['#e4c4a5','#b5917b','#758474','#354d48'][j];g.beginPath();
  for(let x=0;x<=400;x+=2)g.lineTo(x,250+j*62+45*Math.sin((x+side*348)/119+j*1.4)+7*Math.cos(x/22+j));
  g.lineTo(400,540);g.lineTo(0,540);g.fill()
 }
 return c
}
// Require a solid, aligned wall. Avoid dressing a window, an opening or
// another item that already occupies the intended hanging position.
function printWall(t,edges,items,bottom,top,span){
 const angle=(t.facing||0)*Math.PI/2,dx=Math.sin(angle),dz=Math.cos(angle);
 const x=t.x+t.w/2,z=t.y+t.d/2,depth=(t.facing%2?t.w:t.d);
 for(const e of edges){
  if(e.nx*dx+e.ny*dz>-.9999)continue;
  const gap=(e.x-x)*e.nx+(e.y-z)*e.ny;
  if(Math.abs(gap-depth/2)>70)continue;
  const offset=(x-e.x)*e.ux+(z-e.y)*e.uy;
  if(!e.parts.some(p=>p.kind==='wall'&&p.lo<=offset-span/2&&p.hi>=offset+span/2))continue;
  const cx=x-dx*(gap-32),cz=z-dz*(gap-32);
  const w=Math.abs(dx)*72+Math.abs(dz)*span,d=Math.abs(dz)*72+Math.abs(dx)*span;
  if(items.some(i=>i!==t&&(i.mountHeight||0)<top&&(i.mountHeight||0)+i.h>bottom&&
    i.x<cx+w/2&&i.x+i.w>cx-w/2&&i.y<cz+d/2&&i.y+i.d>cz-d/2))return;
  return {edge:e,gap}
 }
}
// Keep the whole rug in a convex or stepped room. Any boundary passing
// through the open rectangle disqualifies it, including narrow notches.
function rugFits(edges,x,z,w,d){
 let inside=false;
 for(const e of edges){
  const x2=e.x+e.ux*e.len,y2=e.y+e.uy*e.len;
  if((e.y>z)!==(y2>z)&&x<e.x+(z-e.y)*e.ux/e.uy)inside=!inside;
  let lo=0,hi=e.len;
  for(const [pos,dir,half] of [[e.x-x,e.ux,w/2],[e.y-z,e.uy,d/2]]){
   if(Math.abs(dir)<1e-8){if(Math.abs(pos)>=half){hi=-1;break}continue}
   const a=(-half-pos)/dir,b=(half-pos)/dir;
   lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))
  }
  if(hi>lo)return false
 }
 return inside
}
function clearSight(edges,x,z,X,Z){
 const dx=X-x,dz=Z-z;
 return !edges.some(e=>{
  const det=dx*e.uy-dz*e.ux;
  if(Math.abs(det)<1e-6)return false;
  const a=e.x-x,b=e.y-z;
  const t=(a*e.uy-b*e.ux)/det;
  const u=(a*dz-b*dx)/det;
  return t>0&&t<.999&&u>=-65&&u<=e.len+65
 })
}
