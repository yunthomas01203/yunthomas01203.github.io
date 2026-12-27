/* 외국어학습 — 말하기: AI 역할극·자유 대화, 혼자 연습, 발음 실험실(섀도잉), 1분 말하기, 녹음 보관함 */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL, UI = FL.UI, U = window.U, V = FL.views, A = FL.acts;
  const { $, esc, T } = UI;
  const L = () => FL.S.lang;
  const NAME = { en: 'English', ja: 'Japanese', zh: 'Mandarin Chinese (simplified characters)', es: 'Spanish (neutral Latin American)', ru: 'Russian', de: 'German (standard)' };

  V.speak = () => {
    const lang = L(), lv = U.levelOf(lang), us = U.byLevel(lang, lv).filter((u) => u.speak), key = !!FL.aiKey();
    return `<section class="page"><h1>말하기</h1>
      ${key ? '' : `<div class="card soft"><b>AI 대화는 API 키가 있어야 해요</b><p class="small">설정에서 본인 Anthropic API 키를 넣으면 역할극 상대·자유 대화·대화 후 리포트를 쓸 수 있어요. 키 없이도 혼자 연습(따라 말하기·녹음·자가 점검)은 돼요.</p><a class="btn sm ghost" href="#/settings">설정 열기</a></div>`}
      <div class="menu-grid"><a class="mcard" href="#/talk/free"><b>자유 대화</b><span class="small mute">주제 없이 AI와 이야기</span></a><a class="mcard" href="#/shadow"><b>발음 실험실</b><span class="small mute">섀도잉·녹음 비교</span></a>
        <a class="mcard" href="#/minute"><b>1분 말하기</b><span class="small mute">주제 뽑아 60초</span></a><a class="mcard" href="#/recs"><b>녹음 보관함</b><span class="small mute">처음과 지금 비교</span></a></div>
      <h3>S${lv} 역할극</h3><div class="decks">${us.map((u) => `<a class="deck-row" href="#/talk/${u.id}"><div class="grow"><b>${esc(u.speak.role)}</b><div class="small mute">${esc(u.title)} · ${esc(u.speak.goal)}</div></div></a>`).join('')}</div>
      <details class="card"><summary>다른 단계 역할극</summary>${FL.LEVELS.map((x, i) => i === lv ? '' : `<h4>S${i} ${esc(x[1])}</h4><div class="decks">${U.byLevel(lang, i).filter((u) => u.speak).map((u) => `<a class="deck-row" href="#/talk/${u.id}"><div class="grow"><b>${esc(u.speak.role)}</b><div class="small mute">${esc(u.title)}</div></div></a>`).join('')}</div>`).join('')}</details></section>`;
  };

  /* ---------- 역할극 ---------- */
  let TK = null;
  const sysPrompt = (lang, u) => {
    const lv = u ? u.lv : U.levelOf(lang), [, , cefr] = FL.LEVELS[lv];
    const sp = u && u.speak;
    return `You are a conversation partner for a Korean adult learning ${NAME[lang]}. Learner level: S${lv} of 10 (about CEFR ${cefr}).
${sp ? `Role-play. Your role: ${sp.role}. The learner's goal: ${sp.goal}. Expressions the learner should try: ${(sp.must || []).join(' / ')}.` : 'Free conversation. Ask about the learner\'s life and interests.'}
Rules: Reply ONLY in ${NAME[lang]}, 1-2 short natural sentences, with vocabulary and grammar suited to the level${lv <= 2 ? ' (very simple, slow-paced)' : ''}. Stay in role. If the learner writes in Korean or is stuck, answer briefly in ${NAME[lang]} and add one short Korean hint in parentheses. Do not correct errors during the conversation unless communication fails.${lang === 'ja' ? ' Use kanji with furigana in the form 漢字[かんじ].' : ''}`;
  };
  V.talk = (uid) => {
    const lang = L(), u = uid && uid !== 'free' ? U.get(lang, uid) : null, sp = u && u.speak;
    if (!TK || TK.uid !== (uid || 'free')) TK = { uid: uid || 'free', msgs: [], busy: false, report: '', t0: Date.now() };
    const key = !!FL.aiKey();
    const opener = sp && sp.open ? U.line(lang, sp.open) : null;
    const msgs = TK.msgs.map((m) => m.role === 'user' ? `<div class="msg me">${esc(m.content)}</div>` : `<div class="msg ai lk" data-sent="${esc(LL.plain(m.content, lang))}">${T(m.content)} ${UI.spk(m.content.replace(/\(.*?\)/g, ''))}</div>`).join('');
    return `<section class="page"><a class="crumb" href="${u ? '#/unit/' + u.id : '#/speak'}">${UI.I.back} ${u ? esc(u.title) : '말하기'}</a>
      <h1>${sp ? esc(sp.role) : '자유 대화'}</h1>
      ${sp ? `<div class="card soft"><div><span class="mute small">목표</span> ${esc(sp.goal)}</div>${(sp.must || []).length ? `<div class="chips lk">${sp.must.map((m) => `<span class="chip">${T(m)}</span>`).join('')}</div>` : ''}</div>` : ''}
      ${key ? `<div class="chat">${!TK.msgs.length && opener ? `<div class="msg ai lk">${T(opener.t)} ${UI.spk(opener.t)}<div class="small mute">${esc(opener.k)}</div></div>` : ''}${msgs}${TK.busy ? '<div class="msg ai mute">…</div>' : ''}</div>
        ${TK.report ? `<div class="card"><h3>대화 리포트</h3><div class="body">${UI.md(TK.report, lang)}</div></div>` : `<div class="row composer"><input id="tin" placeholder="${esc(FL.KO[lang])}로 말하거나 쓰세요" data-enter="tsend" lang="${LL.courses[lang].tts}">${UI.hasSR() ? `<button class="btn ghost" data-a="tmic" aria-label="말하기">${UI.I.mic}</button>` : ''}<button class="btn" data-a="tsend">보내기</button></div>
        <div class="row">${TK.msgs.length >= 4 ? '<button class="btn ghost sm" data-a="treport">끝내고 리포트 받기</button>' : '<span class="small mute">두세 번 이상 주고받은 뒤 리포트를 받을 수 있어요.</span>'}<button class="link small" data-a="treset">처음부터</button></div>`}`
      : solo(lang, u, opener)}</section>`;
  };
  const solo = (lang, u, opener) => {
    const sp = u && u.speak;
    return `<div class="card"><h3>혼자 연습</h3><ol class="small"><li>상대의 첫마디를 듣고 뜻을 확인해요.</li><li>목표를 이루는 대답을 소리 내어 말하고(마이크) 녹음해요.</li><li>꼭 써 볼 표현을 넣었는지 점검해요.</li></ol>
      ${opener ? `<div class="msg ai lk">${T(opener.t)} ${UI.spk(opener.t)}<div class="small mute">${esc(opener.k)}</div></div>` : ''}
      <div class="row">${UI.hasSR() ? `<button class="btn" data-a="solomic">${UI.I.mic} 대답 말하기</button>` : ''}${UI.canRec() ? `<button class="btn ghost" data-a="solorec">${UI.I.rec} 녹음</button>` : ''}</div><div id="solo" class="small"></div>
      ${sp ? `<div class="checks">${['목표를 이뤘다', '꼭 써 볼 표현을 하나 이상 썼다', '끊기지 않고 3문장 이상 말했다'].map((c) => `<label><input type="checkbox"> ${c}</label>`).join('')}</div>` : ''}</div>`;
  };
  A.tsend = () => {
    const lang = L(), inp = $('#tin'), v = (inp.value || '').trim(); if (!v || TK.busy) return;
    const u = TK.uid !== 'free' ? U.get(lang, TK.uid) : null, sp = u && u.speak, op = sp && sp.open ? U.line(lang, sp.open) : null;
    if (!TK.msgs.length && op) TK.msgs.push({ role: 'assistant', content: op.t });
    TK.msgs.push({ role: 'user', content: v }); TK.busy = true; FL.route(true);
    const msgs = TK.msgs[0].role === 'assistant' ? [{ role: 'user', content: '(start)' }].concat(TK.msgs) : TK.msgs;
    FL.askAI(sysPrompt(lang, u), msgs, 300).then((r) => { TK.msgs.push({ role: 'assistant', content: r.trim() }); TK.busy = false; FL.route(true); LL.say(r.replace(/\(.*?\)/g, '')); setTimeout(() => { const i = $('#tin'); if (i) i.focus(); }, 30); })
      .catch((e) => { TK.busy = false; TK.msgs.pop(); UI.toast(e.message); FL.route(true); });
  };
  A.tmic = () => UI.hear(L()).then((a) => { $('#tin').value = a[0]; A.tsend(); }).catch((e) => UI.toast(e.message));
  A.treset = () => { TK = null; FL.route(); };
  A.treport = () => {
    const lang = L(), u = TK.uid !== 'free' ? U.get(lang, TK.uid) : null, sp = u && u.speak;
    TK.busy = true; FL.route(true);
    const convo = TK.msgs.map((m) => (m.role === 'user' ? 'LEARNER: ' : 'PARTNER: ') + m.content).join('\n');
    const sys = `You are an expert ${NAME[lang]} teacher writing feedback in Korean (해요체) for a Korean learner at level S${u ? u.lv : U.levelOf(lang)}. Be specific and kind. Use this markdown structure:
## 잘한 점
- ...
## 고칠 점
- **틀린 문장** → **고친 문장** — 이유(한국어)
## 더 자연스러운 표현
- **표현** (뜻) — 언제 쓰는지
## 목표 달성
${sp ? '목표: ' + sp.goal + ' / 써 볼 표현: ' + (sp.must || []).join(', ') + ' — 이룬 정도와 쓴 표현을 평가' : '대화 유창성 평가'}
## 한 줄 평
Only quote the learner's actual lines. If there were no errors, say so.`;
    FL.askAI(sys, [{ role: 'user', content: convo }], 1200).then((r) => {
      TK.report = r; TK.busy = false; const st = FL.ls();
      st.talks.push({ at: Date.now(), unit: TK.uid, turns: TK.msgs.length, report: r.slice(0, 4000) });
      (r.match(/\*\*(.+?)\*\*\s*→\s*\*\*(.+?)\*\*/g) || []).forEach((m) => { const p = /\*\*(.+?)\*\*\s*→\s*\*\*(.+?)\*\*/.exec(m); FL.addErr('말하기', p[1], p[2], 'talk/' + TK.uid); });
      FL.save(); FL.route(true);
    }).catch((e) => { TK.busy = false; UI.toast(e.message); FL.route(true); });
  };
  A.solomic = () => { const out = $('#solo'); out.textContent = '듣는 중…'; UI.hear(L()).then((a) => { out.innerHTML = `인식: <b>${esc(a[0])}</b>`; FL.answer('말하기', true); FL.save(); }).catch((e) => (out.textContent = e.message)); };
  A.solorec = (e) => {
    const out = $('#solo');
    if (UI.recording()) { UI.recStop().then((b) => { if (!b) return; out.innerHTML = `<audio controls src="${URL.createObjectURL(b)}"></audio>`; UI.recSave({ id: Date.now() + '', lang: L(), at: Date.now(), text: TK ? TK.uid : '', blob: b, kind: 'talk' }); e.classList.remove('on'); }); return; }
    UI.recStart().then(() => { e.classList.add('on'); out.textContent = '녹음 중… 다시 누르면 멈춰요.'; }).catch(() => (out.textContent = '마이크를 쓸 수 없어요.'));
  };
  /* 유닛 말하기 레슨 */
  FL.speakStep = (lang, u) => {
    const sp = u.speak; if (!sp) return '<p class="note">이 유닛의 말하기 과제를 준비하고 있어요.</p>';
    const op = sp.open ? U.line(lang, sp.open) : null;
    return `<div class="card"><div><span class="mute small">상대</span> <b>${esc(sp.role)}</b></div><div><span class="mute small">목표</span> ${esc(sp.goal)}</div>
      ${(sp.must || []).length ? `<div class="chips lk">${sp.must.map((m) => `<span class="chip">${T(m)} ${UI.spk(m)}</span>`).join('')}</div>` : ''}
      ${op ? `<div class="msg ai lk">${T(op.t)} ${UI.spk(op.t)}<div class="small mute">${esc(op.k)}</div></div>` : ''}</div>
      <a class="btn" href="#/talk/${u.id}">${FL.aiKey() ? 'AI와 역할극 하기' : '혼자 연습하기'}</a>`;
  };

  /* ---------- 발음 실험실 ---------- */
  V.shadow = () => {
    const lang = L(), u = U.next(lang) || U.list(lang)[0], us = [u].concat(U.list(lang).filter((x) => U.done(lang, x.id)).slice(-3));
    const lines = []; us.forEach((x) => { const d = U.dialog(lang, x); if (d) d.lines.slice(0, 5).forEach((l) => lines.push(l)); });
    return `<section class="page"><a class="crumb" href="#/speak">${UI.I.back} 말하기</a><h1>발음 실험실</h1>
      <p class="small mute">원래 소리를 듣고(½은 천천히) 바로 따라 해요. 마이크로 말하면 일치도를, 녹음하면 원래 소리와 비교할 수 있어요. 지금 유닛과 최근에 통과한 유닛의 문장이에요.</p>
      <div class="lk">${lines.slice(0, 20).map((x, i) => FL.shadowRow(x, i, lang)).join('')}</div>
      <p class="small mute">음소·성조 단위 채점은 브라우저 음성 인식으로는 정확하지 않아 일치도로만 보여 줘요.</p></section>`;
  };

  /* ---------- 1분 말하기 ---------- */
  let MN = null;
  V.minute = () => {
    const lang = L();
    if (!MN) { const us = U.byLevel(lang, U.levelOf(lang)).concat(U.byLevel(lang, Math.max(0, U.levelOf(lang) - 1))); const u = us[Math.floor(Math.random() * us.length)]; MN = { topic: u ? u.title + (u.task ? ' — ' + u.task : '') : '자기소개', sec: 60, text: '' }; }
    return `<section class="page"><a class="crumb" href="#/speak">${UI.I.back} 말하기</a><h1>1분 말하기</h1>
      <div class="card center"><div class="small mute">주제</div><h2>${esc(MN.topic)}</h2><button class="link small" data-a="mnew">다른 주제</button>
        <div class="timer" id="mt">${MN.running ? '' : '60'}</div>
        <div class="row center"><button class="btn" data-a="mgo">${MN.running ? '멈추기' : '시작'}</button></div>
        <div id="mtext" class="small lk">${MN.text ? T(MN.text) : ''}</div>${MN.stat ? `<p class="small">${MN.stat}</p>` : ''}${MN.url ? `<audio controls src="${MN.url}"></audio>` : ''}</div>
      <p class="small mute">말하는 동안 녹음하고(가능하면) 음성 인식으로 받아 적어 분당 낱말 수를 보여 줘요. 같은 주제로 4분 → 3분 → 2분으로 줄여 말하는 4/3/2 연습도 효과가 좋아요.</p></section>`;
  };
  A.mnew = () => { MN = null; FL.route(); };
  A.mgo = () => {
    const lang = L();
    if (MN.running) { stopMinute(); return; }
    MN.running = true; MN.text = ''; MN.t0 = Date.now(); FL.route(true);
    if (UI.canRec()) UI.recStart().catch(() => {});
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) { const r = new SR(); r.lang = LL.courses[lang].tts; r.continuous = true; r.interimResults = false; MN.sr = r;
      r.onresult = (e) => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) MN.text += e.results[i][0].transcript + ' '; const el = $('#mtext'); if (el) el.innerHTML = T(MN.text); };
      r.onend = () => { if (MN && MN.running && Date.now() - MN.t0 < 60000) try { r.start(); } catch (e) {} }; try { r.start(); } catch (e) {} }
    MN.iv = setInterval(() => { const left = 60 - Math.floor((Date.now() - MN.t0) / 1000); const el = $('#mt'); if (el) el.textContent = Math.max(0, left); if (left <= 0) stopMinute(); }, 250);
  };
  const stopMinute = () => {
    if (!MN || !MN.running) return; MN.running = false; clearInterval(MN.iv); if (MN.sr) try { MN.sr.stop(); } catch (e) {}
    const sec = Math.max(1, (Date.now() - MN.t0) / 1000), lang = L();
    const words = lang === 'ja' || lang === 'zh' ? MN.text.replace(/\s/g, '').length : MN.text.trim().split(/\s+/).filter(Boolean).length;
    MN.stat = MN.text ? `${Math.round(sec)}초 · ${words}${lang === 'ja' || lang === 'zh' ? '자' : '낱말'} · 분당 ${Math.round((words / sec) * 60)}` : '';
    FL.addTime(sec, 'out');
    UI.recStop().then((b) => { if (b) { MN.url = URL.createObjectURL(b); UI.recSave({ id: Date.now() + '', lang, at: Date.now(), text: MN.topic, blob: b, kind: 'minute', note: MN.stat }); } FL.save(); FL.route(true); });
  };

  /* ---------- 녹음 보관함 ---------- */
  V.recs = () => {
    FL.after = () => UI.recList(L()).then((list) => {
      const box = $('#recs'); if (!box) return;
      if (!list.length) { box.innerHTML = '<p class="mute">아직 녹음이 없어요. 소리 레슨·발음 실험실·1분 말하기에서 녹음해 보세요.</p>'; return; }
      const first = list[0], lastR = list[list.length - 1];
      box.innerHTML = `${list.length > 1 ? `<div class="card"><h3>처음과 지금</h3><div class="small mute">${new Date(first.at).toLocaleDateString()} · ${esc(first.text || '')}</div><audio controls src="${URL.createObjectURL(first.blob)}"></audio>
        <div class="small mute">${new Date(lastR.at).toLocaleDateString()} · ${esc(lastR.text || '')}</div><audio controls src="${URL.createObjectURL(lastR.blob)}"></audio></div>` : ''}
        ${list.slice().reverse().map((r) => `<div class="rec"><div class="small"><b>${esc({ shadow: '따라 하기', talk: '역할극', minute: '1분 말하기' }[r.kind] || r.kind)}</b> · ${new Date(r.at).toLocaleString()}${r.note ? ' · ' + esc(r.note) : ''}</div><div class="small mute lk">${T(r.text || '')}</div>
          <div class="row"><audio controls src="${URL.createObjectURL(r.blob)}"></audio><button class="ib" data-a="recdel" data-id="${r.id}" aria-label="지우기">✕</button></div></div>`).join('')}`;
    });
    return `<section class="page"><a class="crumb" href="#/speak">${UI.I.back} 말하기</a><h1>녹음 보관함</h1><p class="small mute">녹음은 이 기기에만 저장돼요(동기화 안 됨).</p><div id="recs"><p class="mute">불러오는 중…</p></div></section>`;
  };
  A.recdel = (e) => UI.recDel(e.dataset.id).then(() => FL.route(true));
})();
