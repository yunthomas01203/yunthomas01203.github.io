/* 외국어학습 — FSRS-5 간격 반복 (개인 매개변수 없이 기본값, 목표 기억률은 설정)
   카드: { s 안정도(일), d 난이도(1~10), due ms, last ms, reps, lapses, st 0새/1학습/2복습/3재학습 }
   평가: 1 모름 · 2 어려움 · 3 앎 · 4 쉬움 */
(function () {
  'use strict';
  const FL = window.FL;
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const DECAY = -0.5, FACTOR = 19 / 81, DAY = 864e5, MIN = 6e4;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const D0 = (g) => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
  const retr = (t, s) => Math.pow(1 + (FACTOR * t) / s, DECAY);
  const ivl = (s, r) => Math.max(1, Math.round((s / FACTOR) * (Math.pow(r, 1 / DECAY) - 1)));
  const nextD = (d, g) => { const dd = d - W[6] * (g - 3) * ((10 - d) / 9); return clamp(W[7] * D0(4) + (1 - W[7]) * dd, 1, 10); };
  const sRecall = (d, s, r, g) => s * (Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1) + 1);
  const sForget = (d, s, r) => Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
  const sShort = (s, g) => s * Math.exp(W[17] * (g - 3 + W[18]));

  const F = (FL.fsrs = {});
  F.retention = () => FL.S.set.retention || 0.9;
  F.R = (c, now) => (c && c.s && c.last ? retr(Math.max(0, ((now || Date.now()) - c.last) / DAY), c.s) : 0);
  /* 평가 결과 카드(새 객체)와 다음 간격 설명 */
  F.next = (c, g, now) => {
    now = now || Date.now();
    const n = Object.assign({ s: 0, d: 0, due: now, last: 0, reps: 0, lapses: 0, st: 0 }, c || {});
    const r = F.retention();
    if (!n.st || !n.s) {
      n.s = W[g - 1]; n.d = D0(g);
      if (g === 1) { n.st = 1; n.due = now + MIN; }
      else if (g === 2) { n.st = 1; n.due = now + 6 * MIN; }
      else if (g === 3) { n.st = 1; n.due = now + 10 * MIN; if (n.s >= 1) { n.st = 2; n.due = now + ivl(n.s, r) * DAY; } }
      else { n.st = 2; n.due = now + ivl(n.s, r) * DAY; }
    } else {
      const el = Math.max(0, (now - (n.last || now)) / DAY);
      const R = retr(el, n.s);
      n.d = nextD(n.d, g);
      if (el < 1) n.s = Math.max(0.1, sShort(n.s, g));
      else n.s = g === 1 ? sForget(n.d, n.s, R) : sRecall(n.d, n.s, R, g);
      if (g === 1) { n.lapses++; n.st = 3; n.due = now + 10 * MIN; }
      else if ((n.st === 1 || n.st === 3) && g === 2) n.due = now + 10 * MIN;
      else { n.st = 2; n.due = now + ivl(n.s, r) * DAY; }
    }
    n.reps++; n.last = now;
    return n;
  };
  /* 버튼마다 다음 간격 미리보기 */
  F.preview = (c, now) => [1, 2, 3, 4].map((g) => F.fmt(F.next(c, g, now).due - (now || Date.now())));
  F.fmt = (ms) => { const m = ms / MIN; if (m < 60) return Math.max(1, Math.round(m)) + '분'; const h = m / 60; if (h < 24) return Math.round(h) + '시간'; const d = h / 24; if (d < 31) return Math.round(d) + '일'; if (d < 365) return Math.round(d / 30) + '달'; return (d / 365).toFixed(1) + '년'; };
  /* 기간 동안 예상 복습 수(카드 due 기준 단순 집계) */
  F.forecast = (cards, days) => {
    const now = Date.now(), out = new Array(days).fill(0), t0 = new Date(); t0.setHours(23, 59, 59, 999);
    Object.values(cards).forEach((c) => { if (!c.st) return; const k = Math.max(0, Math.ceil((c.due - t0.getTime()) / DAY)); if (k < days) out[k]++; });
    return out;
  };
  F.DAY = DAY;
})();
