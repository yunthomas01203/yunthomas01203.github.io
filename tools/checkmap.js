// node fl_spec/checkmap.js <lang>
const fs=require('fs');const lang=process.argv[2];
const units=JSON.parse(fs.readFileSync(require('path').join(__dirname,'units.json'),'utf8'))[lang].units;
const cat=fs.readFileSync(require('path').join(__dirname,'catalog_')+lang+'.tsv','utf8').trim().split('\n').slice(1).map(r=>r.split('\t'));
const ids=new Set(cat.map(r=>r[0]));
let got=null;global.U={map:(l,arr)=>{if(l!==lang)throw new Error('lang mismatch '+l);got=arr}};
const p=require('path').join(__dirname,'..','units')+'/'+lang+'_map.js';
try{new Function(fs.readFileSync(p,'utf8'))()}catch(e){console.log('SYNTAX/RUN ERROR:',e.message);process.exit(1)}
const errs=[];const NEED=['meet','vocab','rule','sound','listen','read'];
const uid=units.map(u=>u.id);
got.forEach((u,i)=>{const w=(m)=>errs.push((u.id||'#'+i)+': '+m);
 if(u.id!==uid[i])w('id/순서 불일치 (기대 '+uid[i]+')');
 if(!Array.isArray(u.can)||u.can.length<2)w('can 2개 이상');
 if(!Array.isArray(u.refs))w('refs 배열 아님');else u.refs.forEach(r=>{if(!ids.has(r))w('없는 과 '+r)});
 for(const k of ['meet','read'])if(u[k]&&!ids.has(u[k]))w(k+' 없는 과 '+u[k]);
 if(!Array.isArray(u.need))w('need 배열 아님');else u.need.forEach(n=>{if(!NEED.includes(n))w('need 값 '+n)});
 const s=u.speak||{};if(!s.role||!s.goal||!Array.isArray(s.must)||!s.open)w('speak 필드');else{const n=s.open.split('|').length;if(n!==(lang==='zh'?3:2))w('speak.open 칸 수 '+n)}
 const wr=u.write||{};if(!wr.prompt||!wr.min||!Array.isArray(wr.check))w('write 필드');
 if(!u.gate||typeof u.gate!=='string')w('gate');
 if(/`|\$\{/.test(JSON.stringify(u)))w('백틱/${ 금지');
});
const used=new Set();got.forEach(u=>{(u.refs||[]).forEach(r=>used.add(r));if(u.meet)used.add(u.meet);if(u.read)used.add(u.read)});
const orphan=cat.filter(r=>!used.has(r[0])).map(r=>r[0]+'(lv'+r[1]+' '+r[2]+')');
console.log(lang,'유닛',got.length,'/',units.length,'| 오류',errs.length);errs.slice(0,40).forEach(e=>console.log('  '+e));
const need={};got.forEach(u=>(u.need||[]).forEach(n=>need[n]=(need[n]||0)+1));
console.log('need',JSON.stringify(need),'| refs 0개',got.filter(u=>!(u.refs||[]).length).length);
console.log('고아 과',orphan.length,orphan.slice(0,60).join(' '));
