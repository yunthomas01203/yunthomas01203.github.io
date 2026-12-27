/* 외국어학습 — 유닛 모델
   U.defs(정의) · U.map(lang, [유닛 지도]) · U.fill(lang, 유닛id, {새 콘텐츠}) 를 합쳐 유닛 130개를 만든다.
   유닛 = 10레슨: 만나기·어휘·규칙·소리·듣기·읽기·훈련·말하기·쓰기·관문 */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL;
  const U = (window.U = window.U || {});
  U._defs = U._defs || {}; U.maps = U.maps || {}; U.fills = U.fills || {};
  U.defs = (d) => { U._defs = d; };
  U.map = (lang, arr) => { U.maps[lang] = arr; delete cache[lang]; };
  U.fill = (lang, id, o) => { const f = (U.fills[lang] = U.fills[lang] || {}); f[id] = Object.assign(f[id] || {}, o); delete cache[lang]; };

  U.STEPS = [
    ['meet', '만나기', '상황 대화를 듣고 뜻을 짐작해요'],
    ['words', '어휘', '새 단어·구문을 익히고 어휘 탭에 등록해요'],
    ['rule', '규칙', '예문에서 규칙을 찾고 설명으로 확인해요'],
    ['sound', '소리', '발음·억양을 듣고 따라 해요'],
    ['listen', '듣기', '새 상황을 듣고 이해해요'],
    ['read', '읽기', '글을 읽고 이해해요'],
    ['drill', '훈련', '변형·빈칸·어순·번역 연습'],
    ['speak', '말하기', '역할극으로 직접 말해요'],
    ['write', '쓰기', '과제를 쓰고 고쳐 써요'],
    ['gate', '관문', '처음 보는 상황에서 종합 수행'],
  ];
  const lines = (a) => (Array.isArray(a) ? a : String(a || '').split('\n')).map((x) => String(x).trim()).filter(Boolean);
  /* 대화·문장 줄: 'A: 원문|뜻' (중국어 'A: 원문|병음|뜻') */
  U.line = (lang, x) => {
    let who = '', s = x; const m = /^([A-Za-z가-힣0-9一-龯ぁ-んァ-ヶА-Яа-яÄÖÜäöüß]{1,10})\s*[:：]\s+/.exec(s);
    if (m) { who = m[1]; s = s.slice(m[0].length); }
    const p = s.split('|');
    return lang === 'zh' ? { who, t: p[0] || '', r: p[1] || '', k: p[2] || '' } : { who, t: p[0] || '', r: '', k: p[1] || '' };
  };
  /* 기존 과 예문의 '이름: 문장'을 화자와 문장으로 나눈다 */
  const SPK = /^([^\s:：|]{1,14})\s*[:：]\s+/;
  U.split = (e) => { const m = SPK.exec(e.t || ''); if (!m) return { who: '', t: e.t, r: e.r || '', k: e.k || '', n: e.n }; return { who: m[1], t: e.t.slice(m[0].length), r: e.r || '', k: String(e.k || '').replace(SPK, ''), n: e.n }; };
  U.q = (x) => { const [m, why] = String(x).split('>>'); const p = m.split('|').map((s) => s.trim()); return { q: p[0], a: p[1], w: p.slice(2).filter(Boolean), why: (why || '').trim() }; };
  const item = (lang, x) => { const p = x.split('|'); return lang === 'zh' ? { t: p[0], r: p[1] || '', k: p[2] || '', ex: p[3] || '', exk: p[4] || '' } : { t: p[0], r: '', k: p[1] || '', ex: p[2] || '', exk: p[3] || '' }; };

  const cache = {};
  U.list = (lang) => {
    if (cache[lang]) return cache[lang];
    const D = U._defs[lang]; if (!D) return [];
    const M = {}; (U.maps[lang] || []).forEach((m) => (M[m.id] = m));
    const Fi = U.fills[lang] || {}, cnt = {};
    const out = D.units.map((d) => {
      const [id, title, form, task] = d, lv = +id.slice(1, id.indexOf('-'));
      cnt[lv] = (cnt[lv] || 0) + 1;
      const m = M[id] || {}, f = Fi[id] || {};
      const u = { id, lv, n: cnt[lv], title, form, task, can: m.can || [], refs: (m.refs || []).slice(), need: m.need || [], speak: m.speak || null, write: m.write || null,
        gateScene: (f.gate && f.gate.scene) || m.gate || '', meetRef: typeof m.meet === 'string' ? m.meet : '', readRef: typeof m.read === 'string' ? m.read : '' };
      if (f.refs) f.refs.forEach((r) => { if (!u.refs.includes(r)) u.refs.push(r); });
      if (f.can && !u.can.length) u.can = f.can;
      if (f.speak) u.speak = Object.assign({}, u.speak || {}, f.speak);
      if (f.write) u.write = Object.assign({}, u.write || {}, f.write);
      if (f.meet) u.meet = { scene: f.meet.scene || '', lines: lines(f.meet.lines).map((x) => U.line(lang, x)) };
      if (f.vocab) u.vocab = lines(f.vocab).map((x, i) => Object.assign(item(lang, x), { id: 'U:' + id + ':' + i, uid: id }));
      if (f.rule) u.rule = f.rule;
      if (f.sound) u.sound = { note: f.sound.note || '', lines: lines(f.sound.lines).map((x) => U.line(lang, x)) };
      if (f.listen) u.listen = { scene: f.listen.scene || '', lines: lines(f.listen.lines).map((x) => U.line(lang, x)), qs: lines(f.listen.qs).map(U.q) };
      if (f.read) u.read = { title: f.read.title || '', intro: f.read.intro || '', lines: lines(f.read.lines).map((x) => U.line(lang, x)), qs: lines(f.read.qs).map(U.q), note: f.read.note || '' };
      if (f.gate && f.gate.qs) u.gateQs = lines(f.gate.qs).map(U.q);
      if (f.note) u.note = f.note;
      u.project = lv >= 7;
      return u;
    });
    out.byId = {}; out.forEach((u) => (out.byId[u.id] = u));
    return (cache[lang] = out);
  };
  U.get = (lang, id) => U.list(lang).byId[id];
  U.byLevel = (lang, lv) => U.list(lang).filter((u) => u.lv === lv);
  U.intro = (lang) => (U._defs[lang] || {}).intro || '';
  U.lesson = (lang, lid) => LL.courses[lang] && LL.courses[lang].byId[lid];
  U.lessons = (lang, u, types) => u.refs.map((r) => U.lesson(lang, r)).filter((l) => l && (!types || types.includes(l.t)));

  /* 유닛 어휘: 유닛 새 어휘 + 배정된 과의 표제어·설명 속 표현 */
  U.items = (lang, u) => {
    const out = [], seen = new Set();
    const push = (o) => { const k = LL.dkeyOf(o.t, lang); if (!o.k || seen.has(k)) return; seen.add(k); out.push(o); };
    (u.vocab || []).forEach(push);
    U.lessons(lang, u).forEach((l) => {
      l.items.forEach((it, n) => push(Object.assign({ id: l.id + ':i' + n, lid: l.id, lt: l.t }, it)));
      (l.bx || []).forEach((it, n) => push(Object.assign({ id: l.id + ':b' + n, lid: l.id, lt: l.t, bx: 1 }, it)));
    });
    return out;
  };
  /* 유닛 문장: 만나기·듣기·읽기 줄 + 배정된 과 예문 */
  U.sents = (lang, u) => {
    const out = [], seen = new Set(), push = (s) => { if (!s.t || !s.k || seen.has(s.t)) return; seen.add(s.t); out.push(s); };
    [u.meet, u.listen, u.read, u.sound].forEach((b) => b && b.lines.forEach((x) => push({ t: x.t, r: x.r, k: x.k, src: 'unit' })));
    U.lessons(lang, u).forEach((l) => l.ex.forEach((e, n) => push({ t: e.t, r: e.r, k: e.k, n: e.n, ref: l.id + ':e' + n })));
    return out;
  };
  /* 만나기 대화: 새 대화 → 회화 과 예문 → 유닛 문장 */
  U.dialog = (lang, u) => {
    if (u.meet && u.meet.lines.length) return u.meet;
    const l = u.meetRef && U.lesson(lang, u.meetRef);
    if (l && l.ex.length) return { scene: l.sub || l.title, lines: l.ex.slice(0, 10).map(U.split), from: l };
    const s = U.sents(lang, u).slice(0, 8);
    return s.length ? { scene: u.title, lines: s.map(U.split) } : null;
  };
  /* 읽기 글 */
  U.reading = (lang, u) => {
    if (u.read && u.read.lines.length) return u.read;
    const l = (u.readRef && U.lesson(lang, u.readRef)) || U.lessons(lang, u, ['read'])[0];
    if (l) return { title: l.title, intro: l.sub || '', lines: l.ex.map(U.split), qs: l.quiz, body: l.body, from: l };
    return null;
  };
  /* 진행 */
  U.st = (lang, id) => { const s = FL.ls(lang).unit; return (s[id] = s[id] || { s: {} }); };
  U.peek = (lang, id) => FL.ls(lang).unit[id] || { s: {} };
  U.stepDone = (lang, id, k) => { const s = U.st(lang, id); if (!s.s[k]) { s.s[k] = Date.now(); FL.save(); } };
  U.done = (lang, id) => !!U.peek(lang, id).done;
  U.progress = (lang, id) => { const p = U.peek(lang, id); return p.done ? 10 : Object.keys(p.s || {}).length; };
  U.next = (lang) => U.list(lang).find((u) => !U.done(lang, u.id));
  U.levelOf = (lang) => { const n = U.next(lang); return n ? n.lv : 9; };
  U.lvDone = (lang, lv) => U.byLevel(lang, lv).filter((u) => U.done(lang, u.id)).length;
})();
