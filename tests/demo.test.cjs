const test=require('node:test');const assert=require('node:assert/strict');const {metrics,resolve,suggest}=require('../docs/app.js');
test('empty metrics',()=>assert.deepEqual(metrics([]),{total:0,open:0,csat:null}));
test('CSAT and backlog',()=>assert.deepEqual(metrics([{status:'Aberto',rating:null},{status:'Resolvido',rating:5},{status:'Resolvido',rating:2}]),{total:3,open:1,csat:50}));
test('resolution requires note',()=>assert.throws(()=>resolve({status:'Aberto'},' ')));
test('resolution updates status',()=>{const t={status:'Aberto'};resolve(t,'Testado');assert.equal(t.status,'Resolvido');assert.equal(t.note,'Testado');});
test('duplicate resolution rejected',()=>assert.throws(()=>resolve({status:'Resolvido'},'ok')));
test('grounded suggestion',()=>assert.match(suggest({category:'PDV'}),/KB-001/));
test('unknown category abstains',()=>assert.match(suggest({category:'unknown'}),/Sem artigo/));
