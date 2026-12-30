// CSS 3D renderer for the same player on devices without WebGL.
// The film clock, pathfinding, controls and room picker stay in createTour.
function createLiteView(host,rooms){
 const layout=walkLayout(rooms),world=document.createElement('div'),scale=.14;
 let active,plan,part,track,base,pose,lens;
 const models=new Map();
 host.style.overflow='hidden';
 world.style.cssText='position:absolute;left:50%;top:50%;transform-style:preserve-3d;pointer-events:none';
 host.append(world);
 function mount(s){
  const group=document.createElement('div');
  group.style.cssText='position:absolute;transform-style:preserve-3d';
  const r={...s.r,x:s.x,y:s.y},H=r.height||2700;
  function panel(x,y,z,w,h,a,color,flat=false){
   const el=document.createElement('i');
   el.style.cssText='position:absolute;transform-origin:0 0;width:'+w*scale+'px;height:'+h*scale+'px;transform:translate3d('+x*scale+'px,'+(-z*scale)+'px,'+y*scale+'px) rotateY('+(-a)+'rad)'+(flat?' rotateX(90deg)':'');
   el.style.background=color;group.append(el);return el
  }
  const mask='polygon('+s.edges.map(e=>e.x/r.width*100+'% '+e.y/r.depth*100+'%').join()+')';
  panel(s.x,s.y,0,r.width,r.depth,0,surfaceBackground(r.surfaces?.floor,'repeating-linear-gradient(#e4c8ac,#dcba95 20px,#af9079 21px)'),true).style.clipPath=mask;
  let ceiling;
  if(!isBalcony(r)||r.surfaces?.balcony==='upvc'){
   ceiling=panel(s.x,s.y,H,r.width,r.depth,0,'#faf7ee',true);ceiling.style.clipPath=mask
  }
  const finish=surfaceBackground(r.surfaces?.wall,'linear-gradient(#d1bca1,#fff9ef 12%,#f4eadd 76%,#dfcec0 96%,#b39e85 96%)');
  for(const e of s.edges){
   const angle=Math.atan2(e.uy,e.ux);
   const strip=(u,v,b,h,c)=>panel(e.X+u*e.ux,e.Y+u*e.uy,h,v-u,h-b,angle,c);
   for(const {lo,hi,kind,link} of e.parts){
    if(kind==='wall'||kind==='closed'){strip(lo,hi,0,H,finish);continue}
    if(kind==='rail'||kind==='upvc'){
     strip(lo,hi,0,132,'#af9b89');strip(lo,hi,132,1080,'#77a5b332');strip(lo,hi,1080,1125,'#45514f');
     for(let u=lo;u<hi;u+=1080)strip(u,u+32,0,1125,'#45514f');
     if(kind==='rail')continue
    }
    const top=kind==='upvc'?H:Math.min(H,2220),bottom=kind==='window'?850:0;
    if(top<H)strip(lo,hi,top,H,finish);
    if(bottom)strip(lo,hi,0,bottom,finish);
    const trim=link?.outside?'#414847':'#77553e';
    for(const x of [lo,hi])strip(x-24,x+24,bottom,top,trim);
    strip(lo,hi,top-45,top,trim);
    if(kind!=='passage')strip(lo,hi,bottom,top,'linear-gradient(100deg,#ffffff36,#6397ad44)');
    else if(link.a===s&&link.gap){
     const g=link.gap;
     for(const x of [lo,hi])panel(e.X+x*e.ux,e.Y+x*e.uy,top,g,top,Math.atan2(e.ny,e.nx),trim);
     const start=e.sign>0?hi:lo;
     panel(e.X+start*e.ux,e.Y+start*e.uy,0,hi-lo,g,angle+(e.sign>0?Math.PI:0),'#bba286',true);
     panel(e.X+start*e.ux,e.Y+start*e.uy,top,hi-lo,g,angle+(e.sign>0?Math.PI:0),trim,true)
    }
   }
  }
 function box(X,Y,w,d,z,h,c){
 panel(X,Y,z+h,w,d,0,"linear-gradient(122deg,#fff2,#0001),"+c,true);
 if(!z)panel(X,Y,2,w,d,0,"#4427112e",true).style.boxShadow="0 5px 18px #351d1359";
 for(const [px,py,L,angle] of [[X,Y,w,0],[X,Y+d,w,0],[X,Y,d,Math.PI/2],[X+w,Y,d,Math.PI/2]])
 panel(px,py,z+h,L,h,angle,'linear-gradient(120deg,#fff2,#0003),repeating-linear-gradient(92deg,#0000 0 6px,#fff1 7px,#0000 9px),'+c);
 }
 for(const t of r.items){
 const X=r.x+t.x,Y=r.y+t.y,w=t.w,d=t.d,h=t.h,z0=Number.isInteger(t.mountHeight)?t.mountHeight:t.type==="wall"?1450:0,c=safeMaterialColor(t.parts?.front?.color||t.materialRef?.color||t.color,({sofa:'#879a88',fridge:'#b4bfc5',television:'#263545',lamp:'#edc07a',queen:'#ddd5cb',single:'#ddd5cb'}[t.type]||'#bf9872'));
 if(t.type==="sofa"||t.type==="armchair"){
 panel(X,Y,1,w,d,0,"#443a3155",true).style.boxShadow="0 9px 26px #36231266";
 }
 if(t.type==="wfh"){
 const top=h;
 box(X,Y,w,d,top*.94,top*.06,c);box(X,Y,w*.05,d,0,top,c);box(X+w*.68,Y,w*.32,d,0,top,c);

 }else if(['diningSet','dining','desk','coffee'].includes(t.type)){
 const set=t.type==='diningSet',turn=set&&t.facing%2;
 const part=(u,v,b,l,z,H)=>turn?box(X+v*w,Y+u*d,l*w,b*d,z,H,c):box(X+u*w,Y+v*d,b*w,l*d,z,H,c);
 const q=set?.26:0;part(0,q,1,1-2*q,h*.76,h*.09);
 for(const i of [.05,.89])for(const j of [q+.03,.91-q])part(i,j,.06,.06,0,h*.76);
 if(set)for(const i of [.04,.37,.70])for(const j of [0,.76]){part(i,j,.25,.24,.49*h,h*.1);part(i,j? .96:0,.25,.04,h*.49,h*.59);for(const k of [i+.02,i+.20])part(k,j+.04,.03,.16,0,h*.49)}
 }else{
 const part=(u,v,b,l,z,H,col=c)=>{
 const [px,py,pw,pd]=[[u,v,b,l],[v,1-u-b,l,b],[1-u-b,1-v-l,b,l],[1-v-l,u,l,b]][t.facing||0];
 box(X+px*w,Y+py*d,pw*w,pd*d,z0+z*h,H*h,col);
 };
 if(["oven","ovenTower","microTall"].includes(t.type)){
 part(0,0,1,.94,0,1);
 if(t.type!=="microTall")part(.04,.94,.92,.06,t.type==="oven"?.13:.27,t.type==="oven"?.74:.27,"#262b33");
 if(t.type!=="oven")part(.04,.94,.92,.06,.56,.19,"#252933");
 }else if(t.type==="sofa"||t.type==="armchair"){
 part(.04,.04,.92,.92,0,.1,"#493a30");part(0,0,1,1,.10,.33);
 for(const u of [0,.88])part(u,.18,.12,.82,.43,.32);
 const n=t.type==="sofa"?3:1;
 for(let m=0;m<n;m++)part(.004+m/n,0,.98/n,.20,.43,.57);
 for(let i=0;i<n;i++)part(.125+i*.75/n,.2,.74/n,.78,.43,.11);if(n===3){part(.14,.21,.15,.13,.54,.32,"#e6d4b9");part(.7,.21,.15,.13,.54,.32,"#c59766")}
 }else if(t.type==="queen"||t.type==="single"){
 part(0,0,1,1,0,.41,"#836149");part(0,0,1,.06,.41,.59);part(.02,.06,.96,.94,.41,.17,"#f4ebe0");
 for(const u of [.07,.52])part(u,.09,.41,.22,.58,.17,"#fff9ed");part(.02,.64,.96,.32,.58,.05);
 }else if(t.type==="wc"){
 part(.14,.09,.72,.69,0,.42,"#e9e7df");part(.03,.03,.94,.22,.42,.58,"#faf8f4");part(.05,.26,.9,.71,.42,.1,"#fcf9f1");
 }else if(t.type==="shower"){
 part(0,0,1,1,0,.025,"#d9d4c9");part(.47,.04,.025,.025,.46,.52,"#353740");
 part(.47,.04,.025,.26,.97,.012,"#353740");part(.34,.21,.28,.28,.94,.03,"#353740");
 part(.01,.94,.98,.01,.02,.98,"#8bbac129");part(.95,0,.01,.94,.02,.98,"#8bbac129");
 for(const u of [.01,.95])part(u,.94,.025,.025,.02,.98,"#353740");
 }else if(t.type==="hob"){
 part(0,0,1,1,0,.75,"#272626");
 for(const u of [.12,.62])for(const v of [.1,.6])part(u,v,.24,.25,.75,.24,"#55514c");
 }else if(t.type==="rangeHood"){
 part(.32,0,.36,.48,0,1,"#a7a39b");part(0,0,1,1,0,.18,"#363631");
 }else if(t.type==="pendantLight"){
 part(.48,.48,.04,.04,.27,.73,"#4d463b");part(.07,.07,.86,.86,.03,.28,"#353326");part(.12,.12,.76,.76,0,.03,"#ffe4aa");
 }else if(t.type==="drawers"||t.type==="sink"){
 for(const z of [0,.32,.64]){part(0,0,1,1,z,.31);part(.32,.99,.36,.025,z+.22,.016,"#b09770")}
 part(0,0,1,1,.95,.05,"#eaddcd");
 if(t.type==="sink"){part(.14,.21,.72,.6,1,.01,"#8c9794");part(.48,.09,.035,.04,1,.32,"#98958d");part(.48,.1,.035,.29,1.32,.02,"#98958d")}
 }else if(["wardrobe","custom","shoes","crockery","mandir"].includes(t.type)){
 part(0,0,1,.94,0,1);
 const n=t.doors??2;
 for(let i=0;i<n;i++){part(i/n,.94,1/n,.04,0,1);part((i+.85)/n,.98,.025,.02,.42,.13,"#4a4238")}
 }else if(t.type==="lamp"){
 part(0,0,1,1,0,.04,"#444");part(.46,.46,.08,.08,.04,.72,"#444");part(0,0,1,1,.76,.24);
 }else if(t.type==="wallTv"){part(0,0,1,1,0,1,"#20252c");part(.04,.7,.92,.3,.05,.9,"#344a5b");
 }else if(t.type==="mirror"){part(0,0,1,1,0,1,"#bed8de");
 }else if(["vanityMirror","mirrorDresser"].includes(t.type)){
 part(0,0,1,1,0,.43);part(0,0,1,1,.43,.05,"#e9e4dc");part(.07,0,.86,.08,.57,.43,"#c5dce3");
 if(t.type==="vanityMirror")part(.21,.21,.58,.58,.48,.06,"#fcfaf5");
 }else if(t.type==="television"){
 part(.2,.1,.6,.8,0,.06);part(.46,.4,.08,.2,.06,.12);part(0,.45,1,.14,.18,.82);part(.026,.60,.948,.01,.22,.74,"#152833");
 }else if(t.type==="fridge"){part(0,0,1,.96,0,.67);part(0,0,1,.96,.68,.32);for(const z of [.42,.72])part(.09,.96,.035,.04,z,.2,"#435150")}else box(X,Y,w,d,z0,h,c);
 }
 }

  world.append(group);models.set(s,{group,ceiling})
 }
 for(const s of layout.spaces)mount(s);
 function show(s,overview=false){
  if(active===s&&plan===overview)return;
  active=s;plan=overview;
  host.dataset.balcony=isBalcony(s.r)?s.r.surfaces?.balcony||'open':'';
  host.style.background=plan?'#e5dfd1':'center / auto 100% repeat-x url("/studio-garden.jpg"),linear-gradient(#acd3f0,#efdeca)';
  const visible=new Set([s]);
  for(let j=0;j<2;j++)for(const v of [...visible])for(const l of v.doors){visible.add(l.a);visible.add(l.b)}
  for(const [k,m] of models){
   m.group.hidden=!overview&&!visible.has(k);
   if(m.ceiling)m.ceiling.hidden=overview
  }
 }
 function draw(p){
  if(!p)return;
  pose=p;lens=host.clientHeight*.5/Math.tan(p.fov*Math.PI/360);
  host.style.perspective=lens+'px';
  if(!plan)host.style.backgroundPosition=(50-p.yaw*25)+'% 50%,center';
  world.style.transform='translateZ('+lens+'px) rotateX('+p.pitch+'rad) rotateY('+p.yaw+'rad) translate3d('+(-p.x*scale)+'px,'+(p.eye*scale)+'px,'+(-p.y*scale)+'px)'
 }
 const observer=new ResizeObserver(()=>draw(pose));observer.observe(host);
 return {lite:true,build(){},dispose(){observer.disconnect();world.remove()},
  stage(next){
   part=next;
   const s=layout.spaces.find(s=>s.r===part.room);
   show(s,part.lens==='plan');
   track=filmTrack(s.r,envelope(s.r,rooms),part.lens);
   base=layout.entry(s)||{x:s.x+s.r.width/2,y:s.y+s.r.depth/2,yaw:0,pitch:-.12}
  },
  film(_,t){
   const aspect=host.clientWidth/host.clientHeight;
   if(plan){
    const {l,r,t:top,b}=layout.bounds;
    const size=Math.max((r-l)/aspect,b-top);
    draw({x:(l+r)/2,y:(b+top)/2+size*.29*t,eye:size*(1.29-.25*t)+2400,pitch:-1.57+.26*t,yaw:0,fov:48});
   }else if(track){
    const [x,eye,y,u,z,v,fov]=track(t);
    draw({x:active.x+x,y:active.y+y,eye,yaw:Math.atan2(u-x,y-v),pitch:Math.atan2(z-eye,Math.hypot(u-x,v-y)),fov:aspect<1?fov+22:fov})
   }else draw({...base,yaw:base.yaw+.46*(t-.5),eye:1450,fov:aspect<1?85:68})
  },
  explore(mesh,settings,p,s){show(layout.spaces[s.i]);draw(p)},
  currentPose(){return plan?null:{...pose,x:pose.x-active.x,y:pose.y-active.y}},
  cameraPoint(x,y){
   const b=host.getBoundingClientRect(),u=(x-b.left-b.width/2)/lens,v=(y-b.top-b.height/2)/lens;
   const {pitch,yaw,eye}=pose;
   const z=v*Math.cos(pitch)-Math.sin(pitch);
   if(z<=.005)return null;
   const d=eye/z,w=Math.cos(pitch)+v*Math.sin(pitch);
   return {x:pose.x+d*(u*Math.cos(yaw)+w*Math.sin(yaw)),y:pose.y+d*(u*Math.sin(yaw)-w*Math.cos(yaw))}
  }
 }
}
