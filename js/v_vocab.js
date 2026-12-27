/* 외국어학습 — 어휘 탭: 오늘의 복습 · 새로 배우기 · 덱 · 구문 · 사전 · 약점 · 게임 · 통계 · 오디오 복습 · 내 단어 */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL, UI = FL.UI, U = window.U, V = FL.views, A = FL.acts, VB = FL.V;
  const { $, esc, T } = UI;
  const L = () => FL.S.lang;
  const deckName = (key) => {
    const [k, a] = key.split(':');
    if (k === 'lv') return `S${a} ${FL.LEVELS[+a][1]}`;
    if (k === 'unit') { const u = U.get(L(), a); return u ? `S${u.lv}-${u.n} ${u.title}` : a; }
    if (k === 'freq') return '빈도순 핵심 어휘';
    if (k === 'topic') { const l = U.lesson(L(), a); return l ? l.title : a; }
    if (k === 'sub') return VB.SUBS[a] || a;
    return { words: '단어 전체', phrases: '구문 전체', mine: '내 단어', leech: '약점 카드', all: '전체' }[k] || key;
  };

  /* ---------- 허브 ---------- */
  V.vocab = () => {
    const lang = L(), due = VB.dueList(lang), left = VB.newLeft(lang), est = VB.estimate(lang), cs = VB.cards(lang);
    let w = 0, p = 0; Object.keys(cs).forEach((k) => { if (!k.endsWith('#r') || !cs[k].st) return; const it = VB.item(lang, k.slice(0, -2)); if (it && it.p) p++; else w++; });
    const queued = Object.keys(cs).filter((k) => cs[k].st === 0).length;
    const mins = Math.max(1, Math.round(due.length * 0.18));
    const menu = [['decks', '덱', '코스·빈도·주제·내 덱'], ['phr', '구문', '연어·관용구·정형 표현·문형'], ['dict', '사전', '검색하고 덱에 넣기'], ['weak', '약점', `자주 틀리는 카드 ${Object.keys(FL.ls().leech).length}`],
      ['game', '게임', '짝 맞추기·속도전·듣고 고르기'], ['vstats', '통계', '기억 유지율·예상 어휘량·예보'], ['vaudio', '오디오 복습', '화면 끄고 듣기'], ['mine', '내 단어', `${FL.ls().mine.length}개 · CSV 가져오기`]];
    return `<section class="page"><h1>어휘</h1>
      <div class="vhero"><div class="vh-main"><div class="big-n">${due.length}</div><div><b>오늘의 복습</b><div class="small mute">예상 ${mins}분</div></div></div>
        <div class="row"><a class="btn ${due.length ? '' : 'ghost'}" href="#/vrev">복습 시작</a><a class="btn ${due.length ? 'ghost' : ''}" href="#/vnew">새로 배우기 <span class="small">(${left})</span></a></div>
        <div class="small mute">${queued ? `대기 중인 새 카드 ${queued}개 · ` : ''}오늘 새 카드 ${VB.newToday(lang)}/${FL.S.set.newCap}${left < FL.S.set.newCap - VB.newToday(lang) ? ' — 복습이 밀려 새 카드를 줄였어요' : ''}</div></div>
      <div class="kpis"><div><b>${w}</b><span>단어</span></div><div><b>${p}</b><span>구문</span></div><div><b>${est.all}</b><span>예상 기억 어휘</span></div></div>
      <div class="vnew-order"><span class="small mute">새로 배우기 순서</span>
        ${[['course', '코스 순'], ['freq', '빈도 순'], ['topic', '주제 순']].map(([k, n]) => `<a class="chip ${k === 'course' ? 'on' : ''}" href="#/vnew/${k}">${n}</a>`).join('')}</div>
      <div class="menu-grid">${menu.map(([h, n, d]) => `<a class="mcard" href="#/${h}"><b>${n}</b><span class="small mute">${esc(d)}</span></a>`).join('')}</div></section>`;
  };

  /* ---------- 카드 세션 (복습·새로 배우기 공통) ---------- */
  let S = null;
  const pres = (lang, it, m, c) => {
    const s = (c && c.s) || 0, cz = it.ex && it.exk && LL.cloze(lang, it);
    if (m === 'r') { if (!c || !c.st || s < 3) return 'mean'; return LL.hasTTS() && Math.random() < 0.3 ? 'hear' : 'flip'; }
    if (!c || !c.st || s < 3) return 'word';
    if (s < 15) return cz ? 'cloze' : 'type';
    const r = Math.random(); return UI.hasSR() && r < 0.2 ? 'say' : LL.hasTTS() && r < 0.45 ? 'dict' : cz && r < 0.7 ? 'cloze' : 'type';
  };
  const ansOf = (lang, it) => LL.plain(it.t, lang).split(/\s*\/\s*/)[0].replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const startSession = (list, opts) => {
    S = Object.assign({ list, i: 0, ans: null, t0: Date.now(), n: 0, ok: 0, again: [] }, opts);
    prep(); FL.go(opts.route || 'vrev');
  };
  const prep = () => {
    const lang = L(), x = S.list[S.i]; if (!x) return;
    const it = VB.item(lang, x.id), c = VB.card(lang, x.id, x.m);
    x.it = it; x.c = c; x.pr = x.intro ? 'intro' : pres(lang, it, x.m, c);
    if (x.pr === 'mean' || x.pr === 'hear') x.ch = LL.shuffle([it.k].concat(VB.distract(lang, it, 'k', 3)));
    if (x.pr === 'word') x.ch = LL.shuffle([it.t].concat(VB.distract(lang, it, 't', 3)));
    if (x.pr === 'cloze') x.cz = LL.cloze(lang, it);
    S.ans = null; S.shown = false; S.t0 = Date.now();
    if ((x.pr === 'hear' || x.pr === 'dict' || x.pr === 'intro') && FL.S.set.autoplay) setTimeout(() => LL.say(it.t), 250);
  };
  V.vrev = (deck) => {
    const lang = L();
    if (!S || S.kind !== 'rev' || S.deck !== (deck || '')) {
      let due = VB.dueList(lang); if (deck) { const ids = new Set(VB.deck(lang, deck).map((x) => x.id)); due = due.filter((d) => ids.has(d.id)); }
      if (!due.length) return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><div class="center"><h2>복습할 카드가 없어요</h2><p class="mute">다음 복습: ${nextDue(lang)}</p><a class="btn" href="#/vnew">새로 배우기</a></div></section>`;
      S = { kind: 'rev', deck: deck || '', list: due.slice(0, 200).map((d) => ({ id: d.id, m: d.m })), i: 0, n: 0, ok: 0, again: [] }; prep();
    }
    return card();
  };
  const nextDue = (lang) => { const cs = VB.cards(lang); let m = Infinity; Object.values(cs).forEach((c) => { if (c.st && c.due < m) m = c.due; }); return m === Infinity ? '없음' : FL.fsrs.fmt(Math.max(0, m - Date.now())) + ' 뒤'; };
  V.vnew = (order, deck) => {
    const lang = L();
    if (!S || S.kind !== 'new' || S.order !== (order || 'course') || S.deck !== (deck || '')) {
      if (order === 'topic' && !deck) return topicPick(lang);
      const n = Math.max(VB.newLeft(lang), 0);
      if (!n && !S) return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><div class="center"><h2>오늘 새 카드 몫을 다 배웠어요</h2><p class="mute">복습이 쌓이지 않게 하루 ${FL.S.set.newCap}개로 나눠 배워요.</p><button class="btn ghost" data-a="vmore">5개 더 배우기</button></div></section>`;
      const items = VB.pickNew(lang, n || 5, order || 'course', deck);
      const prod = VB.prodQueued(lang).slice(0, Math.ceil((n || 5) / 3));
      if (!items.length && !prod.length) return `<section class="page"><div class="center"><h2>이 순서로 배울 새 항목이 없어요</h2><a class="btn" href="#/decks">다른 덱 고르기</a></div></section>`;
      const list = [];
      for (let i = 0; i < items.length; i += 5) {
        const chunk = items.slice(i, i + 5);
        chunk.forEach((it) => list.push({ id: it.id, m: 'r', intro: 1 }));
        LL.shuffle(chunk).forEach((it) => list.push({ id: it.id, m: 'r' }));
      }
      prod.forEach((id) => list.push({ id, m: 'p' }));
      S = { kind: 'new', order: order || 'course', deck: deck || '', list, i: 0, n: 0, ok: 0, again: [] }; prep();
    }
    return card();
  };
  A.vmore = () => { const st = FL.dayLog(L()); st.nw = Math.max(0, st.nw - 5); S = null; FL.go('vnew'); };
  const topicPick = (lang) => {
    const ts = VB.topics(lang);
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>주제 고르기</h1><div class="decks">${ts.map((t) => { const st = VB.deckStat(lang, VB.deck(lang, 'topic:' + t.id));
      return `<a class="deck-row" href="#/vnew/topic/topic:${t.id}"><div class="grow"><b>${esc(t.title)}</b><div class="small mute">S${t.ulv} · ${t.n}개 · 익힘 ${st.learned}</div></div>${UI.bar(st.learned, st.n)}</a>`; }).join('')}</div></section>`;
  };
  const card = () => {
    const lang = L();
    if (S.i >= S.list.length) {
      if (S.again.length) { S.list = S.list.concat(S.again.map((x) => ({ id: x.id, m: x.m }))); S.again = []; prep(); return card(); }
      const k = S.kind; S = null;
      return `<section class="page"><div class="center"><h2>${k === 'new' ? '새 항목을 익혔어요' : '복습 끝!'}</h2><p>${k === 'new' ? '내일부터 잊기 직전에 다시 나와요.' : '다음 복습: ' + nextDue(lang)}</p>
        <div class="row center"><a class="btn" href="#/vocab">어휘 탭</a><a class="btn ghost" href="#/today">오늘</a></div></div></section>`;
    }
    const x = S.list[S.i], it = x.it; if (!it) { S.i++; prep(); return card(); }
    const done = S.ans != null || S.shown;
    let body = '';
    const kindB = `<span class="kind">${esc(VB.SUBS[it.kind] || '')}${x.m === 'p' ? ' · 산출' : x.intro ? ' · 새 항목' : ''}</span>`;
    if (x.pr === 'intro') body = detail(lang, it, true) + `<button class="btn wide" data-a="vnext">알겠어요</button>`;
    else if (x.pr === 'mean' || x.pr === 'hear') {
      body = `${kindB}${x.pr === 'hear' ? `<div class="qaudio"><button class="btn big-spk" data-a="say" data-t="${esc(it.t)}">${UI.I.spk} 듣기</button></div>` : `<div class="vterm lk">${T(it.t)}${UI.spk(it.t)}</div>${UI.rd(it.r)}`}
        <div class="choices">${x.ch.map((c, i) => `<button class="choice ${done ? (c === it.k ? 'ok' : S.ans === i ? 'no' : 'dim') : ''}" data-a="vpick" data-i="${i}" ${done ? 'disabled' : ''}>${esc(c)}</button>`).join('')}</div>`;
    } else if (x.pr === 'word') {
      body = `${kindB}<div class="vmean">${esc(it.k)}</div><div class="choices">${x.ch.map((c, i) => `<button class="choice ${done ? (c === it.t ? 'ok' : S.ans === i ? 'no' : 'dim') : ''}" data-a="vpick" data-i="${i}" ${done ? 'disabled' : ''}>${T(c)}</button>`).join('')}</div>`;
    } else if (x.pr === 'flip') {
      body = `${kindB}<div class="vterm lk">${T(it.t)}${UI.spk(it.t)}</div>${UI.rd(it.r)}${done ? '' : `<p class="small mute">뜻을 떠올린 뒤 확인하세요.</p><button class="btn wide" data-a="vshow">뜻 보기</button>`}`;
    } else if (x.pr === 'type' || x.pr === 'cloze' || x.pr === 'dict') {
      body = `${kindB}${x.pr === 'dict' ? `<div class="qaudio"><button class="btn big-spk" data-a="say" data-t="${esc(it.t)}">${UI.I.spk} 듣기</button></div>` : x.pr === 'cloze' ? `<div class="cloze lk">${T(x.cz.pre)}<span class="gap">${done ? T(x.cz.ans) : '____'}</span>${T(x.cz.post)}</div><div class="ko">${esc(it.exk)}</div><div class="small mute">뜻: ${esc(it.k)}</div>` : `<div class="vmean">${esc(it.k)}</div>`}
        ${done ? '' : `<div class="row"><input id="vin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-enter="vtype" lang="${LL.courses[lang].tts}" placeholder="${x.pr === 'dict' ? '들은 말을 쓰세요' : '직접 쓰세요'}"><button class="btn" data-a="vtype">확인</button></div><button class="link small" data-a="vgiveup">모르겠어요</button>`}`;
    } else if (x.pr === 'say') {
      body = `${kindB}<div class="vmean">${esc(it.k)}</div>${done ? '' : `<p class="small mute">외국어로 말해 보세요.</p><div class="row"><button class="btn" data-a="vsay">${UI.I.mic} 말하기</button><button class="btn ghost" data-a="vshow">답 보기</button></div>`}`;
    }
    if (done && x.pr !== 'intro') body += result(lang, x);
    return `<div class="run"><div class="runhead"><a class="ib" href="#/vocab" aria-label="그만">${UI.I.back}</a><div class="grow">${UI.bar(S.i, S.list.length)}</div><span class="small mute">${S.list.length - S.i}</span></div><div class="qcard vcard">${body}</div></div>`;
  };
  const detail = (lang, it, big) => {
    const exs = VB.examples(lang, it, 3);
    return `<div class="vdetail lk"><div class="vterm ${big ? '' : 'sm'}">${T(it.t)}${UI.spk(it.t)}${UI.spk(it.t, true)}</div>${UI.rd(it.r)}<div class="vmean">${esc(it.k)}</div>
      <div class="small mute">${esc(VB.SUBS[it.kind] || '')}${it.topic ? ' · ' + esc(it.topic) : ''}${it.unit ? ' · 유닛 ' + esc(it.unit) : ''}</div>
      ${exs.map((e) => `<div class="ex" data-sent="${esc(LL.plain(e.t, lang))}">${T(e.t)} ${UI.spk(e.t)}<div class="mute small">${esc(e.k)}</div></div>`).join('')}</div>`;
  };
  const result = (lang, x) => {
    const it = x.it, g = S.sug || 3, pv = FL.fsrs.preview(x.c && x.c.st ? x.c : null);
    const names = ['모름', '어려움', '앎', '쉬움'];
    return `<div class="fb ${S.lastOk === false ? 'no' : S.lastOk ? 'ok' : ''}">${S.lastOk === false ? '<b>아쉬워요</b>' : S.lastOk ? '<b>맞았어요</b>' : ''}${S.lastIn && S.lastOk === false ? UI.diffHtml(S.lastIn, ansOf(lang, it), lang) : ''}${S.note ? `<div class="small">${esc(S.note)}</div>` : ''}</div>
      ${detail(lang, it)}
      <div class="grades">${names.map((n, i) => `<button class="grade g${i + 1} ${g === i + 1 ? 'sug' : ''}" data-a="vgrade" data-g="${i + 1}"><b>${n}</b><span>${pv[i]}</span></button>`).join('')}</div>
      <p class="small mute center">자동 판정이 틀렸으면 다른 버튼을 누르세요.</p>`;
  };
  const settle = (ok, input, note) => { const ms = Date.now() - S.t0; S.lastOk = ok; S.lastIn = input || ''; S.note = note || ''; S.ans = S.ans == null ? -1 : S.ans; S.sug = !ok ? 1 : note ? 2 : ms < 2500 && S.list[S.i].pr !== 'type' ? 4 : 3; if (ok) LL.say(S.list[S.i].it.t); FL.route(true); };
  A.vpick = (e) => { const x = S.list[S.i], i = +e.dataset.i; S.ans = i; settle(x.ch[i] === (x.pr === 'word' ? x.it.t : x.it.k)); };
  A.vshow = () => { S.shown = true; S.sug = 3; S.lastOk = null; FL.route(true); };
  A.vtype = () => { const x = S.list[S.i], v = ($('#vin') || {}).value || ''; if (!v.trim()) return; const target = x.pr === 'cloze' ? x.cz.ans : ansOf(L(), x.it); const r = LL.check(v, target, L()); settle(r > 0, v, r === 1 ? '부호 표기만 달라요' : ''); if (r === 0) FL.addErr('어휘 쓰기', v, target, 'vocab'); };
  A.vgiveup = () => settle(false, '');
  A.vsay = (e) => { const x = S.list[S.i]; e.disabled = true; e.textContent = '듣는 중…'; UI.hear(L()).then((alts) => { const b = alts.map((a) => [LL.sim(a, ansOf(L(), x.it)), a]).sort((a, b) => b[0] - a[0])[0]; settle(b[0] >= 0.8, b[1], b[0] >= 0.8 ? '' : '인식: ' + b[1]); }).catch((er) => { UI.toast(er.message); e.disabled = false; e.innerHTML = UI.I.mic + ' 다시'; }); };
  A.vgrade = (e) => {
    const lang = L(), x = S.list[S.i], g = +e.dataset.g, n = VB.grade(lang, x.id, x.m, g);
    S.n++; if (g > 1) S.ok++;
    if (n.due - Date.now() < 15 * 6e4) S.again.push({ id: x.id, m: x.m });
    S.i++; prep(); FL.route();
  };
  A.vnext = () => { S.i++; prep(); FL.route(); };
  const prevKey = FL.onKey;
  FL.onKey = (ev) => {
    if (/^#\/(vrev|vnew)/.test(location.hash) && S && S.list[S.i]) {
      const x = S.list[S.i], done = S.ans != null || S.shown;
      if (x.pr === 'intro' && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); A.vnext(); return; }
      if (!done && x.ch && /^[1-4]$/.test(ev.key)) { const b = document.querySelector(`.choice[data-i="${+ev.key - 1}"]`); if (b) b.click(); return; }
      if (!done && x.pr === 'flip' && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); A.vshow(); return; }
      if (done && /^[1-4]$/.test(ev.key)) { const b = document.querySelector(`.grade[data-g="${ev.key}"]`); if (b) b.click(); return; }
      if (done && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); const b = document.querySelector('.grade.sug'); if (b) b.click(); }
      return;
    }
    if (prevKey) prevKey(ev);
  };

  /* ---------- 덱 ---------- */
  const deckRow = (lang, key, sub) => { const items = VB.deck(lang, key), st = VB.deckStat(lang, items); if (!items.length) return '';
    return `<a class="deck-row" href="#/deck/${encodeURIComponent(key)}"><div class="grow"><b>${esc(deckName(key))}</b><div class="small mute">${sub ? esc(sub) + ' · ' : ''}${st.n}개 · 익힘 ${st.learned}${st.due ? ` · 복습 ${st.due}` : ''}</div></div><div class="w6">${UI.bar(st.learned, st.n)}</div></a>`; };
  V.decks = () => {
    const lang = L(), us = U.list(lang);
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>덱</h1>
      <h3>공식 덱 · 코스</h3><div class="decks">${FL.LEVELS.map((x, i) => deckRow(lang, 'lv:' + i, FL.LEVELS[i][2])).join('')}</div>
      <details class="card"><summary>유닛별 덱 (${us.length})</summary><div class="decks">${us.map((u) => deckRow(lang, 'unit:' + u.id)).join('')}</div></details>
      <h3>빈도·주제</h3><div class="decks">${deckRow(lang, 'freq', '자주 쓰는 순서')}${VB.topics(lang).slice(0, 60).map((t) => deckRow(lang, 'topic:' + t.id, 'S' + t.ulv)).join('')}</div>
      <h3>구문</h3><div class="decks">${deckRow(lang, 'phrases')}${deckRow(lang, 'words')}</div>
      <h3>내 덱</h3><div class="decks">${deckRow(lang, 'mine') || '<p class="small mute">읽다가 단어를 눌러 저장하거나 CSV로 가져오면 여기에 모여요.</p>'}</div>
      <p class="small mute">공유 덱은 서버가 필요해 아직 없어요. 대신 CSV로 덱을 주고받을 수 있어요(내 단어).</p></section>`;
  };
  let hide = '';
  V.deck = (keyE) => {
    const lang = L(), key = decodeURIComponent(keyE), items = VB.deck(lang, key), st = VB.deckStat(lang, items), cs = VB.cards(lang);
    const dot = (it) => { const c = cs[it.id + '#r']; return !c ? 'd0' : !c.st ? 'dq' : c.s >= 21 ? 'd3' : c.s >= 4 ? 'd2' : 'd1'; };
    return `<section class="page"><a class="crumb" href="#/decks">${UI.I.back} 덱</a><h1>${esc(deckName(key))}</h1>
      <p class="small mute">${st.n}개 · 익힘 ${st.learned} · 오래 기억 ${st.mature} · 복습 ${st.due}</p>
      <div class="row"><a class="btn" href="#/vnew/deck/${encodeURIComponent(key)}">이 덱에서 새로 배우기</a>${st.due ? `<a class="btn ghost" href="#/vrev/${encodeURIComponent(key)}">이 덱 복습</a>` : ''}<button class="btn ghost" data-a="vqall" data-k="${esc(key)}">전부 대기에 넣기</button></div>
      <div class="row tools"><span class="small mute">가리기</span>${[['', '없음'], ['t', '외국어'], ['k', '뜻']].map(([k, n]) => `<button class="chip ${hide === k ? 'on' : ''}" data-a="vhide" data-h="${k}">${n}</button>`).join('')}</div>
      <div class="vlist lk ${hide ? 'hide-' + hide : ''}">${items.slice(0, 400).map((it) => `<div class="vrow" data-sent="${esc(LL.plain(it.ex || it.t, lang))}"><i class="dot ${dot(it)}"></i>${UI.spk(it.t)}<div class="grow"><span class="term">${T(it.t)}</span>${UI.rd(it.r)}<div class="ko">${esc(it.k)}</div></div><span class="kind">${esc(VB.SUBS[it.kind])}</span></div>`).join('')}</div>
      ${items.length > 400 ? `<p class="small mute">처음 400개만 보여요.</p>` : ''}
      <p class="small mute"><i class="dot d0"></i>처음 <i class="dot dq"></i>대기 <i class="dot d1"></i>익히는 중 <i class="dot d2"></i>익힘 <i class="dot d3"></i>오래 기억</p></section>`;
  };
  A.vhide = (e) => { hide = e.dataset.h; FL.route(true); };
  A.vqall = (e) => { const n = VB.queue(L(), VB.deck(L(), e.dataset.k)); UI.toast(`새 카드 대기에 ${n}개 넣었어요.`); FL.route(true); };
  V.phr = () => {
    const lang = L(), subs = ['col', 'pv', 'fix', 'pat', 'idiom', 'dm'];
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>구문</h1><p class="small mute">말은 낱말보다 덩어리로 기억할 때 빨리 나와요. 유형별로 골라 익히세요.</p>
      <div class="decks">${subs.map((s) => deckRow(lang, 'sub:' + s)).join('')}</div></section>`;
  };

  /* ---------- 사전 ---------- */
  let dq = '';
  V.dict = () => {
    const lang = L(), q = dq.trim().toLowerCase();
    let res = [];
    if (q) { const all = VB.index(lang).all, pq = LL.plain(q, lang); res = all.filter((it) => LL.plain(it.t, lang).toLowerCase().includes(pq) || (lang === 'ja' && LL.kana(it.t).includes(q)) || (it.r && it.r.toLowerCase().replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, (c) => 'aaaaeeeeiiiioooouuuuuuuuu'['āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü'.indexOf(c)]).includes(q)) || it.k.includes(q));
      res.sort((a, b) => (LL.plain(a.t, lang).toLowerCase() === pq ? -1 : 0) - (LL.plain(b.t, lang).toLowerCase() === pq ? -1 : 0) || a.t.length - b.t.length); }
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>사전</h1>
      <div class="row"><input type="search" id="dq" value="${esc(dq)}" placeholder="외국어·병음·한국어 뜻으로 찾기" data-enter="dsearch" lang="${LL.courses[lang].tts}"><button class="btn" data-a="dsearch">찾기</button>${UI.hasSR() ? `<button class="btn ghost" data-a="dvoice" aria-label="음성 검색">${UI.I.mic}</button>` : ''}</div>
      ${q ? `<p class="small mute">${res.length}개</p>` : `<p class="small mute">앱 전체 표제어 ${VB.index(lang).all.length}개에서 찾아요.</p>`}
      <div class="vlist lk">${res.slice(0, 80).map((it) => `<div class="vrow" data-a="dopen" data-id="${esc(it.id)}">${UI.spk(it.t)}<div class="grow"><span class="term">${T(it.t)}</span>${UI.rd(it.r)}<div class="ko">${esc(it.k)}</div></div><span class="kind">${VB.known(lang, it.id) ? '익히는 중' : ''}</span></div>`).join('')}</div></section>`;
  };
  A.dsearch = () => { dq = ($('#dq') || {}).value || ''; FL.route(true); setTimeout(() => { const i = $('#dq'); if (i) i.focus(); }, 20); };
  A.dvoice = () => UI.hear(L()).then((a) => { dq = a[0]; FL.route(true); }).catch((e) => UI.toast(e.message));
  A.dopen = (e, ev) => { if (ev.target.closest('.spk')) return; const lang = L(), it = VB.item(lang, e.dataset.id); if (!it) return;
    UI.sheet(`${detail(lang, it, true)}<div class="row">${VB.known(lang, it.id) ? '<span class="small mute">어휘 탭에 있어요</span>' : `<button class="btn" data-a="dqueue" data-id="${esc(it.id)}">어휘 탭에 넣기</button>`}<button class="btn ghost" data-a="closeSheet">닫기</button></div>`); };
  A.dqueue = (e) => { VB.queue(L(), [{ id: e.dataset.id }]); UI.closeSheet(); UI.toast('새 카드 대기에 넣었어요.'); };

  /* ---------- 약점 ---------- */
  V.weak = () => {
    const lang = L(), cs = VB.cards(lang);
    const hard = Object.keys(cs).filter((k) => cs[k].st && (cs[k].lapses >= 3 || FL.ls().leech[k])).map((k) => ({ k, c: cs[k], it: VB.item(lang, k.split('#')[0]) })).filter((x) => x.it).sort((a, b) => b.c.lapses - a.c.lapses);
    const errs = FL.ls().errs.filter((e) => /어휘/.test(e.tag)).slice(-20).reverse();
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>약점</h1>
      <p class="small mute">세 번 이상 잊은 카드예요. 여덟 번 넘게 잊은 카드는 새 예문으로 다시 가르쳐요.</p>
      ${hard.length ? `<button class="btn" data-a="weakgo">약점만 다시 익히기 (${Math.min(30, hard.length)})</button>` : '<p>아직 약점 카드가 없어요.</p>'}
      <div class="vlist lk">${hard.slice(0, 60).map((x) => `<div class="vrow" data-a="dopen" data-id="${esc(x.it.id)}">${UI.spk(x.it.t)}<div class="grow"><span class="term">${T(x.it.t)}</span><div class="ko">${esc(x.it.k)}</div></div><span class="small ${x.c.lapses >= 8 ? 'noc' : 'mute'}">${x.c.lapses}번 잊음${x.k.endsWith('#p') ? ' · 산출' : ''}</span></div>`).join('')}</div>
      ${errs.length ? `<h3>최근 틀린 답</h3><div class="errs">${errs.map((e) => `<div class="err"><s>${esc(e.wrong || '(모름)')}</s> → ${T(e.right)}</div>`).join('')}</div>` : ''}</section>`;
  };
  A.weakgo = () => { const lang = L(), cs = VB.cards(lang); const ks = Object.keys(cs).filter((k) => cs[k].st && (cs[k].lapses >= 3 || FL.ls().leech[k])).sort((a, b) => cs[b].lapses - cs[a].lapses).slice(0, 30);
    S = { kind: 'rev', deck: 'weak', list: ks.map((k) => { const [id, m] = k.split('#'); return { id, m, intro: cs[k].lapses >= 8 ? 1 : 0 }; }).flatMap((x) => (x.intro ? [x, { id: x.id, m: x.m }] : [x])), i: 0, n: 0, ok: 0, again: [] };
    prep(); FL.go('vrev/weak'); };

  /* ---------- 게임 ---------- */
  let G = null;
  const gamePool = (lang) => { const cs = VB.cards(lang); let p = Object.keys(cs).filter((k) => k.endsWith('#r') && cs[k].st).map((k) => VB.item(lang, k.slice(0, -2))).filter(Boolean);
    if (p.length < 12) p = p.concat(VB.deck(lang, 'lv:' + U.levelOf(lang)).slice(0, 60)); return LL.shuffle(p.filter((it) => it.k && it.k.length < 40)); };
  V.game = (kind) => {
    const lang = L();
    if (!kind) return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>게임</h1><p class="small mute">익히고 있는 단어로 가볍게 놀아요. 복습 일정에는 영향을 주지 않아요.</p>
      <div class="menu-grid"><a class="mcard" href="#/game/match"><b>짝 맞추기</b><span class="small mute">외국어와 뜻 6쌍</span></a><a class="mcard" href="#/game/speed"><b>속도전</b><span class="small mute">60초 동안 뜻 고르기</span></a>${LL.hasTTS() ? '<a class="mcard" href="#/game/hear"><b>듣고 고르기</b><span class="small mute">소리를 듣고 단어 고르기</span></a>' : ''}</div></section>`;
    if (!G || G.kind !== kind || G.over) {
      const pool = gamePool(lang); if (pool.length < 6) return `<section class="page"><p>단어를 조금 더 배운 뒤에 해 보세요.</p></section>`;
      G = { kind, pool, score: 0, n: 0, t0: Date.now(), sel: null, gone: new Set() };
      if (kind === 'match') { G.set = pool.slice(0, 6); G.left = LL.shuffle(G.set.map((it) => it.id)); G.right = LL.shuffle(G.set.map((it) => it.id)); }
      else gNext(lang);
    }
    if (kind === 'match') {
      const fin = G.gone.size === 6; if (fin && !G.over) { G.over = 1; G.sec = Math.round((Date.now() - G.t0) / 1000); }
      return `<section class="page"><a class="crumb" href="#/game">${UI.I.back} 게임</a><h1>짝 맞추기</h1>${fin ? `<div class="center"><div class="score ok">${G.sec}<small>초</small></div><p>실수 ${G.n}번</p><a class="btn" href="#/game/match" data-a="gagain">한 판 더</a></div>` : ''}
        <div class="match"><div class="col">${G.left.map((id) => { const it = VB.item(lang, id); return `<button class="tile ${G.gone.has(id) ? 'gone' : ''} ${G.sel === 'L' + id ? 'on' : ''}" data-a="gtile" data-s="L" data-id="${esc(id)}" ${G.gone.has(id) ? 'disabled' : ''}>${T(it.t)}</button>`; }).join('')}</div>
        <div class="col">${G.right.map((id) => { const it = VB.item(lang, id); return `<button class="tile ${G.gone.has(id) ? 'gone' : ''} ${G.sel === 'R' + id ? 'on' : ''}" data-a="gtile" data-s="R" data-id="${esc(id)}" ${G.gone.has(id) ? 'disabled' : ''}>${esc(it.k)}</button>`; }).join('')}</div></div></section>`;
    }
    const left = Math.max(0, 60 - Math.round((Date.now() - G.t0) / 1000));
    if (left <= 0 || G.over) { G.over = 1; return `<section class="page"><a class="crumb" href="#/game">${UI.I.back} 게임</a><div class="center"><h2>끝!</h2><div class="score ok">${G.score}<small>점</small></div><p>${G.n}문제 중 ${G.score}개</p><a class="btn" href="#/game/${kind}" data-a="gagain">한 판 더</a></div></section>`; }
    if (!G.timer) G.timer = setInterval(() => { if (!/^#\/game\/(speed|hear)/.test(location.hash)) { clearInterval(G.timer); G.timer = null; return; } const el = $('#gt'); const l = Math.max(0, 60 - Math.round((Date.now() - G.t0) / 1000)); if (el) el.textContent = l; if (l <= 0) { clearInterval(G.timer); G.timer = null; FL.route(); } }, 1000);
    const it = G.cur;
    return `<section class="page"><a class="crumb" href="#/game">${UI.I.back} 게임</a><div class="row between"><b>${kind === 'speed' ? '속도전' : '듣고 고르기'}</b><span class="gtime"><b id="gt">${left}</b>초 · ${G.score}점</span></div>
      <div class="qcard">${kind === 'speed' ? `<div class="vterm lk">${T(it.t)}</div>` : `<div class="qaudio"><button class="btn big-spk" data-a="say" data-t="${esc(it.t)}">${UI.I.spk} 다시 듣기</button></div>`}
      <div class="choices">${G.ch.map((c, i) => `<button class="choice" data-a="gpick" data-i="${i}">${kind === 'speed' ? esc(c) : T(c)}</button>`).join('')}</div></div></section>`;
  };
  const gNext = (lang) => { const it = G.pool[G.n % G.pool.length]; G.cur = it; G.ch = G.kind === 'speed' ? LL.shuffle([it.k].concat(VB.distract(lang, it, 'k', 3))) : LL.shuffle([it.t].concat(VB.distract(lang, it, 't', 3))); if (G.kind === 'hear') setTimeout(() => LL.say(it.t), 150); };
  A.gpick = (e) => { const lang = L(), c = G.ch[+e.dataset.i], ok = c === (G.kind === 'speed' ? G.cur.k : G.cur.t); G.n++; if (ok) G.score++; FL.answer(G.kind === 'speed' ? '어휘' : '듣기', ok); e.classList.add(ok ? 'ok' : 'no'); setTimeout(() => { gNext(lang); FL.route(true); }, ok ? 180 : 600); };
  A.gtile = (e) => { const s = e.dataset.s, id = e.dataset.id;
    if (!G.sel || G.sel[0] === s) { G.sel = s + id; FL.route(true); return; }
    const other = G.sel.slice(1); G.sel = null;
    if (other === id) { G.gone.add(id); LL.say(VB.item(L(), id).t); } else { G.n++; UI.toast('짝이 아니에요'); }
    FL.route(true); };
  A.gagain = () => { G = null; };

  /* ---------- 통계 ---------- */
  V.vstats = () => {
    const lang = L(), cs = VB.cards(lang), now = Date.now(); const c = { q: 0, l: 0, r: 0, m: 0 }; let rs = 0, rn = 0;
    Object.values(cs).forEach((x) => { if (!x.st) c.q++; else if (x.st === 1 || x.st === 3) c.l++; else if (x.s >= 21) c.m++; else c.r++; if (x.st === 2) { rs += FL.fsrs.R(x, now); rn++; } });
    const fc = FL.fsrs.forecast(cs, 14), mx = Math.max(1, ...fc), est = VB.estimate(lang), log = FL.ls().log;
    const days = []; for (let i = 29; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const e = log[LL.dkey(d)] || {}; days.push([(e.rv || 0), (e.nw || 0)]); }
    const mx2 = Math.max(1, ...days.map((d) => d[0] + d[1]));
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>어휘 통계</h1>
      <div class="kpis"><div><b>${rn ? Math.round((rs / rn) * 100) : '-'}%</b><span>지금 기억 확률(평균)</span></div><div><b>${est.words}</b><span>예상 기억 단어</span></div><div><b>${est.phrases}</b><span>예상 기억 구문</span></div></div>
      <div class="kpis"><div><b>${c.q}</b><span>대기</span></div><div><b>${c.l}</b><span>익히는 중</span></div><div><b>${c.r}</b><span>복습</span></div><div><b>${c.m}</b><span>오래 기억(21일+)</span></div></div>
      <h3>앞으로 14일 복습 예보</h3><div class="bars">${fc.map((n, i) => `<div class="b" title="${n}"><i style="height:${Math.round((n / mx) * 100)}%"></i><span>${i === 0 ? '오늘' : i}</span></div>`).join('')}</div>
      <h3>지난 30일</h3><div class="bars thin">${days.map(([r, n]) => `<div class="b"><i style="height:${Math.round(((r + n) / mx2) * 100)}%"></i><em style="height:${Math.round((n / mx2) * 100)}%"></em></div>`).join('')}</div><p class="small mute">진한 부분: 새 카드 · 연한 부분: 복습</p>
      <div class="card"><h3>복습 설정</h3>
        <label class="row between">하루 새 카드 <select data-c="setNew">${[5, 10, 15, 20, 30].map((n) => `<option ${FL.S.set.newCap === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="row between">목표 기억률 <select data-c="setRet">${[0.8, 0.85, 0.9, 0.95].map((n) => `<option value="${n}" ${FL.S.set.retention === n ? 'selected' : ''}>${Math.round(n * 100)}%</option>`).join('')}</select></label>
        <p class="small mute">목표 기억률을 높이면 더 자주 복습해요. 90%가 보통 가장 효율적이에요.</p></div></section>`;
  };
  A.setNew = (e) => { FL.S.set.newCap = +e.value; FL.save(); };
  A.setRet = (e) => { FL.S.set.retention = +e.value; FL.save(); };

  /* ---------- 오디오 복습 ---------- */
  let AU = null;
  V.vaudio = () => {
    const lang = L(), due = VB.dueList(lang).filter((d) => d.m === 'r'), cs = VB.cards(lang);
    const pool = due.length ? due.map((d) => d.id) : Object.keys(cs).filter((k) => k.endsWith('#r') && cs[k].st).sort((a, b) => FL.fsrs.R(cs[a]) - FL.fsrs.R(cs[b])).slice(0, 40).map((k) => k.slice(0, -2));
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>오디오 복습</h1>
      <p class="small mute">단어 → (잠시 멈춤) → 뜻 → 예문 순서로 읽어 줘요. 걸으면서 들을 때 좋아요. 화면이 꺼지면 브라우저에 따라 멈출 수 있어요. 채점은 하지 않아요.</p>
      ${LL.hasTTS() ? '' : '<p class="note">이 기기에는 음성 합성이 없어요.</p>'}
      <p>${pool.length}개 ${due.length ? '(오늘 복습 대상)' : '(기억이 약해진 순)'}</p>
      <div class="row"><button class="btn" data-a="aplay" data-ids="${esc(JSON.stringify(pool))}">${UI.I.play} ${AU ? '다시 시작' : '시작'}</button><button class="btn ghost" data-a="astop">${UI.I.stop} 멈춤</button></div>
      <div id="anow" class="qcard center lk" style="min-height:140px"></div></section>`;
  };
  A.aplay = (e) => { const lang = L(), ids = JSON.parse(e.dataset.ids); AU = { ids, i: 0, run: Date.now() }; const id0 = AU.run;
    const step = () => { if (!AU || AU.run !== id0 || AU.i >= ids.length) return; const it = VB.item(lang, ids[AU.i++]); const box = $('#anow'); if (!it) { step(); return; }
      if (box) box.innerHTML = `<div class="vterm">${T(it.t)}</div>${UI.rd(it.r)}<div class="vmean dim0">${esc(it.k)}</div>`;
      LL.say(it.t, lang, 1, () => setTimeout(() => { if (!AU || AU.run !== id0) return; const m = $('#anow .vmean'); if (m) m.classList.remove('dim0');
        UI.sayKo(it.k.replace(/\(.*?\)/g, ''), () => setTimeout(() => { if (!AU || AU.run !== id0) return; if (it.ex) LL.say(it.ex, lang, 1, () => setTimeout(step, 900)); else setTimeout(step, 700); }, 400)); }, 2200)); };
    step(); };
  A.astop = () => { AU = null; UI.stopAll(); };

  /* ---------- 내 단어 ---------- */
  V.mine = () => {
    const lang = L(), m = FL.ls().mine.slice().reverse();
    return `<section class="page"><a class="crumb" href="#/vocab">${UI.I.back} 어휘</a><h1>내 단어</h1>
      <div class="card"><h3>직접 넣기</h3><input id="mt" placeholder="외국어" lang="${LL.courses[lang].tts}"><input id="mk" placeholder="뜻"><input id="me" placeholder="예문(선택)" lang="${LL.courses[lang].tts}"><button class="btn" data-a="mineadd">넣기</button></div>
      <div class="card"><h3>CSV·Anki 가져오기</h3><p class="small mute">한 줄에 <code>외국어,뜻,예문,예문 뜻</code>. 탭으로 나눈 Anki 내보내기도 돼요.</p><textarea id="mcsv" rows="4" placeholder="apple,사과"></textarea>
        <div class="row"><input type="file" id="mfile" accept=".csv,.txt,.tsv" data-c="minefile"><button class="btn" data-a="mineimp">가져오기</button></div></div>
      <div class="card"><h3>내보내기</h3><div class="row"><button class="btn ghost" data-a="mineexp" data-w="mine">내 단어 CSV</button><button class="btn ghost" data-a="mineexp" data-w="all">익히는 모든 카드 CSV</button></div></div>
      <div class="vlist lk">${m.map((x) => `<div class="vrow" data-sent="${esc(x.ex || x.t)}">${UI.spk(x.t)}<div class="grow"><span class="term">${T(x.t)}</span><div class="ko">${esc(x.k)}</div>${x.ex ? `<div class="ex small">${T(x.ex)}</div>` : ''}</div><button class="ib" data-a="minedel" data-id="${x.id}" aria-label="지우기">✕</button></div>`).join('')}</div></section>`;
  };
  A.mineadd = () => { const t = $('#mt').value.trim(), k = $('#mk').value.trim(); if (!t || !k) { UI.toast('외국어와 뜻을 모두 적어 주세요.'); return; } VB.addMine(L(), { t, k, ex: $('#me').value.trim() }); UI.toast('넣었어요.'); FL.route(true); };
  A.minefile = (e) => { const f = e.files[0]; if (!f) return; f.text().then((s) => { $('#mcsv').value = s; }); };
  A.mineimp = () => { const rows = VB.parseCsv($('#mcsv').value || ''); let n = 0; const lang = L(), st = FL.ls(lang);
    rows.forEach((r) => { if (r[0] && r[1]) { const id = Date.now().toString(36) + (n++).toString(36); st.mine.push({ id, t: r[0].trim(), k: r[1].trim(), ex: (r[2] || '').trim(), exk: (r[3] || '').trim(), src: 'csv', at: Date.now() }); } });
    VB.reset(lang); VB.queue(lang, st.mine.slice(-n).map((m) => ({ id: 'M:' + m.id }))); FL.save(); UI.toast(`${n}개 가져왔어요.`); FL.route(true); };
  A.minedel = (e) => { const lang = L(), st = FL.ls(lang); st.mine = st.mine.filter((m) => m.id !== e.dataset.id); delete st.cards['M:' + e.dataset.id + '#r']; delete st.cards['M:' + e.dataset.id + '#p']; VB.reset(lang); FL.save(); FL.route(true); };
  A.mineexp = (e) => { const lang = L(); let rows;
    if (e.dataset.w === 'mine') rows = [['term', 'meaning', 'example', 'example_meaning']].concat(FL.ls().mine.map((m) => [m.t, m.k, m.ex, m.exk]));
    else { const cs = VB.cards(lang); rows = [['term', 'meaning', 'example', 'example_meaning', 'kind', 'card', 'stability_days', 'due']].concat(Object.keys(cs).filter((k) => cs[k].st).map((k) => { const [id, m] = k.split('#'), it = VB.item(lang, id) || {}; return [LL.plain(it.t || '', lang), it.k, it.ex, it.exk, VB.SUBS[it.kind], m === 'r' ? '이해' : '산출', (cs[k].s || 0).toFixed(1), new Date(cs[k].due).toISOString().slice(0, 10)]; })); }
    const b = new Blob(['\ufeff' + VB.csv(rows)], { type: 'text/csv' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `외국어학습-${lang}-${e.dataset.w}.csv`; a.click(); };
})();
