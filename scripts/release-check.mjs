// Local evidence check only. Never contacts a service or changes deployment state.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

export function assess(e, phase, profile) {
  if (!['before','after'].includes(phase) || !['app','kosaji'].includes(profile))
    throw Error('usage: node release-check.mjs before|after app|kosaji < evidence.json');
  const missing = [];
  const valid = s => typeof s === 'string' && s.trim() && !/^(?:unknown|pending|未確認|未実施|不通|失敗|-)$/i.test(s.trim());
  const requireText = (v,k) => { if (!valid(v)) missing.push(k); };
  for (const k of ['release','previous','incidentReview','delivery','recovery']) requireText(e[k],k);
  if(e.ready!==true) missing.push('ready');
  const routes = new Set(['usual', ...(profile==='kosaji'?['lan']:[]), ...(e.extraRoutes??[])]);
  for (const stage of phase==='before'?['before']:['before','after']) {
    const row = e[stage]??{};
    if (row.version !== (stage==='before'?e.previous:e.release)) missing.push(stage+'.version');
    for (const route of routes) {
      const r = row.routes?.[route]??{};
      for (const k of ['reload','data','action']) if (r[k]!==true) missing.push(stage+'.'+route+'.'+k);
      requireText(r.proof,stage+'.'+route+'.proof');
    }
  }
  if (phase==='after') {
    for (const k of ['backup','deployed','preserved']) requireText(e.after?.[k],'after.'+k);
    if(e.verified!==true) missing.push('verified');
    if (profile==='kosaji') for (const k of ['running','selfOnline','healthResolved','serve','upstream','date','stockFirst','cancel'])
      if (e.after?.[k]!==true) missing.push('after.'+k);
  }
  const status = missing.length ? (phase==='before'?'変更保留':'適用済み・検収未了') :
    (phase==='before'?'変更前確認済み':'担当検収済み');
  return {status,missing,device:phase==='after'&&e.after?.device===true&&valid(e.after?.deviceProof)?'確認済み':'未確認'};
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const result=assess(JSON.parse(readFileSync(0,'utf8')),process.argv[2],process.argv[3]);
  console.log(JSON.stringify(result));
  if(result.missing.length) process.exitCode=2;
}
