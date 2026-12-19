"use strict";
const $=id=>document.getElementById(id), params=new URLSearchParams(location.search);
let project=params.get("project")||"", draft=null, version=0, selected="", mode="2d", rotation=0, planBlob=null, videoBlob=null, audioBlob=null, activeRecorder=null, activeStream=null, busy=false, pending=false, availableProjects=[];
const cacheKey=()=> "interior-inspection:"+ (project||"preview");
const report=(id,msg)=>{$(id).textContent=msg;};
const safeNumber=(n,a,b)=>Math.min(b,Math.max(a,Math.round(Number(n))));
const status=(msg)=>report("status",msg);
const api=()=>"/api/projects/"+encodeURIComponent(project)+"/inspection";
function cache(){try{sessionStorage.setItem(cacheKey(),JSON.stringify({draft,version,pending}));}catch{}}
function loadCache(){try{const c=JSON.parse(sessionStorage.getItem(cacheKey())||"null");if(c?.draft){draft=c.draft;version=c.version;pending=!!c.pending;}}catch{}}
function setBusy(v){busy=v;for(const id of ["analyse","without-audio","save","sample","sample2","project"])$(id).disabled=v||(id==="save"&&!project); }
async function openProject(){
 draft=null;version=0;pending=false;selected="";loadCache();
 if(project){try{const r=await fetch(api(),{cache:"no-store"});const j=await r.json();if(!r.ok)throw Error(j.error||"Project unavailable.");if(!pending){draft=j.data.draft;version=j.data.version;cache();}else if(version!==j.data.version){report("save-status","A newer saved version exists. Reload before saving.");}report("project-status","Project selected · inspection drafts are private.");}catch(e){report("project-status",e.message);}}
 else report("project-status","Choose a project to save the inspection.");
 try{const handoff=JSON.parse(sessionStorage.getItem("interior-inspection-return")||"null");if(handoff?.key===cacheKey()&&draft){const room=draft.rooms.find(r=>r.id===handoff.id);if(room&&handoff.layout){room.width=handoff.layout.width;room.depth=handoff.layout.depth;room.items=handoff.layout.items;room.basis="estimated";pending=true;selected=room.id;cache();}sessionStorage.removeItem("interior-inspection-return");}}catch{}
 render();
}
async function init(){
 setBusy(true);
 try{const r=await fetch("/api/projects?limit=100",{cache:"no-store"});if(r.ok){availableProjects=(await r.json()).data.items;for(const p of availableProjects){const opt=document.createElement("option");opt.value=p.id;opt.textContent=p.name;$("project").append(opt);}if(!availableProjects.some(p=>p.id===project))project="";$("project").value=project;}else report("project-status","Sign in as a contractor to analyse or save.");}catch{}
 try{await openProject();}finally{setBusy(false);}
}
$("project").onchange=()=>{if(busy)return;if(pending&&!confirm("Switch project? Your unsaved draft stays in this tab.")){$("project").value=project;return;}cache();project=$("project").value;history.replaceState(null,"",location.pathname+(project?"?project="+encodeURIComponent(project):""));void openProject();};
function preview(id,file){const el=$(id);if(el.dataset.url)URL.revokeObjectURL(el.dataset.url);el.src=URL.createObjectURL(file);el.dataset.url=el.src;el.hidden=false;}
async function jpeg(img,max=1400){const width=img.videoWidth||img.naturalWidth||img.width,height=img.videoHeight||img.naturalHeight||img.height;if(!width||!height)throw Error("Could not decode image.");let scale=Math.min(1,max/Math.max(width,height));const c=document.createElement("canvas");c.width=Math.round(width*scale);c.height=Math.round(height*scale);c.getContext("2d").drawImage(img,0,0,c.width,c.height);return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error("Image conversion failed.")),"image/jpeg",.78));}
$("plan").onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const image=await createImageBitmap(file);planBlob=await jpeg(image,1600);image.close();preview("plan-preview",planBlob);report("plan-status","Floor plan ready for analysis.");}catch{report("plan-status","Choose a readable JPG, PNG or WebP.");}};
function setMedia(kind,file){if(kind==="video"){videoBlob=file;preview("video-preview",file);report("video-status","Video ready · AI uses up to four representative frames.");}else{audioBlob=file;preview("audio-preview",file);$("audio-download").href=$("audio-preview").src;$("audio-download").hidden=false;report("audio-status","Audio ready · AI analyses the first 60 seconds.");}}
$("video").onchange=e=>{const f=e.target.files[0];if(f)setMedia("video",f);};
$("audio").onchange=e=>{const f=e.target.files[0];if(f&&f.size<=25000000)setMedia("audio",f);else if(f)report("audio-status","Use a shorter clip under 25 MB.");};
async function record(kind){
 if(activeRecorder?.state==="recording"){activeRecorder.stop();return;}
 if(!$("consent").checked){status("Confirm recording consent first.");return;}
 const button=$(kind==="video"?"camera":"record");const other=$(kind==="video"?"record":"camera");button.disabled=true;other.disabled=true;
 try{activeStream=await navigator.mediaDevices.getUserMedia(kind==="video"?{video:{facingMode:{ideal:"environment"}},audio:false}:{audio:true});if(!$("consent").checked){activeStream.getTracks().forEach(t=>t.stop());return;}
 const chunks=[];activeRecorder=new MediaRecorder(activeStream);const rec=activeRecorder;
 if(kind==="video"){const v=$("video-preview");v.srcObject=activeStream;v.hidden=false;v.muted=true;await v.play().catch(()=>{});}
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
 rec.onstop=()=>{activeStream?.getTracks().forEach(t=>t.stop());activeStream=null;if(kind==="video"){$("video-preview").srcObject=null;$("video-preview").muted=false;}if(chunks.length)setMedia(kind,new Blob(chunks,{type:rec.mimeType}));button.textContent=kind==="video"?"Record walkthrough":"Record conversation";button.disabled=false;other.disabled=false;};
 rec.start(1000);button.textContent="Stop recording";report(kind+"-status","Recording…");
 }catch(e){activeStream?.getTracks().forEach(t=>t.stop());activeStream=null;report(kind+"-status","Recording unavailable. Use upload instead.");other.disabled=false;}finally{button.disabled=false;}
}
$("camera").onclick=()=>void record("video");$("record").onclick=()=>void record("audio");
$("consent").onchange=()=>{if(!$("consent").checked&&activeRecorder?.state==="recording")activeRecorder.stop();};
window.addEventListener("pagehide",()=>{activeStream?.getTracks().forEach(t=>t.stop());});
function waitEvent(target,event,ms=8000){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{target.removeEventListener(event,fn);reject(Error("Could not read media."));},ms);function fn(){clearTimeout(timer);resolve();}target.addEventListener(event,fn,{once:true});});}
async function getFrames(){if(!videoBlob)return [];const v=document.createElement("video");v.preload="auto";v.muted=true;v.playsInline=true;const u=URL.createObjectURL(videoBlob);
 try{const loaded=waitEvent(v,"loadeddata");v.src=u;await loaded;const result=[];if(!Number.isFinite(v.duration)||v.duration<=0){result.push(await jpeg(v,900));return result;}const times=[.08,.35,.65,.9].map(n=>Math.min(v.duration-.01,v.duration*n));for(const t of times){if(Math.abs(v.currentTime-t)>.01){const done=waitEvent(v,"seeked");v.currentTime=Math.max(0,t);await done;}result.push(await jpeg(v,800));}return result;}finally{v.removeAttribute("src");v.load();URL.revokeObjectURL(u);}
}
async function audioWav(){if(!audioBlob)return null;const ctx=new AudioContext();try{const decoded=await ctx.decodeAudioData(await audioBlob.arrayBuffer());const duration=Math.min(60,decoded.duration),offline=new OfflineAudioContext(1,Math.ceil(duration*16000),16000),src=offline.createBufferSource();src.buffer=decoded;src.connect(offline.destination);src.start(0,0,duration);const data=(await offline.startRendering()).getChannelData(0);const buffer=new ArrayBuffer(44+data.length*2),view=new DataView(buffer);const str=(offset,s)=>{for(let i=0;i<s.length;i++)view.setUint8(offset+i,s.charCodeAt(i));};str(0,"RIFF");view.setUint32(4,36+data.length*2,true);str(8,"WAVE");str(12,"fmt ");view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,16000,true);view.setUint32(28,32000,true);view.setUint16(32,2,true);view.setUint16(34,16,true);str(36,"data");view.setUint32(40,data.length*2,true);for(let i=0;i<data.length;i++)view.setInt16(44+i*2,Math.max(-1,Math.min(1,data[i]))*32767,true);return new Blob([buffer],{type:"audio/wav"});}finally{await ctx.close();}}
const sampleItems={living:[{id:1,type:"sofa",x:100,y:100,w:2200,d:880,h:780},{id:2,type:"coffee",x:1200,y:1450,w:1000,d:550,h:420}],bedroom:[{id:1,type:"queen",x:200,y:400,w:1600,d:2100,h:500},{id:2,type:"wardrobe",x:2400,y:0,w:1600,d:620,h:2300}],kitchen:[{id:1,type:"base",x:0,y:0,w:900,d:600,h:860},{id:2,type:"sink",x:900,y:0,w:800,d:600,h:860}]};
function sampleDraft(){const rooms=[["Living / dining","living",0,0,4800,3800],["Bedroom","bedroom",4800,0,4200,3500],["Kitchen","kitchen",0,3800,3200,2900],["Bedroom 2","bedroom",4800,3500,4200,3500],["Entry / hall","other",3200,3800,1600,2900],["Bath","bath",0,6700,2300,2000]].map(([name,kind,x,y,width,depth],i)=>({id:"room-"+(i+1),name,kind,x,y,width,depth,height:2700,basis:"drawing-label",notes:"Example room; not a surveyed property.",items:structuredClone(sampleItems[kind]||[])}));return{source:"sample",summary:"Illustrative apartment floor plan; drawn for the demo.",brief:"Warm wood finishes, two-door wardrobes, comfortable living area and organised kitchen storage.",cautions:["This is a manually prepared sample, not AI output or a real client survey."],rooms};}
async function sample(){if(busy)return;if(draft&&!confirm("Replace the current draft with a sample?"))return;draft=sampleDraft();pending=true;selected=draft.rooms[0].id;$("brief").value=draft.brief;render();cache();const c=document.createElement("canvas");c.width=1050;c.height=1050;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,1050,1050);g.font="bold 24px sans-serif";g.fillStyle="#172f25";g.fillText("SAMPLE FLAT · dimensions in mm",30,38);for(const r of draft.rooms){const x=30+r.x*.105,y=70+r.y*.105,w=r.width*.105,d=r.depth*.105;g.strokeStyle="#233b32";g.lineWidth=3;g.strokeRect(x,y,w,d);g.font="18px sans-serif";g.fillText(r.name,x+9,y+30);g.fillText(r.width+" × "+r.depth,x+9,y+55);}planBlob=await jpeg(c,1400);preview("plan-preview",planBlob);report("plan-status","Sample dimensioned drawing ready. Analyse to test AI.");status("Sample loaded. This is not an AI-generated result.");}
$("sample").onclick=$("sample2").onclick=()=>void sample();
async function analyse(skipAudio){
 if(busy||activeRecorder?.state==="recording"){status("Stop recording before analysis.");return;}
 if(!$("consent").checked){status("Confirm consent before sending media.");return;}
 if(draft&&!confirm("Generate a new AI revision? This will replace the current editable draft (save or download it first if you want to retain it)."))return;
 setBusy(true);status("Preparing media and sampling walkthrough frames…");
 try{const f=new FormData();f.set("consent","yes");let b=$("brief").value.trim();if(draft)b=(b+"\nPrevious brief: "+draft.brief+"\nPrevious rooms: "+draft.rooms.map(r=>r.name+" "+r.width+"×"+r.depth+" at "+r.x+","+r.y).join("; ")).slice(0,5000);f.set("brief",b);
 if(planBlob)f.set("plan",planBlob,"plan.jpg");
 const frames=await getFrames();frames.forEach((frame,i)=>f.append("frame",frame,"frame-"+i+".jpg"));
 if(audioBlob&&!skipAudio){status("Preparing first 60 seconds of conversation…");f.set("audio",await audioWav(),"conversation.wav");}
 status("AI is interpreting the inspection and proposing room geometry…");
 const r=await fetch("/api/interior-ai/inspection",{method:"POST",body:f});const j=await r.json();if(!r.ok)throw Error(j.error||"AI unavailable.");
 draft=j.data;selected=draft.rooms[0].id;pending=true;cache();render();status("AI draft generated. Review the room arrangement and client brief.");
 }catch(e){status(e.message+" Your capture is still available in this tab.");}finally{setBusy(false);}
}
$("analyse").onclick=()=>void analyse(false);$("without-audio").onclick=()=>void analyse(true);
$("interpreted").oninput=()=>{if(draft){draft.brief=$("interpreted").value;pending=true;cache();}};
function paint(){
 if(!draft)return;const c=$("canvas"),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const dpr=Math.min(2,devicePixelRatio||1);c.width=w*dpr;c.height=h*dpr;const g=c.getContext("2d");g.scale(dpr,dpr);
 const rooms=draft.rooms,W=Math.max(...rooms.map(r=>r.x+r.width)),D=Math.max(...rooms.map(r=>r.y+r.depth)),colors={living:"#d1dfcf",bedroom:"#e1cfb7",kitchen:"#c9d9df",bath:"#cbd9cd",other:"#e1e5d9"};
 g.clearRect(0,0,w,h);
 if(mode==="2d"){const s=Math.min((w-40)/W,(h-40)/D),ox=(w-W*s)/2,oy=(h-D*s)/2;for(const r of rooms){const x=ox+r.x*s,y=oy+r.y*s,a=r.width*s,b=r.depth*s;g.fillStyle=colors[r.kind]||"#ddd";g.fillRect(x,y,a,b);g.strokeStyle=r.id===selected?"#136345":"#587162";g.lineWidth=r.id===selected?3:1.4;g.strokeRect(x,y,a,b);for(const i of r.items){g.fillStyle=i.color||"#a98c65";g.fillRect(x+i.x*s,y+i.y*s,i.w*s,i.d*s);g.strokeStyle="#ffffffbb";g.lineWidth=1;g.strokeRect(x+i.x*s,y+i.y*s,i.w*s,i.d*s);}g.fillStyle="#142e24";g.textAlign="center";g.font="600 12px system-ui";g.fillText(r.name,x+a/2,y+b/2,Math.max(20,a-5));}}
 else{const rad=rotation*Math.PI/180,cos=Math.cos(rad),sin=Math.sin(rad),projectRaw=(x,y,z=0)=>{const X=(x-W/2)*cos-(y-D/2)*sin,Y=(x-W/2)*sin+(y-D/2)*cos;return[X-Y,(X+Y)*.48-z*.72];};const all=rooms.flatMap(r=>[[r.x,r.y,0],[r.x+r.width,r.y,0],[r.x,r.y+r.depth,0],[r.x+r.width,r.y+r.depth,r.height]].map(a=>projectRaw(...a)));const minX=Math.min(...all.map(p=>p[0])),maxX=Math.max(...all.map(p=>p[0])),minY=Math.min(...all.map(p=>p[1])),maxY=Math.max(...all.map(p=>p[1]));const s=Math.min((w-36)/(maxX-minX||1),(h-36)/(maxY-minY||1)),ox=w/2-(minX+maxX)*s/2,oy=h/2-(minY+maxY)*s/2;const proj=(x,y,z)=>{const [a,b]=projectRaw(x,y,z);return[ox+a*s,oy+b*s]};const poly=(pts,color,stroke="#708475")=>{g.beginPath();pts.map(p=>proj(...p)).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();g.strokeStyle=stroke;g.lineWidth=.9;g.stroke();};
 const sorted=[...rooms].sort((a,b)=>projectRaw(a.x+a.width/2,a.y+a.depth/2)[1]-projectRaw(b.x+b.width/2,b.y+b.depth/2)[1]);
 for(const r of sorted){const x=r.x,y=r.y,a=r.width,b=r.depth,z=Math.min(r.height,1200);poly([[x,y,0],[x+a,y,0],[x+a,y+b,0],[x,y+b,0]],colors[r.kind]||"#ddd",r.id===selected?"#136345":"#708475");poly([[x,y,0],[x+a,y,0],[x+a,y,z],[x,y,z]],"#dce5d9");poly([[x,y,0],[x,y+b,0],[x,y+b,z],[x,y,z]],"#c7d6ca");for(const i of r.items){const X=x+i.x,Y=y+i.y,A=i.w,B=i.d,Z=i.h,col=i.color||"#c9a877";poly([[X,Y+B,0],[X+A,Y+B,0],[X+A,Y+B,Z],[X,Y+B,Z]],"#a99170");poly([[X+A,Y,0],[X+A,Y+B,0],[X+A,Y+B,Z],[X+A,Y,Z]],"#b19b7c");poly([[X,Y,Z],[X+A,Y,Z],[X+A,Y+B,Z],[X,Y+B,Z]],col);}const [tx,ty]=proj(x+a/2,y+b/2,0);g.fillStyle="#142e24";g.textAlign="center";g.font="600 11px system-ui";g.fillText(r.name,tx,ty,110);}
 }
}
function render(){
 $("empty").hidden=!!draft;$("result").hidden=!draft;report("version",version?(pending?"v"+version+" · unsaved edits":"Saved v"+version):"Not saved");if(!draft)return;
 if(!draft.rooms.some(r=>r.id===selected))selected=draft.rooms[0].id;
 $("interpreted").value=draft.brief;report("summary",draft.summary);$("cautions").replaceChildren(...draft.cautions.map(t=>{const li=document.createElement("li");li.textContent=t;return li;}));
 const list=$("rooms");list.replaceChildren(...draft.rooms.map(r=>{const btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-pressed",String(r.id===selected));btn.textContent=r.name;const s=document.createElement("small");s.textContent=(r.width/1000).toFixed(2)+" × "+(r.depth/1000).toFixed(2)+" m · "+(r.basis==="drawing-label"?"Drawing label":"Estimated");btn.append(s);btn.onclick=()=>{selected=r.id;render();};return btn;}));
 const r=draft.rooms.find(r=>r.id===selected);const edit=$("room-edit");edit.innerHTML='<div class="room-editor"><h3 id="selected-name"></h3><p id="selected-notes"></p><div class="fields"><label>Width (mm)<input id="rw" type="number" min="1000" max="10000"></label><label>Depth (mm)<input id="rd" type="number" min="1000" max="10000"></label><label>X (mm)<input id="rx" type="number" min="0" max="25000"></label><label>Y (mm)<input id="ry" type="number" min="0" max="25000"></label></div><div class="actions"><button class="soft" id="adjust">Adjust room</button><button class="primary" id="editor-open">Open furniture planner</button></div><p id="room-status" role="status"></p></div>';
 report("selected-name",r.name);report("selected-notes",r.notes);$("rw").value=r.width;$("rd").value=r.depth;$("rx").value=r.x;$("ry").value=r.y;
 $("adjust").onclick=()=>{const width=safeNumber($("rw").value,1000,10000),depth=safeNumber($("rd").value,1000,10000),x=safeNumber($("rx").value,0,25000),y=safeNumber($("ry").value,0,25000);if(![width,depth,x,y].every(Number.isFinite)||x+width>30000||y+depth>30000){report("room-status","Check room dimensions.");return;}if(draft.rooms.some(o=>o.id!==r.id&&x<o.x+o.width&&x+width>o.x&&y<o.y+o.depth&&y+depth>o.y)){report("room-status","Room would overlap another room.");return;}if(r.items.some(i=>i.x+i.w>width||i.y+i.d>depth)){report("room-status","Move furniture before reducing the room.");return;}Object.assign(r,{width,depth,x,y,basis:"estimated"});pending=true;cache();render();};
 $("editor-open").disabled=r.width<2200||r.depth<2000;
 $("editor-open").onclick=()=>{cache();sessionStorage.setItem("interior-survey-draft",JSON.stringify({width:r.width,depth:r.depth,verified:false,fixtures:false,items:r.items,next:Math.max(0,...r.items.map(i=>i.id))+1}));sessionStorage.setItem("interior-inspection-handoff",JSON.stringify({key:cacheKey(),project,id:r.id}));location.href="/floor-plan.html?survey=1&inspection=1";};
 $("save").disabled=!project||busy;paint();
}
$("two").onclick=()=>{mode="2d";$("two").classList.add("selected");$("three").classList.remove("selected");paint();};
$("three").onclick=()=>{mode="3d";$("three").classList.add("selected");$("two").classList.remove("selected");paint();};
$("turn").onclick=()=>{rotation=(rotation+90)%360;$("three").click();};
let drag=null;$("canvas").onpointerdown=e=>{if(mode==="3d"){drag={x:e.clientX,rotation};$("canvas").setPointerCapture(e.pointerId);}};$("canvas").onpointermove=e=>{if(drag){rotation=drag.rotation+(e.clientX-drag.x)*.6;paint();}};$("canvas").onpointerup=$("canvas").onpointercancel=()=>drag=null;
new ResizeObserver(paint).observe($("canvas"));
$("save").onclick=async()=>{if(!draft||!project||busy)return;setBusy(true);report("save-status","Saving inspection…");try{const r=await fetch(api(),{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({draft,version})});const j=await r.json();if(!r.ok)throw Error(j.error||"Save failed.");draft=j.data.draft;version=j.data.version;pending=false;cache();report("save-status","Saved to project. Reopen it from Design Studio.");render();}catch(e){report("save-status",e.message);}finally{setBusy(false);$("save").disabled=!project;}};
$("export").onclick=()=>{if(!draft)return;const u=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="flat-inspection-draft.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
void init();
