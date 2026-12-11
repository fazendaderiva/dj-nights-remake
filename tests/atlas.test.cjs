const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const a=src.indexOf('const ATLAS_FILTERS='),b=src.indexOf('function atlasChange(',a);
const {atlasStops:stops,atlasRoute:route,atlasStatus:status}=vm.runInNewContext(src.slice(a,b)+'\n({atlasStops,atlasRoute,atlasStatus})');
const places=[
 {id:'loft',type:'loft',x:12,y:36},{id:'shop-house',type:'shop',x:27,y:27},
 {id:'house1',type:'house',x:22,y:56},{id:'house7',type:'house',x:40,y:82},
 {id:'house2',type:'house',x:15,y:72},{id:'club1',type:'club',x:70,y:53},{id:'mystery',type:'mystery',x:63,y:92}
];
test('Roteiro mantém os destaques e Mystery Club só aparece depois do desbloqueio',()=>{
 assert.equal(stops(places,'route',false).map(p=>p.id).join(','),'loft,shop-house,house1,house7');
 assert.equal(stops(places,'house',false).length,3);
 assert.equal(stops(places,'all',false).length,6);
 assert.equal(stops(places,'club',true).at(-1).id,'mystery');
});
test('linha cruza o canal pela ponte e não desenha um trajeto para o próprio local',()=>{
 assert.equal(route(places[0],places[0]),'');
 assert.match(route(places[0],places[5]),/V230H700V318/);
 assert.doesNotMatch(route(places[0],places[2]),/V230|V405/);
});
test('a legenda distingue vitrine, manhã, maleta, energia e trava do clube',()=>{
 assert.equal(status(places[1],'night','',4,15).label,'Só vitrine');
 assert.equal(status(places[2],'day','',4,15).label,'Abre à noite');
 assert.equal(status(places[2],'night','',2,15).label,'Leve 3 discos');
 assert.equal(status(places[2],'night','',4,5).label,'Sem energia');
 assert.equal(status(places[5],'night','📅 Só abre terça',4,15).label,'Só abre terça');
 assert.equal(status(places[2],'night','',4,15).off,false);
});
test('clubes de saves sem pesos têm preferências estáveis, sem alterar as das casas',()=>{
 const start=src.indexOf('function rng('),end=src.indexOf('function newState(',start);
 const prefs=vm.runInNewContext('const GENRES={house:{},trance:{},dnb:{},hardcore:{}};\n'+src.slice(start,end)+'\nvenuePreferences');
 const a=prefs({id:'club2',type:'club'},91);
 assert.equal(Object.values(a).reduce((x,y)=>x+y,0),100);
 assert.equal(JSON.stringify(a),JSON.stringify(prefs({id:'club2',type:'club'},91)));
 assert.notEqual(JSON.stringify(a),JSON.stringify(prefs({id:'club3',type:'club'},91)));
 const original={house:42};assert.equal(prefs({id:'house1',type:'house',prefs:original},91),original);
});
