/* Lingua Atlas — 형태(활용·곡용) 드릴 엔진
   스페인어·일본어는 규칙 + 불규칙 표로 만들고, 러시아어는 콘텐츠의 LL.morph 데이터(검수된 변화표)를 쓴다. */
(function () {
  'use strict';
  const LL = window.LL;
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  const P6 = { es: ['yo', 'tú', 'él/ella/usted', 'nosotros', 'vosotros', 'ellos/ustedes'], ru: ['я', 'ты', 'он/она́', 'мы', 'вы', 'они́'] };

  /* ================= 스페인어 ================= */
  const EN = {
    pres: { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] },
    pret: { ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] },
    impf: { ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'] },
    subj: { ar: ['e', 'es', 'e', 'emos', 'éis', 'en'], er: ['a', 'as', 'a', 'amos', 'áis', 'an'] },
  };
  const FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án'], COND = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
  const STRONG = ['e', 'iste', 'o', 'imos', 'isteis', 'ieron'];
  /* 동사표: 원형 → 특징. ie/ue/i/u 어간 변화, zco, uir, go(yo -go), v(모음 어간 과거 y), 그 밖의 불규칙은 X에 */
  const ESV = {};
  const reg = (list, f) => list.split(' ').forEach((v) => (ESV[v] = f || ''));
  reg('hablar trabajar estudiar comprar llamar llevar mirar escuchar esperar necesitar viajar cocinar tomar usar ayudar cambiar cantar bailar caminar preguntar contestar terminar ganar olvidar dejar pasar entrar quedar visitar preparar enseñar alquilar limpiar lavar desayunar cenar descansar aceptar invitar presentar organizar buscar tocar practicar sacar explicar llegar pagar apagar entregar cruzar utilizar comer beber aprender comprender vender correr deber meter responder romper prometer vivir escribir abrir recibir decidir subir compartir permitir existir cubrir descubrir discutir sufrir asistir insistir partir añadir');
  reg('pensar cerrar despertar sentar recomendar empezar comenzar negar entender perder defender encender preferir sentir mentir convertir divertir querer', 'ie');
  reg('contar encontrar recordar costar mostrar soñar probar almorzar colgar volver devolver resolver mover dormir morir poder', 'ue');
  reg('pedir servir repetir seguir conseguir vestir elegir corregir medir impedir', 'i');
  reg('jugar', 'u');
  reg('conocer parecer ofrecer crecer nacer agradecer merecer conducir traducir producir reducir', 'zco');
  reg('construir destruir incluir contribuir concluir', 'uir');
  reg('leer creer caer oír', 'v');
  reg('tener venir poner salir hacer decir traer obtener mantener contener proponer suponer componer', 'go');
  reg('ser estar ir haber saber dar ver andar', 'x');
  const X = {
    ser: { pres: 'soy eres es somos sois son', pret: 'fui fuiste fue fuimos fuisteis fueron', impf: 'era eras era éramos erais eran', subj: 'sea seas sea seamos seáis sean', imp: 'sé', ger: 'siendo' },
    estar: { pres: 'estoy estás está estamos estáis están', ps: 'estuv', subj: 'esté estés esté estemos estéis estén' },
    ir: { pres: 'voy vas va vamos vais van', pret: 'fui fuiste fue fuimos fuisteis fueron', impf: 'iba ibas iba íbamos ibais iban', subj: 'vaya vayas vaya vayamos vayáis vayan', imp: 've', ger: 'yendo' },
    haber: { pres: 'he has ha hemos habéis han', ps: 'hub', fs: 'habr', subj: 'haya hayas haya hayamos hayáis hayan', imp: '-' },
    saber: { yo: 'sé', ps: 'sup', fs: 'sabr', subj: 'sepa sepas sepa sepamos sepáis sepan' },
    dar: { pres: 'doy das da damos dais dan', pret: 'di diste dio dimos disteis dieron', subj: 'dé des dé demos deis den' },
    ver: { pres: 'veo ves ve vemos veis ven', pret: 'vi viste vio vimos visteis vieron', impf: 'veía veías veía veíamos veíais veían', part: 'visto' },
    andar: { ps: 'anduv' },
    tener: { yo: 'tengo', sc: 'ie', ps: 'tuv', fs: 'tendr', imp: 'ten' },
    obtener: { yo: 'obtengo', sc: 'ie', ps: 'obtuv', fs: 'obtendr', imp: 'obtén' },
    mantener: { yo: 'mantengo', sc: 'ie', ps: 'mantuv', fs: 'mantendr', imp: 'mantén' },
    contener: { yo: 'contengo', sc: 'ie', ps: 'contuv', fs: 'contendr', imp: 'contén' },
    venir: { yo: 'vengo', sc: 'ie', ps: 'vin', fs: 'vendr', imp: 'ven', ger: 'viniendo' },
    poner: { yo: 'pongo', ps: 'pus', fs: 'pondr', imp: 'pon', part: 'puesto' },
    proponer: { yo: 'propongo', ps: 'propus', fs: 'propondr', imp: 'propón', part: 'propuesto' },
    suponer: { yo: 'supongo', ps: 'supus', fs: 'supondr', imp: 'supón', part: 'supuesto' },
    componer: { yo: 'compongo', ps: 'compus', fs: 'compondr', imp: 'compón', part: 'compuesto' },
    salir: { yo: 'salgo', fs: 'saldr', imp: 'sal' },
    hacer: { yo: 'hago', ps: 'hic', fs: 'har', imp: 'haz', part: 'hecho' },
    decir: { pres: 'digo dices dice decimos decís dicen', ps: 'dij', fs: 'dir', imp: 'di', ger: 'diciendo', part: 'dicho' },
    traer: { yo: 'traigo', ps: 'traj', ger: 'trayendo', part: 'traído' },
    poder: { ps: 'pud', fs: 'podr', ger: 'pudiendo', imp: '-' },
    querer: { ps: 'quis', fs: 'querr' },
    oír: { pres: 'oigo oyes oye oímos oís oyen', yo: 'oigo' },
    caer: { yo: 'caigo' },
    conducir: { ps: 'conduj' }, traducir: { ps: 'traduj' }, producir: { ps: 'produj' }, reducir: { ps: 'reduj' },
    volver: { part: 'vuelto' }, devolver: { part: 'devuelto' }, resolver: { part: 'resuelto' }, morir: { part: 'muerto' },
    romper: { part: 'roto' }, escribir: { part: 'escrito' }, abrir: { part: 'abierto' }, cubrir: { part: 'cubierto' }, descubrir: { part: 'descubierto' },
  };
  const lastSub = (s, a, b) => { const i = s.lastIndexOf(a); return i < 0 ? s : s.slice(0, i) + b + s.slice(i + a.length); };
  const ACC = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  /* 철자 보정: 어미가 e로 시작하면 c→qu, g→gu, z→c / a·o로 시작하면 g→j, gu→g */
  const spell = (stem, end, cls) => {
    const e0 = end[0];
    if (cls === 'ar' && (e0 === 'e' || e0 === 'é')) { if (/c$/.test(stem)) return stem.slice(0, -1) + 'qu'; if (/g$/.test(stem)) return stem + 'u'; if (/z$/.test(stem)) return stem.slice(0, -1) + 'c'; }
    if (cls !== 'ar' && 'aoáó'.includes(e0)) { if (/gu$/.test(stem)) return stem.slice(0, -1); if (/[^u]g$/.test(stem)) return stem.slice(0, -1) + 'j'; }
    return stem;
  };
  const esConj = (inf) => {
    const f = ESV[inf]; if (f == null) return null;
    const x = X[inf] || {}, split = (s) => s.split(' ');
    const cls0 = inf.slice(-2).replace('í', 'i'), cls = cls0 === 'ar' ? 'ar' : 'er', isIr = cls0 === 'ir';
    const stem = inf.slice(0, -2);
    const sc = x.sc || (['ie', 'ue', 'i', 'u'].includes(f) ? f : '');
    const chg = (s) => (sc === 'ie' ? lastSub(s, 'e', 'ie') : sc === 'ue' ? lastSub(s, 'o', 'ue') : sc === 'i' ? lastSub(s, 'e', 'i') : sc === 'u' ? lastSub(s, 'u', 'ue') : s);
    const weak = (s) => (isIr && sc === 'ie' ? lastSub(s, 'e', 'i') : isIr && sc === 'ue' ? lastSub(s, 'o', 'u') : sc === 'i' ? lastSub(s, 'e', 'i') : s);
    const vstem = /[aeo]$/.test(stem) && f !== 'uir';
    const out = {};
    /* 현재 */
    const pe = EN.pres[isIr ? 'ir' : cls];
    let pres = pe.map((e, i) => { let s = [0, 1, 2, 5].includes(i) ? chg(stem) : stem; if (f === 'uir' && i !== 3 && i !== 4) s += 'y'; return spell(s, e, cls) + e; });
    if (f === 'zco') pres[0] = stem.slice(0, -1) + 'zco';
    if (x.yo) pres[0] = x.yo;
    if (x.pres) pres = split(x.pres);
    out.pres = pres;
    /* 접속법 현재: yo 형태의 어간에서. 어간 변화 동사의 nosotros·vosotros는 약한 변화 */
    if (x.subj) out.subj = split(x.subj);
    else {
      const yo = pres[0], ys = yo.slice(0, -1), se = EN.subj[cls];
      out.subj = se.map((e, i) => {
        if ((i === 3 || i === 4) && sc && !x.yo) return spell(weak(stem), e, cls) + e;
        return (cls === 'ar' ? spell(ys, e, cls) : ys) + e;
      });
    }
    /* 단순 과거 */
    if (x.pret) out.pret = split(x.pret);
    else if (x.ps) {
      const j = /j$/.test(x.ps);
      out.pret = STRONG.map((e, i) => x.ps + (i === 5 && j ? 'eron' : e));
      if (inf === 'hacer') out.pret[2] = 'hizo';
    } else {
      const ee = EN.pret[cls];
      out.pret = ee.map((e, i) => {
        let s = (i === 2 || i === 5) && isIr && sc ? weak(stem) : stem;
        let en = e;
        if ((vstem || f === 'uir') && (i === 2 || i === 5)) en = e.replace(/^i/, 'y');
        if (vstem && [1, 3, 4].includes(i)) en = en.replace(/^i/, 'í');
        return spell(s, en, cls) + en;
      });
    }
    out.impf = x.impf ? split(x.impf) : EN.impf[cls].map((e) => stem + e);
    const fs = x.fs || inf.replace('í', 'i');
    out.fut = FUT.map((e) => fs + e);
    out.cond = COND.map((e) => fs + e);
    const p3 = out.pret[5].slice(0, -3);
    out.impsub = ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, i) => (i === 3 ? p3.slice(0, -1) + (ACC[p3.slice(-1)] || p3.slice(-1)) : p3) + e);
    out.imp = x.imp || pres[2];
    out.ger = x.ger || (cls0 === 'ar' ? stem + 'ando' : (vstem || f === 'uir' ? stem + 'yendo' : (isIr && sc ? weak(stem) : stem) + 'iendo'));
    if (inf === 'oír') out.ger = 'oyendo';
    out.part = x.part || (cls0 === 'ar' ? stem + 'ado' : vstem && /[aeo]$/.test(stem) ? stem + 'ído' : stem + 'ido');
    return out;
  };
  LL.esConj = esConj;
  const ES_T = { pres: '현재', pret: '단순과거(indefinido)', impf: '불완료과거', fut: '미래', cond: '가정(condicional)', subj: '접속법 현재', impsub: '접속법 과거(-ra)', imp: '명령(tú, 긍정)', ger: '현재분사', part: '과거분사' };

  /* ================= 일본어 ================= */
  const ROW = { う: 'わいうえお', く: 'かきくけこ', ぐ: 'がぎぐげご', す: 'さしすせそ', つ: 'たちつてと', ぬ: 'なにぬねの', ぶ: 'ばびぶべぼ', む: 'まみむめも', る: 'らりるれろ' };
  const TE = { う: 'って', つ: 'って', る: 'って', く: 'いて', ぐ: 'いで', す: 'して', ぬ: 'んで', ぶ: 'んで', む: 'んで' };
  const GODAN_RU = '帰る 入る 走る 知る 切る 要る 減る 滑る 喋る 限る 蹴る 焦る 握る 参る 混じる 交じる 茂る 照る 練る 散る 覆る 遮る 嘲る 捻る 湿る 陥る 耽る 翻る 遮る いじる かじる ちぎる ねじる しくじる はびこる 甦る 蘇る'.split(' ');
  const SKIP = 'いらっしゃる おっしゃる なさる くださる ござる'.split(' ');
  const IE = 'いきしちにひみりぎじぢびぴえけせてねへめれげぜでべぺ';
  const jaGroup = (raw) => {
    const p = LL.plain(raw, 'ja'), k = LL.kana(raw);
    if (/[\s/〜~・…（(]/.test(p) || SKIP.includes(p) || /(ます|です|ません|ございます)$/.test(p)) return null;
    if (/する$/.test(p)) return 's';
    if (p === '来る' || p === 'くる') return 'k';
    if (!/[うくぐすつぬぶむる]$/.test(p)) return null;
    if (/る$/.test(p) && IE.includes(k.slice(-2, -1)) && !GODAN_RU.some((g) => p.endsWith(g))) return 'i';
    return 'g';
  };
  const JA_T = { masu: 'ます형', nai: 'ない형', te: 'て형', ta: 'た형', pot: '가능형', vol: '의지형(よう·おう)', ba: '가정형(ば)', pass: '수동형', caus: '사역형', imp: '명령형' };
  const jaConj = (raw, form) => {
    const g = jaGroup(raw); if (!g) return null;
    const p = LL.plain(raw, 'ja');
    if (/が/.test(p) && ['imp', 'vol', 'pot', 'pass', 'caus'].includes(form)) return null;
    if (g === 's') {
      const pre = raw.slice(0, -2);
      const S = { masu: 'します', nai: 'しない', te: 'して', ta: 'した', pot: 'できる', vol: 'しよう', ba: 'すれば', pass: 'される', caus: 'させる', imp: 'しろ' };
      return pre + S[form];
    }
    if (g === 'k') {
      const kn = p === 'くる';
      const K = { masu: ['き', 'ます'], nai: ['こ', 'ない'], te: ['き', 'て'], ta: ['き', 'た'], pot: ['こ', 'られる'], vol: ['こ', 'よう'], ba: ['く', 'れば'], pass: ['こ', 'られる'], caus: ['こ', 'させる'], imp: ['こ', 'い'] }[form];
      return (kn ? K[0] : '来[' + K[0] + ']') + K[1];
    }
    const base = raw.slice(0, -1), end = p.slice(-1);
    if (g === 'i') return base + { masu: 'ます', nai: 'ない', te: 'て', ta: 'た', pot: 'られる', vol: 'よう', ba: 'れば', pass: 'られる', caus: 'させる', imp: 'ろ' }[form];
    const r = ROW[end];
    if (raw.slice(-1) !== end) return null;
    if (p === 'ある' && !['masu', 'nai', 'te', 'ta', 'ba'].includes(form)) return null;
    const iku = end === 'く' && (/行$/.test(p.slice(0, -1)) || p === 'いく');
    switch (form) {
      case 'masu': return base + r[1] + 'ます';
      case 'nai': return p === 'ある' ? 'ない' : base + r[0] + 'ない';
      case 'te': return base + (iku ? 'って' : TE[end]);
      case 'ta': return base + (iku ? 'った' : TE[end].replace('て', 'た').replace('で', 'だ'));
      case 'pot': return base + r[3] + 'る';
      case 'vol': return base + r[4] + 'う';
      case 'ba': return base + r[3] + 'ば';
      case 'pass': return base + r[0] + 'れる';
      case 'caus': return base + r[0] + 'せる';
      case 'imp': return base + r[3];
    }
    return null;
  };
  LL.jaConj = jaConj;
  const JA_A = { neg: '부정(〜くない)', past: '과거(〜かった)', pneg: '과거 부정(〜くなかった)', te: 'て형(〜くて)', ba: '가정(〜ければ)', adv: '부사형(〜く)' };
  const jaAdj = (raw, form) => {
    const p = LL.plain(raw, 'ja');
    if (!/い$/.test(p) || /[\s/〜~・]/.test(p) || ['嫌い', 'きれい', '綺麗', 'きらい'].includes(p)) return null;
    const base = p === 'いい' ? 'よ' : raw.slice(0, -1);
    return base + { neg: 'くない', past: 'かった', pneg: 'くなかった', te: 'くて', ba: 'ければ', adv: 'く' }[form];
  };

  /* ================= 영어 불규칙 동사 ================= */
  const EN_IRR = `be|was/were|been|~이다 arise|arose|arisen|생기다 awake|awoke|awoken|깨다 bear|bore|borne/born|견디다 beat|beat|beaten|이기다 become|became|become|되다 begin|began|begun|시작하다 bend|bent|bent|구부리다 bet|bet|bet|내기하다 bind|bound|bound|묶다 bite|bit|bitten|물다 bleed|bled|bled|피 흘리다 blow|blew|blown|불다 break|broke|broken|깨다 breed|bred|bred|기르다 bring|brought|brought|가져오다 build|built|built|짓다 burn|burnt/burned|burnt/burned|타다 burst|burst|burst|터지다 buy|bought|bought|사다 cast|cast|cast|던지다 catch|caught|caught|잡다 choose|chose|chosen|고르다 cling|clung|clung|매달리다 come|came|come|오다 cost|cost|cost|비용이 들다 creep|crept|crept|기다 cut|cut|cut|자르다 deal|dealt|dealt|다루다 dig|dug|dug|파다 do|did|done|하다 draw|drew|drawn|그리다 dream|dreamt/dreamed|dreamt/dreamed|꿈꾸다 drink|drank|drunk|마시다 drive|drove|driven|운전하다 eat|ate|eaten|먹다 fall|fell|fallen|떨어지다 feed|fed|fed|먹이다 feel|felt|felt|느끼다 fight|fought|fought|싸우다 find|found|found|찾다 flee|fled|fled|달아나다 fling|flung|flung|내던지다 fly|flew|flown|날다 forbid|forbade|forbidden|금지하다 forget|forgot|forgotten|잊다 forgive|forgave|forgiven|용서하다 freeze|froze|frozen|얼다 get|got|got/gotten|얻다 give|gave|given|주다 go|went|gone|가다 grind|ground|ground|갈다 grow|grew|grown|자라다 hang|hung|hung|걸다 have|had|had|가지다 hear|heard|heard|듣다 hide|hid|hidden|숨기다 hit|hit|hit|치다 hold|held|held|잡고 있다 hurt|hurt|hurt|다치게 하다 keep|kept|kept|유지하다 kneel|knelt/kneeled|knelt/kneeled|무릎 꿇다 know|knew|known|알다 lay|laid|laid|놓다 lead|led|led|이끌다 lean|leant/leaned|leant/leaned|기대다 leap|leapt/leaped|leapt/leaped|뛰어오르다 learn|learnt/learned|learnt/learned|배우다 leave|left|left|떠나다 lend|lent|lent|빌려주다 let|let|let|~하게 하다 lie|lay|lain|눕다 light|lit/lighted|lit/lighted|불 켜다 lose|lost|lost|잃다 make|made|made|만들다 mean|meant|meant|의미하다 meet|met|met|만나다 mislead|misled|misled|오도하다 overcome|overcame|overcome|극복하다 pay|paid|paid|지불하다 prove|proved|proven/proved|증명하다 put|put|put|놓다 quit|quit|quit|그만두다 read|read|read|읽다 ride|rode|ridden|타다 ring|rang|rung|울리다 rise|rose|risen|오르다 run|ran|run|달리다 say|said|said|말하다 see|saw|seen|보다 seek|sought|sought|찾다 sell|sold|sold|팔다 send|sent|sent|보내다 set|set|set|놓다 sew|sewed|sewn/sewed|바느질하다 shake|shook|shaken|흔들다 shed|shed|shed|흘리다 shine|shone|shone|빛나다 shoot|shot|shot|쏘다 show|showed|shown|보여 주다 shrink|shrank|shrunk|줄어들다 shut|shut|shut|닫다 sing|sang|sung|노래하다 sink|sank|sunk|가라앉다 sit|sat|sat|앉다 sleep|slept|slept|자다 slide|slid|slid|미끄러지다 speak|spoke|spoken|말하다 speed|sped|sped|질주하다 spend|spent|spent|쓰다 spill|spilt/spilled|spilt/spilled|엎지르다 spin|spun|spun|돌다 split|split|split|쪼개다 spread|spread|spread|퍼지다 spring|sprang|sprung|튀다 stand|stood|stood|서다 steal|stole|stolen|훔치다 stick|stuck|stuck|붙이다 sting|stung|stung|쏘다 stink|stank|stunk|악취가 나다 strike|struck|struck|치다 strive|strove|striven|분투하다 swear|swore|sworn|맹세하다 sweep|swept|swept|쓸다 swim|swam|swum|수영하다 swing|swung|swung|흔들리다 take|took|taken|가져가다 teach|taught|taught|가르치다 tear|tore|torn|찢다 tell|told|told|말하다 think|thought|thought|생각하다 throw|threw|thrown|던지다 tread|trod|trodden|밟다 understand|understood|understood|이해하다 undertake|undertook|undertaken|떠맡다 upset|upset|upset|속상하게 하다 wake|woke|woken|깨다 wear|wore|worn|입다 weave|wove|woven|짜다 weep|wept|wept|울다 win|won|won|이기다 wind|wound|wound|감다 withdraw|withdrew|withdrawn|철회하다 write|wrote|written|쓰다`.split(' ').reduce((a, x) => { const p = x.split('|'); if (p.length === 4) a.push(p); else if (a.length && !/\|/.test(x)) a[a.length - 1][3] += ' ' + x; return a; }, []);

  /* ================= 중국어 성조 ================= */
  const TM = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
  const REV = {}; Object.keys(TM).forEach((b) => [...TM[b]].forEach((c, i) => (REV[c] = [b, i])));
  const toneVariants = (py) => {
    const ch = [...py], pos = ch.map((c, i) => (REV[c] ? i : -1)).filter((i) => i >= 0);
    if (!pos.length || pos.length > 3) return [];
    const out = new Set([py]);
    for (let g = 0; g < 40 && out.size < 4; g++) {
      const c2 = ch.slice(); pos.forEach((i) => { const [b] = REV[ch[i]]; c2[i] = TM[b][Math.floor(Math.random() * 4)]; });
      out.add(c2.join(''));
    }
    out.delete(py);
    return [...out].slice(0, 3);
  };
  LL.toneVariants = toneVariants;

  /* ================= 독일어 ================= */
  /* 강변화·혼합변화·불규칙 동사: 부정사|3인칭 현재|과거(ich·er)|완료(조동사 + 과거분사)|뜻 */
  const DE_STRONG = `befehlen|befiehlt|befahl|hat befohlen|명령하다
beginnen|beginnt|begann|hat begonnen|시작하다
beißen|beißt|biss|hat gebissen|물다
bieten|bietet|bot|hat geboten|제공하다
binden|bindet|band|hat gebunden|묶다
bitten|bittet|bat|hat gebeten|부탁하다
bleiben|bleibt|blieb|ist geblieben|머무르다
braten|brät|briet|hat gebraten|굽다
brechen|bricht|brach|hat gebrochen|깨다, 부수다
brennen|brennt|brannte|hat gebrannt|타다
bringen|bringt|brachte|hat gebracht|가져오다
denken|denkt|dachte|hat gedacht|생각하다
empfehlen|empfiehlt|empfahl|hat empfohlen|추천하다
entscheiden|entscheidet|entschied|hat entschieden|결정하다
essen|isst|aß|hat gegessen|먹다
fahren|fährt|fuhr|ist gefahren|(타고) 가다
fallen|fällt|fiel|ist gefallen|떨어지다
fangen|fängt|fing|hat gefangen|잡다
finden|findet|fand|hat gefunden|찾다, 여기다
fliegen|fliegt|flog|ist geflogen|날다, 비행기로 가다
fließen|fließt|floss|ist geflossen|흐르다
geben|gibt|gab|hat gegeben|주다
gehen|geht|ging|ist gegangen|가다
gelten|gilt|galt|hat gegolten|유효하다, 통하다
genießen|genießt|genoss|hat genossen|즐기다
geschehen|geschieht|geschah|ist geschehen|일어나다
gewinnen|gewinnt|gewann|hat gewonnen|이기다, 얻다
gießen|gießt|goss|hat gegossen|붓다, 물 주다
greifen|greift|griff|hat gegriffen|잡다
halten|hält|hielt|hat gehalten|잡다, 멈추다
heben|hebt|hob|hat gehoben|들어 올리다
heißen|heißt|hieß|hat geheißen|~라고 불리다
helfen|hilft|half|hat geholfen|돕다
kennen|kennt|kannte|hat gekannt|(경험으로) 알다
klingen|klingt|klang|hat geklungen|소리가 나다, ~하게 들리다
kommen|kommt|kam|ist gekommen|오다
laden|lädt|lud|hat geladen|싣다, 충전하다
lassen|lässt|ließ|hat gelassen|두다, ~하게 하다
laufen|läuft|lief|ist gelaufen|달리다, 걷다
leiden|leidet|litt|hat gelitten|고통받다
leihen|leiht|lieh|hat geliehen|빌려주다
lesen|liest|las|hat gelesen|읽다
liegen|liegt|lag|hat gelegen|누워 있다, 놓여 있다
lügen|lügt|log|hat gelogen|거짓말하다
messen|misst|maß|hat gemessen|재다
nehmen|nimmt|nahm|hat genommen|잡다, 타다, 고르다
nennen|nennt|nannte|hat genannt|부르다, 이름 붙이다
raten|rät|riet|hat geraten|조언하다, 추측하다
rennen|rennt|rannte|ist gerannt|달리다
riechen|riecht|roch|hat gerochen|냄새 맡다, 냄새가 나다
rufen|ruft|rief|hat gerufen|부르다
scheinen|scheint|schien|hat geschienen|빛나다, ~처럼 보이다
schieben|schiebt|schob|hat geschoben|밀다
schlafen|schläft|schlief|hat geschlafen|자다
schlagen|schlägt|schlug|hat geschlagen|치다
schließen|schließt|schloss|hat geschlossen|닫다
schneiden|schneidet|schnitt|hat geschnitten|자르다
schreiben|schreibt|schrieb|hat geschrieben|쓰다
schreien|schreit|schrie|hat geschrien|외치다
schweigen|schweigt|schwieg|hat geschwiegen|침묵하다
sehen|sieht|sah|hat gesehen|보다
singen|singt|sang|hat gesungen|노래하다
sinken|sinkt|sank|ist gesunken|가라앉다, 떨어지다
sitzen|sitzt|saß|hat gesessen|앉아 있다
sprechen|spricht|sprach|hat gesprochen|말하다
springen|springt|sprang|ist gesprungen|뛰다
stehen|steht|stand|hat gestanden|서 있다
stehlen|stiehlt|stahl|hat gestohlen|훔치다
steigen|steigt|stieg|ist gestiegen|오르다
sterben|stirbt|starb|ist gestorben|죽다
streiten|streitet|stritt|hat gestritten|다투다
tragen|trägt|trug|hat getragen|나르다, 입다
treffen|trifft|traf|hat getroffen|만나다, 맞히다
treiben|treibt|trieb|hat getrieben|몰다, (운동을) 하다
trinken|trinkt|trank|hat getrunken|마시다
tun|tut|tat|hat getan|하다
vergessen|vergisst|vergaß|hat vergessen|잊다
verlieren|verliert|verlor|hat verloren|잃다
verstehen|versteht|verstand|hat verstanden|이해하다
wachsen|wächst|wuchs|ist gewachsen|자라다
waschen|wäscht|wusch|hat gewaschen|씻다
werfen|wirft|warf|hat geworfen|던지다
wissen|weiß|wusste|hat gewusst|(사실을) 알다
ziehen|zieht|zog|hat gezogen|끌다, 이사하다
zwingen|zwingt|zwang|hat gezwungen|강요하다`.split('\n').map((x) => x.split('|'));
  /* 규칙(약변화) 동사: 부정사|뜻|완료 조동사(없으면 hat) */
  const DE_WEAK = `machen|하다, 만들다
spielen|놀다, (경기·악기를) 하다
lernen|배우다
wohnen|살다, 거주하다
kaufen|사다
kochen|요리하다
sagen|말하다
fragen|묻다
hören|듣다
brauchen|필요하다
suchen|찾다
zeigen|보여 주다
glauben|믿다, 생각하다
lieben|사랑하다
leben|살다
arbeiten|일하다
warten|기다리다
antworten|대답하다
kosten|값이 ~이다
öffnen|열다
reden|이야기하다
baden|목욕하다
tanzen|춤추다
reisen|여행하다|ist
heiraten|결혼하다
besuchen|방문하다
bezahlen|지불하다
erklären|설명하다
erzählen|이야기해 주다
studieren|대학에서 공부하다
telefonieren|통화하다
probieren|맛보다, 시도하다
holen|가져오다
legen|놓다, 눕히다
stellen|세워 놓다
setzen|앉히다, 놓다
malen|그리다
putzen|청소하다
bauen|짓다
feiern|축하하다, 파티하다
wandern|하이킹하다|ist
sammeln|모으다
lächeln|미소 짓다
rechnen|계산하다
zeichnen|(선으로) 그리다
atmen|숨 쉬다`.split('\n').map((x) => x.split('|'));
  const DE_P = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  const DE_IRR = { sein: 'bin bist ist sind seid sind', haben: 'habe hast hat haben habt haben', werden: 'werde wirst wird werden werdet werden', tun: 'tue tust tut tun tut tun' };
  const DE_MODAL = { können: 'kann', müssen: 'muss', dürfen: 'darf', sollen: 'soll', wollen: 'will', mögen: 'mag', wissen: 'weiß' };
  const deStem = (inf) => (/e[lr]n$/.test(inf) ? inf.slice(0, -1) : inf.slice(0, -2));
  const needE = (st) => /[td]$/.test(st) || /(ch|[^aeiouäöülrmnh])[mn]$/.test(st);
  /* 현재형 6인칭 */
  const dePres = (inf) => {
    if (DE_IRR[inf]) return DE_IRR[inf].split(' ');
    const st = deStem(inf);
    if (DE_MODAL[inf]) { const s3 = DE_MODAL[inf]; return [s3, /[sß]$/.test(s3) ? s3 + 't' : s3 + 'st', s3, inf, st + 't', inf]; }
    const strong = DE_STRONG.find((v) => v[0] === inf), e = needE(st), sib = /[sßzx]$/.test(st);
    let du = st + (e ? 'est' : sib ? 't' : 'st'), er = st + (e ? 'et' : 't');
    if (strong && strong[1] !== er) {
      er = strong[1];
      const base = er.replace(/t$/, '');
      du = /[t]$/.test(st) ? er + 'st' : /d$/.test(st) ? base + 'st' : /[sßzx]$/.test(base) ? er : base + 'st';
    }
    let ich = st + 'e';
    if (/eln$/.test(inf)) ich = st.replace(/el$/, 'le');
    const pl = /e[lr]n$/.test(inf) ? inf : st + 'en';
    return [ich, du, er, pl, st + (e ? 'et' : 't'), pl];
  };
  /* 과거형(3인칭 단수)과 현재완료 */
  const deWeakPrat = (inf) => { const st = deStem(inf); return st + (needE(st) ? 'ete' : 'te'); };
  const deWeakPP = (inf) => {
    const st = deStem(inf), t = needE(st) ? 'et' : 't';
    if (/ieren$/.test(inf) || /^(be|er|ver|zer|ent|emp|ge|miss)/.test(inf)) return st + t;
    return 'ge' + st + t;
  };
  LL.dePres = dePres;
  const DE_ART = { def: { 1: ['der', 'die', 'das', 'die'], 4: ['den', 'die', 'das', 'die'], 3: ['dem', 'der', 'dem', 'den'], 2: ['des', 'der', 'des', 'der'] },
    ind: { 1: ['ein', 'eine', 'ein', 'keine'], 4: ['einen', 'eine', 'ein', 'keine'], 3: ['einem', 'einer', 'einem', 'keinen'], 2: ['eines', 'einer', 'eines', 'keiner'] } };
  const DE_END = { def: { 1: ['e', 'e', 'e', 'en'], 4: ['en', 'e', 'e', 'en'], 3: ['en', 'en', 'en', 'en'], 2: ['en', 'en', 'en', 'en'] },
    ind: { 1: ['er', 'e', 'es', 'en'], 4: ['en', 'e', 'es', 'en'], 3: ['en', 'en', 'en', 'en'], 2: ['en', 'en', 'en', 'en'] },
    none: { 1: ['er', 'e', 'es', 'e'], 4: ['en', 'e', 'es', 'e'], 3: ['em', 'er', 'em', 'en'] } };
  /* 명사: [단수 1·4·3격, 2격, 복수 1·4·2격, 복수 3격, 뜻] */
  const DE_N = { art: [['Tisch', 'Tisches', 'Tische', 'Tischen', '책상'], ['Lampe', 'Lampe', 'Lampen', 'Lampen', '전등'], ['Buch', 'Buches', 'Bücher', 'Büchern', '책']],
    none: [['Kaffee', '', 'Äpfel', 'Äpfeln', '커피 / 사과(복수)'], ['Milch', '', 'Äpfel', 'Äpfeln', '우유 / 사과(복수)'], ['Brot', '', 'Äpfel', 'Äpfeln', '빵 / 사과(복수)']] };
  const DE_ADJ = { art: [['neu', '새'], ['alt', '오래된'], ['groß', '큰'], ['klein', '작은'], ['schön', '예쁜'], ['rot', '빨간']], none: [['frisch', '신선한'], ['heiß', '뜨거운'], ['kalt', '차가운'], ['gut', '좋은'], ['warm', '따뜻한'], ['süß', '단']] };
  const G = ['남성', '여성', '중성', '복수'], CN = { 1: '1격(주격)', 2: '2격(소유격)', 3: '3격(여격)', 4: '4격(대격)' };
  const deNoun = (n, g, c) => (g === 3 ? (c === 3 ? n[3] : n[2]) : c === 2 && n[1] ? n[1] : n[0]);

  /* ================= 드릴 목록 ================= */
  const items = (lang) => LL.courses[lang].lessons.flatMap((l) => l.items.map((it) => Object.assign({ lid: l.id, lv: l.lv }, it)));
  LL.drillSets = (lang) => {
    const sets = [];
    if (lang === 'es') {
      const verbs = Object.keys(ESV);
      Object.keys(ES_T).forEach((t) => sets.push({ id: 'es-' + t, name: ES_T[t], n: verbs.length, gen: () => {
        const v = rnd(verbs), c = esConj(v), single = typeof c[t] === 'string';
        if (single && c[t] === '-') return null;
        const i = single ? -1 : (t === 'imp' ? -1 : Math.floor(Math.random() * 6));
        return { q: v, tag: ES_T[t] + (i >= 0 ? ' · ' + P6.es[i] : ''), ans: [i >= 0 ? c[t][i] : c[t]], say: i >= 0 ? c[t][i] : c[t] };
      } }));
    }
    if (lang === 'ja') {
      const vs = items('ja').filter((it) => jaGroup(it.t) && /다(\s|$|[,;)/])/.test(it.k));
      const uniq = [...new Map(vs.map((v) => [LL.plain(v.t, 'ja'), v])).values()];
      Object.keys(JA_T).forEach((f) => sets.push({ id: 'ja-' + f, name: '동사 ' + JA_T[f], n: uniq.length, gen: () => {
        const v = rnd(uniq), a = jaConj(v.t, f); if (!a) return null;
        return { q: v.t, k: v.k, tag: JA_T[f], ans: [a], say: a };
      } }));
      const adj = [...new Map(items('ja').filter((it) => jaAdj(it.t, 'neg') && /다(\s|$|[,;)/])/.test(it.k)).map((v) => [LL.plain(v.t, 'ja'), v])).values()];
      Object.keys(JA_A).forEach((f) => sets.push({ id: 'jaa-' + f, name: 'い형용사 ' + JA_A[f], n: adj.length, gen: () => {
        const v = rnd(adj); return { q: v.t, k: v.k, tag: JA_A[f], ans: [jaAdj(v.t, f)], say: jaAdj(v.t, f) };
      } }));
    }
    if (lang === 'en') {
      sets.push({ id: 'en-past', name: '불규칙 동사 과거형', n: EN_IRR.length, gen: () => { const v = rnd(EN_IRR); return { q: v[0], k: v[3], tag: '과거형', ans: v[1].split('/'), say: v[1].split('/')[0] }; } });
      sets.push({ id: 'en-pp', name: '불규칙 동사 과거분사', n: EN_IRR.length, gen: () => { const v = rnd(EN_IRR); return { q: v[0], k: v[3], tag: '과거분사', ans: v[2].split('/'), say: v[2].split('/')[0] }; } });
    }
    if (lang === 'zh') {
      const ts = items('zh').filter((it) => [...LL.plain(it.t, 'zh')].length <= 3 && /^[^\s,]+$/.test(it.r) && toneVariants(it.r).length >= 2);
      sets.push({ id: 'zh-tone', name: '성조 듣고 고르기', n: ts.length, choice: true, gen: () => {
        const v = rnd(ts); return { q: '', audio: v.t, tag: '성조', choices: LL.shuffle([v.r].concat(toneVariants(v.r))), ans: [v.r], show: v.t + ' · ' + v.k };
      } });
      sets.push({ id: 'zh-py', name: '한자 보고 병음 쓰기(성조 숫자 가능)', n: ts.length, gen: () => {
        const v = rnd(ts); return { q: v.t, k: v.k, tag: '병음', ans: [v.r], py: true, say: v.t };
      } });
    }
    if (lang === 'de') {
      const nouns = items('de').filter((it) => /^(der|die|das) [A-ZÄÖÜ]/.test(it.t) && !/[,/]/.test(it.t));
      if (nouns.length) sets.push({ id: 'de-gen', name: '명사의 성 (der·die·das)', n: nouns.length, choice: true, gen: () => {
        const v = rnd(nouns), art = v.t.split(' ')[0], w = v.t.slice(art.length + 1);
        return { q: w, k: v.k.replace(/\s*\((복수|pl)[^)]*\)/, ''), tag: '알맞은 관사를 고르세요', show: v.t, choices: ['der', 'die', 'das'], ans: [art], say: v.t };
      } });
      const allV = DE_WEAK.map((v) => v[0]).concat(DE_STRONG.map((v) => v[0]), Object.keys(DE_IRR), Object.keys(DE_MODAL));
      const kOf = (inf) => { const a = DE_STRONG.find((v) => v[0] === inf) || DE_WEAK.find((v) => v[0] === inf); return a ? (a.length === 5 ? a[4] : a[1]) : { sein: '~이다', haben: '가지다', werden: '되다', tun: '하다', können: '~할 수 있다', müssen: '~해야 한다', dürfen: '~해도 된다', sollen: '~해야 한다(남의 뜻)', wollen: '원하다', mögen: '좋아하다', wissen: '(사실을) 알다' }[inf]; };
      sets.push({ id: 'de-pres', name: '동사 현재형 인칭 변화', n: allV.length, gen: () => {
        const v = rnd(allV), i = Math.floor(Math.random() * 6), f = dePres(v)[i];
        return { q: v, k: kOf(v), tag: '현재 · ' + DE_P[i], ans: [f], say: f };
      } });
      const pv = DE_STRONG.map((v) => [v[0], v[2], v[3], v[4]]).concat(DE_WEAK.map((v) => [v[0], deWeakPrat(v[0]), (v[2] || 'hat') + ' ' + deWeakPP(v[0]), v[1]]));
      sets.push({ id: 'de-prat', name: '과거형 (er …)', n: pv.length, gen: () => { const v = rnd(pv); return { q: v[0], k: v[3], tag: '과거 · er/sie/es', ans: [v[1]], say: 'er ' + v[1] }; } });
      sets.push({ id: 'de-perf', name: '현재완료 (er hat/ist …)', n: pv.length, gen: () => { const v = rnd(pv); return { q: v[0], k: v[3], tag: '현재완료 · er/sie/es (조동사 + 과거분사)', ans: [v[2]], say: 'er ' + v[2] }; } });
      sets.push({ id: 'de-art', name: '관사 격변화', n: 48, gen: () => {
        const t = Math.random() < 0.5 ? 'def' : 'ind', g = Math.floor(Math.random() * 4), c = [1, 2, 3, 4][Math.floor(Math.random() * 4)], n = DE_N.art[g === 3 ? Math.floor(Math.random() * 3) : g];
        const a = DE_ART[t][c][g];
        return { q: '___ ' + deNoun(n, g, c), k: n[4], tag: CN[c] + ' · ' + G[g] + ' · ' + (t === 'def' ? '정관사' : '부정관사(복수는 kein)'), ans: [a], say: a + ' ' + deNoun(n, g, c) };
      } });
      sets.push({ id: 'de-adj', name: '형용사 어미', n: 120, gen: () => {
        const t = ['def', 'ind', 'none'][Math.floor(Math.random() * 3)], g = Math.floor(Math.random() * 4), c = t === 'none' ? [1, 3, 4][Math.floor(Math.random() * 3)] : [1, 2, 3, 4][Math.floor(Math.random() * 4)];
        const pool = t === 'none' ? DE_N.none : DE_N.art, n = g === 3 ? pool[0] : pool[g], adj = rnd(t === 'none' ? DE_ADJ.none : DE_ADJ.art);
        const art = t === 'none' ? '' : DE_ART[t][c][g] + ' ', form = adj[0] + DE_END[t][c][g];
        return { q: art + '___ ' + deNoun(n, g, c), k: adj[0] + ' (' + adj[1] + ')', tag: CN[c] + ' · ' + G[g] + ' · ' + { def: '정관사 뒤', ind: '부정관사·kein 뒤', none: '관사 없음' }[t], ans: [form], say: art + form + ' ' + deNoun(n, g, c) };
      } });
    }
    const M = LL.M[lang];
    if (M && M.n.length) {
      const CS = ['주격', '생격', '여격', '대격', '조격', '전치격'];
      sets.push({ id: lang + '-n', name: '명사 격변화', n: M.n.length, gen: () => {
        const w = rnd(M.n), pl = Math.random() < 0.4, i = 1 + Math.floor(Math.random() * 5), f = (pl ? w.pl : w.sg)[i];
        return f ? { q: w.w, k: w.k, tag: CS[i] + ' ' + (pl ? '복수' : '단수'), ans: [f], say: f } : null;
      } });
    }
    if (M && M.v.length) {
      sets.push({ id: lang + '-v', name: '동사 현재·미래 변화', n: M.v.length, gen: () => {
        const w = rnd(M.v), pf = Math.random() < 0.5, i = Math.floor(Math.random() * 6), f = (pf ? w.fut : w.pres)[i];
        return f ? { q: pf ? w.pf : w.ip, k: w.k + (pf ? ' (완료상)' : ' (불완료상)'), tag: (pf ? '완료 미래' : '현재') + ' · ' + P6.ru[i], ans: [f], say: f } : null;
      } });
      sets.push({ id: lang + '-past', name: '동사 과거형', n: M.v.length, gen: () => {
        const w = rnd(M.v), pf = Math.random() < 0.5, i = Math.floor(Math.random() * 4), f = (pf ? w.pp : w.pi)[i];
        return f ? { q: pf ? w.pf : w.ip, k: w.k, tag: '과거 · ' + ['남성(он)', '여성(она́)', '중성(оно́)', '복수(они́)'][i], ans: [f], say: f } : null;
      } });
      sets.push({ id: lang + '-asp', name: '상(aspect) 짝 찾기', n: M.v.length, gen: () => {
        const w = rnd(M.v), d = Math.random() < 0.5;
        return { q: d ? w.ip : w.pf, k: w.k, tag: d ? '완료상 짝은?' : '불완료상 짝은?', ans: [d ? w.pf : w.ip], say: d ? w.pf : w.ip };
      } });
    }
    return sets;
  };
  /* 병음 답 비교: 성조 숫자(ni3hao3)로 써도 인정 */
  LL.pyNorm = (s) => {
    s = String(s).toLowerCase().replace(/v/g, 'ü').replace(/[\s'’]/g, '');
    s = s.replace(/([a-zü]+?)([1-5])/g, (m, syl, n) => {
      if (n === '5') return syl;
      const t = +n - 1, i = /[ae]/.test(syl) ? syl.search(/[ae]/) : /ou/.test(syl) ? syl.indexOf('o') : (() => { let k = -1; [...syl].forEach((c, j) => { if ('aeiouü'.includes(c)) k = j; }); return k; })();
      return i < 0 ? syl : syl.slice(0, i) + TM[syl[i]][t] + syl.slice(i + 1);
    });
    return s.normalize('NFC');
  };
})();
