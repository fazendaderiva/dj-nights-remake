const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const {newState,decodeCareerBackup,encodeCareerBackup,writeCareer,SAVE_KEY}=vm.runInNewContext(
 cut('const GENRES=','const SELLERS=')+cut('function rng(','let S=null,')+
 '\n({newState,decodeCareerBackup,encodeCareerBackup,writeCareer,SAVE_KEY})');
const json=o=>JSON.stringify(o);
const make=()=>newState('DJ Açúcar',2718);
test('backup versionado mantém noite, discos, dinheiro, preferências, histórico e DJ GOD',()=>{
 const s=make();
 Object.assign(s,{day:6,phase:'night',cash:2000,respect:79,energy:3,gigs:8,boosts:2,won:true,
  view:'home',shopGenre:'dnb',venueFilter:'mystery',invites:['club8'],owned:['house1','dnb1','trance1'],pack:['trance1','house1']});
 for(const v of s.venues.filter(v=>['club1','club2','club3','club4','club5','mystery'].includes(v.id))){
  v.attempts=1;v.successes=1;v.known={house:75};
 }
 assert.deepEqual(JSON.parse(json(decodeCareerBackup(encodeCareerBackup(s)))),JSON.parse(json(s)));
});
test('save legado em JSON bruto migra sem reembolsar duas vezes',()=>{
 const s=make();s.owned=['house1'];s.pack=['house1'];delete s.priceRebalance;delete s.phase;delete s.boosts;
 const restored=decodeCareerBackup('\uFEFF'+json(s));
 assert.equal(restored.phase,'day');assert.equal(restored.boosts,0);assert.equal(restored.cash,112);
 assert.equal(decodeCareerBackup(encodeCareerBackup(restored)).cash,112);
});
test('recusa formato estranho, versão futura, JSON truncado e dados inconsistentes',()=>{
 for(const source of ['{"oops":1}','{"bad":','null',json({format:'dj-nights-remake-career',backupVersion:2,career:make()})])
  assert.throws(()=>decodeCareerBackup(source));
 for(const change of [
  s=>s.energy=16,s=>s.pack=['dnb2'],s=>s.owned=['fake1'],s=>s.invites=['mystery'],s=>s.cash=-1,
  s=>s.venues.push(s.venues[0]),s=>s.venues.pop(),s=>s.venues[0].known.house=101,
  s=>s.venues[0].successes=1,s=>s.venues[0].prefs={house:100},s=>s.won='yes',s=>s.djName='',
  s=>s.shopGenre={toString:null},s=>s.version=7
 ]){const s=make();change(s);assert.throws(()=>decodeCareerBackup(json(s)));}
});
test('reconstrói a cidade pelo catálogo, sem importar código, preços, horários ou nomes de clubes',()=>{
 const s=make();
 Object.assign(s.venues[10],{name:'<script>fake</script>',weekday:10,pay:999999,exploit:true});
 const restored=decodeCareerBackup(json(s)),club=restored.venues[10];
 assert.equal(club.name,'Subversion');assert.equal(club.weekday,0);assert.equal(club.pay,85);
 assert.ok(!('exploit' in club));
});
test('bloqueio de armazenamento ou falha ao gravar não substituem o save anterior',()=>{
 let value=json(make());
 assert.equal(writeCareer(()=>{throw Error('blocked')},{}),false);
 assert.equal(writeCareer(()=>({setItem(){throw Error('quota')}}),{}),false);
 assert.equal(JSON.parse(value).djName,'DJ Açúcar');
 assert.equal(writeCareer(()=>({setItem(key,next){assert.equal(key,SAVE_KEY);value=next;}}),{djName:'DJ Novo'}),true);
 assert.equal(JSON.parse(value).djName,'DJ Novo');
});
