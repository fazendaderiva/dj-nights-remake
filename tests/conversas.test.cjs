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
test('os objetos da rotina fazem parte do retrato do vendedor',()=>{
  const code=html.slice(html.indexOf('const CAST='),html.indexOf('function fmtTime('));
  const art=vm.runInNewContext(code+'\nnpcArt');
  const items=[['marta','nails','merchant-nail-file'],['iris','phone','merchant-phone-tap'],['quebra','computer','merchant-mouse'],['vera','magazine','merchant-page']];
  for(const [key,motif,move] of items){
    const busy=art(key,'calm',{motif,busy:true}),talk=art(key,'up',{motif,busy:false});
    assert.equal((busy.match(/<svg\b/g)||[]).length,1);
    assert.ok(busy.indexOf('data-routine="'+motif+'"')<busy.lastIndexOf('</svg>'));
    assert.ok(busy.includes(move));
    assert.doesNotMatch(talk,/data-routine|merchant-(?:nail-file|phone-tap|mouse|page)/);
    assert.doesNotMatch(art(key),/data-routine/);
  }
  assert.match(html,/\.groove-room>\.groove-room-art\{/);
  assert.doesNotMatch(html,/\.groove-room>svg\{/);
});
test('a loja não reserva coluna para o vendedor ou para a conversa',()=>{
  const shop=html.slice(html.indexOf('function renderShop(){'),html.indexOf('function buyBoost()'));
  assert.doesNotMatch(shop,/counter-panel|counter-idle|counter-hint/);
  assert.match(shop,/\$\{counterOpen\?`<div class="counter-float">/);
  assert.match(html,/\.counter-scene\{[^}]*display:block/);
  assert.match(html,/\.counter-scene \.groove-room\{width:100%/);
});
