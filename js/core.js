/* Lingua Atlas — core: 콘텐츠 등록, 상태 저장, 간격 반복(SRS), 문제 생성 */
(function () {
  'use strict';
  const LL = (window.LL = { courses: {}, order: ['en', 'ja', 'zh', 'es', 'ru'] });
  const KEY = 'lingua.state.v1';

  /* ---------- 콘텐츠 등록 ---------- */
  const lines = (s) => (s || '').split('\n').map((x) => x.trim()).filter(Boolean);
  LL.course = (c) => { LL.courses[c.id] = Object.assign({ lessons: [], byId: {} }, c); };
  const parse = (R, l) => {
    l.items = lines(l.items).map((x) => {
      const p = x.split('|');
      return R ? { t: p[0], r: p[1] || '', k: p[2] || '', ex: p[3] || '', exk: p[4] || '' }
               : { t: p[0], r: '', k: p[1] || '', ex: p[2] || '', exk: p[3] || '' };
    });
    l.ex = lines(l.ex).map((x) => {
      const p = x.split('|');
      return R ? { t: p[0], r: p[1] || '', k: p[2] || '', n: p[3] || '' }
               : { t: p[0], r: '', k: p[1] || '', n: p[2] || '' };
    });
    l.quiz = lines(l.quiz).map((x) => {
      const [m, why] = x.split('>>');
      const p = m.split('|').map((s) => s.trim());
      return { q: p[0], a: p[1], w: p.slice(2), why: (why || '').trim() };
    });
    return l;
  };
  LL.add = (lang, arr) => {
    const c = LL.courses[lang];
    const R = !!c.hasReading;
    arr.forEach((l) => {
      parse(R, l);
      c.lessons.push(l);
      c.byId[l.id] = l;
    });
  };
  /* 기존 과 보완: body·sub·title은 교체, items·ex·quiz는 뒤에 덧붙임 */
  LL.revMissing = [];
  LL.revise = (lang, arr) => {
    const c = LL.courses[lang];
    const R = !!c.hasReading;
    arr.forEach((r) => {
      const l = c.byId[r.id];
      if (!l) { LL.revMissing.push(lang + ':' + r.id); return; }
      ['body', 'sub', 'title'].forEach((k) => { if (r[k] != null) l[k] = r[k]; });
      const add = parse(R, { items: r.items, ex: r.ex, quiz: r.quiz });
      const uniq = (old, nw, key) => { const seen = new Set(old.map(key)); return old.concat(nw.filter((x) => !seen.has(key(x)) && seen.add(key(x)))); };
      l.items = uniq(l.items, add.items, (x) => x.t);
      l.ex = uniq(l.ex, add.ex, (x) => x.t);
      l.quiz = uniq(l.quiz, add.quiz, (x) => x.q);
    });
  };
  /* 과 통째 교체(초보용 재작성·분할): 같은 id가 있으면 그 자리를 새 과로 바꾸고, 없으면 새로 넣는다 */
  LL.replace = (lang, arr) => {
    const c = LL.courses[lang], R = !!c.hasReading;
    arr.forEach((l) => {
      parse(R, l);
      const old = c.byId[l.id];
      if (old) c.lessons[c.lessons.indexOf(old)] = l; else c.lessons.push(l);
      c.byId[l.id] = l;
    });
  };
  /* 과 끝에 덧붙이기: LL.append('en', { p12: { more: '## 더 알아보기 …', items: '표현|뜻' } }) — 다시 쓴 과에 원래 설명의 표현을 되살릴 때 */
  LL.append = (lang, map) => {
    const c = LL.courses[lang], R = !!c.hasReading;
    Object.keys(map).forEach((id) => {
      const l = c.byId[id], m = map[id]; if (!l) { LL.moveMissing.push(lang + ':' + id); return; }
      if (m.more) l.body = (l.body || '').replace(/\s+$/, '') + '\n\n' + m.more.trim();
      if (m.items) { const t = { items: m.items, ex: '', quiz: '' }; parse(R, t); l.items = l.items.concat(t.items.filter((x) => !l.items.some((y) => y.t === x.t))); }
    });
  };
  /* 과 이동: LL.move('ru', { g31: [2, 140], v1: [1, 5, '단원 이름'] }) — [단계, 순서, (단원)] */
  LL.moveMissing = [];
  LL.move = (lang, map) => {
    const c = LL.courses[lang];
    Object.keys(map).forEach((id) => { const l = c.byId[id], m = map[id]; if (!l) { LL.moveMissing.push(lang + ':' + id); return; } l.lv = m[0]; l.o = m[1]; if (m[2]) l.u = m[2]; });
  };
  /* 용어 사전: 설명에 처음 나오는 문법 용어를 누르면 쉬운 정의가 뜬다. LL.terms('ru', `용어|정의`), 공통은 '*' */
  LL.TERMS = {};
  LL.terms = (lang, text) => {
    const m = (LL.TERMS[lang] = LL.TERMS[lang] || {});
    String(text).split('\n').map((x) => x.trim()).filter(Boolean).forEach((x) => { const i = x.indexOf('|'); if (i > 1) m[x.slice(0, i).trim()] = x.slice(i + 1).trim(); });
  };
  LL.termOf = (lang, t) => (LL.TERMS[lang] && LL.TERMS[lang][t]) || (LL.TERMS['*'] && LL.TERMS['*'][t]) || '';
  LL.termList = (lang) => Object.keys(Object.assign({}, LL.TERMS['*'] || {}, LL.TERMS[lang] || {})).filter((t) => t.length >= 2).sort((a, b) => b.length - a.length);
  /* 단원(u)과 순서(o) 지정: LL.meta('ja', { 과id: ['단원 이름', 순서] }) */
  LL.meta = (lang, map) => { const c = LL.courses[lang]; Object.keys(map).forEach((id) => { const l = c.byId[id]; if (l) { l.u = map[id][0]; l.o = map[id][1]; } }); };
  LL.finalize = (lang) => {
    (lang ? [LL.courses[lang]] : Object.values(LL.courses)).forEach((c) => {
      c.lessons.forEach((l, i) => { if (l.o == null) l.o = 5000 + i; if (!l.u) l.u = LL.TYPES[l.t]; });
      c.lessons.sort((a, b) => a.lv - b.lv || a.o - b.o);
      bodyItems(c);
      c.ready = true;
    });
  };
  /* 설명(body)에서 **표현**(한국어 뜻) 꼴로 소개된 말을 연습 항목(bx)으로 뽑는다. 과의 어휘와 겹치면 뺀다 */
  const SCR = { ru: /[а-яё]/i, ja: /[\u3040-\u30ff\u4e00-\u9fff]/, zh: /[\u4e00-\u9fff]/, es: /[a-záéíóúñ]/i, en: /[a-z]/i };
  const LABEL = /^(예|예외|주의|비교|참고|구어|문어|격식|비격식|속어|남성|여성|중성|단수|복수|스페인|중남미|멕시코|아르헨티나|영국|미국|대만|홍콩|관서|일부|강조|부정|긍정|명령|과거|현재|미래)$/;
  const bodyItems = (c) => {
    const lang = c.id, have = new Set();
    c.lessons.forEach((l) => l.items.forEach((i) => have.add(LL.dkeyOf(i.t, lang))));
    c.lessons.forEach((l) => {
      l.bx = [];
      for (const m of (l.body || '').matchAll(/\*\*([^*]+?)\*\*\s*[(（]([^()（）]{2,28})[)）]/g)) {
        const t = m[1].trim(), k = m[2].split(/\s+—\s+|;\s*/)[0].trim();
        if (!/[가-힣]/.test(k) || /[가-힣]/.test(t) || !SCR[lang].test(t) || /[a-zа-яё\u3040-\u30ff]/i.test(k)) continue;
        if (/[/…~=_]|\.\.\./.test(t) || /^[-–]/.test(t) || /[:=→…]|^[-~]/.test(k) || LABEL.test(k) || k.length < 2) continue;
        if (lang !== 'zh' && lang !== 'ja' && t.replace(/[^\p{L}]/gu, '').length < 2) continue;
        if (/^[A-Z]{2,}$/.test(t)) continue;
        const key = LL.dkeyOf(t, lang); if (have.has(key)) continue; have.add(key);
        l.bx.push({ t, r: '', k, ex: '', exk: '', bx: 1 });
      }
    });
  };
  /* 언어별 콘텐츠를 필요할 때 불러온다 (LL.FILES는 js/manifest.js) */
  const loading = {};
  LL.loadLang = (lang) => {
    const c = LL.courses[lang];
    if (!c) return Promise.reject(new Error('no course'));
    if (c.ready) return Promise.resolve(c);
    if (loading[lang]) return loading[lang];
    const files = (LL.FILES && LL.FILES[lang]) || [];
    return (loading[lang] = files.reduce((p, f) => p.then(() => new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = () => no(new Error(f)); document.head.appendChild(s);
    })), Promise.resolve()).then(() => { LL.finalize(lang); return c; }).catch((e) => { delete loading[lang]; throw e; }));
  };
  /* 형태 변화표 데이터 (러시아어 드릴용). 줄마다
     n|원형|뜻|단수 6격(주,생,여,대,조,전)|복수 6격
     v|불완료상|완료상|뜻|불완료 현재 6(я,ты,он,мы,вы,они)|완료 미래 6|불완료 과거 4(남,여,중,복)|완료 과거 4|불완료 명령 2(ты,вы)|완료 명령 2 */
  LL.M = {}; LL.morphBad = [];
  LL.morph = (lang, text) => {
    const M = (LL.M[lang] = LL.M[lang] || { n: [], v: [] });
    String(text).split('\n').map((x) => x.trim()).filter(Boolean).forEach((x) => {
      const p = x.split('|'), sp = (s) => (s || '').split(',').map((y) => y.trim()).filter(Boolean);
      if (p[0] === 'n' && p.length === 5 && sp(p[3]).length === 6 && sp(p[4]).length === 6) M.n.push({ w: p[1], k: p[2], sg: sp(p[3]), pl: sp(p[4]) });
      else if (p[0] === 'v' && p.length === 10 && sp(p[4]).length === 6 && sp(p[5]).length === 6 && sp(p[6]).length === 4 && sp(p[7]).length === 4 && sp(p[8]).length === 2 && sp(p[9]).length === 2)
        M.v.push({ ip: p[1], pf: p[2], k: p[3], pres: sp(p[4]), fut: sp(p[5]), pi: sp(p[6]), pp: sp(p[7]), ii: sp(p[8]), ip2: sp(p[9]) });
      else LL.morphBad.push(lang + ': ' + x.slice(0, 60));
    });
  };
  LL.TYPES = {
    script: '문자·발음', vocab: '어휘', grammar: '문법', phrase: '실생활 표현',
    confuse: '헷갈리는 표현', read: '읽기·듣기', idiom: '관용구·속담',
  };
  LL.KINDS = {
    mean: ['뜻 고르기', '어휘'], word: ['단어 고르기', '어휘'], hear: ['듣고 뜻 고르기', '듣기'],
    dict: ['받아쓰기', '듣기'], trans: ['문장 해석', '읽기'], order: ['문장 배열', '문법'],
    quiz: ['문법·어법 문제', '문법'], compose: ['작문', '쓰기'], speak: ['따라 말하기', '말하기'],
    cloze: ['빈칸 채우기', '문법'],
  };
  /* 복습 카드 종류: 기본(뜻 떠올리기) / p 한국어→외국어 쓰기 / c 예문 빈칸 / a 소리만 듣고 / q 문법 문제 */
  LL.CARDS = { rec: '뜻 떠올리기', prod: '한국어→외국어 쓰기·빈칸', quiz: '문법·어법 문제', sent: '예문 듣고 이해', audio: '단어 소리만 듣고 뜻' };

  /* ---------- 상태 ---------- */
  const def = () => ({
    v: 1, lang: null, at: 0, L: {},
    set: { sv: 2, goal: 30, rate: 1, ruby: true, rubyMode: 'all', pin: true, theme: 'auto', fs: 100, voice: {}, mixVoice: false,
           kinds: ['mean', 'word', 'hear', 'dict', 'trans', 'order', 'cloze', 'quiz', 'compose', 'speak'], count: 15, limit: 0,
           autoSrs: true, newCap: 20, cards: ['rec', 'prod', 'quiz', 'sent'], pass: 80 },
  });
  /* 예전 설정을 새 기본값으로 옮긴다 */
  const migrate = (s) => {
    const d = def().set; s.set = Object.assign(d, s.set);
    if ((s.set.sv || 1) < 2) {
      ['dict', 'speak', 'cloze'].forEach((k) => { if (!s.set.kinds.includes(k)) s.set.kinds.push(k); });
      s.set.rubyMode = s.set.ruby === false ? 'off' : 'all'; s.set.sv = 2;
    }
    return s;
  };
  LL.load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) return migrate(s);
    } catch (e) {}
    return def();
  };
  LL.S = LL.load();
  LL.ls = (lang) => {
    lang = lang || LL.S.lang;
    const d = { done: {}, tried: {}, tests: {}, cando: {}, srs: {}, wrong: {}, marks: {}, notes: {}, custom: [], log: {}, lv: 1, seq: 0 };
    const cur = LL.S.L[lang];
    if (!cur) return (LL.S.L[lang] = d);
    /* 같은 객체를 계속 돌려준다(최상위 값 대입이 사라지지 않도록) */
    Object.keys(d).forEach((k) => { if (cur[k] === undefined) cur[k] = d[k]; });
    return cur;
  };
  LL.save = (silent) => {
    LL.S.at = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(LL.S)); } catch (e) {}
    if (!silent && LL.onSave) LL.onSave();
  };
  LL.replaceState = (s) => { LL.S = s; migrate(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  LL.resetAll = () => { LL.S = def(); LL.save(); };

  /* ---------- 날짜·기록 ---------- */
  LL.dkey = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  LL.day = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  LL.logAnswer = (skill, ok) => {
    const log = LL.ls().log, k = LL.dkey();
    const e = (log[k] = log[k] || { n: 0, ok: 0, s: 0, by: {} });
    e.n++; if (ok) e.ok++;
    const b = (e.by[skill] = e.by[skill] || [0, 0]);
    b[0]++; if (ok) b[1]++;
  };
  LL.logTime = (sec) => { const log = LL.ls().log, k = LL.dkey(); const e = (log[k] = log[k] || { n: 0, ok: 0, s: 0, by: {} }); e.s += Math.round(sec); };
  LL.streak = () => {
    const log = LL.ls().log; let n = 0; const d = new Date();
    if (!(log[LL.dkey(d)] || {}).n) d.setDate(d.getDate() - 1);
    while ((log[LL.dkey(d)] || {}).n) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };

  /* ---------- 텍스트 ---------- */
  LL.plain = (t, lang) => { t = String(t).replace(/́/g, ''); if (lang === 'ja') t = t.replace(/\[[^\]]*\]/g, ''); return t; };
  LL.kana = (t) => String(t).replace(/[一-龯々〆ヶ]+\[([^\]]+)\]/g, '$1');
  LL.norm = (t) => String(t).normalize('NFC').toLowerCase().replace(/́/g, '').replace(/[\s\p{P}\p{S}]/gu, '');
  LL.fold = (t) => LL.norm(t).normalize('NFD').replace(/\p{M}/gu, '');
  LL.lev = (a, b) => {
    const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n);
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  };
  LL.sim = (a, b) => { a = LL.norm(a); b = LL.norm(b); const L = Math.max(a.length, b.length); return L ? 1 - LL.lev(a, b) / L : 1; };
  /* 답안 비교: 2=정답, 1=악센트만 다름(정답 처리+안내), 0=오답 */
  LL.check = (input, target, lang) => {
    const a = LL.norm(input);
    if (a === LL.norm(LL.plain(target, lang))) return 2;
    if (lang === 'ja' && a === LL.norm(LL.kana(target))) return 2;
    if ((lang === 'es' || lang === 'ru') && LL.fold(input).replace(/ё/g, 'е') === LL.fold(LL.plain(target, lang)).replace(/ё/g, 'е')) return 1;
    return 0;
  };
  LL.tokens = (t, lang) => {
    t = LL.plain(t, lang);
    if (lang === 'zh' || lang === 'ja') {
      if (window.Intl && Intl.Segmenter) {
        const all = [...new Intl.Segmenter(lang, { granularity: 'word' }).segment(t)];
        if (lang !== 'ja') return all.filter((s) => s.isWordLike).map((s) => s.segment);
        /* 일본어: 히라가나만으로 된 조각(조사·어미)은 앞 조각에 붙여 문절 단위로 만든다 */
        const out = []; let brk = true;
        all.forEach((s) => {
          if (!s.isWordLike) { brk = true; return; }
          if (!brk && /^[\u3040-\u309f]+$/.test(s.segment)) out[out.length - 1] += s.segment; else out.push(s.segment);
          brk = false;
        });
        return out;
      }
      return [...t.replace(/[\s\p{P}]/gu, '')];
    }
    return t.split(/\s+/).filter(Boolean);
  };
  LL.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- 음성 ---------- */
  LL.hasTTS = () => 'speechSynthesis' in window;
  LL.voices = (lang) => {
    if (!LL.hasTTS()) return [];
    const p = LL.courses[lang].tts.slice(0, 2).toLowerCase();
    return speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(p));
  };
  LL.say = (text, lang, rate, onend) => {
    if (!LL.hasTTS()) { onend && onend(); return; }
    lang = lang || LL.S.lang;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(LL.plain(text, lang).replace(/\s*[(（][^)）]*[)）]/g, ''));
    u.lang = LL.courses[lang].tts;
    const vs = LL.voices(lang), want = LL.S.set.voice[lang];
    const v = vs.find((x) => x.name === want) || (LL.S.set.mixVoice && vs.length > 1 ? vs[Math.floor(Math.random() * vs.length)] : null) || vs.find((x) => x.lang.replace('_', '-') === u.lang) || vs[0];
    if (v) u.voice = v;
    u.rate = (rate || 1) * (LL.S.set.rate || 1);
    if (onend) u.onend = u.onerror = onend;
    speechSynthesis.speak(u);
  };

  /* ---------- 탭 사전: 모든 과의 표제어 색인 ---------- */
  const DIC = {};
  LL.dkeyOf = (x, lang) => LL.plain(x, lang).toLowerCase().replace(/^(el|la|los|las|un|una|to|a|an|the)\s+/, '').replace(/[.!?¡¿,]/g, '').trim();
  LL.dict = (lang) => {
    if (DIC[lang]) return DIC[lang];
    const m = new Map(), put = (k, v) => { if (!k) return; const a = m.get(k) || []; if (!a.some((x) => x.t === v.t)) a.push(v); m.set(k, a); };
    LL.courses[lang].lessons.forEach((l) => l.items.forEach((it, n) => {
      if (!it.k) return;
      const v = { t: it.t, r: it.r, k: it.k, lid: l.id, title: l.title, ref: l.id + ':i' + n };
      LL.plain(it.t, lang).split(/\s*\/\s*/).forEach((part) => put(LL.dkeyOf(part, lang), v));
      if (lang === 'ja') put(LL.kana(it.t), v);
    }));
    return (DIC[lang] = m);
  };
  LL.lookup = (lang, word) => {
    const m = LL.dict(lang), k = LL.dkeyOf(word, lang);
    if (m.has(k)) return { hit: m.get(k) };
    if (lang === 'ja' || lang === 'zh') return { hit: [] };
    if (k.length < 5) return { hit: [] };
    const stem = k.slice(0, Math.max(4, k.length - 3)), near = [];
    for (const [key, v] of m) { if (key.startsWith(stem) && !/\s/.test(key)) near.push([Math.abs(key.length - k.length), v[0]]); }
    near.sort((a, b) => a[0] - b[0]);
    return { hit: [], near: near.slice(0, 3).map((x) => x[1]) };
  };

  /* ---------- 항목 조회 ---------- */
  LL.get = (lang, ref) => {
    const o = getBase(lang, ref.split('>')[0]);
    if (o && ref.includes('>')) { o.mode = ref.split('>')[1]; if (o.mode === 'c' && !(o.cz = LL.cloze(lang, o))) return null; }
    return o;
  };
  const getBase = (lang, ref) => {
    const i = ref.lastIndexOf(':'), lid = ref.slice(0, i), ty = ref[i + 1], n = +ref.slice(i + 2);
    if (lid === 'u') {
      const c = LL.ls(lang).custom[n];
      return c && { l: { id: 'u', title: '내 단어장', lv: 0, t: 'vocab' }, ty: 'i', t: c.f, r: '', k: c.b };
    }
    const l = LL.courses[lang].byId[lid];
    if (!l) return null;
    if (ty === 'i') { const it = l.items[n]; return it && { l, ty, t: it.t, r: it.r, k: it.k, ex: it.ex, exk: it.exk }; }
    if (ty === 'b') { const it = (l.bx || [])[n]; return it && { l, ty: 'i', bx: 1, t: it.t, r: '', k: it.k, ex: '', exk: '' }; }
    if (ty === 'x') { const it = l.items[n]; return it && it.ex && it.exk ? { l, ty, t: it.ex, r: '', k: it.exk } : null; }
    if (ty === 'e') { const e = l.ex[n]; return e && e.k ? { l, ty, t: e.t, r: e.r, k: e.k, n: e.n } : null; }
    if (ty === 'q') { const q = l.quiz[n]; return q && { l, ty, q }; }
    return null;
  };
  LL.refs = (lang, lesson) => {
    const out = { i: [], s: [], q: [] };
    lesson.items.forEach((it, n) => { if (it.k) out.i.push(lesson.id + ':i' + n); if (it.ex && it.exk) out.s.push(lesson.id + ':x' + n); });
    (lesson.bx || []).forEach((it, n) => out.i.push(lesson.id + ':b' + n));
    lesson.ex.forEach((e, n) => { if (e.k) out.s.push(lesson.id + ':e' + n); });
    lesson.quiz.forEach((q, n) => out.q.push(lesson.id + ':q' + n));
    return out;
  };

  /* ---------- 간격 반복 ---------- */
  LL.card = (ref) => LL.ls().srs[ref];
  /* queue=true: 새 카드 대기열(하루 한도 안에서 하나씩 소개) */
  LL.addCard = (ref, dueNow, queue) => {
    const st = LL.ls(), s = st.srs;
    if (!s[ref]) { s[ref] = { d: LL.day(), i: 0, e: 2.5, r: 0, l: 0 }; if (queue) { s[ref].n = 1; s[ref].a = ++st.seq; } }
    else if (dueNow) { s[ref].d = LL.day(); delete s[ref].n; }
    return s[ref];
  };
  LL.nextIv = (c, q) => {
    if (q === 0) return 0;
    if (q === 1) return Math.max(1, Math.round(c.i * 1.2));
    if (q === 2) return c.r === 0 ? 1 : c.r === 1 ? 3 : Math.max(c.i + 1, Math.round(c.i * c.e));
    return c.r === 0 ? 4 : Math.max(c.i + 2, Math.round(c.i * c.e * 1.3));
  };
  LL.grade = (ref, q) => {
    const c = LL.addCard(ref);
    if (c.n) { delete c.n; const log = LL.ls().log, k = LL.dkey(); const e = (log[k] = log[k] || { n: 0, ok: 0, s: 0, by: {} }); e.nw = (e.nw || 0) + 1; }
    c.i = LL.nextIv(c, q);
    if (q === 0) { c.l++; c.r = 0; c.e = Math.max(1.3, c.e - 0.2); }
    else { c.r++; if (q === 1) c.e = Math.max(1.3, c.e - 0.15); if (q === 3) c.e += 0.15; }
    c.d = LL.day() + c.i;
    return c;
  };
  LL.queue = (lang) => {
    lang = lang || LL.S.lang;
    const s = LL.ls(lang).srs, t = LL.day(), rev = [], nw = [];
    Object.keys(s).forEach((k) => { const c = s[k]; if (!LL.get(lang, k)) return; if (c.n) nw.push(k); else if (c.d <= t) rev.push(k); });
    rev.sort((a, b) => s[a].d - s[b].d);
    nw.sort((a, b) => s[a].a - s[b].a || (a.includes('>') ? 1 : 0) - (b.includes('>') ? 1 : 0));
    const used = (LL.ls(lang).log[LL.dkey()] || {}).nw || 0;
    return { rev, nw, left: Math.max(0, (LL.S.set.newCap || 0) - used) };
  };
  LL.due = (lang) => { const q = LL.queue(lang); return q.rev.concat(q.nw.slice(0, q.left)); };
  /* 카드가 기르는 영역 (기록용) */
  LL.cardSkill = (ref) => {
    const m = ref.split('>')[1], ty = ref.split('>')[0].match(/:([a-z])\d+$/);
    if (m === 'p' || m === 'c') return '쓰기';
    if (m === 'a') return '듣기';
    if (ty && ty[1] === 'q') return '문법';
    if (ty && (ty[1] === 'e' || ty[1] === 'x')) return '읽기';
    return '어휘';
  };
  /* 완료한 과의 항목을 새 카드 대기열에 넣는다 */
  LL.autoCards = (lang, l) => {
    const want = LL.S.set.cards || [], r = LL.refs(lang, l), out = [];
    if (want.includes('rec')) r.i.forEach((x) => out.push(x));
    if (want.includes('prod') && l.t !== 'script') r.i.forEach((x) => { const o = LL.get(lang, x + '>c'); out.push(x + (o ? '>c' : '>p')); });
    if (want.includes('audio')) r.i.forEach((x) => out.push(x + '>a'));
    if (want.includes('quiz')) r.q.forEach((x) => out.push(x));
    if (want.includes('sent')) l.ex.forEach((e, n) => { if (e.k) out.push(l.id + ':e' + n + '>a'); });
    const s = LL.ls(lang).srs; let n = 0;
    out.forEach((x) => { if (!s[x]) { LL.addCard(x, false, true); n++; } });
    return n;
  };
  /* 예문 속 빈칸: 표제어(또는 그 활용형)가 예문에 있으면 {pre, ans, post, hint} */
  LL.cloze = (lang, it) => {
    const ex = it.ex, t = it.t;
    if (!ex || !t || !it.exk) return null;
    const cut = (i, len) => ({ pre: ex.slice(0, i), ans: ex.slice(i, i + len), post: ex.slice(i + len), hint: t });
    if (lang === 'ja' || lang === 'zh') {
      const H = /[\u3400-\u9fff々]/;
      let i = ex.indexOf(t);
      /* 일본어: 한자어 한가운데(土 ← 土曜日)를 비우지 않는다 */
      while (i >= 0 && lang === 'ja' && (H.test(ex[i - 1] || '') || (H.test(t.slice(-1)) && /[\u3400-\u9fff々[]/.test(ex[i + t.length] || '')))) i = ex.indexOf(t, i + 1);
      return i >= 0 && t.length < ex.length ? cut(i, t.length) : null;
    }
    const low = (x) => LL.plain(x, lang).toLowerCase();
    const cands = LL.plain(t, lang).split(/\s*\/\s*|\s*,\s*/).map((x) => x.replace(/^(el|la|los|las|un|una|to|a|an|the)\s+/i, '').replace(/\s*\(.*?\)\s*/g, '').trim()).filter(Boolean);
    for (const c of cands) {
      if (/\s/.test(c)) { const i = low(ex).indexOf(c.toLowerCase()); if (i >= 0) { const j = mapIdx(ex, lang, i, c.length); return cut(j[0], j[1]); } continue; }
      const re = /[\p{L}\p{M}'’-]+/gu; let m;
      const stem = c.toLowerCase().slice(0, Math.max(4, c.length - 3));
      while ((m = re.exec(ex))) {
        const w = low(m[0]).replace(/[-’']/g, '');
        if (w === c.toLowerCase() || (c.length >= 4 && w.length >= 4 && w.startsWith(stem))) return cut(m.index, m[0].length);
      }
    }
    return null;
  };
  /* 강세 부호를 뺀 위치 i를 원문 위치로 바꾼다 */
  const mapIdx = (raw, lang, i, len) => {
    let p = 0, a = -1, b = raw.length;
    for (let k = 0; k <= raw.length; k++) {
      if (p === i && a < 0) a = k;
      if (p === i + len) { b = k; break; }
      if (k < raw.length && raw[k] !== '\u0301') p++;
    }
    return [a, b - a];
  };
  /* 단어 단위 차이: [{t, s:'ok'|'miss'|'extra'}] — 목표 문장 기준 */
  LL.diff = (input, target, lang) => {
    const cj = lang === 'ja' || lang === 'zh';
    const tk = (x) => (cj ? [...LL.plain(x, lang).replace(/[\s\p{P}]/gu, '')] : LL.plain(x, lang).split(/\s+/).filter(Boolean));
    const A = tk(input), B = tk(target), na = (x) => LL.norm(x);
    const m = A.length, n = B.length, L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = na(A[i]) === na(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < m && j < n) { if (na(A[i]) === na(B[j])) { out.push({ t: B[j], s: 'ok' }); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) out.push({ t: A[i++], s: 'extra' }); else out.push({ t: B[j++], s: 'miss' }); }
    while (i < m) out.push({ t: A[i++], s: 'extra' });
    while (j < n) out.push({ t: B[j++], s: 'miss' });
    return { ops: out, sep: cj ? '' : ' ' };
  };

  /* ---------- 문제 생성 ---------- */
  /* 뜻 조각: 쉼표·괄호 등으로 나눈 핵심어 (동의어 보기를 피하는 데 쓴다) */
  const senses = (k) => new Set(String(k || '').replace(/\(.*?\)/g, ' ').split(/[,;/·~…\s]+/).map((x) => x.trim()).filter((x) => x.length >= 2));
  const overlap = (a, b) => { for (const x of a) if (b.has(x)) return true; return false; };
  const tail = (x, n) => LL.plain(x, '').slice(-n);
  /* 오답 보기: 같은 과·인접 단계에서 길이·형태가 비슷하고 뜻이 겹치지 않는 것 */
  const pick3 = (lang, it, field) => {
    const c = LL.courses[lang], ans = it[field], an = LL.norm(ans), sk = senses(it.k);
    const pool = (it.l.items || []).concat(it.l.bx || []).map((o) => [o, 3]).concat(
      c.lessons.filter((l) => l !== it.l && Math.abs(l.lv - it.l.lv) <= 1 && (l.t === it.l.t || l.t === 'vocab')).flatMap((l) => l.items.map((o) => [o, 0])));
    const seen = new Set([an]), sc = [];
    for (const [o, bonus] of pool) {
      const v = o[field]; if (!v || o === it) continue;
      const k = LL.norm(v); if (seen.has(k)) continue; seen.add(k);
      if (overlap(sk, senses(o.k))) continue;
      let x = bonus + Math.random() * 3 - Math.abs(v.length - ans.length) * (field === 'k' ? 0.3 : 0.6);
      if (field === 't' && tail(v, 2) === tail(ans, 2)) x += 2;
      if (field === 'k' && v.slice(-1) === ans.slice(-1)) x += 2;
      sc.push([x, v]);
    }
    sc.sort((a, b) => b[0] - a[0]);
    const out = sc.slice(0, 3).map((x) => x[1]);
    if (out.length < 3) {
      for (const o of LL.shuffle(c.lessons.flatMap((l) => l.items))) { const v = o[field]; if (v && !seen.has(LL.norm(v)) && !overlap(sk, senses(o.k))) { seen.add(LL.norm(v)); out.push(v); if (out.length === 3) break; } }
    }
    return out;
  };
  const grams = (s) => { const g = new Set(); s = String(s).replace(/\s+/g, ''); for (let i = 0; i < s.length - 1; i++) g.add(s.slice(i, i + 2)); return g; };
  const jac = (a, b) => { let n = 0; a.forEach((x) => { if (b.has(x)) n++; }); return n / (a.size + b.size - n || 1); };
  /* 해석 오답: 정답 번역과 길이가 비슷하고 단어가 일부 겹치는(그러나 같은 뜻은 아닌) 문장 */
  const pickSent = (lang, it) => {
    const c = LL.courses[lang], ga = grams(it.k);
    const all = c.lessons.filter((l) => Math.abs(l.lv - it.l.lv) <= 1).flatMap((l) => l.ex.map((e) => e.k).concat(l.items.map((i) => i.exk)));
    const seen = new Set([it.k]), sc = [];
    for (const k of LL.shuffle(all).slice(0, 500)) {
      if (!k || seen.has(k)) continue; seen.add(k);
      const j = jac(ga, grams(k)); if (j > 0.6) continue;
      sc.push([j * 6 - Math.abs(k.length - it.k.length) / Math.max(8, it.k.length) * 3 + Math.random(), k]);
    }
    sc.sort((a, b) => b[0] - a[0]);
    return sc.slice(0, 3).map((x) => x[1]);
  };
  LL.build = (lang, ref, kind) => {
    const it = LL.get(lang, ref);
    if (!it) return null;
    const base = { ref, kind, lang, skill: LL.KINDS[kind][1], lesson: it.l.id, title: it.l.title };
    if (kind === 'quiz') {
      if (it.ty !== 'q') return null;
      return Object.assign(base, { q: it.q.q, answer: it.q.a, choices: LL.shuffle([it.q.a].concat(it.q.w)), why: it.q.why, tl: true });
    }
    if (kind === 'mean' || kind === 'hear') {
      if (it.ty !== 'i') return null;
      const w = pick3(lang, it, 'k'); if (w.length < 2) return null;
      return Object.assign(base, { q: it.t, r: it.r, audio: it.t, hideQ: kind === 'hear', answer: it.k, choices: LL.shuffle([it.k].concat(w)), qtl: true, why: it.ex ? it.ex + ' — ' + it.exk : '' });
    }
    if (kind === 'word') {
      if (it.ty !== 'i') return null;
      const w = pick3(lang, it, 't'); if (w.length < 2) return null;
      return Object.assign(base, { q: it.k, answer: it.t, choices: LL.shuffle([it.t].concat(w)), tl: true, audioAfter: it.t, why: it.r });
    }
    if (kind === 'cloze') {
      if (it.ty !== 'i') return null;
      const cz = LL.cloze(lang, it); if (!cz) return null;
      return Object.assign(base, { cz, k: it.exk, hint: it.k, target: cz.ans, full: it.ex, audioAfter: it.ex });
    }
    if (it.ty === 'i' || it.ty === 'q') return null;
    if (kind === 'trans') {
      const w = pickSent(lang, it); if (w.length < 2) return null;
      return Object.assign(base, { q: it.t, r: it.r, audio: it.t, answer: it.k, choices: LL.shuffle([it.k].concat(w)), qtl: true, noAuto: true });
    }
    if (kind === 'order') {
      const tk = LL.tokens(it.t, lang);
      if (tk.length < 3 || tk.length > 14) return null;
      return Object.assign(base, { q: it.k, target: it.t, r: it.r, tokens: tk, audioAfter: it.t });
    }
    if (kind === 'dict') return Object.assign(base, { audio: it.t, target: it.t, r: it.r, k: it.k });
    if (kind === 'compose') return Object.assign(base, { q: it.k, target: it.t, r: it.r, audioAfter: it.t });
    if (kind === 'speak') return Object.assign(base, { target: it.t, r: it.r, k: it.k, audio: it.t });
    return null;
  };
  LL.gen = (lang, lessons, kinds, n) => {
    const per = {};
    kinds.forEach((k) => (per[k] = []));
    lessons.forEach((l) => {
      const r = LL.refs(lang, l);
      kinds.forEach((k) => {
        const src = k === 'quiz' ? r.q : k === 'mean' || k === 'word' || k === 'hear' || k === 'cloze' ? r.i : r.s;
        src.forEach((ref) => per[k].push(ref));
      });
    });
    kinds.forEach((k) => (per[k] = LL.shuffle(per[k])));
    const out = [], used = {};
    let guard = 0;
    while (out.length < n && guard++ < n * 30) {
      const live = kinds.filter((k) => per[k].length);
      if (!live.length) break;
      for (const k of LL.shuffle(live)) {
        if (out.length >= n) break;
        const ref = per[k].pop();
        if (!ref) continue;
        if ((used[ref] || 0) >= 2) continue;
        const ex = LL.build(lang, ref, k);
        if (ex) { out.push(ex); used[ref] = (used[ref] || 0) + 1; }
      }
    }
    return LL.shuffle(out);
  };
  LL.next = (lang) => {
    const c = LL.courses[lang], st = LL.ls(lang);
    return c.lessons.find((l) => !st.done[l.id] && l.lv >= (st.lv || 1)) || c.lessons.find((l) => !st.done[l.id]);
  };
})();
