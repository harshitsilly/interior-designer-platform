const hasLoft=t=>['wardrobe','pantry'].includes(t.type)&&t.h>=1860;
const cabinetry=t=>['wardrobe','pantry','wall','glassWall','sink','drawers','base','island','tv','vanity','vanityMirror','mirrorDresser','crockery','shoes','custom','mandir','nightstand','dressing'].includes(t.type);
const canFinish=t=>cabinetry(t)||['sofa','armchair','chair','queen','single','coffee','dining','diningSet','desk','wfh'].includes(t.type);
const hasTop=t=>['sink','drawers','base','island','vanity','vanityMirror','mirrorDresser'].includes(t.type);
const partsFor=t=>!t?['all']:cabinetry(t)?['all','front','side',...(hasLoft(t)?['loft']:[]),...(hasTop(t)?['top']:[])]:['all'];
const labels={all:'Whole item',front:'Shutters',loft:'Loft',side:'Sides',top:'Countertop'};
const partLabel=(t,k)=>k==='front'&&t?.type==='drawers'?'Drawer fronts':labels[k];
const reference=(t,k)=>k==='all'?t.materialRef:t.parts?.[k]||(k!=='top'?t.materialRef:null);
function itemSpec(t){
 const out=[];
 for(const k of partsFor(t)){
   const ref=k==='all'?t.materialRef:t.parts?.[k];
   if(ref)out.push([partLabel(t,k),ref.brand,ref.label,ref.code,ref.grain,ref.rate?'₹'+ref.rate+'/sq ft':''].filter(Boolean).join(' '));
 }
 return out.join(' · ')
}
function quantities(rooms,names){
 const rows=[];
 const add=(r,name,area,ref)=>{
   if(!ref||area<=0)return;
   const row=rows.find(x=>x.room===r.name&&x.part===name&&x.signature===JSON.stringify(ref));
   if(row)row.area+=area/92903.04;
   else rows.push({room:r.name,part:name,area:area/92903.04,ref,signature:JSON.stringify(ref)})
 };
 for(const r of rooms){
   const p=r.outline||[{x:0,y:0},{x:r.width,y:0},{x:r.width,y:r.depth},{x:0,y:r.depth}];
   let a=0,len=0;
   p.forEach((v,i)=>{const u=p[(i+1)%p.length];a+=v.x*u.y-u.x*v.y;len+=Math.hypot(u.x-v.x,u.y-v.y)});
   add(r,"Floor",Math.abs(a)/2,r.surfaces?.floor);
   add(r,"Walls",len*(r.height||2700)-(r.openings||[]).reduce((s,o)=>s+o.width*(o.kind==='window'?1370:2100),0),r.surfaces?.wall);
   for(const t of r.items){
     if(!canFinish(t))continue;
     const name=names[t.type]||t.type,w=t.facing%2?t.d:t.w,d=t.facing%2?t.w:t.d,h=['vanityMirror','mirrorDresser'].includes(t.type)?t.h*.46:t.h;
     if(cabinetry(t)){
      const loft=hasLoft(t)?h*.22:0;
      add(r,name+' · '+partLabel(t,'front'),w*(h-loft),reference(t,'front'));
      add(r,name+' · Loft',w*loft,reference(t,'loft'));
      add(r,name+' · 2 sides',2*h*d,reference(t,'side'));
      if(hasTop(t))add(r,name+' · Countertop',w*d,reference(t,'top'));
     }else if(t.materialRef)add(r,name+' · footprint only',w*d,{...t.materialRef,rate:undefined})
   }
 }
 return rows.map(row=>({...row,area:Math.max(.01,Number(row.area.toFixed(2)))}))
}
const catalog=[
 {label:"Smoked walnut",kind:"Laminate",finish:"wood",color:"#966446",texture:"dark"},
 {label:"Leping Walnut · indicative",kind:"Laminate",finish:"wood",color:"#b68059",texture:"warm",brand:"CenturyLaminates",code:"4527 N"},
 {label:"Sage mist",kind:"Laminate",finish:"matte",color:"#80917b"},
 ...materialPalette.map(x=>({...x,...(x.finish==='wood'?{texture:x.label==='Walnut'?'dark':'warm'}:{})}))
];
const money=v=>v.toLocaleString('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
function openStudio(cfg){
 const root=document.createElement('div');document.body.append(root);
 const shadow=root.attachShadow({mode:'open'});shadow.innerHTML='<style>'+styleText+'</style>'+ui;
 const $=id=>shadow.getElementById(id),app=shadow.querySelector('.app');
 const set=(id,t)=>$(id).textContent=t;
 const opts=(id,entries,val)=>{const el=$(id);el.replaceChildren(...entries.map(([k,v])=>new Option(v,k)));if(entries.some(([k])=>String(k)===String(val)))el.value=val};
 const pressed=(id,v)=>$(id).setAttribute('aria-pressed',String(v));
 const rooms=structuredClone(cfg.rooms),names=cfg.names||{},history=[],settings={lights:true,day:true,full:false};
 let index=Math.max(0,rooms.findIndex(r=>r.id===cfg.room)),r=rooms[index],t,ref,filtered=false,favs=[],view,dirty=false;
 try{favs=JSON.parse(localStorage.getItem('studio-favourites-v1')||'[]')}catch{}
 const prevOverflow=document.body.style.overflow;
 function destroy(){cancelAnimationFrame(anim);document.removeEventListener('keydown',keyboard,true);view?.dispose();root.remove();document.body.style.overflow=prevOverflow}
 let anim=0;
 try{view=createView($('view'),id=>{if(!r.items.some(v=>v.id===id&&canFinish(v))){set('feedback','Select furniture, walls or floor to apply a finish.');return}if(dirty&&!confirm('Discard the unapplied finish?'))return;$('item').value=id;target();app.classList.remove('fold');set('fold','Hide panel');shadow.querySelector('aside').scrollTop=0})}
 catch(e){root.remove();cfg.fallback?.(e);return}
 document.body.style.overflow='hidden';
 function update(){view.build(r,settings);for(const k of Object.keys(settings))pressed(k,settings[k]);$('undo').disabled=!history.length}
 function namesFor(t){return names[t.type]||t.type.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,s=>s.toUpperCase())}
 function loadRoom(i,id){
   index=i;r=rooms[index];$('room').value=index;
   opts('item',[...r.items.flatMap((v,n)=>canFinish(v)?[[v.id,namesFor(v)+' · '+(n+1)]]:[]),['wall','Room walls'],['floor','Floor']],id);
   target();update()
 }
 function target(){
   t=r.items.find(v=>String(v.id)===$('item').value);
   opts('part',partsFor(t).map(k=>[k,partLabel(t,k)]),cabinetry(t||{})?'front':'all');
   $('part').hidden=!t||partsFor(t).length===1;loadFinish()
 }
 function loadFinish(){
   const k=$('part').value,existing=t?reference(t,k):r.surfaces?.[$('item').value];
   const types=t?['Laminate','Countertop','Fabric','Paint']:[$('item').value==='wall'?'Paint':'Flooring'];
   opts('type',types.map(v=>[v,v]),existing?.kind||(k==='top'?'Countertop':t&&['sofa','armchair','chair','queen','single'].includes(t.type)?'Fabric':types[0]));
   set('summary',existing?[existing.label,existing.brand,existing.code,existing.grain].filter(Boolean).join(' · '):'No catalogue finish applied');
   $('find').value='';set('feedback','');pick(existing||catalog.find(v=>v.kind===$('type').value),false)
 }
 function readFields(){
   for(const key of ['name','brand','code','color','finish'])ref[key==='name'?'label':key]=$(key).value.trim();
   if($('rate').value!=='')ref.rate=Number($('rate').value);else delete ref.rate;
   ref.kind=$('type').value;
 }
 function pick(value,modified=true){
   ref={...value};dirty=modified;
   for(const k of ['brand','code','rate','color','finish'])$(k).value=ref[k]??'';
   $('name').value=ref.label||'';if(ref.finish==='wood'||ref.photo)ref.grain=ref.grain||'vertical';
   $('grain').hidden=!ref.grain;$('color').disabled=!!ref.photo;
   for(const g of ['horizontal','vertical'])pressed(g,ref.grain===g);
   renderSwatches();set('feedback',modified?ref.label+' selected. Apply to preview.':'');
 }
 const keyFor=x=>[x.kind,x.label,x.brand,x.code,x.color,x.grain||'vertical',x.photo].join('|');
 function renderSwatches(){
  const input=$('find').value.trim().toLowerCase();
  const list=(filtered?favs:catalog).filter(x=>x.kind===$('type').value&&[x.label,x.brand,x.code].join(' ').toLowerCase().includes(input));
  set('star',favs.some(x=>keyFor(x)===keyFor(ref))?'★ Saved':'☆ Favourite');
  $('swatches').replaceChildren(...list.map(x=>{
   const b=document.createElement('button'),tile=document.createElement('i'),name=document.createElement('span');
   tile.style.backgroundColor=x.color;
   if(x.photo||x.texture){tile.style.backgroundImage='url("'+(x.photo||texturesById[x.texture])+'")';tile.style.backgroundBlendMode=x.photo?'normal':'multiply'}
   b.setAttribute('aria-pressed',String(x.label===ref.label&&x.color===ref.color));name.textContent=x.label+(x.code?' '+x.code:'');
   b.append(tile,name);b.onclick=()=>pick(x);return b
  }));
  if(!list.length)set('swatches',filtered?'No favourites in this category yet.':'No matching finish.')
 }
 function publish(i,id){
   const message=cfg.changed?.(structuredClone(rooms[i]),id);
   set('status',message||'Draft changed');set('feedback',message||'Finish applied')
 }
 $('apply').onclick=()=>{
   readFields();if(!ref.label||!$('rate').checkValidity()){set('feedback','Enter a finish name and a valid rate.');$('details').open=true;return}
   const k=$('part').value,id=$('item').value;
   history.push([index,structuredClone(r),id]);if(history.length>25)history.shift();
   const next={...ref};if(t){
    if(k==='all'){t.materialRef=next;t.color=next.color;t.finish=next.finish;delete t.parts}
    else t.parts={...t.parts,[k]:next}
   }else r.surfaces={...r.surfaces,[id]:next};
   update();loadFinish();publish(index,id)
 };
 $('undo').onclick=()=>{if(!history.length)return;const [i,before,id]=history.pop();rooms[i]=before;loadRoom(i,id);publish(i,id)};
 $('find').oninput=renderSwatches;
 $('type').onchange=()=>{$('find').value='';pick(catalog.find(v=>v.kind===$('type').value))};
 $('item').onchange=target;$('part').onchange=loadFinish;
 $('room').onchange=()=>{loadRoom(Number($('room').value));view.reset()};
 $('details').oninput=()=>{dirty=true;readFields()};
 $('favs').onclick=()=>{filtered=!filtered;pressed('favs',filtered);renderSwatches()};
 $('star').onclick=()=>{readFields();const key=keyFor(ref);favs=favs.some(x=>keyFor(x)===key)?favs.filter(x=>keyFor(x)!==key):[{...ref},...favs].slice(0,50);try{localStorage.setItem('studio-favourites-v1',JSON.stringify(favs))}catch{set('feedback','Favourite kept in this tab only.')}renderSwatches()};
 for(const g of ['vertical','horizontal'])$(g).onclick=()=>{readFields();pick({...ref,grain:g})};
 $('import').onclick=()=>$('upload').click();
 $('upload').onchange=async()=>{
   const file=$('upload').files[0];if(!file)return;
   try{
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12000000)throw Error();
    const img=await createImageBitmap(file),c=document.createElement('canvas'),size=Math.min(img.width,img.height);
    c.width=c.height=192;c.getContext('2d').drawImage(img,(img.width-size)/2,(img.height-size)/2,size,size,0,0,192,192);img.close();
    const photo=c.toDataURL('image/jpeg',.68);if(photo.length>48000)throw Error();
    pick({kind:$('type').value,label:file.name.replace(/\.[^.]+$/,'').slice(0,80),grain:'vertical',photo,color:'#ffffff',finish:'matte'});
    $('details').open=true
   }catch{set('feedback','Use a smaller JPG, PNG or WebP, under 12 MB.')}finally{$('upload').value=''}
 };
 for(const k of Object.keys(settings))$(k).onclick=()=>{settings[k]=!settings[k];update()};
 $('plus').onclick=()=>view.zoom(.84);$('minus').onclick=()=>view.zoom(1.18);$('reset').onclick=()=>view.reset();
 $('fold').onclick=()=>set('fold',app.classList.toggle('fold')?'Show panel':'Hide panel');
 function bill(){
  const rows=quantities(rooms,names);
  const data=[['Room','Surface','Supplier','Material','Code','Grain','Approx sq ft','INR/sq ft','Amount (INR)'],...rows.map(({room,part,ref,area})=>[room,part,ref.brand||'',ref.label,ref.code||'',ref.grain||'',area.toFixed(2),ref.rate??'',ref.rate!=null?(Math.round(ref.rate*area*100)/100).toFixed(2):''])];
  const table=document.createElement('table');
  for(const row of data){
    const tr=table.insertRow();
    for(const v of [row[0]+' · '+row[1],row.slice(2,6).filter(Boolean).join(' · '),row[6],row[8]||'Unpriced'])tr.insertCell().textContent=v
  }
  $('lines').replaceChildren(table);
  set('total',rows.length?'Priced subtotal '+money(rows.reduce((n,x)=>n+Math.round(x.area*(x.ref.rate||0)*100)/100,0))+' · '+rows.filter(x=>x.ref.rate==null).length+' unpriced lines':'Apply a finish to start your list.');
  $('csv').disabled=!rows.length;
  $('csv').onclick=()=>{
   const csv=data.map(row=>row.map(v=>'"'+String(v).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n');
   const a=document.createElement('a');a.download='material-list.csv';a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  };
  $('bill').showModal()
 }
 $('cost').onclick=bill;$('closeBill').onclick=()=>$('bill').close();
 $('quote').hidden=!cfg.quote;$('quote').onclick=()=>{$('bill').close();destroy();cfg.quote(index,t?.id)};
 const duration=9;let playing=false,last=0,time=0,current=-1;
 function seek(s){
   time=Math.max(0,Math.min(rooms.length*duration,s));$('scrub').value=time;
   const i=Math.min(rooms.length-1,Math.floor(time/duration));
   if(i!==current){current=i;view.build(rooms[i],settings);view.route();set('label',rooms[i].name+' · '+(i+1)+' / '+rooms.length)}
   view.tour(time/duration-i)
 }
 function tick(now){
   if(!playing)return;
   if(!last)last=now;else if(now-last>=32){seek(time+Math.min(500,now-last)/1000);last=now;}
   if(time>=rooms.length*duration){pause();set('play','Replay')}else anim=requestAnimationFrame(tick)
 }
 function pause(){playing=false;cancelAnimationFrame(anim);set('play','Play')}
 function play(){if(time>=rooms.length*duration)seek(0);playing=true;set('play','Pause');last=0;anim=requestAnimationFrame(tick)}
 function start(){
  app.classList.add('walk');$('label').hidden=$('player').hidden=false;current=-1;
  $('scrub').max=duration*rooms.length;seek(index*duration);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)play();else pause()
 }
 function stop(){pause();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});app.classList.remove('walk');$('label').hidden=$('player').hidden=true;update();view.orbit()}
 $('tour').onclick=start;$('stop').onclick=stop;$('play').onclick=()=>playing?pause():play();
 $('prev').onclick=()=>seek(Math.max(0,current-1)*duration);$('next').onclick=()=>seek((current+1)%rooms.length*duration);
 $('scrub').oninput=()=>seek(+$('scrub').value);
 $('fullscreen').hidden=!root.requestFullscreen;
 $('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{set('fullscreen','Unavailable')}};
 function keyboard(e){if($('bill').open){e.stopPropagation();return}if(e.key==='Escape'&&app.classList.contains('walk')){e.preventDefault();stop()}if(e.code==='Space'&&app.classList.contains('walk')&&e.composedPath()[0].tagName!=='BUTTON'){e.preventDefault();$('play').click()}e.stopPropagation()}
 document.addEventListener('keydown',keyboard,true);
 $('exit').hidden=!cfg.exit;$('exit').onclick=()=>{if(!dirty||confirm('Discard the unapplied finish?')){destroy();cfg.exit(index,t?.id)}};
 set('project',cfg.name);set('status',cfg.status||'');
 opts('room',rooms.map((room,i)=>[i,room.name]),index);opts('finish',['matte','wood','gloss','laminate','fabric','glass'].map(x=>[x,x]));
 opts('vendors',materialSources.map(s=>[s.brand,s.brand]));
 for(const source of materialSources){const a=document.createElement('a');a.href=source.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=source.brand+' ↗';$('suppliers').append(a,document.createElement('br'))}
 loadRoom(index,cfg.id);if(cfg.tour)start()
}
window.InteriorStudio={open:openStudio,itemSpec,quantities};
