const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const cast=vm.runInNewContext(html.slice(html.indexOf('const COUNTER_CAST='),html.indexOf('let grooveMode=null'))+'\nCOUNTER_CAST');
test('os quatro vendedores têm ações, saudações e perguntas próprias',()=>{
  const v=Object.values(cast);
  assert.equal(v.length,4);
  for(const field of ['action','motif','greet','bye'])assert.equal(new Set(v.map(x=>x[field])).size,4,field);
  assert.equal(new Set(v.flatMap(x=>x.q.map(([q])=>q))).size,16);
  assert.ok(v.every(x=>x.q.slice(0,3).every(([,answer])=>Boolean(answer))));
});
test('a troca direta de loja não está disponível no balcão',()=>{
  assert.doesNotMatch(html,/onclick="go\('shop'\)"/);
  assert.equal((html.match(/onclick="openShop\('/g)||[]).length,1);
});
