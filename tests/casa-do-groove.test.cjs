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

test('vitrine e balcão reutilizam a arte da edição, sem interferir na compra',()=>{
 const disk={id:'house1',genre:'house',name:'Varanda 94',tier:1,energy:4,power:4,duration:19,price:22};
 const ctx={S:{phase:'day',cash:100,owned:[],pack:[]},GENRES:{house:{name:'House',bpm:124}},
  previewId:null,priceOf:()=>17,trackTint:()=> '#efa',recordSleeve:t=>'<svg data-edition="'+t.id+'"></svg>',
  powerLetter:()=> 'C',fmtTime:()=> '0:19',esc:s=>s,money:n=>'$'+n};
 const {card,art}=vm.runInNewContext(html.slice(html.indexOf('function shopRecordVisual('),html.indexOf('function grooveRoom('))+'\n({card:shopRecordCard,art:shopRecordVisual})',ctx);
 assert.ok(card(disk).includes(art(disk)));
 assert.match(card(disk),/Oferta do dia/);
 assert.match(card(disk),/Comprar \$17/);
 ctx.previewId=disk.id;
 assert.match(card(disk),/Parar Varanda 94/);
 ctx.S.phase='night';
 assert.match(card(disk),/disabled/);
 assert.doesNotMatch(card(disk),/Comprar/);
 ctx.S.owned=[disk.id];ctx.S.pack=[disk.id];
 assert.match(card(disk),/Na maleta/);
});
