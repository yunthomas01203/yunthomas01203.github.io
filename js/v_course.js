/* 외국어학습 — 코스: 단계 지도, 단계, 유닛, 10레슨, 관문, 승급 시험, 과 보기 */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL, UI = FL.UI, U = window.U, V = FL.views, A = FL.acts, Q = FL.Q;
  const { $, esc, T } = UI;
  const L = () => FL.S.lang;
  const lvTag = (lv) => `<span class="lvtag lv${lv}">S${lv}</span>`;

  /* ---------- 단계 지도 ---------- */
  V.course = () => {
    const lang = L(), cur = U.levelOf(lang), st = FL.ls();
    const rows = FL.LEVELS.map(([id, name, cefr, can], lv) => {
      const us = U.byLevel(lang, lv), done = U.lvDone(lang, lv), t = st.test['S' + lv];
      const state = done === us.length && us.length ? 'is-done' : lv === cur ? 'is-cur' : lv < cur ? 'is-past' : '';
      return `<a class="rung ${state}" href="#/level/${lv}"><div class="rung-n">${id}</div><div class="grow"><div class="rung-t">${esc(name)} <span class="mute small">${esc(cefr)}</span></div>
        <div class="small mute">${esc(can)}</div>${UI.bar(done, us.length)}<div class="small">${done}/${us.length} 유닛${t ? (t.pass ? ' · 승급 시험 통과' : ' · 승급 시험 ' + t.best + '%') : ''}</div></div></a>`;
    }).join('');
    return `<section class="page"><h1>코스</h1><p class="mute">${esc(FL.KO[lang])} · 10단계 130유닛. 유닛은 처음 보는 상황에서 과제를 해내야 통과해요.</p>
      <div class="intro small">${UI.md(U.intro(lang), lang)}</div>
      <div class="ladder">${rows}</div>
      <div class="row"><a class="btn ghost" href="#/place">배치고사로 시작 단계 찾기</a></div></section>`;
  };

  /* ---------- 단계 ---------- */
  V.level = (lvS) => {
    const lang = L(), lv = +lvS, [id, name, cefr, can] = FL.LEVELS[lv], us = U.byLevel(lang, lv), st = FL.ls(), t = st.test['S' + lv];
    const next = us.find((u) => !U.done(lang, u.id));
    const list = us.map((u) => { const p = U.progress(lang, u.id), d = U.done(lang, u.id);
      return `<a class="unit-row ${d ? 'is-done' : next === u ? 'is-next' : ''}" href="#/unit/${u.id}"><span class="un">${String(u.n).padStart(2, '0')}</span><div class="grow"><div class="ut">${esc(u.title)}</div>
        <div class="small mute">${esc(u.form || '')}${u.task ? ' → ' + esc(u.task) : ''}</div></div><span class="pdots">${d ? UI.I.check : p ? `${p}/10` : ''}</span></a>`; }).join('');
    const allCan = us.flatMap((u) => u.can.map((c) => [u.id, c]));
    return `<section class="page"><a class="crumb" href="#/course">${UI.I.back} 코스</a>
      <h1>${lvTag(lv)} ${esc(name)} <span class="mute small">${esc(cefr)}</span></h1><p>${esc(can)}</p>
      ${lv >= 7 ? '<p class="note">S7 이후는 프로젝트형이에요. 원전 읽기 → 토론 → 발표·집필 → 평가로 진행하고, 앱 밖의 실제 사용을 과제로 요구해요.</p>' : ''}
      <div class="units">${list}</div>
      <div class="card"><h3>단계 승급 시험</h3><p class="small">듣기·읽기·문법·쓰기를 각각 75% 넘어야 통과해요(평균으로 상쇄 안 됨). 통과 14일 뒤에 한 번 더 확인해요.</p>
        ${t ? `<p class="small">최근 결과: ${Object.keys(t.sc).map((k) => esc(FL.SKILLS[k]) + ' ' + t.sc[k] + '%').join(' · ')} ${t.pass ? '— 통과' : ''}${t.recheck && !t.re ? ` · 지연 확인 ${new Date(t.recheck).toLocaleDateString()}` : ''}</p>` : ''}
        <a class="btn" href="#/ltest/${lv}">${t ? '다시 보기' : '시험 보기'}</a></div>
      <details class="card"><summary>이 단계를 마치면 할 수 있는 일 (${allCan.length})</summary><ul class="cando">${allCan.map(([uid, c]) => `<li class="${U.done(lang, uid) ? 'ok' : ''}">${esc(c)}</li>`).join('')}</ul></details></section>`;
  };

  /* ---------- 유닛 ---------- */
  const avail = (lang, u, k) => {
    if (k === 'meet') return !!U.dialog(lang, u);
    if (k === 'words') return U.items(lang, u).length > 0;
    if (k === 'rule') return !!u.rule || U.lessons(lang, u).length > 0;
    if (k === 'sound') return !!u.sound || U.sents(lang, u).length > 0;
    if (k === 'listen') return !!u.listen || U.sents(lang, u).length > 0;
    if (k === 'read') return !!U.reading(lang, u);
    if (k === 'drill') return U.lessons(lang, u).some((l) => l.ex.length || l.quiz.length) || U.items(lang, u).length > 3;
    if (k === 'speak') return !!u.speak;
    if (k === 'write') return !!u.write;
    return true;
  };
  V.unit = (id) => {
    const lang = L(), u = U.get(lang, id); if (!u) return `<section class="page"><p>유닛을 찾을 수 없어요.</p></section>`;
    const p = U.peek(lang, id), list = U.list(lang), i = list.indexOf(u), prev = list[i - 1], nxt = list[i + 1];
    const steps = U.STEPS.map(([k, n, d], j) => { const ok = avail(lang, u, k), dn = p.s[k];
      return `<a class="step ${dn ? 'is-done' : ''} ${ok ? '' : 'is-empty'}" href="#/${k === 'gate' ? 'gate' : 'step'}/${id}${k === 'gate' ? '' : '/' + k}"><span class="sn">${j + 1}</span><div class="grow"><div class="st">${n}</div><div class="small mute">${ok ? esc(d) : '이 유닛엔 아직 자료가 적어요 — 건너뛰어도 돼요'}</div></div>${dn ? UI.I.check : ''}</a>`; }).join('');
    return `<section class="page"><a class="crumb" href="#/level/${u.lv}">${UI.I.back} S${u.lv} ${esc(FL.LEVELS[u.lv][1])}</a>
      <div class="uhead">${lvTag(u.lv)}<span class="mute">유닛 ${u.n}</span>${U.done(lang, id) ? '<span class="badge ok">통과</span>' : ''}</div>
      <h1>${esc(u.title)}</h1>
      ${u.form ? `<p><span class="mute small">언어형식</span> ${esc(u.form)}</p>` : ''}${u.task ? `<p><span class="mute small">산출 과제</span> ${esc(u.task)}</p>` : ''}
      ${u.can.length ? `<ul class="cando">${u.can.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      <div class="steps">${steps}</div>
      ${!U.done(lang, id) ? `<div class="card soft"><b>이미 아는 내용이면</b><p class="small">도전 시험에서 90% 이상이면 이 유닛을 건너뛸 수 있어요.</p><button class="btn ghost sm" data-a="challenge" data-u="${id}">도전 시험</button></div>` : ''}
      <div class="row between">${prev ? `<a class="btn ghost sm" href="#/unit/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${nxt ? `<a class="btn ghost sm" href="#/unit/${nxt.id}">${esc(nxt.title)} →</a>` : ''}</div></section>`;
  };
  const stepNav = (lang, u, k, extra) => {
    const i = U.STEPS.findIndex((s) => s[0] === k), nx = U.STEPS[i + 1];
    return `<div class="stepnav"><button class="btn" data-a="stepdone" data-u="${u.id}" data-k="${k}" data-n="${nx ? nx[0] : ''}">${extra || '완료하고 다음'} ${nx ? '— ' + nx[1] : ''}</button></div>`;
  };
  A.stepdone = (e) => { const lang = L(), u = e.dataset.u, n = e.dataset.n; U.stepDone(lang, u, e.dataset.k); FL.go(n === 'gate' ? 'gate/' + u : n ? 'step/' + u + '/' + n : 'unit/' + u); };
  const shell = (u, k, inner) => { const [, n, d] = U.STEPS.find((s) => s[0] === k), j = U.STEPS.findIndex((s) => s[0] === k);
    return `<section class="page"><a class="crumb" href="#/unit/${u.id}">${UI.I.back} ${esc(u.title)}</a><div class="stephead"><span class="sn big">${j + 1}</span><div><h1>${n}</h1><p class="mute small">${esc(d)}</p></div></div>${inner}</section>`; };
  const lineHtml = (x, i, lang) => `<div class="line" data-li="${i}" data-sent="${esc(LL.plain(x.t, lang))}">${x.who ? `<span class="who">${esc(x.who)}</span>` : ''}<div class="grow"><div class="lt">${T(x.t)}</div>${UI.rd(x.r)}<div class="ko">${esc(x.k)}</div></div>${UI.spk(x.t)}</div>`;
  FL.lineHtml = lineHtml;
  const linesBox = (ls, lang, hideKo) => `<div class="trwrap lk ${hideKo ? 'hide-ko' : ''}"><div class="row tools"><button class="btn sm" data-a="playall" data-list="${esc(JSON.stringify(ls.map((x) => x.t)))}">${UI.I.play} 전체 듣기</button>
    <button class="btn ghost sm ${hideKo ? '' : 'on'}" data-a="trk">뜻 ${hideKo ? '보기' : '숨기기'}</button></div>${ls.map((x, i) => lineHtml(x, i, lang)).join('')}</div>`;
  FL.linesBox = linesBox;
  A.trk = (e) => { const w = e.closest('.trwrap'); const h = w.classList.toggle('hide-ko'); e.textContent = h ? '뜻 보기' : '뜻 숨기기'; e.classList.toggle('on', !h); };

  V.step = (id, k) => {
    const lang = L(), u = U.get(lang, id); if (!u) return '';
    const f = STEP[k]; return f ? shell(u, k, f(lang, u)) : '';
  };
  const empty = (lang, u, k) => `<p class="note">이 유닛의 이 레슨은 자료를 준비하고 있어요. 지금은 건너뛰어도 돼요.</p>${stepNav(lang, u, k, '건너뛰기')}`;
  const STEP = {
    meet(lang, u) {
      const d = U.dialog(lang, u); if (!d) return empty(lang, u, 'meet');
      return `${d.scene ? `<p class="scene">${esc(d.scene)}</p>` : ''}<p class="small mute">먼저 뜻을 보지 말고 들어 보세요. 몇 번 듣고 짐작한 뒤 뜻을 확인해요. 단어를 누르면 사전이 떠요.</p>
        ${linesBox(d.lines, lang, true)}${stepNav(lang, u, 'meet')}`;
    },
    words(lang, u) {
      const items = U.items(lang, u); if (!items.length) return empty(lang, u, 'words');
      const shown = items.slice(0, 80);
      return `<p class="small mute">이 유닛의 단어·구문 ${items.length}개예요. 확인 퀴즈를 마치면 어휘 탭의 새 카드로 자동 등록돼요.</p>
        <div class="wlist lk">${shown.map((it) => `<div class="witem" data-sent="${esc(LL.plain(it.ex || it.t, lang))}"><div class="row">${UI.spk(it.t)}<div class="grow"><span class="term">${T(it.t)}</span> <span class="kind">${esc(FL.V.SUBS[(FL.V.item(lang, it.id) || {}).kind] || '')}</span>${UI.rd(it.r)}<div class="ko">${esc(it.k)}</div>
          ${it.ex ? `<div class="ex">${T(it.ex)} <span class="mute">${esc(it.exk)}</span></div>` : ''}</div></div></div>`).join('')}</div>
        ${items.length > 80 ? `<p class="small mute">나머지 ${items.length - 80}개는 어휘 탭의 유닛 덱에서 볼 수 있어요.</p>` : ''}
        <div class="stepnav"><button class="btn" data-a="wordquiz" data-u="${u.id}">확인 퀴즈 — 등록하고 다음</button></div>`;
    },
    rule(lang, u) {
      let ls = U.lessons(lang, u, ['grammar', 'confuse', 'script']);
      if (!u.rule && !ls.length) ls = U.lessons(lang, u, ['phrase', 'idiom', 'vocab', 'read']).slice(0, 3);
      if (!u.rule && !ls.length) return empty(lang, u, 'rule');
      return `${u.rule ? `<div class="body">${UI.md(u.rule, lang)}</div>` : ''}
        ${ls.length ? `<h3>이 유닛의 ${ls.some((l) => l.t === 'grammar' || l.t === 'confuse') ? '문법' : '표현'} 과 (${ls.length})</h3><p class="small mute">각 과를 펼쳐 읽어요. 예문을 먼저 보고 규칙을 짐작한 뒤 설명을 읽으면 오래 남아요.</p>
        ${ls.map((l) => `<details class="lesson-d"><summary><b>${esc(l.title)}</b><div class="small mute">${esc(l.sub || '')}</div></summary><div class="body">${lessonBody(lang, l)}</div></details>`).join('')}` : ''}
        <div class="stepnav"><button class="btn" data-a="rulequiz" data-u="${u.id}">규칙 확인 문제 — 다음</button></div>`;
    },
    sound(lang, u) {
      const s = u.sound, lines = s ? s.lines : (U.dialog(lang, u) || { lines: [] }).lines.slice(0, 6);
      const scr = u.lv === 0 ? U.lessons(lang, u, ['script']) : [];
      if (!s && !lines.length && !scr.length) return empty(lang, u, 'sound');
      return `${s && s.note ? `<div class="body">${UI.md(s.note, lang)}</div>` : ''}
        ${scr.map((l) => `<details class="lesson-d" open><summary><b>${esc(l.title)}</b></summary><div class="body">${lessonBody(lang, l)}</div></details>`).join('')}
        <h3>따라 하기</h3><p class="small mute">들어 보고(천천히도 들어 보세요) 마이크로 따라 말하면 인식 결과와 일치도를 보여 줘요. 녹음해서 원래 소리와 비교할 수도 있어요.</p>
        <div class="lk">${lines.map((x, i) => shadowRow(x, i, lang)).join('')}</div>${stepNav(lang, u, 'sound')}`;
    },
    listen(lang, u) {
      const ls = u.listen, d = ls || { scene: '', lines: U.sents(lang, u).slice(0, 8), qs: [] };
      if (!d.lines.length) return empty(lang, u, 'listen');
      return `${d.scene ? `<p class="scene">${esc(d.scene)}</p>` : ''}<p class="small mute">글을 보지 말고 두세 번 들은 뒤 문제를 풀어요. 그다음 스크립트로 확인해요.</p>
        <div class="row"><button class="btn" data-a="playall" data-list="${esc(JSON.stringify(d.lines.map((x) => x.t)))}">${UI.I.play} 듣기</button><button class="btn ghost" data-a="lqs" data-u="${u.id}">문제 풀기</button></div>
        <details class="card"><summary>스크립트 보기</summary>${linesBox(d.lines, lang, false)}</details>`;
    },
    read(lang, u) {
      const r = U.reading(lang, u); if (!r) return empty(lang, u, 'read');
      return `<h2>${esc(r.title)}</h2>${r.intro ? `<p class="scene">${esc(r.intro)}</p>` : ''}<p class="small mute">모르는 단어를 누르면 뜻이 떠요. 처음엔 뜻을 가리고 읽어 보세요.</p>
        ${linesBox(r.lines, lang, true)}${r.note ? `<div class="body">${UI.md(r.note, lang)}</div>` : ''}${r.body ? `<details class="card"><summary>해설</summary><div class="body">${UI.md(r.body, lang)}</div></details>` : ''}
        <div class="stepnav"><button class="btn" data-a="rqs" data-u="${u.id}">이해 문제 — 다음</button></div>`;
    },
    drill(lang, u) {
      const sets = (LL.drillSets ? LL.drillSets(lang) : []).slice(0, 6);
      return `<p>배정된 과의 예문과 문제로 빈칸·어순·해석·작문·받아쓰기 연습을 섞어 12문제를 만들어요.</p>
        <div class="stepnav"><button class="btn" data-a="drillgo" data-u="${u.id}">훈련 시작</button></div>
        ${sets.length ? `<h3>형태 드릴</h3><p class="small mute">활용·변화를 손에 붙이는 무한 드릴이에요(문법 탭에서도 열 수 있어요).</p><div class="chips">${sets.map((s) => `<a class="chip" href="#/drill/${s.id}">${esc(s.name)}</a>`).join('')}</div>` : ''}`;
    },
    speak(lang, u) { return FL.speakStep(lang, u) + stepNav(lang, u, 'speak'); },
    write(lang, u) { return FL.writeStep(lang, u) + stepNav(lang, u, 'write'); },
  };
  const shadowRow = (x, i, lang) => `<div class="shadow line" data-li="${i}" data-sent="${esc(LL.plain(x.t, lang))}"><div class="grow"><div class="lt">${T(x.t)}</div>${UI.rd(x.r)}<div class="ko">${esc(x.k)}</div><div class="shres small" id="sh${i}"></div></div>
    <div class="col">${UI.spk(x.t)}<button class="spk" data-a="say" data-t="${esc(x.t)}" data-slow="1" title="천천히">½</button>${UI.hasSR() ? `<button class="spk" data-a="shmic" data-i="${i}" data-t="${esc(x.t)}" title="따라 말하기">${UI.I.mic}</button>` : ''}${UI.canRec() ? `<button class="spk" data-a="shrec" data-i="${i}" data-t="${esc(x.t)}" title="녹음">${UI.I.rec}</button>` : ''}</div></div>`;
  FL.shadowRow = shadowRow;
  A.shmic = (e) => { const out = $('#sh' + e.dataset.i), t = e.dataset.t; out.textContent = '듣는 중…';
    UI.hear(L()).then((alts) => { const b = alts.map((a) => [LL.sim(a, LL.plain(t, L())), a]).sort((a, b) => b[0] - a[0])[0]; const p = Math.round(b[0] * 100);
      out.innerHTML = `<span class="${p >= 85 ? 'okc' : p >= 60 ? 'midc' : 'noc'}">일치도 ${p}%</span> · 인식: ${esc(b[1])}`; FL.answer('말하기', p >= 80); FL.save(); })
      .catch((er) => (out.textContent = er.message)); };
  A.shrec = (e) => {
    const out = $('#sh' + e.dataset.i);
    if (UI.recording()) { UI.recStop().then((b) => { if (!b) return; const url = URL.createObjectURL(b); out.innerHTML = `<audio controls src="${url}"></audio> <button class="link small" data-a="say" data-t="${esc(e.dataset.t)}">원래 소리</button>`;
      UI.recSave({ id: Date.now() + '', lang: L(), at: Date.now(), text: e.dataset.t, blob: b, kind: 'shadow' }); e.classList.remove('on'); }); return; }
    UI.recStart().then(() => { e.classList.add('on'); out.textContent = '녹음 중… 다시 누르면 멈춰요.'; }).catch(() => (out.textContent = '마이크를 쓸 수 없어요.'));
  };
  /* 과 본문(옛 과정 과) */
  const lessonBody = (lang, l) => `${UI.md(l.body, lang)}${l.items.length ? `<h4>어휘</h4><div class="wlist lk">${l.items.map((it) => `<div class="witem"><div class="row">${UI.spk(it.t)}<div class="grow"><span class="term">${T(it.t)}</span>${UI.rd(it.r)}<span class="ko"> ${esc(it.k)}</span></div></div></div>`).join('')}</div>` : ''}
    ${l.ex.length ? `<h4>예문</h4><div class="lk">${l.ex.map((x, i) => lineHtml({ who: '', t: x.t, r: x.r, k: x.k }, 'l' + i, lang) + (x.n ? `<div class="small mute exn">${esc(x.n)}</div>` : '')).join('')}</div>` : ''}`;
  FL.lessonBody = lessonBody;
  V.lesson = (lid) => { const lang = L(), l = U.lesson(lang, lid); if (!l) return '<section class="page"><p>과를 찾을 수 없어요.</p></section>';
    return `<section class="page"><button class="crumb" data-a="back">${UI.I.back} 뒤로</button><h1>${esc(l.title)}</h1><p class="mute">${esc(l.sub || '')}</p><div class="body">${lessonBody(lang, l)}</div>
      ${l.quiz.length ? `<button class="btn" data-a="lquiz" data-l="${lid}">확인 문제 ${l.quiz.length}개</button>` : ''}</section>`; };
  A.lquiz = (e) => { const lang = L(), l = U.lesson(lang, e.dataset.l); Q.start(l.quiz.map((q) => Q.fromQ(q, 'grammar', '문법·어법')), { title: l.title, back: 'lesson/' + l.id }); };

  /* ---------- 레슨 속 문제 ---------- */
  const unitItems = (lang, u) => U.items(lang, u).map((it) => FL.V.item(lang, it.id) || it);
  const vq = (lang, it, kind) => {
    if (kind === 'mean') { const w = FL.V.distract(lang, it, 'k', 3); return w.length < 2 ? null : { kind: 'choice', q: it.t, r: it.r, audio: it.t, tlq: 1, choices: LL.shuffle([it.k].concat(w)), answer: it.k, skill: 'vocab', lbl: '뜻 고르기', why: it.ex ? it.ex + ' — ' + it.exk : '' }; }
    if (kind === 'hear') { const w = FL.V.distract(lang, it, 'k', 3); return w.length < 2 || !LL.hasTTS() ? null : { kind: 'choice', audio: it.t, hide: 1, choices: LL.shuffle([it.k].concat(w)), answer: it.k, skill: 'listen', lbl: '듣고 뜻 고르기', why: it.t }; }
    if (kind === 'word') { const w = FL.V.distract(lang, it, 't', 3); return w.length < 2 ? null : { kind: 'choice', q: it.k, choices: LL.shuffle([it.t].concat(w)), answer: it.t, tlc: 1, skill: 'vocab', lbl: '단어 고르기', after: it.t }; }
    if (kind === 'type') return { kind: 'type', q: it.k, target: LL.plain(it.t, lang).split(/\s*\/\s*/)[0].replace(/\s*\(.*?\)\s*/g, '').trim(), skill: 'write', lbl: '뜻 보고 쓰기', after: it.t };
    return null;
  };
  FL.vq = vq;
  A.wordquiz = (e) => {
    const lang = L(), u = U.get(lang, e.dataset.u), items = unitItems(lang, u);
    const pick = LL.shuffle(items).slice(0, 10), qs = pick.map((it, i) => vq(lang, it, ['mean', 'word', 'hear', 'mean', 'word'][i % 5]));
    Q.start(qs, { title: u.title + ' — 어휘', back: 'step/' + u.id + '/rule', doneLabel: '다음: 규칙', onDone: () => { const n = FL.V.queue(lang, items); U.stepDone(lang, u.id, 'words'); UI.toast(`어휘 탭 새 카드에 ${n}개 등록`); } });
  };
  A.rulequiz = (e) => {
    const lang = L(), u = U.get(lang, e.dataset.u); let ls = U.lessons(lang, u, ['grammar', 'confuse', 'script']); if (!ls.length) ls = U.lessons(lang, u);
    const qs = LL.gen(lang, ls, ['quiz', 'cloze', 'order'], 8).map(Q.fromLL);
    if (!qs.length) { U.stepDone(lang, u.id, 'rule'); FL.go('step/' + u.id + '/sound'); return; }
    Q.start(qs, { title: u.title + ' — 규칙', back: 'step/' + u.id + '/sound', doneLabel: '다음: 소리', onDone: () => U.stepDone(lang, u.id, 'rule') });
  };
  A.lqs = (e) => {
    const lang = L(), u = U.get(lang, e.dataset.u);
    let qs = [];
    if (u.listen) { qs = u.listen.qs.map((q) => Q.fromQ(q, 'listen', '들은 내용')); u.listen.lines.slice(0, 2).forEach((x) => qs.push({ kind: 'type', audio: x.t, target: x.t, k: x.k, skill: 'listen', lbl: '받아쓰기', dict: 1 })); }
    else { const ls = U.lessons(lang, u); qs = LL.gen(lang, ls, ['hear', 'dict', 'trans'], 8).map(Q.fromLL); if (qs.length < 4) unitItems(lang, u).slice(0, 6).forEach((it) => qs.push(vq(lang, it, 'hear'))); }
    Q.start(qs, { title: u.title + ' — 듣기', back: 'step/' + u.id + '/read', doneLabel: '다음: 읽기', onDone: () => U.stepDone(lang, u.id, 'listen') });
    setTimeout(() => { const x = Q.cur(); if (x && x.audio && (x.hide || x.dict)) LL.say(x.audio); }, 400);
  };
  A.rqs = (e) => {
    const lang = L(), u = U.get(lang, e.dataset.u), r = U.reading(lang, u);
    let qs = (r.qs || []).map((q) => Q.fromQ(q, 'read', '이해'));
    if (qs.length < 3) r.lines.slice(0, 6).forEach((x) => { const others = r.lines.filter((y) => y !== x).map((y) => y.k); if (others.length >= 2) qs.push({ kind: 'choice', q: x.t, tlq: 1, choices: LL.shuffle([x.k].concat(LL.shuffle(others).slice(0, 3))), answer: x.k, skill: 'read', lbl: '문장 뜻' }); });
    Q.start(qs, { title: u.title + ' — 읽기', back: 'step/' + u.id + '/drill', doneLabel: '다음: 훈련', onDone: () => U.stepDone(lang, u.id, 'read') });
  };
  A.drillgo = (e) => {
    const lang = L(), u = U.get(lang, e.dataset.u), ls = U.lessons(lang, u);
    let qs = LL.gen(lang, ls, ['cloze', 'order', 'trans', 'compose', 'quiz', 'dict'], 12).map(Q.fromLL);
    if (qs.length < 8) unitItems(lang, u).slice(0, 12 - qs.length).forEach((it, i) => qs.push(vq(lang, it, i % 2 ? 'type' : 'word')));
    Q.start(qs, { title: u.title + ' — 훈련', back: 'step/' + u.id + '/speak', doneLabel: '다음: 말하기', onDone: () => U.stepDone(lang, u.id, 'drill') });
  };

  /* ---------- 관문·도전 ---------- */
  const gateItems = (lang, u) => {
    const out = (u.gateQs || []).map((q) => Q.fromQ(q, 'grammar', '새 상황'));
    const ls = U.lessons(lang, u), items = LL.shuffle(unitItems(lang, u));
    LL.gen(lang, ls, ['hear', 'cloze', 'order', 'trans', 'quiz'], Math.max(4, 11 - out.length)).forEach((x) => out.push(Q.fromLL(x)));
    items.slice(0, Math.max(0, 12 - out.length)).forEach((it, i) => out.push(vq(lang, it, i % 3 === 0 ? 'hear' : i % 3 === 1 ? 'word' : 'mean')));
    const comp = LL.gen(lang, ls, ['compose'], 1).map(Q.fromLL)[0] || (items[0] && vq(lang, items[0], 'type'));
    const list = LL.shuffle(out.filter(Boolean)).slice(0, 12); if (comp) list.push(comp);
    return list;
  };
  V.gate = (id) => {
    const lang = L(), u = U.get(lang, id); if (!u) return '';
    const p = U.peek(lang, id), left = U.STEPS.slice(0, 9).filter(([k]) => !p.s[k] && avail(lang, u, k)).map((s) => s[1]);
    return shell(u, 'gate', `<div class="card"><h3>처음 보는 상황</h3><p class="scene">${esc(u.gateScene || u.task || u.title)}</p>
      <p class="small">이 유닛의 어휘·문법을 새 장면에서 써요. 이해·문법 문제와 작문 한 문제를 풀고 <b>${FL.S.set.pass}%</b> 이상이면 통과예요.</p>
      ${p.gate != null ? `<p class="small">최고 점수: ${p.gate}%</p>` : ''}${left.length ? `<p class="small mute">아직 안 한 레슨: ${left.join(', ')} — 그래도 도전할 수 있어요.</p>` : ''}
      <button class="btn" data-a="gatego" data-u="${id}">관문 시험 시작</button></div>`);
  };
  const runGate = (lang, u, pass, skip) => {
    Q.start(gateItems(lang, u), { title: (skip ? '도전 시험 — ' : '관문 — ') + u.title, pass, back: 'unit/' + u.id, retry: () => runGate(lang, u, pass, skip),
      onDone: (pct) => { const s = U.st(lang, u.id); s.gate = Math.max(s.gate || 0, pct);
        if (pct >= pass) { s.done = Date.now(); s.s.gate = Date.now(); if (skip) { s.skip = 1; U.STEPS.forEach(([k]) => (s.s[k] = s.s[k] || Date.now())); } FL.V.queue(lang, unitItems(lang, u)); }
        FL.save(); } });
  };
  A.gatego = (e) => { const lang = L(); runGate(lang, U.get(lang, e.dataset.u), FL.S.set.pass, false); };
  A.challenge = (e) => { const lang = L(); runGate(lang, U.get(lang, e.dataset.u), 90, true); };

  /* ---------- 단계 승급 시험 (4기능 각각 75%) ---------- */
  V.ltest = (lvS) => {
    const lang = L(), lv = +lvS, t = FL.ls().test['S' + lv];
    return `<section class="page"><a class="crumb" href="#/level/${lv}">${UI.I.back} S${lv}</a><h1>S${lv} 승급 시험</h1>
      <p>이 단계 유닛 전체에서 듣기 6 · 읽기 6 · 문법·어휘 8 · 쓰기 4문제를 내요. <b>네 영역 각각 75% 이상</b>이어야 통과예요.</p>
      ${t && t.pass && t.recheck && Date.now() >= t.recheck && !t.re ? '<p class="note">통과 14일이 지났어요. 지금 보는 시험이 지연 확인이에요.</p>' : ''}
      <button class="btn" data-a="ltgo" data-lv="${lv}">시작</button></section>`;
  };
  A.ltgo = (e) => {
    const lang = L(), lv = +e.dataset.lv, us = U.byLevel(lang, lv), ls = [...new Set(us.flatMap((u) => U.lessons(lang, u)))];
    const items = LL.shuffle(us.flatMap((u) => unitItems(lang, u)));
    const take = (kinds, n) => LL.gen(lang, ls, kinds, n).map(Q.fromLL).filter(Boolean);
    const listen = take(['hear', 'dict'], 6); while (listen.length < 6 && items.length) listen.push(vq(lang, items.pop(), 'hear'));
    const read = us.flatMap((u) => ((U.reading(lang, u) || {}).qs || []).map((q) => Q.fromQ(q, 'read', '읽기'))).filter(Boolean);
    const readQ = LL.shuffle(read).slice(0, 3).concat(take(['trans'], 6)).slice(0, 6);
    const gram = take(['quiz', 'cloze'], 5).concat(items.splice(0, 3).map((it) => vq(lang, it, 'mean')));
    const write = take(['compose'], 4); while (write.length < 4 && items.length) write.push(vq(lang, items.pop(), 'type'));
    const all = [].concat(listen, readQ, gram, write).filter(Boolean).map((x) => Object.assign(x, { skill: x.skill === 'vocab' ? 'grammar' : x.skill === 'speak' ? 'write' : x.skill }));
    Q.start(all, { title: `S${lv} 승급 시험`, back: 'level/' + lv, endNote: '영역별로 75% 이상이어야 통과예요.', onDone: (pct, res) => {
      const sc = {}, by = {}; res.forEach((r) => { const k = ['listen', 'read', 'write'].includes(r.skill) ? r.skill : 'grammar'; const b = (by[k] = by[k] || [0, 0]); b[0]++; if (r.ok) b[1]++; });
      Object.keys(by).forEach((k) => (sc[k] = UI.pct(by[k][1], by[k][0])));
      const pass = Object.values(sc).every((v) => v >= 75), st = FL.ls(), old = st.test['S' + lv];
      const isRe = old && old.pass && old.recheck && Date.now() >= old.recheck && !old.re;
      if (isRe) { old.re = { at: Date.now(), sc, pass }; }
      else st.test['S' + lv] = { at: Date.now(), sc, pass, best: Math.max(pct, (old && old.best) || 0), recheck: pass ? Date.now() + 14 * FL.fsrs.DAY : null };
      Q.s.endNote = `영역별: ${Object.keys(sc).map((k) => FL.SKILLS[k] + ' ' + sc[k] + '%').join(' · ')} — ${pass ? (isRe ? '지연 확인 통과' : '통과! 14일 뒤 지연 확인이 있어요.') : '75%에 못 미친 영역의 유닛을 복습해요.'}`;
    } });
  };
})();
