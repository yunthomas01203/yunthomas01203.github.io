/* 외국어학습 — 어휘 모델: 항목 색인(단어/구문 분류), 덱, 카드(이해 r · 산출 p) */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL, U = window.U;
  const V = (FL.V = {});
  V.SUBS = { word: '단어', char: '문자', col: '연어', pv: '구동사·동사+전치사', fix: '회화 정형 표현', pat: '문형', idiom: '관용구·속담', dm: '담화 표지' };
  const OLD2S = { 1: 0, 2: 1, 3: 3, 4: 4, 5: 6 };
  const DM = {
    en: /^(by the way|anyway|actually|well|you know|I mean|in fact|however|moreover|besides|on the other hand|after all|so to speak|in other words|as a matter of fact)$/i,
    es: /^(o sea|bueno|pues|es decir|por cierto|en fin|sin embargo|además|de hecho|por lo tanto|a ver|vale|oye|mira)$/i,
    de: /^(also|übrigens|eigentlich|jedenfalls|außerdem|allerdings|trotzdem|immerhin|sozusagen|nämlich|na ja|halt|eben|doch|mal)$/i,
    ru: /^(кстати|короче|впрочем|значит|ну|вообще|итак|однако|кроме того|во-первых|во-вторых|в общем|то есть|наоборот)$/i,
    ja: /^(ところで|それに|つまり|やっぱり|ちなみに|一応|実[じつ]は|まあ|ただ|それでも|なるほど|要[よう]するに)$/,
    zh: /^(其实|不过|另外|而且|然后|所以|总之|比如说|也就是说|话说回来|对了|反正)$/,
  };
  const PV = {
    en: /^(to )?[a-z]+ (up|down|out|off|on|in|over|away|back|through|around|along|about|into|after|for|with|by|across)( [a-z]+)?$/i,
    de: /./, es: /^[a-záéíóúñ]+(r|rse) (de|en|a|con|por|para)$/i, ru: /^[а-яё́]+(ть|ться|ти) (в|на|о|об|за|к|от|с|из|по)$/i,
  };
  const multi = (t, lang) => (lang === 'ja' || lang === 'zh' ? false : /\s/.test(LL.plain(t, lang).replace(/^(to|el|la|los|las|un|una|der|die|das|ein|eine|sich|a|an|the)\s+/i, '').trim()));
  const classify = (it, lang) => {
    const t = LL.plain(it.t, lang).trim(), lt = it.lt;
    if (lt === 'script' && t.replace(/[^\p{L}]/gu, '').length <= 2) return 'char';
    if (DM[lang] && DM[lang].test(t)) return 'dm';
    if (lt === 'idiom') return 'idiom';
    if (/[…~]|\bA\b.*\bB\b|〜|～/.test(t)) return 'pat';
    if (lang === 'de' && /분리/.test(it.k)) return 'pv';
    if (PV[lang] && lang !== 'de' && PV[lang].test(t)) return 'pv';
    if (lt === 'phrase' && (multi(t, lang) || /[!?。！？]$/.test(t) || ((lang === 'ja' || lang === 'zh') && t.length >= 4))) return 'fix';
    if (lt === 'grammar' && multi(t, lang)) return 'pat';
    if (multi(t, lang)) return 'col';
    if ((lang === 'ja' || lang === 'zh') && lt === 'phrase') return 'fix';
    return 'word';
  };

  const IDX = {};
  V.reset = (lang) => { delete IDX[lang]; };
  V.index = (lang) => {
    if (IDX[lang]) return IDX[lang];
    const c = LL.courses[lang], units = U.list(lang), home = {}, uord = {};
    units.forEach((u, i) => { uord[u.id] = i; u.refs.forEach((r) => { if (!(r in home)) home[r] = u.id; }); if (u.meetRef && !(u.meetRef in home)) home[u.meetRef] = u.id; if (u.readRef && !(u.readRef in home)) home[u.readRef] = u.id; });
    const all = [], byId = {}, seen = new Map();
    const add = (o) => {
      if (!o.t || !o.k) return;
      const key = LL.dkeyOf(o.t, lang);
      if (seen.has(key)) { const prev = seen.get(key); (prev.alt = prev.alt || []).push(o.id); byId[o.id] = prev; return; }
      o.kind = classify(o, lang); o.p = o.kind === 'word' || o.kind === 'char' ? 0 : 1;
      o.ord = o.unit != null && uord[o.unit] != null ? uord[o.unit] * 1000 + all.length : 500000 + all.length;
      seen.set(key, o); all.push(o); byId[o.id] = o;
    };
    units.forEach((u) => (u.vocab || []).forEach((it) => add(Object.assign({}, it, { lt: 'vocab', unit: u.id, ulv: u.lv, topic: u.title }))));
    c.lessons.forEach((l) => {
      const hu = home[l.id], ulv = hu ? +hu.slice(1, hu.indexOf('-')) : OLD2S[l.lv] || 0;
      const freq = /빈도/.test(l.u || '') ? l.o : null;
      l.items.forEach((it, n) => add(Object.assign({}, it, { id: l.id + ':i' + n, lid: l.id, lt: l.t, unit: hu, ulv, topic: l.title, freq })));
      (l.bx || []).forEach((it, n) => add(Object.assign({}, it, { id: l.id + ':b' + n, lid: l.id, lt: l.t, unit: hu, ulv, topic: l.title, bx: 1 })));
    });
    FL.ls(lang).mine.forEach((m) => add({ id: 'M:' + m.id, t: m.t, r: m.r || '', k: m.k, ex: m.ex || '', exk: m.exk || '', lt: 'mine', ulv: 0, topic: '내 단어', mine: 1 }));
    all.sort((a, b) => a.ord - b.ord);
    return (IDX[lang] = { all, byId });
  };
  V.item = (lang, id) => V.index(lang).byId[id];

  /* ---------- 카드 ---------- */
  const K = (id, m) => id + '#' + m;
  V.cards = (lang) => FL.ls(lang).cards;
  V.card = (lang, id, m) => V.cards(lang)[K(id, m)];
  V.known = (lang, id) => !!V.card(lang, id, 'r');
  /* 유닛 어휘 등록: 새 카드 대기(아직 소개 전) */
  V.queue = (lang, items) => {
    const cs = V.cards(lang), st = FL.ls(lang); let n = 0;
    items.forEach((it) => { const o = V.item(lang, it.id) || it, k = K(o.id, 'r'); if (!cs[k]) { cs[k] = { st: 0, q: ++st.seq, due: 0 }; n++; } });
    FL.save(); return n;
  };
  V.grade = (lang, id, m, g, ms) => {
    const cs = V.cards(lang), k = K(id, m), was = cs[k];
    const isNew = !was || !was.st;
    const n = FL.fsrs.next(was && was.st ? was : null, g);
    if (was && was.q) delete n.q;
    cs[k] = n;
    const e = FL.dayLog(lang); if (isNew) e.nw++; else e.rv++;
    FL.answer(m === 'p' ? '쓰기' : '어휘', g > 1);
    if (n.lapses >= 8) FL.ls(lang).leech[k] = 1;
    /* 이해 카드가 4일 이상 버티면 산출 카드를 연다 */
    if (m === 'r' && g >= 3 && n.s >= 4 && !cs[K(id, 'p')]) cs[K(id, 'p')] = { st: 0, q: ++FL.ls(lang).seq, due: 0, unlocked: Date.now() };
    FL.save();
    return n;
  };
  V.dueList = (lang, now) => {
    now = now || Date.now(); const cs = V.cards(lang), out = [];
    Object.keys(cs).forEach((k) => { const c = cs[k]; if (c.st && c.due <= now) { const [id, m] = k.split('#'); if (V.item(lang, id)) out.push({ id, m, c }); } });
    out.sort((a, b) => a.c.due - b.c.due);
    return out;
  };
  V.newToday = (lang) => FL.dayLog(lang).nw || 0;
  /* 오늘 새로 배울 수: 복습이 밀리면 자동으로 줄인다 */
  V.newLeft = (lang) => {
    const cap = FL.S.set.newCap || 10, due = V.dueList(lang).length;
    const adj = due > cap * 15 ? 0 : due > cap * 8 ? Math.ceil(cap / 3) : due > cap * 4 ? Math.ceil(cap / 2) : cap;
    return Math.max(0, adj - V.newToday(lang));
  };
  /* 새 항목 고르기: 대기(유닛 등록) 먼저, 그다음 선택한 순서 */
  V.pickNew = (lang, n, order, deck) => {
    const cs = V.cards(lang), idx = V.index(lang);
    const fresh = (it) => { const c = cs[K(it.id, 'r')]; return !c || !c.st; };
    let pool;
    if (deck) pool = V.deck(lang, deck).filter(fresh);
    else {
      const queued = Object.keys(cs).filter((k) => k.endsWith('#r') && cs[k].st === 0).sort((a, b) => cs[a].q - cs[b].q).map((k) => idx.byId[k.slice(0, -2)]).filter(Boolean);
      const rest = idx.all.filter(fresh);
      if (order === 'freq') rest.sort((a, b) => (a.freq == null) - (b.freq == null) || (a.freq || 0) - (b.freq || 0) || a.ord - b.ord);
      pool = queued.concat(rest);
    }
    const out = [], seen = new Set();
    for (const it of pool) { if (seen.has(it.id)) continue; seen.add(it.id); out.push(it); if (out.length >= n) break; }
    return out;
  };
  /* 산출 카드 중 아직 소개 전(대기) */
  V.prodQueued = (lang) => Object.keys(V.cards(lang)).filter((k) => k.endsWith('#p') && V.cards(lang)[k].st === 0).map((k) => k.slice(0, -2));

  /* ---------- 덱 ---------- */
  V.deck = (lang, key) => {
    const all = V.index(lang).all, [kind, arg] = key.split(':');
    if (kind === 'lv') return all.filter((it) => it.ulv === +arg);
    if (kind === 'unit') return all.filter((it) => it.unit === arg);
    if (kind === 'freq') return all.filter((it) => it.freq != null).sort((a, b) => a.freq - b.freq);
    if (kind === 'topic') return all.filter((it) => it.lid === arg || (it.alt || []).some((x) => x.startsWith(arg + ':')));
    if (kind === 'sub') return all.filter((it) => it.kind === arg);
    if (kind === 'words') return all.filter((it) => !it.p);
    if (kind === 'phrases') return all.filter((it) => it.p);
    if (kind === 'mine') return all.filter((it) => it.mine);
    if (kind === 'leech') { const L = FL.ls(lang).leech; return Object.keys(L).map((k) => V.item(lang, k.split('#')[0])).filter(Boolean); }
    if (kind === 'all') return all;
    return [];
  };
  V.topics = (lang) => {
    const c = LL.courses[lang], idx = V.index(lang), cnt = {};
    idx.all.forEach((it) => { if (it.lid) cnt[it.lid] = (cnt[it.lid] || 0) + 1; });
    return c.lessons.filter((l) => (l.t === 'vocab' || l.t === 'idiom') && !/빈도/.test(l.u || '') && cnt[l.id] >= 5).map((l) => ({ id: l.id, title: l.title, n: cnt[l.id], ulv: (idx.all.find((it) => it.lid === l.id) || {}).ulv || 0 }));
  };
  V.deckStat = (lang, items) => {
    const cs = V.cards(lang); let learned = 0, mature = 0, due = 0; const now = Date.now();
    items.forEach((it) => { const c = cs[K(it.id, 'r')]; if (c && c.st) { learned++; if (c.s >= 21) mature++; if (c.due <= now) due++; } });
    return { n: items.length, learned, mature, due };
  };
  /* 예상 어휘량: 기억 확률 합(이해 카드) */
  V.estimate = (lang) => {
    const cs = V.cards(lang), now = Date.now(); let r = 0, w = 0, p = 0;
    Object.keys(cs).forEach((k) => { const c = cs[k]; if (!c.st || !k.endsWith('#r')) return; const it = V.item(lang, k.slice(0, -2)); const R = FL.fsrs.R(c, now); r += R; if (it && it.p) p += R; else w += R; });
    return { all: Math.round(r), words: Math.round(w), phrases: Math.round(p) };
  };
  /* 예문 찾기: 코스 전체 예문에서 그 말이 든 문장 */
  V.examples = (lang, it, max) => {
    const key = LL.plain(it.t, lang).replace(/^(to|el|la|los|las|un|una|der|die|das|ein|eine|sich|a|an|the)\s+/i, '').split(/\s*[\/,(]/)[0].trim().toLowerCase();
    if (!key || key.length < 2) return [];
    const out = [], seen = new Set();
    if (it.ex && it.exk) { out.push({ t: it.ex, k: it.exk }); seen.add(it.ex); }
    for (const l of LL.courses[lang].lessons) {
      for (const e of l.ex) { if (e.k && !seen.has(e.t) && LL.plain(e.t, lang).toLowerCase().includes(key)) { seen.add(e.t); out.push({ t: e.t, r: e.r, k: e.k, lid: l.id }); if (out.length >= (max || 6)) return out; } }
    }
    return out;
  };
  /* 오답 보기 */
  V.distract = (lang, it, field, n) => {
    const all = V.index(lang).all, ans = LL.norm(it[field]), sense = (k) => new Set(String(k || '').replace(/\(.*?\)/g, ' ').split(/[,;/·~…\s]+/).filter((x) => x.length >= 2));
    const sk = sense(it.k), sc = [];
    const near = all.filter((o) => o !== it && o[field] && Math.abs((o.ulv || 0) - (it.ulv || 0)) <= 1 && o.p === it.p);
    const pool = near.length > 30 ? near : all.filter((o) => o !== it && o[field]);
    const seen = new Set([ans]);
    for (const o of LL.shuffle(pool).slice(0, 400)) {
      const v = o[field], k = LL.norm(v); if (seen.has(k)) continue;
      const os = sense(o.k); let clash = false; for (const x of sk) if (os.has(x)) clash = true; if (clash) continue;
      seen.add(k); sc.push([Math.random() * 3 - Math.abs(v.length - it[field].length) * 0.3 + (o.lt === it.lt ? 1 : 0), v]);
    }
    sc.sort((a, b) => b[0] - a[0]);
    return sc.slice(0, n || 3).map((x) => x[1]);
  };
  /* 내 단어 */
  V.addMine = (lang, o) => {
    const st = FL.ls(lang), id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    st.mine.push({ id, t: o.t, k: o.k, ex: o.ex || '', exk: o.exk || '', src: o.src || '', at: Date.now() });
    V.reset(lang); V.queue(lang, [{ id: 'M:' + id }]); FL.save();
    return 'M:' + id;
  };
  V.csv = (rows) => rows.map((r) => r.map((x) => { x = String(x == null ? '' : x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(',')).join('\n');
  V.parseCsv = (s) => {
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) { if (ch === '"' && s[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === ',' || ch === '\t') { row.push(cur); cur = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && s[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += ch;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows.filter((r) => r.some((x) => x.trim()));
  };
})();
