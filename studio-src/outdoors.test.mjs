/* Run with node --test studio-src/outdoors.test.mjs */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const {envelope,isBalcony,outlook}=vm.runInNewContext(
 readFileSync(new URL('./outdoors.js',import.meta.url),'utf8')+'\n;({envelope,isBalcony,outlook})'
);
const deck={name:'Balcony',kind:'balcony',width:3100,depth:1600,x:0,y:0};
const bed={name:'Bedroom',kind:'bedroom',width:3100,depth:3200,x:0,y:1720};
const parts=(a,b)=>envelope(a,[a,b]).flatMap(e=>e.parts);
test('Open sides get railings, shared wall gets a presentation slider',()=>{
 const flat=[bed,deck],before=JSON.stringify(flat);
 const edges=envelope(deck,flat);
 assert.equal(outlook(edges).ny,-1);
 assert.equal(parts(deck,bed).filter(p=>p.kind==='rail').length,3);
 for(const r of flat)assert.equal(envelope(r,flat).flatMap(e=>e.parts).filter(p=>p.kind==='slider').length,1);
 assert.equal(JSON.stringify(flat),before)
});
test('Glazing is opt-in and local to a balcony',()=>{
 const glazed={...deck,surfaces:{balcony:'upvc'}};
 assert.equal(parts(glazed,bed).filter(p=>p.kind==='upvc').length,3);
 assert.equal(parts(deck,bed).filter(p=>p.kind==='upvc').length,0);
 assert.equal(isBalcony({kind:'other',name:'बालकनी'}),true);
 assert.equal(isBalcony({...bed,name:'Bedroom with balcony'}),false)
});
test('A service balcony should not invent a bedroom entrance',()=>{
 const utility={...deck,name:'Kitchen balcony'};
 for(const p of parts(utility,bed))assert.notEqual(p.kind,'slider');
 assert.ok(parts(utility,{...bed,kind:'kitchen'}).some(p=>p.kind==='slider'))
});
test('A declared opening overrides the heuristic on both sides',()=>{
 const known={...bed,openings:[{edge:0,offset:200,width:950,kind:'door'}]};
 const drawn=parts(deck,known);
 assert.ok(drawn.some(p=>p.kind==='door'&&p.lo===1950&&p.hi===2900));
 assert.ok(!drawn.some(p=>p.kind==='slider'))
});
test('Stepped outlines work either way round and non-adjacent rooms stay separate',()=>{
 const outline=[{x:0,y:0},{x:2400,y:0},{x:2400,y:250},{x:3100,y:250},{x:3100,y:1600},{x:0,y:1600}];
 for(const points of [outline,outline.slice().reverse()]){
  const stepped={...deck,outline:points};
  assert.equal(parts(stepped,bed).filter(p=>p.kind==='rail').length,5);
  assert.ok(parts(stepped,{...bed,y:3000}).every(p=>p.kind==='rail'))
 }
});
