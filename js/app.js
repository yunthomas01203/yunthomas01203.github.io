/* 외국어학습 — 앱 뼈대: 화면 틀, 라우터, 공통 동작, 문제 풀이기 */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL, UI = FL.UI, U = window.U;
  const { $, esc, T } = UI;
  const V = (FL.views = {}), A = (FL.acts = {});
  const KO = { en: '영어', ja: '일본어', zh: '중국어', es: '스페인어', ru: '러시아어', de: '독일어' };
  FL.KO = KO;
  const TABS = [['today', '오늘', 'today'], ['course', '코스', 'course'], ['vocab', '어휘', 'vocab'], ['speak', '말하기', 'speak'], ['more', '더보기', 'more']];
  const WIDE = [['lib', '라이브러리', 'lib'], ['write', '쓰기', 'write'], ['gram', '문법', 'gram'], ['me', '나', 'me']];
  const TABOF = { today: 'today', course: 'course', level: 'course', unit: 'course', step: 'course', gate: 'course', ltest: 'course', lesson: 'course',
    vocab: 'vocab', vrev: 'vocab', vnew: 'vocab', decks: 'vocab', deck: 'vocab', phr: 'vocab', dict: 'vocab', weak: 'vocab', game: 'vocab', vstats: 'vocab', vaudio: 'vocab', mine: 'vocab',
    speak: 'speak', talk: 'speak', shadow: 'speak', minute: 'speak', recs: 'speak',
    more: 'more', lib: 'lib', read: 'lib', import: 'lib', write: 'write', wtask: 'write', errs: 'write', trans: 'write', gram: 'gram', glesson: 'gram', drill: 'gram', me: 'me', settings: 'me', place: 'me', run: '' };

  FL.go = (h) => { if (location.hash === '#/' + h) route(); else location.hash = '#/' + h; };
  FL.rerender = () => route(true);
  const applyLook = () => {
    const s = FL.S.set, dark = s.theme === 'dark' || (s.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.setProperty('--fs', s.fs + '%');
  };
  FL.applyLook = applyLook;

  function frame(inner, tab) {
    const lang = FL.S.lang;
    const nav = (list, cls) => list.map(([k, n, ic]) => `<a href="#/${k}" class="${cls}${tab === k ? ' on' : ''}" ${tab === k ? 'aria-current="page"' : ''}>${UI.I[ic]}<span>${n}</span></a>`).join('');
    return `<header class="top"><a href="#/today" class="brand">외국어학습</a><span class="grow"></span>
      ${lang ? `<button class="chip lang-chip" data-a="pickLang" data-l="${lang}">${KO[lang]}</button>` : ''}
      <a href="#/settings" class="ib" aria-label="설정">${UI.I.gear}</a></header>
      <div class="shell"><nav class="rail">${nav(TABS.slice(0, 4), 'rl')}${nav(WIDE, 'rl')}</nav><main id="main" class="main">${inner}</main></div>
      <nav class="tabs">${nav(TABS, 'tb')}</nav>`;
  }
  const loadingHtml = (lang) => `<div class="center"><div class="spinner"></div><p>${KO[lang]} 콘텐츠를 불러오는 중…</p><p class="small mute">처음 한 번만 오래 걸려요. 이후에는 기기에 저장돼요.</p></div>`;

  /* 언어 콘텐츠 불러오기: 언어별 묶음 파일 하나 */
  const loading = {};
  FL.loadLang = (lang) => {
    const c = LL.courses[lang];
    if (c && c.ready && U.list(lang).length) return Promise.resolve(c);
    if (loading[lang]) return loading[lang];
    return (loading[lang] = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = window.FL_PACKS[lang];
      s.onload = () => { LL.finalize(lang); FL.V.reset(lang); ok(LL.courses[lang]); };
      s.onerror = () => { delete loading[lang]; no(new Error('불러오기 실패')); };
      document.head.appendChild(s);
    }));
  };

  let last = '';
  function route(keepScroll) {
    const h = location.hash.replace(/^#\/?/, ''), parts = h.split('/').map(decodeURIComponent), name = parts[0] || '';
    UI.closePop(); UI.closeSheet();
    if (!keepScroll && h !== last) UI.stopAll();
    const lang = FL.S.lang;
    if (!lang || name === 'pick') { document.body.innerHTML = V.pick(); last = h; return; }
    const c = LL.courses[lang];
    if (!c.ready) {
      document.body.innerHTML = frame(loadingHtml(lang), TABOF[name] || 'today');
      FL.loadLang(lang).then(() => route()).catch(() => { $('#main').innerHTML = `<div class="center"><p>콘텐츠를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p><button class="btn" data-a="reload">다시 시도</button></div>`; });
      return;
    }
    const view = V[name || 'today'] || V.today;
    let html;
    try { html = view(...parts.slice(1)); } catch (e) { console.error(e); html = `<div class="center"><p>화면을 그리다 문제가 생겼어요.</p><p class="small mute">${esc(e.message)}</p><a class="btn" href="#/today">오늘로</a></div>`; }
    const y = window.scrollY;
    document.body.innerHTML = frame(html, TABOF[name] != null ? TABOF[name] : 'today');
    document.body.dataset.lang = lang;
    if (keepScroll) window.scrollTo(0, y); else if (h !== last) window.scrollTo(0, 0);
    last = h;
    if (FL.after) { const f = FL.after; FL.after = null; setTimeout(f, 0); }
  }
  FL.route = route;

  /* ---------- 언어 고르기·첫 설정 ---------- */
  V.pick = () => {
    const card = (l) => { const st = FL.S.L[l]; const n = st ? Object.values(st.unit || {}).filter((x) => x.done).length : 0;
      return `<button class="lang-card" data-a="lang" data-l="${l}"><span class="lc-name">${KO[l]}</span><span class="lc-native">${esc(LL.courses[l].native)}</span><span class="small mute">${st ? `유닛 ${n}/130 완료` : '처음 시작'}</span></button>`; };
    return `<div class="pickwrap"><h1 class="brand big">외국어학습</h1>
      <p class="lead">전혀 모르는 상태에서 원어민 수준의 과업 수행까지, 10단계 130유닛으로 배워요.</p>
      <div class="lang-grid">${LL.order.map(card).join('')}</div>
      <p class="small mute notice">성인 학습자가 억양과 직관까지 원어민과 똑같아지는 것은 드물어요. 이 앱은 원어민 수준의 과업 수행을 목표로 하며, 도달을 보장하지는 않아요. S7 이후는 앱 밖의 실제 사용(일·학업·공동체)을 과제로 요구해요.</p></div>`;
  };
  A.lang = (e) => { FL.S.lang = e.dataset.l; FL.ls(); FL.save(true); UI.resetKanji(); FL.go(FL.ls().goal ? 'today' : 'today/start'); };
  A.pickLang = () => FL.go('pick');
  A.reload = () => location.reload();

  /* ---------- 공통 동작 ---------- */
  A.say = (e) => { LL.say(e.dataset.t, e.dataset.l || null, e.dataset.slow ? 0.65 : 1); };
  A.playall = (e) => { const list = JSON.parse(e.dataset.list); UI.playList(list, null, e); };
  A.tr = (e) => { FL.S.set.tr = !FL.S.set.tr; FL.save(); const w = e.closest('.trwrap') || document.body; w.classList.toggle('hide-ko', !FL.S.set.tr); e.classList.toggle('on', FL.S.set.tr); };
  A.popx = () => UI.closePop();
  A.popq = (e) => { FL.V.queue(FL.S.lang, [{ id: e.dataset.id }]); UI.toast('어휘 탭 새 카드에 넣었어요.'); e.replaceWith(document.createTextNode('어휘 탭에 있음')); };
  A.popmine = (e) => { const k = ($('#popk') || {}).value || ''; if (!k.trim()) { UI.toast('뜻을 적어 주세요.'); return; } FL.V.addMine(FL.S.lang, { t: e.dataset.t, k: k.trim(), ex: e.dataset.s || '', src: location.hash }); UI.closePop(); UI.toast('내 단어로 저장했어요(문장 포함).'); };
  A.back = () => history.back();
  A.closeSheet = () => UI.closeSheet();
  A.nav = (e) => FL.go(e.dataset.h);

  document.addEventListener('click', (ev) => {
    const gl = ev.target.closest('.gl');
    if (gl) { const t = gl.dataset.g, d = LL.termOf(FL.S.lang, t); UI.closePop(); const p = document.createElement('div'); p.className = 'pop'; p.innerHTML = `<div class="row"><b class="grow">${esc(t)}</b><button class="ib" data-a="popx">✕</button></div><p>${esc(d)}</p>`; document.body.appendChild(p); return; }
    const e = ev.target.closest('[data-a]');
    if (e && !e.disabled) { const f = A[e.dataset.a]; if (f) { ev.preventDefault(); f(e, ev); } return; }
    if (!ev.target.closest('.pop')) {
      const tl = ev.target.closest('.lk .tl') || (ev.target.closest('.lk .line, .lk .sent') ? UI.caretTl(ev) : null);
      if (tl && UI.lookup(ev, tl)) return;
      UI.closePop();
    }
  });
  document.addEventListener('change', (ev) => { const e = ev.target.closest('[data-c]'); if (e && A[e.dataset.c]) A[e.dataset.c](e, ev); });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && ev.target.matches('input[data-enter]')) { ev.preventDefault(); const f = A[ev.target.dataset.enter]; if (f) f(ev.target); return; }
    if (ev.target.matches('input, textarea')) return;
    if (FL.onKey) FL.onKey(ev);
  });
  window.addEventListener('hashchange', () => route());
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyLook);

  /* 공부 시간 기록: 화면이 보이고 최근 2분 안에 조작이 있을 때만 */
  let lastAct = Date.now(), lastTick = Date.now();
  ['click', 'keydown', 'touchstart'].forEach((t) => document.addEventListener(t, () => (lastAct = Date.now()), { passive: true }));
  setInterval(() => {
    const now = Date.now();
    if (FL.S.lang && document.visibilityState === 'visible' && now - lastAct < 12e4 && LL.courses[FL.S.lang].ready) {
      const kind = /^#\/(read|lib|step\/[^/]+\/(listen|read|meet))/.test(location.hash) ? 'in' : /^#\/(talk|wtask|minute|shadow|step\/[^/]+\/(speak|write))/.test(location.hash) ? 'out' : '';
      FL.addTime((now - lastTick) / 1000, kind); FL.save();
    }
    lastTick = now;
  }, 15000);

  /* ---------- 문제 풀이기 ----------
     문항: { kind: choice|type|order|dict|speak, q, k, audio, choices, answer, target, tokens, why, skill, ref, item } */
  const Q = (FL.Q = { s: null });
  Q.start = (items, opts) => { Q.s = Object.assign({ items: items.filter(Boolean), i: 0, ok: 0, res: [], ans: null, picked: [], t0: Date.now() }, opts); FL.go('run'); };
  Q.cur = () => Q.s && Q.s.items[Q.s.i];
  /* LL.build 결과를 풀이기 문항으로 */
  Q.fromLL = (x) => {
    if (!x) return null;
    const sk = { mean: 'vocab', word: 'vocab', hear: 'listen', dict: 'listen', trans: 'read', order: 'grammar', quiz: 'grammar', compose: 'write', speak: 'speak', cloze: 'grammar' }[x.kind];
    if (x.choices) return { kind: 'choice', q: x.hideQ ? '' : x.q, r: x.r, audio: x.audio, hide: !!x.hideQ, choices: x.choices, answer: x.answer, why: x.why, skill: sk, tlq: x.qtl, tlc: x.tl, lbl: { mean: '뜻 고르기', word: '단어 고르기', hear: '듣고 뜻 고르기', trans: '문장 뜻 고르기', quiz: '문법·어법' }[x.kind], after: x.audioAfter };
    if (x.kind === 'cloze') return { kind: 'type', q: x.k, pre: x.cz.pre, post: x.cz.post, target: x.target, hint: x.hint, skill: sk, lbl: '빈칸 채우기', after: x.full };
    if (x.kind === 'order') return { kind: 'order', q: x.q, tokens: x.tokens, target: x.target, skill: sk, lbl: '문장 배열' };
    if (x.kind === 'dict') return { kind: 'type', audio: x.audio, target: x.target, k: x.k, skill: sk, lbl: '받아쓰기', dict: 1 };
    if (x.kind === 'compose') return { kind: 'type', q: x.q, target: x.target, skill: sk, lbl: '작문', compose: 1 };
    if (x.kind === 'speak') return { kind: 'speak', target: x.target, k: x.k, skill: sk, lbl: '따라 말하기' };
    return null;
  };
  /* 유닛 문제 줄(U.q)을 문항으로 */
  Q.fromQ = (q, skill, lbl, audio) => q && q.a ? { kind: 'choice', q: q.q, choices: LL.shuffle([q.a].concat(q.w)), answer: q.a, why: q.why, skill: skill || 'grammar', lbl: lbl || '문제', audio, tlc: /[a-zа-яё\u3040-\u30ff\u4e00-\u9fff]/i.test(q.a) && !/[가-힣]/.test(q.a) } : null;

  V.run = () => {
    const s = Q.s; if (!s) return `<div class="center"><a class="btn" href="#/today">오늘로</a></div>`;
    const lang = FL.S.lang;
    if (s.i >= s.items.length) return runEnd();
    const x = s.items[s.i], done = s.ans != null;
    const head = `<div class="runhead"><button class="ib" data-a="qquit" aria-label="그만">${UI.I.back}</button><div class="grow">${UI.bar(s.i, s.items.length)}</div><span class="small mute">${s.i + 1}/${s.items.length}</span></div>`;
    let body = `<div class="qlabel">${esc(x.lbl || '')}</div>`;
    if (x.audio && (x.hide || x.dict)) body += `<div class="qaudio"><button class="btn big-spk" data-a="say" data-t="${esc(x.audio)}">${UI.I.spk} 듣기</button><button class="btn ghost sm" data-a="say" data-t="${esc(x.audio)}" data-slow="1">천천히</button></div>`;
    if (x.q && !x.hide) body += `<div class="qtext ${x.tlq ? 'lk' : ''}">${x.tlq ? T(x.q) : esc(x.q)}${x.audio && !x.hide && !x.dict ? UI.spk(x.audio) : ''}</div>${x.tlq && x.r && done ? UI.rd(x.r) : ''}`;
    if (x.kind === 'choice') {
      body += `<div class="choices">${x.choices.map((c, i) => { let cl = ''; if (done) cl = c === x.answer ? 'ok' : s.ans === i ? 'no' : 'dim'; return `<button class="choice ${cl}" data-a="qpick" data-i="${i}" ${done ? 'disabled' : ''}>${x.tlc ? T(c) : esc(c)}</button>`; }).join('')}</div>`;
    } else if (x.kind === 'type') {
      if (x.pre != null) body += `<div class="cloze lk">${T(x.pre)}<span class="gap">${done ? T(x.target) : '____'}</span>${T(x.post)}</div><div class="small mute">힌트: ${esc(x.hint || '')}</div>`;
      if (x.k && done) body += `<div class="ko">${esc(x.k)}</div>`;
      body += done ? '' : `<div class="row"><input type="text" id="qin" autocomplete="off" autocapitalize="off" spellcheck="false" data-enter="qtype" placeholder="${x.dict ? '들은 문장을 쓰세요' : x.compose ? '외국어로 쓰세요' : '답'}" lang="${LL.courses[lang].tts}"><button class="btn" data-a="qtype">확인</button></div>
        ${UI.hasSR() && x.compose ? `<button class="btn ghost sm" data-a="qmic">${UI.I.mic} 말로 답하기</button>` : ''}<button class="link small" data-a="qskip">모르겠어요</button>`;
    } else if (x.kind === 'order') {
      const left = x.tokens.map((t, i) => [t, i]).filter(([, i]) => !s.picked.includes(i));
      body += `<div class="obox lk">${s.picked.map((i) => `<button class="tok on" data-a="qunpick" data-i="${i}" ${done ? 'disabled' : ''}>${T(x.tokens[i])}</button>`).join(' ') || '<span class="mute small">아래 낱말을 순서대로 누르세요</span>'}</div>
        <div class="opool">${LL.shuffle(left).map(([t, i]) => `<button class="tok" data-a="qtok" data-i="${i}" ${done ? 'disabled' : ''}>${T(t)}</button>`).join(' ')}</div>
        ${done ? '' : `<button class="btn" data-a="qordck" ${s.picked.length ? '' : 'disabled'}>확인</button>`}`;
    } else if (x.kind === 'speak') {
      body += `<div class="qtext lk">${T(x.target)}${UI.spk(x.target)}</div><div class="ko">${esc(x.k || '')}</div>
        ${done ? '' : `<div class="row"><button class="btn" data-a="qmic">${UI.I.mic} 말하기</button><button class="btn ghost" data-a="qself" data-v="1">말했어요(자가 판정)</button></div>`}`;
    }
    if (done) body += feedback(x, s);
    return `<div class="run">${head}<div class="qcard">${body}</div></div>`;
  };
  const feedback = (x, s) => {
    const lang = FL.S.lang, ok = s.lastOk;
    let h = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? (s.lastNote || '맞았어요') : '아쉬워요'}</b>`;
    if (x.kind === 'type' || x.kind === 'order' || x.kind === 'speak') { if (!ok || s.lastNote) h += `<div class="lk">${T(x.target)} ${UI.spk(x.target)}</div>`; if (!ok && s.lastIn) h += UI.diffHtml(s.lastIn, x.target, lang); }
    if (x.why) h += `<div class="why">${x.tlc && !/[가-힣]/.test(x.why) ? T(x.why) : esc(x.why)}</div>`;
    if (!ok && (x.kind === 'type' || x.kind === 'order') && s.lastIn) h += `<button class="link small" data-a="qmine">내 답도 맞아요</button>`;
    return h + `</div><button class="btn wide" data-a="qnext" id="qnext">다음</button>`;
  };
  const judge = (ok, input, note) => {
    const s = Q.s, x = Q.cur();
    s.ans = s.ans == null ? -1 : s.ans; s.lastOk = ok; s.lastIn = input; s.lastNote = note || '';
    if (ok) s.ok++;
    s.res.push({ ok, skill: x.skill, x, input });
    FL.answer(FL.SKILLS[x.skill] || x.skill || '기타', ok);
    if (!ok && input) FL.addErr(x.lbl || x.kind, input, x.target || x.answer, location.hash);
    if (x.after && ok) LL.say(x.after);
    if (s.onAnswer) s.onAnswer(x, ok);
    FL.save(); route(true);
    setTimeout(() => { const b = $('#qnext'); if (b) b.focus(); }, 30);
  };
  A.qpick = (e) => { const s = Q.s, x = Q.cur(), i = +e.dataset.i; s.ans = i; judge(x.choices[i] === x.answer); };
  A.qtype = () => { const x = Q.cur(), v = ($('#qin') || {}).value || ''; if (!v.trim()) return; const r = LL.check(v, x.target, FL.S.lang); judge(r > 0 || (x.compose && LL.sim(v, LL.plain(x.target, FL.S.lang)) > 0.92), v, r === 1 ? '맞았어요 — 부호 표기를 확인하세요' : ''); };
  A.qskip = () => judge(false, '');
  A.qtok = (e) => { Q.s.picked.push(+e.dataset.i); route(true); };
  A.qunpick = (e) => { const s = Q.s; s.picked = s.picked.filter((i) => i !== +e.dataset.i); route(true); };
  A.qordck = () => { const s = Q.s, x = Q.cur(), mine = s.picked.map((i) => x.tokens[i]).join(LL.courses[FL.S.lang].hasReading || FL.S.lang === 'ja' ? '' : ' ');
    const ok = LL.norm(mine) === LL.norm(x.tokens.join('')); judge(ok, mine, ''); };
  A.qmine = () => { const s = Q.s; s.ok++; s.res[s.res.length - 1].ok = true; s.lastOk = true; s.lastNote = '자가 판정: 맞음'; route(true); };
  A.qself = () => judge(true, '', '자가 판정');
  A.qmic = (e) => { const x = Q.cur(); e.disabled = true; e.textContent = '듣는 중…';
    UI.hear(FL.S.lang).then((alts) => { const best = alts.map((a) => [LL.sim(a, LL.plain(x.target, FL.S.lang)), a]).sort((a, b) => b[0] - a[0])[0]; judge(best[0] >= 0.8, best[1], best[0] >= 0.8 ? `인식: ${best[1]}` : ''); })
      .catch((er) => { UI.toast(er.message); e.disabled = false; e.innerHTML = UI.I.mic + ' 다시'; }); };
  A.qnext = () => { const s = Q.s; s.i++; s.ans = null; s.picked = []; s.lastIn = ''; route(); const x = Q.cur(); if (x && x.audio && (x.hide || x.dict)) setTimeout(() => LL.say(x.audio), 250); };
  A.qquit = () => { const s = Q.s; Q.s = null; FL.go(s && s.back ? s.back : 'today'); };
  const runEnd = () => {
    const s = Q.s, pct = UI.pct(s.ok, s.items.length), pass = s.pass != null ? pct >= s.pass : true;
    if (!s.ended) { s.ended = 1; if (s.onDone) s.onDone(pct, s.res); FL.save(); }
    const bySk = {}; s.res.forEach((r) => { const b = (bySk[r.skill] = bySk[r.skill] || [0, 0]); b[0]++; if (r.ok) b[1]++; });
    return `<div class="run"><div class="qcard center"><h2>${esc(s.title || '결과')}</h2><div class="score ${pass ? 'ok' : 'no'}">${pct}<small>%</small></div>
      <p>${s.items.length}문제 중 ${s.ok}개 맞았어요.${s.pass != null ? (pass ? ` 기준(${s.pass}%) 통과!` : ` 기준은 ${s.pass}%예요.`) : ''}</p>
      ${Object.keys(bySk).length > 1 ? `<div class="sk">${Object.keys(bySk).map((k) => `<div class="row"><span class="w5">${esc(FL.SKILLS[k] || k)}</span><span class="grow">${UI.bar(bySk[k][1], bySk[k][0])}</span><span class="small">${bySk[k][1]}/${bySk[k][0]}</span></div>`).join('')}</div>` : ''}
      ${s.endNote ? `<p class="small mute">${s.endNote}</p>` : ''}
      <div class="row center"><button class="btn" data-a="qquit">${esc(s.doneLabel || '돌아가기')}</button>${!pass && s.retry ? '<button class="btn ghost" data-a="qretry">다시 풀기</button>' : ''}</div></div></div>`;
  };
  A.qretry = () => { const s = Q.s; if (s && s.retry) s.retry(); };
  FL.onKey = (ev) => {
    if (location.hash !== '#/run' || !Q.s) return;
    const x = Q.cur(); if (!x) return;
    if (Q.s.ans == null && x.kind === 'choice' && /^[1-4]$/.test(ev.key)) { const b = document.querySelector(`.choice[data-i="${+ev.key - 1}"]`); if (b) b.click(); }
    else if (Q.s.ans != null && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); A.qnext(); }
  };

  /* ---------- 시작 ---------- */
  FL.boot = () => {
    applyLook();
    if (LL.hasTTS()) speechSynthesis.getVoices();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
    route();
  };
})();
