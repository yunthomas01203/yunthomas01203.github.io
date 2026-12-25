/* 스페인어 315 — 초급 재설계 ⑩: gustar ② · encantar·interesar·doler · 재귀동사 ① 하루 일과 · 재귀동사 ② 뜻이 바뀌는 동사와 '서로' */
LL.add('es', [
{ id: 'g4b', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 167, title: '"좋아해요" ② nos·os·les와 A mí también', sub: 'A Ana le gusta… · ¿A ti? — A mí también. / A mí tampoco.', body: `
## 이 과에서 할 수 있게 되는 말
- **Nos gusta viajar.** [노스 **구**스따 비아**하**르] — 우리는 여행을 좋아해요.
- **A Ana le gusta el té.** [아 **아**나 레 **구**스따] — 아나는 차를 좋아해요.
- **Me gusta el fútbol. — A mí también.** [아 **미** 땀비**엔**] — 나 축구 좋아해. — 나도.

앞 과에서 me·te·le gusta를 배웠어요. 오늘은 '우리·너희·그들'의 모양을 채우고, 사람 이름을 넣는 법과 '나도'라고 맞장구치는 법을 배워요.

## 왜 a mí가 필요할까요
le는 '그에게, 그녀에게, 당신에게'를 모두 뜻해서 누구인지 모호해요. 그래서 **a + 사람**을 덧붙여 분명히 해요. 이때도 le는 빼지 않아요. 한 문장에 '아나에게'가 두 번 나오는 셈이지만 스페인어에서는 이것이 정상이에요.

## 규칙 1: 여럿에게 — nos, os, les
| 누가 좋아하나 | 대명사 | 예 |
| 우리 | **nos** [노스] | **Nos** gusta viajar. |
| 너희 (스페인) | **os** [오스] | ¿**Os** gusta la paella? |
| 그들·여러분 | **les** [레스] | **Les** gustan los perros. |
- 동사는 여전히 **대상**에 맞춰요: Nos gust**a** el café. / Nos gust**an** los gatos.

## 규칙 2: a + 사람으로 분명히, 또는 강조
- **A Ana le** gusta el té. — 아나는 차를 좋아해요. (✗ A Ana gusta el té — le를 빼면 틀려요)
- **A mis padres les** gusta caminar [까미**나**르]. — 부모님은 걷기를 좋아하세요.
- 대명사로 강조할 때는 **a mí, a ti, a él, a ella, a usted, a nosotros…**: **A mí** me gusta el café, pero **a él** le gusta el té.
- mí(나)에는 부호가 있고 ti(너)에는 없어요.

## 규칙 3: 맞장구 — también, tampoco, sí, no
| 상대의 말 | 같을 때 | 다를 때 |
| Me gusta el fútbol. | **A mí también.** (나도) | **A mí no.** (나는 아니야) |
| No me gusta el fútbol. | **A mí tampoco.** (나도 아니야) | **A mí sí.** (나는 좋아) |
- gustar 문장에는 yo가 아니라 **a mí**로 맞장구쳐요. ✗ Yo también

## 자주 하는 실수
- ✗ A María gusta… → ✓ A María **le** gusta…
- ✗ Yo también (gustar에 대한 대답) → ✓ **A mí** también

## 확인 문제
?? '우리는 축구를 좋아해요'를 스페인어로? :: Nos gusta el fútbol.
?? No me gusta el pescado.에 '나도 싫어'라고 하면? :: A mí tampoco.
?? '미겔은 영화를 좋아해요'(영화 일반)는? :: A Miguel le gustan las películas.

## 요약
| 누가 | 대명사 | 강조·분명히 |
| 나 / 너 | me / te | a mí / a ti |
| 그·그녀·당신 | le | a él, a ella, a usted, a Ana |
| 우리 / 너희 | nos / os | a nosotros / a vosotros |
| 그들·여러분 | les | a ellos, a ustedes, a mis padres |
| 나도 / 나는 아니야 | A mí también. / A mí no. | |
| (부정에) 나도 아니야 / 나는 좋아 | A mí tampoco. / A mí sí. | |`,
items: `nos|우리에게 [노스]|Nos gusta viajar.|우리는 여행을 좋아해요.
os|너희에게 (스페인) [오스]|¿Os gusta la paella?|너희 빠에야 좋아해?
les|그들에게, 여러분에게 [레스]|Les gustan los perros.|그들은 개를 좋아해요.
a mí|나에게 (강조) [아 미]|A mí me gusta el café.|나는 커피가 좋아.
a ti|너에게 (강조) [아 띠]|¿Y a ti?|너는?
a mí también|나도 (그래) [아 미 땀비엔]|Me gusta. — A mí también.|좋아. — 나도.
a mí tampoco|나도 (아니야) [아 미 땀뽀꼬]|No me gusta. — A mí tampoco.|싫어. — 나도.
caminar|걷다 [까미나르]|A mis padres les gusta caminar.|부모님은 걷기를 좋아하세요.`,
ex: `Nos gusta viajar.|우리는 여행을 좋아해요.|nos = 우리에게
¿Os gusta la paella?|너희 빠에야 좋아해?|스페인: os = 너희에게
Les gustan los perros.|그들은 개를 좋아해요.|대상이 여럿 → gustan
A Ana le gusta el té.|아나는 차를 좋아해요.|a + 사람을 넣어도 le는 그대로
A mis padres les gusta caminar.|부모님은 걷기를 좋아하세요.|
A mí me gusta el café, pero a él le gusta el té.|나는 커피를 좋아하는데 그는 차를 좋아해요.|대조할 때 a mí, a él
Me gusta el fútbol. ¿Y a ti?|난 축구 좋아해. 너는?|¿Y a ti? = 너는?
Me gusta el fútbol. — A mí también.|나 축구 좋아해. — 나도.|
No me gusta el pescado. — A mí tampoco.|나 생선 싫어. — 나도.|부정에 맞장구는 tampoco
No me gusta el café. — A mí sí.|난 커피 별로야. — 난 좋아.|
¿A usted le gusta la música clásica?|클래식 음악 좋아하세요?|a usted로 공손하게`,
quiz: `'우리는 여행을 좋아해요'는?|Nos gusta viajar.|Nosotros gustamos viajar.|Nos gustamos viajar.|Nos gustan viajar. >> nos + gusta, 원형은 gusta.
'아나는 차를 좋아해요'는?|A Ana le gusta el té.|A Ana gusta el té.|Ana le gusta a el té.|Ana gusta el té. >> a + 사람을 넣어도 le는 그대로.
Me gusta la playa.에 '나도'라고 하면?|A mí también.|Yo también.|A mí tampoco.|Me también. >> gustar에는 a mí로 맞장구쳐요.
No me gustan los lunes.에 '나도 싫어'라고 하면?|A mí tampoco.|A mí también.|Yo tampoco no.|A mí sí. >> 부정에 같은 생각이면 tampoco.
빈칸에 알맞은 말은? A mis padres ___ gusta el cine.|les|le|los|se >> 그들에게 = les.` },

{ id: 'g4c', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 168, title: 'gustar와 같은 무리: encantar, interesar, doler, parecer', sub: 'Me encanta. · Me interesa. · Me duele la cabeza. · ¿Qué te parece?', body: `
## 이 과에서 할 수 있게 되는 말
- **Me encanta la paella.** [메 엔**깐**따] — 저는 빠에야를 정말 좋아해요.
- **Me duele la cabeza.** [메 두**엘**레 라 까**베**사] — 머리가 아파요.
- **¿Qué te parece? — Me parece bien.** [께 떼 빠**레**세] — 어때? — 좋은 것 같아.

앞의 두 과에서 gustar 문장을 만드는 법을 익혔어요. 같은 방식으로 쓰는 동사가 몇 개 더 있어요. 만드는 법은 똑같으니 새로 외울 것은 동사의 뜻뿐이에요.

## 왜 같은 무리일까요
이 동사들도 '무엇이 **누구에게** 어떻다'로 말해요. 대상이 주어이고, 사람은 me·te·le·nos·os·les로 나타내요. 한국어 '나는 머리가 아파요'에서 '머리가'가 주어인 것과 같아요.

## 규칙 1: encantar = 정말 좋아하다
- Me **encanta** la paella. / Me **encantan** los perros.
- encantar 자체가 '아주 좋아하다'라서 mucho를 붙이지 않아요. ✗ Me encanta mucho
- 정도의 차이: Me gusta (좋아) < Me gusta mucho (많이 좋아) < Me encanta (정말 좋아)

## 규칙 2: interesar = 관심이 있다, doler = 아프다
- ¿Te **interesa** la historia [이스**또**리아]? — 역사에 관심 있어?
- **doler**는 o → ue 동사예요: Me **duele** la cabeza. (머리가 아파요) / Me **duelen** los pies [삐**에**스]. (발이 아파요)
- 몸의 부분에는 '나의'(mi) 대신 **el·la**를 써요. 누구의 몸인지는 me가 이미 알려 주기 때문이에요. ✗ Me duele mi cabeza

## 규칙 3: parecer = ~인 것 같다 (의견 묻기)
- ¿Qué **te parece**? — 어떻게 생각해? / 어때?
- **Me parece** bien. — 좋은 것 같아. / **Me parece** caro. — 비싼 것 같아.
- 친구에게 계획을 물을 때 아주 자주 써요: ¿Qué te parece el sábado? (토요일 어때?)

## 자주 하는 실수
- ✗ Me encanta mucho → ✓ Me encanta. (또는 Me gusta mucho)
- ✗ Me duele mi cabeza → ✓ Me duele **la** cabeza / ✗ Me duele los pies → ✓ Me duel**en** los pies

## 확인 문제
?? '배가 아파요'(배 = el estómago)를 스페인어로? :: Me duele el estómago.
?? '음악에 관심 있어요'는? :: Me interesa la música.
?? 친구 제안에 '좋은 것 같아'라고 하면? :: Me parece bien.

## 요약
| 동사 | 뜻 | 예 |
| gustar | 좋아하다 | Me gusta el té. |
| encantar | 정말 좋아하다 (mucho 없이) | Me encanta la paella. |
| interesar | 관심이 있다 | ¿Te interesa la historia? |
| doler (ue) | 아프다 (몸 부분에는 el·la) | Me duele la cabeza. Me duelen los pies. |
| parecer | ~인 것 같다 | ¿Qué te parece? — Me parece bien. |`,
items: `encantar|정말 좋아하다 [엔깐따르]|Me encanta la paella.|저는 빠에야를 정말 좋아해요.
interesar|관심을 끌다 [인떼레사르]|¿Te interesa la historia?|역사에 관심 있어?
doler|아프다 (ue) [돌레르]|Me duele la cabeza.|머리가 아파요.
parecer|~인 것 같다, ~처럼 보이다 [빠레세르]|Me parece bien.|좋은 것 같아요.
¿qué te parece?|어때? 어떻게 생각해? [께 떼 빠레세]|¿Qué te parece el plan?|이 계획 어때?
cabeza|머리 [까베사]|Me duele la cabeza.|머리가 아파요.
pie|발 [삐에]|Me duelen los pies.|발이 아파요.
estómago|배, 위 [에스또마고]|Le duele el estómago.|그는 배가 아파요.
historia|역사; 이야기 [이스또리아]|Me interesa la historia.|역사에 관심이 있어요.
plan|계획 [쁠란]|¿Qué te parece el plan?|이 계획 어때?`,
ex: `Me encanta la paella.|저는 빠에야를 정말 좋아해요.|encantar에는 mucho를 붙이지 않아요
Nos encantan los perros.|우리는 개를 정말 좋아해요.|대상이 여럿 → encantan
¿Te interesa la historia? — Sí, mucho.|역사에 관심 있어? — 응, 아주 많이.|
No me interesa el fútbol.|축구에는 관심 없어요.|
Me duele la cabeza.|머리가 아파요.|몸 부분에는 la
Me duelen los pies.|발이 아파요.|여럿 → duelen
A mi padre le duele el estómago.|아버지가 배가 아프세요.|a + 사람 + le
¿Qué te parece? — Me parece bien.|어때? — 좋은 것 같아.|
Me parece caro.|비싼 것 같아요.|
¿Qué te parece el sábado? — Perfecto.|토요일 어때? — 좋아.|perfecto = 완벽해, 좋아
Me gusta el té, pero me encanta el café.|차도 좋지만 커피는 정말 좋아요.|gustar < encantar`,
quiz: `'저는 빠에야를 정말 좋아해요'는?|Me encanta la paella.|Me encanta mucho la paella.|Encanto la paella.|Me encantan la paella. >> encantar 자체가 '정말 좋아하다'예요.
'머리가 아파요'는?|Me duele la cabeza.|Me duele mi cabeza.|Me duelo la cabeza.|Tengo duele la cabeza. >> 몸 부분에는 la, 동사는 대상에 맞춰요.
빈칸에 알맞은 말은? Me ___ los pies.|duelen|duele|dolen|duelo >> 발(여럿)이 주어라 duelen.
'어때? (어떻게 생각해?)'는?|¿Qué te parece?|¿Qué parece tú?|¿Qué te pareces?|¿Cómo te parece qué? >> parecer도 gustar 방식이에요.
'역사에 관심 있어요'는?|Me interesa la historia.|Me intereso la historia.|Estoy interesa la historia.|Interesa me la historia. >> 대상(역사)이 주어.` },
]);

LL.replace('es', [
{ id: 'g27', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 169, title: '재귀동사 ① 하루 일과: me levanto, me ducho', sub: '동작이 나에게 돌아올 때 붙이는 me·te·se·nos·os·se', body: `
## 이 과에서 할 수 있게 되는 말
- **Me levanto a las siete.** [메 레**반**또] — 7시에 일어나요. (a las siete는 시각 과에서)
- **¿Te duchas por la mañana?** [떼 **두**차스] — 아침에 샤워해?
- **Me llamo Minjun.** — 제 이름은 민준이에요. (입문에서 통째로 외운 표현의 원리)

입문에서 Me llamo Minjun을 통째로 외웠어요. 이 me가 무엇인지 오늘 알게 돼요. 하루 일과를 말할 때 꼭 필요한 동사들이에요.

## 왜 me가 붙을까요: 동작이 자기에게 돌아와요
- **lavar** el coche — 차를 씻다 (다른 것을 씻음)
- **lavarse** — (자기 몸을) 씻다 → **Me lavo.** 나는 (나를) 씻어요.
- **levantar** la mano — 손을 들다 / **levantarse** — (자기를 일으켜) 일어나다
이렇게 동작이 주어 자신에게 돌아오는 동사를 **재귀동사**라고 하고, 사전에는 원형 끝에 -se를 붙여 실어요. 문장에서는 -se 자리에 주어에 맞는 **재귀 대명사**를 동사 앞에 놓아요.

## 규칙 1: 재귀 대명사는 주어와 짝
| 주어 | 재귀 대명사 | levantarse |
| yo | **me** | me levanto |
| tú | **te** | te levantas |
| él, ella, usted | **se** | se levanta |
| nosotros | **nos** | nos levantamos |
| vosotros | **os** | os levantáis |
| ellos, ustedes | **se** | se levantan |
- 동사 부분은 지금까지 배운 현재형 그대로예요.
- 그래서 Me **llamo** Minjun = 나는 나를 민준이라고 불러요. ¿Cómo **te llamas**? = 너는 너를 뭐라고 불러?

## 규칙 2: 하루 일과의 재귀동사
- **despertarse** (ie) 잠이 깨다 → me despierto
- **levantarse** 일어나다 → me levanto
- **ducharse** [두**차**르세] 샤워하다 → me ducho
- **lavarse** 씻다 → Me lavo **las** manos. (손을 씻어요 — 몸 부분에는 la·las)
- **vestirse** (i) 옷을 입다 → me visto
- **acostarse** (ue) 잠자리에 들다 → me acuesto
- 어간 변화 표시 (ie)(i)(ue)는 앞 단원에서 배운 무늬 그대로예요.

## 규칙 3: 위치 — 활용된 동사 앞, 원형에는 뒤에 붙여도 돼요
- 활용된 동사 앞: **Me** levanto temprano.
- 원형과 함께라면 원형 끝에 붙이거나 앞 동사 앞에 둬요: Voy a levantar**me**. = **Me** voy a levantar.
- 원형에 붙일 때도 주어에 맞춰요: Tengo que ducharme / Tienes que ducharte. (✗ Tengo que ducharse)

## 자주 하는 실수
- 대명사 빠뜨리기: ✗ Levanto a las siete → ✓ **Me** levanto (Levanto…는 '무엇을 들어 올린다')
- 모두 se로: ✗ Yo se levanto → ✓ Yo **me** levanto

## 확인 문제
?? '(너는) 몇 시에 일어나?'에서 '일어나'는? :: te levantas (¿A qué hora te levantas?)
?? acostarse의 nosotros 모양은? :: nos acostamos
?? '샤워해야 해요'를 tener que로 말하면? :: Tengo que ducharme.

## 요약
| 주어 | 대명사 | 예 |
| yo / tú | me / te | me levanto / te duchas |
| él, ella, usted | se | se viste |
| nosotros / vosotros | nos / os | nos acostamos / os despertáis |
| ellos, ustedes | se | se lavan las manos |
| 위치 | 활용된 동사 앞, 원형에는 뒤에 붙임 | Voy a ducharme. |`,
items: `levantarse|일어나다 [레반따르세]|Me levanto temprano.|일찍 일어나요.
despertarse|잠이 깨다 (ie) [데스뻬르따르세]|Me despierto a las seis.|6시에 잠이 깨요.
ducharse|샤워하다 [두차르세]|¿Te duchas por la mañana?|아침에 샤워해?
lavarse|씻다 [라바르세]|Me lavo las manos.|손을 씻어요.
vestirse|옷을 입다 (i) [베스띠르세]|Me visto rápido.|옷을 빨리 입어요.
acostarse|잠자리에 들다 (ue) [아꼬스따르세]|Nos acostamos tarde.|우리는 늦게 자요.
llamarse|이름이 ~이다 [야마르세]|Se llama Ana.|그녀의 이름은 아나예요.
temprano|일찍 [뗌쁘라노]|Me levanto temprano.|일찍 일어나요.
tarde|늦게 [따르데]|Me acuesto tarde.|늦게 자요.
por la mañana|아침에 [뽀르 라 마냐나]|Me ducho por la mañana.|아침에 샤워해요.
por la noche|밤에 [뽀르 라 노체]|Se ducha por la noche.|그는 밤에 샤워해요.
rápido|빨리, 빠른 [ㄹ라삐도]|Me visto rápido.|옷을 빨리 입어요.`,
ex: `Me levanto temprano.|일찍 일어나요.|levantarse → me levanto
¿Te duchas por la mañana o por la noche?|아침에 샤워해, 밤에 해?|tú → te
Mi padre se despierta a las seis.|아버지는 6시에 깨세요.|él → se, despertarse(ie)
Nos acostamos tarde.|우리는 늦게 자요.|acostarse(ue) → nos acostamos
Me lavo las manos.|손을 씻어요.|몸 부분에는 las
Los niños se visten rápido.|아이들은 옷을 빨리 입어요.|vestirse(i) → se visten
¿Cómo te llamas? — Me llamo Minjun.|이름이 뭐야? — 민준이야.|이제 원리가 보여요: 나를 ~라고 불러요
Se llama Ana.|그녀의 이름은 아나예요.|
Tengo que ducharme.|샤워해야 해요.|원형 뒤에 붙일 때도 주어에 맞춰 me
Voy a acostarme.|자러 갈게요.|= Me voy a acostar.
¿Os levantáis temprano?|너희 일찍 일어나?|스페인: vosotros → os`,
quiz: `'(나는) 일찍 일어나요'는?|Me levanto temprano.|Levanto temprano.|Se levanto temprano.|Me levanta temprano. >> yo → me + levanto.
빈칸에 알맞은 말은? Nosotros ___ acostamos tarde.|nos|se|os|me >> nosotros → nos.
'그녀의 이름은 아나예요'는?|Se llama Ana.|Me llama Ana.|Le llama Ana.|Se llamo Ana. >> ella → se + llama.
'샤워해야 해요'(나)는?|Tengo que ducharme.|Tengo que ducharse.|Tengo que me duchar.|Me tengo que ducharme. >> 원형에 붙여도 주어에 맞춰요.
'손을 씻어요'는?|Me lavo las manos.|Me lavo mis manos.|Lavo las manos me.|Me lava las manos. >> 몸 부분에는 las.` },
]);

LL.add('es', [
{ id: 'g27b', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 170, title: '재귀동사 ② 뜻이 바뀌는 동사와 "서로"', sub: 'ir / irse · dormir / dormirse · quedar / quedarse · Nos vemos.', body: `
## 이 과에서 할 수 있게 되는 말
- **Me voy.** [메 **보**이] — 갈게요. (이 자리를 떠나요)
- **Me quedo en casa.** [메 **께**도] — 집에 있을래요.
- **Nos vemos mañana.** [노스 **베**모스] — 내일 봐요. (서로 봐요)

앞 과에서 재귀동사가 '자기에게 하는 동작'이라는 것을 배웠어요. 그런데 어떤 동사는 se가 붙으면 **뜻이 살짝 달라지고**, 주어가 여럿이면 '**서로**'라는 뜻이 되기도 해요. 오늘은 회화에서 가장 자주 나오는 것만 골라 배워요.

## 왜 뜻이 달라질까요
se는 '그 동작이 주어 쪽에서 일어난다'는 느낌을 더해요. 그래서 '가다'(ir)에 붙으면 '여기를 떠나 가 버리다', '자다'(dormir)에 붙으면 '잠에 빠져들다'처럼 시작이나 변화가 강조돼요. 원리보다 **짝으로 외우는 것**이 빨라요.

## 규칙 1: se가 붙으면 뜻이 달라지는 짝
| 기본 | se가 붙으면 |
| ir 가다 | **irse** 떠나다, 가 버리다 — Me voy. (저 갈게요.) |
| dormir 자다 | **dormirse** 잠들다 — Me duermo en el sofá. (소파에서 잠들어요.) |
| quedar 만나기로 하다; 남다 | **quedarse** 머물다 — Me quedo en casa. (집에 있을래요.) |
| poner 놓다 | **ponerse** (옷을) 입다 — Me pongo el abrigo. (외투를 입어요.) |
| llamar 부르다 | **llamarse** 이름이 ~이다 — Me llamo Ana. |
- Voy a casa. (집에 가요 — 목적지) / **Me voy** a casa. (나 이제 집에 갈게 — 지금 여기를 떠남)
- ponerse는 yo가 **me pongo**예요(poner → pongo).

## 규칙 2: 주어가 여럿이면 '서로'
- **Nos vemos** mañana. — 내일 봐요. (우리가 서로 봐요)
- Ana y Miguel **se quieren** mucho. — 아나와 미겔은 서로 많이 사랑해요.
- **Nos escribimos** cada semana. — 우리는 매주 서로 편지(메시지)를 써요.
- Nos vemos는 작별 인사로 아주 자주 써요.

## 규칙 3: quedar(만나기로 하다)와 quedarse(머물다)를 구별해요
- ¿**Quedamos** a las ocho? — 8시에 만날까? (약속)
- **Me quedo** aquí. — 나는 여기 있을게. (머물다)
- 스페인에서 친구와 약속을 잡을 때 quedar를 정말 많이 써요.

## 자주 하는 실수
- 자리를 떠날 때 ✗ Voy. → ✓ **Me voy.** (Voy만 쓰면 '어디로' 가는지가 필요해요)
- ✗ Me quedo a las ocho(만나자는 뜻으로) → ✓ **Quedamos** a las ocho

## 확인 문제
?? 파티에서 '나 이제 갈게'는? :: Me voy.
?? '오늘은 집에 있을래요'는? :: Hoy me quedo en casa.
?? '내일 봐요'를 '서로'의 se로 말하면? :: Nos vemos mañana.

## 요약
| 동사 | 뜻 | 예 |
| irse | 떠나다 | Me voy. |
| dormirse | 잠들다 | Me duermo en el sofá. |
| quedarse | 머물다 | Me quedo en casa. |
| quedar | 만나기로 하다 | ¿Quedamos mañana? |
| ponerse | (옷을) 입다 | Me pongo el abrigo. |
| 서로 (주어가 여럿) | nos, os, se | Nos vemos. Se quieren. |`,
items: `irse|떠나다, 가 버리다 [이르세]|Me voy.|갈게요.
dormirse|잠들다 (ue) [도르미르세]|Me duermo en el sofá.|소파에서 잠들어요.
quedarse|머물다 [께다르세]|Me quedo en casa.|집에 있을래요.
quedar|(만나기로) 약속하다 [께다르]|¿Quedamos mañana?|내일 만날까?
ponerse|(옷을) 입다 [뽀네르세]|Me pongo el abrigo.|외투를 입어요.
nos vemos|또 봐요 (서로 봐요) [노스 베모스]|Nos vemos mañana.|내일 봐요.
abrigo|외투 [아브리고]|Me pongo el abrigo porque hace frío.|추워서 외투를 입어요.
sofá|소파 [소파]|Me duermo en el sofá.|소파에서 잠들어요.
cada|각각의, ~마다 [까다]|cada semana|매주`,
ex: `Me voy.|갈게요.|irse = 지금 여기를 떠나다
Bueno, me voy a casa.|자, 나 이제 집에 갈게.|
Voy a casa.|집에 가요.|ir = 목적지로 가다
Me duermo en el sofá.|소파에서 잠들어요.|dormirse = 잠들다
Hoy me quedo en casa.|오늘은 집에 있을래요.|quedarse = 머물다
¿Quedamos a las ocho?|8시에 만날까?|quedar = 만나기로 하다
Me pongo el abrigo.|외투를 입어요.|ponerse: yo → me pongo
Nos vemos mañana.|내일 봐요.|'서로'의 se
Ana y Miguel se quieren mucho.|아나와 미겔은 서로 많이 사랑해요.|
Nos escribimos cada semana.|우리는 매주 서로 메시지를 보내요.|
¿Os quedáis a cenar?|너희 저녁 먹고 갈래?|스페인: quedarse a + 원형`,
quiz: `파티에서 '나 이제 갈게'는?|Me voy.|Voy.|Me vamos.|Se voy. >> 지금 자리를 떠날 때는 irse.
'오늘은 집에 있을래요'는?|Hoy me quedo en casa.|Hoy quedo en casa me.|Hoy me quedan en casa.|Hoy me voy en casa. >> quedarse = 머물다.
'8시에 만날까?'는?|¿Quedamos a las ocho?|¿Nos quedamos a las ocho?|¿Nos vamos a las ocho?|¿Quedo a las ocho? >> 약속은 quedar.
'외투를 입어요'는?|Me pongo el abrigo.|Me pono el abrigo.|Pongo el abrigo me.|Me pone el abrigo. >> ponerse: yo → me pongo.
Nos vemos mañana의 nos는 무슨 뜻일까요?|서로|우리를 위해|우리의|우리는 >> 주어가 여럿이면 se 무리가 '서로'를 뜻해요.` },
]);
