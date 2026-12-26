import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=path=>fs.readFileSync(new URL(path,import.meta.url),'utf8');
const {envelope,printWall,clearSight,rugFits}=vm.runInNewContext(
 read('outdoors.js')+'\n'+read('details.js')+'\n;({envelope,printWall,clearSight,rugFits})'
);
const outline=[[0,0],[4000,0],[4000,1500],[1800,1500],[1800,3500],[0,3500]].map(([x,y])=>({x,y}));
const room={kind:'living',width:4000,depth:3500,outline};
test('Stepped rooms keep both the sightline and the rug inside the perimeter',()=>{
 for(const points of [outline,[...outline].reverse()]){
  const edges=envelope({...room,outline:points});
  assert.equal(clearSight(edges,3000,1100,900,2800),false);
  assert.equal(clearSight(edges,900,2800,3000,1100),false);
  assert.equal(clearSight(edges,3000,1100,700,760),true);
  assert.equal(rugFits(edges,900,2200,1580,2080),true);
  assert.equal(rugFits(edges,1400,1490,1730,640),false);
  assert.equal(rugFits(edges,-200,1150,220,500),false)
 }
});
test('Preview art only goes on clear walls behind furniture',()=>{
 const sofa={x:330,y:8,w:2100,d:925,h:825,facing:0};
 const print=(room,extra=[])=>printWall(sofa,envelope(room),[sofa,...extra],1250,2050,1340);
 assert.ok(print(room));
 assert.ok(!print({...room,openings:[{kind:'window',edge:0,offset:1300,width:975}]}));
 assert.ok(!print(room,[{x:1300,y:0,w:500,d:125,h:750,mountHeight:1430}]));
 assert.ok(print(room,[{x:1300,y:0,w:500,d:125,h:250,mountHeight:2290}]));
 assert.ok(!printWall({...sofa,y:355},envelope(room),[],1250,2050,1340));
 assert.ok(printWall({x:0,y:1700,w:810,d:1640,facing:1},envelope(room),[],1250,2050,1100))
});
test('Irish Pearls remains an editable example with distinct floor and overhead placements',()=>{
 const match=read('../public/inspection.js').match(/function irishReference\(\).*?draft=({.*?});selected=/);
 const {source,rooms}=JSON.parse(match[1]);
 assert.equal(source,'reference');assert.equal(rooms.length,13);
 assert.equal(rooms.filter(r=>r.kind==='balcony').length,4);
 assert.ok(rooms.filter(r=>r.kind==='bath').every(r=>['vanityMirror','wc','shower'].every(k=>r.items.some(t=>t.type===k))));
 for(const r of rooms){
  assert.ok(r.items.every(t=>t.x>=0&&t.y>=0&&t.x+t.w<=r.width&&t.y+t.d<=r.depth&&(t.mountHeight||0)+t.h<=r.height));
  for(const [j,a] of r.items.entries())for(const b of r.items.slice(j+1)){
   const az=a.mountHeight||0,bz=b.mountHeight||0;
   assert.ok(!(a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.d&&b.y<a.y+a.d&&az<bz+b.h&&bz<az+a.h),r.name+' '+a.type+' / '+b.type)
  }
 }
});
