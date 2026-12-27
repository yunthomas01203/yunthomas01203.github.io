/* 외국어학습 — 오늘: 자동 편성된 하루 계획, 복귀 플랜, 연속 기록, 첫 설정 */
(function () {
  'use strict';
  const LL = window.LL, FL = window.FL, UI = FL.UI, U = window.U, V = FL.views, A = FL.acts, VB = FL.V;
  const { esc } = UI;
  const L = () => FL.S.lang;
  /* 하루 계획(분): 복습·새 학습·입력·산출 */
  const PLAN = { 15: [6, 5, 2, 2], 30: [10, 10, 5, 5], 60: [15, 20, 15, 10], 120: [25, 35, 40, 20] };

  V.today = (sub) => {
    const lang = L(), st = FL.ls();
    if (sub === 'start' || !st.goal) return start(lang);
    const m = FL.S.set.minutes || 30; let [mRev, mNew, mIn, mOut] = PLAN[m] || PLAN[30];
    /* 학습 경로에 따라 비중 조정 */
    const tr = FL.S.set.track || 'all';
    if (tr === 'talk') { const t = Math.round(mNew / 3); mNew -= t; mOut += t; mIn += Math.round(mRev / 4); mRev -= Math.round(mRev / 4); }
    if (tr === 'media') { const t = Math.round(mNew / 3); mNew -= t; mIn += t; }
    if (tr === 'travel') { mIn = Math.round(mIn / 2); mOut += mIn; }
    const due = VB.dueList(lang), left = VB.newLeft(lang), dl = FL.dayLog(lang), away = FL.daysAway(lang);
    const nu = U.next(lang), np = nu ? U.peek(lang, nu.id) : null, nstep = nu ? U.STEPS.find(([k]) => !np.s[k]) : null;
    const revCap = Math.round(mRev / 0.18), revDone = dl.rv || 0;
    const inMin = Math.round((dl.inp || 0) / 60), outMin = Math.round((dl.out || 0) / 60);
    /* 지연 확인 */
    const re = Object.keys(st.test).filter((k) => { const t = st.test[k]; return t.pass && t.recheck && Date.now() >= t.recheck && !t.re; });
    const item = (ok, title, desc, href, cta) => `<a class="plan ${ok ? 'is-done' : ''}" href="#/${href}"><span class="pchk">${ok ? UI.I.check : ''}</span><div class="grow"><b>${title}</b><div class="small mute">${desc}</div></div><span class="pcta">${cta}</span></a>`;
    const lib = pickReading(lang);
    const out = pickOutput(lang, nu);
    const tasks = [
      item(!due.length, `복습 ${due.length ? Math.min(due.length, revCap) + '장' : '끝'}`, due.length ? `밀린 카드 ${due.length}장 중 오늘 몫 · 약 ${mRev}분` : `오늘 ${revDone}장 복습했어요`, 'vrev', due.length ? '시작' : ''),
      item(left === 0, `새 단어·구문 ${left ? left + '개' : '끝'}`, left ? `${FL.S.set.newCap}개 중 남은 몫${due.length > FL.S.set.newCap * 4 ? ' (복습이 밀려 줄였어요)' : ''}` : `오늘 ${dl.nw}개 배웠어요`, 'vnew', left ? '배우기' : ''),
      nu ? item(false, `유닛 S${nu.lv}-${nu.n} ${esc(nu.title)}`, `${nstep ? '다음: ' + nstep[1] : ''} · 약 ${mNew}분`, nstep && nstep[0] !== 'gate' ? `step/${nu.id}/${nstep[0]}` : `unit/${nu.id}`, '이어서') : '',
      item(inMin >= mIn, `읽기·듣기 ${mIn}분`, lib ? `추천: ${esc(lib.title)} · 오늘 ${inMin}분` : `오늘 ${inMin}분`, lib ? lib.href : 'lib', '열기'),
      item(outMin >= mOut, `말하기·쓰기 ${mOut}분`, `${esc(out.title)} · 오늘 ${outMin}분`, out.href, '하기'),
    ].join('');
    const streak = FL.streak(lang), tot = FL.totals(lang);
    return `<section class="page"><div class="today-head"><div><h1>오늘</h1><p class="mute small">${new Date().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' })} · 하루 ${m}분 계획</p></div>
        <div class="streak"><b>${streak}</b><span>일 연속</span></div></div>
      ${away >= 3 ? `<div class="card soft"><b>다시 오신 걸 환영해요</b><p class="small">${away}일 쉬었어요. 벌점은 없어요. 복귀 플랜으로 밀린 복습 ${due.length}장을 며칠에 나눠 하고, 그동안 새 카드는 줄여요.</p><button class="btn sm" data-a="comeback">복귀 플랜 켜기</button></div>` : ''}
      ${re.length ? `<div class="card soft"><b>지연 확인</b><p class="small">${re.join(', ')} 승급 14일이 지났어요. 한 번 더 확인해요.</p>${re.map((k) => `<a class="btn sm" href="#/ltest/${k.slice(1)}">${k} 확인 시험</a>`).join(' ')}</div>` : ''}
      <div class="plans">${tasks}</div>
      <div class="kpis"><div><b>${UI.fmtMin(dl.sec || 0)}</b><span>오늘 공부</span></div><div><b>${Math.round(tot.sec / 3600)}시간</b><span>누적</span></div><div><b>${U.list(lang).filter((u) => U.done(lang, u.id)).length}</b><span>통과 유닛</span></div></div>
      <div class="row"><span class="small mute">하루 시간</span>${[15, 30, 60, 120].map((n) => `<button class="chip ${m === n ? 'on' : ''}" data-a="setMin" data-m="${n}">${n}분</button>`).join('')}</div></section>`;
  };
  const pickReading = (lang) => {
    const st = FL.ls(), lv = U.levelOf(lang);
    for (const d of [0, -1, 1]) { const us = U.byLevel(lang, Math.max(0, lv + d)); for (const u of us) { const r = U.reading(lang, u); const key = 'u:' + u.id; if (r && !(st.lib[key] || {}).done) return { title: r.title, href: 'read/' + encodeURIComponent(key) }; } }
    return null;
  };
  const pickOutput = (lang, nu) => {
    if (nu && nu.speak) return { title: `역할극: ${nu.speak.role}`, href: 'talk/' + nu.id };
    return { title: '1분 말하기', href: 'minute' };
  };
  A.setMin = (e) => { FL.S.set.minutes = +e.dataset.m; FL.save(); FL.route(true); };
  A.comeback = () => { const d = FL.dayLog(L()); d.nw = Math.max(d.nw, FL.S.set.newCap); FL.save(); UI.toast('오늘은 새 카드 없이 복습만 해요.'); FL.route(true); };

  /* 첫 설정: 목적·하루 시간·시작 단계 */
  const start = (lang) => `<section class="page narrow"><h1>${esc(FL.KO[lang])} 시작하기</h1>
    <div class="card"><h3>왜 배우나요?</h3><div class="chips">${['여행', '일·비즈니스', '유학·학술', '시험', '콘텐츠(드라마·애니·음악)', '이민·생활', '교양'].map((w) => `<button class="chip" data-a="goalWhy" data-w="${w}">${w}</button>`).join('')}</div></div>
    <div class="card"><h3>하루에 얼마나?</h3><div class="chips">${[15, 30, 60, 120].map((n) => `<button class="chip ${FL.S.set.minutes === n ? 'on' : ''}" data-a="setMin0" data-m="${n}">${n}분</button>`).join('')}</div>
      <p class="small mute">하루 1시간이면 C1(S6)까지 대략 4~7년, 3시간이면 1.5~2.5년이 걸려요(설계 가설). 유닛 밖의 읽기·듣기·복습이 시간의 절반 이상이에요.</p></div>
    <div class="card"><h3>학습 경로</h3><div class="chips">${TRACKS.map(([k, n]) => `<button class="chip ${FL.S.set.track === k ? 'on' : ''}" data-a="setTrack0" data-t="${k}">${n}</button>`).join('')}</div><p class="small mute">하루 계획의 비중이 달라져요. 설정에서 언제든 바꿀 수 있어요.</p></div>
    <div class="card"><h3>어디서 시작할까요?</h3><div class="row"><button class="btn" data-a="goalGo" data-p="0">처음부터(S0)</button><button class="btn ghost" data-a="goalGo" data-p="1">배치고사로 찾기</button></div></div></section>`;
  const TRACKS = (FL.TRACKS = [['all', '종합(네 기능 균형)'], ['talk', '회화 우선'], ['exam', '시험 대비'], ['biz', '비즈니스'], ['acad', '유학·학술'], ['travel', '여행 속성'], ['media', '콘텐츠 덕질']]);
  A.setTrack0 = (e) => { FL.S.set.track = e.dataset.t; document.querySelectorAll('[data-a="setTrack0"]').forEach((b) => b.classList.toggle('on', b === e)); };
  let why = '';
  A.goalWhy = (e) => { why = e.dataset.w; document.querySelectorAll('[data-a="goalWhy"]').forEach((b) => b.classList.toggle('on', b === e)); };
  A.setMin0 = (e) => { FL.S.set.minutes = +e.dataset.m; document.querySelectorAll('[data-a="setMin0"]').forEach((b) => b.classList.toggle('on', b === e)); };
  A.goalGo = (e) => { FL.ls().goal = { why, minutes: FL.S.set.minutes, at: Date.now() }; FL.save(true); FL.go(e.dataset.p === '1' ? 'place' : 'today'); };
})();
