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
