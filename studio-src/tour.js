// A single timeline drives the live camera and the optional, local-only video.
function createTour({app,root,$,rooms,settings,view,close}){
 const duration=9,opening=2,allRooms=rooms;
 let total=rooms.length*duration,short=false;
 const included=room=>room.items.length>0||isBalcony(room);
 const canvas=$('view').querySelector('canvas');
 let time=0,current=-1,anim=0,last=null,playing=false,canWalk=true,recording=null,url=null,visible=false;
 const formats=['video/mp4;codecs=avc1.42E01E','video/webm;codecs=vp8','video/webm','video/mp4'];
 const avc=window.VideoEncoder&&window.VideoFrame;
 const format=window.MediaRecorder?.isTypeSupported&&canvas.captureStream&&formats.find(x=>MediaRecorder.isTypeSupported(x));
 const stamp=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const change=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value};
 const number=i=>String(i+1).padStart(2,'0')+' / '+String(rooms.length).padStart(2,'0');
 function setChapters(){
  const highlights=allRooms.filter(included);
  const toggle=$('short-tour');
  toggle.hidden=!highlights.length||highlights.length===allRooms.length;
  if(toggle.hidden)short=false;
  rooms=short?highlights:allRooms;
  total=rooms.length*duration;
  toggle.setAttribute('aria-pressed',String(short));
  change('short-tour',short?'Show all rooms':'Skip empty rooms');
  $('chapter').replaceChildren(...rooms.map((r,i)=>new Option(r.name,String(i))));
  $('scrub').max=total
 }
 $('short-tour').onclick=()=>{
  if(recording)return;
  short=!short;releaseURL();$('capture').hidden=true;
  const selected=rooms[current],local=time%duration;
  setChapters();current=-1;
  const index=rooms.indexOf(selected);
  seek(index<0?0:index*duration+local)
 };
 $('film-decor').onclick=()=>{
  if(recording)return;
  settings.decor=!settings.decor;
  releaseURL();$('capture').hidden=true;current=-1;seek(time)
 };
 $('record').hidden=!format&&!avc;
 $('fullscreen').hidden=!root.requestFullscreen||!document.fullscreenEnabled;
 function controls(){
  const label=playing?'Pause':time>=total?'Replay':'Play';
  change('play',label);$('play').setAttribute('aria-label',label+' walkthrough');
  $('film-decor').setAttribute('aria-pressed',String(settings.decor));
  change('film-decor',settings.decor?'Décor on':'Décor off');
  for(const id of ['film-decor','short-tour','play','prev','next','scrub','chapter','record','fullscreen'])$(id).disabled=!!recording;
  $('prev').hidden=$('next').hidden=rooms.length===1;
 }
 function paint(t){
  time=Math.min(total,Math.max(t,0));
  const i=Math.min(rooms.length-1,Math.floor(time/duration)),local=time-i*duration;
  if(i!==current){
   current=i;view.build(rooms[i],settings,true);canWalk=view.route();
   $('chapter').value=String(i);change('number','Room '+number(i))
  }
  const wide=!canWalk||local<opening;
  view.tour(!canWalk?local/duration:wide?local/opening:(local-opening)/(duration-opening),wide);
  const fade=reduced.matches&&!recording?1:Math.min(1,
    i>0 ? .15+local*3.2:1,
    i<rooms.length-1 ? .15+(duration-local)*3.2:1,
    canWalk ? .15+Math.abs(local-opening)*3.9:1);
  $('view').style.opacity=String(fade);
  $('scrub').value=String(time);change('clock',stamp(time)+' / '+stamp(total));
  if(recording)copyFrame(recording,fade);
 }
 function tick(now){
  if(!playing)return;
  if(last===null)last=now;
  if(now-last>=32){
   const step=Math.min(now-last,650)/1000;last=now;paint(time+step);
  }
  if(time>=total){pause();if(recording)finish();return}
  anim=requestAnimationFrame(tick)
 }
 function pause(){playing=false;cancelAnimationFrame(anim);last=null;controls()}
 function play(){
  if(playing)return;
  if(time>=total)paint(0);
  playing=true;last=null;controls();anim=requestAnimationFrame(tick)
 }
 function seek(t){if(recording)return;paint(t);last=null;if(time>=total)pause();else controls()}
 function start(){
  visible=true;app.classList.add('walk');$('player').hidden=false;
  setChapters();current=-1;paint(0);controls();
  if(!reduced.matches)play();
 }
 function dispose(){
  visible=false;cancelRecording();pause();releaseURL();
  document.removeEventListener('visibilitychange',visibility);
  document.removeEventListener('fullscreenchange',screenLabel)
 }
 function stop(){
  if(!visible)return;
  visible=false;cancelRecording();pause();releaseURL();
  if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
  $('view').style.opacity='';$('player').hidden=$('capture').hidden=true;
  app.classList.remove('walk');close()
 }
 function visibility(){
  if(!visible||!document.hidden)return;
  if(recording)cancelRecording('Export stopped when the tab was hidden. Keep this tab open and try again.');
  pause()
 }
 function screenLabel(){change('fullscreen',document.fullscreenElement===root?'Window':'Full screen')}
 document.addEventListener('visibilitychange',visibility);
 document.addEventListener('fullscreenchange',screenLabel);
 $('stop').onclick=stop;$('play').onclick=()=>playing?pause():play();
 $('prev').onclick=()=>seek(Math.max(0,current-1)*duration);
 $('next').onclick=()=>seek(((current+1)%rooms.length)*duration);
 $('chapter').onchange=()=>seek(Number($('chapter').value)*duration);
 $('scrub').oninput=()=>seek(Number($('scrub').value));
 $('fullscreen').onclick=async()=>{try{if(document.fullscreenElement===root)await document.exitFullscreen();else await root.requestFullscreen()}catch{change('fullscreen','Unavailable')}};
 function key(e){
  if(e.key==='Escape'){e.preventDefault();stop();return}
  if(recording||['SELECT','BUTTON','A','INPUT'].includes(e.composedPath()[0]?.tagName))return;
  if(e.code==='Space'){e.preventDefault();$('play').click()}
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();seek(time+(e.key==='ArrowRight'?3:-3))}
 }
 function releaseURL(){
  if(url)URL.revokeObjectURL(url);
  url=null;$('download').removeAttribute('href');$('download').hidden=true
 }
 function copyFrame(job,fade){
  const {out,context:g}=job,w=out.width,h=out.height;
  const factor=Math.min(w/canvas.width,h/canvas.height);
  const cw=canvas.width*factor,ch=canvas.height*factor;
  g.fillStyle='#121c19';g.fillRect(0,0,w,h);
  g.fillStyle=settings.day?'#eeeee8':'#272e2b';g.fillRect((w-cw)/2,(h-ch)/2,cw,ch);
  g.drawImage(canvas,(w-cw)/2,(h-ch)/2,cw,ch);
  if(fade<1){g.fillStyle='rgba(18,28,25,'+(1-fade)+')';g.fillRect(0,0,w,h)}
  const room=rooms[current];
  const style=isBalcony(room)?(room.surfaces?.balcony==='upvc'?' · uPVC':' · Open'):'';
  const title=room.name+style+'    /    '+number(current);
  g.font='600 22px sans-serif';g.textBaseline='middle';
  const tw=Math.min(g.measureText(title).width,w-100);
  g.fillStyle='rgba(16,46,39,.9)';g.fillRect(24,24,tw+36,54);
  g.fillStyle='#fff';g.fillText(title,42,51,tw);
  change('notice','Creating video · '+Math.floor(100*time/total)+'% · Keep this tab open')
 }
 function terminate(job){
  if(job.encoder&&job.encoder.state!=='closed')job.encoder.close();
  if(job.rec&&job.rec.state!=='inactive')job.rec.stop();
  job.stream?.getTracks().forEach(track=>track.stop())
 }
 function cancelRecording(message){
  if(!recording)return;
  const job=recording;recording=null;pause();terminate(job);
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
  const a=$('download');a.href=url;a.download='Flat-walkthrough.'+ext;a.hidden=false;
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
   try{encoder.encode(frame,{keyFrame:n%(fps*duration)===0||n%(fps*duration)===fps*opening})}finally{frame.close()}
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
  if(recording||(!avc&&!format))return;
  pause();releaseURL();$('capture').hidden=false;$('cancel').hidden=false;
  change('notice','Preparing walkthrough…');
  let stream,job;
  try{
   const out=document.createElement('canvas'),context=out.getContext('2d',{alpha:false});
   const ratio=canvas.width/canvas.height;
   out.width=ratio>=1?1280:720;
   out.height=ratio>=1?720:1280;
   recording=job={out,context};controls();
   await view.prepare();
   if(job!==recording)return;
   if(avc){
    const config={codec:'avc1.42001f',width:out.width,height:out.height,framerate:24,bitrate:3500000,
       latencyMode:'quality',avc:{format:'avc'}};
    const supported=await VideoEncoder.isConfigSupported(config).catch(()=>null);
    if(job!==recording)return;
    if(supported?.supported){
     try{await encode(job,config);return}catch(error){
      console.warn("Using live export",error?.message);
      if(job!==recording)return;
      terminate(job)
     }
    }
   }
   if(!format)throw Error('Unsupported encoder');
   stream=out.captureStream(24);
   const rec=new MediaRecorder(stream,{mimeType:format,videoBitsPerSecond:4500000}),chunks=[];
   Object.assign(job,{rec,stream});
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   rec.onerror=()=>{if(recording===job)cancelRecording('Video export failed. Try a different browser.')};
   rec.onstop=()=>{
    if(recording!==job)return;
    const type=rec.mimeType||format;
    ready(job,new Blob(chunks,{type}),type.includes('mp4')?'mp4':'webm')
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
