const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const api=vm.runInNewContext(src.slice(src.indexOf('const SUBVERSION_ID='),src.indexOf('function subAsk('))+'\n({subversionTrackScore,subversionMix,subversionReact})');
test('Subversion acolhe bumbo firme e cobra variedade',()=>{
 const h={id:'house1',genre:'house',energy:4,power:4},t={id:'trance2',genre:'trance',energy:7,power:4},x={id:'hardcore2',genre:'hardcore',energy:7,power:4};
 assert.ok(api.subversionTrackScore(h,0,null,null,[])>api.subversionTrackScore(x,0,null,null,[]));
 assert.ok(api.subversionTrackScore(t,2,'house','house2',[])>api.subversionTrackScore(t,2,'trance','trance2',['trance2']));
 assert.ok(api.subversionTrackScore(t,2,'house','house2',[])>=68);
 assert.notEqual(api.subversionReact(72)[0],api.subversionReact(43)[0]);
});
test('Costura recompensa viradas seguidas, satura em três e não pune o automático',()=>{
 let streak=0;const points=[];
 for(let i=0;i<5;i++){const grade=api.subversionMix(streak,'Na batida');streak=grade.streak;points.push(grade.party);}
 assert.equal(streak,3);assert.deepEqual(points,[2,3,4,4,4]);
 for(const miss of ['Automática','Fora da batida','Corte cedo','Virada adiantada'])
  assert.deepEqual({...api.subversionMix(3,miss)},{streak:0,party:0,groove:0});
});
