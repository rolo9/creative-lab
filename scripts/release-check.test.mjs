import {assess} from './release-check.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
const pass={reload:true,data:true,action:true,proof:'fixture'};
function fixture(){
 const routes={usual:{...pass},lan:{...pass}};
 return {ready:true,verified:true,previous:'v2',release:'v3',incidentReview:'case',delivery:'hash',recovery:'plan',
 before:{version:'v2',routes:structuredClone(routes)},after:{version:'v3',routes,backup:'copy',deployed:'hash',preserved:'compare',
 running:true,selfOnline:true,healthResolved:true,serve:true,upstream:true,date:true,stockFirst:true,cancel:true}};
}
test('device evidence separate',()=>assert.deepEqual(assess(fixture(),'after','kosaji'),{status:'担当検収済み',missing:[],device:'未確認'}));
for(const phase of ['before','after']) test(phase+' LAN only',()=>{
 const f=fixture();delete f[phase].routes.usual;
 assert.ok(assess(f,phase,'kosaji').missing.includes(phase+'.usual.reload'));
});
for(const key of ['selfOnline','healthResolved','serve','upstream','stockFirst','date','cancel','backup','preserved','deployed'])
 test('missing '+key,()=>{const f=fixture();delete f.after[key];assert.equal(assess(f,'after','kosaji').status,'適用済み・検収未了')});
test('working phone cannot replace missing baseline',()=>{const f=fixture();delete f.before;f.after.device=true;f.after.deviceProof='user';assert.ok(assess(f,'after','kosaji').missing.length)});
test('other app, wrong version and extra route',()=>{const f=fixture();delete f.after.lan;delete f.after.serve;delete f.after.routes.lan;assert.equal(assess(f,'after','app').missing.length,0);f.extraRoutes=['share'];f.after.version='old';assert.ok(assess(f,'after','app').missing.includes('after.share.data'));assert.ok(assess(f,'after','app').missing.includes('after.version'))});
test('blank screen after HTTP success',()=>{const f=fixture();f.after.routes.usual.data=false;assert.ok(assess(f,'after','app').missing.length)});
test('handoff incomplete',()=>{const f=fixture();f.ready=false;assert.equal(assess(f,'before','app').status,'変更保留')});
test('checksum mismatch',()=>{const f=fixture();f.verified=false;assert.equal(assess(f,'after','app').status,'適用済み・検収未了')});
