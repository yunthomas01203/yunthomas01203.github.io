/* 외국어학습 — 더보기: 라이브러리(읽기·듣기) · 쓰기(과제·첨삭·오류 노트) · 문법(참조·드릴) · 나(능력 지도·배치고사·설정) */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL, UI = FL.UI, U = window.U, V = FL.views, A = FL.acts, Q = FL.Q, VB = FL.V;
  const { $, esc, T } = UI;
  const L = () => FL.S.lang;

  V.more = () => `<section class="page"><h1>더보기</h1><div class="menu-grid">
    <a class="mcard" href="#/lib">${UI.I.lib}<b>라이브러리</b><span class="small mute">단계별 읽기·듣기, 내 글 가져오기</span></a>
    <a class="mcard" href="#/write">${UI.I.write}<b>쓰기</b><span class="small mute">과제·AI 첨삭·오류 노트</span></a>
    <a class="mcard" href="#/gram">${UI.I.gram}<b>문법</b><span class="small mute">참조 사전·비교표·형태 드릴</span></a>
    <a class="mcard" href="#/me">${UI.I.me}<b>나</b><span class="small mute">능력 지도·시험·기록</span></a>
    <a class="mcard" href="#/settings">${UI.I.gear}<b>설정</b><span class="small mute">음성·복습·AI 키·동기화·오프라인</span></a></div></section>`;

  /* ---------- 라이브러리 ---------- */
  const libItems = (lang) => {
    const out = [];
    U.list(lang).forEach((u) => { const r = U.reading(lang, u); if (r && r.lines.length) out.push({ key: 'u:' + u.id, lv: u.lv, title: r.title, sub: u.title, kind: '읽기', n: r.lines.length });
      if (u.listen && u.listen.lines.length) out.push({ key: 'l:' + u.id, lv: u.lv, title: u.listen.scene || u.title + ' 듣기', sub: u.title, kind: '듣기', n: u.listen.lines.length }); });
    const seen = new Set(out.map((x) => x.key));
    LL.courses[lang].lessons.filter((l) => l.t === 'read' && l.ex.length).forEach((l) => { const k = 'r:' + l.id; if (seen.has(k)) return; const it = VB.index(lang).all.find((x) => x.lid === l.id);
      out.push({ key: k, lv: it ? it.ulv : 3, title: l.title, sub: l.sub || '', kind: '읽기', n: l.ex.length }); });
    FL.ls(lang).imports && FL.ls(lang).imports.forEach((m) => out.push({ key: 'm:' + m.id, lv: -1, title: m.title, sub: '내가 가져온 글', kind: '내 글', n: m.lines.length }));
    return out.sort((a, b) => a.lv - b.lv);
  };
  let libLv = null;
  V.lib = () => {
    const lang = L(), items = libItems(lang), st = FL.ls(), lv = libLv == null ? U.levelOf(lang) : libLv;
    const shown = items.filter((x) => lv === 'all' || x.lv === lv || x.lv === -1);
    const inp = FL.totals(lang).inp;
    return `<section class="page"><h1>라이브러리</h1><p class="small mute">누적 입력 ${UI.fmtMin(inp)} · 글 ${items.length}편. 유닛만으로는 시간이 모자라요 — 다독·다청으로 채워요.</p>
      <div class="chips"><button class="chip ${lv === 'all' ? 'on' : ''}" data-a="liblv" data-v="all">전체</button>${FL.LEVELS.map((x, i) => `<button class="chip ${lv === i ? 'on' : ''}" data-a="liblv" data-v="${i}">S${i}</button>`).join('')}</div>
      <a class="btn ghost sm" href="#/import">내 글 가져오기</a>
      <div class="decks">${shown.map((x) => `<a class="deck-row ${(st.lib[x.key] || {}).done ? 'is-done' : ''}" href="#/read/${encodeURIComponent(x.key)}"><div class="grow"><b>${esc(x.title)}</b><div class="small mute">${x.lv >= 0 ? 'S' + x.lv + ' · ' : ''}${esc(x.kind)} · ${x.n}문장 · ${esc(x.sub)}</div></div>${(st.lib[x.key] || {}).done ? UI.I.check : ''}</a>`).join('') || '<p class="mute">이 단계의 글을 준비하고 있어요.</p>'}</div></section>`;
  };
  A.liblv = (e) => { libLv = e.dataset.v === 'all' ? 'all' : +e.dataset.v; FL.route(true); };
  const getText = (lang, key) => {
    const [k, id] = [key.slice(0, 1), key.slice(2)];
    if (k === 'u') { const u = U.get(lang, id), r = u && U.reading(lang, u); return r && { title: r.title, intro: r.intro, lines: r.lines, qs: r.qs, body: r.body, u }; }
    if (k === 'l') { const u = U.get(lang, id); return u && u.listen && { title: u.listen.scene || u.title, lines: u.listen.lines, qs: u.listen.qs, listen: 1, u }; }
    if (k === 'r') { const l = U.lesson(lang, id); return l && { title: l.title, intro: l.sub, lines: l.ex.map((e) => ({ who: '', t: e.t, r: e.r, k: e.k })), qs: l.quiz, body: l.body }; }
    if (k === 'm') { const m = (FL.ls(lang).imports || []).find((x) => x.id === id); return m && { title: m.title, lines: m.lines.map((t) => ({ who: '', t, r: '', k: '' })), mine: 1 }; }
    return null;
  };
  let RD = null;
  V.read = (keyE) => {
    const lang = L(), key = decodeURIComponent(keyE), x = getText(lang, key); if (!x) return '<section class="page"><p>글을 찾을 수 없어요.</p></section>';
    if (!RD || RD.key !== key) RD = { key, t0: Date.now() };
    const words = x.lines.reduce((n, l) => n + (lang === 'ja' || lang === 'zh' ? LL.plain(l.t, lang).length : l.t.split(/\s+/).length), 0);
    const unknown = estimateUnknown(lang, x.lines);
    return `<section class="page"><a class="crumb" href="#/lib">${UI.I.back} 라이브러리</a><h1>${esc(x.title)}</h1>${x.intro ? `<p class="scene">${esc(x.intro)}</p>` : ''}
      <p class="small mute">${words}${lang === 'ja' || lang === 'zh' ? '자' : '낱말'}${unknown != null ? ` · 처음 보는 말 약 ${unknown}%` : ''}${x.u ? ` · 유닛 <a href="#/unit/${x.u.id}">S${x.u.lv}-${x.u.n} ${esc(x.u.title)}</a>` : ''}</p>
      <div class="row tools"><span class="small mute">속도</span>${[0.6, 0.8, 1, 1.25].map((r) => `<button class="chip ${FL.S.set.rate === r ? 'on' : ''}" data-a="rate" data-r="${r}">${r}×</button>`).join('')}</div>
      ${x.listen ? `<p class="small mute">먼저 글을 가리고 들어 보세요.</p>` : ''}
      ${FL.linesBox(x.lines, lang, x.listen ? true : !FL.S.set.tr)}
      ${x.body ? `<details class="card"><summary>해설</summary><div class="body">${UI.md(x.body, lang)}</div></details>` : ''}
      <div class="row">${(x.qs || []).length ? `<button class="btn" data-a="readqs" data-k="${esc(key)}">이해 문제</button>` : ''}<button class="btn ghost" data-a="readdone" data-k="${esc(key)}" data-w="${words}">다 읽었어요</button></div>
      <p class="small mute">단어를 누르면 사전이 떠요. 사전 창에서 문장과 함께 내 단어로 저장할 수 있어요.</p></section>`;
  };
  const estimateUnknown = (lang, lines) => {
    if (lang === 'ja' || lang === 'zh') return null;
    const cs = VB.cards(lang); let n = 0, unk = 0;
    lines.forEach((l) => LL.plain(l.t, lang).split(/[\s.,!?;:¡¿"«»()—–-]+/).filter((w) => w.length > 2).forEach((w) => { n++; const r = LL.lookup(lang, w); const hit = r.hit[0]; if (!hit || !(cs[hit.ref + '#r'] && cs[hit.ref + '#r'].st)) unk++; }));
    return n ? Math.round((unk / n) * 100) : null;
  };
  A.rate = (e) => { FL.S.set.rate = +e.dataset.r; FL.save(); FL.route(true); };
  A.readqs = (e) => { const lang = L(), x = getText(lang, e.dataset.k); Q.start((x.qs || []).map((q) => Q.fromQ(q, x.listen ? 'listen' : 'read', '이해')), { title: x.title, back: 'read/' + encodeURIComponent(e.dataset.k), onDone: () => markRead(lang, e.dataset.k) }); };
  const markRead = (lang, key, words) => { const st = FL.ls(lang), r = (st.lib[key] = st.lib[key] || {}); r.done = Date.now(); if (RD && RD.key === key) { const sec = (Date.now() - RD.t0) / 1000; r.sec = (r.sec || 0) + sec; if (words && sec > 10) r.wpm = Math.round((words / sec) * 60); } FL.save(); };
  A.readdone = (e) => { markRead(L(), e.dataset.k, +e.dataset.w); const r = FL.ls().lib[e.dataset.k]; UI.toast(r.wpm ? `분당 ${r.wpm}${L() === 'ja' || L() === 'zh' ? '자' : '낱말'}로 읽었어요.` : '읽기 기록에 넣었어요.'); FL.go('lib'); };
  V.import = () => `<section class="page"><a class="crumb" href="#/lib">${UI.I.back} 라이브러리</a><h1>내 글 가져오기</h1><p class="small mute">권리가 있는 글만 붙여 넣으세요. 이 기기에만 저장되고, 단어를 누르면 앱 사전으로 찾아 줘요.</p>
    <input id="imt" placeholder="제목"><textarea id="imx" rows="10" placeholder="글을 붙여 넣으세요" lang="${LL.courses[L()].tts}"></textarea><button class="btn" data-a="impdo">가져오기</button></section>`;
  A.impdo = () => { const lang = L(), t = $('#imx').value.trim(); if (!t) return; const st = FL.ls(lang); st.imports = st.imports || [];
    const lines = t.replace(/\r/g, '').split(/(?<=[.!?。！？])\s+|\n+/).map((x) => x.trim()).filter(Boolean).slice(0, 400);
    const id = Date.now().toString(36); st.imports.push({ id, title: $('#imt').value.trim() || lines[0].slice(0, 30), lines, at: Date.now() }); FL.save(); FL.go('read/' + encodeURIComponent('m:' + id)); };

  /* ---------- 쓰기 ---------- */
  V.write = () => {
    const lang = L(), lv = U.levelOf(lang), us = U.byLevel(lang, lv).filter((u) => u.write), st = FL.ls();
    return `<section class="page"><h1>쓰기</h1>
      <div class="menu-grid"><a class="mcard" href="#/wtask/free"><b>자유 작문</b><span class="small mute">쓰고 싶은 것을 쓰고 첨삭받기</span></a><a class="mcard" href="#/trans"><b>번역 작업실</b><span class="small mute">한국어 → 외국어, 원문과 비교</span></a><a class="mcard" href="#/errs"><b>오류 노트</b><span class="small mute">${st.errs.length}개 · 유형별</span></a></div>
      <h3>S${lv} 쓰기 과제</h3><div class="decks">${us.map((u) => `<a class="deck-row" href="#/wtask/${u.id}"><div class="grow"><b>${esc(u.write.prompt)}</b><div class="small mute">${esc(u.title)} · ${esc(u.write.min || '')}</div></div>${st.writes.some((w) => w.unit === u.id) ? UI.I.check : ''}</a>`).join('')}</div>
      ${st.writes.length ? `<h3>최근에 쓴 글</h3>${st.writes.slice(-5).reverse().map((w) => `<details class="card"><summary>${new Date(w.at).toLocaleDateString()} · ${esc((w.prompt || '').slice(0, 40))}</summary><div class="lk">${T(w.text)}</div>${w.fb ? `<div class="body">${UI.md(w.fb, lang)}</div>` : ''}</details>`).join('')}` : ''}</section>`;
  };
  const WR = {};
  FL.writeStep = (lang, u) => {
    const w = u.write; if (!w) return '<p class="note">이 유닛의 쓰기 과제를 준비하고 있어요.</p>';
    return writeBox(lang, u.id, w);
  };
  const writeBox = (lang, uid, w) => {
    const d = (WR[uid] = WR[uid] || { text: '', stage: 0, fb: null });
    const key = !!FL.aiKey();
    return `<div class="card"><h3>${esc(w.prompt)}</h3><div class="small mute">분량: ${esc(w.min || '자유')}</div>${(w.check || []).length ? `<ul class="small">${w.check.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      <textarea id="wtx" rows="8" data-c="wsave" data-u="${uid}" lang="${LL.courses[lang].tts}" placeholder="${esc(FL.KO[lang])}로 쓰세요">${esc(d.text)}</textarea>
      <div class="row">${key ? `<button class="btn" data-a="wfix" data-u="${uid}">AI 첨삭 받기</button>` : `<button class="btn" data-a="wself" data-u="${uid}">제출하고 자가 점검</button>`}<span class="small mute" id="wcnt"></span></div>
      ${d.fb ? fbView(lang, uid, d) : ''}${!key ? '<p class="small mute">설정에서 API 키를 넣으면 표시 → 힌트 → 정답 3단계 첨삭을 받을 수 있어요.</p>' : ''}
      ${d.self ? `<div class="checks">${(w.check || ['과제의 요구를 다 했다', '분량을 채웠다', '배운 표현을 썼다']).map((c) => `<label><input type="checkbox"> ${esc(c)}</label>`).join('')}</div>${w.model ? `<details><summary>모범 답안</summary><div class="lk">${T(String(w.model).split('|')[0])}</div><div class="small mute">${esc(String(w.model).split('|')[1] || '')}</div></details>` : ''}` : ''}</div>`;
  };
  const fbView = (lang, uid, d) => {
    const f = d.fb, s = d.stage;
    if (f.raw) return `<div class="body">${UI.md(f.raw, lang)}</div>`;
    return `<div class="fbw"><h4>1단계 · 표시</h4><div class="lk marked">${(f.marked || '').split(/(\[\[.+?\]\])/).map((p) => p.startsWith('[[') ? `<mark>${esc(p.slice(2, -2))}</mark>` : esc(p)).join('')}</div>
      <p class="small mute">밑줄 친 곳을 스스로 고쳐 써 보세요.</p>
      ${s >= 1 ? `<h4>2단계 · 힌트</h4><ul>${(f.errors || []).map((e) => `<li><mark>${esc(e.wrong)}</mark> — ${esc(e.hint)} <span class="tag">${esc(e.tag || '')}</span></li>`).join('')}</ul>` : `<button class="btn ghost sm" data-a="wstage" data-u="${uid}">힌트 보기</button>`}
      ${s >= 2 ? `<h4>3단계 · 정답</h4><div class="lk">${T(f.corrected || '')}</div><ul>${(f.errors || []).map((e) => `<li>${esc(e.wrong)} → <b>${esc(e.right)}</b></li>`).join('')}</ul>${f.comment ? `<p>${esc(f.comment)}</p>` : ''}${f.better ? `<div class="small"><b>더 자연스럽게</b>: <span class="lk">${T(f.better)}</span></div>` : ''}` : s >= 1 ? `<button class="btn ghost sm" data-a="wstage" data-u="${uid}">정답 보기</button>` : ''}</div>`;
  };
  A.wsave = (e) => { const d = (WR[e.dataset.u] = WR[e.dataset.u] || {}); d.text = e.value; };
  document.addEventListener('input', (ev) => { if (ev.target.id === 'wtx') { const d = (WR[ev.target.dataset.u] = WR[ev.target.dataset.u] || {}); d.text = ev.target.value; const c = $('#wcnt'); if (c) c.textContent = (FL.S.lang === 'ja' || FL.S.lang === 'zh' ? ev.target.value.replace(/\s/g, '').length + '자' : ev.target.value.trim().split(/\s+/).filter(Boolean).length + '낱말'); } });
  const taskOf = (lang, uid) => (uid === 'free' ? { prompt: '자유 작문', min: '자유', check: [] } : (U.get(lang, uid) || {}).write);
  const saveWrite = (lang, uid, d) => { const st = FL.ls(lang), w = taskOf(lang, uid); st.writes.push({ at: Date.now(), unit: uid, prompt: w.prompt, text: d.text.slice(0, 6000), fb: d.fb ? (d.fb.raw || JSON.stringify(d.fb)).slice(0, 4000) : '' }); if (st.writes.length > 200) st.writes.shift(); FL.save(); };
  A.wself = (e) => { const lang = L(), uid = e.dataset.u, d = WR[uid] || {}; d.text = ($('#wtx') || {}).value || d.text || ''; if (!d.text.trim()) { UI.toast('먼저 써 보세요.'); return; } d.self = true; saveWrite(lang, uid, d); FL.answer('쓰기', true); FL.route(true); };
  A.wfix = (e) => {
    const lang = L(), uid = e.dataset.u, d = WR[uid] || (WR[uid] = {}); d.text = ($('#wtx') || {}).value || ''; if (!d.text.trim()) { UI.toast('먼저 써 보세요.'); return; }
    const w = taskOf(lang, uid), u = U.get(lang, uid), lv = u ? u.lv : U.levelOf(lang);
    e.disabled = true; e.textContent = '첨삭 중…';
    const sys = `You are an expert teacher of ${FL.KO[lang]} for Korean adults (level S${lv} of 10). Correct the learner's text. Reply with ONLY a JSON object, no code fences:
{"marked": "the learner text with each error span wrapped in [[ ]]", "errors": [{"wrong": "...", "right": "...", "hint": "Korean hint that does not give the answer", "tag": "Korean error type such as 시제, 관사, 어순, 격, 조사, 어휘 선택, 철자, 문체"}], "corrected": "fully corrected text", "better": "a more natural native-like version (optional)", "comment": "Korean overall comment in 해요체, 2-3 sentences, including whether the task requirements were met"}
Task: ${w.prompt} (length: ${w.min || 'free'}; checklist: ${(w.check || []).join('; ')}).`;
    FL.askAI(sys, [{ role: 'user', content: d.text }], 1800).then((r) => {
      let f; try { f = JSON.parse(r.replace(/^```(json)?|```$/g, '').trim()); } catch (er) { f = { raw: r }; }
      d.fb = f; d.stage = 0; (f.errors || []).forEach((x) => FL.addErr('쓰기 · ' + (x.tag || ''), x.wrong, x.right, 'wtask/' + uid)); saveWrite(lang, uid, d); FL.answer('쓰기', !(f.errors || []).length); FL.route(true);
    }).catch((er) => { UI.toast(er.message); e.disabled = false; e.textContent = 'AI 첨삭 받기'; });
  };
  A.wstage = (e) => { const d = WR[e.dataset.u]; d.stage = (d.stage || 0) + 1; FL.route(true); };
  V.wtask = (uid) => {
    const lang = L(), w = taskOf(lang, uid); if (!w) return '<section class="page"><p>과제를 찾을 수 없어요.</p></section>';
    const u = U.get(lang, uid);
    return `<section class="page"><a class="crumb" href="#/write">${UI.I.back} 쓰기</a><h1>${u ? esc(u.title) : '자유 작문'}</h1>${writeBox(lang, uid, w)}</section>`;
  };
  /* 번역 작업실: 코스 예문의 한국어를 보고 옮긴 뒤 원문과 비교 */
  let TR = null;
  V.trans = () => {
    const lang = L(), lv = U.levelOf(lang);
    if (!TR || TR.lang !== lang) {
      const us = U.byLevel(lang, lv).concat(U.byLevel(lang, Math.max(0, lv - 1)));
      const pool = LL.shuffle(us.flatMap((u) => U.sents(lang, u)).filter((x) => x.k && x.t.length < 140)).slice(0, 20);
      TR = { lang, pool, i: 0, shown: false, ok: 0 };
    }
    const x = TR.pool[TR.i];
    if (!x) return `<section class="page"><a class="crumb" href="#/write">${UI.I.back} 쓰기</a><div class="center"><h2>${TR.pool.length}문장 끝</h2><p>원문과 거의 같게 옮긴 문장 ${TR.ok}개</p><button class="btn" data-a="trnew">새 문장</button></div></section>`;
    return `<section class="page"><a class="crumb" href="#/write">${UI.I.back} 쓰기</a><h1>번역 작업실</h1><p class="small mute">${TR.i + 1}/${TR.pool.length} · 한국어를 보고 ${esc(FL.KO[lang])}로 옮겨요. 정답은 하나가 아니에요 — 원문과 비교해 뜻이 같으면 맞은 거예요.</p>
      <div class="qcard"><div class="qtext">${esc(x.k)}</div>
      <textarea id="trin" rows="3" lang="${LL.courses[lang].tts}" ${TR.shown ? 'disabled' : ''}>${esc(TR.inp || '')}</textarea>
      ${TR.shown ? `<div class="fb"><b>원문</b><div class="lk">${T(x.t)} ${UI.spk(x.t)}</div>${TR.inp ? UI.diffHtml(TR.inp, x.t, lang) : ''}</div><div class="row"><button class="btn" data-a="trnext" data-ok="1">뜻이 같아요</button><button class="btn ghost" data-a="trnext" data-ok="0">달라요</button></div>`
        : `<div class="row"><button class="btn" data-a="trshow">원문과 비교</button></div>`}</div></section>`;
  };
  A.trshow = () => { TR.inp = ($('#trin') || {}).value || ''; TR.shown = true; FL.route(true); };
  A.trnext = (e) => { const ok = e.dataset.ok === '1'; if (ok) TR.ok++; FL.answer('쓰기', ok); if (!ok && TR.inp) FL.addErr('번역', TR.inp, TR.pool[TR.i].t, 'trans'); TR.i++; TR.shown = false; TR.inp = ''; FL.save(); FL.route(true); };
  A.trnew = () => { TR = null; FL.route(); };
  V.errs = () => {
    const lang = L(), errs = FL.ls().errs.slice().reverse(), by = {};
    errs.forEach((e) => { const t = (e.tag || '기타').split(' · ').pop() || '기타'; (by[t] = by[t] || []).push(e); });
    return `<section class="page"><a class="crumb" href="#/write">${UI.I.back} 쓰기</a><h1>오류 노트</h1><p class="small mute">틀린 답·첨삭에서 나온 오류를 모아요. 1주일쯤 뒤에 같은 유형을 새 문맥에서 다시 연습하면 오래 가요.</p>
      ${Object.keys(by).sort((a, b) => by[b].length - by[a].length).map((t) => `<details class="card" ${by[t].length > 2 ? 'open' : ''}><summary><b>${esc(t)}</b> · ${by[t].length}</summary><div class="errs">${by[t].slice(0, 30).map((e) => `<div class="err"><s>${esc(e.wrong || '(모름)')}</s> → <span class="lk">${T(e.right || '')}</span> <span class="small mute">${new Date(e.at).toLocaleDateString()}</span></div>`).join('')}</div></details>`).join('') || '<p class="mute">아직 기록된 오류가 없어요.</p>'}
      ${errs.length ? '<button class="btn ghost sm" data-a="errclear">비우기</button>' : ''}</section>`;
  };
  A.errclear = () => { if (confirm('오류 노트를 비울까요?')) { FL.ls().errs = []; FL.save(); FL.route(true); } };

  /* ---------- 문법 ---------- */
  let gq = '';
  V.gram = () => {
    const lang = L(), q = gq.trim(), ls = LL.courses[lang].lessons.filter((l) => l.t === 'grammar' || l.t === 'confuse'), idx = VB.index(lang);
    const home = {}; U.list(lang).forEach((u) => u.refs.forEach((r) => { if (!home[r]) home[r] = u; }));
    const hit = q ? ls.filter((l) => (l.title + ' ' + (l.sub || '') + ' ' + l.body).toLowerCase().includes(q.toLowerCase())) : ls;
    const groups = {}; hit.forEach((l) => { const u = home[l.id], lv = u ? u.lv : 9; (groups[lv] = groups[lv] || []).push([l, u]); });
    const rules = U.list(lang).filter((u) => u.rule && (!q || (u.title + u.form + u.rule).includes(q)));
    const sets = LL.drillSets ? LL.drillSets(lang) : [];
    return `<section class="page"><h1>문법</h1>
      <div class="row"><input type="search" id="gq" value="${esc(gq)}" placeholder="문법 찾기 (예: 관계사, 접속법, て형)" data-enter="gsearch"><button class="btn" data-a="gsearch">찾기</button></div>
      ${sets.length ? `<h3>형태 드릴</h3><div class="chips">${sets.map((s) => `<a class="chip" href="#/drill/${s.id}">${esc(s.name)}</a>`).join('')}</div>` : ''}
      ${Object.keys(groups).sort((a, b) => a - b).map((lv) => `<details class="card" ${q || +lv === U.levelOf(lang) ? 'open' : ''}><summary><b>${lv < 9 || groups[lv][0][1] ? 'S' + lv + ' ' + esc(FL.LEVELS[lv][1]) : '기타'}</b> · ${groups[lv].length}과</summary>
        <div class="decks">${groups[lv].map(([l, u]) => `<a class="deck-row" href="#/glesson/${l.id}"><div class="grow"><b>${esc(l.title)}</b><div class="small mute">${l.t === 'confuse' ? '비교 · ' : ''}${esc(l.sub || '')}${u ? ' · ' + esc(u.title) : ''}</div></div></a>`).join('')}</div></details>`).join('')}
      ${rules.length ? `<details class="card"><summary><b>유닛 문법 설명</b> · ${rules.length}</summary><div class="decks">${rules.map((u) => `<a class="deck-row" href="#/step/${u.id}/rule"><div class="grow"><b>${esc(u.form || u.title)}</b><div class="small mute">S${u.lv} ${esc(u.title)}</div></div></a>`).join('')}</div></details>` : ''}</section>`;
  };
  A.gsearch = () => { gq = ($('#gq') || {}).value || ''; FL.route(true); };
  V.glesson = (lid) => V.lesson(lid).replace('<button class="crumb" data-a="back">', '<a class="crumb" href="#/gram">').replace(' 뒤로</button>', ' 문법</a>');
  /* 형태 드릴: 무한 */
  let DR = null;
  V.drill = (id) => {
    const lang = L(), sets = LL.drillSets ? LL.drillSets(lang) : [], s = sets.find((x) => x.id === id);
    if (!s) return `<section class="page"><a class="crumb" href="#/gram">${UI.I.back} 문법</a><p>드릴을 찾을 수 없어요.</p></section>`;
    if (!DR || DR.id !== id) DR = { id, n: 0, ok: 0, q: null, ans: null };
    if (!DR.q) { for (let g = 0; g < 30 && !DR.q; g++) DR.q = s.gen(); DR.t0 = Date.now(); }
    const q = DR.q, done = DR.ans != null;
    return `<section class="page"><a class="crumb" href="#/gram">${UI.I.back} 문법</a><h1>${esc(s.name)}</h1><p class="small mute">${DR.n}문제 · 맞음 ${DR.ok}</p>
      <div class="qcard"><div class="qtext lk">${T(q.q)}</div>${q.k ? `<div class="ko">${esc(q.k)}</div>` : ''}<span class="badge">${esc(q.tag || '')}</span>
      ${q.choices ? `<div class="choices">${q.choices.map((c, i) => `<button class="choice ${done ? (q.ans.includes(c) ? 'ok' : DR.pick === i ? 'no' : 'dim') : ''}" data-a="drpick" data-i="${i}" ${done ? 'disabled' : ''}>${T(c)}</button>`).join('')}</div>`
        : done ? '' : `<div class="row"><input id="drin" autocomplete="off" autocapitalize="off" spellcheck="false" data-enter="drcheck" lang="${LL.courses[lang].tts}"><button class="btn" data-a="drcheck">확인</button></div>`}
      ${done ? `<div class="fb ${DR.ans ? 'ok' : 'no'}"><b>${DR.ans ? '맞았어요' : '정답'}</b> <span class="lk">${T(q.show || q.ans[0])}</span>${UI.spk(q.say || q.ans[0])}</div><button class="btn wide" data-a="drnext" id="qnext">다음</button>` : ''}</div></section>`;
  };
  const drJudge = (ok) => { DR.ans = ok; DR.n++; if (ok) DR.ok++; FL.answer('문법', ok); if (!ok) FL.addErr('형태 드릴', DR.lastIn || '', DR.q.ans[0], 'drill/' + DR.id); if (DR.q.say && ok) LL.say(DR.q.say); FL.save(); FL.route(true); setTimeout(() => { const b = $('#qnext'); if (b) b.focus(); }, 30); };
  A.drpick = (e) => { DR.pick = +e.dataset.i; DR.lastIn = DR.q.choices[DR.pick]; drJudge(DR.q.ans.includes(DR.q.choices[DR.pick])); };
  A.drcheck = () => { const v = ($('#drin') || {}).value || ''; if (!v.trim()) return; DR.lastIn = v; const lang = L(); drJudge(DR.q.ans.some((a) => LL.check(v, a, lang) === 2 || ((lang === 'ru' || lang === 'de') && LL.check(v, a, lang) > 0) || (LL.pyNorm && lang === 'zh' && LL.pyNorm(v) === LL.pyNorm(a)))); };
  A.drnext = () => { DR.q = null; DR.ans = null; FL.route(true); setTimeout(() => { const i = $('#drin'); if (i) i.focus(); }, 30); };

  /* ---------- 나 ---------- */
  V.me = () => {
    const lang = L(), st = FL.ls(), tot = FL.totals(lang), est = VB.estimate(lang), us = U.list(lang), done = us.filter((u) => U.done(lang, u.id)).length;
    const cur = U.levelOf(lang), skill = {};
    const add = (k, v) => { skill[k] = Math.max(skill[k] || 0, v); };
    Object.keys(st.test).forEach((k) => { const t = st.test[k], lv = +k.slice(1); Object.keys(t.sc).forEach((s) => { if (t.sc[s] >= 75) add(s, lv + 1); }); });
    if (st.place) Object.keys(st.place.lv).forEach((s) => add(s, st.place.lv[s]));
    ['listen', 'read', 'grammar', 'write'].forEach((s) => add(s, Math.max(0, cur)));
    const acc = (k) => { const b = tot.by[k]; return b ? UI.pct(b[1], b[0]) : null; };
    const rows = [['listen', '듣기'], ['read', '읽기'], ['speak', '말하기'], ['write', '쓰기'], ['grammar', '문법'], ['vocab', '어휘']].map(([k, n]) => {
      const lv = k === 'vocab' ? vocabLevel(lang, est.all) : k === 'speak' ? Math.max(0, cur - (st.talks.length ? 0 : 1)) : skill[k] || 0;
      const a = acc(n); return `<div class="row"><span class="w5">${n}</span><div class="grow">${UI.bar(lv, 9)}</div><b class="w3">S${lv}</b><span class="small mute w5">${a != null ? '정답률 ' + a + '%' : ''}</span></div>`; }).join('');
    const days = []; for (let i = 111; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const e = st.log[LL.dkey(d)]; days.push(e ? Math.min(4, Math.ceil((e.sec || 0) / 900)) : 0); }
    return `<section class="page"><h1>나</h1>
      <div class="card"><h3>능력 지도</h3>${rows}<p class="small mute">승급 시험·배치고사의 영역별 결과와 진도로 추정해요. 공인 시험 점수를 대신하지 않아요.</p></div>
      <div class="kpis"><div><b>${done}</b><span>통과 유닛/130</span></div><div><b>${est.all}</b><span>예상 기억 어휘</span></div><div><b>${UI.fmtMin(tot.inp)}</b><span>누적 입력</span></div><div><b>${UI.fmtMin(tot.out)}</b><span>누적 산출</span></div></div>
      <div class="card"><h3>16주 기록</h3><div class="heat">${days.map((v) => `<i class="h${v}"></i>`).join('')}</div><p class="small">연속 ${FL.streak(lang)}일 · 누적 ${Math.round(tot.sec / 3600)}시간</p></div>
      <div class="card"><h3>시험</h3><div class="row"><a class="btn ghost sm" href="#/place">배치고사</a><a class="btn ghost sm" href="#/ltest/${cur}">S${cur} 승급 시험</a></div>
        ${Object.keys(st.test).sort().map((k) => { const t = st.test[k]; return `<div class="small">${k}: ${Object.keys(t.sc).map((s) => FL.SKILLS[s] + ' ' + t.sc[s] + '%').join(' · ')} ${t.pass ? '✓' : ''}${t.re ? ' · 지연 확인 ' + (t.re.pass ? '✓' : '✗') : ''}</div>`; }).join('')}</div>
      <div class="row"><a class="btn ghost" href="#/settings">설정</a><button class="btn ghost" data-a="pickLang">다른 언어</button></div></section>`;
  };
  const vocabLevel = (lang, n) => { const t = [100, 900, 1800, 3500, 5500, 8000, 12000, 18000, 25000, 32000]; let lv = 0; t.forEach((x, i) => { if (n >= x * 0.6) lv = i; }); return lv; };

  /* 배치고사: 단계별 어휘 5문제(몰라요 포함) → 멈춘 단계 근처에서 듣기·문법 */
  let PL = null;
  V.place = () => {
    const lang = L();
    if (!PL) return `<section class="page narrow"><a class="crumb" href="#/me">${UI.I.back} 나</a><h1>배치고사</h1>
      <ol><li>어휘: 단계마다 5문제. 모르면 "몰라요"를 누르세요(찍지 않기).</li><li>멈춘 단계 근처에서 듣기·문법 문제.</li><li>영역별 결과와 시작 단계를 알려 줘요.</li></ol>
      <p class="small mute">10분 안팎. 말하기·쓰기 표본은 승급 시험에서 따로 봐요.</p><button class="btn" data-a="plgo">시작</button></section>`;
    if (PL.phase === 'v') {
      const it = PL.cur;
      return `<section class="page narrow"><div class="runhead"><a class="ib" href="#/me" data-a="plquit">${UI.I.back}</a><div class="grow">${UI.bar(PL.lv, 7)}</div><span class="small mute">S${PL.lv} · ${PL.k + 1}/5</span></div>
        <div class="qcard"><div class="qlabel">이 말의 뜻은?</div><div class="vterm lk">${T(it.t)}${UI.spk(it.t)}</div><div class="choices">${PL.ch.map((c, i) => `<button class="choice" data-a="plpick" data-i="${i}">${esc(c)}</button>`).join('')}<button class="choice dim" data-a="plpick" data-i="-1">몰라요</button></div></div></section>`;
    }
    return '';
  };
  const plNext = (lang) => {
    const pool = VB.deck(lang, 'lv:' + PL.lv).filter((it) => !it.p && it.k.length < 30);
    if (pool.length < 5 || PL.lv > 6) return plDone(lang);
    const it = pool[Math.floor(Math.random() * pool.length)]; PL.cur = it; PL.ch = LL.shuffle([it.k].concat(VB.distract(lang, it, 'k', 3)));
  };
  A.plgo = () => { PL = { phase: 'v', lv: 0, k: 0, ok: 0, res: {} }; plNext(L()); FL.route(true); };
  A.plquit = () => { PL = null; };
  A.plpick = (e) => {
    const lang = L(), i = +e.dataset.i, ok = i >= 0 && PL.ch[i] === PL.cur.k; if (ok) PL.ok++; PL.k++;
    if (PL.k >= 5) { PL.res[PL.lv] = PL.ok; if (PL.ok < 4) return plDone(lang); PL.lv++; PL.k = 0; PL.ok = 0; }
    plNext(lang); if (PL) FL.route(true);
  };
  const plDone = (lang) => {
    let vl = 0; Object.keys(PL.res).forEach((lv) => { if (PL.res[lv] >= 4) vl = +lv + 1; }); vl = Math.min(vl, 6);
    const lv0 = Math.max(0, vl - 1), us = U.byLevel(lang, lv0).concat(U.byLevel(lang, vl));
    const ls = [...new Set(us.flatMap((u) => U.lessons(lang, u)))];
    const qs = LL.gen(lang, ls, ['hear', 'dict'], 4).map(Q.fromLL).concat(LL.gen(lang, ls, ['quiz', 'cloze'], 5).map(Q.fromLL)).filter(Boolean);
    PL = null;
    Q.start(qs, { title: '배치고사 — 듣기·문법', back: 'me', onDone: (pct, res) => {
      const by = {}; res.forEach((r) => { const k = r.skill === 'listen' ? 'listen' : 'grammar'; const b = (by[k] = by[k] || [0, 0]); b[0]++; if (r.ok) b[1]++; });
      const lvOf = (k) => (by[k] && by[k][1] / by[k][0] >= 0.7 ? vl : lv0);
      const place = { at: Date.now(), lv: { vocab: vl, listen: lvOf('listen'), grammar: lvOf('grammar'), read: Math.min(vl, lvOf('grammar')) } };
      FL.ls(lang).place = place; const start = Math.min(place.lv.grammar, place.lv.listen, vl);
      Q.s.endNote = `어휘 S${vl} · 듣기 S${place.lv.listen} · 문법 S${place.lv.grammar}. 추천 시작: <b>S${start}</b>. 아래 버튼으로 그 단계부터 시작할 수 있어요(앞 단계 유닛은 건너뛴 것으로 표시).`;
      Q.s.doneLabel = `S${start}부터 시작`; Q.s.back = 'placeset/' + start; FL.save();
    } });
  };
  V.placeset = (lvS) => { const lang = L(), lv = +lvS; U.list(lang).forEach((u) => { if (u.lv < lv && !U.done(lang, u.id)) { const s = U.st(lang, u.id); s.done = Date.now(); s.skip = 1; } }); FL.save(); setTimeout(() => FL.go('level/' + lv), 0); return ''; };

  /* ---------- 설정 ---------- */
  V.settings = () => {
    const lang = L(), s = FL.S.set, vs = LL.voices(lang), sync = FL.sync || {};
    const sel = (c, opts, v) => `<select data-c="${c}">${opts.map(([k, n]) => `<option value="${k}" ${String(v) === String(k) ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
    return `<section class="page"><h1>설정</h1>
      <div class="card"><h3>학습</h3>
        <label class="row between">하루 공부 시간 ${sel('sMin', [[15, '15분'], [30, '30분'], [60, '60분'], [120, '120분']], s.minutes)}</label>
        <label class="row between">하루 새 카드 ${sel('sNew', [[5, 5], [10, 10], [15, 15], [20, 20], [30, 30]], s.newCap)}</label>
        <label class="row between">목표 기억률 ${sel('sRet', [[0.8, '80%'], [0.85, '85%'], [0.9, '90%'], [0.95, '95%']], s.retention)}</label>
        <label class="row between">학습 경로 ${sel('sTrack', FL.TRACKS, s.track)}</label>
        <label class="row between">유닛 관문 통과 기준 ${sel('sPass', [[70, '70%'], [80, '80%'], [90, '90%']], s.pass)}</label></div>
      <div class="card"><h3>소리·표기</h3>
        <label class="row between">말 속도 ${sel('sRate', [[0.6, '0.6×'], [0.8, '0.8×'], [1, '1×'], [1.25, '1.25×']], s.rate)}</label>
        ${vs.length ? `<label class="row between">음성 ${sel('sVoice', [['', '기본']].concat(vs.map((v) => [v.name, v.name])), s.voice[lang] || '')}</label><label class="row"><input type="checkbox" data-c="sMix" ${s.mixVoice ? 'checked' : ''}> 여러 음성 섞어 듣기(지역 변이 대비)</label>` : `<p class="small mute">이 기기에 ${esc(FL.KO[lang])} 음성이 없어요. 기기 설정의 텍스트 음성 변환에서 내려받으세요.</p>`}
        <label class="row"><input type="checkbox" data-c="sAuto" ${s.autoplay ? 'checked' : ''}> 카드에서 소리 자동 재생</label>
        ${lang === 'ja' ? `<label class="row between">후리가나 ${sel('sRuby', [['all', '항상'], ['learned', '익힌 한자는 숨김'], ['off', '끔']], s.rubyMode)}</label>` : ''}
        <label class="row between">화면 ${sel('sTheme', [['auto', '기기 설정'], ['light', '밝게'], ['dark', '어둡게']], s.theme)}</label>
        <label class="row between">글자 크기 ${sel('sFs', [[90, '작게'], [100, '보통'], [115, '크게'], [130, '아주 크게']], s.fs)}</label></div>
      <div class="card"><h3>AI (말하기 상대·첨삭)</h3><p class="small mute">본인 Anthropic API 키를 이 기기에만 저장해요(학습 기록·동기화와 분리). 사용량만큼 요금이 들어요.</p>
        <input type="password" id="aik" placeholder="sk-ant-…" value="${FL.aiKey() ? '••••••••' : ''}"><div class="row"><button class="btn sm" data-a="aisave">저장</button>${FL.aiKey() ? '<button class="btn ghost sm" data-a="aidel">지우기</button>' : ''}</div></div>
      <div class="card"><h3>동기화</h3>${sync.available ? (sync.user ? `<p class="small">${esc(sync.user.email || '')} 로그인됨 · ${esc(sync.status || '')}</p><button class="btn ghost sm" data-a="syncout">로그아웃</button>` : `<button class="btn sm" data-a="syncin">Google로 로그인</button><p class="small mute">${esc(sync.status || '')}</p>`) : '<p class="small mute">동기화는 아직 설정되지 않았어요(firebase-config.js).</p>'}
        <div class="row"><button class="btn ghost sm" data-a="exp">기록 내보내기</button><label class="btn ghost sm">가져오기<input type="file" accept=".json" data-c="imp" hidden></label></div></div>
      <div class="card"><h3>오프라인</h3><p class="small mute">한 번 연 언어는 자동으로 기기에 저장돼요. 다른 언어도 미리 받아 둘 수 있어요.</p><div class="chips">${LL.order.map((l) => `<button class="chip" data-a="offl" data-l="${l}">${FL.KO[l]}</button>`).join('')}</div></div>
      <div class="card"><h3>언어</h3><button class="btn ghost sm" data-a="pickLang">다른 언어 배우기</button> <button class="btn ghost sm" data-a="resetLang">${esc(FL.KO[lang])} 기록 지우기</button></div>
      <p class="small mute">외국어학습 · 콘텐츠 일부는 Lingua Atlas 과정을 재구성했어요. 음성은 기기의 음성 합성을 써요.</p></section>`;
  };
  const S = (k, v) => { FL.S.set[k] = v; FL.save(); };
  Object.assign(A, {
    sTrack: (e) => S('track', e.value), sMin: (e) => S('minutes', +e.value), sNew: (e) => S('newCap', +e.value), sRet: (e) => S('retention', +e.value), sPass: (e) => S('pass', +e.value), sRate: (e) => S('rate', +e.value),
    sVoice: (e) => { FL.S.set.voice[L()] = e.value; FL.save(); LL.say(LL.courses[L()].sample); }, sMix: (e) => S('mixVoice', e.checked), sAuto: (e) => S('autoplay', e.checked),
    sRuby: (e) => { S('rubyMode', e.value); UI.resetKanji(); }, sTheme: (e) => { S('theme', e.value); FL.applyLook(); }, sFs: (e) => { S('fs', +e.value); FL.applyLook(); },
    aisave: () => { const v = $('#aik').value.trim(); if (v && !v.startsWith('•')) { FL.setAi(v); UI.toast('저장했어요.'); FL.route(true); } },
    aidel: () => { FL.setAi(''); FL.route(true); },
    exp: () => { const b = new Blob([JSON.stringify(FL.S)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = '외국어학습-기록-' + LL.dkey() + '.json'; a.click(); },
    imp: (e) => { const f = e.files[0]; if (!f) return; f.text().then((t) => { try { const s = JSON.parse(t); if (s.v !== 1) throw 0; if (!confirm('지금 기록을 이 파일로 바꿀까요?')) return; FL.replaceState(s); location.reload(); } catch (er) { UI.toast('이 앱의 기록 파일이 아니에요.'); } }); },
    offl: (e) => { const l = e.dataset.l; e.textContent = FL.KO[l] + ' 받는 중…'; fetch(window.FL_PACKS[l]).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then(() => { e.textContent = FL.KO[l] + ' ✓'; }).catch(() => { e.textContent = FL.KO[l] + ' 실패'; }); },
    resetLang: () => { if (confirm(FL.KO[L()] + ' 학습 기록을 모두 지울까요? 되돌릴 수 없어요.')) { delete FL.S.L[L()]; FL.save(true); FL.go('today/start'); } },
    syncin: () => FL.sync && FL.sync.signIn(), syncout: () => FL.sync && FL.sync.signOut(),
  });
})();
