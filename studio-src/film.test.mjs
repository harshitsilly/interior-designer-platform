import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = name => fs.readFileSync(new URL(name, import.meta.url),'utf8');
const {filmSequence,filmTrack,envelope} = vm.runInNewContext(
  ['outdoors.js','details.js','film.js'].map(read).join('\n') +
  '\n;({filmSequence,filmTrack,envelope})'
);
// Read the actual reference in the inspection app instead of maintaining a
// duplicate floor plan that could drift from the designer's editable example.
const reference = read('../public/inspection.js').split('function irishReference()')[1].split('draft=')[1];
const { rooms } = JSON.parse(reference.slice(0,reference.indexOf('};')+1));

test('Irish Pearls has one 20 second sequence with six contiguous shots',()=>{
 const before=JSON.stringify(rooms);
 const shots=filmSequence(rooms);
 assert.equal(shots.map(s=>s.lens).join(' '),'plan living dining kitchen bedroom outlook');
 assert.equal(shots[0].start,0);
 assert.equal(shots.at(-1).end,20);
 for(const [i,s] of shots.entries()){
  assert.ok(s.start<s.end);
  if(!i)continue;
  assert.equal(shots[i-1].end,s.start);
  const curve=filmTrack(s.room,envelope(s.room,rooms),s.lens);
  assert.ok(curve,s.lens);
  assert.notDeepEqual(curve(0),curve(1));
  for(let n=0;n<=100;n++)assert.ok(curve(n/100).every(Number.isFinite));
 }
 assert.equal(JSON.stringify(rooms),before);
});

test('Updating the plan recomputes the camera and refuses obstructed paths',()=>{
 const copy=structuredClone(rooms),room=copy[0],edges=envelope(room,copy);
 const [x,y,z]=filmTrack(room,edges,'living')(.5);
 room.items.push({type:'pantry',x:x-200,y:z-200,w:400,d:400,h:y+400});
 assert.equal(filmTrack(room,edges,'living'),null);
});

test('An unplaced design never stacks multiple rooms on the same floor plan',()=>{
 const copy=structuredClone(rooms);
 for(const r of copy) { r.x=0; r.y=0 }
 assert.notEqual(filmSequence(copy)[0].lens,'plan');
 const [part]=filmSequence([{width:3000,depth:2000,kind:'office',items:[]}]);
 assert.equal(part.start,0);
 assert.equal(part.end,20);
 assert.equal(part.lens,'room');
});

test('Removing the balcony removes its camera move and preserves total duration',()=>{
 const indoor=rooms.filter(r=>r.kind!=='balcony');
 const shots=filmSequence(indoor);
 assert.equal(shots.at(-1).end,20);
 assert.ok(!shots.some(s=>s.lens==='outlook'));
});
