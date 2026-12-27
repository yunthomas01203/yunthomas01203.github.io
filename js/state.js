/* 외국어학습 — 상태 저장·기록·설정·AI 연결 */
(function () {
  'use strict';
  const LL = window.LL;
  const FL = (window.FL = window.FL || {});
  const KEY = 'fl.state.v1';

  FL.LEVELS = [
    ['S0', '문자·소리', 'Pre-A1', '읽고, 구별해 듣고, 인사하기'],
    ['S1', '첫걸음', 'A1', '자기소개, 주문, 길 묻기'],
    ['S2', '생활 기초', 'A2', '일상 용무, 과거·계획 말하기'],
    ['S3', '자립', 'B1', '여행·직장에서 버티기, 의견 말하기'],
    ['S4', '유창 1', 'B2 전반', '설명·설득, 드라마 따라가기'],
    ['S5', '유창 2', 'B2 후반', '회의·토론, 시사 이해'],
    ['S6', '고급', 'C1', '학업·업무를 그 언어로'],
    ['S7', '정밀', 'C2', '뉘앙스·문체 조절'],
    ['S8', '원어민 교양', 'C2+', '문학·역사·대중문화·방언'],
    ['S9', '원어민 완성', 'C2+', '전문 분야, 즉흥 수행, 창작'],
  ];
  FL.SKILLS = { listen: '듣기', read: '읽기', speak: '말하기', write: '쓰기', vocab: '어휘', grammar: '문법' };

  const def = () => ({
    v: 1, lang: null, at: 0, L: {}, onboard: false,
    set: { minutes: 30, newCap: 10, retention: 0.9, rate: 1, voice: {}, mixVoice: false, rubyMode: 'all', pin: true, theme: 'auto', fs: 100,
           tr: true, autoplay: true, track: 'all', pass: 80, gamePace: 1 },
  });
  FL.load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) { s.set = Object.assign(def().set, s.set); return s; } } catch (e) {}
    return def();
  };
  FL.S = FL.load();
  LL.S = FL.S;
  /* 언어별 기록 — 같은 객체를 계속 돌려준다 */
  const blank = () => ({
    unit: {},    // 유닛id → { s: {단계번호: 1}, gate: 최고점, done: 날짜, skip: 1 }
    test: {},    // 단계 승급 'S1' → { at, sc: {listen, read, grammar, write}, pass, recheck: 날짜, re: {…} }
    place: null, // 배치 결과 { at, lv: {listen, read, vocab, grammar}, words }
    cards: {},   // 카드 '항목id#r|p' → FSRS 상태
    mine: [],    // 내 단어 { id, t, k, ex, src, at }
    log: {},     // 날짜 → { n, ok, sec, inp, out, nw, rv, by: {skill: [n, ok]} }
    notes: {},   // 과·유닛 메모
    errs: [],    // 오류 노트 { at, tag, wrong, right, src }
    writes: [],  // 쓰기 기록 { at, unit, prompt, text, fb }
    talks: [],   // 말하기 기록 { at, unit, turns, report }
    lib: {},     // 라이브러리 글 id → { at, sec, done }
    marks: {},   // 즐겨찾기
    cando: {},   // 할 수 있다 체크(수동)
    leech: {},   // 자주 틀린 카드
    goal: null,  // 학습 목표 { why, minutes }
    seq: 0,
  });
  FL.ls = (lang) => {
    lang = lang || FL.S.lang;
    const d = blank(), cur = FL.S.L[lang];
    if (!cur) return (FL.S.L[lang] = d);
    Object.keys(d).forEach((k) => { if (cur[k] === undefined) cur[k] = d[k]; });
    return cur;
  };
  /* 기존 문제 생성기(ll.js)가 쓰는 'u' 항목용 */
  LL.ls = (lang) => ({ custom: FL.ls(lang).mine.map((m) => ({ f: m.t, b: m.k })) });

  let saveT = null;
  FL.save = (now) => {
    FL.S.at = Date.now();
    const w = () => { try { localStorage.setItem(KEY, JSON.stringify(FL.S)); } catch (e) { console.warn(e); } if (FL.onSave) FL.onSave(); };
    clearTimeout(saveT);
    if (now) w(); else saveT = setTimeout(w, 300);
  };
  FL.replaceState = (s) => { s.set = Object.assign(def().set, s.set); FL.S = LL.S = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  FL.resetAll = () => { FL.S = LL.S = def(); FL.save(true); };

  /* ---------- 기록 ---------- */
  FL.today = () => LL.dkey();
  const day = (lang) => { const log = FL.ls(lang).log, k = LL.dkey(); return (log[k] = log[k] || { n: 0, ok: 0, sec: 0, inp: 0, out: 0, nw: 0, rv: 0, by: {} }); };
  FL.dayLog = day;
  FL.answer = (skill, ok) => { const e = day(); e.n++; if (ok) e.ok++; const b = (e.by[skill] = e.by[skill] || [0, 0]); b[0]++; if (ok) b[1]++; };
  FL.addTime = (sec, kind) => { const e = day(); sec = Math.round(sec); e.sec += sec; if (kind === 'in') e.inp += sec; if (kind === 'out') e.out += sec; };
  FL.streak = (lang) => {
    const log = FL.ls(lang).log, d = new Date(); let n = 0;
    const act = (e) => e && (e.n || e.sec > 60 || e.rv);
    if (!act(log[LL.dkey(d)])) d.setDate(d.getDate() - 1);
    while (act(log[LL.dkey(d)])) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  FL.daysAway = (lang) => {
    const keys = Object.keys(FL.ls(lang).log).filter((k) => k !== LL.dkey()).sort();
    if (!keys.length) return 0;
    return Math.round((new Date(LL.dkey()) - new Date(keys[keys.length - 1])) / 864e5) - 1;
  };
  FL.totals = (lang) => {
    const t = { sec: 0, inp: 0, out: 0, n: 0, ok: 0, by: {} };
    Object.values(FL.ls(lang).log).forEach((e) => { t.sec += e.sec || 0; t.inp += e.inp || 0; t.out += e.out || 0; t.n += e.n || 0; t.ok += e.ok || 0; Object.keys(e.by || {}).forEach((k) => { const b = (t.by[k] = t.by[k] || [0, 0]); b[0] += e.by[k][0]; b[1] += e.by[k][1]; }); });
    return t;
  };
  FL.addErr = (tag, wrong, right, src) => { const st = FL.ls(); st.errs.push({ at: Date.now(), tag, wrong: String(wrong).slice(0, 200), right: String(right).slice(0, 200), src }); if (st.errs.length > 400) st.errs.splice(0, st.errs.length - 400); };

  /* ---------- AI (키는 이 기기에만, 학습 기록과 분리) ---------- */
  const AK = 'fl.ai';
  const ai = () => { try { return JSON.parse(localStorage.getItem(AK)) || {}; } catch (e) { return {}; } };
  FL.aiKey = () => ai().key || '';
  FL.aiModel = () => ai().model || 'claude-sonnet-5-5';
  FL.setAi = (key, model) => { const o = ai(); if (key != null) o.key = key; if (model) o.model = model; try { localStorage.setItem(AK, JSON.stringify(o)); } catch (e) {} };
  FL.askAI = (system, messages, max) => {
    const key = FL.aiKey(); if (!key) return Promise.reject(new Error('설정에서 API 키를 먼저 넣어 주세요.'));
    return fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: FL.aiModel(), max_tokens: max || 1200, system, messages }),
    }).then((r) => r.json().then((j) => { if (!r.ok) throw new Error((j.error && j.error.message) || 'HTTP ' + r.status); return (j.content || []).map((c) => c.text || '').join(''); }));
  };
})();
