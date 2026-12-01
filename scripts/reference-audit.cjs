// Execute case data in an isolated Node VM to resolve shared and generated references.
const fs = require('node:fs');
const vm = require('node:vm');
const ctx = vm.createContext({window:{LOCUM_CASES:[]}});
const files = fs.readdirSync('.').filter(f=>/^cases-.*\.js$/.test(f));
const issues=[];
for(const f of files){try{vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f,timeout:2000});}catch(e){issues.push({file:f,error:e.message});}}
const links=new Map();
for(const c of ctx.window.LOCUM_CASES){for(const s of c.sources||[]){if(!Array.isArray(s)||typeof s[1]!=='string'||!/^https?:\/\//.test(s[1])){issues.push({case:c.id,error:'Unrecognized source format'});continue;}if(!links.has(s[1]))links.set(s[1],[]);links.get(s[1]).push({disease:c.title,reference:s[0]});}}
async function check(url,refs){try{const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(25000),headers:{'User-Agent':'MyClinicalGuide reference audit','Range':'bytes=0-2047'}});const type=r.headers.get('content-type');if(r.body)await r.body.cancel();const status=r.status;return {url,refs,status,finalUrl:r.url,type,classification:status===404||status===410?'missing':status===401||status===403||status===429?'restricted':status>=500?'server-error':r.ok?'reachable-not-content-verified':'review'};}catch(e){return {url,refs,classification:'network-error',error:e.message};}}
(async()=>{const list=[...links];const results=[];for(let i=0;i<list.length;i+=5){results.push(...await Promise.all(list.slice(i,i+5).map(([url,refs])=>check(url,refs))));}const report={checkedAt:new Date().toISOString(),modules:files.length,cases:ctx.window.LOCUM_CASES.length,uniqueUrls:links.size,issues,results};fs.writeFileSync('reference-audit.json',JSON.stringify(report,null,2));console.log(JSON.stringify({modules:report.modules,cases:report.cases,uniqueUrls:report.uniqueUrls,issues,counts:results.reduce((a,r)=>(a[r.classification]=(a[r.classification]||0)+1,a),{})},null,2));if(issues.length||!links.size||results.some(r=>r.classification!=='reachable-not-content-verified'))process.exitCode=1;})();
