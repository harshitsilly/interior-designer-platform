import assert from "node:assert/strict";
import {readQuote,encodeQuote} from "../src/lib/quote-server";
import {total} from "../src/lib/quote";
import type {Estimate} from "@prisma/client";
const notes = 'Imported from sample.pdf\n'+JSON.stringify({sectionName:"Civil Work",lineItems:[{item:"Marble",description:"Fit",materialDetail:"Cement",size:"150",rate:"350",amount:"52500"},{item:"Paint",size:"2710",rate:"8",amount:"21680"}]});
const row={id:"test",title:"Budget",updatedAt:new Date(),amount:74180,notes} as unknown as Estimate;
const q=readQuote(row);
assert.equal(q.scope.lines.length,2);
assert.equal(q.scope.lines[0].spec,"Fit\nCement");
assert.equal(total(q.scope),7418000);
assert.equal(q.scope.terms,"Imported from sample.pdf");
assert.deepEqual(readQuote({...row,notes:encodeQuote({scope:q.scope,previous:null,version:2,response:""})}).scope,q.scope);
for(const invalid of [notes.slice(0,-1),notes.replace("52500","1"),notes.replace("150","10")]){
 const s=readQuote({...row,notes:invalid}).scope;
 assert.equal(total(s),7418000);
 assert.ok(!s.terms.includes("lineItems"));
}
assert.equal(readQuote({...row,notes:"Plain terms"}).scope.terms,"Plain terms");
console.log("Imported estimate checks passed");
