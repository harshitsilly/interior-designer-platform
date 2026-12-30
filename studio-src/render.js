// Single scene graph for orbit, walkthrough and client presentation. Distances in mm.
function createView(host,onPick) {
 const gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 gl.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.3:1.45));
 gl.shadowMap.enabled=true;gl.shadowMap.autoUpdate=false;gl.shadowMap.type=T.PCFSoftShadowMap;
 const canvas=gl.domElement;host.append(canvas);
 const cam=new T.PerspectiveCamera(40,1,12,80000);
 let scene=new T.Scene(),flat=null;
 const ray=new T.Raycaster(),walls=[],textures=new Map(),mats=new Map(),geos=new Map();
 let decor=true,exterior,edges,viewEdge,outdoor,shot=null,ceiling,r,W,D,H,az=.48,el=.61,zoom=1,full=false,walk=false,lights=true,day=true,closed=false,focus=null;
 // Render a small off-axis view of this very room at each mirror.
 // The glass itself is the near plane, excluding the wall behind it.
 const mirrors=[];
 const textureReady=new WeakMap();
 let plan=null,grade=null,track=null,dusk=0,transition=0,exportSize=null;
 const sunset={value:0},sunVector={value:new T.Vector3()};
 function setExportSize(width,height){
  exportSize=width?{width,height}:null;dimensions()
 }
 function mirror(group,x,y,z,w,h,round){
   if(mirrors.length>=2){box(group,x,y,z,w,h,9,'#b8cccc');return}
   const target=new T.WebGLRenderTarget(256,Math.min(512,Math.round(256*h/w)));
   target.texture.repeat.x=-1;target.texture.offset.x=1;
   const m=new T.MeshBasicMaterial({map:target.texture,color:'#edecea'});
   const pane=new T.Mesh(round?new T.CircleGeometry(w/2,48):new T.PlaneGeometry(w,h),m);
   pane.position.set(x,y,z);pane.userData=group.userData;group.add(pane);
   mirrors.push({pane,w,h,target,camera:new T.PerspectiveCamera()})
 }
 function paneVisible(pane){for(let node=pane;node;node=node.parent)if(!node.visible)return false;return true}
 function draw(){
   if(closed||!r)return;
   if(mirrors.length){
    const frustum=new T.Frustum();
    cam.updateMatrixWorld();
    frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    for(const {pane,w,h,target,camera} of mirrors){
     const eye=pane.worldToLocal(cam.position.clone());
     if(flat&&!paneVisible(pane)||eye.z<12||!frustum.intersectsObject(pane))continue;
     camera.position.copy(pane.localToWorld(new T.Vector3(eye.x,eye.y,-eye.z)));
     pane.getWorldQuaternion(camera.quaternion);camera.rotateY(Math.PI);
     camera.projectionMatrix.makePerspective(eye.x-w/2,eye.x+w/2,h/2-eye.y,-h/2-eye.y,eye.z,80000);
     camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
     pane.visible=false;gl.setRenderTarget(target);
     try{gl.render(scene,camera)}finally{gl.setRenderTarget(null);pane.visible=true}
    }
   }
   if(walk&&gl.capabilities.isWebGL2){
    if(!grade)grade=filmGrade(gl);
    grade.draw(scene,cam,!!plan,dusk,transition)
   }else gl.render(scene,cam)
 }
 function material(ref,w,h){
  if(typeof ref==='string')ref={color:ref};
  const key=JSON.stringify([ref,ref.texture||ref.photo||ref.pattern==='tile'?w:0,ref.texture||ref.photo||ref.pattern==='tile'?h:0]);
  if(mats.has(key))return mats.get(key);
  let map=null;
  const url=ref.photo||texturesById[ref.texture]||(ref.finish==='wood'&&texturesById.dark);
  if(url){
    if(!textures.has(url)){
      if(textures.size>=64){const key=textures.keys().next().value;textures.get(key).dispose();textures.delete(key)}
      let done;
      const pending=new Promise(resolve=>{done=resolve});
      const tex=new T.TextureLoader().load(url,()=>{
        done();
        if(closed)return;
        // Allocate a GPU texture only once its real dimensions are known.
        for(const m of mats.values()){
          const pending=m.userData.pendingMap;
          if(pending?.source!==tex.source)continue;
          m.map=pending;m.map.needsUpdate=true;m.needsUpdate=true;
          delete m.userData.pendingMap
        }
        draw()
      },undefined,()=>done());
      textureReady.set(tex,pending);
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
  const m=new T.MeshStandardMaterial({color:ref.photo?'#ffffff':ref.color||'#d3c4ab',map:map?.image?map:null,roughness:ref.finish==='gloss'?.21:.79,metalness:ref.color===brass?.48:.02});
  if(map&&!map.image)m.userData.pendingMap=map;
  if(ref.finish==='glass'){m.transparent=true;m.opacity=ref.alpha??.52;m.depthWrite=false}
  if(ref.finish==='fabric'&&!map){
    m.map=cached('linen',cloth);m.map.repeat.set(3,3);m.roughness=.97
  }
  if(ref.pattern&&!map){
    const type=ref.pattern;
    const pattern=cached(type,()=>type.startsWith('print')?framedPrint(type.startsWith('print1'),type.slice(6)):textilePattern(type));
    m.map=pattern;
    if(type==='tile'){
     m.map=pattern.clone();m.map.repeat.set(w/610,h/610);m.map.needsUpdate=true
    }
    m.roughness=type==='tile'?.37:.95
  }
  if(ref.glow)m.emissive.set(ref.color).multiplyScalar(.87);
  if(ref.color===brass){m.roughness=.29;m.emissive.set('#301905')}
  if(ref.finish==='fabric'){m.bumpMap=m.map;m.bumpScale=1.1}
  if(ref.finish==='wood'&&m.map){m.bumpMap=m.map;m.bumpScale=.63;m.roughness=.49}
  mats.set(key,m);return m;
 }
 function geo(w,h,d,rad){
   const key=[w,h,d,rad].join(':');if(geos.has(key))return geos.get(key);
   const n=rad?7:1,g=new T.BoxGeometry(w,h,d,n,n,n);
   if(rad){
     const a=g.attributes.position,k=Math.min(rad,w*.45,h*.45,d*.45),bounds=new T.Vector3(w/2-k,h/2-k,d/2-k);
     for(let i=0;i<a.count;i++){
      const v=new T.Vector3().fromBufferAttribute(a,i),u=v.clone().clamp(bounds.clone().negate(),bounds);
      // Split each axis into a flat span and two rounded shoulders.
      for(const axis of ['x','y','z']){
       const side=bounds[axis]+k,scaled=v[axis]/side;
       v[axis]=Math.sign(scaled)*(bounds[axis]+Math.max(0,(Math.abs(scaled)*7-1)/6)*k)
      }
      u.copy(v).clamp(bounds.clone().negate(),bounds);
      v.sub(u).normalize();
      g.attributes.normal.setXYZ(i,v.x,v.y,v.z);
      v.multiplyScalar(k).add(u);a.setXYZ(i,v.x,v.y,v.z)
     }
     g.attributes.normal.needsUpdate=true;
   }
   geos.set(key,g);return g
 }
 function box(group,x,y,z,w,h,d,ref,rad=0){
   if(Math.min(w,h,d)<=0)return;
   const mesh=new T.Mesh(geo(w,h,d,rad),material(ref,w,h));
   mesh.position.set(x,y,z);mesh.receiveShadow=true;mesh.castShadow=true;mesh.userData=group.userData;group.add(mesh);return mesh
 }
 const brass='#ad8550',black='#272727',white='#faf5eb',stone='#e2dacb',metal='#949b9b';
 // Build individual arched leaves with a raised midrib and a slight twist.
 function planter(parent,x,z,scale=1){
  const g=new T.Group();parent.add(g);g.position.set(x,0,z);g.scale.setScalar(scale);
  function form(geo,ref){
   const m=new T.Mesh(geo,material(ref,320,490));
   m.castShadow=m.receiveShadow=true;g.add(m);return m
  }
  const profile=[[0,0],[113,0],[118,12],[161,245],[157,270],[146,271],[137,241],[0,240]];
  form(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),34),'#b99875');
  form(new T.CylinderGeometry(145,145,8,30),'#433b31').position.y=244;
  for(let i=0;i<22;i++){
   const angle=i*2.4,dir=new T.Vector3(Math.sin(angle),0,Math.cos(angle));
   const side=new T.Vector3(dir.z,0,-dir.x);
   const n=i/22,height=310+n*810+55*Math.sin(i*5.4),spread=184-n*75+28*Math.sin(i*5);
   const base=dir.clone().multiplyScalar(22+i%4*10);base.y=235;
   const head=dir.clone().multiplyScalar(spread);head.y=height;
   const stem=new T.QuadraticBezierCurve3(base,new T.Vector3(base.x,height*.83,base.z),head);
   form(new T.TubeGeometry(stem,7,3.5,4,false),'#4c592a');
   const leaf=new T.PlaneGeometry(1,1,4,14);
   const a=leaf.attributes.position;
   for(let j=0;j<a.count;j++){
    const u=a.getX(j)*2,v=a.getY(j)+.5;
    const width=Math.pow(Math.sin(v*Math.PI),.68)*(65+32*n);
    const p=head.clone().addScaledVector(dir,v*(166+92*(1-n))+u*u*14);
    p.addScaledVector(side,u*width+v*v*34);
    p.y+=v*(50+325*n)+Math.sin(v*Math.PI)*83+Math.abs(u)*width*.25+u*16*Math.cos(i);
    a.setXYZ(j,p.x,p.y,p.z)
   }
   leaf.computeVertexNormals();
   form(leaf,['#576a39','#718341','#405228','#809549','#4c6830'][i%5]).material.side=T.DoubleSide
  }
  return g
 }
 function fluting(group,x,y,z,w,h,sign,ref){
  const count=Math.ceil(w/43);
  box(group,x,y,z,w,h,10,'#493225');
  for(let i=0;i<count;i++)box(group,x+w*((i+.5)/count-.5),y,z+sign*9,w/count-7,h,12,ref)
 }
 function downlight(g,x,y,z,w,h,sign,color='#ffbd6b'){
  if(!lights)return;
  const map=cached('accent',()=>{
   const c=document.createElement('canvas');c.width=256;c.height=256;
   const ctx=c.getContext('2d');
   for(let row=0;row<256;row++){
    const t=1-row/256;
    const spread=46+107*t;
    const grad=ctx.createLinearGradient(128-spread,0,128+spread,0);
    for(const [at,val] of [[0,0],[.16,.17],[.5,.75],[.84,.17],[1,0]])grad.addColorStop(at,'rgba(255,255,255,'+val*(1-t)**1.74+')');
    ctx.fillStyle=grad;ctx.fillRect(0,row,256,1)
   }
   return c
  });
  const glow=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,color,transparent:true,opacity:.64,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));
  glow.userData.contact=true;glow.position.set(x,y,z*sign);g.add(glow)
 }

 function furniture(t,parent=scene){
   const group=new T.Group();group.userData={id:t.id};parent.add(group);
   const facing=t.facing||0,w=facing%2?t.d:t.w,d=facing%2?t.w:t.d,h=t.h,k=t.type;
   const mount=t.mountHeight??(k==='wallTv'?1200:k==='mirror'?1100:k==='ledStrip'?1350:k==='wall'||k==='glassWall'?1450:/panelLight|pendantLight|surfaceLight|coveLight/.test(k)?H-h:0);
   group.position.set(t.x+t.w/2,mount,t.y+t.d/2);group.rotation.y=facing*Math.PI/2;
   const fill=t.materialRef||{color:t.color||'#b59874',finish:t.finish||(['sofa','armchair','chair','queen','single'].includes(k)?'fabric':'matte')},part=t.parts||{};
   const b=(...a)=>box(group,...a);
   function legs(top,width=45,depth=d){for(const s of [-1,1])for(const q of [-1,1])b(s*w*.39,top/2,q*depth*.37,width,top,width,black,8)}
   function bulb(y,color,power){if(flat||scene.children.filter(x=>x.isPointLight).length>=4)return;const l=new T.PointLight(color,power,3800,2);l.position.copy(group.position);l.position.y+=y;scene.add(l)}
   const fabric=color=>({color,finish:'fabric'}),walnut={color:'#ad835c',finish:'wood'};
   function shape(g,x,y,z,ref){
     const m=new T.Mesh(g,material(ref,w,h));m.position.set(x,y,z);
     m.castShadow=m.receiveShadow=true;m.userData=group.userData;group.add(m);return m
   }
   function cylinder(x,y,z,rt,rb,height,ref){
    return shape(new T.CylinderGeometry(rt,rb,height,32),x,y,z,ref)
   }
   function lathe(x,y,z,profile,ref){
     return shape(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),36),x,y,z,ref)
   }
   function tube(path,radius,color){
    return shape(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p))),20,radius,8,false),0,0,0,color)
   }
   function vase(x,y,z,scale){
    const vase=lathe(x,y,z,[[0,0],[58,0],[72,23],[81,98],[75,127],[42,177],[34,190],[34,225],[27,225],[27,184]],'#a76246');
    vase.scale.setScalar(scale);
    for(let i=0;i<6;i++){
     const theta=i*2.4,s=Math.sin(theta),c=Math.cos(theta),len=(i%3)*34+170;
     const tip=new T.Vector3(s*(75+i*5),len,c*(75+i*5)).multiplyScalar(scale);
     const stem=cylinder(x+tip.x/2,y+scale*171+tip.y/2,z+tip.z/2,2.4,3,tip.length(),'#585538');
     stem.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tip.clone().normalize());
     for(let j=0;j<2;j++){
      const leaf=shape(new T.SphereGeometry(1,10,7),x+tip.x*(1-j*.38),y+scale*171+tip.y*(1-j*.42),z+tip.z*(1-j*.38),i%2?'#596844':'#8b945c');
      leaf.scale.set(30*scale,76*scale,8*scale);leaf.rotation.order='YXZ';
      leaf.rotation.set(j?-.94:.71,theta,.23)
     }
    }
   }
   function styling(bed){
    if(!decor||outdoor||mount)return;
    const width=Math.min(650,w*.38),height=width*1.24;
    const bottom=Math.min(H-height-240,Math.max(h+200,1290));
    const wall=bottom>h+90&&printWall(t,edges,r.items,bottom,bottom+height,width*2.17);
    if(wall){
     // Parent the print to the cutaway wall so it disappears with the wall.
     const g=walls[edges.indexOf(wall.edge)].group,e=wall.edge;
     const mid=(group.position.x-e.x)*e.ux+(group.position.z-e.y)*e.uy;
     const size=Math.min(w+(bed?70:130),2*Math.min(mid,e.len-mid));
     if(!r.surfaces?.wall&&size>width*2.15){
      const halfGap=width*1.086,sideWidth=size/2-halfGap;
      const upper=H-130;
      const ref={color:bed?'#916140':'#b38963',finish:'wood',texture:'dark'};
      if(bed){
       fluting(g,mid,upper*.5,4*e.sign,size,upper,e.sign,ref)
      }else{
       box(g,mid,upper*.5,3*e.sign,halfGap*2,upper,12,'#ab987b');
       for(const side of [-1,1])fluting(g,mid+side*(halfGap+sideWidth/2),upper*.5,3*e.sign,sideWidth*2,upper,e.sign,ref)
      }
      for(const side of [-1,1]){
       const at=mid+side*size*.375;
       box(g,at,H-146,150*e.sign,69,32,72,brass);
       downlight(g,at,upper-758,22,1180,1510,e.sign)
      }
     }
     for(const sign of [-1,1]){
      const at=mid+width*.55*sign;
      box(g,at,bottom+height/2,42*e.sign,width,height,36,'#61462e');
      box(g,at,bottom+height/2,61*e.sign,width-32,height-32,4,{pattern:(sign===1?'print1':'print2')+(bed?(fill.color||'').slice(-2):''),color:'#ffffff'})
     }
    }
    const length=bed?d*.76:Math.min(1640,d*1.77);
    const breadth=bed?w+670:w*.95,offset=bed?d*.25:d*.87;
    const odd=facing%2,center=new T.Vector3(0,0,offset).applyQuaternion(group.quaternion).add(group.position);
    if(rugFits(edges,center.x,center.z,odd?length:breadth,odd?breadth:length)){
      const mat=b(0,4,offset,breadth,6,length,{pattern:'rug',color:'#fffbf5'});
      mat.castShadow=false;mat.userData={}
    }
   }
   function cushion(x,y,z,width,height,depth,ref,twist,lean){
    const g=new T.SphereGeometry(1,26,20),a=g.attributes.position;
    const soft=v=>Math.sign(v)*Math.pow(Math.abs(v),.56);
    for(let i=0;i<a.count;i++){
     const u=soft(a.getX(i)),v=soft(a.getY(i)),q=soft(a.getZ(i));
     const pinch=(1-.12*Math.cos(u*4)*Math.abs(v)**5-.08*Math.cos(v*4)*Math.abs(u)**5);
     a.setXYZ(i,u*width*.5*(.95+.05*v*v),v*height*.5,q*depth*.5*pinch)
    }
    g.computeVertexNormals();
    const pillow=shape(g,x,y,z,ref);
    pillow.rotation.set(lean,0,twist);return pillow
   }
   function cover(y,center,depth,fall,ref,fold){
    const g=new T.PlaneGeometry(w,depth,64,22),a=g.attributes.position;
    for(let i=0;i<a.count;i++){
     const u=a.getX(i)/w,v=a.getY(i)/depth;
     const side=Math.max(0,(Math.abs(u)-.435)/.065);
     const foot=Math.max(0,(-v-.39)/.11);
     const x=u*w-Math.sign(u)*side**2*w*.047;
     const z=center-v*depth-foot**2*depth*.074+Math.sin(10*u)*8;
     const ripples=Math.sin(u*59+v*4)*7+Math.sin(u*21+v*5)*6+4*Math.cos(u*125-v*6);
     const roll=fold*Math.exp(-((v-.37)**2)*230);
     a.setXYZ(i,x,y+roll+ripples-fall*Math.max(side**2,foot**2),z)
    }
    g.computeVertexNormals();
    const sheet=shape(g,0,0,0,ref);sheet.material.side=T.DoubleSide
   }
   if(['sofa','armchair','chair'].includes(k)){
     const dining=k==='chair',seat=h*.46,n=k==='sofa'?3:1,a=dining?0:Math.min(165,w*.132);
     legs(dining?seat*.91:125);
     if(!dining){
       b(0,114,0,w-68,59,d*.92,walnut,15);
       b(0,seat*.57,0,w-37,seat*.50,d*.96,fill,48);
       for(const s of [-1,1])b(s*(w-a)/2,h*.44,0,a,h*.6,d,fill,65);
       b(0,h*.59,-d*.435,w-32,h*.68,d*.12,fill,45)
     }
     for(let i=0;i<n;i++){
       const width=(w-2*a)/n,x=(i-(n-1)/2)*width;
       b(x,seat,d*.051,width-7,h*.185,d*.895,fill,61);
       b(x,h*.737,-d*(dining?.396:.305),width-6,h*.53,d*.218,fill,82).rotation.x=-.14
     }
     if(!dining&&decor){
      const size=Math.min(435,h*.49,w*.38);
      for(const s of n===3?[-1,1]:[1]){
       const x=s*(w/2-a-size*.52);
       cushion(x,h*.76,-d*.015,size,size,180,fabric(s===1?'#c17a4f':'#f0dab9'),s*-.17,-.26);
       if(n===3)cushion(x*.66,h*.69,d*.132,size*.92,size*.72,148,{color:s===1?'#efe5cd':'#4a6058',pattern:'weave'},s*-.13,-.3)
      }
     }
     if(n===3&&parent===scene)styling(false)
   }else if(['queen','single'].includes(k)){
     const mattress=Math.min(h*.74,Math.max(330,Math.min(h*.51,555)));
     b(0,mattress*.17,0,w*.92,mattress*.3,d*.96,walnut,25);
     b(0,mattress*.44,0,w*.98,mattress*.46,d*.98,fill,46);
     const n=w>1200?8:5;
     for(let i=0;i<n;i++)b((i-(n-1)/2)*w/n,h*.5,-d*.465,w/n-4,h,d*.07,fill,45);
     b(0,mattress*.79,20,w*.968,mattress*.43,d*.91,'#fff9f0',68);
     b(0,mattress+18,d*.14,w*.934,90,d*.67,fabric('#f8efe2'),40);
     cover(mattress+74,d*.145,d*.76,180,fabric('#f6f0e7'),42);
     const pillows=w>1150?[-1,1]:[0],pw=pillows.length===2?w*.47:w*.82;
     for(const s of pillows){
      cushion(s*w*.233,mattress+147,-d*.307,pw,339,190,fabric('#fff7ed'),-.031*s,-.51);
      if(decor)cushion(s*w*.212,mattress+162,-d*.208,pw*.91,303,165,fabric('#e1d2c1'),.032*s,-.32)
     }
     if(decor){
      const accent=fill.finish==='fabric'&&!fill.photo?fill.color:'#60766c';
      cover(mattress+105,d*.342,d*.321,212,{pattern:'weave',color:accent},21);
      cushion(0,mattress+181,-d*.121,Math.min(614,w*.53),240,158,{pattern:'weave',color:accent},.025,-.19)
     }
     styling(true)
   }else if(['coffee','dining','diningSet','desk','wfh'].includes(k)){
     const set=k==='diningSet',depth=set?d*.54:d;
     legs(h-46,56,depth);b(0,h-23,0,w,46,depth,fill,22);
     if(set)for(const sign of [-1,1])for(const n of [-1,0,1]){
       const x=w*.32*n,z=d*sign*.384,cw=Math.min(440,w*.30),cd=Math.min(398,d*.22);
       const seat=Math.min(452,h*.58);
       b(x,seat-36,z,cw,78,cd,fabric('#cdbc9f'),38);
       b(x,seat+145,sign*d*.47,cw,394,65,fabric('#cdbc9f'),30).rotation.x=.09*sign;
       for(const u of [-1,1])for(const v of [-1,1]){
        const leg=cylinder(x+u*cw*.385,(seat-56)/2,z+v*cd*.37,24,14,seat-56,walnut);
        leg.rotation.x=-.078*v;leg.rotation.z=.085*u
       }
       if(decor&&cw>310&&depth>=665){
        const pz=sign*depth*.295;
        const gx=x+126,gz=pz-sign*166;
        const glass={color:'#e2f1eb',finish:'glass',alpha:.33};
        cylinder(gx,h+5,gz,29,30,5,metal);
        cylinder(gx,h+35,gz,3,4,57,metal);
        lathe(gx,h+62,gz,[[1,0],[24,11],[38,45],[33,96],[31,96],[36,45],[22,13]],glass);
        cylinder(gx,h+92,gz,33,18,27,'#713225');
        cylinder(x,h+3,pz,158,158,6,'#92755c');
        cylinder(x,h+14,pz,129,99,20,white);
        cylinder(x,h+32,pz,87,57,23,'#8a9b8c');
        for(const side of [-1,1])b(x+side*169,h+6,pz,10,6,157,brass)
       }
     }
     if(decor&&(k==='dining'||set))vase(0,h,0,Math.min(1,w/620,depth/540));
     if(decor&&k==='coffee'){
      const size=Math.min(w,d,640);
      b(-w*.18,h+16,0,size*.48,32,size*.38,'#f2ddbf');
      b(-w*.18,h+50,0,size*.44,36,size*.31,'#435449').rotation.y=.14;
      vase(w*.25,h,0,size/1160)
     }
   }else if(k==='lamp'||k==='pendantLight'){
     const pendant=k==='pendantLight';
     if(pendant&&decor){
      const j=Math.min(w,d)*.46;
      cylinder(0,h*.98,0,78,78,h*.04,brass);
      for(const sign of [-1,0,1]){
       const rad=j*(sign===0?1:.77),level=(.24+sign*.185)*h;
       cylinder(0,level,0,rad,rad,32,{color:'#ffe0ab',glow:lights});
       for(const side of [-1,1]){
        const rim=new T.TorusGeometry(rad,9,8,64);
        shape(rim,0,level+side*18,0,brass).rotation.x=Math.PI/2
       }
       for(let a=0;a<3;a++){
        const angle=a*2.094+sign*.8;
        const p=new T.Vector3(Math.sin(angle)*rad,level,Math.cos(angle)*rad);
        const wire=new T.Vector3(0,h,0).sub(p);
        const m=cylinder(p.x*.5,(level+h)*.5,p.z*.5,2,2,wire.length(),brass);
        m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),wire.normalize())
       }
      }
      if(lights)bulb(-45,0xffbd74,580000);
      return
     }
     cylinder(0,h*.42,0,13,13,h*.84,brass);
     if(!pendant)b(0,20,0,w*.67,40,w*.67,brass);
     const shade=new T.Mesh(new T.CylinderGeometry(w*.29,w*.49,h*.34,36),material(pendant?'#31332c':{color:'#f9e6bf',glow:lights},w,h));
     shade.position.y=pendant?h*.19:h*.79;shade.userData=group.userData;group.add(shade);
     if(lights){cylinder(0,pendant?10:h*.61,0,w*.32,w*.32,13,{color:'#ffdda4',glow:true});bulb(pendant?-45:h*.58,0xffbd6b,168000)}
   }else if(/Light$|ledStrip/.test(k)){
     b(0,h/2,0,w,h,d,{color:lights?'#ffebbf':'#dedcd1',glow:lights});if(lights)bulb(-50,0xffe0b0,690000)
   }else if(k==='shower'){
     const glass={finish:'glass',color:'#bfdbda',alpha:.19};
     b(0,18,0,w,36,d,stone,12);
     const side=w*.484;
     b(side,h*.5,0,12,h,d,glass).castShadow=false;
     b(0,h*.5,d*.48,w*.98,h,12,glass).castShadow=false;
     for(const s of [-1,1])b(s*side,h*.5,d*.48,18,h,18,black);
     b(0,h,d*.48,w,20,24,black);b(side,h,0,24,20,d,black);
     b(w*.11,h*.49,d*.49,20,270,26,brass);
     cylinder(0,h*.684,-d*.43,12,12,h*.566,black);
     b(0,h*.965,-d*.31,22,23,d*.26,black);
     cylinder(0,h*.951,-d*.18,119,119,32,black);
     b(0,h*.46,-d*.43,202,48,85,black,12);
     cylinder(0,39,-d*.2,43,43,6,metal)
   }else if(k==='wc'){
     b(0,h*.662,-d*.37,w*.98,h*.675,d*.26,white,42);
     b(0,h-.5,-d*.37,w*.26,6,d*.09,metal,2);
     lathe(0,0,d*.07,[[0,0],[w*.29,0],[w*.315,h*.24],[w*.47,h*.39],[w*.48,h*.51],[0,h*.51]],white).scale.z=d*.80/w;
     cylinder(0,h*.52,d*.07,w*.46,w*.46,11,'#b0aba2').scale.z=d*.81/w;
     cylinder(0,h*.55,d*.07,w*.49,w*.49,32,white).scale.z=d*.81/w
   }else if(k==='rangeHood'){
     b(0,h*.54,-d*.232,w*.39,h*.9,d*.5,metal,10);
     b(0,h*.087,0,w,h*.17,d,black,12);
     if(lights)b(0,-1,0,w*.64,8,d*.096,{color:'#ffe0b1',glow:true})
   }else if(k==='hob'){
     b(0,h*.36,0,w,h*.72,d,black,14);
     const size=Math.min(w*.103,d*.165);
     for(const s of [-1,1])for(const q of [-1,1]){
      const x=s*w*.247,z=q*d*.219;
      cylinder(x,h*.78,z,size,size,h*.16,metal);cylinder(x,h*.90,z,size*.84,size*.84,h*.15,black);
      for(const a of [0,Math.PI/2])b(x,h,z,8,9,size*2.36,'#58504e').rotation.y=a
     }
   }else if(['wallTv','television','mirror'].includes(k)){
     const depth=Math.min(d,62);
     b(0,h/2,-d/2+depth/2,w,h,depth,black,11);if(k==='mirror')mirror(group,0,h/2,-d/2+depth+1,w*.98,h*.96,false);
     else{
      if(decor&&!r.surfaces?.wall&&k==='wallTv'&&d>65&&printWall(t,edges,r.items.filter(i=>i.type!=='tv'),0,H,w*1.36)){
       const high=H-128;
       fluting(group,0,high/2-mount,-d/2+1,w*1.36,high,1,{color:'#b18259',finish:'wood',texture:'dark'});
       b(0,h/2,-d/2+24,w*1.15,h*1.24,22,'#8f7969');
       if(lights)for(const sign of [-1,1])b(sign*w*.58,h/2,-d/2+25,6,h*1.24,12,{color:'#ffcb7e',glow:true})
      }
      const screen=b(0,h/2,-d/2+depth+1,w*.98,h*.96,7,'#15202d');
      if(decor&&k==='wallTv'&&mirrors.length<2){
       mirror(group,0,h/2,-d/2+depth+6,w*.974,h*.955,false);
       const glass=mirrors.at(-1).pane.material;glass.color.set('#5c5d5e');
      }
     }
   }   else if(['fridge','washer','microwave','oven','dishwasher','ovenTower','microTall'].includes(k)){
     b(0,h/2,0,w-6,h,d-8,metal,12);const fridge=k==='fridge';
     b(0,h*.54,d*.5,w-20,fridge?14:h*.57,17,black);
     b(0,h*.79,d*.52,w*.8,24,45,'#585957');
     if(k==='oven')b(0,h*.5,d*.52,w*.79,h*.34,12,'#393c3b');
   }else{
     const vanity=k==='vanityMirror'||k==='mirrorDresser',counter=['sink','base','drawers','island','vanity','vanityMirror','mirrorDresser'].includes(k);
     const top=vanity?h*.46:h,loft=hasLoft(t)?top*.22:0,plinth=mount?0:Math.min(top*.12,80),toe=counter?35:0;
     b(0,plinth/2,0,w*.94,plinth,d*.83,'#48413a');
     if(k==='glassWall'&&d>80){
      b(0,top/2,-d*.47,w,top,18,part.side||fill);
      for(const sign of [-1,1])b(sign*(w/2-12),top/2,-12,23,top,d-26,part.side||fill);
      for(const at of [12,top/3,top*2/3,top-12])b(0,at,-14,w,22,d-30,part.side||fill);
      if(decor)for(const at of [24,top/3+11])for(const x of [-.32,0,.32]){
       cylinder(w*x,at+36,0,82,58,72,white);cylinder(w*x,at+92,0,72,48,44,stone)
      }
     }else b(0,(top+plinth-toe)/2,-13,w-5,top-plinth-toe,d-26,part.side||fill,5);
     const count=Math.max(1,t.doors??(k==='pantry'?1:k==='wardrobe'?4:2));
     function doors(y,height,n,ref){
       for(let i=0;i<n;i++){
         const x=(i+.5)*w/n-w/2;
         b(x,y+height/2,d/2-12,w/n-7,height-7,23,ref,3);
         if(k==='glassWall')for(const side of [-1,1])b(x+side*(w/n/2-16),y+height/2,d/2,22,height,22,brass);
         if(t.doors!==0)b(x+(i%2?-1:1)*(w/n/2-40),y+height*.49,d/2+14,13,Math.min(height*.43,265),20,brass,6);
       }
     }
     if(k==='wall'||k==='glassWall'){
      const lower=r.items.find(i=>['sink','base','drawers'].includes(i.type)&&i.x===t.x&&i.y===t.y&&(i.facing||0)===facing);
      if(decor&&lower&&mount>lower.h&&!r.surfaces?.wall){
       const span=mount-lower.h;
       b(0,-span/2,-d/2+10,w-1,span,19,{color:'#e0d2bb',pattern:'tile'});
       if(lights)b(0,-6,-d/2+27,w-3,13,9,{color:'#ffdb95',glow:true})
      }
     }
     const front=part.front||t.materialRef||(k==='glassWall'?{color:'#718581',finish:'glass'}:fill);
     if(k==='drawers')for(let j=0;j<3;j++){
       const height=(top-plinth-toe)/3;b(0,plinth+(j+.5)*height,d/2-12,w-7,height-8,22,front);b(0,plinth+(j+.74)*height,d/2+12,w*.35,12,21,brass)
     }else doors(plinth,top-plinth-toe-loft,count,front);
     if(loft)doors(top-loft,loft,count,part.loft||fill);
     if(counter)b(0,top-17,6,w+3,34,d+35,part.top||stone,5);
     if(k==='nightstand'&&decor&&mount+top+460<H){
       const radius=Math.min(144,w*.39,d*.39);
       lathe(0,top,0,[[0,0],[64,0],[81,47],[83,111],[36,176],[26,215]],'#ede1c9');
       cylinder(0,top+210,0,14,14,115,brass);
       cylinder(0,top+314,0,radius*.74,radius,179,{color:'#e9c99a',glow:lights});
       cylinder(0,top+413,0,12,12,20,brass);
       if(lights)bulb(top+345,0xffb969,107000)
     }
     const basin=k==='vanityMirror'||k==='vanity';
     if(k==='sink'&&lights)bulb(top+435,0xffdb94,172000);
     if(decor&&k==='wall'&&lights)bulb(-140,0xffd391,80800);
     if(decor&&k==='sink'){
      const onCounter=x=>r.items.some(i=>['drawers','base'].includes(i.type)&&i.h===top&&i.y===t.y&&i.x<=x&&i.x+i.w>=x);
      const left=facing===0&&onCounter(t.x-405)&&onCounter(t.x+t.w+799);
      if(left){
       b(-w*.52-185,top+173,-d*.435,257,345,27,walnut,27).rotation.z=-.085;
       b(-w*.52-185,top+405,-d*.435,59,151,23,walnut,25).rotation.z=-.085;
       b(-w*.52-290,top+134,-d*.38,208,268,32,{color:'#bd946b',finish:'wood'},29).rotation.z=.15;
       for(const j of [0,1,2]){
        const m=207-41*j,x=w*.5+122+132*j;
        cylinder(x,top+m/2,-142,55,55,m,'#ddd5c2');
        cylinder(x,top+m,-142,57,57,20,walnut);
        cylinder(x,top+m+17,-142,12,12,17,brass);
       }
       planter(group,w*.5+694,-89,.31).position.y=top
      }
     }
     if(k==='sink'||basin){
      if(basin){
       const radius=Math.min(w*.36,d*.369);
       lathe(0,top,d*.06,[[0,0],[radius*.64,0],[radius,118],[radius,130],[radius-13,130],[radius*.64,24],[0,24]],white).scale.x=Math.min(w*.395/radius,1.45)
      }else{
       b(0,top+3,0,w*.72,9,d*.62,metal,4);
       b(0,top+8,0,w*.68,4,d*.56,'#687374',2)
      }
      const z=-d*.363,y=top+315;
      tube([[0,top,z],[0,y-60,z],[0,y,z+40],[0,y+5,z+120],[0,y-58,z+156]],14,basin?brass:metal);
      if(decor&&w>560){
       cylinder(-w*.409,top+66,-d*.21,32,32,135,'#955c36');
       cylinder(-w*.409,top+153,-d*.21,13,13,43,black);
       b(-w*.409+14,top+176,-d*.21,55,7,10,black)
      }
     }
     if(vanity){
       const size=Math.min((h-top)*.77,w*.79),at=h-size/2-62;
       const disc=(z,radius,ref)=>{cylinder(0,at,z,radius,radius,16,ref).rotation.x=Math.PI/2};
       if(k==='mirrorDresser'&&decor){
        b(0,(top+h)/2,-d*.48,w,h-top,12,'#765237');
        const n=Math.max(8,Math.ceil(w/39));
        for(let i=0;i<n;i++)b(w*((i+.5)/n-.5),(top+h)/2,-d*.466,w/n-6,h-top,13,part.side||fill,4)
       }
       disc(-d*.431,size*.5,brass);mirror(group,0,at,-d*.431+10,size*.957,size*.957,true);
       if(lights)disc(-d*.431-6,size*.51,{color:'#ffe0ab',glow:true});
       if(k==='mirrorDresser'&&decor)vase(-w*.354,top,0,.61)
     }
     if(mount>1000&&lights)b(0,-5,d*.33,w*.96,11,20,{color:'#ffe0ab',glow:true});
   }
 }
 const maps=new Map(),garden=new Image();
 garden.onload=()=>{
   if(closed)return;
   for(const key of ['day','night']){
    const map=maps.get(key);if(!map)continue;
    map.image=skyline(key==='day',garden);map.needsUpdate=true
   }
   draw()
 };
 garden.src='/studio-garden.jpg';

 function cached(key,make){
  if(!maps.has(key)){
   const t=new T.CanvasTexture(make());t.colorSpace=T.SRGBColorSpace;
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(4,gl.capabilities.getMaxAnisotropy());
   maps.set(key,t)
  }
  return maps.get(key)
 }
 function cloth(){
  const c=document.createElement('canvas');c.width=c.height=256;
  const g=c.getContext('2d'),a=g.createImageData(256,256);
  let seed=120;
  for(let j=0;j<a.data.length;j+=4){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const value=226+seed/4294967296*21+5*Math.sin(j*.5)+3*Math.sin((j>>10)*2.1);
   a.data.set([value,value,value,255],j)
  }
  g.putImageData(a,0,0);return c
 }
 function contact(t){
  if(t.mountHeight||/Light|^wall|ledStrip|mirror$/.test(t.type))return;
  const map=cached('shadow',()=>{
   const c=document.createElement('canvas');c.width=c.height=128;
   const g=c.getContext('2d');g.filter='blur(10px)';g.fillStyle='#fff';g.fillRect(19,19,90,90);
   return c
  });
  const shadow=new T.Mesh(new T.PlaneGeometry(t.w*1.32,t.d*1.32),new T.MeshBasicMaterial({map,color:0x261810,transparent:true,opacity:.4,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;shadow.position.set(t.x+t.w/2,9,t.y+t.d/2);shadow.userData.contact=true;scene.add(shadow)
 }
 function rail(group,lo,hi,z){
  const w=hi-lo,x=(lo+hi)/2,posts=Math.max(1,Math.ceil(w/1120)),paint='#373c39';
  const b=(x,y,w,h,d,color)=>box(group,x,y,z,w,h,d,color);
  b(x,75,w,150,110,'#c8b8a5');b(x,1090,w+12,48,67,paint);
  for(let i=0;i<=posts;i++)b(lo+w*i/posts,620,40,975,43,paint);
  const glass=b(x,618,w,881,12,{finish:'glass',color:'#98becc',alpha:.22});
  glass.castShadow=false;b(x,189,w,20,29,paint)
 }
 function curtains(group,lo,hi,s){
  const width=Math.min(416,(hi-lo)*.185);
  for(const edge of [lo,hi]){
   const g=new T.PlaneGeometry(width,H-114,40,4),a=g.attributes.position;
   for(let i=0;i<a.count;i++){
    const x=a.getX(i),u=x/width+.5;
    a.setXYZ(i,x*(1-.1*a.getY(i)/H),a.getY(i),31*Math.sin(u*25)+6*Math.cos(u*51))
   }
   g.computeVertexNormals();
   const m=material({color:'#dfc7a9',finish:'fabric',sheer:true},width,H);
   m.side=T.DoubleSide;
   const mesh=new T.Mesh(g,m);mesh.position.set(edge+(edge===lo?1:-1)*width*.28,H/2-40,s*95);
   mesh.receiveShadow=true;mesh.castShadow=true;group.add(mesh)
  }
 }

 function release(){
   for(const {pane,target} of mirrors){pane.material.dispose();target.dispose()}
   mirrors.length=0;
   if(exterior){exterior.material.dispose();exterior=null}
   scene.traverse(o=>{if(o.isMesh)o.geometry.dispose();if(o.userData.contact)o.material.dispose();if(o.userData.title){o.material.map.dispose();o.material.dispose()}if(o.isLight)o.dispose?.()});
   ceiling?.material.dispose();scene.clear();walls.length=0;geos.clear();mats.forEach(m=>{if(m.map&&![...maps.values()].includes(m.map))m.map.dispose();m.dispose()});mats.clear();
   scene.background=null;plan=null;track=null;flat=null;
   if(closed){grade?.dispose();garden.onload=null;for(const tex of maps.values())tex.dispose();textures.forEach(x=>x.dispose());textures.clear()}
 }
 function build(room,config,presenting=false,space=null){
  if(!flat&&presenting&&walk&&!plan&&r===room&&decor===config.decor&&lights===config.lights&&day===config.day)return;
  decor=config.decor!==false;host.dataset.decor=String(decor);
  if(!space)release();
  gl.shadowMap.needsUpdate=true;r=room;W=r.width;D=r.depth;H=r.height||2700;lights=config.lights;day=config.day;full=config.full;
  const pts=r.outline||[{x:0,y:0},{x:W,y:0},{x:W,y:D},{x:0,y:D}];
  const floorShape=new T.Shape(pts.map(p=>new T.Vector2(p.x,-p.y)));
  const geoFloor=new T.ShapeGeometry(floorShape),uv=geoFloor.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/W,uv.getY(i)/D);
  ceiling=new T.Mesh(geoFloor,new T.MeshStandardMaterial({side:T.BackSide,color:'#fcfaf6',roughness:.94}));
  ceiling.rotation.x=-Math.PI/2;ceiling.position.y=H;ceiling.visible=walk;scene.add(ceiling);
  outdoor=isBalcony(r);edges=space?.edges||envelope(r,config.rooms);viewEdge=outlook(edges);
  if(space){
   ceiling.visible=!outdoor||r.surfaces?.balcony==='upvc';
   ceiling.userData.contact=true;
  }
  const bath=r.kind==='bath',tile={color:'#fffaf2',pattern:'tile'};
  const floor=new T.Mesh(geoFloor,material(r.surfaces?.floor||(bath?tile:null)||(outdoor?{texture:'dark',color:'#bb9372'}:null)||{texture:'warm',color:'#d6bc99',grain:'horizontal'},W,D));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  if(!r.surfaces?.floor&&!bath){
   // UV-preserving joints, clipped to the supplied polygon by the floor mesh.
   const board=cached('boards',()=>{
    const c=document.createElement('canvas');c.width=c.height=512;
    const ctx=c.getContext('2d');ctx.fillStyle='#381e0b73';
    for(let i=0;i<8;i++){ctx.fillRect(0,i*64,512,1);ctx.fillRect((i*211)%512,i*64,1,64)}
    return c
   });board.repeat.set(W/1550,D/1400);board.needsUpdate=true;
   const seams=new T.Mesh(geoFloor,new T.MeshBasicMaterial({map:board,transparent:true,depthWrite:false,opacity:.64}));
   seams.rotation.x=-Math.PI/2;seams.position.y=1;seams.userData.contact=true;scene.add(seams)
  }
  if(!space||!exterior){
  const skyMap=cached(day?'day':'night',()=>skyline(day,garden));
  skyMap.wrapS=T.RepeatWrapping;
  exterior=new T.Mesh(new T.SphereGeometry(34500,64,40),new T.MeshBasicMaterial({map:skyMap,side:T.BackSide,fog:false,toneMapped:false}));
  // Distant, world-locked sun. Geometry in front still occludes the sky.
  exterior.material.onBeforeCompile=shader=>{
   shader.uniforms.sunset=sunset;shader.uniforms.sunVector=sunVector;
   shader.vertexShader='varying vec3 skyRay;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    skyRay=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;`);
   shader.fragmentShader='varying vec3 skyRay; uniform float sunset; uniform vec3 sunVector;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 rd=normalize(skyRay);
    float sep=distance(rd,sunVector);
    float sky=smoothstep(.026,.083,rd.y);
    vec3 bronze=outgoingLight*vec3(1.21,.73,.46);
    vec3 sunsetCloud=mix(vec3(1.,.38,.112),vec3(.24,.31,.47),smoothstep(.07,.64,rd.y));
    bronze=mix(bronze,sunsetCloud*pow(max(vec3(.02),outgoingLight),vec3(.48)),sky*.81);
    outgoingLight=mix(outgoingLight,bronze,sunset);
    outgoingLight+=sunset*vec3(1.,.53,.18)*(.55*exp(-sep*4.5)+1.2*exp(-sep*23.));
    outgoingLight=mix(outgoingLight,vec3(1.,.95,.72),(1.-smoothstep(.019,.024,sep))*sunset*sky);
    #include <opaque_fragment>`)
  };
  exterior.rotation.y=1.18;
  exterior.position.set(W/2,1470,D/2);exterior.visible=false;scene.add(exterior);
  }
  const decks=new Set();
  for(const e of edges){
   const {len,sign:s}=e;
   const group=new T.Group();group.position.set(e.x,0,e.y);group.rotation.y=-Math.atan2(e.uy,e.ux);scene.add(group);
   walls.push({group,x:e.nx,z:e.ny,rail:e.parts.every(p=>p.kind==='rail')});
   const face=r.surfaces?.wall||(bath?tile:'#efe8dd'),frame='#3c4140';
   const b=(x,y,z,w,h,d,ref,rad)=>box(group,x,y,z*s,w,h,d,ref,rad);
   const strip=(x,length,base,top)=>{
    if(length<=0||top<=base)return;
    b(x+length/2,(base+top)/2,-44,length,top-base,88,face);
    if(!base){
     b(x+length/2,46,6,length,92,17,'#c6b8a8',3);
     const fade=cached('floor-contact',()=>{
      const c=document.createElement('canvas');c.width=c.height=64;
      const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,0,64);
      g.addColorStop(0,'#fff0');g.addColorStop(.80,'#ffffff38');g.addColorStop(1,'#ffffffd0');
      ctx.fillStyle=g;ctx.fillRect(0,0,64,64);return c
     });
     const foot=new T.Mesh(new T.PlaneGeometry(length,268),new T.MeshBasicMaterial({color:'#452809',map:fade,transparent:true,opacity:.57,depthWrite:false}));
     foot.rotation.x=-Math.PI/2;foot.rotation.z=s===1?Math.PI:0;
     foot.position.set(x+length/2,3,134*s);foot.userData.contact=true;group.add(foot)
    }
    if(top===H&&!outdoor){
     b(x+length/2,H-63,49,length,126,104,'#f8f3e9');
     b(x+length/2,H-117,105,length,13,7,lights?{glow:true,color:'#ffdc99'}:'#a79078')
    }
   };
   for(const {lo,hi,kind,other,link} of e.parts){
    const mid=(lo+hi)/2,w=hi-lo;
    if(kind==='wall'||kind==='closed'){
     strip(lo,w,0,H);
     if(kind==='closed')b(mid,1060,11,w,2120,28,{texture:'dark',color:'#93715b'});
     continue
    }
    if(kind==='passage'){
     const h=Math.min(2220,H,link.a.r.height||2700,link.b.r.height||2700);
     const wood=link.outside?'#514e44':{texture:'dark',color:'#966747'};
     strip(lo,w,h,H);
     // Finish both jambs and bridge the real thickness between room outlines.
     for(const x of [lo,hi])b(x,h/2,12,55,h,32,wood);
     b(mid,h,12,w+58,62,32,wood);
     if(space===link.a){
      const gap=link.gap+3;
      for(const x of [lo,hi])b(x,h/2,-link.gap/2,48,h,gap,wood);
      b(mid,h,-link.gap/2,w,48,gap,wood);
      b(mid,-11,-link.gap/2,w,24,gap+4,link.outside?stone:'#bd9e7a');
     }
     if(link.outside&&!outdoor&&decor&&w>1250)curtains(group,lo,hi,s);
     continue
    }
    if(kind==='rail'||kind==='upvc'){
     rail(group,lo,hi,-12*s);
     if(kind==='rail')continue
    }
    const glazed=kind==='upvc',win=kind==='window';
    const sill=win?850:0,top=glazed?H:Math.min(2260,H);
    const color=glazed?'#f9f8f1':frame;
    if(!glazed)strip(lo,w,top,H);
    if(win)strip(lo,w,0,sill);
    const n=kind==='door'?1:Math.max(2,Math.ceil(w/1160));
    if(kind==='slider'&&w>1300&&!outdoor){
     // The middle section slides behind the fixed side panel.
     for(const i of [0,.29,1])b(lo+i*w,top/2,0,36,top,66,color);
     for(const y of [17,top-17])b(mid,y,0,w,34,78,color);
     const glass=b(lo+w*.145,top/2,-20,w*.29,top,6,{finish:'glass',color:'#b1d5de',alpha:.08});
     glass.castShadow=false;
     curtains(group,lo,hi,s)
    }else{
    for(let i=0;i<=n;i++)b(lo+w*i/n,(top+sill)/2,0,glazed?53:34,top-sill,60,color);
    for(const y of [sill+15,top-16])b(mid,y,0,w,32,80,color);
    if(kind!=='door'){
     const pane=b(mid,(sill+top)/2,-22,w,top-sill,5,{finish:'glass',color:'#b4dfea',alpha:glazed?.17:.09});
     pane.castShadow=false;
     if(!outdoor&&w>850)curtains(group,lo,hi,s);
     if(win)b(mid,sill,0,w+60,37,175,stone);
    }
    }
    if(!space&&other&&!outdoor&&isBalcony(other)&&!decks.has(other)){
     decks.add(other);
     const dx=other.x-r.x,dy=other.y-r.y,outline=perimeter(other);
     const shape=new T.Shape(outline.map(v=>new T.Vector2(v.x,-v.y)));
     const geometry=new T.ShapeGeometry(shape),uv=geometry.attributes.uv;
     for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)/other.width,uv.getY(k)/other.depth);
     const plane=new T.Mesh(geometry,material(other.surfaces?.floor||{texture:'dark',color:'#bba38d'},other.width,other.depth));
     plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;
     const area=new T.Group();area.position.set(dx,-24,dy);scene.add(area);area.add(plane);
     const gap=Math.max(35,Math.min(...outline.map(p=>(p.x+dx-e.x)*e.nx+(p.y+dy-e.y)*e.ny)));
     b(mid,-46,-gap*.5,w+4,42,gap+6,stone);
     for(const edge of envelope(other,config.rooms)){
      const boundary=new T.Group();
      boundary.position.set(edge.x,0,edge.y);
      boundary.rotation.y=-Math.atan2(edge.uy,edge.ux);area.add(boundary);
      for(const piece of edge.parts){
       if(!['rail','upvc'].includes(piece.kind))continue;
       const start=piece.lo,end=piece.hi;
       rail(boundary,start,end,0);
       if(piece.kind==='upvc'){
        const n=Math.ceil((end-start)/1050);
        for(let j=0;j<=n;j++)box(boundary,start+j*(end-start)/n,H/2,0,54,H,55,white);
        box(boundary,(start+end)/2,H-26,0,end-start,52,64,white);
        box(boundary,(start+end)/2,H/2,0,end-start,H,7,{finish:'glass',color:'#b1d5de',alpha:.14}).castShadow=false
       }
      }
     }
     for(const item of other.items){
      if(!['armchair','chair','coffee','sofa','diningSet'].includes(item.type))continue;
      const entry=new T.Group();area.add(entry);
      furniture(item,entry);
      entry.traverse(o=>{o.userData={}})
     }
     if(decor){
      for(const [x,scale] of [[lo+240,1.0],[hi-260,.6]]){
       const depth=550,px=e.x+x*e.ux+depth*e.nx-dx,pz=e.y+x*e.uy+depth*e.ny-dy;
       if(rugFits(outline,px,pz,398,398)&&!other.items.some(i=>px>i.x-250&&px<i.x+i.w+250&&pz>i.y-250&&pz<i.y+i.d+250))planter(area,px,pz,scale)
      }
     }
    }
   }
  }
  scene.background=null;
  if(!space){
  const sky=new T.HemisphereLight(day?0xfff9ef:0x8ca0de,0xf9cfa5,day?(outdoor?1.78:.49):.23);scene.add(sky);
  const sun=new T.DirectionalLight(0xffd099,day?(viewEdge?3.87:1.28):.07);
  const nx=viewEdge?.nx??-.4,nz=viewEdge?.ny??.71;
  sun.target.position.set(W*.5,0,D*.5);
  sun.position.copy(sun.target.position).add(new T.Vector3(nx+.66*nz,.475,nz-.66*nx).multiplyScalar(8200));
  scene.add(sun,sun.target);
  sun.castShadow=day;sun.shadow.mapSize.set(1024,1024);const span=Math.max(W,D,H)*.85;
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:10,far:50000});sun.shadow.normalBias=6;sun.shadow.bias=-.00035;sun.shadow.camera.updateProjectionMatrix();
  if(viewEdge&&day&&!outdoor){
   const light=new T.PointLight(0xecf6ff,2350000,7600,2);
   light.position.set(viewEdge.cx-viewEdge.nx*100,1770,viewEdge.cy-viewEdge.ny*100);scene.add(light)
  }
  if(lights&&!outdoor){
   const l=new T.PointLight(0xffd6aa,994000,9500,2);l.position.set(W*.51,H-705,D*.54);scene.add(l);
  }
  }
  for(const t of r.items){furniture(t);contact(t)}
  if(decor&&!outdoor&&r.kind==='living'){
   const table=r.items.find(t=>t.type==='diningSet');
   if(table){
    const wall=!(table.facing||0)&&printWall({...table,y:table.y-151,d:table.d+151},edges,r.items,1160,2120,1650);
    if(wall){
     const e=wall.edge,mid=(table.x+table.w/2-e.x)*e.ux+(table.y+table.d/2-e.y)*e.uy;
     const g=walls[edges.indexOf(e)].group;
     box(g,mid,1640,e.sign*18,1490,828,33,'#69462d');
     box(g,mid,1640,e.sign*36,1460,797,6,{pattern:'print1',color:'#c1b4a2'});
     box(g,mid,2155,e.sign*102,620,30,37,brass,8);
     downlight(g,mid,1580,46,1980,1140,e.sign)
    }
    if(!space)for(const [x,z] of [[table.x+table.w+695,table.y+168],[table.x-452,table.y+340]]){
     if(rugFits(edges,x,z,628,628)&&!r.items.some(t=>t.x<x+325&&x-325<t.x+t.w&&t.y<z+325&&z-325<t.y+t.d)){
      planter(scene,x,z,x<table.x?1.06:.75);contact({x:x-199,y:z-199,w:398,d:398})
     }
    }
   }
  }
  host.dataset.balcony=outdoor?r.surfaces?.balcony||'open':'';
  host.dataset.outlook=viewEdge?'yes':'no';
  host.style.background=day?'radial-gradient(ellipse at center,#fcfaf5,#e4e6de)':'radial-gradient(#474845,#202625)';
  if(!presenting){walk=false;shot=null;sunset.value=0;cam.near=12;cam.far=80000;resize()}
 }
 function pose(){
   if(!r)return;
   ceiling.visible=false;exterior.visible=false;
   const aspect=cam.aspect;
   const radius=Math.hypot(W,D,H)*.52;
   const dist=radius/Math.sin(Math.atan(Math.tan(cam.fov*Math.PI/360)*Math.min(1,aspect)))*zoom;
   const center=new T.Vector3(W/2,H*.39,D/2);
   cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(center);
   cam.lookAt(center);walls.forEach(a=>a.group.visible=a.rail||full||a.x*Math.sin(az)+a.z*Math.cos(az)<-.01);draw()
 }
 function dimensions(){
   if(!r||!host.clientWidth||!host.clientHeight)return;
   const width=exportSize?exportSize.width/gl.getPixelRatio():host.clientWidth,height=exportSize?exportSize.height/gl.getPixelRatio():host.clientHeight;
   if(canvas.width!==Math.floor(width*gl.getPixelRatio())||canvas.height!==Math.floor(height*gl.getPixelRatio()))gl.setSize(width,height,false);
   cam.aspect=width/height;cam.updateProjectionMatrix()
 }
 function resize(){
   if(!r)return;
   dimensions();
   if(flat)draw();else if(walk&&shot)film(shot.part,shot.t,shot.moving);else if(!walk)pose()
 }
 // Mount the same room geometry at its real position for first-person travel.
 // Keep the active and visible neighbouring rooms together across thresholds.
 function explore(layout,config,p,here){
   if(!flat||flat.layout!==layout||flat.decor!==config.decor||flat.group!==here.group){
    release();walk=true;shot=null;transition=0;dusk=config.day?.21:0;sunset.value=dusk;
    flat={layout,group:here.group,decor:config.decor,models:new Map()};
    const root=scene;
    for(const room of layout.spaces){
     if(room.group!==here.group)continue;
     const group=new T.Group();group.position.set(room.x,0,room.y);
     flat.models.set(room,group);root.add(group);
     walls.length=0;
     scene=group;
     try{build(room.r,config,true,room)}finally{scene=root}
    }
    exterior.visible=true;scene.add(exterior);
    const bounds=layout.bounds;
    const cx=(bounds.l+bounds.r)/2,cy=(bounds.t+bounds.b)/2;
    exterior.position.set(cx,1500,cy);
    const ambient=new T.HemisphereLight(day?0xfff8ed:0x93a0c5,0xffdbb7,day?1.28:.36);
    const sun=new T.DirectionalLight(0xffdfb0,day?3.25:.12);
    sun.target.position.set(cx,0,cy);
    sun.position.set(cx+5600,4750,cy-8200);
    sunVector.value.set(.5,.16,-1).normalize();
    sun.castShadow=day;sun.shadow.mapSize.set(1536,1536);
    const size=Math.max(3900,Math.hypot(bounds.r-bounds.l,bounds.b-bounds.t)*.62);
    Object.assign(sun.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:20,far:60000});
    sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=8;sun.shadow.bias=-.00032;
    const fill=new T.PointLight(0xffe2bb,lights?1420000:0,6600,2);
    flat.fill=fill;
    scene.add(ambient,sun,sun.target,fill);
    cam.near=20;cam.far=80000;dimensions()
   }
   if(here!==flat.here){
    flat.here=here;
    host.dataset.balcony=isBalcony(here.r)?here.r.surfaces?.balcony||'open':'';
    // Avoid drawing remote rooms behind walls on mobile.
    const near=new Set([here]);
    for(let i=0;i<2;i++)for(const room of [...near])for(const {a,b} of room.doors){near.add(a);near.add(b)}
    for(const [room,group] of flat.models)group.visible=near.has(room);
    gl.shadowMap.needsUpdate=true;
   }
   cam.fov=p.fov;cam.updateProjectionMatrix();
   cam.position.set(p.x,p.eye,p.y);cam.rotation.set(p.pitch,-p.yaw,0,'YXZ');
   flat.fill.position.set(p.x,Math.min((here.r.height||2700)-230,p.eye+790),p.y);
   draw()
 }
 function cameraPoint(x,y){
   const rect=canvas.getBoundingClientRect();
   cam.updateMatrixWorld();
   ray.setFromCamera({x:(x-rect.left)*2/rect.width-1,y:1-(y-rect.top)*2/rect.height},cam);
   if(ray.ray.direction.y>=-.005)return null;
   const v=ray.ray.at(-cam.position.y/ray.ray.direction.y,new T.Vector3());
   return {x:v.x,y:v.z}
 }
 function currentPose(){
   if(plan||flat||!shot||cam.position.y>H)return null;
   const dir=cam.getWorldDirection(new T.Vector3());
   return {x:cam.position.x,y:cam.position.z,pitch:Math.asin(dir.y),yaw:Math.atan2(dir.x,-dir.z),fov:cam.fov,eye:cam.position.y}
 }
 function stage(part,settings){
   start=null;shot=null;cam.near=12;cam.far=80000;transition=0;dusk=0;sunset.value=0;
   if(part.lens==='plan'){
    release();walk=true;r=part.room;decor=settings.decor;day=settings.day;
    plan=filmPlan(scene,settings.rooms,box,material,settings);
    gl.shadowMap.needsUpdate=true;dimensions();
    return
   }
   build(part.room,settings,true);walk=true;
   dimensions();gl.shadowMap.needsUpdate=true;
   track=filmTrack(r,edges,part.lens);
   if(!track)route()
 }
 function film(part,t,moving=false){
   walk=true;shot={part,t,moving};
   const shotLength=part.end-part.start;
   transition=!moving||part.at!=null?0:Math.max(part.start>0?1-t*shotLength/.14:0,part.end<20?1-(1-t)*shotLength/.14:0,0)**2;
   const final=part.lens==='outlook'||part.lens==='terrace';
   dusk=day?(final?.48+.52*easeFilm(t):part.lens==='bedroom'?.22+.26*t:.11):0;
   sunset.value=dusk;
   if(viewEdge) sunVector.value.set(viewEdge.nx+.405*viewEdge.ny,.143,viewEdge.ny-.405*viewEdge.nx).normalize();
   if(plan){
    plan(cam,t);gl.shadowMap.needsUpdate=true;draw();return
   }
   if(exterior)exterior.rotation.y=r.kind==='bedroom'?-1.12:1.18;
   if(track){
    const [x,y,z,a,b,c,fov]=track(t);
    ceiling.visible=!outdoor||r.surfaces?.balcony==='upvc';exterior.visible=true;
    for(const wall of walls)wall.group.visible=true;
    cam.fov=cam.aspect<1?Math.min(92,fov+25):fov;cam.updateProjectionMatrix();
    cam.position.set(x,y,z);cam.lookAt(a,b,c);draw();return
   }
   tour(t,!focus?.from)
 }
 function tour(t,wide){
   const p=t*t*(3-2*t),c=focus;
   if(wide||!c.from){
    // An orbit is also safe in tight rooms where a camera cannot walk.
    ceiling.visible=false;exterior.visible=false;
    const yaw=.72-.56*p,tilt=.67-.12*p;
    cam.fov=40;cam.updateProjectionMatrix();
    const center=new T.Vector3(W/2,H*.43,D/2);
    const radius=Math.hypot(W,D,H)*.52;
    const distance=radius/Math.sin(Math.atan(Math.tan(Math.PI/9)*Math.min(1,cam.aspect)))*(.99-.09*p);
    cam.position.set(Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),Math.cos(yaw)*Math.cos(tilt)).multiplyScalar(distance).add(center);
    cam.lookAt(center);
    walls.forEach(a=>a.group.visible=a.rail||a.x*Math.sin(yaw)+a.z*Math.cos(yaw)<-.01)
   }else{
    ceiling.visible=!outdoor||r.surfaces?.balcony==="upvc";exterior.visible=true;walls.forEach(a=>a.group.visible=true);cam.fov=cam.aspect<1?86:focus.tight?74:62;cam.updateProjectionMatrix();
    cam.position.lerpVectors(c.from,c.to,p);
    cam.lookAt(c.look.x+(p-.5)*c.panX,c.look.y,c.look.z+(p-.5)*c.panZ);
   }
   draw()
 }
 function route(){
  start=null;dimensions();
  // Search clear walkable space and stay within the same interior segment.
  const poly=r.outline;
  const tight=Math.max(W,D)<2600;
  function free(x,z){
   if(edges.some(e=>{
    const u=Math.max(0,Math.min(e.len,(x-e.x)*e.ux+(z-e.y)*e.uy));
    return Math.hypot(x-e.x-u*e.ux,z-e.y-u*e.uy)<110
   }))return false;
   if(poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j];if((a.y>z)!==(b.y>z)&&x<(b.x-a.x)*(z-a.y)/(b.y-a.y)+a.x)yes=!yes
   }if(!yes)return false}
   return !r.items.some(a=>(a.mountHeight||0)<1850&&x>a.x-180&&x<a.x+a.w+180&&z>a.y-180&&z<a.y+a.d+180)
  }
  const open=[];
  for(let i=1;i<16;i++)for(let j=1;j<16;j++)if(free(W*i/16,D*j/16))open.push(new T.Vector3(W*i/16,Math.min(tight?1360:1510,H*.64),D*j/16));
  const avg=r.items.reduce((v,a)=>v.add(new T.Vector3(a.x+a.w/2,0,a.y+a.d/2)),new T.Vector3()).divideScalar(r.items.length||1);
  const look=new T.Vector3(r.items.length?avg.x:W/2,Math.min(1130,H*.4),r.items.length?avg.z:D*.4);
  if(viewEdge){
   const e=viewEdge;
   const focusPoint=new T.Vector3(e.cx,1300,e.cy);
   if(outdoor)focusPoint.add(new T.Vector3(e.nx*850,0,e.ny*850));
   look.lerp(focusPoint,outdoor||!r.items.length?1:.24)
  }
  const focal=r.items.find(t=>['queen','single','sofa','island'].includes(t.type));
  if(focal&&!outdoor){
    const couch=focal.type==='sofa';
    look.lerp(new T.Vector3(focal.x+focal.w/2,couch?910:820,focal.y+focal.d/2),couch?.8:.79)
  }
  if(outdoor&&r.items.length)look.lerp(new T.Vector3(avg.x,730,avg.z),.78);
  if(r.kind==='dressing')look.y=1320;
  const vanity=r.items.find(t=>t.type==='vanityMirror');
  if(r.kind==='bath'&&vanity)look.y=1080;
  // Check the entire segment, even when a camera only grazes an inside corner.
  const clear=v=>outdoor||clearSight(edges,v.x,v.z,look.x,look.z);
  function score(v){
    if(!clear(v))return -Infinity;
    let points=v.distanceTo(look);
    if(vanity&&r.kind==='bath'){
      // Give the basin, shower and WC space in the frame together.
      const a=(vanity.facing||0)*Math.PI/2;
      points+=1.1*((v.x-look.x)*Math.sin(a)+(v.z-look.z)*Math.cos(a));
      points-=1.23*Math.abs((v.x-look.x)*Math.cos(a)-(v.z-look.z)*Math.sin(a))
    }
    for(let i=1;i<12;i++){
     const p=v.clone().lerp(look,i/12);
     if(edges.some(e=>{
       const dx=p.x-e.x,dy=p.z-e.y;
       const along=dx*e.ux+dy*e.uy;
       return along>=0&&along<=e.len&&Math.abs(dx*e.nx+dy*e.ny)<65
     }))points-=outdoor?0:400;
     if(r.items.some(a=>a!==focal&&a.h+(a.mountHeight||0)>p.y-160&&p.x>a.x&&p.x<a.x+a.w&&p.z>a.y&&p.z<a.y+a.d))points-=1300
    }
    if(focal&&!outdoor){
     const facing=(focal.facing||0)*Math.PI/2;
     points+=.78*((v.x-look.x)*Math.sin(facing)+(v.z-look.z)*Math.cos(facing))
    }else if(!viewEdge)points+=v.z*.65;
    return points-Math.abs(v.x-W*.61)*.15
  }
  const scores=new Map(open.map(v=>[v,score(v)]));
  open.sort((a,b)=>scores.get(b)-scores.get(a));
  const from=open[0];if(!from||!clear(from)){focus={from:null};return false}
  const to=open.filter(v=>v.distanceTo(from)<Math.min(1450,from.distanceTo(look)*(tight?.15:.30))&&v.distanceTo(look)>from.distanceTo(look)*.69&&Array.from({length:16},(_,i)=>from.clone().lerp(v,i/15)).every(p=>free(p.x,p.z)&&clear(p))).sort((a,b)=>b.distanceTo(from)-a.distanceTo(from))[0]||from;
  const toward=look.clone().sub(from);toward.y=0;toward.normalize();
  const pan=Math.min(1200,look.distanceTo(from)*(tight?.17:.34));
  focus={from,to,look,tight,panX:-toward.z*pan,panZ:toward.x*pan};return true;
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
 return {build,stage,film,explore,cameraPoint,currentPose,setExportSize,async prepare(rooms){
   const pending=[];
   for(const item of rooms.flatMap(r=>[...r.items,r.surfaces||{}])){
    for(const ref of [item.materialRef,...Object.values(item.parts||{}),item.wall,item.floor]){
     if(ref?.texture||ref?.photo)material(ref,100,100)
    }
   }
   for(const key of ['warm','dark'])material({texture:key},100,100);
   for(const t of textures.values())if(!t.image) {
    pending.push(textureReady.get(t))
   }
   await Promise.all(pending);
   if(!garden.complete)await garden.decode().catch(()=>{});
  },orbit(){walk=false;shot=null;cam.fov=40;resize()},reset(){az=.48;el=.61;zoom=1;pose()},zoom(n){zoom=Math.max(.48,Math.min(2,zoom*n));pose()},dispose(){closed=true;obs.disconnect();release();gl.dispose();gl.forceContextLoss();canvas.remove()}}
}
