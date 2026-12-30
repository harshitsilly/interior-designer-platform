import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = name => fs.readFileSync(new URL(name, import.meta.url),'utf8');
const {walkLayout} = vm.runInNewContext(
  ['outdoors.js','details.js','navigation.js'].map(read).join('\n')+'\n;({walkLayout})'
);
const room = (x, props={}) => ({x,y:0,kind:'living',name:'Room',width:3000,depth:3000,items:[],...props});
const opening = kind => ({edge:1,offset:1000,width:900,kind});

test('Irish Pearls living area reaches all 13 spaces without editing the plan',()=>{
 const reference=read('../public/inspection.js').split('function irishReference()')[1].split('draft=')[1];
 const {rooms}=JSON.parse(reference.slice(0,reference.indexOf('};')+1));
 const before=JSON.stringify(rooms);
 const mesh=walkLayout(rooms);
 assert.equal(mesh.spaces.length,13);
 assert.equal(rooms.filter(r=>r.kind==='balcony').length,4);
 const start=mesh.entry(mesh.spaces[0]);
 for(const space of mesh.spaces){
  const end=mesh.entry(space);
  assert.ok(end,space.r.name);
  assert.equal(mesh.valid(end.x,end.y),space);
  const route=mesh.path(start,end);
  assert.ok(route,space.r.name);
  let from=start;
  for(const point of route){
   assert.ok(mesh.straight(from,point),space.r.name);
   from=point;
  }
  assert.equal(mesh.valid(from.x,from.y),space);
 }
 assert.equal(JSON.stringify(rooms),before);
});

test('a measured door opens both walls and the threshold but leaves the jambs solid',()=>{
 const m=walkLayout([room(0,{openings:[opening('door')]}),room(3160)]);
 assert.equal(m.links.length,1);
 assert.equal(m.links[0].inferred,false);
 const p={x:2350,y:1450};
 assert.equal(m.step(p,1500,0),m.spaces[1]);
 assert.equal(m.valid(3000,1050),null);
 const blocked={x:2350,y:600};
 assert.equal(m.step(blocked,2200,0),m.spaces[0]);
 assert.ok(blocked.x<3000);
});
test('no inferred link through a window, a full cabinet or an unplaced room',()=>{
 const blocked=room(0,{items:[{type:'wardrobe',x:2400,y:0,w:600,h:2400,d:3000}]});
 for(const pair of [[room(0,{openings:[opening('window')]}),room(3160)],[blocked,room(3160)],[room(undefined),room(3100)]]){
  const m=walkLayout(pair);
  assert.equal(m.links.length,0);
  assert.equal(m.path(...m.spaces.map(s=>m.entry(s))),null);
 }
});
test('the route turns around a concave wall and stops at furniture',()=>{
 const outline=[[0,0],[3000,0],[3000,1000],[1000,1000],[1000,3000],[0,3000]].map(([x,y])=>({x,y}));
 const m=walkLayout([room(0,{outline,items:[{type:'sofa',x:0,y:2600,w:1000,d:400,h:800}]})]);
 assert.equal(m.valid(1700,1700),null);
 const p={x:500,y:2100};
 assert.ok(m.path(p,{x:2500,y:480}).length>1);
 m.step(p,0,1500);
 assert.ok(p.y<=2445);
});
