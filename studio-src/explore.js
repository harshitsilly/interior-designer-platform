// One input controller drives both renderers. Free travel never changes the
// paused film clock, the user's furniture or the timeline used for export.
function createExplorer({$,view,settings,enabled,shot,pause,changed,play}){
 const host=$('view'),map=$('map'),canvas=$('mini'),ctx=canvas.getContext('2d'),stick=$('joystick');
 const keys=new Set(),events=new AbortController(),options={signal:events.signal};
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 let mesh,p,here,route=[],handle=0,last=0,drag,pad,large=false,timeout,scale,left,top;
 function hint(text){
  clearTimeout(timeout);$('walk-message').textContent=text;$('walk-message').hidden=false;
  timeout=setTimeout(()=>$('walk-message').hidden=true,3100)
 }
 function drawMap(){
  const b=mesh.bounds;
  scale=574/Math.max(b.r-b.l,b.b-b.t);left=310-(b.r+b.l)*.5*scale;top=310-(b.b+b.t)*.5*scale;
  ctx.clearRect(0,0,620,620);ctx.save();ctx.translate(left,top);ctx.scale(scale,scale);
  for(const s of mesh.spaces){
   ctx.beginPath();for(const e of s.edges)ctx.lineTo(e.X,e.Y);
   ctx.closePath();ctx.fillStyle=s===here?'#ffd696':isBalcony(s.r)?'#71a293':'#e6ede5';ctx.fill();
   ctx.save();ctx.clip();ctx.fillStyle='#16372e38';for(const b of s.blocks)ctx.fillRect(b.x,b.y,b.w,b.h);ctx.restore();
   ctx.lineWidth=(large?3:6)/scale;ctx.strokeStyle='#102e27';
   for(const {e,lo,hi} of s.walls){
    const a=mesh.along(e,lo),b=mesh.along(e,hi);
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()
   }
  }
  for(const {e,lo,hi,gap,inferred} of mesh.links){
   const a=mesh.along(e,(lo+hi)/2,-5/scale),b=mesh.along(e,(lo+hi)/2,gap+5/scale);
   ctx.lineWidth=hi-lo;ctx.strokeStyle=inferred?'#d8b47f':'#f3f3eb';
   ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()
  }
  if(large){
   ctx.font='600 '+(21/scale)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#112d28';
   for(const s of mesh.spaces){
    const x=s.x+s.r.width/2,y=s.y+s.r.depth/2;
    if(mesh.roomAt(x,y)===s)ctx.fillText(s.r.name.split(' / ')[0],x,y,s.r.width*.87)
   }
  }
  ctx.beginPath();ctx.moveTo(p.x,p.y);for(const q of route)ctx.lineTo(q.x,q.y);
  ctx.strokeStyle='#117159';ctx.lineWidth=5/scale;ctx.stroke();
  ctx.translate(p.x,p.y);ctx.rotate(p.yaw);ctx.scale((large?1:1.75)/scale,(large?1:1.75)/scale);
  ctx.beginPath();ctx.moveTo(0,-19);ctx.lineTo(13,13);ctx.lineTo(0,7);ctx.lineTo(-13,13);ctx.closePath();
  ctx.lineWidth=4;ctx.strokeStyle='white';ctx.stroke();ctx.fillStyle='#b83d1d';ctx.fill();
  ctx.restore()
 }
 function expand(v){
  large=v;map.setAttribute('aria-expanded',String(v));
  map.setAttribute('aria-label',v?'Choose a room or close floor plan':'Expand floor plan');
  $('map-label').textContent=v?'Tap a room to visit · Close ×':'Floor plan ↗';
  if(p)drawMap()
 }
 function paint(){
  if(!p)return;
  const s=mesh.valid(p.x,p.y);
  if(!s)return;
  if(s!==here){
   here=s;$('number').textContent='Free walk';$('chapter').value=String(s.i);
   host.dataset.walkRoom=String(s.i)
  }
  p.eye=clamp(p.eye||1490,900,Math.min(1690,(s.r.height||2700)-110));
  view.explore(mesh,settings,p,here);drawMap()
 }
 function resetPad(){
  pad=null;$('knob').style.transform=''
 }
 function halt(){
  keys.clear();drag=null;route=[];resetPad();cancelAnimationFrame(handle);last=handle=0
 }
 function leave(){
  halt();p=null;here=null;
  delete host.dataset.walkRoom;
  clearTimeout(timeout);
  for(const id of ['walk-message','joystick','move-hint','map'])$(id).hidden=true;
  $('roam').setAttribute('aria-pressed','false');$('walk-label').textContent='Walk freely';
  expand(false)
 }
 function enter(target=null,near=null){
  if(!enabled())return false;
  if(p&&!target)return true;
  if(!mesh)mesh=walkLayout(settings.rooms);
  const part=shot(),s=target||mesh.spaces.find(s=>s.r===part.room)||mesh.spaces[0];
  const pose=!target&&view.currentPose();
  if(pose)near={...pose,x:s.x+pose.x,y:s.y+pose.y};
  const spawn=mesh.entry(s,near);
  if(!spawn){hint('No clear standing space here. Choose another room.');return false}
  const first=!p;
  pause();halt();here=null;
  clearTimeout(timeout);$('walk-message').hidden=true;
  p={eye:1490,fov:host.clientWidth<host.clientHeight?85:68,...spawn};
  for(const id of ['joystick','move-hint','map'])$(id).hidden=false;
  $('roam').setAttribute('aria-pressed','true');$('walk-label').textContent='Walking';
  expand(false);paint();changed();
  if(first&&mesh.links.some(l=>l.inferred))hint('Estimated doorways · Check positions on site')
  return true
 }
 function jump(i){
  if(!mesh)mesh=walkLayout(settings.rooms);
  if(!enter(mesh.spaces[i]))$('chapter').value=here?String(here.i):'shot-'+shot().index
 }
 map.onclick=e=>{
  if(!large||e.target!==canvas||!e.detail){expand(!large);return}
  const rect=canvas.getBoundingClientRect(),x=((e.clientX-rect.left)*620/rect.width-left)/scale,y=((e.clientY-rect.top)*620/rect.height-top)/scale;
  const s=mesh.roomAt(x,y);
  if(s)enter(s);else expand(false)
 };
 function next(){
  if(!handle)handle=requestAnimationFrame(frame)
 }
 function frame(now){
  handle=0;if(!p)return;
  const dt=last?clamp((now-last)/1000,.008,.115):.025;
  last=now;
  const down=(a,b)=>Number(keys.has(a)||keys.has(b));
  const ahead=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-(pad?.dy||0);
  const side=down('KeyD')-down('KeyA')+(pad?.dx||0);
  const turn=down('ArrowRight')-down('ArrowLeft');
  p.yaw+=turn*dt*1.85;
  const speed=(down('ShiftLeft','ShiftRight')?2350:1270)*dt;
  if(ahead||side){
   const d=speed/Math.max(1,Math.hypot(side,ahead));
   mesh.step(p,(Math.sin(p.yaw)*ahead+Math.cos(p.yaw)*side)*d,
     (-Math.cos(p.yaw)*ahead+Math.sin(p.yaw)*side)*d)
  }else if(route.length){
   const q=route[0],dx=q.x-p.x,dy=q.y-p.y,dist=Math.hypot(dx,dy);
   const angle=Math.atan2(dx,-dy)-p.yaw;
   p.yaw+=Math.atan2(Math.sin(angle),Math.cos(angle))*Math.min(1,dt*5);
   if(dist<=speed){p.x=q.x;p.y=q.y;route.shift()}
   else {p.x+=dx*speed/dist;p.y+=dy*speed/dist}
  }
  paint();
  if(route.length||ahead||side||turn)next();else last=0
 }
 function key(e){
  if(!/^(Key[WASD]|Shift(Left|Right)|Arrow(Up|Down|Left|Right))$/.test(e.code))return false;
  if(!p&&/^(Arrow(Left|Right)|Shift)/.test(e.code))return false;
  if(!enter())return false;
  e.preventDefault();keys.add(e.code);route=[];if(large)expand(false);next();return true
 }
 window.addEventListener('keyup',e=>keys.delete(e.code),options);
 window.addEventListener('blur',halt,options);
 $('roam').onclick=()=>p?play():enter();
 host.addEventListener('pointerdown',e=>{
  if(!enabled()||e.button!==0||drag)return;
  if(large){expand(false);return}
  host.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,id:e.pointerId}
 },options);
 host.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.looking){
   if(Math.hypot(dx,dy)<5)return;
   const old=drag;if(!enter())return;
   drag=old;drag.looking=true;drag.yaw=p.yaw;drag.pitch=p.pitch;route=[]
  }
  p.yaw=drag.yaw-dx*.005;p.pitch=clamp(drag.pitch+dy*.0045,-1.16,1.05);
  next()
 },options);
 host.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null},options);
 host.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const tap=!drag.looking;drag=null;
  if(!tap)return;
  const fromPlan=!p&&shot().lens==='plan';
  let point=view.cameraPoint(e.clientX,e.clientY);
  if(fromPlan&&point){
   mesh??=walkLayout(settings.rooms);
   const s=mesh.roomAt(point.x,point.y);
   if(s){enter(s);return}
  }
  if(!p&&point){
   mesh??=walkLayout(settings.rooms);
   const s=mesh.spaces.find(s=>s.r===shot().room)||mesh.spaces[0];
   point.x+=s.x;point.y+=s.y
  }
  if(!enter()||fromPlan)return;
  route=[];
  if(!point||!mesh.valid(point.x,point.y)){hint('Tap a clear spot on the floor');paint();return}
  route=mesh.path(p,point)||[];
  if(!route.length)hint('No clear path. Choose a room on the plan.');
  else $('walk-message').hidden=true;
  next()
 },options);
 host.addEventListener('wheel',e=>{
  if(!enabled()||e.ctrlKey||!enter())return;
  e.preventDefault();p.fov=clamp(p.fov+clamp(e.deltaY*.055,-9,9),35,96);next()
 },{...options,passive:false});
 stick.onpointerdown=e=>{
  if(!p||pad)return;
  stick.setPointerCapture(e.pointerId);route=[];pad={id:e.pointerId,dx:0,dy:0};stick.onpointermove(e)
 };
 stick.onpointermove=e=>{
  if(pad?.id!==e.pointerId)return;
  const r=stick.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;
  const rad=r.width*.34,len=Math.max(rad,Math.hypot(dx,dy));
  pad.dx=dx/len;pad.dy=dy/len;
  $('knob').style.transform='translate('+pad.dx*rad+'px,'+pad.dy*rad+'px)';
  next()
 };
 stick.onlostpointercapture=stick.onpointercancel=resetPad;
 return {active:()=>!!p,leave,jump,key,halt,paint,reset(){leave();mesh=null},
  dispose(){leave();events.abort()}}
}
