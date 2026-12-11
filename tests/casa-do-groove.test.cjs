const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const pick=vm.runInNewContext(html.slice(html.indexOf('function groovePick('),html.indexOf('function grooveAsk('))+'\ngroovePick');
const stock=[
  {id:'abertura',energy:4,power:4,price:26},
  {id:'impacto',energy:9,power:5,price:40},
  {id:'economia',energy:6,power:4,price:22}
];
test('Marta distingue abertura, pico e custo-benefício',()=>{
  const price=t=>t.price;
  assert.equal(pick(stock,[],100,'budget',price).id,'economia');
  assert.equal(pick(stock,[],100,'warm',price).id,'abertura');
  assert.equal(pick(stock,[],100,'peak',price).id,'impacto');
});
test('recomendação respeita caixa, coleção e preço real do dia',()=>{
  const discounted=t=>t.id==='impacto'?28:t.price;
  assert.equal(pick(stock,[],28,'peak',discounted).id,'impacto');
  assert.equal(pick(stock,['impacto'],28,'peak',discounted).id,'economia');
  assert.equal(pick(stock,['impacto','economia'],22,'peak',discounted),null);
});
