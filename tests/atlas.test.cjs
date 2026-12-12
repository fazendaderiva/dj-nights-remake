const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const a=src.indexOf('const ATLAS_FILTERS='),b=src.indexOf('function atlasChange(',a);
const {atlasStops:stops,atlasRoute:route,atlasStatus:status,ATLAS_STREETS:streets,ATLAS_DOORS:doors,ATLAS_BRIDGES:bridges}=vm.runInNewContext(src.slice(a,b)+'\n({atlasStops,atlasRoute,atlasStatus,ATLAS_STREETS,ATLAS_DOORS,ATLAS_BRIDGES})');
const place=(id,type)=>({id,type,x:doors[id][0],y:doors[id][1]});
const places=[
 place('loft','loft'),place('shop-house','shop'),place('house1','house'),place('house7','house'),
 place('house2','house'),place('club1','club'),place('mystery','mystery')
];
const points=path=>Array.from(path.matchAll(/[ML](\d+) (\d+)/g),m=>[Number(m[1]),Number(m[2])]);
test('Roteiro mantém os destaques, loft aparece em todos os filtros e Mystery exige desbloqueio',()=>{
 assert.equal(stops(places,'route',false).map(p=>p.id).join(','),'loft,shop-house,house1,house7');
 assert.equal(stops(places,'house',false).length,4);
 for(const key of ['shop','house','club','all'])assert.equal(stops(places,key,false)[0].id,'loft');
 assert.equal(stops(places,'all',false).length,6);
 assert.equal(stops(places,'club',true).at(-1).id,'mystery');
});
test('todas as portas estão conectadas e cada trecho segue o eixo de uma rua desenhada',()=>{
 const stops=Object.keys(doors).map(id=>place(id,''));
 for(const from of stops)for(const to of stops){
  const path=route(from,to);
  if(from===to){assert.equal(path,'');continue}
  const line=points(path),label=`${from.id} → ${to.id}: ${path}`;
  assert.deepEqual(line[0],[from.x,from.y],label);
  assert.deepEqual(line.at(-1),[to.x,to.y],label);
  for(let i=1;i<line.length;i++){
   const [[x,y],[u,v]]=line.slice(i-1,i+1);
   assert.ok(streets.some(([a,b,c,d])=>(x===u&&x===a&&a===c&&Math.min(y,v)>=b&&Math.max(y,v)<=d)
    ||(y===v&&y===b&&b===d&&Math.min(x,u)>=a&&Math.max(x,u)<=c)),label);
  }
 }
});
test('travessias usam o vão da ponte certa; a Laje não exige cruzar o canal',()=>{
 const crossings=(from,to)=>points(route(place(from,''),place(to,''))).flatMap(([x,y],i,line)=>{
  if(!i)return [];
  const [u,v]=line[i-1];
  return Math.min(x,u)<610&&Math.max(x,u)>610&&y===v?[y]:[];
 });
 assert.deepEqual(crossings('loft','shop-dnb'),[bridges[0][1]]);
 assert.deepEqual(crossings('house7','club9'),[bridges[1][1]]);
 assert.deepEqual(crossings('loft','house1'),[]);
 assert.equal(route(places[0],{id:'fora',x:17,y:17}),'');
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
test('Roteiro inclui o destino sugerido sem revelar o clube secreto antes do convite',()=>{
 assert.ok(stops(places,'route',false,'club1').some(p=>p.id==='club1'));
 assert.ok(!stops(places,'route',false,'mystery').some(p=>p.id==='mystery'));
 assert.ok(stops(places,'route',true,'mystery').some(p=>p.id==='mystery'));
});
