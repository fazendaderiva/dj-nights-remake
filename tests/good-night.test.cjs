const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const {goodReady,goodListen,goodScore}=vm.runInNewContext(src.slice(src.indexOf('const GOOD_ID='),src.indexOf('function goodCue('))+'\n({goodReady,goodListen,goodScore})');
test('só a primeira faixa que conquista a sala vira favorita',()=>{
 let bis={favorite:null,gap:[],used:false};
 assert.equal(goodListen(bis,'house1',67).favorite,null);
 bis=goodListen(bis,'trance1',69);
 assert.equal(bis.favorite,'trance1');
 assert.equal(goodListen(bis,'dnb1',91).favorite,'trance1');
});
test('é preciso ouvir dois discos diferentes antes do bis, que só vale uma vez',()=>{
 let bis={favorite:'house1',gap:[],used:false};
 bis=goodListen(bis,'trance1',60);bis=goodListen(bis,'trance1',59);
 assert.equal(goodReady(bis),false);
 bis=goodListen(bis,'house1',80);assert.equal(bis.gap.length,0);
 bis=goodListen(bis,'trance1',60);bis=goodListen(bis,'dnb1',64);
 assert.equal(goodReady(bis),true);
 bis=goodListen(bis,'house1',78);assert.equal(bis.used,true);
 assert.equal(goodReady(bis),false);
 assert.equal(goodListen(bis,'dnb1',63),bis);
});
test('a favorita no bis não sofre a penalidade comum de repetição',()=>{
 const t={id:'house1',genre:'house',energy:4,power:4};
 const base=goodScore(t,false,'dnb1',[]);
 assert.equal(goodScore(t,false,'dnb1',['house1']),base-7);
 assert.equal(goodScore(t,true,'dnb1',['house1']),base+10);
});
test('o convite de cinco clubes vale para saves antigos sem vencer a trava de sábado',()=>{
 const raw=src.slice(src.indexOf('function venueHasInvite('),src.indexOf('function renderVenues('));
 const api=vm.runInNewContext(`const CLUBS_FOR_INVITE=5,WEEK=["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"],S={phase:"night",day:6,respect:40,invites:[]};let n=4;function distinctClubWins(){return n;}`+raw+'\n({S,venueHasInvite,venueLocked,wins:i=>n=i})');
 const venue={id:'mystery',type:'mystery',weekday:5,respectReq:70};
 assert.match(api.venueLocked(venue),/4\/5/);
 api.wins(5);assert.equal(api.venueHasInvite(venue),true);assert.equal(api.venueLocked(venue),'');
 api.S.day=5;assert.match(api.venueLocked(venue),/sábado/);
 const other={id:'club8',type:'club',weekday:4,respectReq:70};
 assert.match(api.venueLocked(other),/70 de respeito/);
});
