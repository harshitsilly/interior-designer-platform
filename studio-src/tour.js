// A single timeline drives the live camera and the optional, local-only video.
function createTour({app,root,$,rooms,settings,view,close}){
 let timeline,total;
 const explorer=createExplorer({$,view,settings,enabled:()=>visible&&!recording,
    shot:()=>({...timeline[current],index:current}),pause,changed:controls,play});
 const canvas=$('view').querySelector('canvas');
 let time=0,current=-1,anim=0,last=null,playing=false,recording=null,url=null,visible=false;
 const formats=['video/mp4;codecs=avc1.42E01E','video/webm;codecs=vp8','video/webm','video/mp4'];
 const avc=!view.lite&&window.VideoEncoder&&window.VideoFrame;
 const format=!view.lite&&window.MediaRecorder?.isTypeSupported&&canvas.captureStream&&formats.find(x=>MediaRecorder.isTypeSupported(x));
 const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const change=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value};
 function setChapters(){
  const reel=document.createElement('optgroup'),each=document.createElement('optgroup');
  reel.label='20 second film';each.label='Explore a room';
  timeline.forEach((part,i)=>reel.append(new Option(part.title,'shot-'+i)));
  rooms.forEach((r,i)=>each.append(new Option(r.name,String(i))));
  $('chapter').replaceChildren(reel,each);
  $('scrub').max=total
 }
 $('film-decor').onclick=()=>{
  if(recording)return;
  settings.decor=!settings.decor;
  releaseURL();$('capture').hidden=true;
  if(explorer.active())explorer.paint();else{current=-1;paint(time)}
  controls()
 };
 const exportAllowed=document.documentElement.dataset.film==="yes";
 $('record').hidden=!exportAllowed||(!format&&!avc);
 $('fullscreen').hidden=!root.requestFullscreen||!document.fullscreenEnabled;
 function controls(){
  const label=explorer.active()?'Resume film':playing?'Pause':time>=total?'Replay':'Play';
  change('play',label);$('play').setAttribute('aria-label',label+' walkthrough');
  $('film-decor').setAttribute('aria-pressed',String(settings.decor));
  change('film-decor',settings.decor?'Décor on':'Décor off');
  for(const id of ['roam','film-decor','play','prev','next','scrub','chapter','record','fullscreen'])$(id).disabled=!!recording;
  $('prev').hidden=$('next').hidden=timeline.length===1;
 }
 function paint(t){
  time=Math.min(total,Math.max(t,0));
  const i=timeline.findLastIndex(part=>part.start<=time);
  const part=timeline[i];
  if(i!==current){
   current=i;view.stage(part,settings);
   $('chapter').value='shot-'+i;
   change('number','Film   ·   '+(i+1)+' / '+timeline.length)
  }
  view.film(part,(time-part.start)/(part.end-part.start),!!recording||playing&&!reduced.matches);
  $('scrub').value=String(time);change('clock',stamp(time)+' / '+stamp(total));
  if(recording)copyFrame(recording)
 }
 function tick(now){
  if(!playing)return;
  if(last===null)last=now;
  if(now-last>=31){
   const step=Math.min(now-last,650)/1000;last=now;paint(time+step);
  }
  if(time>=total){pause();if(recording)finish();return}
  anim=requestAnimationFrame(tick)
 }
 function pause(){
  const redraw=playing&&visible&&!recording&&time<total;
  playing=false;cancelAnimationFrame(anim);last=null;controls();
  if(redraw)paint(time)
 }
 function play(){
  if(playing)return;
  resumeFilm();
  if(time>=total)paint(0);
  playing=true;last=null;controls();anim=requestAnimationFrame(tick)
 }
 function resumeFilm(){
  if(explorer.active()){explorer.leave();current=-1;paint(time)}
 }
 function seek(t){
  if(recording)return;
  if(explorer.active()){explorer.leave();current=-1}
  paint(t);last=null;
  if(time>=total)pause();else controls()
 }
 function start(){
  // Undo in the finish editor replaces a room object. Resolve fresh
  // references each time the player opens.
  timeline=filmSequence(rooms);total=timeline.at(-1).end;
  explorer.reset();visible=true;app.classList.add('walk');$('player').hidden=false;
  setChapters();current=-1;paint(0);controls();
  if(!reduced.matches)play();
 }
 function dispose(){
  explorer.dispose();
  visible=false;cancelRecording();pause();releaseURL();
  document.removeEventListener('visibilitychange',visibility);
  document.removeEventListener('fullscreenchange',screenLabel)
 }
 function stop(){
  explorer.reset();
  if(!visible)return;
  visible=false;cancelRecording();pause();releaseURL();
  if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
  $('view').style.opacity='';$('player').hidden=$('capture').hidden=true;
  app.classList.remove('walk');close()
 }
 function visibility(){
  if(!visible||!document.hidden)return;
  explorer.halt();
  if(recording)cancelRecording('Export stopped when the tab was hidden. Keep this tab open and try again.');
  pause()
 }
 function screenLabel(){change('fullscreen',document.fullscreenElement===root?'Window':'Full screen')}
 document.addEventListener('visibilitychange',visibility);
 document.addEventListener('fullscreenchange',screenLabel);
 $('stop').onclick=stop;$('play').onclick=()=>playing?pause():play();
 $('prev').onclick=()=>seek(timeline[Math.max(0,current-1)].start);
 $('next').onclick=()=>seek(timeline[(current+1)%timeline.length].start);
 $('chapter').onchange=()=>{
  const selected=$('chapter').value;
  if(selected.startsWith('shot-'))return seek(timeline[Number(selected.slice(5))].start);
  explorer.jump(Number(selected));$('chapter').blur()
 };
 $('scrub').oninput=()=>seek(Number($('scrub').value));
 $('fullscreen').onclick=async()=>{try{if(document.fullscreenElement===root)await document.exitFullscreen();else await root.requestFullscreen()}catch{change('fullscreen','Unavailable')}};
 function key(e){
  if(e.key==='Escape'){e.preventDefault();stop();return}
  if(recording)return;
  const tag=e.composedPath()[0]?.tagName;
  if(['INPUT','SELECT'].includes(tag)&&!/^Key[WASD]$/.test(e.code))return;
  if(e.metaKey||e.altKey||e.ctrlKey||explorer.key(e)||['BUTTON','A'].includes(tag))return;
  if(e.code==='Space'){e.preventDefault();$('play').click()}
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();seek(time+(e.key==='ArrowRight'?3:-3))}
 }
 function releaseURL(){
  if(url)URL.revokeObjectURL(url);
  url=null;$('download').removeAttribute('href');$('download').hidden=true
 }
 function copyFrame(job){
  const {out,context:g}=job,w=out.width,h=out.height;
  const factor=Math.min(w/canvas.width,h/canvas.height);
  const cw=canvas.width*factor,ch=canvas.height*factor;
  g.fillStyle='#121c19';g.fillRect(0,0,w,h);
  g.fillStyle=settings.day?'#eeeee8':'#272e2b';g.fillRect((w-cw)/2,(h-ch)/2,cw,ch);
  g.drawImage(canvas,(w-cw)/2,(h-ch)/2,cw,ch);
  change('notice','Creating video · '+Math.floor(100*time/total)+'% · Keep this tab open')
 }
 function terminate(job){
  view.setExportSize(null);
  if(job.encoder&&job.encoder.state!=='closed')job.encoder.close();
  if(job.rec&&job.rec.state!=='inactive')job.rec.stop();
  job.stream?.getTracks().forEach(track=>track.stop())
 }
 function cancelRecording(message){
  if(!recording)return;
  const job=recording;recording=null;pause();terminate(job);
  if(visible)paint(time);
  $('cancel').hidden=true;$('capture').hidden=!message;if(message)change('notice',message)
 }
 function finish(){
  const job=recording;
  if(!job)return;
  change('notice','Finishing video…');job.rec.stop()
 }
 $('cancel').onclick=()=>cancelRecording();
 function ready(job,file,ext){
  if(recording!==job)return;
  recording=null;terminate(job);pause();$('cancel').hidden=true;
  if(!file?.size){change('notice','No video was recorded. Please try again.');return}
  url=URL.createObjectURL(file);
  const a=$('download');a.href=url;a.download='Studio-walkthrough.'+ext;a.hidden=false;
  change('notice','Ready · '+ext.toUpperCase()+' · '+(file.size/1048576).toFixed(1)+' MB')
 }
 // Never skip a frame to catch up with wall-clock time on a slower device.
 async function encode(job,config){
  const fps=config.framerate,samples=[];
  let description,error;
  const encoder=job.encoder=new VideoEncoder({
   output(chunk,meta){
    if(recording!==job)return;
    if(meta.decoderConfig?.description)description=meta.decoderConfig.description;
    const data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);
    samples.push({data,key:chunk.type==='key',timestamp:chunk.timestamp})
   },error:e=>error=e
  });
  encoder.configure(config);
  for(let n=0;n<fps*total;n++){
   if(job!==recording)return;
   if(error)throw error;
   paint(n/fps);
   const stamp=Math.round(n*1000000/fps);
   const frame=new VideoFrame(job.out,{timestamp:stamp,duration:Math.round((n+1)*1000000/fps)-stamp});
   try{encoder.encode(frame,{keyFrame:n%(2*fps)===0||timeline.some(s=>Math.round(s.start*fps)===n)})}finally{frame.close()}
   if(encoder.encodeQueueSize>5)await encoder.flush();
   if(n%2===0)await new Promise(resolve=>requestAnimationFrame(resolve))
  }
  if(job!==recording)return;
  await encoder.flush();
  if(job!==recording)return;
  if(error||samples.length!==total*fps||samples.some((s,i)=>s.timestamp!==Math.round(i*1000000/fps)))throw Error('Unexpected video sequence');
  ready(job,studioMP4(config.width,config.height,fps,description,samples),'mp4');paint(total);controls()
 }
 $('record').onclick=async()=>{
  if(!exportAllowed||recording||(!avc&&!format))return;
  $('record').disabled=true;
  const access=await fetch("/api/studio-assets/export",{cache:"no-store"}).catch(()=>null);
  $('record').disabled=false;
  if(access?.status!==204){change('notice',access?.status===403?'Video export requires AI Studio.':'Could not check video access. Try again.');return}
  if(!visible||recording)return;
  pause();resumeFilm();releaseURL();$('capture').hidden=false;$('cancel').hidden=false;
  change('notice','Preparing walkthrough…');
  let stream,job;
  try{
   const out=document.createElement('canvas'),context=out.getContext('2d',{alpha:false});
   out.width=1280;out.height=720;
   recording=job={out,context};controls();
   await view.prepare(rooms);
   if(job!==recording)return;
   view.setExportSize(out.width,out.height);
   if(avc){
    const config={codec:'avc1.42001f',width:out.width,height:out.height,framerate:30,bitrate:7600000,
       latencyMode:'quality',avc:{format:'avc'}};
    const supported=await VideoEncoder.isConfigSupported(config).catch(()=>null);
    if(job!==recording)return;
    if(supported?.supported){
     try{await encode(job,config);return}catch(error){
      if(job!==recording)return;
      console.warn("Using live export",error?.message);
      terminate(job)
     }
    }
   }
   if(!format)throw Error('Unsupported encoder');
   view.setExportSize(out.width,out.height);
   stream=out.captureStream(30);
   const rec=new MediaRecorder(stream,{mimeType:format,videoBitsPerSecond:4500000}),chunks=[];
   Object.assign(job,{rec,stream});
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   rec.onerror=()=>{if(recording===job)cancelRecording('Video export failed. Try a different browser.')};
   rec.onstop=()=>{
    if(recording!==job)return;
    const type=rec.mimeType||format;
    ready(job,new Blob(chunks,{type}),type.includes('mp4')?'mp4':'webm');paint(total)
   };
   paint(0);rec.start(1000);play()
  }catch{
   if(recording&&recording!==job)return;
   if(recording)cancelRecording();
   stream?.getTracks().forEach(t=>t.stop());
   $('capture').hidden=false;$('cancel').hidden=true;
   change('notice','This browser cannot save the video. You can still play the tour.')
  }
 };
 return {start,key,dispose}
}
