const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const {HOUSE_SCENES,houseSceneFor,houseArchitecture,housePartyArt,hostFor}=vm.runInNewContext(
 cut('const HOST_PEOPLE=','/* ===== Elenco vetorial')+cut('const HOUSE_SCENES=','function houseHostCall(')+
 'const PORAO_ID="house7";\n({HOUSE_SCENES,houseSceneFor,houseArchitecture,housePartyArt,hostFor})');
test('as oito festas restantes têm tema próprio, sem substituir Laje, Porão ou clubes',()=>{
 assert.equal(Object.keys(HOUSE_SCENES).sort().join(','),'house10,house2,house3,house4,house5,house6,house8,house9');
 assert.equal(new Set(Object.values(HOUSE_SCENES).map(s=>s.theme)).size,8);
 for(const id of ['house1','house7','club1','mystery','__proto__']) assert.equal(houseSceneFor(id),null);
});
test('cada cenário tem arquitetura própria e o palco usa a mesma arte da chegada',()=>{
 const stages=new Set();
 for(const s of Object.values(HOUSE_SCENES)){
  const art=houseArchitecture(s.theme);assert.ok(art.length>200);stages.add(art);
  assert.ok(housePartyArt(s,true).includes(art));assert.ok(housePartyArt(s,false).includes(art));
  assert.match(housePartyArt(s,true),/class="house-person"/);
 }
 assert.equal(stages.size,8);
});
test('anfitriões batem com os nomes das festas e os de cenas anteriores ficam intactos',()=>{
 for(const [id,name] of Object.entries({house1:'Rafa',house2:'Rafa',house3:'Bia',house6:'Ju',house7:'Tio Zé',house10:'Theo'}))
  assert.equal(hostFor({id,type:'house'}).name,name);
 assert.equal(hostFor({id:'club1',type:'club'}).name,'Nina');
});
