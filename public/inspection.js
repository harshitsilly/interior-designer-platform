"use strict";
const $=id=>document.getElementById(id), params=new URLSearchParams(location.search);
let planTransform=null,vertexDrag=null;
let project=params.get("project")||"", draft=null, version=0, selected="", mode="2d", rotation=0, planBlob=null, videoBlob=null, audioBlob=null, activeRecorder=null, activeStream=null, busy=false, pending=false, availableProjects=[];
const cacheKey=()=> "interior-inspection:"+ (project||"preview");
const report=(id,msg)=>{$(id).textContent=msg;};
const safeNumber=(n,a,b)=>Math.min(b,Math.max(a,Math.round(Number(n))));
const status=(msg)=>report("status",msg);
const api=()=>"/api/projects/"+encodeURIComponent(project)+"/inspection";
function cache(){try{sessionStorage.setItem(cacheKey(),JSON.stringify({draft,version,pending}));}catch{}}
function loadCache(){try{const c=JSON.parse(sessionStorage.getItem(cacheKey())||"null");if(c?.draft){draft=c.draft;version=c.version;pending=!!c.pending;}}catch{}}
function checklist(){
 if(document.documentElement.dataset.film!=="yes"){$("checklist").textContent="Voice and video analysis are available on AI Studio.";return}
 $("checklist").textContent=[["Plan",planBlob],["Video",videoBlob],["Conversation",audioBlob]].map(([k,v])=>k+(v?" ✓":" · optional")).join("   /   ");
}
checklist();
$("refine").onclick=()=>{if(!busy)$("editor-open")?.click()};
$("revise").onclick=()=>{$("brief").focus();$("brief").scrollIntoView({block:"center"})};
// Present the active inspection without a navigation, including unsaved
// drafts. Uploaded media stays in this tab. The player gets room data only.
const tourButton=$("flat-tour");
function basicTour(rooms){
 const modal=document.createElement("dialog"),close=document.createElement("button"),frame=document.createElement("iframe");
 modal.style.cssText="border:0;padding:8px;background:#102f28;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;box-sizing:border-box";
 close.textContent="Exit walkthrough";close.className="soft";close.onclick=()=>modal.close();
 frame.style.cssText="display:block;width:100%;height:calc(100% - 54px);border:0;margin-top:6px";
 frame.title="Flat walkthrough";
 frame.onload=()=>frame.contentWindow?.postMessage({tour:rooms},location.origin);
 frame.src="/walk.html?auto=1&tour=4";
 const exit=e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data==="close-tour")modal.close()};
 modal.onclose=()=>{window.removeEventListener("message",exit);modal.remove();tourButton.focus()};
 window.addEventListener("message",exit);
 modal.append(close,frame);document.body.append(modal);modal.showModal()
}
if(tourButton)tourButton.onclick=async()=>{
 if(busy||!draft?.rooms.length||tourButton.disabled)return;
 if(activeRecorder?.state==="recording"){status("Finish recording before starting the walkthrough.");return}
 const source=draft;
 tourButton.disabled=true;tourButton.textContent="Opening walkthrough…";
 try{
  if(!window.InteriorStudio)await new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   script.onload=resolve;script.onerror=reject;
   script.src="/studio.js?tour=7";document.head.append(script)
  });
  if(draft!==source||busy)return;
  const rooms=source.rooms;
  InteriorStudio.open({rooms,name:source.source==="reference"&&source.summary?.startsWith("Irish Pearls,")?"Irish Pearls":"Inspection",presentationOnly:true,tour:true,exit:()=>tourButton.focus(),fallback:()=>basicTour(rooms)})
 }catch{status("Could not open the walkthrough. Check your connection and try again.")}
 finally{tourButton.disabled=busy;tourButton.textContent="Walkthrough & video"}
};
function setBusy(v){busy=v;if(tourButton)tourButton.disabled=v;for(const id of ["plan","auto-plan","video","audio","camera","record","audio-clips","analyse","without-audio","ocr-plan","save","sample","sample2","irish","project"])$(id).disabled=v||(id==="save"&&!project); }
async function openProject(){
 draft=null;version=0;pending=false;selected="";loadCache();
 if(project){try{const r=await fetch(api(),{cache:"no-store"});const j=await r.json();if(!r.ok)throw Error(j.error||"Project unavailable.");if(!pending){draft=j.data.draft;version=j.data.version;cache();}else if(version!==j.data.version){report("save-status","A newer saved version exists. Reload before saving.");}report("project-status","Project selected · inspection drafts are private.");}catch(e){report("project-status",e.message);}}
 else report("project-status","Choose a project to save the inspection.");
 try{const handoff=JSON.parse(sessionStorage.getItem("interior-inspection-return")||"null");if(handoff?.key===cacheKey()&&draft){const room=draft.rooms.find(r=>r.id===handoff.id);if(room&&handoff.layout){room.width=handoff.layout.width;room.depth=handoff.layout.depth;room.height=handoff.layout.height||room.height;room.items=handoff.layout.items;room.outline=handoff.layout.outline;room.surfaces=handoff.layout.surfaces;room.basis="estimated";pending=true;selected=room.id;cache();}sessionStorage.removeItem("interior-inspection-return");}}catch{}
 try{const focus=JSON.parse(sessionStorage.getItem("interior-inspection-focus"));if(focus?.key===cacheKey()){selected=focus.id;sessionStorage.removeItem("interior-inspection-focus");}}catch{}
 render();void lookupFlatPlans();
}
async function lookupFlatPlans(){
 const box=$("flat-library"),list=$("flat-library-matches");list.replaceChildren();box.hidden=true;
 if(!project||draft)return;
 const id=project,current=availableProjects.find(p=>p.id===id),parts=String(current?.description||"").split("\n"),society=id===params.get("project")&&params.get("society")||parts[0]||"",bhk=id===params.get("project")&&params.get("bhk")||/^Flat type: (.+) BHK$/.exec(parts[1]||"")?.[1]||"";
 if(!society||!bhk)return;
 box.hidden=false;report("flat-library-info",society+" · "+bhk+" BHK. Looking for available layouts…");
 $("builder-search").href="https://www.google.com/search?q="+encodeURIComponent(society+" "+bhk+" BHK official builder floor plan brochure");
 const add=(label,action)=>{const b=document.createElement("button");b.type="button";b.className="soft";b.textContent=label;b.onclick=()=>{if(!busy)action();};list.append(b);};
 if(/\birish pearls?\b/i.test(society)&&bhk==="3")add("Irish Pearls · Towers A–B · 1,590 sq ft",()=>{if(confirm("Use the 1,590 sq ft reference only if this is the correct flat variant?"))irishReference();});
 try{
 const r=await fetch("/api/floor-plan-catalogue?"+new URLSearchParams({society,bhk}));if(!r.ok)throw Error();const {data}=await r.json();
 if(project!==id||draft)return;
 for(const entry of data.items||[])add("Reuse "+entry.label,()=>{if(!confirm("Confirm the tower and unit variant match this saved geometry?"))return;draft=structuredClone(entry.draft);selected=draft.rooms[0].id;pending=true;render();cache();status("Matched layout ready. Attach recordings and refine with AI.");});
 report("flat-library-info",society+" · "+bhk+" BHK · "+(list.children.length?list.children.length+" available layout(s). Confirm the variant before applying.":"No matching floor plan yet. Upload a drawing to build one."));
 }catch{if(project===id)report("flat-library-info",society+" · "+bhk+" BHK · Upload the plan or choose an available reference.");}
}
async function init(){
 setBusy(true);
 try{const r=await fetch("/api/projects?limit=100",{cache:"no-store"});if(r.ok){availableProjects=(await r.json()).data.items;for(const p of availableProjects){const opt=document.createElement("option");opt.value=p.id;opt.textContent=p.name;$("project").append(opt);}if(!availableProjects.some(p=>p.id===project))project="";$("project").value=project;}else report("project-status","Sign in as a contractor to analyse or save.");}catch{}
 try{await openProject();}finally{setBusy(false);autoPlan();}
 const chosen=availableProjects.find(p=>p.id===project);
 if(chosen && project===params.get("project") && params.get("layout")==="irish-ab-1590" && !draft &&
   /\birish pearls?\b/i.test(String(chosen.description||"").split("\n")[0]) &&
   String(chosen.description||"").split("\n").includes("Flat type: 3 BHK")){
   irishReference();
   history.replaceState(null,"",location.pathname+"?project="+encodeURIComponent(project));
 }
}
$("project").onchange=()=>{if(busy)return;if(pending&&!confirm("Switch project? Your unsaved draft stays in this tab.")){$("project").value=project;return;}if(activeStream||activeRecorder?.state==="recording"){$("project").value=project;status("Stop recording before switching.");return}
 if((planBlob||videoBlob||audioBlob)&&!confirm("Clear attached media and switch projects?")){$("project").value=project;return}
 cache();uploadSequence++;preparing=false;planBlob=videoBlob=audioBlob=null;audioClips=[];$("audio-clips").replaceChildren();$("audio-clips").hidden=true;$("consent").checked=false;$("brief").value="";
 for(const key of ["plan","video","audio"]){const el=$(key+"-preview");if(el.dataset.url)URL.revokeObjectURL(el.dataset.url);el.hidden=true;el.removeAttribute("src");$(key).value="";report(key+"-status","")}
 $("audio-download").hidden=true;checklist();project=$("project").value;history.replaceState(null,"",location.pathname+(project?"?project="+encodeURIComponent(project):""));void openProject();};
function preview(id,file){checklist();const el=$(id);if(el.dataset.url)URL.revokeObjectURL(el.dataset.url);el.src=URL.createObjectURL(file);el.dataset.url=el.src;el.hidden=false;}
async function jpeg(img,max=1400){const width=img.videoWidth||img.naturalWidth||img.width,height=img.videoHeight||img.naturalHeight||img.height;if(!width||!height)throw Error("Could not decode image.");let scale=Math.min(1,max/Math.max(width,height));const c=document.createElement("canvas");c.width=Math.round(width*scale);c.height=Math.round(height*scale);c.getContext("2d").drawImage(img,0,0,c.width,c.height);return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error("Image conversion failed.")),"image/jpeg",.78));}
let uploadSequence=0,preparing=false;let audioClips=[];
async function readImage(input){
 try{return await createImageBitmap(input)}catch{
 const img=new Image(),url=URL.createObjectURL(input);
 try{img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}
 }
}
// Infer enclosed spaces from long horizontal and vertical ink strokes.
// Pixel scale is provisional. Never claim device traces are measured.
async function tracePlan(blob){
 const img=await readImage(blob),c=document.createElement("canvas");
 const scale=800/Math.max(img.width,img.height),w=c.width=Math.round(img.width*scale),h=c.height=Math.round(img.height*scale);
 const g=c.getContext("2d");g.drawImage(img,0,0,w,h);img.close?.();
 const pixels=g.getImageData(0,0,w,h).data,n=w*h,ink=new Uint8Array(n),walls=new Uint8Array(n);
 for(let i=0;i<n;i++)ink[i]=(pixels[4*i]+2*pixels[4*i+1]+pixels[4*i+2])<535;
 function strokes(lines,len,stride,step){
  for(let a=0;a<lines;a++){
   let prev=-1000;
   for(let b=0;b<len;){
    const start=b;
    while(b<len&&ink[a*stride+b*step])b++;
    if(b-start>=24){
     for(let k=start-prev<63?prev:start;k<b;k++)walls[a*stride+k*step]=1;
     prev=b;
    }
    b++;
   }
  }
 }
 strokes(h,w,w,1);strokes(w,h,1,w);
 const expanded=walls.slice();for(let i=w*2+2;i<n-w*2-2;i++)if(expanded[i])for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)walls[i+dy*w+dx]=1;
 const queue=new Int32Array(n),boxes=[];
 for(let start=0;start<n;start++){
  if(walls[start])continue;
  let left=w,top=h,right=0,bottom=0,end=1;queue[0]=start;walls[start]=1;
  function visit(i){if(!walls[i]){walls[i]=1;queue[end++]=i}}
  for(let k=0;k<end;k++){
   const i=queue[k],x=i%w,y=Math.floor(i/w);
   left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
   if(x)visit(i-1);if(x<w-1)visit(i+1);if(y)visit(i-w);if(y<h-1)visit(i+w);
  }
  const dx=right-left+1,dy=bottom-top+1;
  if(left>w*.012&&top>h*.012&&right<w*.988&&bottom<h*.988&&right<w-1&&bottom<h-1&&dx>=42&&dy>=42&&end>=n*.005&&end>=dx*dy*.68&&Math.max(dx/dy,dy/dx)<4.5)
   boxes.push({left,top,right,bottom,dx,dy,end});
 }
 const kept=[];
 for(const b of boxes.sort((a,b)=>b.end-a.end)){
  if(kept.length<20&&!kept.some(o=>o.left<=b.right&&b.left<=o.right&&o.top<=b.bottom&&b.top<=o.bottom))kept.push(b);
 }
 if(!kept.length)return null;
 const ox=Math.min(...kept.map(b=>b.left)),oy=Math.min(...kept.map(b=>b.top));
 const unit=Math.min(10000/Math.max(...kept.map(b=>Math.max(b.dx,b.dy))),Math.max(14,1000/Math.min(...kept.map(b=>Math.min(b.dx,b.dy)))));
 const rooms=kept.sort((a,b)=>a.top-b.top||a.left-b.left).map((b,i)=>{
  const x=Math.round((b.left-ox)*unit),y=Math.round((b.top-oy)*unit);
  return {id:"room-"+(i+1),name:"Room "+(i+1),kind:"other",x,y,width:Math.round((b.right+1-ox)*unit)-x,depth:Math.round((b.bottom+1-oy)*unit)-y,height:2700,items:[],basis:"estimated",notes:""};
 }).filter(r=>r.width>=1000&&r.depth>=1000);
 return rooms.length?{source:"reference",rooms,summary:"Partial wall trace · "+rooms.length+" possible spaces. AI unavailable.",brief:$("brief").value.slice(0,5000),cautions:["Approximate rectangles only. Check for missing or extra rooms and adjust boundaries. Scale and height are assumed. Verify all dimensions on site."]}:null;
}
function autoPlan(){
 if(planBlob&&!draft&&!busy&&!preparing&&!videoBlob&&!audioBlob&&!activeRecorder&&$("consent").checked&&$("auto-plan").checked)void analyse(true);
}
$("plan").onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 const seq=++uploadSequence;
 preparing=true;planBlob=null;checklist();
 $("plan-preview").hidden=true;report("plan-status","Preparing image…");status("");
 try{
 const image=await readImage(file);let blob;
 try{blob=await jpeg(image,1600);if(blob.size>850000)blob=await jpeg(image,1100)}finally{image.close?.()}
 if(seq!==uploadSequence)return;
 if(blob.size>850000)throw Error("size");
 planBlob=blob;preview("plan-preview",blob);report("plan-status","Floor plan ready for analysis.");
 }catch(err){if(seq===uploadSequence)report("plan-status",err.message==="size"?"Image is too large. Try a smaller copy.":"Cannot open this image. Choose a readable JPG, PNG or WebP.")}
 finally{if(seq===uploadSequence){preparing=false;autoPlan()}e.target.value=""}
};
function setMedia(kind,file){if(kind==="video"){videoBlob=file;preview("video-preview",file);report("video-status","Video ready · AI uses up to four representative frames.");}else{if(audioClips.length>=10){report("audio-status","Ten conversations are already in this tab. Review or download them before adding more.");return;}audioClips.push(file);const picker=$("audio-clips");picker.append(new Option("Conversation "+audioClips.length,String(audioClips.length-1)));picker.value=String(audioClips.length-1);picker.hidden=false;chooseAudio(audioClips.length-1);}}
function chooseAudio(i){audioBlob=audioClips[i];if(!audioBlob)return;preview("audio-preview",audioBlob);$("audio-download").href=$("audio-preview").src;$("audio-download").hidden=false;report("audio-status","Conversation "+(i+1)+" of "+audioClips.length+" selected · AI analyses up to 60 seconds. Generate a revision to include the next conversation.");}
$("audio-clips").onchange=()=>chooseAudio(Number($("audio-clips").value));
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
$("auto-plan").onchange=()=>autoPlan();
$("consent").onchange=()=>{if(!$("consent").checked&&activeRecorder?.state==="recording")activeRecorder.stop();else autoPlan();};
window.addEventListener("pagehide",()=>{activeStream?.getTracks().forEach(t=>t.stop());});
function waitEvent(target,event,ms=8000){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{target.removeEventListener(event,fn);reject(Error("Could not read media."));},ms);function fn(){clearTimeout(timer);resolve();}target.addEventListener(event,fn,{once:true});});}
async function getFrames(){if(!videoBlob)return [];const v=document.createElement("video");v.preload="auto";v.muted=true;v.playsInline=true;const u=URL.createObjectURL(videoBlob);
 try{const loaded=waitEvent(v,"loadeddata");v.src=u;await loaded;const result=[];if(!Number.isFinite(v.duration)||v.duration<=0){result.push(await jpeg(v,900));return result;}const times=[.08,.35,.65,.9].map(n=>Math.min(v.duration-.01,v.duration*n));for(const t of times){if(Math.abs(v.currentTime-t)>.01){const done=waitEvent(v,"seeked");v.currentTime=Math.max(0,t);await done;}result.push(await jpeg(v,800));}return result;}finally{v.removeAttribute("src");v.load();URL.revokeObjectURL(u);}
}
async function audioWav(){if(!audioBlob)return null;const ctx=new AudioContext();try{const decoded=await ctx.decodeAudioData(await audioBlob.arrayBuffer());const duration=Math.min(60,decoded.duration),offline=new OfflineAudioContext(1,Math.ceil(duration*16000),16000),src=offline.createBufferSource();src.buffer=decoded;src.connect(offline.destination);src.start(0,0,duration);const data=(await offline.startRendering()).getChannelData(0);const buffer=new ArrayBuffer(44+data.length*2),view=new DataView(buffer);const str=(offset,s)=>{for(let i=0;i<s.length;i++)view.setUint8(offset+i,s.charCodeAt(i));};str(0,"RIFF");view.setUint32(4,36+data.length*2,true);str(8,"WAVE");str(12,"fmt ");view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,16000,true);view.setUint32(28,32000,true);view.setUint16(32,2,true);view.setUint16(34,16,true);str(36,"data");view.setUint32(40,data.length*2,true);for(let i=0;i<data.length;i++)view.setInt16(44+i*2,Math.max(-1,Math.min(1,data[i]))*32767,true);return new Blob([buffer],{type:"audio/wav"});}finally{await ctx.close();}}
const sampleItems={living:[{id:1,type:"sofa",x:100,y:100,w:2200,d:880,h:780},{id:2,type:"coffee",x:1200,y:1450,w:1000,d:550,h:420}],bedroom:[{id:1,type:"queen",x:200,y:400,w:1600,d:2100,h:500},{id:2,type:"wardrobe",x:2400,y:0,w:1600,d:620,h:2300}],kitchen:[{id:1,type:"base",x:0,y:0,w:900,d:600,h:860},{id:2,type:"sink",x:900,y:0,w:800,d:600,h:860}]};
function sampleDraft(){const rooms=[["Living / dining","living",0,0,4800,3800],["Bedroom","bedroom",4800,0,4200,3500],["Kitchen","kitchen",0,3800,3200,2900],["Bedroom 2","bedroom",4800,3500,4200,3500],["Entry / hall","other",3200,3800,1600,2900],["Bath","bath",0,6700,2300,2000]].map(([name,kind,x,y,width,depth],i)=>({id:"room-"+(i+1),name,kind,x,y,width,depth,height:2700,basis:"drawing-label",notes:"Example room; not a surveyed property.",items:structuredClone(sampleItems[kind]||[])}));return{source:"sample",summary:"Illustrative apartment floor plan; drawn for the demo.",brief:"Warm wood finishes, two-door wardrobes, comfortable living area and organised kitchen storage.",cautions:["This is a manually prepared sample, not AI output or a real client survey."],rooms};}
function irishReference(){if(busy)return;if(draft&&!confirm("Replace the editable draft with the Irish Pearls reference?"))return;draft={"source":"reference","summary":"Irish Pearls, Towers A–B, 1590 sq.ft. super saleable area. Approximate visual trace of user-provided 3BHK brochure. Carpet area label: 951.75 sq.ft. (88.42 m²). Four balconies and three toilets retained. Wall thickness, shafts and exact openings not surveyed.","brief":"Editable example furniture and finishes for this reference layout. These are illustrative choices. Verify dimensions and services before quoting.","cautions":["Manually traced from the supplied brochure, not an AI reconstruction or measured survey.","The printed room dimensions are shown in each room’s notes. Polygon coordinates approximate the image and may differ from printed dimensions.","Verify site measurements, doors, walls, columns, shafts and MEP positions before design or fabrication."],"rooms":[{"id":"room-1","name":"Living / dining / passage","kind":"living","x":97,"y":4947,"width":6014,"depth":6237,"height":2700,"basis":"estimated","outline":[{"x":0,"y":1552},{"x":2183,"y":1552},{"x":2183,"y":1649},{"x":4753,"y":1649},{"x":4753,"y":0},{"x":6014,"y":0},{"x":6014,"y":3928},{"x":3376,"y":3928},{"x":3376,"y":6237},{"x":0,"y":6237}],"notes":"Drawing labels: living 11′ × 16′6″ (3.3 × 5.0 m); dining 8′9″ × 8′ (2.6 × 2.4 m). Open circulation traced as one stepped polygon.","items":[{"id":1,"type":"sofa","x":12,"y":2130,"w":930,"d":2240,"h":870,"finish":"fabric","color":"#718374","facing":1},{"id":2,"type":"coffee","x":1240,"y":2730,"w":610,"d":1090,"h":398,"finish":"wood","color":"#b38c66","facing":1},{"id":3,"type":"armchair","x":1004,"y":4200,"w":810,"d":780,"h":830,"finish":"fabric","color":"#c58b64","facing":2},{"id":4,"type":"lamp","x":180,"y":1680,"w":370,"d":370,"h":1540,"finish":"matte","color":"#ead9b5"},{"id":5,"type":"diningSet","x":2660,"y":1740,"w":1740,"d":1700,"h":755,"finish":"wood","color":"#b6906f"},{"id":6,"type":"pendantLight","x":3290,"y":2490,"w":475,"d":475,"h":830,"finish":"matte","color":"#544637","mountHeight":1780},{"id":7,"type":"tv","x":5660,"y":2050,"w":345,"d":1510,"h":500,"finish":"wood","color":"#ae865b","facing":3},{"id":8,"type":"wallTv","x":5800,"y":2135,"w":200,"d":1340,"h":768,"finish":"matte","color":"#232421","facing":3,"mountHeight":1010}]},{"id":"room-2","name":"Bedroom 1","kind":"bedroom","x":2425,"y":1203,"width":3657,"depth":3608,"height":2700,"basis":"estimated","outline":[{"x":0,"y":572},{"x":0,"y":0},{"x":1164,"y":0},{"x":1164,"y":572},{"x":3657,"y":572},{"x":3657,"y":3608},{"x":0,"y":3608}],"notes":"Label: 12′3″ × 10′9″ (3.7 × 3.2 m). Includes upper wardrobe recess in the trace.","items":[{"id":1,"type":"queen","x":15,"y":1280,"w":2070,"d":1580,"h":1120,"finish":"fabric","color":"#b29177","facing":1},{"id":2,"type":"nightstand","x":35,"y":790,"w":410,"d":435,"h":515,"finish":"wood","color":"#ac8563","facing":1,"doors":1},{"id":3,"type":"nightstand","x":35,"y":2915,"w":410,"d":435,"h":515,"finish":"wood","color":"#ac8563","facing":1,"doors":1},{"id":4,"type":"wardrobe","x":3050,"y":1020,"w":600,"d":1710,"h":2350,"finish":"wood","color":"#a37e61","facing":3,"doors":3,"doorStyle":"sliding"}]},{"id":"room-3","name":"Master bedroom","kind":"bedroom","x":6305,"y":1775,"width":3346,"depth":3996,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":3346,"y":0},{"x":3346,"y":3996},{"x":0,"y":3996}],"notes":"Label: 10′9″ × 14′ (3.3 × 4.2 m). Dressing zone separately traced.","items":[{"id":1,"type":"queen","x":15,"y":1070,"w":2070,"d":1820,"h":1120,"finish":"fabric","color":"#506667","facing":1},{"id":2,"type":"nightstand","x":35,"y":580,"w":410,"d":435,"h":515,"finish":"wood","color":"#ac8563","facing":1,"doors":1},{"id":4,"type":"wardrobe","x":1145,"y":3390,"w":1430,"d":600,"h":2330,"finish":"wood","color":"#b29069","facing":2,"doors":2,"doorStyle":"sliding"}]},{"id":"room-4","name":"Bedroom 3","kind":"bedroom","x":6305,"y":5907,"width":3182,"depth":3065,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":3182,"y":0},{"x":3182,"y":3065},{"x":0,"y":3065}],"notes":"Label: 10′9″ × 10′9″ (3.2 × 3.2 m).","items":[{"id":1,"type":"queen","x":15,"y":970,"w":2070,"d":1560,"h":1120,"finish":"fabric","color":"#ac8171","facing":1},{"id":3,"type":"nightstand","x":35,"y":2590,"w":410,"d":435,"h":515,"finish":"wood","color":"#ac8563","facing":1,"doors":1},{"id":4,"type":"wardrobe","x":1470,"y":0,"w":1410,"d":580,"h":2300,"finish":"laminate","color":"#c7b49b","facing":0,"doors":2,"doorStyle":"sliding"}]},{"id":"room-5","name":"Kitchen","kind":"kitchen","x":3579,"y":8914,"width":2512,"depth":2270,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":2512,"y":0},{"x":2512,"y":2270},{"x":0,"y":2270}],"notes":"Label: 9′ × 8′ (2.7 × 2.4 m).","items":[{"id":1,"type":"base","x":0,"y":0,"w":620,"d":590,"h":865,"finish":"laminate","color":"#68776d"},{"id":2,"type":"sink","x":620,"y":0,"w":970,"d":590,"h":865,"finish":"laminate","color":"#68776d"},{"id":4,"type":"wall","x":0,"y":0,"w":620,"d":345,"h":790,"finish":"wood","color":"#c69971","mountHeight":1460},{"id":5,"type":"glassWall","x":620,"y":0,"w":970,"d":345,"h":790,"finish":"wood","color":"#785942","mountHeight":1460},{"id":7,"type":"drawers","x":0,"y":590,"w":600,"d":920,"h":865,"finish":"laminate","color":"#68776d","facing":1},{"id":8,"type":"hob","x":70,"y":716,"w":450,"d":685,"h":76,"finish":"matte","color":"#28282b","facing":1,"mountHeight":865},{"id":9,"type":"rangeHood","x":0,"y":671,"w":420,"d":760,"h":700,"finish":"gloss","color":"#2d302d","facing":1,"mountHeight":1490},{"id":10,"type":"fridge","x":1590,"y":0,"w":910,"d":710,"h":1930,"finish":"matte","color":"#adaea7","facing":0}]},{"id":"room-6","name":"Dressing","kind":"dressing","x":9768,"y":4462,"width":1678,"depth":1203,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":1678,"y":0},{"x":1678,"y":1203},{"x":0,"y":1203}],"notes":"Label: 5′6″ × 4′3″ (1.6 × 1.3 m).","items":[{"id":1,"type":"mirrorDresser","x":1262,"y":35,"w":416,"d":1120,"h":2050,"finish":"wood","color":"#b5835d","facing":3}]},{"id":"room-7","name":"Toilet 1","kind":"bath","x":2425,"y":4947,"width":2318,"depth":1504,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":2318,"y":0},{"x":2318,"y":1504},{"x":0,"y":1504}],"notes":"Label: 7′6″ × 5′6″ (2.3 × 1.6 m).","items":[{"id":1,"type":"vanityMirror","x":1510,"y":1040,"w":767,"d":452,"h":1990,"finish":"wood","color":"#b78964","facing":2},{"id":2,"type":"wc","x":900,"y":819,"w":433,"d":670,"h":765,"finish":"gloss","color":"#faf8f3","facing":2},{"id":3,"type":"shower","x":10,"y":566,"w":804,"d":925,"h":2090,"finish":"glass","color":"#bfdadd","facing":2}]},{"id":"room-8","name":"Toilet 2","kind":"bath","x":9826,"y":1785,"width":1639,"depth":2551,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":1639,"y":0},{"x":1639,"y":2551},{"x":0,"y":2551}],"notes":"Label: 5′6″ × 9′ (1.6 × 2.7 m).","items":[{"id":1,"type":"vanityMirror","x":1150,"y":1670,"w":470,"d":845,"h":2020,"finish":"wood","color":"#967359","facing":3},{"id":2,"type":"wc","x":954,"y":1050,"w":670,"d":428,"h":775,"finish":"gloss","color":"#faf8f3","facing":3},{"id":3,"type":"shower","x":645,"y":40,"w":979,"d":850,"h":2120,"finish":"glass","color":"#c8dcdb","facing":3}]},{"id":"room-9","name":"Toilet 3","kind":"bath","x":9622,"y":5907,"width":2018,"depth":1610,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":2018,"y":0},{"x":2018,"y":1610},{"x":0,"y":1610}],"notes":"Label: 6′9″ × 5′9″ (2.0 × 1.7 m).","items":[{"id":1,"type":"shower","x":1142,"y":768,"w":850,"d":823,"h":2100,"finish":"glass","color":"#c8dcdb","facing":2},{"id":2,"type":"wc","x":678,"y":917,"w":418,"d":680,"h":765,"finish":"gloss","color":"#faf8f3","facing":2},{"id":3,"type":"vanityMirror","x":8,"y":1147,"w":625,"d":448,"h":1980,"finish":"wood","color":"#b89770","facing":2}]},{"id":"room-10","name":"Main balcony","kind":"balcony","x":3958,"y":97,"width":5548,"depth":1571,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":5548,"y":0},{"x":5548,"y":1571},{"x":0,"y":1571}],"notes":"Label: 18′6″ × 6′ (5.6 × 1.8 m).","items":[{"id":1,"type":"armchair","x":3340,"y":501,"w":695,"d":727,"h":810,"finish":"fabric","color":"#d1b493","facing":1},{"id":2,"type":"armchair","x":4720,"y":501,"w":695,"d":727,"h":810,"finish":"fabric","color":"#d1b493","facing":3},{"id":3,"type":"coffee","x":4140,"y":607,"w":470,"d":462,"h":395,"finish":"wood","color":"#b18e68"}]},{"id":"room-11","name":"Living balcony","kind":"balcony","x":97,"y":4753,"width":2037,"depth":1600,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":1843,"y":0},{"x":1843,"y":1271},{"x":2037,"y":1271},{"x":2037,"y":1600},{"x":0,"y":1600}],"notes":"Label: 6′9″ × 6′ (2.0 × 1.8 m). Stepped edge.","items":[]},{"id":"room-12","name":"Bedroom balcony","kind":"balcony","x":9603,"y":7663,"width":1794,"depth":1436,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":534,"y":0},{"x":534,"y":291},{"x":1794,"y":291},{"x":1794,"y":1436},{"x":0,"y":1436}],"notes":"Label: 6′ × 4′9″ (1.8 × 1.4 m). Stepped edge.","items":[]},{"id":"room-13","name":"Kitchen balcony","kind":"balcony","x":6353,"y":9283,"width":1697,"depth":1678,"height":2700,"basis":"estimated","outline":[{"x":0,"y":0},{"x":1387,"y":0},{"x":1387,"y":349},{"x":1697,"y":349},{"x":1697,"y":1678},{"x":0,"y":1678}],"notes":"Label: 6′ × 5′5″ (1.8 × 1.6 m). Stepped edge.","items":[]}]};selected=draft.rooms[0].id;pending=true;cache();render();status("Irish Pearls reference loaded · traced polygon geometry, not a survey-grade measurement.");}
$("irish").onclick=irishReference;
async function sample(){if(busy)return;if(draft&&!confirm("Replace the current draft with a sample?"))return;draft=sampleDraft();pending=true;selected=draft.rooms[0].id;$("brief").value=draft.brief;render();cache();const c=document.createElement("canvas");c.width=1050;c.height=1050;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,1050,1050);g.font="bold 24px sans-serif";g.fillStyle="#172f25";g.fillText("SAMPLE FLAT · dimensions in mm",30,38);for(const r of draft.rooms){const x=30+r.x*.105,y=70+r.y*.105,w=r.width*.105,d=r.depth*.105;g.strokeStyle="#233b32";g.lineWidth=3;g.strokeRect(x,y,w,d);g.font="18px sans-serif";g.fillText(r.name,x+9,y+30);g.fillText(r.width+" × "+r.depth,x+9,y+55);}planBlob=await jpeg(c,1400);preview("plan-preview",planBlob);report("plan-status","Sample dimensioned drawing ready. Analyse to test AI.");status("Sample loaded. This is not an AI-generated result.");}
$("sample").onclick=$("sample2").onclick=()=>void sample();
function readPlanLabels(image){
 return new Promise((resolve,reject)=>{
 const frame=document.createElement("iframe");frame.hidden=true;frame.sandbox.add("allow-scripts");const channel=new MessageChannel();
 const finish=(result)=>{clearTimeout(timer);channel.port1.close();frame.remove();if(result?.text?.trim())resolve(result);else reject(Error("Could not read floor-plan labels."));};
 const timer=setTimeout(()=>finish(null),90000);
 channel.port1.onmessage=e=>finish(e.data);frame.onload=()=>frame.contentWindow?.postMessage(image,"*",[channel.port2]);
 frame.srcdoc='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'wasm-unsafe-eval\' https://cdn.jsdelivr.net; worker-src blob:; connect-src https://cdn.jsdelivr.net blob:; img-src blob: data:"><script src="https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js"></script><script>onmessage=async e=>{try{const w=await Tesseract.createWorker("eng+hin",1,{cacheMethod:"none",workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js",corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0"});const r=await w.recognize(e.data,{},{blocks:true,text:true});const lines=(r.data.blocks||[]).flatMap(b=>(b.paragraphs||[]).flatMap(p=>(p.lines||[]).map(l=>({text:l.text,bbox:l.bbox}))));e.ports[0].postMessage({text:r.data.text,lines});await w.terminate()}catch{e.ports[0].postMessage(null)}}</script>';
 document.body.appendChild(frame);
 });
}
async function ocrPlan(f){
 if(!planBlob)throw Error("Attach a dimensioned floor-plan image first.");
 status("Reading drawing labels on this device. The first scan downloads language files…");
 const o=await readPlanLabels(planBlob);
 report("plan-status","Labels extracted locally. Review geometry and dimensions in the draft.");
 const labels=(o.lines||[]).slice(0,45).map(l=>String(l.text).trim()+" @ image pixels "+Math.round(l.bbox?.x0||0)+","+Math.round(l.bbox?.y0||0)).join("; ");
 const note="OCR floor-plan labels (not verified; pixel positions are relative clues, not millimetres): "+o.text.slice(0,2500)+"\n"+labels.slice(0,1600);
 const prior=String(f.get("brief")||"");f.delete("plan");f.delete("frame");f.set("brief",(note+"\nClient notes: "+prior).slice(0,5000));return f;
}

async function requestDraft(f){
 const r=await fetch("/api/interior-ai/inspection",{method:"POST",body:f});
 const j=await r.json().catch(()=>({error:r.status===413?"Attachments too large. Try the plan alone.":r.status===504?"AI timed out. Try the plan alone.":"No valid reply. Check your connection or sign in again."}));
 return {r,j};
}
async function analyse(skipAudio,ocrOnly=false){
 if(preparing){status("Please wait for the plan preview.");return}
 if(busy||activeRecorder?.state==="recording"){status("Stop recording before analysis.");return;}
 if(!$("consent").checked){status("Confirm consent before sending media.");return;}
 if(draft&&!confirm("Generate a new AI revision? This will replace the current editable draft (save or download it first if you want to retain it)."))return;
 setBusy(true);$("status").classList.add("working");status("Preparing media and sampling walkthrough frames…");
 try{const f=new FormData();f.set("consent","yes");let b=$("brief").value.trim();if(audioBlob&&!skipAudio)b+= "\nSelected client conversation "+($("audio-clips").selectedIndex+1)+". Integrate it with the existing brief when revising.";if(draft)b=(b+"\nPrevious brief: "+draft.brief+"\nPrevious rooms: "+draft.rooms.map(r=>r.name+" "+r.width+"×"+r.depth+" at "+r.x+","+r.y).join("; ")).slice(0,5000);f.set("brief",b);
 if(planBlob)f.set("plan",planBlob,"plan.jpg");
 const frames=ocrOnly?[]:await getFrames();frames.forEach((frame,i)=>f.append("frame",frame,"frame-"+i+".jpg"));
 if(audioBlob&&!skipAudio){status("Preparing first 60 seconds of conversation…");f.set("audio",await audioWav(),"conversation.wav");}
 if(ocrOnly)await ocrPlan(f);
 status("AI is interpreting the inspection and proposing room geometry…");
 const {r,j}=await requestDraft(f).catch(()=>({r:{ok:false,status:503},j:{error:"Could not reach AI."}}));
 let message="AI draft generated. Review the room arrangement and client brief.";
 if(!r.ok){
  const reason=j.error||"AI unavailable.";
  if(!planBlob||ocrOnly||![429,502,503,504].includes(r.status))throw Error(reason);
  const trace=await tracePlan(planBlob);
  if(!trace)throw Error(reason+" No enclosed walls detected. Crop to the drawing or try OCR.");
  if(draft&&!confirm(reason+" Replace this draft with a rough wall trace?"))return;
  draft=trace;message=reason+" Opened a local wall trace. Check room sizes and names.";
 }else draft=j.data;
 selected=draft.rooms[0].id;pending=true;cache();render();status(message);$("result").scrollIntoView({block:"start"});
 }catch(e){status(e.message+" Your capture is still available in this tab.");}finally{$("status").classList.remove("working");setBusy(false);}
}
$("analyse").onclick=()=>void analyse(false);$("without-audio").onclick=()=>void analyse(true);$("ocr-plan").onclick=()=>void analyse(true,true);
$("interpreted").oninput=()=>{if(draft){draft.brief=$("interpreted").value;pending=true;cache();}};
function outline(r){return r.outline||[{x:0,y:0},{x:r.width,y:0},{x:r.width,y:r.depth},{x:0,y:r.depth}];}
function inside(points,x,y){let hit=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[j],b=points[i],cross=(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);if(Math.abs(cross)<.001&&x>=Math.min(a.x,b.x)&&x<=Math.max(a.x,b.x)&&y>=Math.min(a.y,b.y)&&y<=Math.max(a.y,b.y))return true;if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit;}return hit;}
function fits(p,i){return [[i.x,i.y],[i.x+i.w,i.y],[i.x,i.y+i.d],[i.x+i.w,i.y+i.d]].every(([x,y])=>inside(p,x,y))&&!p.some(v=>v.x>i.x&&v.x<i.x+i.w&&v.y>i.y&&v.y<i.y+i.d);}
function simple(p){const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);if(new Set(p.map(v=>v.x+","+v.y)).size!==p.length)return false;const e=p.map((v,i)=>[v,p[(i+1)%p.length]]);if(Math.abs(e.reduce((s,[a,b])=>s+a.x*b.y-b.x*a.y,0))<200000)return false;return !e.some(([a,b],i)=>e.some(([c,d],j)=>Math.abs(i-j)>1&&Math.abs(i-j)!==e.length-1&&cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0));}
function paint(){
 if(!draft)return;const c=$("canvas"),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const dpr=Math.min(2,devicePixelRatio||1);c.width=w*dpr;c.height=h*dpr;const g=c.getContext("2d");g.scale(dpr,dpr);
 const rooms=draft.rooms,W=Math.max(...rooms.map(r=>r.x+r.width)),D=Math.max(...rooms.map(r=>r.y+r.depth)),colors={living:"#d1dfcf",bedroom:"#e1cfb7",kitchen:"#c9d9df",bath:"#cbd9cd",balcony:"#d6e8de",dressing:"#e2d8bd",other:"#e1e5d9"};
 g.clearRect(0,0,w,h);
 if(mode==="2d"){const s=Math.min((w-40)/W,(h-40)/D),ox=(w-W*s)/2,oy=(h-D*s)/2;planTransform={s,ox,oy};for(const r of rooms){const x=ox+r.x*s,y=oy+r.y*s,a=r.width*s,b=r.depth*s,points=outline(r);g.beginPath();points.forEach((v,i)=>i?g.lineTo(x+v.x*s,y+v.y*s):g.moveTo(x+v.x*s,y+v.y*s));g.closePath();g.fillStyle=/^#[0-9a-fA-F]{6}$/.test(r.surfaces?.floor?.color||"")?r.surfaces.floor.color:colors[r.kind]||"#ddd";g.fill();g.strokeStyle=r.id===selected?"#136345":"#587162";g.lineWidth=r.id===selected?3:1.4;g.stroke();for(const i of r.items){g.fillStyle=i.color||"#a98c65";g.fillRect(x+i.x*s,y+i.y*s,i.w*s,i.d*s);g.strokeStyle="#ffffffbb";g.lineWidth=1;g.strokeRect(x+i.x*s,y+i.y*s,i.w*s,i.d*s);}g.fillStyle="#142e24";g.textAlign="center";g.font="600 12px system-ui";g.fillText(r.name,x+a/2,y+b/2,Math.max(20,a-5));if(r.id===selected){for(const v of points){g.beginPath();g.arc(x+v.x*s,y+v.y*s,4.5,0,Math.PI*2);g.fillStyle="#fff";g.fill();g.strokeStyle="#136345";g.stroke();}}}}

 else{const rad=rotation*Math.PI/180,cos=Math.cos(rad),sin=Math.sin(rad),projectRaw=(x,y,z=0)=>{const X=(x-W/2)*cos-(y-D/2)*sin,Y=(x-W/2)*sin+(y-D/2)*cos;return[X-Y,(X+Y)*.48-z*.72];};const all=rooms.flatMap(r=>[[r.x,r.y,0],[r.x+r.width,r.y,0],[r.x,r.y+r.depth,0],[r.x+r.width,r.y+r.depth,r.height]].map(a=>projectRaw(...a)));const minX=Math.min(...all.map(p=>p[0])),maxX=Math.max(...all.map(p=>p[0])),minY=Math.min(...all.map(p=>p[1])),maxY=Math.max(...all.map(p=>p[1]));const s=Math.min((w-36)/(maxX-minX||1),(h-36)/(maxY-minY||1)),ox=w/2-(minX+maxX)*s/2,oy=h/2-(minY+maxY)*s/2;const proj=(x,y,z)=>{const [a,b]=projectRaw(x,y,z);return[ox+a*s,oy+b*s]};const poly=(pts,color,stroke="#708475")=>{g.beginPath();pts.map(p=>proj(...p)).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();g.strokeStyle=stroke;g.lineWidth=.9;g.stroke();};
 const sorted=[...rooms].sort((a,b)=>projectRaw(a.x+a.width/2,a.y+a.depth/2)[1]-projectRaw(b.x+b.width/2,b.y+b.depth/2)[1]);
 for(const r of sorted){const x=r.x,y=r.y,a=r.width,b=r.depth,z=Math.min(r.height,r.kind==="balcony"?300:650),points=outline(r);poly(points.map(v=>[x+v.x,y+v.y,0]),(/^#[0-9a-fA-F]{6}$/.test(r.surfaces?.floor?.color||"")?r.surfaces.floor.color:colors[r.kind]||"#ddd"),r.id===selected?"#136345":"#708475");for(let n=0;n<points.length;n++){const v=points[n],u=points[(n+1)%points.length];poly([[x+v.x,y+v.y,0],[x+u.x,y+u.y,0],[x+u.x,y+u.y,z],[x+v.x,y+v.y,z]],(/^#[0-9a-fA-F]{6}$/.test(r.surfaces?.wall?.color||"")?r.surfaces.wall.color:"#d3e0d3"));}for(const i of r.items){const X=x+i.x,Y=y+i.y,A=i.w,B=i.d,Z=i.h,col=i.color||"#c9a877";poly([[X,Y+B,0],[X+A,Y+B,0],[X+A,Y+B,Z],[X,Y+B,Z]],"#a99170");poly([[X+A,Y,0],[X+A,Y+B,0],[X+A,Y+B,Z],[X+A,Y,Z]],"#b19b7c");poly([[X,Y,Z],[X+A,Y,Z],[X+A,Y+B,Z],[X,Y+B,Z]],col);}const [tx,ty]=proj(x+a/2,y+b/2,0);g.fillStyle="#142e24";g.textAlign="center";g.font="600 11px system-ui";g.fillText(r.name,tx,ty,110);}
 }
}
function render(){
 $("analyse").textContent=draft?"Generate revised draft":"Generate first draft";
 $("empty").hidden=!!draft;$("result").hidden=!draft;report("version",version?(pending?"v"+version+" · unsaved edits":"Saved v"+version):"Not saved");if(!draft)return;
 if(!draft.rooms.some(r=>r.id===selected))selected=draft.rooms[0].id;
 $("interpreted").value=draft.brief;report("summary",draft.summary);$("cautions").replaceChildren(...draft.cautions.map(t=>{const li=document.createElement("li");li.textContent=t;return li;}));
 const list=$("rooms");list.replaceChildren(...draft.rooms.map(r=>{const btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-pressed",String(r.id===selected));btn.textContent=r.name;const s=document.createElement("small");s.textContent=(r.width/1000).toFixed(2)+" × "+(r.depth/1000).toFixed(2)+" m · "+(r.basis==="drawing-label"?"Drawing label":"Estimated");btn.append(s);btn.onclick=()=>{selected=r.id;render();};return btn;}));
 const add=document.createElement("button");add.type="button";add.className="soft";add.textContent="+ Add room";add.disabled=draft.rooms.length>=20;add.onclick=()=>{
 if(busy||draft.rooms.length>=20)return;
 let room=null;for(let y=0;y<=25000&&!room;y+=1000)for(let x=0;x<=25000&&!room;x+=1000)if(!draft.rooms.some(o=>x<o.x+o.width&&x+3000>o.x&&y<o.y+o.depth&&y+3000>o.y))room={id:"room-"+Date.now(),name:"New room",kind:"other",x,y,width:3000,depth:3000,height:2700,items:[],basis:"estimated",notes:""};
 if(!room){status("No open space for another room. Move an existing room first.");return}
 draft.rooms.push(room);selected=room.id;pending=true;cache();render();
 };list.append(add);
 const r=draft.rooms.find(r=>r.id===selected);const edit=$("room-edit");edit.innerHTML='<div class="room-editor"><h3 id="selected-name"></h3><p id="selected-notes"></p><div class="fields"><label>Room name<input id="room-name" maxlength="80"></label><label>Room type<select id="room-kind"><option value="other">Other</option><option value="living">Living / dining</option><option value="bedroom">Bedroom</option><option value="kitchen">Kitchen</option><option value="bath">Bathroom</option><option value="balcony">Balcony</option><option value="dressing">Dressing</option></select></label><label>Width (mm)<input id="rw" type="number" min="1000" max="10000"></label><label>Depth (mm)<input id="rd" type="number" min="1000" max="10000"></label><label>X (mm)<input id="rx" type="number" min="0" max="25000"></label><label>Y (mm)<input id="ry" type="number" min="0" max="25000"></label></div><div class="actions"><button class="soft" id="adjust">Apply changes</button><button class="soft" id="delete-room">Remove room</button><button class="soft" id="notch">Add corner recess</button><button class="soft" id="rectangle">Rectangle</button><button class="primary" id="editor-open">Open furniture planner</button></div><p class="notice">On the 2D plan, select a room and drag its white boundary points to adjust the outline.</p><p id="room-status" role="status"></p></div>';
 report("selected-name",r.name);report("selected-notes",r.notes);$("room-name").value=r.name;$("room-kind").value=r.kind;$("delete-room").disabled=draft.rooms.length<=1;$("delete-room").onclick=()=>{if(busy||draft.rooms.length<=1||!confirm("Remove this room and its furniture?"))return;draft.rooms=draft.rooms.filter(o=>o.id!==r.id);selected=draft.rooms[0].id;pending=true;cache();render();};$("rw").value=r.width;$("rd").value=r.depth;$("rx").value=r.x;$("ry").value=r.y;
 $("adjust").onclick=()=>{const width=safeNumber($("rw").value,1000,10000),depth=safeNumber($("rd").value,1000,10000),x=safeNumber($("rx").value,0,25000),y=safeNumber($("ry").value,0,25000);if(![width,depth,x,y].every(Number.isFinite)||x+width>30000||y+depth>30000){report("room-status","Check room dimensions.");return;}if(draft.rooms.some(o=>o.id!==r.id&&x<o.x+o.width&&x+width>o.x&&y<o.y+o.depth&&y+depth>o.y)){report("room-status","Room would overlap another room.");return;}if(r.items.some(i=>i.x+i.w>width||i.y+i.d>depth)){report("room-status","Move furniture before reducing the room.");return;}const proposed=r.outline?.map(v=>({x:Math.round(v.x*width/r.width),y:Math.round(v.y*depth/r.depth)}));if(proposed&&r.items.some(i=>!fits(proposed,i))){report("room-status","Move furniture before changing the outline.");return;}Object.assign(r,{name:$("room-name").value.trim().slice(0,80)||r.name,kind:$("room-kind").value,width,depth,x,y,basis:"estimated",...(proposed?{outline:proposed}:{})});pending=true;cache();render();};
 $("notch").onclick=()=>{const w=r.width,d=r.depth,p=[{x:0,y:0},{x:w,y:0},{x:w,y:Math.round(d*.65)},{x:Math.round(w*.65),y:Math.round(d*.65)},{x:Math.round(w*.65),y:d},{x:0,y:d}];if(r.items.some(i=>!fits(p,i))){report("room-status","Move furniture out of the recessed area first.");return;}r.outline=p;r.basis="estimated";pending=true;cache();render();};
 $("rectangle").onclick=()=>{delete r.outline;r.basis="estimated";pending=true;cache();render();};
 $("editor-open").disabled=false;
 $("editor-open").onclick=()=>{cache();sessionStorage.setItem("interior-survey-draft",JSON.stringify({width:r.width,depth:r.depth,height:r.height,verified:false,fixtures:false,outline:r.outline,surfaces:r.surfaces,items:r.items,next:Math.max(0,...r.items.map(i=>i.id))+1}));sessionStorage.setItem("interior-inspection-handoff",JSON.stringify({key:cacheKey(),project,id:r.id}));location.href="/floor-plan.html?survey=1&inspection=1";};
 $("save").disabled=!project||busy;paint();
}
$("two").onclick=()=>{mode="2d";$("two").classList.add("selected");$("three").classList.remove("selected");paint();};
$("three").onclick=()=>{mode="3d";$("three").classList.add("selected");$("two").classList.remove("selected");paint();};
$("turn").onclick=()=>{rotation=(rotation+90)%360;$("three").click();};
let drag=null;$("canvas").onpointerdown=e=>{if(!draft)return;if(mode==="3d"){drag={x:e.clientX,rotation};$("canvas").setPointerCapture(e.pointerId);return;}if(!planTransform)return;const rect=$("canvas").getBoundingClientRect(),{s,ox,oy}=planTransform,X=(e.clientX-rect.left-ox)/s,Y=(e.clientY-rect.top-oy)/s,room=draft.rooms.find(r=>r.id===selected);if(room){const pts=outline(room),idx=pts.findIndex(v=>Math.hypot((room.x+v.x-X)*s,(room.y+v.y-Y)*s)<12);if(idx>=0){vertexDrag={room,idx,original:structuredClone(pts),old:room.outline};room.outline=structuredClone(pts);$("canvas").setPointerCapture(e.pointerId);return;}}const hit=draft.rooms.find(r=>inside(outline(r),X-r.x,Y-r.y));if(hit){selected=hit.id;render();}};
$("canvas").onpointermove=e=>{if(drag){rotation=drag.rotation+(e.clientX-drag.x)*.6;paint();}if(vertexDrag&&planTransform){const {room,idx}=vertexDrag,rect=$("canvas").getBoundingClientRect(),{s,ox,oy}=planTransform;room.outline[idx]={x:safeNumber(Math.round(((e.clientX-rect.left-ox)/s-room.x)/50)*50,0,room.width),y:safeNumber(Math.round(((e.clientY-rect.top-oy)/s-room.y)/50)*50,0,room.depth)};paint();}};
$("canvas").onpointerup=$("canvas").onpointercancel=e=>{drag=null;if(vertexDrag){const {room,old}=vertexDrag;vertexDrag=null;if(e.type==="pointercancel"||!simple(room.outline)||room.items.some(i=>!fits(room.outline,i))){room.outline=old;render();report("room-status","Outline change rejected: check boundary shape and furniture.");}else{room.basis="estimated";pending=true;cache();render();}}};

new ResizeObserver(paint).observe($("canvas"));
$("save").onclick=async()=>{if(!draft||!project||busy)return;setBusy(true);report("save-status","Saving inspection…");try{const r=await fetch(api(),{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({draft,version})});const j=await r.json();if(!r.ok)throw Error(j.error||"Save failed.");draft=j.data.draft;version=j.data.version;pending=false;cache();report("save-status","Saved to project. Reopen it from Design Studio.");render();}catch(e){report("save-status",e.message);}finally{setBusy(false);$("save").disabled=!project;}};
$("export").onclick=()=>{if(!draft)return;const u=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="flat-inspection-draft.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
void init();
