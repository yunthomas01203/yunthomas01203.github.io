/* 외국어학습 — 화면 공통 도구: 표기, 마크다운, 음성, 녹음, 탭 사전, 시트 */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL;
  const UI = (FL.UI = {});
  const $ = (UI.$ = (s, r) => (r || document).querySelector(s));
  UI.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (UI.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  UI.lang = () => FL.S.lang;
  UI.C = () => LL.courses[FL.S.lang];

  UI.I = {
    spk: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1a7 7 0 0 0 6-6.9h-2z"/></svg>',
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.5 14.5l2 2 4.5-4.5"/></svg>',
    course: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 21V3M18 21V3M6 7h12M6 12h12M6 17h12"/></svg>',
    vocab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="6" width="13" height="15" rx="1.5"/><path d="M7 3h11.5A1.5 1.5 0 0 1 20 4.5V18"/><path d="M7.5 11h6M7.5 15h4"/></svg>',
    speak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    lib: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 2 15.5-3.5 1z"/></svg>',
    write: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
    gram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h10l4 4v12H5z"/><path d="M8 11h8M8 15h8M8 7h5"/></svg>',
    me: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.3 14H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9 4.6V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 19.4 9H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
    rec: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6.5"/></svg>',
  };

  /* 일본어 후리가나: 항상 / 끔 / 익힌 한자 숨김 */
  let KJ = null, KJlang = null;
  const learnedKanji = () => {
    if (KJ && KJlang === FL.S.lang) return KJ;
    KJ = new Set(); KJlang = FL.S.lang;
    if (FL.S.lang !== 'ja') return KJ;
    const cs = FL.ls().cards;
    Object.keys(cs).forEach((k) => { const c = cs[k]; if (c.st && c.s >= 14 && k.endsWith('#r')) { const it = FL.V.item('ja', k.slice(0, -2)); if (it) [...LL.plain(it.t, 'ja')].forEach((ch) => { if (/[一-龯々]/.test(ch)) KJ.add(ch); }); } });
    return KJ;
  };
  UI.resetKanji = () => { KJ = null; };
  const ruby = (UI.ruby = (h, lang) => {
    if (lang !== 'ja') return h;
    const m = FL.S.set.rubyMode || 'all';
    if (m === 'off') return h.replace(/\[[^\]]*\]/g, '');
    if (m === 'learned') { const k = learnedKanji(); return h.replace(/([一-龯々〆ヶ]+)\[([^\]]+)\]/g, (x, b, r) => ([...b].every((ch) => k.has(ch)) ? b : `<ruby>${b}<rt>${r}</rt></ruby>`)); }
    return h.replace(/([一-龯々〆ヶ]+)\[([^\]]+)\]/g, '<ruby>$1<rt>$2</rt></ruby>');
  });
  const T = (UI.T = (t, lang) => { lang = lang || FL.S.lang; return `<span class="tl" lang="${(LL.courses[lang] || {}).tts || lang}">${ruby(esc(t), lang)}</span>`; });
  UI.spk = (t, slow, lang) => (LL.hasTTS() && t ? `<button class="spk" data-a="say" data-t="${esc(t)}"${slow ? ' data-slow="1"' : ''}${lang ? ` data-l="${lang}"` : ''} aria-label="듣기">${UI.I.spk}</button>` : '');
  UI.rd = (r) => (r ? `<div class="rd">${esc(r)}</div>` : '');

  /* 마크다운(콘텐츠 본문용): ## 제목, - 목록, 표, **굵게**, ?? 질문 :: 답 */
  UI.md = (s, lang) => {
    const out = []; let ul = false, tb = false;
    const inl = (x) => ruby(esc(x), lang).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>');
    const close = () => { if (ul) { out.push('</ul>'); ul = false; } if (tb) { out.push('</table></div>'); tb = false; } };
    (s || '').split('\n').forEach((raw) => {
      const l = raw.trim();
      if (!l) { close(); return; }
      if (l[0] === '|') {
        if (/^\|[\s:|-]+\|$/.test(l)) return;
        const cells = l.split('|').slice(1, -1).map((c) => inl(c.trim()));
        if (ul) close();
        if (!tb) { out.push('<div class="tw"><table><tr>' + cells.map((c) => `<th>${c}</th>`).join('') + '</tr>'); tb = true; }
        else out.push('<tr>' + cells.map((c) => `<td>${c}</td>`).join('') + '</tr>');
      } else if (l.startsWith('- ')) { if (tb) close(); if (!ul) { out.push('<ul>'); ul = true; } out.push(`<li>${inl(l.slice(2))}</li>`); }
      else if (l.startsWith('### ')) { close(); out.push(`<h4>${inl(l.slice(4))}</h4>`); }
      else if (l.startsWith('## ')) { close(); out.push(`<h3>${inl(l.slice(3))}</h3>`); }
      else if (l.startsWith('?? ')) { close(); const [q, a] = l.slice(3).split('::'); out.push(`<details class="chk"><summary>확인: ${inl(q.trim())}</summary><div>${inl((a || '').trim())}</div></details>`); }
      else if (l.startsWith('> ')) { close(); out.push(`<blockquote>${inl(l.slice(2))}</blockquote>`); }
      else { close(); out.push(`<p>${inl(l)}</p>`); }
    });
    close();
    return glossify(out.join(''), lang);
  };
  function glossify(h, lang) {
    const list = LL.termList(lang); if (!list.length) return h;
    const rx = new RegExp(list.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g'), seen = new Set();
    return h.split(/(<[^>]+>)/).map((seg) => (seg[0] === '<' ? seg : seg.replace(rx, (m) => { if (seen.has(m)) return m; seen.add(m); return `<span class="gl" data-g="${esc(m)}">${m}</span>`; }))).join('');
  }
  UI.toast = (m) => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2400); };
  UI.diffHtml = (input, target, lang) => {
    const d = LL.diff(input, target, lang);
    return `<div class="diff">${d.ops.map((o) => `<span class="${o.s}">${esc(o.t)}</span>`).join(d.sep)}</div><div class="small mute">밑줄: 빠진 말 · 취소선: 다르거나 불필요한 말</div>`;
  };
  UI.pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  UI.bar = (v, max, cls) => `<div class="meter ${cls || ''}"><i style="width:${Math.min(100, UI.pct(v, max || 1))}%"></i></div>`;
  UI.fmtMin = (sec) => { const m = Math.round(sec / 60); return m < 60 ? m + '분' : Math.floor(m / 60) + '시간 ' + (m % 60) + '분'; };

  /* 한국어 음성(오디오 복습용) */
  UI.sayKo = (text, onend) => {
    if (!LL.hasTTS()) { onend && onend(); return; }
    const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR';
    const v = speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith('ko')); if (v) u.voice = v;
    if (onend) u.onend = u.onerror = onend; speechSynthesis.speak(u);
  };
  /* 줄줄이 읽기: 버튼을 다시 누르면 멈춤 */
  let chain = 0;
  UI.playList = (list, lang, btn, gap) => {
    if (chain) { chain = 0; speechSynthesis.cancel(); if (btn) btn.classList.remove('on'); return; }
    const id = (chain = Date.now()); let i = 0; if (btn) btn.classList.add('on');
    const step = () => {
      if (chain !== id) return;
      UI.$$('.line.now').forEach((x) => x.classList.remove('now'));
      if (i >= list.length) { chain = 0; if (btn) btn.classList.remove('on'); return; }
      const el = document.querySelector(`[data-li="${i}"]`); if (el) { el.classList.add('now'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      LL.say(list[i++], lang, 1, () => setTimeout(step, gap || 450));
    };
    step();
  };
  UI.stopAll = () => { chain = 0; if (LL.hasTTS()) speechSynthesis.cancel(); };

  /* 음성 인식: 한 번 듣고 문장 돌려주기 */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  UI.hasSR = () => !!SR;
  UI.hear = (lang) => new Promise((ok, no) => {
    if (!SR) { no(new Error('이 브라우저는 음성 인식을 지원하지 않아요. Chrome이나 Safari에서 써 주세요.')); return; }
    const r = new SR(); r.lang = LL.courses[lang].tts; r.interimResults = false; r.maxAlternatives = 3;
    let got = false;
    r.onresult = (e) => { got = true; ok([...e.results[0]].map((x) => x.transcript)); };
    r.onerror = (e) => no(new Error(e.error === 'no-speech' ? '말소리가 들리지 않았어요.' : e.error === 'not-allowed' ? '마이크 권한을 허용해 주세요.' : '음성 인식 오류: ' + e.error));
    r.onend = () => { if (!got) no(new Error('말소리가 들리지 않았어요.')); };
    r.start();
  });

  /* 녹음: IndexedDB에 보관(처음 녹음과 지금 비교) */
  let mrec = null, chunks = [];
  UI.canRec = () => !!(navigator.mediaDevices && window.MediaRecorder);
  UI.recStart = () => navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => { chunks = []; mrec = new MediaRecorder(s); mrec.ondataavailable = (e) => chunks.push(e.data); mrec.start(); return true; });
  UI.recStop = () => new Promise((ok) => { if (!mrec) { ok(null); return; } mrec.onstop = () => { mrec.stream.getTracks().forEach((t) => t.stop()); const b = new Blob(chunks, { type: mrec.mimeType || 'audio/webm' }); mrec = null; ok(b); }; mrec.stop(); });
  UI.recording = () => !!mrec;
  const idb = () => new Promise((ok, no) => { const r = indexedDB.open('fl-rec', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  UI.recSave = (o) => idb().then((db) => new Promise((ok) => { const t = db.transaction('rec', 'readwrite'); t.objectStore('rec').put(o); t.oncomplete = () => ok(o); }));
  UI.recList = (lang) => idb().then((db) => new Promise((ok) => { const out = []; const t = db.transaction('rec'); t.objectStore('rec').openCursor().onsuccess = (e) => { const c = e.target.result; if (c) { if (!lang || c.value.lang === lang) out.push(c.value); c.continue(); } else ok(out.sort((a, b) => a.at - b.at)); }; })).catch(() => []);
  UI.recDel = (id) => idb().then((db) => new Promise((ok) => { const t = db.transaction('rec', 'readwrite'); t.objectStore('rec').delete(id); t.oncomplete = ok; }));

  /* 시트(아래에서 올라오는 창) */
  UI.sheet = (html, cls) => { UI.closeSheet(); const d = document.createElement('div'); d.className = 'sheet-wrap'; d.innerHTML = `<div class="sheet ${cls || ''}" role="dialog">${html}</div>`; d.addEventListener('click', (e) => { if (e.target === d) UI.closeSheet(); }); document.body.appendChild(d); return d.firstChild; };
  UI.closeSheet = () => { const d = $('.sheet-wrap'); if (d) d.remove(); };

  /* ---------- 탭 사전 ---------- */
  const caret = (ev) => {
    if (document.caretRangeFromPoint) return document.caretRangeFromPoint(ev.clientX, ev.clientY);
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(ev.clientX, ev.clientY); if (p) return { startContainer: p.offsetNode, startOffset: p.offset }; }
    return null;
  };
  UI.caretTl = (ev) => { const r = caret(ev), n = r && r.startContainer; const el = n && (n.nodeType === 3 ? n.parentElement : n); return el && el.closest ? el.closest('.lk .tl') : null; };
  UI.closePop = () => { const p = $('.pop'); if (p) p.remove(); };
  UI.lookup = (ev, tl) => {
    const lang = FL.S.lang, r = caret(ev);
    if (!r || !tl) return false;
    let text = '', pos = null, n;
    const w = document.createTreeWalker(tl, NodeFilter.SHOW_TEXT, { acceptNode: (x) => (x.parentNode.closest('rt') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    while ((n = w.nextNode())) { if (n === r.startContainer) pos = text.length + r.startOffset; text += n.data; }
    if (pos == null) return false;
    if (pos >= text.length) pos = text.length - 1;
    let word = '', near = [];
    if (lang === 'ja' || lang === 'zh') {
      const m = LL.dict(lang);
      for (let a = Math.max(0, pos - 6); a <= pos; a++) for (let len = Math.min(10, text.length - a); a + len > pos && len > word.length; len--) { const x = text.slice(a, a + len); if (m.has(LL.dkeyOf(x, lang))) word = x; }
      if (!word && lang === 'ja') {
        for (let a = Math.max(0, pos - 3); a <= pos && !near.length; a++) { const pre = text.slice(a, pos + 1); if (pre.length < 2) continue; for (const [k, v] of m) { if (k.startsWith(pre) && k.length - pre.length <= 2) near.push(v[0]); if (near.length >= 3) break; } }
      }
      if (!word) word = text[pos];
    } else {
      const isL = (c) => /[\p{L}\p{M}'’-]/u.test(c || '');
      let a = pos, b = pos; while (a > 0 && isL(text[a - 1])) a--; while (b < text.length && isL(text[b])) b++;
      word = text.slice(a, b).replace(/^['’-]+|['’-]+$/g, '');
    }
    if (!word || !word.trim()) return false;
    const sent = (tl.closest('[data-sent]') || {}).dataset; const sentence = sent ? sent.sent : '';
    const res = LL.lookup(lang, word); if (!res.hit.length && near.length) res.near = near;
    UI.closePop();
    const row = (v) => { const id = v.ref.replace(':i', ':i'); const known = FL.V.known(lang, id);
      return `<div class="pitem"><div class="row">${UI.spk(v.t)}<div class="grow"><span class="term">${T(v.t)}</span>${UI.rd(v.r)}<div class="ko">${esc(v.k)}</div>
      <div class="small mute">${esc(v.title)} · ${known ? '어휘 탭에 있음' : `<button class="link" data-a="popq" data-id="${esc(id)}">어휘 탭에 넣기</button>`}</div></div></div></div>`; };
    const d = document.createElement('div'); d.className = 'pop';
    d.innerHTML = `<div class="row"><b class="grow">${T(word)}</b>${UI.spk(word)}<button class="ib" data-a="popx" aria-label="닫기">✕</button></div>
      ${res.hit.map(row).join('')}${res.near && res.near.length ? '<div class="small mute">비슷한 표제어(활용형일 수 있어요)</div>' + res.near.map(row).join('') : ''}
      <div class="small mute" style="margin-top:8px">${res.hit.length ? '문장과 함께 내 단어로 저장할 수도 있어요.' : '앱 사전에 없는 말이에요. 뜻을 적어 내 단어로 저장하세요.'}</div>
      <div class="row"><input type="text" id="popk" placeholder="뜻" value="${res.hit.length ? esc(res.hit[0].k) : ''}"><button class="btn sm" data-a="popmine" data-t="${esc(word)}" data-s="${esc(sentence || '')}">저장</button></div>`;
    document.body.appendChild(d);
    return true;
  };
})();
