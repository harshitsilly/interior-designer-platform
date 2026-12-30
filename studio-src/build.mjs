// Rebuild with Node 20+ from a checkout using node studio-src/build.mjs.
// Pass THREE_MODULE=/path/to/three.module.min.js to use an offline copy of r160.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const dir=fileURLToPath(new URL('.',import.meta.url));
const read=name=>fs.readFileSync(path.resolve(dir,name),'utf8');
const three=process.env.THREE_MODULE?fs.readFileSync(process.env.THREE_MODULE):Buffer.from(await (await fetch('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js')).arrayBuffer());
if(createHash('sha256').update(three).digest('hex')!=='3e690ac7d180b0aadf0891bea39eec643e29e2d3e75c99b18689518665f69ba6')throw Error('Unexpected Three.js distribution');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'interior-'));
try{
 const data="const styleText="+JSON.stringify(read('studio.css'))+",ui="+JSON.stringify(read('ui.html'))+",texturesById="+read('grains.json').trim()+";\n";
 fs.writeFileSync(path.join(tmp,'three.js'),three);
 fs.writeFileSync(path.join(tmp,'entry.js'),"import * as T from './three.js';\n"+data+read('../public/material-catalogue.js')+read('outdoors.js')+read('details.js')+read('film.js')+read('grade.js')+read('navigation.js')+read('explore.js')+read('lite.js')+read('render.js')+read('movie.js')+read('tour.js')+read('controller.js')+"\nwindow.InteriorStudio.example=()=>{\n"+read('sample.js')+"\nreturn rooms;};" );
 const args=['entry.js','--bundle','--minify','--outfile=studio.js'];
 if(process.env.ESBUILD)execFileSync(process.env.ESBUILD,args,{cwd:tmp});
 else execFileSync('npx',['--yes','esbuild@0.28.2',...args],{cwd:tmp});
 const result='/*!\n'+read('three-license.txt')+'\nTextures: Poly Haven Dark Wood and Wood Table 001, CC0. */\n'+fs.readFileSync(path.join(tmp,'studio.js'),'utf8');
 fs.writeFileSync(path.join(dir,'../public/studio.js'),result);
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
