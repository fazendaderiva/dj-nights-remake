const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const {roundAskFor,roundFits,roundScore}=vm.runInNewContext(src.slice(src.indexOf('const ROUND_ID='),src.indexOf('function roundCue('))+'\n({roundAskFor,roundFits,roundScore})');
const a={id:'house1',genre:'house',energy:4,power:4},b={id:'house2',genre:'house',energy:7,power:4};
const c={id:'trance1',genre:'trance',energy:4,power:4},d={id:'trance2',genre:'trance',energy:7,power:4};
test('Round House varia os pedidos com critérios que o jogador pode conferir na maleta',()=>{
 const box=[a,b,c,d];
 const asks=[a,b,d,c].map((t,i)=>roundAskFor(t,i,box));
 assert.equal(asks.map(q=>q.kind).join(','),'lift,turn,cool,keep');
 assert.ok(roundFits(asks[0],b));assert.ok(!roundFits(asks[0],c));
 assert.ok(roundFits(asks[1],d));assert.ok(!roundFits(asks[1],a));
 assert.ok(roundFits(asks[2],c));assert.ok(!roundFits(asks[2],b));
 assert.ok(roundFits(asks[3],d));assert.ok(!roundFits(asks[3],c));
});
test('sem faixa compatível ou após a última, não há pedido impossível',()=>{
 assert.equal(roundAskFor(a,0,[a,c]).kind,'turn');
 assert.equal(roundAskFor(a,0,[a]),null);
 assert.equal(roundAskFor(a,5,[a,b,c,d]),null);
 assert.equal(roundFits(null,b),false);
});
test('atender ao pedido rende bônus, sem punir em dobro quem escolhe outro disco',()=>{
 const ask=roundAskFor(a,0,[a,b,c]);
 assert.equal(roundScore(b,ask,'house',a.id,[])-roundScore(b,null,'house',a.id,[]),10);
 assert.equal(roundScore(c,ask,'house',a.id,[]),roundScore(c,null,'house',a.id,[]));
 assert.ok(roundScore(b,ask,'house',a.id,[b.id])<roundScore(b,ask,'house',a.id,[]));
});
