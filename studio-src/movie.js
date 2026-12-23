// Single-video-track ISO BMFF writer for WebCodecs AVC (length-prefixed, no B frames).
// All samples are encoded from real 3D frames on the same fixed timeline.
function studioMP4(width,height,fps,config,samples){
 if(!config||!samples.length)throw Error('No AVC data');
 const u8=(...v)=>new Uint8Array(v);
 const word=n=>u8(n>>>8,n);
 const int=n=>u8(n>>>24,n>>>16,n>>>8,n);
 const zeros=n=>new Uint8Array(n);
 const text=s=>new TextEncoder().encode(s);
 const box=(type,...children)=>new Blob([int(8+children.reduce((n,b)=>n+(b.size??b.byteLength),0)),text(type),...children]);
 const full=(type,flags,...data)=>box(type,int(flags),...data);
 const list=(type,entries)=>full(type,0,int(entries.length),new Blob(entries));
 const ftyp=box('ftyp',text('isom'),int(512),text('isomiso2avc1mp41'));
 const length=samples.length;
 const matrix=new Blob([int(65536),zeros(12),int(65536),zeros(12),int(1073741824)]);
 const mvhd=full('mvhd',0,zeros(8),int(fps),int(length),int(65536),word(256),zeros(10),matrix,zeros(24),int(2));
 const tkhd=full('tkhd',7,zeros(8),int(1),zeros(4),int(length),zeros(16),matrix,int(width*65536),int(height*65536));
 const mdhd=full('mdhd',0,zeros(8),int(fps),int(length),word(0x55c4),word(0));
 const hdlr=full('hdlr',0,int(0),text('vide'),zeros(12),text('VideoHandler'),u8(0));
 const avc=box('avc1',zeros(6),word(1),zeros(16),word(width),word(height),int(0x480000),int(0x480000),int(0),word(1),zeros(32),word(24),word(65535),box('avcC',config));
 const sizes=full('stsz',0,int(0),int(length),new Blob(samples.map(s=>int(s.data.byteLength))));
 const keys=list('stss',samples.flatMap((s,i)=>s.key?[int(i+1)]:[]));
 const stbl=box('stbl',list('stsd',[avc]),full('stts',0,int(1),int(length),int(1)),keys,
  full('stsc',0,int(1),int(1),int(length),int(1)),sizes,list('stco',[int(ftyp.size+8)]));
 const minf=box('minf',full('vmhd',1,zeros(8)),box('dinf',list('dref',[full('url ',1)])),stbl);
 const moov=box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)));
 return new Blob([ftyp,box('mdat',new Blob(samples.map(s=>s.data))),moov],{type:'video/mp4'})
}
