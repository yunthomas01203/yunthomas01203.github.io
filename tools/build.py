#!/usr/bin/env python3
"""외국어학습 빌드: 언어별 콘텐츠·유닛 파일을 한 묶음(pack/<lang>.js)으로 합치고, 유닛 정의(js/defs.js)·서비스워커 버전을 갱신한다.
사용: python3 tools/build.py"""
import os, re, json, glob, hashlib, subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); LANGS=['en','ja','zh','es','ru','de']
def num(f):
    m=re.match(r'^[a-z]+(\d+)\.js$',os.path.basename(f)); return int(m.group(1)) if m else 10**9
info={}
for L in LANGS:
    files=sorted([f for f in glob.glob(f'{R}/content/{L}*.js') if re.match(rf'^{L}\d+\.js$',os.path.basename(f))],key=num)
    units=sorted(glob.glob(f'{R}/units/{L}_*.js'), key=lambda f:(0 if f.endswith('_map.js') else 1, f))
    parts=[]
    bad=[]
    for f in files+units:
        if f in units and subprocess.run(['node','-e',"global.U={map(){},fill(){}};new Function(require('fs').readFileSync(process.argv[1],'utf8'))()",f],capture_output=True).returncode!=0:
            bad.append(os.path.basename(f)); continue
        parts.append(f'/* {os.path.relpath(f,R)} */\n'+open(f,encoding='utf8').read().rstrip()+'\n')
    body=''.join(parts)
    h=hashlib.md5(body.encode()).hexdigest()[:8]
    open(f'{R}/pack/{L}.js','w',encoding='utf8').write(body)
    info[L]={'skip':bad,'files':len(files),'units':len(units)-len(bad),'kb':len(body.encode())//1024,'h':h}
# 유닛 정의
U=json.load(open(os.path.join(R,'tools','units.json'),encoding='utf8'))
defs={L:{'intro':U[L]['intro'],'units':[[u['id'],u['title'],u['form'],u['task']] for u in U[L]['units']]} for L in LANGS}
open(f'{R}/js/defs.js','w',encoding='utf8').write('/* 유닛 정의(커리큘럼 설계서에서 추출, build.py가 생성) */\nwindow.U.defs('+json.dumps(defs,ensure_ascii=False)+');\n')
# 매니페스트: 묶음 파일 + 해시(캐시 무효화)
open(f'{R}/js/manifest.js','w').write('window.FL_PACKS='+json.dumps({L:f'pack/{L}.js?v={info[L]["h"]}' for L in LANGS})+';\n')
# 서비스워커 버전
sw=f'{R}/sw.js'
if os.path.exists(sw):
    s=open(sw).read(); s=re.sub(r"fl-v(\d+)",lambda m:'fl-v'+str(int(m.group(1))+1),s,count=1); open(sw,'w').write(s)
print(json.dumps(info,ensure_ascii=False))
