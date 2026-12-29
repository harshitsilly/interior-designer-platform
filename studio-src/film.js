// A film is built from references to the live flat, never a second design.
// All times are in seconds. Every shot can be evaluated in arbitrary order.
const easeFilm=t=>t*t*(3-2*t);
function filmSequence(rooms){
 const living=rooms.find(r=>r.items.some(i=>i.type==='sofa'))||rooms.find(r=>r.kind==='living');
 const kitchen=rooms.find(r=>r.kind==='kitchen'||r.items.some(i=>i.type==='sink'));
 const bedrooms=rooms.filter(r=>r.kind==='bedroom'||r.items.some(i=>i.type==='queen'));
 const overlooks=r=>envelope(r,rooms).some(e=>e.parts.some(p=>p.kind==='slider'&&p.other));
 const bedroom=bedrooms.find(r=>/master|primary/i.test(r.name)&&overlooks(r))||bedrooms.find(overlooks)||bedrooms[0];
 const balcony=rooms.find(r=>isBalcony(r)&&r.items.length)||rooms.find(isBalcony);
 const sequence=[],seen=new Set();
 function add(room,lens,weight,title){
  if(!room||seen.has(room))return;
  sequence.push({room,lens,weight,title:title||room.name});seen.add(room)
 }
 add(living,'living',4.6,living&&living.kind==='living'?'Living room':null);
 if(living?.items.some(i=>/^dining/.test(i.type))){
  sequence.push({room:living,lens:'dining',weight:2.7,title:'Dining'})
 }
 add(kitchen,'kitchen',3.1);
 add(bedroom,'bedroom',3.4);
 if(sequence.length<3)for(const r of rooms){
  if(sequence.length>=3)break;
  if(!isBalcony(r)&&r.items.length)add(r,'room',3)
 }
 if(bedroom&&overlooks(bedroom)&&sequence.at(-1)?.room===bedroom){
  sequence.push({room:bedroom,lens:'outlook',title:'Balcony view',weight:3.4})
 }else add(balcony,'terrace',3.4);
 if(!sequence.length)add(rooms[0],'room',5);
 const duration=20;
 const positioned=rooms.length>1&&rooms.every(r=>Number.isFinite(r.x)&&Number.isFinite(r.y))&&
    new Set(rooms.map(r=>r.x+','+r.y)).size===rooms.length;
 let time=positioned?2.8:0;
 const unit=(duration-time)/sequence.reduce((sum,v)=>sum+v.weight,0);
 for(const part of sequence){
  part.start=time;time+=unit*part.weight;part.end=time
 }
 sequence.at(-1).end=duration;
 if(positioned)sequence.unshift({room:sequence[0].room,lens:'plan',start:0,end:sequence[0].start,title:'Floor plan'});
 return sequence
}

// Paths in local millimetres are tied to a furniture group or to a wall.
// Reject an unsafe composition if the designer has moved a wall or tall object.
function filmTrack(room,edges,lens){
 const find=k=>room.items.find(t=>t.type===k);
 const sofa=find('sofa'),table=find('diningSet')||find('dining'),bed=find('queen');
 let keys;
 if(lens==='living'&&sofa?.facing===1){
  const x=sofa.x+sofa.w*.5,z=sofa.y+sofa.d*.5;
  keys=[
   [x+780,1460,z+2670,x+1190,1200,z-340,64],
   [x+1380,1420,z+1950,x+710,1070,z-220,62],
   [x+1870,1270,z+1030,x+300,940,z-230,59]
  ]
 }else if(lens==='dining'&&table&&!(table.facing%2)){
  const x=table.x+table.w/2,z=table.y+table.d/2;
  keys=[
   [x-1450,1280,z+150,x+180,1170,z-30,60],
   [x-1390,1200,z+550,x+270,1140,z-30,58],
   [x-1220,1160,z+955,x+220,1100,z,57]
  ]
 }else if(lens==='kitchen'&&find('sink')&&!(find('sink').facing||0)){
  const x=find('sink').x+find('sink').w*.5,z=find('sink').y;
  keys=[
   [x+1090,1330,z+2010,x-490,1210,z+530,68],
   [x+800,1310,z+1930,x-230,1220,z+430,66],
   [x+375,1290,z+1800,x+110,1210,z+260,61]
  ]
 }else if(lens==='bedroom'&&bed?.facing===1){
  const x=bed.x+bed.w,z=bed.y+bed.d/2;
  keys=[
   [x+1000,1330,z+1230,x-1490,1040,z-450,61],
   [x+930,1290,z+600,x-1300,1030,z-580,59],
   [x+810,1260,z+120,x-1250,1040,z-810,58]
  ]
 }else if(lens==='outlook'){
  const slider=edges.flatMap(e=>e.parts.map(p=>({e,p}))).filter(({p})=>p.kind==='slider'&&p.other).sort((a,b)=>b.p.hi-b.p.lo-a.p.hi+a.p.lo)[0];
  if(slider){
   const {e,p}=slider,u=p.lo+(p.hi-p.lo)*.65,cx=e.x+e.ux*u,cz=e.y+e.uy*u;
   const travel=(depth,slide,eye,aim,pan,fov)=>[
    cx-e.nx*depth+e.ux*slide,eye,cz-e.ny*depth+e.uy*slide,
    cx+e.nx*2300+e.ux*pan,aim,cz+e.ny*2300+e.uy*pan,fov
   ];
   keys=[travel(1610,550,1360,1160,-620,64),travel(885,270,1430,1160,-520,60),travel(145,0,1520,1280,-190,55)];
   if(!safe(keys))keys=[travel(850,190,1390,1160,-630,66),travel(515,95,1450,1210,-440,60),travel(140,0,1520,1300,-180,55)]
  }
 }
 function at(points,t){
  const [a,b,c]=points;
  return a.map((n,i)=>n*(1-t)**2+2*(1-t)*t*b[i]+c[i]*t*t)
 }
 function safe(points){
  for(let i=0;i<=40;i++){
   const [x,y,z,tx,,tz]=at(points,i/40);
   if(!rugFits(edges,x,z,160,160)||y>room.height-90)return false;
   if(lens!=='outlook'&&!clearSight(edges,x,z,tx,tz))return false;
   if(room.items.some(a=>{
    const mount=a.mountHeight||0;
    return mount<y+170&&mount+a.h>y-290&&x>a.x-100&&x<a.x+a.w+100&&z>a.y-100&&z<a.y+a.d+100
   }))return false
  }
  return true
 }
 return keys&&safe(keys)?t=>at(keys,t*.62+easeFilm(t)*.38):null
}

// Build the opening shot directly from the polygons and placed pieces. Vertical
// extrusion is a camera effect only and does not alter saved room dimensions.
function filmPlan(scene,rooms,box,material,settings){
 const left=Math.min(...rooms.map(r=>r.x)),right=Math.max(...rooms.map(r=>r.x+r.width));
 const top=Math.min(...rooms.map(r=>r.y)),bottom=Math.max(...rooms.map(r=>r.y+r.depth));
 const w=right-left,d=bottom-top,size=Math.max(w,d),cx=(right+left)/2,cz=(top+bottom)/2;
 const model=new T.Group(),base=new T.Group();
 scene.add(base,model);
 scene.background=new T.Color('#eae3d8');
 box(base,cx,-260,cz,size*12,190,size*12,'#d6d7d0').castShadow=false;
 for(const r of rooms){
  const deck=isBalcony(r),h=r.height||2700;
  const edges=envelope(r,rooms);
  const floor=new T.Shape(edges.map(e=>new T.Vector2(e.x,-e.y)));
  const geom=new T.ExtrudeGeometry(floor,{depth:110,bevelEnabled:false});
  const m=new T.Mesh(geom,material(r.surfaces?.floor||(deck?'#b68d67':r.kind==='bath'?'#cfc4b5':'#f2e7ce'),r.width,r.depth));
  m.position.set(r.x,-110,r.y);m.rotation.x=-Math.PI/2;
  m.castShadow=m.receiveShadow=true;base.add(m);
  const shell=new T.Group();shell.position.set(r.x,0,r.y);model.add(shell);
  for(const edge of edges){
   const panel=new T.Group();shell.add(panel);
   panel.position.set(edge.x,0,edge.y);panel.rotation.y=-Math.atan2(edge.uy,edge.ux);
   for(const part of edge.parts){
    const wall=part.kind==='wall',width=part.hi-part.lo,x=(part.lo+part.hi)/2;
    const level=wall?h:part.kind==='rail'?1040:part.kind==='window'?810:80;
    const thickness=wall?108:50;
    box(panel,x,level/2,0,width+4,level,thickness,wall?r.surfaces?.wall||'#e6d6c1':'#b59b7c');
    box(panel,x,level+10,0,width+6,22,thickness+1,'#644e39')
   }
  }
  for(const t of r.items){
   if(t.mountHeight>1100||/Light|Hood|wallTv/.test(t.type))continue;
   const group=new T.Group(),odd=t.facing%2,w=odd?t.d:t.w,d=odd?t.w:t.d;
   group.position.set(t.x+t.w/2,t.mountHeight||0,t.y+t.d/2);
   group.rotation.y=(t.facing||0)*Math.PI/2;shell.add(group);
   const b=(...p)=>box(group,...p),color=t.parts?.front||t.materialRef||t.color||'#907559';
   if(['queen','single'].includes(t.type)){
    b(0,250,0,w,500,d,'#fcf5e8',55);b(0,530,d*.14,w,100,d*.72,color,50);
    b(0,530,-d*.46,w,870,115,color);
    for(const j of [-1,1])b(j*w*.235,585,-d*.3,w*.44,155,d*.24,'#fff7ec',72)
   }else if(['sofa','armchair'].includes(t.type)){
    b(0,247,0,w,493,d,color,68);b(0,625,-d*.39,w,450,d*.21,color,68);
    for(const j of [-1,1])b(j*w*.437,520,0,w*.125,280,d,color,40)
   }else if(t.type==='diningSet'){
    b(0,652,0,w,200,d*.54,color,26);
    for(const j of [-1,1])for(const i of [-1,0,1])b(w*.316*i,260,d*.4*j,w*.24,520,d*.19,'#957d5e',45)
   }else b(0,t.h/2,0,w,t.h,d,t.parts?.top||color,14)
  }
 }
 const sky=new T.HemisphereLight(0xfff7ec,0xf4d7ac,1.92);
 const sun=new T.DirectionalLight(0xfff3df,1.96);
 sun.target.position.set(cx,0,cz);sun.position.set(cx-size,size*1.65,cz-size*.54);
 sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
 const span=size*.87;
 Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:10,far:size*5});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00019;sun.shadow.normalBias=5;
 scene.add(sun,sun.target,sky);
 const hero=rooms.find(r=>r.kind==='living')||rooms[0];
 const center=new T.Vector3(),direction=new T.Vector3();
 const title=document.createElement('canvas');title.width=1024;title.height=512;
 const g=title.getContext('2d');
 const bedrooms=rooms.filter(r=>r.kind==='bedroom').length;
 g.fillStyle='#675239';g.fillRect(6,96,128,5);
 g.font='500 34px sans-serif';g.letterSpacing='7px';
 g.fillText('DESIGN STUDIO',4,180);
 g.letterSpacing='-3px';g.fillStyle='#231f1c';g.font='116px Georgia, serif';
 const name=settings.name||'Floor plan';
 g.fillText(name,0,317,1010);
 g.letterSpacing='5px';g.fillStyle='#554334';g.font='500 35px sans-serif';
 g.fillText(bedrooms?bedrooms+' BHK    /    INTERIORS':'INTERIOR WALKTHROUGH',6,412);
 const tex=new T.CanvasTexture(title);tex.colorSpace=T.SRGBColorSpace;
 const card=new T.Mesh(new T.PlaneGeometry(2,1),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false}));
 card.renderOrder=20;card.userData.title=true;scene.add(card);
 return (cam,t)=>{
  const rise=easeFilm(Math.min(1,Math.max(0,(t-.09)/.52))),tilt=easeFilm(Math.min(1,t*1.26));
  const dive=Math.pow(Math.max(0,(t-.6)/.4),2.5),yaw=.42*tilt,angle=.001+.63*tilt-.08*dive;
  model.scale.y=.032+.968*rise;
  const aspect=cam.aspect;
  cam.fov=35;cam.near=20;cam.far=Math.max(size*15,80000);cam.updateProjectionMatrix();
  const distance=Math.max(w/aspect,d)*(.6+.12*tilt-.47*dive)/Math.tan(cam.fov*Math.PI/360);
  center.set(cx+(hero.x+hero.width*.31-cx)*dive,650*rise,cz+(hero.y+hero.depth*.56-cz)*dive);
  direction.set(Math.sin(yaw)*Math.sin(angle),Math.cos(angle),Math.cos(yaw)*Math.sin(angle));
  cam.position.copy(center).addScaledVector(direction,distance);
  cam.lookAt(center);
  const fade=1-easeFilm(Math.max(0,Math.min(1,(t-.49)/.29)));
  const lateral=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion);
  const wide=aspect>1.45;
  const shift=wide?Math.min(1.8,aspect)*.09*distance*fade:0;
  cam.position.addScaledVector(lateral,-shift);
  const planeHeight=2*1000*Math.tan(cam.fov*Math.PI/360);
  card.position.set(-planeHeight*aspect*.285,planeHeight*.018,-1000).applyQuaternion(cam.quaternion).add(cam.position);
  card.scale.setScalar(planeHeight*Math.min(1.8,aspect)*.16);
  card.quaternion.copy(cam.quaternion);card.material.opacity=fade;
  card.visible=wide&&fade>0
 }
}
