// Single scene graph for orbit, walkthrough and client presentation. Distances in mm.
function createView(host,onPick) {
 const gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 gl.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.3:1.45));
 gl.shadowMap.enabled=true;gl.shadowMap.autoUpdate=false;gl.shadowMap.type=T.PCFSoftShadowMap;
 const canvas=gl.domElement;host.append(canvas);
 const cam=new T.PerspectiveCamera(40,1,12,80000),scene=new T.Scene();
 const ray=new T.Raycaster(),walls=[],textures=new Map(),mats=new Map(),geos=new Map();
 let shot=null,ceiling,r,W,D,H,az=.48,el=.61,zoom=1,full=false,walk=false,lights=true,day=true,closed=false,focus=null;
 const draw=()=>{if(!closed&&r)gl.render(scene,cam)};
 function material(ref,w,h){
  if(typeof ref==='string')ref={color:ref};
  const key=JSON.stringify([ref,ref.texture||ref.photo?w:0,ref.texture||ref.photo?h:0]);
  if(mats.has(key))return mats.get(key);
  let map=null;
  const url=ref.photo||texturesById[ref.texture]||(ref.finish==='wood'&&texturesById.dark);
  if(url){
    if(!textures.has(url)){
      if(textures.size>=64){const key=textures.keys().next().value;textures.get(key).dispose();textures.delete(key)}
      const tex=new T.TextureLoader().load(url,()=>{
        if(closed)return;
        // Allocate a GPU texture only once its real dimensions are known.
        for(const m of mats.values()){
          const pending=m.userData.pendingMap;
          if(pending?.source!==tex.source)continue;
          m.map=pending;m.map.needsUpdate=true;m.needsUpdate=true;
          delete m.userData.pendingMap
        }
        draw()
      });
      tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;
      textures.set(url,tex);
    }
    map=textures.get(url).clone();
    const horizontal=ref.grain==='horizontal';
    map.repeat.set(Math.max(.12,w/1250),Math.max(.12,h/2450));
    map.center.set(.5,.5);map.rotation=horizontal?Math.PI/2:0;
    // The loader shares its image source across all material instances.
    map.needsUpdate=true;
  }
  const m=new T.MeshStandardMaterial({color:ref.photo?'#ffffff':ref.color||'#d3c4ab',map:map?.image?map:null,roughness:ref.finish==='gloss'?.21:.79,metalness:.02});
  if(map&&!map.image)m.userData.pendingMap=map;
  if(ref.finish==='glass'){m.transparent=true;m.opacity=.52;m.depthWrite=false}
  if(ref.glow)m.emissive.set(ref.color).multiplyScalar(1.5);
  mats.set(key,m);return m;
 }
 function geo(w,h,d,rad){
   const key=[w,h,d,rad].join(':');if(geos.has(key))return geos.get(key);
   const n=rad?3:1,g=new T.BoxGeometry(w,h,d,n,n,n);
   if(rad){
     const a=g.attributes.position,k=Math.min(rad,w*.45,h*.45,d*.45),bounds=new T.Vector3(w/2-k,h/2-k,d/2-k);
     for(let i=0;i<a.count;i++){
      const v=new T.Vector3().fromBufferAttribute(a,i),u=v.clone().clamp(bounds.clone().negate(),bounds);
      v.sub(u).normalize().multiplyScalar(k).add(u);a.setXYZ(i,v.x,v.y,v.z)
     }
     g.computeVertexNormals();
   }
   geos.set(key,g);return g
 }
 function box(group,x,y,z,w,h,d,ref,rad=0){
   if(Math.min(w,h,d)<=0)return;
   const mesh=new T.Mesh(geo(w,h,d,rad),material(ref,w,h));
   mesh.position.set(x,y,z);mesh.receiveShadow=true;mesh.castShadow=true;mesh.userData=group.userData;group.add(mesh);return mesh
 }
 const brass='#ad8550',black='#272727',white='#faf5eb',stone='#e2dacb',metal='#949b9b';
 function furniture(t){
   const group=new T.Group();group.userData={id:t.id};scene.add(group);
   const facing=t.facing||0,w=facing%2?t.d:t.w,d=facing%2?t.w:t.d,h=t.h,k=t.type;
   const mount=t.mountHeight??(k==='wallTv'?1200:k==='mirror'?1100:k==='ledStrip'?1350:k==='wall'||k==='glassWall'?1450:/panelLight|pendantLight|surfaceLight|coveLight/.test(k)?H-h:0);
   group.position.set(t.x+t.w/2,mount,t.y+t.d/2);group.rotation.y=facing*Math.PI/2;
   const fill=t.materialRef||{color:t.color||'#b59874',finish:t.finish||'matte'},part=t.parts||{};
   const b=(...a)=>box(group,...a);
   function legs(top,width=45,depth=d){for(const s of [-1,1])for(const q of [-1,1])b(s*w*.39,top/2,q*depth*.37,width,top,width,black,8)}
   function bulb(y,color,power){if(scene.children.filter(x=>x.isPointLight).length>=4)return;const l=new T.PointLight(color,power,3800,2);l.position.copy(group.position);l.position.y+=y;scene.add(l)}
   if(['sofa','armchair','chair'].includes(k)){
     const dining=k==='chair',seat=h*.47,n=k==='sofa'?3:1,a=dining?0:w*(n===1?.14:.062);
     legs(dining?seat*.91:125);
     if(!dining){
       b(0,seat*.47,0,w-50,seat*.58,d*.94,fill,65);
       for(const s of [-1,1])b(s*(w-a)/2,h*.42,0,a,h*.61,d,fill,57);
     }
     for(let i=0;i<n;i++){
       const width=(w-2*a)/n,x=(i-(n-1)/2)*width;
       b(x,seat,0,width-8,h*.19,d*.96,fill,65);
       b(x,h*.73,-d*.39,width-6,h*.55,d*.22,fill,74).rotation.x=-.12
     }
     if(n===3)for(const s of [-1,1])b(s*w*.33,h*.77,-d*.16,405,410,180,s===1?'#a8ab83':'#eadfcb',79).rotation.z=s*.22;
   }else if(['queen','single'].includes(k)){
     b(0,h*.22,0,w,h*.36,d,fill,50);
     for(let i=0;i<6;i++)b((i-2.5)*w/6,h*.54,-d*.475,w/6-5,h*.93,d*.07,fill,42);
     b(0,h*.44,30,w*.99,h*.24,d*.92,'#faf6ed',80);
     b(0,h*.56,d*.15,w*1.015,h*.12,d*.72,'#e8e2d2',65);
     b(0,h*.62,d*.31,w*1.025,h*.06,d*.22,'#818c75',28);
     for(const s of [-1,1])b(s*w*.235,h*.645,-d*.29,w*.45,167,d*.22,'#f7f5ee',78).rotation.x=.19;
   }else if(['coffee','dining','diningSet','desk','wfh'].includes(k)){
     const set=k==='diningSet';legs(h-48,62,set?d*.55:d);b(0,h-24,0,w,48,set?d*.55:d,fill,24);
     if(set)for(const sign of [-1,1])for(const n of [-1,0,1]){
       b(w*.32*n,420,d*sign*.39,400,85,395,fill,30);b(w*.32*n,622,d*sign*.48,400,415,50,fill,20);
       for(const side of [-1,1]) b(w*.32*n+side*155,192,d*sign*.39,42,385,330,black)
     }
     if(k==='coffee'){b(60,h+24,0,390,45,285,'#eee7ce');b(26,h+64,0,340,35,260,'#55564a')}
   }else if(k==='lamp'||k==='pendantLight'){
     const pendant=k==='pendantLight';
     b(0,h/2,0,19,h,19,brass);
     if(!pendant)b(0,20,0,w*.67,40,w*.67,brass);
     const shade=new T.Mesh(new T.CylinderGeometry(w*.29,w*.49,h*.34,36),material(pendant?'#31332c':{color:'#f9e6bf',glow:lights},w,h));
     shade.position.y=pendant?h*.19:h*.79;shade.userData=group.userData;group.add(shade);
     if(lights){b(0,pendant?10:h*.61,0,w*.6,12,w*.6,{color:'#ffdda4',glow:true});bulb(pendant?-45:h*.58,0xffcb85,295000)}
   }else if(/Light$|ledStrip/.test(k)){
     b(0,h/2,0,w,h,d,{color:lights?'#ffebbf':'#dedcd1',glow:lights});if(lights)bulb(-50,0xffe0b0,690000)
   }else if(['wallTv','television','mirror','shower'].includes(k)){
     b(0,h/2,0,w,h,d,black);b(0,h/2,d*.51,w*.97,h*.95,12,k==='mirror'||k==='shower'?'#afc8c9':'#19222c')
   }else if(k==='hob'){b(0,h/2,0,w,h,d,black);for(const s of [-1,1])b(s*w*.25,h,0,155,15,155,metal,7)}
   else if(['fridge','washer','microwave','oven','dishwasher','ovenTower','microTall','rangeHood'].includes(k)){
     b(0,h/2,0,w-6,h,d-8,metal,12);const fridge=k==='fridge';
     b(0,h*.54,d*.5,w-20,fridge?14:h*.57,17,black);
     b(0,h*.79,d*.52,w*.8,24,45,'#585957');
     if(k==='oven')b(0,h*.5,d*.52,w*.79,h*.34,12,'#393c3b');
   }else if(k==='wc'){b(0,h*.3,0,w,h*.6,d,white,115);b(0,h*.73,-d*.4,w,h*.53,d*.2,white,35)}
   else {
     const vanity=k==='vanityMirror'||k==='mirrorDresser',counter=['sink','base','drawers','island','vanity','vanityMirror','mirrorDresser'].includes(k);
     const top=vanity?h*.46:h,loft=hasLoft(t)?top*.22:0,plinth=mount?0:Math.min(top*.12,80),toe=counter?35:0;
     b(0,plinth/2,0,w*.94,plinth,d*.83,'#48413a');
     b(0,(top+plinth-toe)/2,-13,w-5,top-plinth-toe,d-26,part.side||fill,5);
     const count=Math.max(1,t.doors??(k==='pantry'?1:k==='wardrobe'?4:2));
     function doors(y,height,n,ref){
       for(let i=0;i<n;i++){
         const x=(i+.5)*w/n-w/2;
         b(x,y+height/2,d/2-12,w/n-7,height-7,23,ref,3);
         if(k==='glassWall')for(const side of [-1,1])b(x+side*(w/n/2-16),y+height/2,d/2,22,height,22,brass);
         if(t.doors!==0)b(x+(i%2?-1:1)*(w/n/2-40),y+height*.49,d/2+14,13,Math.min(height*.43,265),20,brass,6);
       }
     }
     const front=part.front||(k==='glassWall'?{color:'#718581',finish:'glass'}:fill);
     if(k==='drawers')for(let j=0;j<3;j++){
       const height=(top-plinth-toe)/3;b(0,plinth+(j+.5)*height,d/2-12,w-7,height-8,22,front);b(0,plinth+(j+.74)*height,d/2+12,w*.35,12,21,brass)
     }else doors(plinth,top-plinth-toe-loft,count,front);
     if(loft)doors(top-loft,loft,count,part.loft||fill);
     if(counter)b(0,top-17,6,w+3,34,d+35,part.top||stone,5);
     if(k==='sink'){b(0,top,0,w*.74,14,d*.62,metal,6);b(0,top+155,-d*.36,27,310,27,metal);b(0,top+310,-d*.25,27,27,d*.24,metal)}
     if(vanity)b(0,top+(h-top)/2,-d*.45,w*.88,(h-top)*.94,25,'#b8cccc',9)
     if(mount>1000&&lights)b(0,-5,d*.33,w*.96,11,20,{color:'#ffe0ab',glow:true});
   }
 }
 function release(){
   scene.traverse(o=>{if(o.isMesh)o.geometry.dispose();if(o.isLight)o.dispose?.()});
   ceiling?.material.dispose();scene.clear();walls.length=0;geos.clear();mats.forEach(m=>{m.map?.dispose();m.dispose()});mats.clear();
   if(closed){textures.forEach(x=>x.dispose());textures.clear()}
 }
 function build(room,config,presenting=false){
  if(presenting&&r===room)return;
  release();gl.shadowMap.needsUpdate=true;r=room;W=r.width;D=r.depth;H=r.height||2700;lights=config.lights;day=config.day;full=config.full;
  const pts=r.outline||[{x:0,y:0},{x:W,y:0},{x:W,y:D},{x:0,y:D}];
  const floorShape=new T.Shape(pts.map(p=>new T.Vector2(p.x,-p.y)));
  const geoFloor=new T.ShapeGeometry(floorShape),uv=geoFloor.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/W,uv.getY(i)/D);
  ceiling=new T.Mesh(geoFloor,new T.MeshStandardMaterial({side:T.BackSide,color:'#fcfaf6',roughness:.94}));
  ceiling.rotation.x=-Math.PI/2;ceiling.position.y=H;ceiling.visible=walk;scene.add(ceiling);
  const floor=new T.Mesh(geoFloor,material(r.surfaces?.floor||{texture:'warm',color:'#d6bc99',grain:'horizontal'},W,D));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const winding=Math.sign(pts.reduce((s,v,i)=>{const u=pts[(i+1)%pts.length];return s+v.x*u.y-u.x*v.y},0))||1;
  pts.forEach((v,i)=>{
   const u=pts[(i+1)%pts.length],dx=u.x-v.x,dz=u.y-v.y,len=Math.hypot(dx,dz);
   const group=new T.Group();group.position.set(v.x,0,v.y);group.rotation.y=-Math.atan2(dz,dx);scene.add(group);
   walls.push({group,x:dz*winding/len,z:-dx*winding/len});
   const face=r.surfaces?.wall||'#f3ecdf';
   const strip=(x,length,base,top)=>{if(length>0)box(group,x+length/2,(base+top)/2,-44*winding,length,top-base,88,face)};
   let prev=0;
   for(const o of (r.openings||[]).filter(x=>x.edge===i).sort((a,b)=>a.offset-b.offset)){
    if(o.offset<prev||o.offset+o.width>len)continue;
    strip(prev,o.offset-prev,0,H);const win=o.kind==='window',sill=win?850:0,top=Math.min(2220,H);
    strip(o.offset,o.width,top,H);if(win){
     strip(o.offset,o.width,0,sill);
     box(group,o.offset+o.width/2,(top+sill)/2,-60*winding,o.width,top-sill,10,{glow:day,color:day?'#c7e5f6':'#324056'}).castShadow=false;
     for(const delta of [0,.5,1])box(group,o.offset+delta*o.width,(sill+top)/2,0,35,top-sill,52,black);
     box(group,o.offset+o.width/2,sill,0,o.width+50,44,200,white);
    }
    prev=o.offset+o.width
   }
   strip(prev,len-prev,0,H);
  });
  scene.background=null;const sky=new T.HemisphereLight(day?0xfffcf7:0xc6d5ff,0xf4eadf,day?1.87:.22);scene.add(sky);
  const sun=new T.DirectionalLight(0xffedcc,day?1.65:.06);
  sun.position.set(W*.16,H*2.1,D*.92);sun.target.position.set(W*.6,0,D*.3);scene.add(sun,sun.target);
  sun.castShadow=day;sun.shadow.mapSize.set(1024,1024);const span=Math.max(W,D,H)*.85;
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:10,far:50000});sun.shadow.normalBias=6;sun.shadow.bias=-.00035;sun.shadow.camera.updateProjectionMatrix();
  if(lights){
   const l=new T.PointLight(0xffe6c8,3000000,9500,2);l.position.set(W/2,H-130,D/2);scene.add(l);
  }
  for(const t of r.items)furniture(t);
  host.style.background=day?'radial-gradient(ellipse at center,#fcfaf5,#e4e6de)':'radial-gradient(#474845,#202625)';
  if(!presenting)resize()
 }
 function pose(){
   if(!r)return;
   ceiling.visible=false;
   const aspect=cam.aspect;
   const radius=Math.hypot(W,D,H)*.52;
   const dist=radius/Math.sin(Math.atan(Math.tan(cam.fov*Math.PI/360)*Math.min(1,aspect)))*zoom;
   const center=new T.Vector3(W/2,H*.39,D/2);
   cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(center);
   cam.lookAt(center);walls.forEach(a=>a.group.visible=full||a.x*Math.sin(az)+a.z*Math.cos(az)<-.01);draw()
 }
 function dimensions(){
   if(!r||!host.clientWidth||!host.clientHeight)return;
   const width=host.clientWidth,height=host.clientHeight;
   if(canvas.width!==Math.floor(width*gl.getPixelRatio())||canvas.height!==Math.floor(height*gl.getPixelRatio()))gl.setSize(width,height,false);
   cam.aspect=width/height;cam.updateProjectionMatrix()
 }
 function resize(){
   if(!r)return;
   dimensions();
   if(walk&&shot)tour(shot.t,shot.wide);else pose()
 }
 function tour(t,wide){
   walk=true;shot={t,wide};
   const p=t*t*(3-2*t),c=focus;
   if(wide||!c.from){
    // An orbit is also safe in tight rooms where a camera cannot walk.
    ceiling.visible=false;
    const yaw=.72-.56*p,tilt=.67-.12*p;
    cam.fov=40;cam.updateProjectionMatrix();
    const center=new T.Vector3(W/2,H*.43,D/2);
    const radius=Math.hypot(W,D,H)*.52;
    const distance=radius/Math.sin(Math.atan(Math.tan(Math.PI/9)*Math.min(1,cam.aspect)))*(.99-.09*p);
    cam.position.set(Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),Math.cos(yaw)*Math.cos(tilt)).multiplyScalar(distance).add(center);
    cam.lookAt(center);
    walls.forEach(a=>a.group.visible=a.x*Math.sin(yaw)+a.z*Math.cos(yaw)<-.01)
   }else{
    ceiling.visible=true;walls.forEach(a=>a.group.visible=true);cam.fov=cam.aspect<1?90:67;cam.updateProjectionMatrix();
    cam.position.lerpVectors(c.from,c.to,p);
    cam.lookAt(c.look.x+(p-.5)*W*.23,c.look.y,c.look.z);
   }
   draw()
 }
 function route(){
  start=null;dimensions();
  // Search clear walkable space and stay within the same interior segment.
  const poly=r.outline;
  function free(x,z){
   if(poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j];if((a.y>z)!==(b.y>z)&&x<(b.x-a.x)*(z-a.y)/(b.y-a.y)+a.x)yes=!yes
   }if(!yes)return false}
   return !r.items.some(a=>(a.mountHeight||0)<1850&&x>a.x-180&&x<a.x+a.w+180&&z>a.y-180&&z<a.y+a.d+180)
  }
  const open=[];
  for(let i=1;i<16;i++)for(let j=1;j<16;j++)if(free(W*i/16,D*j/16))open.push(new T.Vector3(W*i/16,Math.min(1580,H*.64),D*j/16));
  const avg=r.items.reduce((v,a)=>v.add(new T.Vector3(a.x+a.w/2,0,a.y+a.d/2)),new T.Vector3()).divideScalar(r.items.length||1);
  const look=new T.Vector3(r.items.length?avg.x:W/2,H*.4,r.items.length?avg.z:D*.4);
  const score=v=>v.z*.85-Math.abs(v.x-W*.68)*.6;
  open.sort((a,b)=>score(b)-score(a));
  const from=open[0];if(!from){focus={from:null};return false}
  const to=open.filter(v=>v.distanceTo(from)<W*.35&&Array.from({length:16},(_,i)=>from.clone().lerp(v,i/15)).every(p=>free(p.x,p.z))).sort((a,b)=>b.distanceTo(from)-a.distanceTo(from))[0]||from;
  focus={from,to,look};return true;
 }
 let start;
 canvas.onpointerdown=e=>{if(walk)return;start=[e.clientX,e.clientY,az,el];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!start)return;az=start[2]-(e.clientX-start[0])*.008;el=Math.max(.1,Math.min(1.52,start[3]+(e.clientY-start[1])*.006));pose()};
 canvas.onpointercancel=()=>start=null;
 canvas.onpointerup=e=>{if(!start)return;
  if(Math.hypot(e.clientX-start[0],e.clientY-start[1])<6){
   const b=canvas.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);
   const hit=ray.intersectObjects(scene.children,true).find(h=>h.object.userData.id!=null);
   if(hit)onPick(hit.object.userData.id)
  }start=null
 };
 const obs=new ResizeObserver(resize);obs.observe(host);
 return {build,route,tour,orbit(){walk=false;shot=null;cam.fov=40;resize()},reset(){az=.48;el=.61;zoom=1;pose()},zoom(n){zoom=Math.max(.48,Math.min(2,zoom*n));pose()},dispose(){closed=true;obs.disconnect();release();gl.dispose();gl.forceContextLoss();canvas.remove()}}
}
