/* Lingua Atlas — 화면 */
(function () {
  'use strict';
  const LL = window.LL;
  const $ = (s, r) => (r || document).querySelector(s);
  const app = $('#app');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = () => LL.S;
  const C = () => LL.courses[S().lang];
  const SPK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  /* 후리가나: 항상 / 배운 한자는 숨김 / 끔 */
  let KJ = null;
  const learnedKanji = () => {
    if (KJ) return KJ;
    KJ = new Set();
    if (S().lang !== 'ja' || !C().ready) return KJ;
    const st = LL.ls(), add = (t) => [...LL.plain(t, 'ja')].forEach((ch) => { if (/[一-龯々]/.test(ch)) KJ.add(ch); });
    C().lessons.forEach((l) => { if (l.t === 'script' && st.done[l.id]) l.items.forEach((it) => add(it.t)); });
    Object.keys(st.srs).forEach((ref) => { const c = st.srs[ref]; if (c.i >= 7 && !ref.includes('>')) { const it = LL.get('ja', ref); if (it && it.ty === 'i') add(it.t); } });
    return KJ;
  };
  function ruby(h, lang) {
    if (lang !== 'ja') return h;
    const m = S().set.rubyMode || (S().set.ruby ? 'all' : 'off');
    if (m === 'off') return h.replace(/\[[^\]]*\]/g, '');
    if (m === 'learned') { const k = learnedKanji(); return h.replace(/([一-龯々〆ヶ]+)\[([^\]]+)\]/g, (x, b, r) => ([...b].every((ch) => k.has(ch)) ? b : `<ruby>${b}<rt>${r}</rt></ruby>`)); }
    return h.replace(/([一-龯々〆ヶ]+)\[([^\]]+)\]/g, '<ruby>$1<rt>$2</rt></ruby>');
  }
  function T(t, lang) { lang = lang || S().lang; return `<span class="tl" lang="${LL.courses[lang].tts}">${ruby(esc(t), lang)}</span>`; }
  const spk = (t, slow) => (LL.hasTTS() ? `<button class="spk" data-a="say" data-t="${esc(t)}"${slow ? ' data-slow="1"' : ''} aria-label="듣기">${SPK}</button>` : '');
  const rd = (r) => (r && S().set.pin ? `<div class="rd">${esc(r)}</div>` : '');
  function md(s, lang) {
    const out = []; let ul = false, tb = false;
    const inl = (x) => ruby(esc(x), lang).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>');
    const close = () => { if (ul) { out.push('</ul>'); ul = false; } if (tb) { out.push('</table>'); tb = false; } };
    (s || '').split('\n').forEach((raw) => {
      const l = raw.trim();
      if (!l) { close(); return; }
      if (l[0] === '|') {
        const cells = l.split('|').slice(1, -1).map((c) => inl(c.trim()));
        if (ul) close();
        if (!tb) { out.push('<table><tr>' + cells.map((c) => `<th>${c}</th>`).join('') + '</tr>'); tb = true; }
        else out.push('<tr>' + cells.map((c) => `<td>${c}</td>`).join('') + '</tr>');
      } else if (l.startsWith('- ')) { if (tb) close(); if (!ul) { out.push('<ul>'); ul = true; } out.push(`<li>${inl(l.slice(2))}</li>`); }
      else if (l.startsWith('## ')) { close(); out.push(`<h3>${inl(l.slice(3))}</h3>`); }
      else if (l.startsWith('?? ')) { close(); const [q, a] = l.slice(3).split('::'); out.push(`<details class="chk"><summary>확인: ${inl(q.trim())}</summary><div>${inl((a || '').trim())}</div></details>`); }
      else { close(); out.push(`<p>${inl(l)}</p>`); }
    });
    close();
    return glossify(out.join(''), lang);
  }
  /* 설명 속 문법 용어의 첫 등장에 밑줄 — 누르면 정의 */
  function glossify(h, lang) {
    const list = LL.termList(lang); if (!list.length) return h;
    const rx = new RegExp(list.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g'), seen = new Set();
    return h.split(/(<[^>]+>)/).map((seg) => (seg[0] === '<' ? seg : seg.replace(rx, (m) => { if (seen.has(m)) return m; seen.add(m); return `<span class="gl" data-g="${esc(m)}">${m}</span>`; }))).join('');
  }
  function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
  function applyLook() {
    const s = S().set;
    const dark = s.theme === 'dark' || (s.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.setProperty('--fs', s.fs + '%');
  }
  const go = (h) => { if (location.hash === '#/' + h) route(); else location.hash = '#/' + h; };
  const lvName = (lv) => (C().levels[lv - 1] || '');
  /* 단어 단위 차이 표시: 빠진 말은 밑줄, 덧붙인 말은 취소선 */
  const diffHtml = (input, target, lang) => {
    const d = LL.diff(input, target, lang);
    return `<div class="diff">${d.ops.map((o) => `<span class="${o.s}">${esc(o.t)}</span>`).join(d.sep)}</div><div class="small mute">밑줄: 빠진 말 · 취소선: 다르거나 불필요한 말</div>`;
  };
  const ttsKinds = (ks) => ks.filter((k) => LL.hasTTS() || (k !== 'hear' && k !== 'dict'));

  /* ---------- 틀 ---------- */
  const ICON = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
    course: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h6"/>',
    review: '<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v11"/>',
    notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    stats: '<path d="M3 20h18M6 20v-6M11 20V8M16 20v-9M21 20V5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M2.5 12h3M18.5 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',
    build: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    drill: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
    test: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12.5 3 3 5-6.5"/>',
    write: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  };
  const ico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  function frame(tab, html, title) {
    const c = S().lang ? C() : null;
    document.documentElement.dataset.lang = c ? c.id : '';
    app.innerHTML = `<div class="shell">
      <header class="top"><a class="brand" href="#/">Lingua Atlas</a>
      ${c ? `<a class="plate-tag" href="#/settings" title="언어 바꾸기·설정"><i></i><span>${esc(c.native)}</span></a><a class="ib" href="#/settings" aria-label="설정">${ico('gear')}</a>` : ''}</header>
      ${title ? `<h1 class="page-title">${title}</h1>` : ''}${html}</div>
      ${c ? `<nav class="tabs">${[['', '홈', 'home'], ['course', '과정', 'course'], ['review', '복습', 'review'], ['notes', '노트', 'notes'], ['stats', '기록', 'stats']]
        .map(([h, n, k]) => `<a href="#/${h}" class="${tab === h ? 'on' : ''}">${ico(k)}<span>${n}</span></a>`).join('')}</nav>` : ''}`;
    window.scrollTo(0, 0);
  }

  /* ---------- 언어 선택 ---------- */
  function vPick() {
    const KO = { en: '영어', ja: '일본어', zh: '중국어', es: '스페인어', ru: '러시아어' };
    frame('', `<p class="lead">언어마다 과정과 기록이 따로 쌓입니다. 언제든 다른 언어로 바꿀 수 있어요.</p>
      <div class="plates">${LL.order.filter((k) => LL.courses[k]).map((k) => {
        const c = LL.courses[k]; const st = S().L[k]; const dn = st ? Object.keys(st.done || {}).length : 0;
        return `<button class="lang-card" data-a="lang" data-l="${k}"><b>${esc(c.native)}</b><span class="ko-name">${esc(KO[k] || c.name)}</span>
          <span class="meta">${(LL.COUNTS || {})[k] || c.lessons.length}개 과<br>${dn ? dn + '개 완료' : '시작 전'}</span></button>`;
      }).join('')}</div>`, '어떤 언어를 배울까요?');
  }

  /* ---------- 홈 ---------- */
  function vHome() {
    if (!S().lang) return vPick();
    const c = C(), st = LL.ls(), log = st.log[LL.dkey()] || { n: 0, ok: 0 };
    const qq = LL.queue(), due = qq.rev.length, nwN = Math.min(qq.nw.length, qq.left), nx = LL.next(S().lang), goal = S().set.goal;
    const doneN = c.lessons.filter((l) => st.done[l.id]).length;
    const types = Object.keys(LL.TYPES).map((t) => [t, c.lessons.filter((l) => l.t === t)]).filter((x) => x[1].length);
    let hero;
    if (nx) {
      let unit = c.lessons.filter((l) => l.lv === nx.lv && l.u === nx.u), at = unit.indexOf(nx);
      if (unit.length > 16) { const a = Math.max(0, Math.min(at - 7, unit.length - 16)); unit = unit.slice(a, a + 16); at = unit.indexOf(nx); }
      const dots = unit.map((l, k) => `${k ? `<s class="${st.done[l.id] && k <= at ? 'd' : ''}"></s>` : ''}<i class="${l === nx ? 'c' : st.done[l.id] ? 'd' : ''}" title="${esc(l.title)}"></i>`).join('');
      hero = `<section class="next"><div class="where"><b>${esc(lvName(nx.lv))}</b><br>${esc(nx.u || '')}</div>
        <h2>${esc(nx.title)}</h2><p class="sub">${esc(nx.sub || LL.TYPES[nx.t])}</p>
        <div class="miniroute" aria-label="이 단원에서의 위치">${dots}</div>
        <a class="btn" href="#/lesson/${nx.id}">${st.tried[nx.id] ? '이어서 학습' : '이 과 시작'}</a></section>`;
    } else hero = `<section class="next"><h2>모든 과를 마쳤어요</h2><p class="sub">복습 카드와 테스트로 실력을 굳혀 보세요.</p><a class="btn" href="#/review">복습하기</a></section>`;
    frame('', `${hero}
      <div class="today">
        <a href="#/stats"><div class="k">오늘 푼 문제</div><div class="v">${log.n}<small>/ ${goal}</small></div><div class="bar"><i style="width:${Math.min(100, (log.n / goal) * 100)}%"></i></div></a>
        <a href="#/review"><div class="k">복습 대기</div><div class="v">${due}${nwN ? `<small>+새 ${nwN}</small>` : ''}</div></a>
        <a href="#/stats"><div class="k">연속 학습</div><div class="v">${LL.streak()}<small>일</small></div></a>
      </div>
      <div class="group">
        <a class="tool" href="#/build">${ico('build')}<div><b>맞춤 학습 구성</b><span class="d">연습할 과와 문제 방식을 골라요</span></div></a>
        <a class="tool" href="#/drill">${ico('drill')}<div><b>형태 드릴</b><span class="d">활용·변화형을 빠르게 떠올리는 연습</span></div></a>
        <a class="tool" href="#/tests">${ico('test')}<div><b>테스트·진단</b><span class="d">단계 테스트, 레벨 진단, 어휘량 측정</span></div></a>
        <a class="tool" href="#/write2">${ico('write')}<div><b>자유 작문·AI 회화</b><span class="d">글을 쓰고 첨삭받거나 상황 대화를 해요</span></div></a>
      </div>
      <div class="group"><h2>영역별로 보기</h2>
        ${types.map(([t, ls]) => { const d = ls.filter((l) => st.done[l.id]).length;
          return `<a class="lesson" href="#/course/${t}"><div class="grow"><span class="ttl">${LL.TYPES[t]}</span></div><span class="small mute">${d} / ${ls.length}</span></a>`; }).join('')}
      </div>
      <p class="small mute center">전체 ${c.lessons.length}과 중 ${doneN}과 완료. 권장 순서를 따르지 않고 어느 과든 열 수 있어요.</p>`);
  }

  /* ---------- 과정 ---------- */
  let F = { lv: 0, t: '', q: '' };
  function vCourse(arg) {
    if (arg) { F.t = LL.TYPES[arg] ? arg : ''; history.replaceState(null, '', '#/course'); }
    const c = C(), st = LL.ls();
    const q = F.q.trim().toLowerCase();
    const ls = c.lessons.filter((l) => (!F.lv || l.lv === F.lv) && (!F.t || l.t === F.t) && (!q || (l.title + ' ' + (l.sub || '')).toLowerCase().includes(q)));
    let hits = [];
    if (q.length >= 1) {
      c.lessons.forEach((l) => {
        l.items.forEach((it) => { if ((LL.plain(it.t, c.id) + ' ' + it.k + ' ' + it.r).toLowerCase().includes(q)) hits.push([l, it.t, it.k]); });
        l.ex.forEach((e) => { if ((LL.plain(e.t, c.id) + ' ' + e.k).toLowerCase().includes(q)) hits.push([l, e.t, e.k]); });
      });
      hits = hits.slice(0, 40);
    }
    const group = {};
    ls.forEach((l) => (group[l.lv] = group[l.lv] || []).push(l));
    const nItems = c.lessons.reduce((a, l) => a + (l.t === 'script' ? 0 : l.items.length), 0);
    frame('course', `
      <details class="card scope"><summary>이 과정의 범위 (수록 어휘 약 ${nItems.toLocaleString()}개)</summary>
        <p class="mute">단계 이름의 시험 등급은 <b>지향점</b>입니다. 원어민에 가까운 이해에는 보통 8,000~10,000 단어 이상과 수백 시간의 읽기·듣기가 필요합니다. 이 과정은 그 뼈대(발음·문법·핵심 어휘·표현)를 체계적으로 다지는 곳이고, 읽기 과의 <b>단어 탭 사전</b>과 <b>본문 가리고 듣기</b>, 외부의 책·영상·대화를 함께 쓰세요.</p></details>
      <input type="search" id="q" placeholder="과 제목·단어·예문 검색" value="${esc(F.q)}">
      <div class="chips" style="margin-top:10px">${['전체'].concat(c.levels).map((n, i) => `<span class="chip ${F.lv === i ? 'on' : ''}" data-a="flv" data-v="${i}">${esc(n)}</span>`).join('')}</div>
      <div class="chips"><span class="chip ${!F.t ? 'on' : ''}" data-a="ft" data-v="">모든 영역</span>${Object.keys(LL.TYPES).filter((t) => c.lessons.some((l) => l.t === t)).map((t) => `<span class="chip ${F.t === t ? 'on' : ''}" data-a="ft" data-v="${t}">${LL.TYPES[t]}</span>`).join('')}</div>
      ${Object.keys(group).map((lv) => { const all = group[lv], d = all.filter((l) => st.done[l.id]).length;
        return `<div class="lvhead"><h2>${esc(lvName(+lv))}</h2><span>${d} / ${all.length}</span></div>
        <div class="bar" style="margin:0 0 6px"><i style="width:${(d / all.length) * 100}%"></i></div>
        <div class="route">${unitBlocks(all)}</div>`; }).join('') || (hits.length ? '' : '<p class="mute center">조건에 맞는 과가 없습니다.</p>')}
      ${hits.length ? `<div class="card"><h2>단어·예문 검색 결과</h2>${hits.map(([l, t, k]) => `<a class="lesson" href="#/lesson/${l.id}"><div class="grow">${T(t)}<div class="small mute">${esc(k)} · ${esc(l.title)}</div></div></a>`).join('')}</div>` : ''}`, '과정');
    const qi = $('#q');
    qi.oninput = () => { F.q = qi.value; clearTimeout(qi._t); qi._t = setTimeout(() => { vCourse(); const n = $('#q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 350); };
  }
  function unitBlocks(all) {
    const st = LL.ls(), us = [], by = {};
    all.forEach((l) => { if (!by[l.u]) { by[l.u] = []; us.push(l.u); } by[l.u].push(l); });
    return us.map((u) => { const key = 'u:' + by[u][0].lv + ':' + u, t = st.tests[key];
      const dn = by[u].filter((l) => st.done[l.id]).length;
      return `<div class="unit${dn === by[u].length ? ' full' : ''}"><span>${esc(u)}</span><small>${dn}/${by[u].length}</small>
        <button class="ib small" data-a="utest" data-lv="${by[u][0].lv}" data-u="${esc(u)}">단원 테스트${t ? ' ' + t.best + '%' : ''}</button></div>${by[u].map(lessonRow).join('')}`; }).join('');
  }
  function lessonRow(l) {
    const d = LL.ls().done[l.id], m = LL.ls().marks[l.id], tr = !d && LL.ls().tried[l.id], nx = LL.next(S().lang);
    return `<a class="lesson${d ? ' is-done' : ''}${nx === l ? ' is-next' : ''}" href="#/lesson/${l.id}"><div class="grow"><span class="badge">${LL.TYPES[l.t]}</span> <span class="ttl">${esc(l.title)}</span>${m ? ' ★' : ''}
      <div class="small mute">${esc(l.sub || '')}</div></div>${d ? `<span class="done">완료 ${d.best}%</span>` : tr ? `<span class="small mute">시도 ${tr}%</span>` : ''}</a>`;
  }

  /* ---------- 과 보기 ---------- */
  function vLesson(id) {
    const c = C(), l = c.byId[id];
    if (!l) return go('course');
    const st = LL.ls(), ix = c.lessons.indexOf(l), pv = c.lessons[ix - 1], nx = c.lessons[ix + 1];
    const r = LL.refs(c.id, l), inSrs = r.i.concat(r.s).filter((x) => st.srs[x]).length, total = r.i.length + r.s.length;
    const canWrite = l.items.length && (l.t === 'script' || c.id === 'zh' || c.id === 'ja' || (c.id === 'ru' && l.lv === 1));
    const isGrid = l.t === 'script' && l.items.every((it) => [...LL.plain(it.t, c.id)].length <= 3);
    const itemsHtml = !l.items.length ? '' : isGrid
      ? `<div class="card"><h2>표 — 눌러서 듣기</h2><div class="chargrid">${l.items.map((it) => `<button data-a="say" data-t="${esc(it.t)}"><b>${T(it.t)}</b>${(it.r || it.k).length <= 7 ? `<small>${esc(it.r || it.k)}</small>` : ''}</button>`).join('')}</div>
         ${l.items.some((it) => it.ex || (it.r || it.k).length > 7) ? l.items.map((it) => `<div class="item"><div class="row">${spk(it.t)}<div class="grow"><span class="term">${T(it.t)}</span> <span class="rd">${esc(it.r)}</span><div class="ko">${esc(it.k)}</div></div></div>
          ${it.ex ? `<div class="exl"><div class="row">${spk(it.ex)}<div class="grow">${T(it.ex)}<div class="ko mute small">${esc(it.exk)}</div></div></div></div>` : ''}</div>`).join('') : ''}</div>`
      : `<div class="card"><h2>${l.t === 'idiom' ? '표현' : '어휘'} ${l.items.length}개</h2>${l.items.map((it) => `<div class="item"><div class="row">${spk(it.t)}<div class="grow"><span class="term">${T(it.t)}</span>${rd(it.r)}<div class="ko">${esc(it.k)}</div></div></div>
          ${it.ex ? `<div class="exl"><div class="row">${spk(it.ex)}<div class="grow">${T(it.ex)}<div class="ko mute small">${esc(it.exk)}</div></div></div></div>` : ''}</div>`).join('')}</div>`;
    const exHtml = !l.ex.length ? '' : `<div class="card"><div class="row"><h2 class="grow">${l.t === 'read' ? '본문' : l.t === 'phrase' ? '표현' : '예문'}</h2>
        ${LL.hasTTS() ? '<button class="btn sm ghost" data-a="sayall">전체 듣기</button>' : ''}</div>
        ${l.ex.map((e) => `<div class="sent"><div class="row">${spk(e.t)}<div class="grow">${T(e.t)}${rd(e.r)}<div class="ko mute">${esc(e.k)}</div>${e.n ? `<div class="note">${esc(e.n)}</div>` : ''}</div></div></div>`).join('')}</div>`;
    frame('course', `
      <div class="lmeta"><a href="#/course">과정</a><span>${esc(lvName(l.lv))}</span><span>${esc(l.u)}</span><span class="badge">${LL.TYPES[l.t]}</span>
        ${st.done[l.id] ? `<span class="badge">완료 ${st.done[l.id].best}%</span>` : ''}</div>
      <div class="lhead"><h1>${esc(l.title)}</h1><button class="ib" data-a="mark" data-id="${l.id}" aria-label="북마크">${st.marks[l.id] ? '★' : '☆'}</button></div>
      ${l.body ? `<div class="card body">${md(l.body, c.id)}</div>` : ''}
      ${(l.bx || []).length ? `<details class="card lk"><summary><b>설명에 나온 표현 ${l.bx.length}개</b> <span class="small mute">연습·복습에 함께 나옵니다</span></summary>
        ${l.bx.map((it) => `<div class="item"><div class="row">${spk(it.t)}<div class="grow"><span class="term">${T(it.t)}</span><div class="ko">${esc(it.k)}</div></div></div></div>`).join('')}</details>` : ''}
      <div class="row wrap" style="margin:0 0 10px"><span class="chip" data-a="hideko">뜻 가리기</span>
        ${l.ex.length ? '<span class="chip" data-a="hidetl">본문 가리고 듣기</span>' : ''}
        ${c.id === 'ja' ? `<span class="chip on" data-a="ruby">후리가나: ${{ all: '항상', learned: '배운 한자 숨김', off: '끔' }[S().set.rubyMode || 'all']}</span>` : ''}${c.id === 'zh' ? `<span class="chip ${S().set.pin ? 'on' : ''}" data-a="pin">병음</span>` : ''}</div>
      <p class="small mute" style="margin:-4px 0 10px">예문·본문의 단어를 누르면 뜻을 찾아 줍니다.</p>
      <div id="lz" class="lk">${l.t === 'read' ? exHtml + itemsHtml : itemsHtml + exHtml}</div>
      ${l.quiz.length ? `<p class="small mute">확인 문제 ${l.quiz.length}개가 연습에 포함됩니다.</p>` : ''}
      <div class="grid2" style="margin-bottom:10px"><button class="btn" data-a="start" data-id="${l.id}">연습 시작</button><a class="btn ghost" href="#/build/${l.id}">연습 방식 선택</a></div>
      ${l.ex.length || l.items.some((it) => it.ex) ? `<a class="btn plain block" href="#/shadow/${l.id}" style="margin-bottom:10px">섀도잉 (듣고 바로 따라 말하기)</a>` : ''}
      <p class="small mute">연습 정답률 ${S().set.pass || 80}% 이상이면 완료로 기록되고${S().set.autoSrs ? ', 이 과의 항목이 복습 카드 대기열에 들어갑니다' : ''}.</p>
      <div class="grid2" style="margin-bottom:12px">${canWrite ? `<a class="btn plain" href="#/write/${l.id}">손으로 쓰기</a>` : ''}
        ${total ? `<button class="btn plain" data-a="addsrs" data-id="${l.id}">${inSrs >= total ? '복습 카드 등록됨' : '복습 카드에 추가'}</button>` : ''}</div>
      <div class="card"><h2>내 메모</h2><textarea id="memo" placeholder="이 과에서 기억할 점을 적어 두세요.">${esc(st.notes[l.id] || '')}</textarea></div>
      <div class="row">${pv ? `<a class="btn plain sm" href="#/lesson/${pv.id}">‹ 이전</a>` : ''}<span class="grow"></span>${nx ? `<a class="btn plain sm" href="#/lesson/${nx.id}">다음 ›</a>` : ''}</div>`);
    const memo = $('#memo');
    memo.onchange = () => { if (memo.value.trim()) st.notes[l.id] = memo.value; else delete st.notes[l.id]; LL.save(); };
  }

  /* ---------- 맞춤 학습 구성 ---------- */
  let B = null;
  function vBuild(id) {
    const c = C(), st = LL.ls();
    if (!B || B.lang !== c.id || (id || '') !== B.id) B = { lang: c.id, id: id || '', lv: [], t: [], scope: 'all' };
    const set = S().set, one = id && c.byId[id];
    const kinds = Object.keys(LL.KINDS).filter((k) => (k !== 'hear' && k !== 'dict') || LL.hasTTS());
    const pool = one ? [one] : buildPool();
    frame('', `
      ${one ? `<p>대상: <b>${esc(one.title)}</b></p>` : `
      <div class="card"><h2>범위</h2><div class="small mute">단계 (선택 안 하면 전체)</div>
        <div class="chips">${c.levels.map((n, i) => `<span class="chip ${B.lv.includes(i + 1) ? 'on' : ''}" data-a="blv" data-v="${i + 1}">${esc(n)}</span>`).join('')}</div>
        <div class="small mute">영역 (선택 안 하면 전체)</div>
        <div class="chips">${Object.keys(LL.TYPES).filter((t) => c.lessons.some((l) => l.t === t)).map((t) => `<span class="chip ${B.t.includes(t) ? 'on' : ''}" data-a="bt" data-v="${t}">${LL.TYPES[t]}</span>`).join('')}</div>
        <div class="small mute">대상</div>
        <div class="chips">${[['all', '전체'], ['done', '학습한 과만'], ['new', '아직 안 한 과만'], ['mark', '북마크한 과만']].map(([v, n]) => `<span class="chip ${B.scope === v ? 'on' : ''}" data-a="bscope" data-v="${v}">${n}</span>`).join('')}</div>
        <div class="small mute">해당하는 과: ${pool.length}개</div></div>`}
      <div class="card"><h2>연습 방식</h2><div class="chips">${kinds.map((k) => `<span class="chip ${set.kinds.includes(k) ? 'on' : ''}" data-a="bkind" data-v="${k}">${LL.KINDS[k][0]}</span>`).join('')}</div>
        <div class="small mute">따라 말하기는 마이크 권한이 필요하며, 음성 인식은 Chrome·Safari에서 동작합니다.</div></div>
      <div class="card"><h2>문제 수</h2><div class="chips">${[10, 15, 20, 30, 50].map((n) => `<span class="chip ${set.count === n ? 'on' : ''}" data-a="bcount" data-v="${n}">${n}</span>`).join('')}</div>
        <h2 style="margin-top:10px">선택형 문제 시간 제한</h2><div class="chips">${[[0, '없음'], [15, '15초'], [10, '10초'], [6, '6초 (유창성)']].map(([n, t]) => `<span class="chip ${(set.limit || 0) === n ? 'on' : ''}" data-a="blimit" data-v="${n}">${t}</span>`).join('')}</div>
        <div class="small mute">시간 제한은 생각하지 않고 바로 떠오를 만큼 익숙해졌는지 확인하는 연습입니다.</div></div>
      <button class="btn block" data-a="bstart" ${pool.length && set.kinds.length ? '' : 'disabled'}>시작</button>`, '맞춤 학습 구성');
  }
  function buildPool() {
    const c = C(), st = LL.ls();
    return c.lessons.filter((l) => (!B.lv.length || B.lv.includes(l.lv)) && (!B.t.length || B.t.includes(l.t)) &&
      (B.scope === 'all' || (B.scope === 'done' && st.done[l.id]) || (B.scope === 'new' && !st.done[l.id]) || (B.scope === 'mark' && st.marks[l.id])));
  }

  /* ---------- 연습 ---------- */
  let P = null;
  function startSession(list, opt) {
    if (!list.length) { toast('이 조건으로 만들 수 있는 문제가 없습니다.'); return; }
    P = Object.assign({ list, i: 0, ok: 0, start: Date.now(), wrongs: [], done: false }, opt || {});
    go('practice');
  }
  const typing = (k) => `<textarea id="inp" lang="${C().tts}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" style="margin-top:10px"></textarea>
        <div class="row" style="margin-top:8px"><button class="btn plain sm" data-a="skip">모르겠음</button><span class="grow"></span><button class="btn" data-a="typecheck">확인</button></div>`;
  function vPractice() {
    if (!P) return go('');
    clearTimeout(P.timer);
    if (P.i >= P.list.length && P.more && P.more()) return vPractice();
    if (P.i >= P.list.length) return vResult();
    const ex = P.list[P.i]; P.cur = { answered: false, picked: [] };
    const head = `<div class="row" style="margin-bottom:10px"><div class="grow"><div class="bar"><i style="width:${(P.i / P.list.length) * 100}%"></i></div></div>
      <span class="small mute">${P.i + 1} / ${P.list.length}</span><button class="ib small" data-a="quit">종료</button></div>
      <div class="small mute">${LL.KINDS[ex.kind][0]} · ${esc(ex.title)}</div>`;
    let b = '';
    const k = ex.kind, lim = ex.choices && !P.placement && !P.vtest ? S().set.limit || 0 : 0;
    if (ex.choices) {
      const prompt = ex.hideQ ? `<div class="row" style="margin:14px 0">${spk(ex.audio)}<button class="btn plain sm" data-a="say" data-t="${esc(ex.audio)}" data-slow="1">느리게</button><span class="mute">듣고 알맞은 뜻을 고르세요.</span></div>`
        : ex.qtl ? `<div class="row"><div class="prompt grow">${T(ex.q)}${k === 'mean' ? rd(ex.r) : ''}</div>${ex.audio ? spk(ex.audio) : ''}</div>`
        : `<div class="prompt">${k === 'quiz' ? ruby(esc(ex.q), ex.lang) : esc(ex.q)}</div>`;
      b = `${prompt}<div class="choices">${ex.choices.map((ch, i) => `<button class="choice" data-a="pick" data-i="${i}">${ex.tl ? T(ch) : esc(ch)}</button>`).join('')}
        ${P.vtest ? '<button class="choice" data-a="pick" data-i="-1">모름</button>' : ''}</div>${lim ? `<div class="tbar"><i style="animation-duration:${lim}s"></i></div>` : ''}`;
    } else if (k === 'order') {
      P.cur.pool = LL.shuffle(ex.tokens.map((t, i) => ({ t, i })));
      b = `<div class="prompt">${esc(ex.q)}</div><div class="small mute">아래 조각을 순서대로 눌러 문장을 만드세요.</div>
        <div class="tokens" id="ans"></div><div class="tokens" id="pool" style="border-style:solid">${P.cur.pool.map((o, n) => `<button class="tok" data-a="tok" data-n="${n}">${T(o.t)}</button>`).join('')}</div>
        <div class="row"><button class="btn plain sm" data-a="tokclear">지우기</button><span class="grow"></span><button class="btn" data-a="ordercheck">확인</button></div>`;
    } else if (k === 'cloze') {
      const infl = LL.norm(LL.plain(ex.cz.ans, ex.lang)) !== LL.norm(LL.plain(ex.cz.hint, ex.lang));
      b = `<div class="prompt">${T(ex.cz.pre)}<span class="blank">＿＿＿</span>${T(ex.cz.post)}</div><div class="mute">${esc(ex.k)}</div>
        <div class="small mute" style="margin-top:4px">빈칸: ${esc(ex.hint)}${infl ? ` · 기본형 ${T(ex.cz.hint)} (알맞게 바꿔 쓰세요)` : ''}</div>` + typing();
    } else if (k === 'dict' || k === 'compose') {
      b = (k === 'dict' ? `<div class="row" style="margin:14px 0">${spk(ex.audio)}<button class="btn plain sm" data-a="say" data-t="${esc(ex.audio)}" data-slow="1">느리게</button><span class="mute">들은 문장을 그대로 적으세요.</span></div>`
        : `<div class="prompt">${esc(ex.q)}</div><div class="small mute">${esc(C().name)}로 옮겨 쓰세요.</div>`) + typing();
    } else if (k === 'speak') {
      b = `<div class="row"><div class="prompt grow">${T(ex.target)}${rd(ex.r)}</div>${spk(ex.audio)}</div><div class="mute">${esc(ex.k)}</div>
        <p class="small mute">먼저 듣고, 같은 속도와 억양으로 따라 말해 보세요.${SR ? ' 발음 인식 결과로 자동 채점됩니다.' : ''}</p>
        <div class="row wrap">${SR ? '<button class="btn" data-a="sr">발음 인식 시작</button>' : ''}<button class="btn plain" data-a="rec">녹음해서 비교</button></div>
        <div id="srout"></div><div class="row" style="margin-top:12px"><button class="btn plain grow" data-a="self" data-v="0">아직 어색함</button><button class="btn ghost grow" data-a="self" data-v="1">자연스럽게 됨</button></div>`;
    }
    frame('', `${head}<div class="card pq" style="margin-top:8px">${b}<div id="fb"></div></div>`);
    if (ex.audio && !ex.noAuto && k !== 'speak') setTimeout(() => LL.say(ex.audio), 250);
    const inp = $('#inp'); if (inp) inp.focus();
    if (lim) P.timer = setTimeout(() => { if (P && !P.cur.answered && P.list[P.i] === ex) timeout(ex); }, lim * 1000);
  }
  function timeout(ex) {
    app.querySelectorAll('.choice').forEach((b, i) => { if (ex.choices[i] === ex.answer) b.classList.add('ok'); });
    settle(false, `<div>시간 초과</div><div class="mute">정답: ${ex.tl ? T(ex.answer) : esc(ex.answer)}</div>`);
  }
  /* 틀린 문제는 알맞은 종류의 복습 카드로 들어간다 */
  const cardFor = (ex) => {
    const it = LL.get(ex.lang, ex.ref); if (!it) return ex.ref;
    if (ex.kind === 'quiz' || it.l.t === 'script') return ex.ref;
    if (ex.kind === 'hear' || ex.kind === 'dict') return ex.ref + '>a';
    if (ex.kind === 'cloze') return ex.ref + '>c';
    if (ex.kind === 'word' || ex.kind === 'compose') return ex.ref + '>p';
    return ex.ref;
  };
  function settle(ok, html, cls) {
    const ex = P.list[P.i], st = LL.ls();
    if (P.cur.answered) return;
    P.cur.answered = true; clearTimeout(P.timer);
    if (!P.vtest) LL.logAnswer(ex.skill, ok);
    const wk = ex.ref + '|' + ex.kind;
    if (ok) {
      P.ok++;
      if (st.wrong[wk]) { st.wrong[wk].c--; if (st.wrong[wk].c <= 0) delete st.wrong[wk]; }
      const cr = cardFor(ex), cd = st.srs[cr]; if (cd && !cd.n && cd.d <= LL.day()) LL.grade(cr, 2);
    } else {
      P.wrongs.push(ex);
      if (!P.vtest) { st.wrong[wk] = { c: ((st.wrong[wk] || {}).c || 0) + 1, at: Date.now() }; const cr = cardFor(ex); LL.addCard(cr, true); LL.grade(cr, 0); }
    }
    if (P.placement || P.vtest) (P.plv[ex.lv] = P.plv[ex.lv] || [0, 0])[ok ? 0 : 1]++;
    LL.save();
    $('#fb').innerHTML = `<div class="fb ${cls || (ok ? 'ok' : 'no')}"><b>${ok ? '정답' : '오답'}</b>${html || ''}</div>
      <div class="row" style="margin-top:12px">${P.placement || P.vtest || P.test ? '' : `<a class="small" href="#/lesson/${ex.lesson}" data-a="peek">이 과 보기</a>`}<span class="grow"></span><button class="btn" data-a="next" id="nextb">다음</button></div>`;
    app.querySelectorAll('.pq .btn:not(#nextb), .pq .choice, .pq .tok, .pq textarea').forEach((e) => (e.disabled = true));
    if (ex.audioAfter) LL.say(ex.audioAfter);
    const nb = $('#nextb'); if (nb) nb.focus();
  }
  const model = (ex) => (ex.kind === 'cloze' ? `<div style="margin-top:4px">${T(ex.full)} ${spk(ex.full)}</div><div class="small mute">빈칸: ${T(ex.target)}</div>` : `<div style="margin-top:4px">${T(ex.target)} ${spk(ex.target)}${rd(ex.r)}</div>`);
  function vResult() {
    const st = LL.ls(), n = P.list.length, pct = Math.round((P.ok / n) * 100), pass = S().set.pass || 80;
    let note = '';
    if (!P.done) {
      P.done = true;
      LL.logTime((Date.now() - P.start) / 1000);
      if (P.lessonId) {
        st.tried[P.lessonId] = Math.max(st.tried[P.lessonId] || 0, pct);
        if (pct >= pass) {
          const first = !st.done[P.lessonId], d = st.done[P.lessonId] || { n: 0, best: 0 };
          st.done[P.lessonId] = { n: d.n + 1, best: Math.max(d.best, pct), at: Date.now() };
          if (first && S().set.autoSrs) { P.added = LL.autoCards(C().id, C().byId[P.lessonId]); KJ = null; }
        } else P.fail = true;
      }
      if (P.test) { const t = st.tests[P.test] || { best: 0, n: 0 }; st.tests[P.test] = { best: Math.max(t.best, pct), n: t.n + 1, at: Date.now(), last: pct }; }
      if (P.placement) {
        let lv = 1;
        for (let i = 1; i <= 5; i++) { const r = P.plv[i]; if (r && r[0] / (r[0] + r[1]) >= 0.7) lv = Math.min(5, i + 1); else break; }
        st.lv = lv; P.setLv = lv;
      }
      if (P.vtest) {
        let est = 0, tot = 0;
        for (let i = 1; i <= 5; i++) { const r = P.plv[i], N = P.pool[i] || 0; tot += N; if (r) est += (r[0] / (r[0] + r[1])) * N; }
        st.vsize = { est: Math.round(est), tot, at: Date.now() }; P.est = st.vsize;
      }
      LL.save();
    }
    if (P.lessonId) note = P.fail ? `<p class="small">완료 기준(${pass}%)에 못 미쳐 <b>시도함</b>으로 기록했습니다. 틀린 문제를 다시 풀고 한 번 더 도전하세요.</p>`
      : `<p class="small">이 과를 <b>완료</b>했습니다.${P.added ? ` 복습 카드 ${P.added}장이 대기열에 들어갔습니다(하루 ${S().set.newCap}장씩 소개).` : ''}</p>`;
    if (P.test) note = `<p class="small">${pct >= pass ? '통과했습니다.' : `통과 기준은 ${pass}%입니다. 약한 영역을 복습한 뒤 다시 보세요.`}</p>`;
    const nx = P.lessonId && !P.fail ? C().lessons[C().lessons.indexOf(C().byId[P.lessonId]) + 1] : null;
    const bySkill = {}; P.list.slice(0, n).forEach((ex, i) => { const b = (bySkill[ex.skill] = bySkill[ex.skill] || [0, 0]); b[0]++; if (!P.wrongs.includes(ex)) b[1]++; });
    frame('', `<div class="card center"><div class="small mute">정답률</div><div class="big">${pct}%</div><div class="mute">${n}문제 중 ${P.ok}문제 · ${Math.max(1, Math.round((Date.now() - P.start) / 60000))}분</div>${note}
        ${P.placement ? `<p>권장 시작 단계: <b>${esc(lvName(P.setLv))}</b><br><span class="small mute">홈의 "이어서 학습"이 이 단계부터 안내합니다. 아래 단계도 언제든 열 수 있습니다.</span></p>` : ''}
        ${P.vtest ? `<p>이 앱에 수록된 어휘 ${P.est.tot.toLocaleString()}개 중 약 <b>${P.est.est.toLocaleString()}개</b>를 아는 것으로 추정됩니다.<br><span class="small mute">"모름"을 솔직하게 고를수록 정확합니다. 단계마다 8개씩 표본을 뽑아 추정합니다.</span></p>` : ''}</div>
      ${Object.keys(bySkill).length > 1 ? `<div class="card"><h2>영역별</h2>${Object.keys(bySkill).map((k) => { const b = bySkill[k]; return `<div class="kv"><span>${k}</span><b>${b[1]}/${b[0]}</b></div>`; }).join('')}</div>` : ''}
      ${P.wrongs.length ? `<div class="card"><h2>틀린 문제 ${P.wrongs.length}개</h2><div class="small mute">${P.vtest ? '' : '오답 노트와 복습 카드에 자동으로 들어갔습니다.'}</div>
        ${P.wrongs.map((ex) => `<div class="sent">${ex.full ? T(ex.full) : ex.target ? T(ex.target) : ex.qtl ? T(ex.q) : ruby(esc(ex.q), ex.lang)}<div class="small mute">${ex.target ? esc(ex.q || ex.k || '') : '정답: ' + (ex.tl ? T(ex.answer) : esc(ex.answer))}</div></div>`).join('')}</div>
        ${P.vtest ? '' : '<button class="btn block ghost" data-a="retry" style="margin-bottom:10px">틀린 문제만 다시</button>'}` : ''}
      <div class="grid2">${nx ? `<a class="btn" href="#/lesson/${nx.id}">다음 과</a>` : P.lessonId ? `<a class="btn" href="#/lesson/${P.lessonId}">과로 돌아가기</a>` : '<a class="btn" href="#/course">과정으로</a>'}<a class="btn plain" href="#/">홈</a></div>`, '결과');
  }

  /* ---------- 복습 ---------- */
  let R = null;
  function vReview() {
    const st = LL.ls(), qq = LL.queue(), due = qq.rev.concat(qq.nw.slice(0, qq.left));
    if (!R || R.lang !== S().lang) R = { lang: S().lang, show: false };
    const total = Object.keys(st.srs).length;
    const addForm = `<div class="card"><h2>내 단어 추가</h2><input type="text" id="cf" placeholder="${esc(C().name)} 단어·문장" lang="${C().tts}"><input type="text" id="cb" placeholder="뜻" style="margin-top:8px">
      <button class="btn sm plain" data-a="addcustom" style="margin-top:8px">추가</button><div class="small mute" style="margin-top:6px">직접 만난 표현을 넣어 두면 복습 주기에 함께 돌아옵니다.</div></div>`;
    if (!due.length) {
      return frame('review', `<div class="card center"><p><b>지금 복습할 카드가 없습니다.</b></p><p class="mute small">등록된 카드 ${total}장${qq.nw.length ? ` · 대기 중인 새 카드 ${qq.nw.length}장(오늘 한도를 다 썼습니다. 설정에서 하루 새 카드 수를 바꿀 수 있습니다)` : ''}. 과를 ${S().set.pass || 80}% 이상으로 마치면 그 과의 카드가 자동으로 들어오고, 연습에서 틀린 항목도 들어옵니다.</p>
        <a class="btn" href="#/course">과정 보기</a></div>${addForm}`, '복습');
    }
    const ref = due[0], it = LL.get(S().lang, ref), cd = st.srs[ref], lang = S().lang;
    if (R.ref !== ref) R = { lang, ref, show: false };
    const iv = (q) => { const n = LL.nextIv(cd, q); return n === 0 ? '곧 다시' : n + '일 뒤'; };
    const grades = (qs) => `<div class="grades">${[['다시', 0], ['어려움', 1], ['알맞음', 2], ['쉬움', 3]].filter((x) => qs.includes(x[1])).map(([n, q]) => `<button class="btn ${q === 2 ? '' : 'plain'}" data-a="grade" data-q="${q}" data-ref="${esc(ref)}">${n}<small>${iv(q)}</small></button>`).join('')}</div>`;
    const foot = `<div class="row" style="margin-top:10px"><a class="small" href="#/lesson/${it.l.id}">이 과 보기</a><span class="grow"></span><button class="ib small" data-a="delcard" data-ref="${esc(ref)}">카드 삭제</button></div>`;
    const tag = cd.n ? '<span class="badge">새 카드</span> ' : '';
    const mode = it.ty === 'q' ? 'q' : it.mode || '';
    const label = { q: '문법·어법 문제', p: '한국어 → ' + C().name + ' 쓰기', c: '빈칸 채우기', a: '듣고 이해하기', '': it.ty === 'i' ? '뜻 떠올리기' : '문장 이해' }[mode];
    const meaning = () => `${rd(it.r)}<p style="font-size:1.1rem">${esc(it.k)}</p>${it.ex ? `<div class="mute">${T(it.ex)}<br><span class="small">${esc(it.exk)}</span></div>` : ''}${it.n ? `<div class="small" style="color:var(--warn)">${esc(it.n)}</div>` : ''}`;
    const big = (t) => `<div class="row" style="justify-content:center"><span class="term"${LL.plain(t, lang).length > 10 ? ' style="font-size:1.25rem"' : ''}>${T(t)}</span>${spk(t)}</div>`;
    let body = '';
    if (mode === 'q') {
      if (!R.ch) R.ch = LL.shuffle([it.q.a].concat(it.q.w));
      body = `<div class="card"><div class="prompt">${ruby(esc(it.q.q), lang)}</div><div class="choices">${R.ch.map((c, i) => `<button class="choice ${R.show ? (c === it.q.a ? 'ok' : i === R.pick ? 'no' : '') : ''}" data-a="rpick" data-i="${i}" ${R.show ? 'disabled' : ''}>${T(c)}</button>`).join('')}</div>
        ${R.show ? `${it.q.why ? `<div class="mute" style="margin-top:6px">${ruby(esc(it.q.why), lang)}</div>` : ''}` : ''}</div>
        ${R.show ? (R.ok ? grades([1, 2, 3]) : `<button class="btn block" data-a="grade" data-q="0" data-ref="${esc(ref)}">다음 (곧 다시)</button>`) + foot : ''}`;
    } else if (mode === 'p' || mode === 'c') {
      const prompt = mode === 'c'
        ? `<div class="prompt">${T(it.cz.pre)}<span class="blank">＿＿＿</span>${T(it.cz.post)}</div><div class="mute">${esc(it.exk)}</div><div class="small mute">빈칸: ${esc(it.k)}${LL.norm(LL.plain(it.cz.ans, lang)) !== LL.norm(LL.plain(it.t, lang)) ? ' · 기본형 ' + T(it.t) : ''}</div>`
        : `<div class="prompt">${esc(it.k)}</div>${it.ty === 'i' && it.exk ? `<div class="small mute">예: ${esc(it.exk)}</div>` : ''}`;
      const target = mode === 'c' ? it.cz.ans : it.t;
      body = `<div class="card">${prompt}
        ${R.show ? `<div class="fb ${R.ok ? 'ok' : 'no'}"><b>${R.ok ? '정답' : '다시 볼 카드'}</b>${R.ok ? '' : `<div class="small">내 답: ${esc(R.v)}</div>`}
          ${mode === 'c' ? `<div>${T(it.ex)} ${spk(it.ex)}</div>` : big(target)}${!R.ok && it.ty !== 'i' ? diffHtml(R.v, target, lang) : ''}</div>`
          : `<textarea id="inp" lang="${C().tts}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" style="margin-top:10px"></textarea>
          <div class="row" style="margin-top:8px"><button class="btn plain sm" data-a="rskip">모르겠음</button><span class="grow"></span><button class="btn" data-a="rcheck">확인</button></div>`}</div>
        ${R.show ? (R.ok ? grades([1, 2, 3]) : `<div class="grid2"><button class="btn" data-a="grade" data-q="0" data-ref="${esc(ref)}">다음 (곧 다시)</button><button class="btn plain" data-a="rmine">내 답도 맞음</button></div>`) + foot : ''}`;
    } else if (mode === 'a') {
      body = `<div class="card flash">${R.show ? big(it.t) + meaning() : `<div class="row" style="justify-content:center;margin:18px 0">${spk(it.t)}<button class="btn plain sm" data-a="say" data-t="${esc(it.t)}" data-slow="1">느리게</button></div><p class="mute small">글자 없이 듣고 뜻을 떠올린 뒤 확인하세요.</p>`}</div>
        ${R.show ? grades([0, 1, 2, 3]) + foot : '<button class="btn block" data-a="reveal">확인</button>'}`;
    } else {
      body = `<div class="card flash">${big(it.t)}${R.show ? meaning() : '<p class="mute small">뜻을 떠올린 뒤 확인하세요.</p>'}</div>
        ${R.show ? grades([0, 1, 2, 3]) + foot : '<button class="btn block" data-a="reveal">뜻 확인</button>'}`;
    }
    frame('review', `<div class="small mute" style="margin-bottom:8px">${tag}${label} · 복습 ${qq.rev.length} · 새 카드 ${Math.min(qq.nw.length, qq.left)} 남음 · ${esc(it.l.title)}</div>${body}`, '복습');
    if (!R.show && (mode === 'a' || mode === '')) setTimeout(() => LL.say(it.t), 200);
    if (R.show && mode === 'c') setTimeout(() => LL.say(it.ex), 150);
    const inp = $('#inp'); if (inp) inp.focus();
  }

  /* ---------- 노트 ---------- */
  let N = 'wrong';
  function vNotes() {
    const c = C(), st = LL.ls();
    const tabs = [['wrong', '오답'], ['mark', '북마크'], ['memo', '메모'], ['mine', '내 단어']];
    let body = '';
    if (N === 'wrong') {
      const ks = Object.keys(st.wrong).filter((k) => LL.get(c.id, k.split('|')[0])).sort((a, b) => st.wrong[b].c - st.wrong[a].c || st.wrong[b].at - st.wrong[a].at);
      body = ks.length ? `<button class="btn block" data-a="wrongrun" style="margin-bottom:10px">오답 다시 풀기 (${Math.min(ks.length, 20)}문제)</button><div class="card">${ks.slice(0, 100).map((k) => {
        const [ref, kind] = k.split('|'), it = LL.get(c.id, ref);
        return `<a class="lesson" href="#/lesson/${it.l.id}"><div class="grow">${it.q ? ruby(esc(it.q.q), c.id) + `<div class="small mute">정답: ${T(it.q.a)}</div>` : T(it.t) + `<div class="small mute">${esc(it.k)}</div>`}
          <div class="small mute">${LL.KINDS[kind][0]} · ${esc(it.l.title)}</div></div><span class="badge">${st.wrong[k].c}회</span></a>`; }).join('')}</div>
        <p class="small mute">다시 풀어 맞히면 횟수가 줄고, 0이 되면 목록에서 빠집니다.</p>` : '<p class="mute center">틀린 문제가 여기에 모입니다.</p>';
    } else if (N === 'mark') {
      const ls = c.lessons.filter((l) => st.marks[l.id]);
      body = ls.length ? `<div class="card">${ls.map(lessonRow).join('')}</div>` : '<p class="mute center">과 화면에서 ☆를 누르면 여기에 모입니다.</p>';
    } else if (N === 'memo') {
      const ls = c.lessons.filter((l) => st.notes[l.id]);
      body = ls.length ? ls.map((l) => `<a class="card" style="display:block;color:inherit" href="#/lesson/${l.id}"><b>${esc(l.title)}</b><div class="mute" style="white-space:pre-wrap">${esc(st.notes[l.id])}</div></a>`).join('') : '<p class="mute center">과 화면 아래 "내 메모"에 적은 내용이 여기에 모입니다.</p>';
    } else {
      body = st.custom.length ? `<div class="card">${st.custom.map((x, i) => (x ? `<div class="kv"><div>${T(x.f)}<div class="small mute">${esc(x.b)}</div></div><button class="ib small" data-a="delcustom" data-i="${i}">삭제</button></div>` : '')).join('')}</div>` : '<p class="mute center">복습 화면에서 직접 단어를 추가할 수 있습니다.</p>';
    }
    frame('notes', `<div class="chips">${tabs.map(([v, n]) => `<span class="chip ${N === v ? 'on' : ''}" data-a="ntab" data-v="${v}">${n}</span>`).join('')}</div>${body}`, '노트');
  }

  /* ---------- 기록 ---------- */
  const CANDO = [
    ['글자와 소리를 보고 읽을 수 있다', '인사·자기소개·숫자·시간을 말할 수 있다', '아주 짧고 천천히 말한 문장을 알아듣는다', '간단한 정보를 묻고 답할 수 있다'],
    ['일상(쇼핑·길·식당·교통)을 해결할 수 있다', '과거·미래의 일을 간단히 이야기한다', '천천히 말하는 일상 대화의 요점을 잡는다', '짧은 메시지·메일을 쓴다'],
    ['익숙한 주제로 이유를 붙여 의견을 말한다', '여행·일·학교에서 생기는 대부분의 상황을 처리한다', '뉴스 제목과 짧은 기사의 요지를 이해한다', '경험·계획·감정을 한 단락으로 쓴다'],
    ['원어민과 큰 부담 없이 자연스럽게 대화를 이어 간다', '장단점을 따지며 토론한다', '방송·강의의 주요 내용을 대체로 이해한다', '근거를 갖춘 글·보고서를 쓴다'],
    ['긴 글·전문적인 글의 함축과 어조까지 파악한다', '상황에 맞게 격식·말투를 바꿔 쓴다', '빠른 말·사투리·농담도 대부분 따라간다', '설득력 있고 구조가 잘 짜인 글을 쓴다'],
  ];
  function vStats() {
    const c = C(), st = LL.ls(), log = st.log;
    let n = 0, ok = 0, sec = 0; const by = {};
    Object.values(log).forEach((e) => { n += e.n; ok += e.ok; sec += e.s || 0; Object.keys(e.by || {}).forEach((k) => { by[k] = by[k] || [0, 0]; by[k][0] += e.by[k][0]; by[k][1] += e.by[k][1]; }); });
    const cells = []; const d = new Date(); d.setDate(d.getDate() - (7 * 15 + d.getDay()));
    for (let i = 0; i < 7 * 16; i++) { const e = log[LL.dkey(d)]; const v = e ? e.n : 0; cells.push(`<i class="${v >= 60 ? 'c' : v >= 20 ? 'b' : v > 0 ? 'a' : ''}" title="${LL.dkey(d)}: ${v}문제"></i>`); d.setDate(d.getDate() + 1); if (d > new Date()) break; }
    const cards = Object.values(st.srs), mature = cards.filter((x) => x.i >= 21).length, young = cards.filter((x) => x.i > 0 && x.i < 21).length;
    frame('stats', `
      <div class="grid2"><div class="card"><div class="small mute">누적 문제</div><div class="big">${n}</div><div class="small mute">정답률 ${n ? Math.round((ok / n) * 100) : 0}%</div></div>
        <div class="card"><div class="small mute">누적 학습 시간</div><div class="big">${(sec / 3600).toFixed(1)}<span class="small mute"> 시간</span></div><div class="small mute">연속 ${LL.streak()}일</div></div></div>
      <div class="card"><h2>최근 16주</h2><div class="heat">${cells.join('')}</div></div>
      <div class="card"><h2>영역별 정답률</h2>${['어휘', '문법', '읽기', '듣기', '쓰기', '말하기'].map((k) => { const b = by[k] || [0, 0], p = b[0] ? Math.round((b[1] / b[0]) * 100) : 0;
        return `<div class="row" style="margin:8px 0"><span style="width:52px">${k}</span><div class="bar grow"><i style="width:${p}%"></i></div><span class="small mute" style="width:86px;text-align:right">${b[0] ? p + '% · ' + b[0] + '문제' : '기록 없음'}</span></div>`; }).join('')}
        <div class="small mute">정답률이 낮은 영역은 "맞춤 학습 구성"에서 해당 방식만 골라 집중할 수 있습니다.</div></div>
      <div class="card"><h2>단계별 진도</h2>${c.levels.map((nm, i) => { const ls = c.lessons.filter((l) => l.lv === i + 1); const dn = ls.filter((l) => st.done[l.id]).length;
        return ls.length ? `<div class="row" style="margin:8px 0"><span style="width:108px" class="small">${esc(nm)}</span><div class="bar grow"><i style="width:${(dn / ls.length) * 100}%"></i></div><span class="small mute">${dn}/${ls.length}</span></div>` : ''; }).join('')}</div>
      <div class="card"><h2>복습 카드</h2><div class="kv"><span>전체</span><b>${cards.length}</b></div><div class="kv"><span>장기 기억 (간격 21일 이상)</span><b>${mature}</b></div><div class="kv"><span>익히는 중</span><b>${young}</b></div><div class="kv"><span>오늘 대기</span><b>${LL.due().length}</b></div><div class="kv"><span>아직 소개되지 않은 새 카드</span><b>${cards.filter((x) => x.n).length}</b></div></div>
      <div class="card"><h2>테스트</h2>${c.levels.map((nm, i) => { const t = st.tests['lv:' + (i + 1)]; return `<div class="kv"><span class="small">${esc(nm)} 종합</span><b>${t ? t.best + '%' : '-'}</b></div>`; }).join('')}
        <div class="kv"><span class="small">어휘량 추정</span><b>${st.vsize ? st.vsize.est.toLocaleString() + ' / ' + st.vsize.tot.toLocaleString() : '-'}</b></div><a class="btn sm plain" href="#/tests">테스트 보기</a></div>
      <div class="card"><h2>할 수 있는 일 (스스로 점검)</h2><div class="small mute">각 단계에서 목표로 하는 일입니다. 할 수 있게 되면 눌러 표시하세요.</div>
        ${CANDO.map((ls, i) => `<div class="unit"><span>${esc(c.levels[i])}</span><small>${ls.filter((x, j) => st.cando[i + '.' + j]).length}/${ls.length}</small></div>${ls.map((x, j) => `<label class="kv small"><span>${esc(x)}</span><input type="checkbox" data-a="cando" data-k="${i}.${j}" ${st.cando[i + '.' + j] ? 'checked' : ''}></label>`).join('')}`).join('')}</div>`, '기록');
  }

  /* ---------- 설정 ---------- */
  function vSettings() {
    const s = S().set, c = C(), vs = LL.voices(c.id), sy = LL.sync || {};
    const sel = (id, opts, cur) => `<select id="${id}">${opts.map(([v, n]) => `<option value="${esc(v)}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
    frame('', `
      <div class="card"><h2>학습 언어</h2><div class="kv"><span>${esc(c.name)} ${esc(c.native)}</span><button class="btn sm plain" data-a="switch">언어 바꾸기</button></div>
        <div class="kv"><span>시작 단계</span>${sel('s-lv', c.levels.map((n, i) => [i + 1, n]), LL.ls().lv || 1)}</div>
        <div class="kv"><span>레벨 진단 다시 하기</span><button class="btn sm plain" data-a="placement">진단</button></div></div>
      <div class="card"><h2>학습</h2><div class="kv"><span>하루 목표 (문제 수)</span>${sel('s-goal', [10, 20, 30, 50, 80, 120].map((x) => [x, x]), s.goal)}</div>
        <div class="kv"><span>음성 속도</span>${sel('s-rate', [[0.6, '0.6배'], [0.8, '0.8배'], [1, '보통'], [1.15, '1.15배'], [1.3, '1.3배']], s.rate)}</div>
        <div class="kv"><span>${esc(c.name)} 음성</span>${vs.length ? sel('s-voice', [['', '자동']].concat(vs.map((v) => [v.name, v.name])), s.voice[c.id] || '') : '<span class="small mute">이 기기에 설치된 음성이 없습니다</span>'}</div>
        <div class="kv"><span>여러 목소리 섞어 듣기<div class="small mute">'자동'일 때 기기에 있는 음성을 번갈아 씀</div></span>${sel('s-mix', [[1, '켬'], [0, '끔']], s.mixVoice ? 1 : 0)}</div>
        <div class="kv"><span>일본어 후리가나</span>${sel('s-ruby', [['all', '항상'], ['learned', '배운 한자는 숨김'], ['off', '끔']], s.rubyMode || 'all')}</div>
        <div class="kv"><span>중국어 병음 표시</span>${sel('s-pin', [[1, '켬'], [0, '끔']], s.pin ? 1 : 0)}</div>
        <div class="kv"><span>과 완료 기준 (연습 정답률)</span>${sel('s-pass', [[70, '70%'], [80, '80%'], [90, '90%']], s.pass || 80)}</div></div>
      <div class="card"><h2>복습 카드</h2>
        <div class="kv"><span>완료한 과를 자동으로 카드에 넣기</span>${sel('s-auto', [[1, '켬'], [0, '끔']], s.autoSrs ? 1 : 0)}</div>
        <div class="kv"><span>하루 새 카드</span>${sel('s-cap', [0, 10, 20, 30, 50, 80, 120].map((x) => [x, x + '장']), s.newCap)}</div>
        <div class="small mute">자동으로 넣을 카드 종류</div>
        <div class="chips">${Object.keys(LL.CARDS).map((k) => `<span class="chip ${s.cards.includes(k) ? 'on' : ''}" data-a="cardkind" data-v="${k}">${LL.CARDS[k]}</span>`).join('')}</div></div>
      <div class="card"><h2>AI 첨삭·회화 (선택)</h2><p class="small mute">자유 작문 첨삭과 역할극 대화에 쓰입니다. 본인의 Anthropic API 키를 넣으면 이 기기 브라우저에만 저장되며, 학습 기록 동기화·내보내기에 포함되지 않습니다. 사용량만큼 본인 계정에 요금이 청구됩니다.</p>
        <input type="password" id="s-key" placeholder="sk-ant-..." value="${esc(LL.aiKey ? LL.aiKey() : '')}" autocomplete="off">
        <div class="kv" style="margin-top:8px"><span>모델</span>${sel('s-model', [['claude-haiku-5-5', 'Haiku (빠르고 저렴)'], ['claude-sonnet-5-5', 'Sonnet (균형)'], ['claude-opus-5-5', 'Opus (정밀)']], (LL.aiModel && LL.aiModel()) || 'claude-sonnet-5-5')}</div></div>
      <div class="card"><h2>화면</h2><div class="kv"><span>테마</span>${sel('s-theme', [['auto', '기기 설정 따름'], ['light', '밝게'], ['dark', '어둡게']], s.theme)}</div>
        <div class="kv"><span>글자 크기</span>${sel('s-fs', [[90, '작게'], [100, '보통'], [112, '크게'], [125, '아주 크게']], s.fs)}</div></div>
      <div class="card"><h2>계정·동기화</h2>
        ${!sy.available ? '<p class="small mute">Google 로그인은 Firebase 설정 후 켜집니다. <b>firebase-config.js</b>에 프로젝트 값을 넣으면 이 자리에 로그인 버튼이 나타납니다. 방법은 README.md에 있습니다. 그 전까지 기록은 이 기기의 브라우저에 저장됩니다.</p>'
          : sy.user ? `<div class="kv"><span>${esc(sy.user.email || sy.user.displayName || '로그인됨')}<div class="small mute">${esc(sy.status || '')}</div></span><button class="btn sm plain" data-a="signout">로그아웃</button></div>`
          : `<button class="btn block" data-a="signin">Google 계정으로 로그인</button><p class="small mute">${esc(sy.status || '로그인하면 기기 간에 학습 기록이 이어집니다.')}</p>`}
        <div class="kv"><span>기록 내보내기 (파일)</span><button class="btn sm plain" data-a="export">내보내기</button></div>
        <div class="kv"><span>기록 가져오기</span><input type="file" id="imp" accept="application/json" style="max-width:55%"></div>
        <div class="kv"><span>${esc(c.name)} 기록 초기화</span><button class="btn sm plain" data-a="resetlang">초기화</button></div></div>`, '설정');
    const bind = (id, fn) => { const e = $('#' + id); if (e) e.onchange = () => { fn(e.value); LL.save(); applyLook(); }; };
    bind('s-lv', (v) => (LL.ls().lv = +v)); bind('s-goal', (v) => (s.goal = +v)); bind('s-rate', (v) => (s.rate = +v));
    bind('s-voice', (v) => { s.voice[c.id] = v; setTimeout(() => LL.say(c.sample || c.native), 50); });
    bind('s-ruby', (v) => { s.rubyMode = v; s.ruby = v !== 'off'; }); bind('s-pin', (v) => (s.pin = v === '1'));
    bind('s-mix', (v) => (s.mixVoice = v === '1')); bind('s-pass', (v) => (s.pass = +v)); bind('s-auto', (v) => (s.autoSrs = v === '1')); bind('s-cap', (v) => (s.newCap = +v));
    const kk = $('#s-key'); if (kk) kk.onchange = () => { LL.setAi && LL.setAi(kk.value.trim(), null); toast(kk.value.trim() ? 'API 키를 이 기기에 저장했습니다.' : 'API 키를 지웠습니다.'); };
    const km = $('#s-model'); if (km) km.onchange = () => LL.setAi && LL.setAi(null, km.value); bind('s-theme', (v) => (s.theme = v)); bind('s-fs', (v) => (s.fs = +v));
    $('#imp').onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then((t) => { const o = JSON.parse(t); if (!o || o.v !== 1 || !o.L) throw 0; LL.replaceState(o); LL.save(); applyLook(); toast('기록을 가져왔습니다.'); go(''); }).catch(() => toast('올바른 기록 파일이 아닙니다.'));
    };
  }

  /* ---------- 손으로 쓰기 ---------- */
  let W = null;
  function vWrite(id) {
    const c = C(), l = c.byId[id]; if (!l || !l.items.length) return go('course');
    if (!W || W.id !== id) W = { id, i: 0, guide: true };
    const it = l.items[W.i], text = LL.plain(it.t, c.id);
    frame('course', `<div class="row" style="margin-bottom:8px"><a class="small" href="#/lesson/${id}">‹ ${esc(l.title)}</a><span class="grow"></span><span class="small mute">${W.i + 1} / ${l.items.length}</span></div>
      <div class="card center"><div class="row" style="justify-content:center"><span class="item"><span class="term">${T(it.t)}</span></span>${spk(it.t)}</div><div class="mute">${esc(it.r ? it.r + ' · ' : '')}${esc(it.k)}</div>
        <canvas class="wr" id="cv" width="680" height="680"></canvas>
        <div class="row wrap" style="justify-content:center"><button class="btn plain sm" data-a="wprev">‹ 이전</button><button class="btn plain sm" data-a="wclear">지우기</button>
          <button class="btn plain sm" data-a="wguide">${W.guide ? '견본 숨기고 쓰기' : '견본 보기'}</button><button class="btn sm" data-a="wnext">다음 ›</button></div>
        <p class="small mute">옅은 견본 위에 따라 쓴 뒤, 견본을 숨기고 기억으로 다시 써 보세요.</p></div>`);
    const cv = $('#cv'), g = cv.getContext('2d'), cs = getComputedStyle(document.documentElement);
    const draw = () => {
      g.clearRect(0, 0, 680, 680);
      g.strokeStyle = cs.getPropertyValue('--line'); g.lineWidth = 2; g.setLineDash([10, 10]);
      g.beginPath(); g.moveTo(340, 0); g.lineTo(340, 680); g.moveTo(0, 340); g.lineTo(680, 340); g.stroke(); g.setLineDash([]);
      if (W.guide) {
        let fs = 520; const fam = getComputedStyle($('.term .tl')).fontFamily;
        g.font = fs + 'px ' + fam; const w = g.measureText(text).width; if (w > 600) { fs = Math.floor((fs * 600) / w); g.font = fs + 'px ' + fam; }
        g.globalAlpha = 0.16; g.fillStyle = cs.getPropertyValue('--ink'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 340, 350); g.globalAlpha = 1;
      }
    };
    draw(); W.draw = draw;
    let on = false;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 680, ((e.clientY - r.top) / r.height) * 680]; };
    cv.onpointerdown = (e) => { on = true; cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); g.strokeStyle = cs.getPropertyValue('--ink'); g.lineWidth = 12; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y); };
    cv.onpointermove = (e) => { if (!on) return; const [x, y] = pos(e); g.lineTo(x, y); g.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => (on = false);
  }

  /* ---------- 단어 탭 사전 ---------- */
  const closePop = () => { const p = $('.pop'); if (p) p.remove(); };
  const caret = (ev) => {
    if (document.caretRangeFromPoint) return document.caretRangeFromPoint(ev.clientX, ev.clientY);
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(ev.clientX, ev.clientY); if (p) return { startContainer: p.offsetNode, startOffset: p.offset }; }
    return null;
  };
  const caretTl = (ev) => { const r = caret(ev), n = r && r.startContainer; const el = n && (n.nodeType === 3 ? n.parentElement : n); return el && el.closest ? el.closest('.lk .tl') : null; };
  function lookup(ev, tl) {
    const lang = S().lang, r = caret(ev);
    if (!r || !tl) return;
    let text = '', pos = null, n;
    const w = document.createTreeWalker(tl, NodeFilter.SHOW_TEXT, { acceptNode: (x) => (x.parentNode.closest('rt') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    while ((n = w.nextNode())) { if (n === r.startContainer) pos = text.length + r.startOffset; text += n.data; }
    if (pos == null) return;
    if (pos >= text.length) pos = text.length - 1;
    let word = '', near = [];
    if (lang === 'ja' || lang === 'zh') {
      const m = LL.dict(lang);
      for (let a = Math.max(0, pos - 6); a <= pos; a++) for (let len = Math.min(10, text.length - a); a + len > pos && len > word.length; len--) { const x = text.slice(a, a + len); if (m.has(LL.dkeyOf(x, lang))) word = x; }
      if (!word && lang === 'ja') {
        for (let a = Math.max(0, pos - 3); a <= pos && !near.length; a++) { const pre = text.slice(a, pos + 1); if (pre.length < 2) continue; for (const [k, v] of m) { if (k.startsWith(pre) && k.length - pre.length <= 2) near.push(v[0]); if (near.length >= 3) break; } }
        const cls = (c) => (/[一-龯々]/.test(c) ? 'k' : /[ァ-ヿ]/.test(c) ? 'K' : /[ぁ-ゟ]/.test(c) ? 'h' : 'x'), c0 = cls(text[pos]);
        let a2 = pos, b2 = pos + 1; while (a2 > 0 && cls(text[a2 - 1]) === c0) a2--; while (b2 < text.length && cls(text[b2]) === c0) b2++;
        word = c0 === 'x' ? '' : text.slice(a2, b2);
      }
      if (!word) word = text[pos];
    } else {
      const isL = (c) => /[\p{L}\p{M}'’-]/u.test(c || '');
      let a = pos, b = pos; while (a > 0 && isL(text[a - 1])) a--; while (b < text.length && isL(text[b])) b++;
      word = text.slice(a, b).replace(/^['’-]+|['’-]+$/g, '');
    }
    if (!word || !word.trim()) return;
    const res = LL.lookup(lang, word); if (!res.hit.length && near.length) res.near = near;
    closePop();
    const row = (v) => `<div class="item"><div class="row">${spk(v.t)}<div class="grow"><span class="term">${T(v.t)}</span>${rd(v.r)}<div class="ko">${esc(v.k)}</div>
      <div class="small"><a href="#/lesson/${v.lid}">${esc(v.title)}</a> · <button class="ib small" data-a="popadd" data-ref="${esc(v.ref)}">복습 카드에 넣기</button></div></div></div></div>`;
    const d = document.createElement('div'); d.className = 'pop';
    d.innerHTML = `<div class="row"><b>${T(word)}</b>${spk(word)}<span class="grow"></span><button class="ib small" data-a="popx">닫기</button></div>
      ${res.hit.map(row).join('')}${res.near && res.near.length ? '<div class="small mute">비슷한 표제어 (활용형일 수 있음)</div>' + res.near.map(row).join('') : ''}
      ${!res.hit.length ? `<div class="small mute" style="margin-top:6px">${res.near && res.near.length ? '' : '이 앱 사전에 없는 말입니다. '}뜻을 적어 내 단어로 넣을 수 있습니다.</div><div class="row"><input type="text" id="popk" placeholder="뜻" class="grow"><button class="btn sm plain" data-a="popnew" data-t="${esc(word)}">추가</button></div>` : ''}`;
    document.body.appendChild(d);
  }

  /* ---------- 동작 ---------- */
  let chain = 0, rec = null;
  const A = {
    lang(e) { S().lang = e.dataset.l; LL.ls(); LL.save(); F = { lv: 0, t: '', q: '' }; go(''); },
    switch() { S().lang = null; LL.save(); go(''); },
    say(e) { LL.say(e.dataset.t, null, e.dataset.slow ? 0.6 : 1); },
    sayall(e) {
      if (chain) { chain = 0; speechSynthesis.cancel(); e.textContent = '전체 듣기'; return; }
      const l = C().byId[location.hash.split('/')[2]]; const list = l.ex.map((x) => x.t); const id = (chain = Date.now()); let i = 0;
      e.textContent = '멈춤';
      const step = () => { if (chain !== id) return; if (i >= list.length) { chain = 0; e.textContent = '전체 듣기'; return; } LL.say(list[i++], null, 1, () => setTimeout(step, 350)); };
      step();
    },
    hideko(e) { e.classList.toggle('on'); $('#lz').classList.toggle('hide-ko'); },
    ruby() { const o = ['all', 'learned', 'off'], s = S().set; s.rubyMode = o[(o.indexOf(s.rubyMode || 'all') + 1) % 3]; s.ruby = s.rubyMode !== 'off'; LL.save(); toast('후리가나: ' + { all: '항상', learned: '배운 한자는 숨김', off: '끔' }[s.rubyMode]); route(); },
    hidetl(e) { e.classList.toggle('on'); $('#lz').classList.toggle('hide-tl'); },
    cando(e) { const c = LL.ls().cando; if (e.checked) c[e.dataset.k] = Date.now(); else delete c[e.dataset.k]; LL.save(); },
    cardkind(e) { tog(S().set.cards, e.dataset.v); LL.save(); route(); },
    blimit(e) { S().set.limit = +e.dataset.v; LL.save(true); route(); },
    pin() { S().set.pin = !S().set.pin; LL.save(); route(); },
    mark(e) { const m = LL.ls().marks; if (m[e.dataset.id]) delete m[e.dataset.id]; else m[e.dataset.id] = 1; LL.save(); route(); },
    addsrs(e) { const l = C().byId[e.dataset.id], r = LL.refs(C().id, l); r.i.concat(r.s).forEach((x) => LL.addCard(x)); LL.save(); toast('복습 카드에 추가했습니다.'); route(); },
    start(e) {
      const l = C().byId[e.dataset.id];
      let list = LL.gen(C().id, [l], ttsKinds(S().set.kinds), S().set.count);
      if (list.length < 4) list = LL.gen(C().id, [l], ttsKinds(Object.keys(LL.KINDS)), S().set.count);
      startSession(list, { lessonId: l.id });
    },
    flv(e) { F.lv = +e.dataset.v; vCourse(); }, ft(e) { F.t = e.dataset.v; vCourse(); },
    blv(e) { tog(B.lv, +e.dataset.v); route(); }, bt(e) { tog(B.t, e.dataset.v); route(); }, bscope(e) { B.scope = e.dataset.v; route(); },
    bkind(e) { tog(S().set.kinds, e.dataset.v); LL.save(true); route(); }, bcount(e) { S().set.count = +e.dataset.v; LL.save(true); route(); },
    bstart() { const one = B.id && C().byId[B.id]; const pool = one ? [one] : buildPool(); startSession(LL.gen(C().id, pool, ttsKinds(S().set.kinds), S().set.count), one ? { lessonId: one.id } : {}); },
    /* 레벨 진단: 단계마다 문법 4 + 어휘 2 + 듣기 2. 한 단계 정답률이 70% 미만이면 거기서 멈춘다 */
    placement() {
      const c = C();
      const block = (lv) => {
        const ls = c.lessons.filter((l) => l.lv === lv), out = [];
        const take = (kind, src, n) => { for (const r of LL.shuffle(ls.flatMap((l) => { const x = LL.refs(c.id, l); return src === 'q' ? x.q : x.i; }))) { if (n <= 0) break; const ex = LL.build(c.id, r, kind); if (ex) { ex.lv = lv; out.push(ex); n--; } } };
        take('quiz', 'q', 4); take('mean', 'i', 2); if (LL.hasTTS()) take('hear', 'i', 2); else take('word', 'i', 2);
        return LL.shuffle(out);
      };
      let lv = 1;
      startSession(block(1), { placement: true, plv: {}, more() {
        const r = P.plv[lv]; if (!r || r[0] / (r[0] + r[1]) < 0.7 || lv >= 5) return false;
        lv++; P.list = P.list.concat(block(lv)); return true;
      } });
    },
    utest(e) {
      const lv = +e.dataset.lv, u = e.dataset.u, ls = C().lessons.filter((l) => l.lv === lv && l.u === u);
      startSession(LL.gen(C().id, ls, ttsKinds(['mean', 'word', 'hear', 'dict', 'trans', 'order', 'cloze', 'quiz', 'compose']), 20), { test: 'u:' + lv + ':' + u });
    },
    ltest(e) {
      const lv = +e.dataset.lv, ls = C().lessons.filter((l) => l.lv === lv);
      startSession(LL.gen(C().id, ls, ttsKinds(['quiz', 'quiz', 'mean', 'hear', 'trans', 'cloze', 'dict', 'order', 'compose']), 30), { test: 'lv:' + lv });
    },
    vtest() {
      const c = C(), list = [], pool = {};
      for (let lv = 1; lv <= 5; lv++) {
        const refs = c.lessons.filter((l) => l.lv === lv && (l.t === 'vocab' || l.t === 'idiom')).flatMap((l) => LL.refs(c.id, l).i);
        pool[lv] = refs.length;
        let n = 8; for (const r of LL.shuffle(refs)) { if (n <= 0) break; const ex = LL.build(c.id, r, 'mean'); if (ex) { ex.lv = lv; list.push(ex); n--; } }
      }
      startSession(list, { vtest: true, plv: {}, pool });
    },
    quit() { if (P.i === 0 || confirm('연습을 끝낼까요? 지금까지의 답은 기록에 남습니다.')) { P.list = P.list.slice(0, P.i + (P.cur.answered ? 1 : 0)); P.i = P.list.length; if (P.list.length) { P.lessonId = null; P.placement = false; vResult(); } else { P = null; go(''); } } },
    pick(e) {
      const ex = P.list[P.i]; if (P.cur.answered) return;
      const ch = ex.choices[+e.dataset.i], ok = ch != null && ch === ex.answer;
      app.querySelectorAll('.choice').forEach((b, i) => { if (ex.choices[i] === ex.answer) b.classList.add('ok'); else if (b === e) b.classList.add('no'); });
      settle(ok, (ex.hideQ ? `<div>${T(ex.q)} ${rd(ex.r)}</div>` : '') + (ex.why ? `<div class="mute" style="margin-top:4px">${ex.kind === 'quiz' ? ruby(esc(ex.why), ex.lang) : T(ex.why)}</div>` : ''));
    },
    tok(e) {
      if (P.cur.answered) return; const n = +e.dataset.n; P.cur.picked.push(n); e.classList.add('used');
      const b = document.createElement('button'); b.className = 'tok'; b.innerHTML = e.innerHTML; b.dataset.a = 'untok'; b.dataset.n = n; $('#ans').appendChild(b);
    },
    untok(e) { if (P.cur.answered) return; const n = +e.dataset.n; P.cur.picked = P.cur.picked.filter((x) => x !== n); e.remove(); $(`#pool [data-n="${n}"]`).classList.remove('used'); },
    tokclear() { P.cur.picked = []; $('#ans').innerHTML = ''; app.querySelectorAll('#pool .tok').forEach((b) => b.classList.remove('used')); },
    ordercheck() {
      const ex = P.list[P.i]; if (!P.cur.picked.length) return;
      const mine = P.cur.picked.map((n) => P.cur.pool[n].t).join(''), ok = LL.norm(mine) === LL.norm(ex.tokens.join(''));
      settle(ok, model(ex));
    },
    typecheck() {
      const ex = P.list[P.i], v = $('#inp').value; if (!v.trim()) return;
      const r = LL.check(v, ex.target, ex.lang), sim = LL.sim(v, LL.plain(ex.target, ex.lang));
      const kk = ex.k && ex.kind !== 'cloze' ? `<div class="mute">${esc(ex.k)}</div>` : '';
      if (r === 2) return settle(true, model(ex) + kk);
      if (r === 1) return settle(true, `<div>철자는 맞지만 악센트 부호·ё 표기가 다릅니다.</div>` + model(ex), 'warn');
      if (ex.kind === 'compose' && !P.cur.answered) {
        if (sim >= 0.9) return settle(true, `<div>거의 맞습니다 (일치도 ${Math.round(sim * 100)}%). 다른 부분을 확인하세요.</div>` + diffHtml(v, ex.target, ex.lang) + model(ex), 'warn');
        $('#fb').innerHTML = `<div class="fb warn"><b>모범 답안과 다릅니다</b> <span class="small">(일치도 ${Math.round(sim * 100)}%)</span>${diffHtml(v, ex.target, ex.lang)}${model(ex)}
          <div class="small" style="margin-top:6px">같은 뜻을 다르게 표현했을 수 있습니다. 문법·뜻이 맞는지 따져 보고 판정하세요. 확실하지 않으면 "자유 작문"의 AI 첨삭을 쓰세요.</div></div>
          <div class="row" style="margin-top:10px"><button class="btn plain grow" data-a="self" data-v="0">틀렸음</button><button class="btn ghost grow" data-a="self" data-v="1">내 답도 맞음</button></div>`;
        LL.say(ex.target); return;
      }
      settle(false, `<div class="small">내 답: ${esc(v)} (일치도 ${Math.round(sim * 100)}%)</div>` + (ex.kind === 'dict' ? diffHtml(v, ex.target, ex.lang) : '') + model(ex) + kk);
    },
    skip() { const ex = P.list[P.i]; settle(false, model(ex) + (ex.k ? `<div class="mute">${esc(ex.k)}</div>` : '')); },
    self(e) { const ex = P.list[P.i]; const fb = $('#fb'); fb.innerHTML = ''; settle(e.dataset.v === '1', ex.kind === 'speak' ? '' : model(ex)); },
    sr(e) {
      const ex = P.list[P.i], out = $('#srout'); if (!SR) return;
      const r = new SR(); r.lang = C().tts; r.interimResults = false; r.maxAlternatives = 3;
      e.textContent = '듣는 중…'; e.disabled = true;
      r.onresult = (ev) => {
        let best = 0, heard = '';
        for (const alt of ev.results[0]) { const s = Math.max(LL.sim(alt.transcript, LL.plain(ex.target, ex.lang)), ex.lang === 'ja' ? LL.sim(alt.transcript, LL.kana(ex.target)) : 0); if (s >= best) { best = s; heard = alt.transcript; } }
        out.innerHTML = `<div class="small">인식된 말: ${esc(heard)} · 일치도 ${Math.round(best * 100)}%</div>${diffHtml(heard, ex.target, ex.lang)}`;
        if (!P.cur.answered) settle(best >= 0.8, best >= 0.8 ? '<div class="small">잘 전달됩니다.</div>' : '<div class="small">다시 듣고 한 번 더 해 보세요. 인식이 틀렸다고 생각되면 "연습 방식"에서 따라 말하기를 다시 고르세요.</div>');
      };
      r.onerror = (ev) => { out.innerHTML = `<div class="fb warn small">음성을 인식하지 못했습니다 (${esc(ev.error)}). 마이크 권한을 확인하세요.</div>`; };
      r.onend = () => { e.textContent = '발음 인식 다시'; e.disabled = false; };
      try { r.start(); } catch (x) { e.disabled = false; }
    },
    rec(e) {
      const out = $('#srout');
      if (rec) { rec.stop(); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) { toast('이 브라우저는 녹음을 지원하지 않습니다.'); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
        const chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (ev) => chunks.push(ev.data);
        rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); rec = null; e.textContent = '다시 녹음'; e.classList.remove('rec');
          const d = document.createElement('div'); d.innerHTML = `<audio controls src="${url}" style="width:100%;margin-top:10px"></audio><div class="small mute">내 녹음과 원어민 음성을 번갈아 들으며 비교하세요.</div>`; out.appendChild(d); };
        rec.start(); e.textContent = '■ 녹음 끝내기'; e.classList.add('rec');
      }).catch(() => toast('마이크 권한이 필요합니다.'));
    },
    next() { P.i++; vPractice(); },
    popx() { closePop(); },
    popadd(e) { LL.addCard(e.dataset.ref, true); LL.save(); toast('복습 카드에 넣었습니다.'); closePop(); },
    popnew(e) { const k = ($('#popk') || {}).value || ''; if (!k.trim()) return toast('뜻을 적어 주세요.'); const st = LL.ls(); st.custom.push({ f: e.dataset.t, b: k.trim() }); LL.addCard('u:i' + (st.custom.length - 1), true); LL.save(); toast('내 단어에 추가했습니다.'); closePop(); },
    reload() { route(); },
    retry() { const list = P.wrongs.map((ex) => LL.build(ex.lang, ex.ref, ex.kind)).filter(Boolean); startSession(LL.shuffle(list)); },
    reveal() { R.show = true; vReview(); },
    grade(e) { LL.grade(e.dataset.ref, +e.dataset.q); LL.logAnswer(LL.cardSkill(e.dataset.ref), +e.dataset.q > 0); LL.save(); R = null; vReview(); },
    rpick(e) { const it = LL.get(S().lang, R.ref); R.pick = +e.dataset.i; R.ok = R.ch[R.pick] === it.q.a; R.show = true; vReview(); },
    rcheck() {
      const v = ($('#inp') || {}).value || ''; if (!v.trim()) return;
      const it = LL.get(S().lang, R.ref), target = it.mode === 'c' ? it.cz.ans : it.t;
      R.v = v; R.ok = LL.check(v, target, S().lang) > 0 || (it.ty !== 'i' && LL.sim(v, LL.plain(target, S().lang)) >= 0.92); R.show = true; vReview();
    },
    rskip() { R.v = ''; R.ok = false; R.show = true; vReview(); },
    rmine() { R.ok = true; vReview(); },
    delcard(e) { delete LL.ls().srs[e.dataset.ref]; LL.save(); R = null; vReview(); },
    addcustom() {
      const f = $('#cf').value.trim(), b = $('#cb').value.trim(); if (!f || !b) return toast('단어와 뜻을 모두 적어 주세요.');
      const st = LL.ls(); st.custom.push({ f, b }); LL.addCard('u:i' + (st.custom.length - 1)); LL.save(); toast('추가했습니다.'); vReview();
    },
    delcustom(e) { const st = LL.ls(), i = +e.dataset.i; st.custom[i] = null; delete st.srs['u:i' + i]; LL.save(); vNotes(); },
    ntab(e) { N = e.dataset.v; vNotes(); },
    wrongrun() {
      const st = LL.ls(), ks = Object.keys(st.wrong).sort((a, b) => st.wrong[b].c - st.wrong[a].c).slice(0, 20);
      startSession(LL.shuffle(ks.map((k) => { const [ref, kind] = k.split('|'); return LL.build(C().id, ref, kind); }).filter(Boolean)));
    },
    wprev() { const n = C().byId[W.id].items.length; W.i = (W.i - 1 + n) % n; route(); }, wnext() { W.i = (W.i + 1) % C().byId[W.id].items.length; route(); },
    wclear() { W.draw(); }, wguide() { W.guide = !W.guide; route(); },
    signin() { LL.sync.signIn(); }, signout() { LL.sync.signOut(); },
    export() {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S())], { type: 'application/json' }));
      a.download = 'lingua-atlas-' + LL.dkey() + '.json'; a.click();
    },
    resetlang() { if (confirm(C().name + ' 학습 기록을 모두 지웁니다. 되돌릴 수 없습니다. 계속할까요?')) { delete S().L[S().lang]; LL.save(); toast('초기화했습니다.'); route(); } },
  };
  function tog(a, v) { const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); }
  Object.assign(A, LL.acts || {});
  LL.ui = { frame, T, esc, spk, rd, md, toast, go, ruby, diffHtml, startSession, ttsKinds, tog, route: () => route(), $, C, S, SR, lvName, P: () => P };

  document.addEventListener('click', (ev) => {
    const ko = ev.target.closest('.hide-ko .ko'); if (ko) ko.classList.toggle('show');
    const e = ev.target.closest('[data-a]');
    const hid = !e && ev.target.closest('.hide-tl .tl:not(.show)'); if (hid) { hid.classList.add('show'); return; }
    const gl = !e && ev.target.closest('.gl'); if (gl) { closePop(); const d = document.createElement('div'); d.className = 'pop'; d.innerHTML = `<div class="row"><b>${esc(gl.dataset.g)}</b><span class="grow"></span><button class="ib small" data-a="popx">닫기</button></div><p style="margin:6px 0 0">${esc(LL.termOf(S().lang, gl.dataset.g))}</p>`; document.body.appendChild(d); return; }
    if (!e && !ev.target.closest('.pop')) { const tl = ev.target.closest('.lk .tl') || (ev.target.closest('.lk .sent, .lk .exl, .lk .item') ? caretTl(ev) : null); if (tl) { lookup(ev, tl); return; } }
    if (!e && !ev.target.closest('.pop')) closePop();
    if (!e || e.disabled) return;
    const fn = A[e.dataset.a]; if (fn) { if (e.tagName !== 'A' && e.type !== 'checkbox') ev.preventDefault(); fn(e); }
  });
  document.addEventListener('keydown', (ev) => {
    if (location.hash.startsWith('#/review') && ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing && $('#inp') && document.activeElement === $('#inp')) { ev.preventDefault(); A.rcheck(); return; }
    if (!location.hash.startsWith('#/practice') || !P || !P.cur) return;
    if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) {
      if (P.cur.answered) { ev.preventDefault(); A.next(); }
      else if ($('#inp') && document.activeElement === $('#inp')) { ev.preventDefault(); A.typecheck(); }
    } else if (/^[1-4]$/.test(ev.key) && !P.cur.answered && !$('#inp')) { const b = app.querySelectorAll('.choice')[+ev.key - 1]; if (b) b.click(); }
  });

  /* ---------- 라우터 ---------- */
  function route() {
    if (LL.hasTTS()) speechSynthesis.cancel(); chain = 0; KJ = null; closePop();
    if (P && P.timer) clearTimeout(P.timer);
    const [name, ...rest] = location.hash.replace(/^#\/?/, '').split('/'), arg = rest.length ? decodeURIComponent(rest.join('/')) : undefined;
    if (!S().lang || !C()) { S().lang = null; return vPick(); }
    if (!C().ready) {
      frame('', '<p class="mute center" style="margin-top:40px">과정을 불러오는 중…</p>');
      LL.loadLang(S().lang).then(() => route()).catch(() => frame('', '<div class="card center"><p>과정을 불러오지 못했습니다. 인터넷 연결을 확인하세요.</p><button class="btn" data-a="reload">다시 시도</button></div>'));
      return;
    }
    const V = Object.assign({ '': vHome, course: vCourse, lesson: vLesson, build: vBuild, practice: vPractice, review: vReview, notes: vNotes, stats: vStats, settings: vSettings, write: vWrite }, LL.views || {});
    (V[name] || vHome)(arg);
  }
  LL.rerender = () => { applyLook(); route(); };
  window.addEventListener('hashchange', route);
  if (LL.hasTTS()) speechSynthesis.onvoiceschanged = () => {};
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyLook);
  applyLook(); route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
