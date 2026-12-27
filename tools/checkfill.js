// node fl_spec/checkfill.js <lang> [단계...]  — 유닛 새 콘텐츠(U.fill) 검사
const fs=require('fs');const lang=process.argv[2];const only=process.argv.slice(3).map(Number);
const R=require('path').join(__dirname,'..','units')+'/';let map=[];const fills={};
global.U={map:(l,a)=>{map=a},fill:(l,id,o)=>{if(l!==lang)throw new Error('lang '+l+' in fill '+id);fills[id]=Object.assign(fills[id]||{},o)}};
try{new Function(fs.readFileSync(R+lang+'_map.js','utf8'))()}catch(e){console.log('map 오류',e.message);process.exit(1)}
const files=fs.readdirSync(R).filter(f=>new RegExp('^'+lang+'_s\\d\\.js$').test(f)).sort();
for(const f of files){try{new Function(fs.readFileSync(R+f,'utf8'))()}catch(e){console.log('SYNTAX/RUN ERROR',f,e.message);process.exit(1)}}
const nparts=lang==='zh'?3:2, iparts=lang==='zh'?5:4;
const L=(s)=>(Array.isArray(s)?s:String(s||'').split('\n')).map(x=>String(x).trim()).filter(Boolean);
const strip=(x)=>x.replace(/^([A-Za-z가-힣0-9一-龯ぁ-んァ-ヶА-Яа-яÄÖÜäöüß]{1,10})\s*[:：]\s+/,'');
const errs=[],warn=[];const ids=new Set(map.map(u=>u.id));
const chkLines=(id,k,s,n)=>L(s).forEach((x,i)=>{const p=strip(x).split('|');if(p.length!==n||p.some(y=>!y.trim()))errs.push(`${id} ${k}[${i}] 칸 수 ${p.length}(기대 ${n}): ${x.slice(0,50)}`)});
const chkQs=(id,k,s)=>L(s).forEach((x,i)=>{const [m]=x.split('>>');const p=m.split('|').map(y=>y.trim()).filter(Boolean);if(p.length<4)errs.push(`${id} ${k}[${i}] 문제 칸 부족: ${x.slice(0,50)}`);else if(p.slice(2).includes(p[1]))errs.push(`${id} ${k}[${i}] 정답이 오답에 중복`)});
const jaNoRuby=(id,k,s)=>{if(lang!=='ja')return;L(s).forEach(x=>{const t=strip(x).split('|')[0];if(/[一-龯]/.test(t.replace(/[一-龯々〆ヶ]+\[[^\]]+\]/g,'')))warn.push(`${id} ${k} 후리가나 없음: ${t.slice(0,30)}`)})};
for(const id of Object.keys(fills)){const f=fills[id];if(!ids.has(id)){errs.push('없는 유닛 '+id);continue}
 if(/\$\{/.test(JSON.stringify(f)))errs.push(id+' ${ 금지');
 if(f.meet){if(!f.meet.scene)errs.push(id+' meet.scene 없음');chkLines(id,'meet',f.meet.lines,nparts);jaNoRuby(id,'meet',f.meet.lines)}
 if(f.vocab){chkLines(id,'vocab',f.vocab,iparts);jaNoRuby(id,'vocab',f.vocab)}
 if(f.sound){if(!f.sound.note)errs.push(id+' sound.note 없음');chkLines(id,'sound',f.sound.lines,nparts)}
 if(f.listen){chkLines(id,'listen',f.listen.lines,nparts);chkQs(id,'listen.qs',f.listen.qs);if(L(f.listen.qs).length<3)errs.push(id+' listen 문제 3개 미만');jaNoRuby(id,'listen',f.listen.lines)}
 if(f.read){if(!f.read.title)errs.push(id+' read.title 없음');chkLines(id,'read',f.read.lines,nparts);chkQs(id,'read.qs',f.read.qs);if(L(f.read.qs).length<3)errs.push(id+' read 문제 3개 미만');jaNoRuby(id,'read',f.read.lines)}
 if(f.gate)chkQs(id,'gate.qs',f.gate.qs);
 if(f.rule&&f.rule.length<800)warn.push(id+' rule 짧음 '+f.rule.length);
}
const lvOf=(id)=>+id.slice(1,id.indexOf('-'));const byLv={};
for(const u of map){const lv=lvOf(u.id);if(only.length&&!only.includes(lv))continue;const f=fills[u.id]||{};const b=(byLv[lv]=byLv[lv]||{units:0,filled:0,miss:[],nogate:0});b.units++;if(fills[u.id])b.filled++;
 const need=lv>=7?['meet','vocab','rule','listen','read']:u.need;need.forEach(n=>{if(!f[n])b.miss.push(u.id+':'+n)});if(!(f.gate&&L(f.gate.qs).length>=4))b.nogate++}
console.log(lang,'파일',files.join(' ')||'없음','| 오류',errs.length,'| 경고',warn.length);errs.slice(0,30).forEach(e=>console.log('  ✗ '+e));warn.slice(0,12).forEach(e=>console.log('  ! '+e));
for(const lv of Object.keys(byLv).sort()){const b=byLv[lv];console.log(`S${lv}: 유닛 ${b.units}, 채운 유닛 ${b.filled}, 빠진 need ${b.miss.length}${b.miss.length?' ('+b.miss.slice(0,8).join(' ')+(b.miss.length>8?' …':'')+')':''}, gate 없음 ${b.nogate}`)}
