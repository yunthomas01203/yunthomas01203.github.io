/* 외국어학습 — Google 로그인 + Firestore 동기화 (firebase-config.js 에 값이 있을 때만)
   문서 1MB 한도에 걸리지 않게 나눠 저장: users/{uid} (설정·메타) · users/{uid}/langs/{lang} (카드 제외 기록) · users/{uid}/langs/{lang}_c{n} (카드 묶음)
   기기 간 병합: 카드는 마지막 복습이 늦은 쪽, 유닛 진행·시험·로그는 합집합/최댓값 */
(function () {
  'use strict';
  const FL = window.FL, cfg = window.FIREBASE_CONFIG;
  const sync = (FL.sync = { available: !!cfg, user: null, status: '' });
  if (!cfg) return;
  const VER = '10.12.2', base = 'https://www.gstatic.com/firebasejs/' + VER + '/';
  const load = (f) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + f; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  let db = null, timer = null, busy = false;
  const CHUNK = 2500;
  const root = () => db.collection('users').doc(sync.user.uid);
  const say = (m) => { sync.status = m; if (location.hash.startsWith('#/settings') && FL.rerender) FL.rerender(); };

  /* 병합 */
  const mergeLang = (a, b) => {
    if (!a) return b; if (!b) return a;
    const out = Object.assign({}, a);
    out.cards = Object.assign({}, a.cards || {});
    Object.keys(b.cards || {}).forEach((k) => { const x = out.cards[k], y = b.cards[k]; if (!x || (y.last || 0) > (x.last || 0) || (!x.st && y.st)) out.cards[k] = y; });
    out.unit = Object.assign({}, a.unit || {});
    Object.keys(b.unit || {}).forEach((k) => { const x = out.unit[k] || { s: {} }, y = b.unit[k]; out.unit[k] = { s: Object.assign({}, y.s, x.s), gate: Math.max(x.gate || 0, y.gate || 0), done: x.done || y.done, skip: x.skip || y.skip }; if (!out.unit[k].done) delete out.unit[k].done; if (!out.unit[k].skip) delete out.unit[k].skip; });
    out.test = Object.assign({}, b.test || {}, a.test || {});
    Object.keys(b.test || {}).forEach((k) => { if ((b.test[k].at || 0) > ((a.test || {})[k] || {}).at || 0) out.test[k] = b.test[k]; });
    out.log = Object.assign({}, a.log || {});
    Object.keys(b.log || {}).forEach((d) => { const x = out.log[d], y = b.log[d]; if (!x) { out.log[d] = y; return; } const m = {}; ['n', 'ok', 'sec', 'inp', 'out', 'nw', 'rv'].forEach((k) => (m[k] = Math.max(x[k] || 0, y[k] || 0))); m.by = Object.assign({}, y.by, x.by); out.log[d] = m; });
    const byId = (arr) => { const m = new Map(); (arr || []).forEach((x) => m.set(x.id || x.at, x)); return m; };
    out.mine = [...new Map([...byId(b.mine), ...byId(a.mine)]).values()];
    ['errs', 'writes', 'talks'].forEach((k) => { const m = new Map(); (b[k] || []).concat(a[k] || []).forEach((x) => m.set(x.at + ':' + (x.wrong || x.unit || ''), x)); out[k] = [...m.values()].sort((p, q) => p.at - q.at).slice(-400); });
    out.lib = Object.assign({}, b.lib || {}, a.lib || {});
    out.leech = Object.assign({}, b.leech || {}, a.leech || {});
    out.seq = Math.max(a.seq || 0, b.seq || 0);
    out.place = (a.place && b.place) ? ((a.place.at > b.place.at) ? a.place : b.place) : (a.place || b.place);
    out.goal = a.goal || b.goal;
    return out;
  };
  async function push() {
    if (!sync.user || busy) return;
    try {
      const S = FL.S, batch = db.batch();
      batch.set(root(), { set: JSON.stringify(S.set), lang: S.lang || null, langs: Object.keys(S.L), at: S.at || Date.now() });
      Object.keys(S.L).forEach((lang) => {
        const st = Object.assign({}, S.L[lang]); const cards = st.cards || {}; delete st.cards; delete st.imports;
        const keys = Object.keys(cards), n = Math.ceil(keys.length / CHUNK);
        batch.set(root().collection('langs').doc(lang), { data: JSON.stringify(st), chunks: n, at: Date.now() });
        for (let i = 0; i < n; i++) { const part = {}; keys.slice(i * CHUNK, (i + 1) * CHUNK).forEach((k) => (part[k] = cards[k])); batch.set(root().collection('langs').doc(lang + '_c' + i), { data: JSON.stringify(part) }); }
      });
      await batch.commit();
      say('동기화됨 · ' + new Date().toLocaleTimeString());
    } catch (e) { say('동기화 실패: ' + (e.code || e.message)); }
  }
  async function pull() {
    busy = true;
    try {
      const top = await root().get();
      if (top.exists) {
        const t = top.data(); if (!FL.S.lang && t.lang) FL.S.lang = t.lang;
        for (const lang of t.langs || []) {
          const d = await root().collection('langs').doc(lang).get(); if (!d.exists) continue;
          const st = JSON.parse(d.data().data); st.cards = {};
          for (let i = 0; i < (d.data().chunks || 0); i++) { const c = await root().collection('langs').doc(lang + '_c' + i).get(); if (c.exists) Object.assign(st.cards, JSON.parse(c.data().data)); }
          FL.S.L[lang] = mergeLang(FL.S.L[lang], st);
        }
        if ((t.at || 0) > (FL.S.at || 0)) FL.S.set = Object.assign(FL.S.set, JSON.parse(t.set || '{}'));
        FL.save(true); if (FL.V) Object.keys(FL.S.L).forEach((l) => FL.V.reset(l)); if (FL.rerender) FL.rerender();
        say('다른 기기의 기록과 합쳤어요.');
      }
    } catch (e) { say('불러오기 실패: ' + (e.code || e.message)); }
    busy = false; await push();
  }
  FL.onSave = () => { if (!sync.user) return; clearTimeout(timer); timer = setTimeout(push, 5000); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && sync.user) { clearTimeout(timer); push(); } });
  const ready = load('firebase-app-compat.js').then(() => Promise.all([load('firebase-auth-compat.js'), load('firebase-firestore-compat.js')])).then(() => {
    firebase.initializeApp(cfg); db = firebase.firestore();
    firebase.auth().onAuthStateChanged((u) => { sync.user = u; if (u) pull(); else say(''); });
  }).catch(() => say('Firebase를 불러오지 못했어요. 네트워크를 확인하세요.'));
  sync.signIn = () => ready.then(() => { const p = new firebase.auth.GoogleAuthProvider(); return firebase.auth().signInWithPopup(p).catch((e) => { if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') return firebase.auth().signInWithRedirect(p); say('로그인 실패: ' + (e.code || e.message)); }); });
  sync.signOut = () => ready.then(() => push()).then(() => firebase.auth().signOut());
  FL.mergeLang = mergeLang;
})();
