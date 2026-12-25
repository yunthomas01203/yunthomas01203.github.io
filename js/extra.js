/* Lingua Atlas — 추가 화면: 형태 드릴, 섀도잉, 테스트, 자유 작문·AI 회화
   app.js보다 먼저 읽히며, 화면 함수는 실행될 때 LL.ui의 도구를 쓴다. */
(function () {
  'use strict';
  const LL = window.LL;
  const V = (LL.views = LL.views || {}), A = (LL.acts = LL.acts || {});
  const U = () => LL.ui;

  /* ---------- AI 설정 (키는 이 기기에만, 학습 기록과 분리) ---------- */
  const AK = 'lingua.ai';
  const ai = () => { try { return JSON.parse(localStorage.getItem(AK)) || {}; } catch (e) { return {}; } };
  LL.aiKey = () => ai().key || '';
  LL.aiModel = () => ai().model || 'claude-sonnet-5-5';
  LL.setAi = (key, model) => { const o = ai(); if (key != null) o.key = key; if (model) o.model = model; try { localStorage.setItem(AK, JSON.stringify(o)); } catch (e) {} };
  LL.askAI = (system, messages, max) => {
    const key = LL.aiKey(); if (!key) return Promise.reject(new Error('설정에서 API 키를 먼저 넣어 주세요.'));
    return fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: LL.aiModel(), max_tokens: max || 1200, system, messages }),
    }).then((r) => r.json().then((j) => { if (!r.ok) throw new Error((j.error && j.error.message) || 'HTTP ' + r.status); return (j.content || []).map((c) => c.text || '').join(''); }));
  };
  const br = (s) => U().esc(s).replace(/\n/g, '<br>');

  /* ---------- 형태 드릴 ---------- */
  let D = null;
  V.drill = () => {
    const { frame, esc, C, S } = U(), lang = S().lang, sets = LL.drillSets(lang);
    if (!D || D.lang !== lang) D = { lang, pick: sets.slice(0, 1).map((x) => x.id), n: 20, speed: false };
    if (D.run) return drillQ();
    if (!sets.length) return frame('', `<div class="card"><p>${esc(C().name)} 형태 드릴은 변화표 데이터가 준비되면 열립니다.</p></div>`, '형태 드릴');
    frame('', `<p class="small mute">활용·곡용 형태를 빠르고 정확하게 떠올리는 반복 연습입니다. 직접 입력하며, 응답 시간을 잽니다.</p>
      <div class="card"><h2>연습할 형태</h2><div class="chips">${sets.map((x) => `<span class="chip ${D.pick.includes(x.id) ? 'on' : ''}" data-a="dpick" data-v="${x.id}">${esc(x.name)} <small>${x.n}</small></span>`).join('')}</div></div>
      <div class="card"><h2>방식</h2><div class="chips">${[[10, '10문제'], [20, '20문제'], [40, '40문제']].map(([n, t]) => `<span class="chip ${!D.speed && D.n === n ? 'on' : ''}" data-a="dn" data-v="${n}">${t}</span>`).join('')}
        <span class="chip ${D.speed ? 'on' : ''}" data-a="dspeed">60초 스피드</span></div>
        <div class="small mute">${lang === 'ja' ? '히라가나·한자 어느 쪽으로 써도 정답입니다.' : lang === 'zh' ? '병음은 성조 부호 대신 숫자(ni3hao3)로 써도 됩니다.' : lang === 'ru' ? '강세 부호는 쓰지 않아도 됩니다.' : '악센트 부호까지 정확히 쓰세요.'}</div></div>
      <button class="btn block" data-a="dstart" ${D.pick.length ? '' : 'disabled'}>시작</button>`, '형태 드릴');
  };
  A.dpick = (e) => { U().tog(D.pick, e.dataset.v); V.drill(); };
  A.dn = (e) => { D.n = +e.dataset.v; D.speed = false; V.drill(); };
  A.dspeed = () => { D.speed = !D.speed; V.drill(); };
  A.dstart = () => {
    const sets = LL.drillSets(D.lang).filter((x) => D.pick.includes(x.id)); if (!sets.length) return;
    Object.assign(D, { run: true, sets, i: 0, ok: 0, res: [], t0: Date.now(), end: D.speed ? Date.now() + 60000 : 0 });
    nextQ(); V.drill();
  };
  const nextQ = () => { for (let g = 0; g < 30; g++) { const s = D.sets[Math.floor(Math.random() * D.sets.length)], q = s.gen(); if (q) { D.q = q; D.qs = Date.now(); D.ans = null; return; } } D.q = null; };
  function drillQ() {
    const { frame, T, esc, spk, S } = U(), lang = S().lang, q = D.q;
    clearInterval(D.tick);
    if (!q || (!D.speed && D.i >= D.n) || (D.speed && Date.now() >= D.end && !D.ans)) return drillEnd();
    const left = D.speed ? Math.max(0, Math.ceil((D.end - Date.now()) / 1000)) : 0;
    const head = `<div class="row" style="margin-bottom:10px"><span class="small mute grow">${D.speed ? `<b id="dleft">${left}</b>초 남음 · ` : `${D.i + 1} / ${D.n} · `}정답 ${D.ok}</span><button class="ib small" data-a="dquit">끝내기</button></div>`;
    const prompt = q.choices
      ? `<div class="row" style="margin:12px 0">${spk(q.audio)}<button class="btn plain sm" data-a="say" data-t="${esc(q.audio)}" data-slow="1">느리게</button><span class="mute">들은 단어의 성조를 고르세요.</span></div>
         <div class="choices">${q.choices.map((c, i) => `<button class="choice ${D.ans ? (c === q.ans[0] ? 'ok' : D.ans.v === c ? 'no' : '') : ''}" data-a="dchoice" data-i="${i}" ${D.ans ? 'disabled' : ''}>${esc(c)}</button>`).join('')}</div>`
      : `<div class="prompt">${T(q.q)}</div>${q.k ? `<div class="mute">${esc(q.k)}</div>` : ''}<div style="margin:8px 0"><span class="badge">${esc(q.tag)}</span></div>
         ${D.ans ? '' : `<input type="text" id="inp" lang="${LL.courses[lang].tts}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">`}`;
    const fb = D.ans ? `<div class="fb ${D.ans.ok ? 'ok' : 'no'}"><b>${D.ans.ok ? '정답' : '오답'}</b> <span class="small mute">${(D.ans.ms / 1000).toFixed(1)}초</span>
        ${D.ans.ok ? '' : `<div class="small">내 답: ${esc(D.ans.v || '(없음)')}</div>`}<div>${q.show ? esc(q.show) + ' · ' : ''}${T(q.ans[0])} ${q.say ? spk(q.say) : ''}</div></div>
        <div class="row" style="margin-top:10px"><span class="grow"></span><button class="btn" data-a="dnext" id="nextb">다음</button></div>`
      : q.choices ? '' : `<div class="row" style="margin-top:8px"><button class="btn plain sm" data-a="dskip">모르겠음</button><span class="grow"></span><button class="btn" data-a="dcheck">확인</button></div>`;
    frame('', `${head}<div class="card pq">${prompt}${fb}</div>`, '형태 드릴');
    const inp = U().$('#inp'); if (inp) { inp.focus(); inp.onkeydown = (ev) => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); A.dcheck(); } }; }
    const nb = U().$('#nextb'); if (nb) { nb.focus(); nb.onkeydown = (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); A.dnext(); } }; }
    if (q.choices && !D.ans) setTimeout(() => LL.say(q.audio), 200);
    if (D.speed) D.tick = setInterval(() => { const el = U().$('#dleft'); if (!el || !location.hash.startsWith('#/drill')) return clearInterval(D.tick); const l = Math.max(0, Math.ceil((D.end - Date.now()) / 1000)); el.textContent = l; if (!l && !D.ans) { clearInterval(D.tick); drillEnd(); } }, 500);
  }
  const judge = (v) => {
    const q = D.q, lang = U().S().lang;
    const ok = q.choices ? v === q.ans[0] : q.py ? q.ans.some((a) => LL.pyNorm(v) === LL.pyNorm(a)) : q.ans.some((a) => LL.check(v, a, lang) === 2 || (lang === 'ru' && LL.check(v, a, lang) > 0));
    const ms = Date.now() - D.qs;
    D.ans = { ok, v, ms }; D.i++; if (ok) D.ok++;
    D.res.push({ q, ok, ms, v });
    LL.logAnswer(q.choices ? '듣기' : '문법', ok); LL.save(true);
    if (q.say && !q.choices) LL.say(q.say);
    if (ok && D.speed) { nextQ(); D.ans = null; }
    drillQ();
  };
  A.dcheck = () => { const v = (U().$('#inp') || {}).value || ''; if (!v.trim()) return; judge(v.trim()); };
  A.dskip = () => judge('');
  A.dchoice = (e) => judge(D.q.choices[+e.dataset.i]);
  A.dnext = () => { nextQ(); D.ans = null; drillQ(); };
  A.dquit = () => drillEnd();
  function drillEnd() {
    const { frame, T, esc } = U();
    clearInterval(D.tick);
    if (D.run) { LL.logTime((Date.now() - D.t0) / 1000); LL.save(); }
    D.run = false;
    const n = D.res.length, ok = D.res.filter((x) => x.ok).length, avg = n ? D.res.reduce((a, x) => a + x.ms, 0) / n / 1000 : 0;
    const slow = D.res.filter((x) => x.ok).sort((a, b) => b.ms - a.ms).slice(0, 5), bad = D.res.filter((x) => !x.ok);
    frame('', `<div class="card center"><div class="small mute">정답률</div><div class="big">${n ? Math.round((ok / n) * 100) : 0}%</div><div class="mute">${n}문제 · 평균 ${avg.toFixed(1)}초</div>
        <p class="small mute">목표: 정답률 95% 이상, 한 문제 3초 이내. 그 수준이 되면 실제 대화에서도 형태가 자동으로 나옵니다.</p></div>
      ${bad.length ? `<div class="card"><h2>틀린 형태</h2>${bad.map((x) => `<div class="kv"><span>${T(x.q.q || x.q.show || '')} <span class="small mute">${esc(x.q.tag)}</span></span><b>${T(x.q.ans[0])}</b></div>`).join('')}</div>` : ''}
      ${slow.length ? `<div class="card"><h2>오래 걸린 형태</h2>${slow.map((x) => `<div class="kv"><span>${T(x.q.q || x.q.show || '')} <span class="small mute">${esc(x.q.tag)}</span></span><span>${T(x.q.ans[0])} <span class="small mute">${(x.ms / 1000).toFixed(1)}초</span></span></div>`).join('')}</div>` : ''}
      <div class="grid2"><button class="btn" data-a="dstart">한 번 더</button><a class="btn plain" href="#/drill" data-a="dsetup">설정으로</a></div>`, '드릴 결과');
  }
  A.dsetup = () => { D.run = false; V.drill(); };

  /* ---------- 섀도잉 ---------- */
  let SH = null;
  V.shadow = (id) => {
    const { frame, T, esc, rd, C, S, SR } = U(), c = C(), l = c.byId[id];
    if (!l) return U().go('course');
    const list = l.ex.filter((e) => e.k).map((e) => ({ t: e.t, r: e.r, k: e.k })).concat(l.items.filter((it) => it.ex && it.exk).map((it) => ({ t: it.ex, r: '', k: it.exk })));
    if (!SH || SH.id !== id) SH = { id, i: 0, hide: false, ko: true, rep: 2, gap: 1.2, auto: true };
    SH.list = list; SH.i = Math.min(SH.i, list.length - 1);
    const s = list[SH.i];
    frame('course', `<div class="row" style="margin-bottom:8px"><a class="small" href="#/lesson/${id}">‹ ${esc(l.title)}</a><span class="grow"></span><span class="small mute">${SH.i + 1} / ${list.length}</span></div>
      <div class="card"><div class="prompt ${SH.hide ? 'blurred' : ''}" id="shs">${T(s.t)}${rd(s.r)}</div>${SH.ko ? `<div class="mute">${esc(s.k)}</div>` : ''}
        <div id="shst" class="small mute" style="margin-top:8px">재생을 누르면 문장을 들려준 뒤, 같은 길이만큼 따라 말할 시간을 줍니다.</div><div id="shsr"></div></div>
      <div class="grid2"><button class="btn" data-a="shplay">${SH.playing ? '■ 멈춤' : '▶ 재생'}</button>${SR ? '<button class="btn plain" data-a="shsr">말하고 비교</button>' : '<span></span>'}</div>
      <div class="row" style="margin:10px 0"><button class="btn plain sm" data-a="shmove" data-v="-1">‹ 이전</button><span class="grow"></span><button class="btn plain sm" data-a="shmove" data-v="1">다음 ›</button></div>
      <div class="card"><h2>설정</h2><div class="chips">
        <span class="chip ${SH.hide ? 'on' : ''}" data-a="shopt" data-v="hide">문장 가리기</span><span class="chip ${SH.ko ? 'on' : ''}" data-a="shopt" data-v="ko">뜻 보기</span>
        <span class="chip ${SH.auto ? 'on' : ''}" data-a="shopt" data-v="auto">자동 넘김</span></div>
        <div class="chips">${[1, 2, 3].map((n) => `<span class="chip ${SH.rep === n ? 'on' : ''}" data-a="shrep" data-v="${n}">${n}회 반복</span>`).join('')}
        ${[[1, '여유 짧게'], [1.2, '보통'], [1.6, '여유 길게']].map(([g, t]) => `<span class="chip ${SH.gap === g ? 'on' : ''}" data-a="shgap" data-v="${g}">${t}</span>`).join('')}</div>
        <div class="small mute">순서: ① 문장을 보며 따라 하기 → ② 문장을 가리고 소리만 듣고 바로 따라 하기 → ③ 속도를 1.15배로 올리기(설정의 음성 속도).</div></div>`);
  };
  const stat = (m) => { const e = U().$('#shst'); if (e) e.innerHTML = m; };
  const shRun = (token) => {
    const s = SH.list[SH.i]; let n = 0;
    const once = () => {
      if (SH.playing !== token) return;
      const t0 = Date.now(); stat('듣기…');
      LL.say(s.t, null, 1, () => {
        if (SH.playing !== token) return;
        const dur = Date.now() - t0, wait = Math.max(1200, dur * SH.gap + 500);
        stat('<b style="color:var(--acc)">지금 따라 말하세요</b>');
        setTimeout(() => {
          if (SH.playing !== token) return;
          if (++n < SH.rep) return once();
          if (SH.auto && SH.i < SH.list.length - 1) { SH.i++; V.shadow(SH.id); SH.playing = token; const b = document.querySelector('[data-a="shplay"]'); if (b) b.textContent = '■ 멈춤'; shRun(token); }
          else { SH.playing = 0; V.shadow(SH.id); }
        }, wait);
      });
    };
    once();
  };
  A.shplay = (e) => { if (SH.playing) { SH.playing = 0; speechSynthesis.cancel(); V.shadow(SH.id); return; } SH.playing = Date.now(); e.textContent = '■ 멈춤'; shRun(SH.playing); };
  A.shmove = (e) => { SH.playing = 0; if (LL.hasTTS()) speechSynthesis.cancel(); SH.i = Math.max(0, Math.min(SH.list.length - 1, SH.i + +e.dataset.v)); V.shadow(SH.id); };
  A.shopt = (e) => { SH[e.dataset.v] = !SH[e.dataset.v]; SH.playing = 0; V.shadow(SH.id); };
  A.shrep = (e) => { SH.rep = +e.dataset.v; V.shadow(SH.id); };
  A.shgap = (e) => { SH.gap = +e.dataset.v; V.shadow(SH.id); };
  A.shsr = (e) => {
    const { SR, C, diffHtml, $ } = U(); if (!SR) return;
    const s = SH.list[SH.i], r = new SR(); r.lang = C().tts; r.maxAlternatives = 3;
    e.textContent = '듣는 중…'; e.disabled = true;
    r.onresult = (ev) => {
      let best = 0, heard = '';
      for (const alt of ev.results[0]) { const v = Math.max(LL.sim(alt.transcript, LL.plain(s.t, C().id)), C().id === 'ja' ? LL.sim(alt.transcript, LL.kana(s.t)) : 0); if (v >= best) { best = v; heard = alt.transcript; } }
      $('#shsr').innerHTML = `<div class="fb ${best >= 0.8 ? 'ok' : 'warn'}"><div class="small">인식: ${U().esc(heard)} · 일치도 ${Math.round(best * 100)}%</div>${diffHtml(heard, s.t, C().id)}</div>`;
      LL.logAnswer('말하기', best >= 0.8); LL.save(true);
    };
    r.onerror = (ev) => { $('#shsr').innerHTML = `<div class="fb warn small">인식하지 못했습니다 (${U().esc(ev.error)}).</div>`; };
    r.onend = () => { e.textContent = '말하고 비교'; e.disabled = false; };
    try { r.start(); } catch (x) { e.disabled = false; }
  };

  /* ---------- 테스트·진단 ---------- */
  V.tests = () => {
    const { frame, esc, C } = U(), c = C(), st = LL.ls();
    frame('', `<div class="card"><h2>단계 종합 테스트</h2><p class="small mute">그 단계 전체에서 문법·어휘·듣기·해석·빈칸·받아쓰기·작문을 섞어 30문제를 냅니다. ${LL.S.set.pass || 80}% 이상이면 통과입니다.</p>
        ${c.levels.map((nm, i) => { const t = st.tests['lv:' + (i + 1)]; return `<div class="kv"><span>${esc(nm)}<div class="small mute">${t ? `최고 ${t.best}% · 최근 ${t.last}% · ${t.n}회` : '응시 전'}</div></span><button class="btn sm ${t && t.best >= (LL.S.set.pass || 80) ? 'plain' : ''}" data-a="ltest" data-lv="${i + 1}">시작</button></div>`; }).join('')}</div>
      <div class="card"><h2>단원 테스트</h2><p class="small mute">과정 화면의 단원 이름 옆 "단원 테스트"에서 20문제로 봅니다.</p></div>
      <div class="card"><h2>어휘량 측정</h2><p class="small mute">단계마다 단어 8개씩 뜻을 묻고, 모르면 "모름"을 고릅니다. 이 앱 수록 어휘 중 아는 양을 추정합니다.</p>
        <div class="kv"><span>${st.vsize ? `최근 추정: 약 ${st.vsize.est.toLocaleString()}개 / ${st.vsize.tot.toLocaleString()}개` : '측정 전'}</span><button class="btn sm" data-a="vtest">측정</button></div></div>
      <div class="card"><h2>레벨 진단</h2><p class="small mute">단계마다 문법 4·어휘 2·듣기 2문제를 내고, 70% 미만인 단계에서 멈춰 시작 단계를 정합니다.</p><button class="btn sm" data-a="placement">진단 시작</button></div>`, '테스트·진단');
  };

  /* ---------- 자유 작문 + AI 첨삭 / AI 회화 ---------- */
  const TOPICS = [
    ['자기소개 (이름·사는 곳·하는 일·취미)', '나의 하루 일과', '좋아하는 음식과 그 이유', '내 방(집) 묘사', '주말 계획', '가족 소개'],
    ['최근 여행이나 나들이 경험', '친구에게 약속을 바꾸자는 메시지', '내가 사는 도시의 장단점', '어릴 때의 추억', '건강을 위해 하는 일', '물건을 환불해 달라는 메일'],
    ['온라인 수업과 대면 수업 비교', '인생에서 중요한 결정을 내린 경험', 'SNS가 인간관계에 미치는 영향', '추천하고 싶은 책이나 영화', '환경을 위해 개인이 할 수 있는 일', '직장(학교) 생활의 어려움과 해결'],
    ['원격 근무는 계속되어야 하는가', '관광이 지역 사회에 주는 득과 실', 'AI 시대에 외국어를 배우는 의미', '세대 차이를 줄이는 방법', '도시 집중 문제와 대책', '실패에서 배운 것'],
    ['표현의 자유와 혐오 표현의 경계', '번역할 수 없는 단어와 문화', '기술 발전과 노동의 미래', '기억과 정체성의 관계', '좋은 글이란 무엇인가', '역사를 배우는 이유'],
  ];
  let WR = null;
  V.write2 = () => {
    const { frame, esc, C, S } = U(), c = C(), st = LL.ls(), lv = st.lv || 1;
    if (!WR || WR.lang !== c.id) WR = { lang: c.id, lv, topic: TOPICS[lv - 1][0], text: '', fb: '', busy: false };
    const words = c.id === 'ja' || c.id === 'zh' ? [...WR.text.replace(/\s/g, '')].length + '자' : WR.text.split(/\s+/).filter(Boolean).length + '단어';
    frame('', `<div class="grid2" style="margin-bottom:12px"><span class="btn">자유 작문</span><a class="btn plain" href="#/chat">AI 회화</a></div>
      <div class="card"><h2>주제</h2><div class="chips">${c.levels.map((n, i) => `<span class="chip ${WR.lv === i + 1 ? 'on' : ''}" data-a="wlv" data-v="${i + 1}">${i + 1}단계</span>`).join('')}</div>
        <div class="chips">${TOPICS[WR.lv - 1].map((t) => `<span class="chip ${WR.topic === t ? 'on' : ''}" data-a="wtopic" data-v="${esc(t)}">${esc(t)}</span>`).join('')}</div>
        <div class="small mute">권장 분량: ${['3~5문장', '한 단락(80~120단어)', '두 단락(150~200단어)', '서론·본론·결론(250단어 이상)', '논지가 분명한 글(350단어 이상)'][WR.lv - 1]}</div></div>
      <div class="card"><textarea id="wtext" lang="${c.tts}" style="min-height:200px" placeholder="${esc(c.name)}로 쓰세요.">${esc(WR.text)}</textarea><div class="small mute" id="wcount">${words}</div>
        <div class="row" style="margin-top:8px"><button class="btn plain sm" data-a="wsave">저장</button><span class="grow"></span><button class="btn" data-a="wai" ${WR.busy ? 'disabled' : ''}>${WR.busy ? '첨삭 중…' : 'AI 첨삭'}</button></div></div>
      ${WR.fb ? `<div class="card"><h2>첨삭</h2><div style="line-height:1.7">${br(WR.fb)}</div></div>` : ''}
      <div class="card"><h2>스스로 점검</h2>${['주제에 맞게 끝까지 썼다', '시제·일치·격(조사) 등 문법을 확인했다', '같은 단어를 반복하지 않고 바꿔 썼다', '연결어(그래서·하지만·게다가…)로 문장을 이었다', '소리 내어 읽어 보고 어색한 곳을 고쳤다'].map((x) => `<label class="kv small"><span>${x}</span><input type="checkbox"></label>`).join('')}
        <div class="small mute">${LL.aiKey() ? '' : 'AI 첨삭은 설정에서 본인 API 키를 넣으면 쓸 수 있습니다. 키가 없으면 위 점검표로 스스로 고쳐 보세요.'}</div></div>
      ${(st.essays || []).length ? `<div class="card"><h2>내가 쓴 글</h2>${st.essays.slice(-10).reverse().map((e) => `<details><summary class="small">${esc(e.d)} · ${esc(e.topic)}</summary><div class="small" style="white-space:pre-wrap">${esc(e.text)}</div>${e.fb ? `<div class="small mute" style="margin-top:6px">${br(e.fb)}</div>` : ''}</details>`).join('')}</div>` : ''}`, '자유 작문');
    const ta = U().$('#wtext'); ta.oninput = () => { WR.text = ta.value; const w = U().$('#wcount'); if (w) w.textContent = c.id === 'ja' || c.id === 'zh' ? [...ta.value.replace(/\s/g, '')].length + '자' : ta.value.split(/\s+/).filter(Boolean).length + '단어'; };
  };
  A.wlv = (e) => { WR.lv = +e.dataset.v; WR.topic = TOPICS[WR.lv - 1][0]; V.write2(); };
  A.wtopic = (e) => { WR.topic = e.dataset.v; V.write2(); };
  const saveEssay = () => { const st = LL.ls(); st.essays = st.essays || []; if (!WR.text.trim()) return; const last = st.essays[st.essays.length - 1]; const e = { d: LL.dkey(), topic: WR.topic, text: WR.text, fb: WR.fb ? WR.fb.slice(0, 4000) : '' }; if (last && last.text === WR.text) st.essays[st.essays.length - 1] = e; else st.essays.push(e); if (st.essays.length > 50) st.essays.shift(); LL.save(); };
  A.wsave = () => { saveEssay(); U().toast('저장했습니다.'); V.write2(); };
  A.wai = () => {
    const { C, toast } = U(), c = C();
    if (!WR.text.trim()) return toast('먼저 글을 쓰세요.');
    if (!LL.aiKey()) return toast('설정 > AI 첨삭·회화에서 API 키를 넣어 주세요.');
    WR.busy = true; V.write2();
    const sys = `당신은 한국인 학습자를 가르치는 ${c.name}(${c.native}) 원어민 교사입니다. 학습자의 목표는 원어민 수준입니다. 학습자 단계: ${c.levels[WR.lv - 1]}. 주제: ${WR.topic}.
다음 형식으로 한국어로 답하세요(외국어 예시는 원문 그대로):
1) 고친 글: 뜻을 살려 자연스럽고 정확하게 고친 전문.
2) 고친 곳: 중요한 순서로 최대 10개. 각 항목은 "원래 → 고친 표현: 이유(문법 규칙·어감·연어)".
3) 더 자연스러운 표현: 원어민이 쓸 만한 대안 표현 3개.
4) 평가: 과제 수행·정확성·어휘 다양성·구성 각각 한 줄과 대략적인 수준(CEFR 등).
5) 다음 연습: 이 학습자에게 가장 필요한 연습 한 가지.`;
    LL.askAI(sys, [{ role: 'user', content: WR.text }], 2000).then((t) => { WR.fb = t; saveEssay(); LL.logAnswer('쓰기', true); LL.save(); })
      .catch((err) => { WR.fb = '첨삭을 받지 못했습니다: ' + err.message; })
      .then(() => { WR.busy = false; if (location.hash.startsWith('#/write2')) V.write2(); });
  };

  const SCENES = [['free', '자유 대화'], ['cafe', '카페·식당에서 주문'], ['way', '길·교통 묻기'], ['shop', '쇼핑·환불'], ['doctor', '병원 진료'], ['hotel', '호텔 문제 해결'], ['job', '취업 면접'], ['meet', '회의·업무 협의'], ['debate', '사회 이슈 토론'], ['friend', '친구와 수다']];
  let CH = null;
  V.chat = () => {
    const { frame, esc, T, spk, C, SR } = U(), c = C();
    if (!CH || CH.lang !== c.id) CH = { lang: c.id, scene: 'free', msgs: [], busy: false };
    frame('', `<div class="grid2" style="margin-bottom:12px"><a class="btn plain" href="#/write2">자유 작문</a><span class="btn">AI 회화</span></div>
      ${LL.aiKey() ? '' : '<div class="card small">설정 > AI 첨삭·회화에서 본인 API 키를 넣으면 대화할 수 있습니다.</div>'}
      <div class="card"><h2>상황</h2><div class="chips">${SCENES.map(([k, n]) => `<span class="chip ${CH.scene === k ? 'on' : ''}" data-a="chscene" data-v="${k}">${n}</span>`).join('')}</div>
        <div class="small mute">상대가 ${esc(c.name)}로만 말하고, 내 말에 틀린 곳이 있으면 ✎ 줄에 한국어로 고쳐 줍니다. 상대의 말은 소리로도 들려줍니다.</div></div>
      <div class="chat">${CH.msgs.map((m) => m.role === 'user' ? `<div class="me">${esc(m.content)}</div>` : `<div class="ai">${fmtAI(m.content)}</div>`).join('')}${CH.busy ? '<div class="ai mute">…</div>' : ''}</div>
      <textarea id="chin" lang="${c.tts}" placeholder="${esc(c.name)}로 말을 거세요" style="min-height:70px"></textarea>
      <div class="row" style="margin-top:8px">${SR ? '<button class="btn plain sm" data-a="chmic">말로 입력</button>' : ''}<button class="btn plain sm" data-a="chreset">새 대화</button><span class="grow"></span><button class="btn" data-a="chsend" ${CH.busy || !LL.aiKey() ? 'disabled' : ''}>보내기</button></div>`, 'AI 회화');
    const ta = U().$('#chin'); ta.onkeydown = (ev) => { if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); A.chsend(); } };
    const list = document.querySelector('.chat'); if (list) list.scrollTop = list.scrollHeight;
    function fmtAI(t) { const [say, ...fix] = t.split('✎'); return `<div class="row">${spk(say.trim())}<div class="grow">${T(say.trim())}</div></div>${fix.length ? `<div class="note">✎ ${esc(fix.join('✎').trim())}</div>` : ''}`; }
  };
  A.chscene = (e) => { CH.scene = e.dataset.v; CH.msgs = []; V.chat(); };
  A.chreset = () => { CH.msgs = []; V.chat(); };
  A.chsend = () => {
    const { C, $ } = U(), c = C(), v = ($('#chin') || {}).value || ''; if (!v.trim() || CH.busy) return;
    CH.msgs.push({ role: 'user', content: v.trim() }); CH.busy = true; V.chat();
    const lvn = c.levels[(LL.ls().lv || 1) - 1], scene = SCENES.find((x) => x[0] === CH.scene)[1];
    const sys = `You are a friendly native speaker of ${c.native} doing a spoken role-play with a Korean learner (level: ${lvn}). Scene: ${scene}. Stay in character and speak ONLY ${c.native}, in natural spoken style, 1-3 short sentences, matching the learner's level but slightly above it. Ask a question to keep the conversation going.${c.id === 'ja' ? ' Write Japanese normally (no furigana brackets).' : ''}
If the learner's last message contains errors or unnatural phrasing, add one final line that starts with "✎" and, in Korean, give the corrected sentence and a very short reason. If there are no errors, do not add that line.`;
    LL.askAI(sys, CH.msgs.slice(-16), 500).then((t) => { CH.msgs.push({ role: 'assistant', content: t }); LL.logAnswer('말하기', true); LL.save(true); setTimeout(() => LL.say(t.split('✎')[0].trim()), 150); })
      .catch((err) => { CH.msgs.push({ role: 'assistant', content: '✎ 오류: ' + err.message }); })
      .then(() => { CH.busy = false; if (location.hash.startsWith('#/chat')) V.chat(); });
  };
  A.chmic = (e) => {
    const { SR, C, $ } = U(); if (!SR) return;
    const r = new SR(); r.lang = C().tts; e.textContent = '듣는 중…';
    r.onresult = (ev) => { const ta = $('#chin'); if (ta) ta.value = (ta.value ? ta.value + ' ' : '') + ev.results[0][0].transcript; };
    r.onend = () => { e.textContent = '말로 입력'; };
    try { r.start(); } catch (x) {}
  };
})();
