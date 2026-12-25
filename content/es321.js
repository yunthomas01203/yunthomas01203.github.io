/* 스페인어 321 — 초급 재설계 ⑯: 단순과거 ② 자주 쓰는 불규칙 · 불완료과거 · 두 과거 고르기 */
LL.add('es', [
{ id: 'g5b', lv: 2, t: 'grammar', u: '⑥ 과거', o: 203, title: '단순과거 ② 자주 쓰는 불규칙: fui, estuve, tuve, hice, vi', sub: 'ser와 ir는 모양이 같아요 — Fui a Madrid. / Fue muy bonito.', body: `
## 이 과에서 할 수 있게 되는 말
- **El verano pasado fui a México.** [**푸**이] — 지난여름에 멕시코에 갔어요.
- **Fue un día muy bonito.** [**푸**에] — 정말 멋진 하루였어요.
- **¿Qué hiciste ayer? — Estuve en casa.** [이**시**스떼 — 에스**뚜**베] — 어제 뭐 했어? — 집에 있었어.

앞 과에서 단순과거의 규칙형을 배웠어요. 그런데 가장 자주 쓰는 동사들은 단순과거가 불규칙이에요. 오늘은 그중 꼭 필요한 여섯 개(ser, ir, estar, tener, hacer, ver)만 익혀요.

## 왜 하필 자주 쓰는 동사가 불규칙일까요
자주 쓰는 말일수록 오래 입에서 닳아 모양이 많이 변했어요. 영어 go → went, be → was도 같아요. 대신 자주 쓰니까 금방 입에 붙어요.

## 규칙 1: ser와 ir는 똑같이 fui
| 주어 | ser / ir |
| yo | **fui** |
| tú | **fuiste** |
| él, ella, usted | **fue** |
| nosotros | **fuimos** |
| vosotros | **fuisteis** |
| ellos, ustedes | **fueron** |
- 뜻은 문맥으로 구별해요: **Fui** a Madrid. (마드리드에 갔어요 — ir) / **Fue** un día bonito. (멋진 하루였어요 — ser)
- 'a + 장소'가 있으면 대개 ir예요.

## 규칙 2: estar, tener, hacer — 어간이 바뀌고 부호가 없어요
| 주어 | estar | tener | hacer |
| yo | **estuve** | **tuve** | **hice** |
| tú | estuviste | tuviste | hiciste |
| él, ella, usted | **estuvo** | **tuvo** | **hizo** |
| nosotros | estuvimos | tuvimos | hicimos |
| vosotros | estuvisteis | tuvisteis | hicisteis |
| ellos, ustedes | estuvieron | tuvieron | hicieron |
- 어미가 -e, -iste, -o, -imos, -isteis, -ieron이고, yo와 él에 **부호가 없어요**(estuve, estuvo). 규칙형(hablé, habló)과 다른 점이에요.
- hacer의 él은 소리를 지키려고 **hizo**(c → z)예요.
- 같은 무리의 poder(pude), venir(vine), decir(dije) 등은 정리 단원의 '단순과거의 불규칙 총정리' 과에서 모아 봐요.

## 규칙 3: ver — 짧아서 부호가 없어요
- **vi**, viste, **vio**, vimos, visteis, vieron
- Ayer **vi** a Miguel. (어제 미겔을 봤어요.) / ¿**Viste** la película?

## 자주 하는 실수
- ✗ Ayer fuí → ✓ **fui** (부호 없음) / ✗ estuvé → ✓ **estuve**
- ✗ hació → ✓ **hizo** / ✗ tení(과거 뜻으로) → ✓ **tuve**

## 확인 문제
?? '어제 해변에 갔어요'를 스페인어로? :: Ayer fui a la playa.
?? hacer의 él 단순과거는? :: hizo
?? '지난주에 아팠어요'를 estar로 말하면? :: La semana pasada estuve enfermo. (여자는 enferma)

## 요약
| 원형 | yo | él | ellos |
| ser / ir | fui | fue | fueron |
| estar | estuve | estuvo | estuvieron |
| tener | tuve | tuvo | tuvieron |
| hacer | hice | hizo | hicieron |
| ver | vi | vio | vieron |
| 특징 | 이 동사들은 yo·él에 부호가 없어요 | | |`,
items: `fui|(나는) 갔어요; ~였어요 (ir / ser) [푸이]|Ayer fui a la playa.|어제 해변에 갔어요.
fue|(그는) 갔어요; ~였어요 [푸에]|Fue un día muy bonito.|정말 멋진 하루였어요.
fuimos|(우리는) 갔어요 [푸이모스]|Fuimos al cine.|우리는 영화 보러 갔어요.
estuve|(나는) 있었어요 [에스뚜베]|Estuve en casa.|집에 있었어요.
tuve|(나는) 가졌어요, ~이 있었어요 [뚜베]|Tuve un problema.|문제가 하나 있었어요.
hice|(나는) 했어요 [이세]|No hice nada.|아무것도 안 했어요.
hiciste|(너는) 했어 [이시스떼]|¿Qué hiciste ayer?|어제 뭐 했어?
hizo|(그는) 했어요 [이소]|Hizo mucho calor.|정말 더웠어요.
vi|(나는) 봤어요 [비]|Ayer vi a Miguel.|어제 미겔을 봤어요.
vio|(그는) 봤어요 [비오]|¿Vio usted el partido?|경기 보셨어요?
partido|경기, 시합 [빠르띠도]|Vimos el partido en casa.|우리는 집에서 경기를 봤어요.`,
ex: `El verano pasado fui a México.|지난여름에 멕시코에 갔어요.|ir → fui
Fue un día muy bonito.|정말 멋진 하루였어요.|ser → fue
¿Adónde fuisteis? — Fuimos a la playa.|너희 어디 갔었어? — 해변에 갔어.|
¿Qué hiciste ayer? — Estuve en casa.|어제 뭐 했어? — 집에 있었어.|hacer → hiciste, estar → estuve
No hice nada.|아무것도 안 했어요.|
Ayer hizo mucho calor.|어제는 정말 더웠어요.|날씨의 hace → hizo
Tuve un problema con el coche.|차에 문제가 있었어요.|tener → tuve
Mis padres estuvieron en Madrid una semana.|부모님은 마드리드에 일주일 계셨어요.|
Ayer vi a Miguel en la calle.|어제 길에서 미겔을 봤어요.|ver → vi, 사람 앞의 a
¿Viste el partido?|경기 봤어?|
Fue difícil, pero fue interesante.|어려웠지만 재미있었어요.|ser → fue
Tuvimos mucha suerte.|우리는 정말 운이 좋았어요.|tener suerte = 운이 좋다`,
quiz: `'어제 해변에 갔어요'는?|Ayer fui a la playa.|Ayer fuí a la playa.|Ayer iba a la playa.|Ayer voy a la playa. >> ir의 단순과거 yo = fui (부호 없음).
hacer의 él 단순과거는?|hizo|hació|hico|hice >> c가 z로 바뀌어요.
'집에 있었어요'(어제)는?|Estuve en casa.|Estuvé en casa.|Estaba en casa ayer estuve.|Estoy en casa. >> estar → estuve (부호 없음).
Fue un día bonito의 fue는 무슨 동사일까요?|ser|ir|estar|hacer >> '멋진 하루였다'는 ser. 문맥으로 구별해요.
'어제 미겔을 봤어요'는?|Ayer vi a Miguel.|Ayer ví a Miguel.|Ayer veo a Miguel.|Ayer vi Miguel a. >> ver → vi (부호 없음), 사람 앞의 a.` },
]);

LL.replace('es', [
{ id: 'g32', lv: 2, t: 'grammar', u: '⑥ 과거', o: 204, title: '과거 ③ 불완료과거: "~하곤 했어요, ~였어요"', sub: 'hablaba, comía, vivía — 불규칙은 era, iba, veía 셋뿐', body: `
## 이 과에서 할 수 있게 되는 말
- **De niño vivía en Busan.** [데 **니**뇨 비**비**아] — 어릴 때 부산에 살았어요.
- **Todos los veranos íbamos a la playa.** [**이**바모스] — 여름마다 해변에 가곤 했어요.
- **La casa era pequeña.** [**에**라] — 그 집은 작았어요.

단순과거로 '어제 무엇을 했는지' 말했어요. 오늘 배울 **불완료과거**는 과거의 **습관**('~하곤 했다')과 **배경·상태**('~였다, ~하고 있었다')를 말해요. 다행히 모양은 거의 규칙적이에요.

## 왜 과거형이 또 필요할까요
- 단순과거: 끝난 **사건** 하나 — Ayer **fui** a la playa. (어제 해변에 갔어요.)
- 불완료과거: 되풀이되던 **습관**이나 그때의 **모습** — **Iba** a la playa todos los veranos. (여름마다 해변에 가곤 했어요.)
- 한국어 '가곤 했어요, 살았어요(그 시절에)'처럼, 시작과 끝을 보지 않고 과거의 한 시절을 펼쳐 보이는 모양이에요.

## 규칙 1: -ar는 -aba, -er·-ir는 -ía
| 주어 | hablar | comer | vivir |
| yo | habl**aba** | com**ía** | viv**ía** |
| tú | habl**abas** | com**ías** | viv**ías** |
| él, ella, usted | habl**aba** | com**ía** | viv**ía** |
| nosotros | habl**ábamos** | com**íamos** | viv**íamos** |
| vosotros | habl**abais** | com**íais** | viv**íais** |
| ellos, ustedes | habl**aban** | com**ían** | viv**ían** |
- yo와 él의 모양이 같아요. 필요하면 주어를 넣어요.
- -ía의 í에는 늘 부호가 있어요(i와 a를 두 음절로 나누려고 — 강세 ② 과의 día와 같은 이유).
- 어간이 바뀌는 동사도 규칙대로예요: querer → quería, poder → podía, tener → tenía

## 규칙 2: 불규칙은 셋뿐
- **ser**: era, eras, era, éramos, erais, eran
- **ir**: iba, ibas, iba, íbamos, ibais, iban
- **ver**: veía, veías, veía, veíamos, veíais, veían

## 규칙 3: 언제 쓰나 — 습관과 배경
- 과거의 습관: **De niño** jugaba al fútbol todos los días. (어릴 때 매일 축구를 하곤 했어요.)
- 과거의 상태·묘사: La casa **era** pequeña. **Estaba** cansado. **Hacía** frío.
- 과거의 나이: Cuando **tenía** diez años, vivía en Seúl. (열 살 때 서울에 살았어요.) cuando = ~할 때
- 함께 쓰는 말: **antes** 예전에, **de niño / de niña** 어릴 때, **todos los días** 매일, **siempre** 항상, **a menudo** 자주

## 자주 하는 실수
- ✗ comaba → ✓ com**ía** (-er는 -ía) / ✗ hablía → ✓ habl**aba**
- ✗ De niño fui a la playa todos los veranos → ✓ … **iba** … (되풀이된 습관)

## 확인 문제
?? '어릴 때 서울에 살았어요'를 스페인어로? :: De niño (niña) vivía en Seúl.
?? ir의 nosotros 불완료과거는? :: íbamos
?? '예전에는 커피를 마시지 않았어요'는? :: Antes no bebía café.

## 요약
| | -ar | -er·-ir | 불규칙 |
| yo / él | hablaba | comía, vivía | era, iba, veía |
| tú | hablabas | comías | eras, ibas, veías |
| nosotros | hablábamos | comíamos | éramos, íbamos, veíamos |
| ellos | hablaban | comían | eran, iban, veían |
| 쓰임 | 과거의 습관 ('~하곤 했다') | 과거의 배경·상태·나이 | |
| 함께 쓰는 말 | antes, de niño, todos los días, siempre | | |`,
items: `vivía|(나는·그는) 살았어요 (그 시절에) [비비아]|De niño vivía en Busan.|어릴 때 부산에 살았어요.
hablaba|(나는·그는) 말하곤 했어요 [아블라바]|Antes hablaba poco.|예전에는 말수가 적었어요.
comía|(나는·그는) 먹곤 했어요 [꼬미아]|Comía mucho chocolate.|초콜릿을 많이 먹곤 했어요.
era|(나는·그는) ~였어요 (ser) [에라]|La casa era pequeña.|그 집은 작았어요.
iba|(나는·그는) 가곤 했어요 (ir) [이바]|Iba a la playa todos los veranos.|여름마다 해변에 가곤 했어요.
veía|(나는·그는) 보곤 했어요 (ver) [베이아]|Veía la tele con mi abuelo.|할아버지와 텔레비전을 보곤 했어요.
tenía|(나는·그는) 가지고 있었어요; (나이가) ~였어요 [떼니아]|Cuando tenía diez años…|열 살 때…
de niño|어릴 때 (여자는 de niña) [데 니뇨]|De niña jugaba en la calle.|어릴 때 길에서 놀곤 했어요.
todos los días|매일 [또도스 로스 디아스]|Caminaba todos los días.|매일 걷곤 했어요.
a menudo|자주 [아 메누도]|Íbamos al cine a menudo.|우리는 자주 영화관에 가곤 했어요.
cuando|~할 때 [꾸안도]|Cuando era niño, vivía en Seúl.|어릴 때 서울에 살았어요.`,
ex: `De niño vivía en Busan.|어릴 때 부산에 살았어요.|과거의 한 시절
Todos los veranos íbamos a la playa.|여름마다 해변에 가곤 했어요.|ir → íbamos (습관)
De niña jugaba en la calle con mis amigas.|어릴 때 친구들과 길에서 놀곤 했어요.|-ar → -aba
Antes no bebía café.|예전에는 커피를 마시지 않았어요.|-er → -ía
La casa era pequeña, pero era muy bonita.|그 집은 작았지만 아주 예뻤어요.|ser → era (묘사)
Mi abuelo tenía un perro negro.|할아버지는 검은 개를 키우셨어요.|tener → tenía
Cuando tenía diez años, vivía en Seúl.|열 살 때 서울에 살았어요.|과거의 나이
Veía la tele con mi abuelo todos los días.|매일 할아버지와 텔레비전을 보곤 했어요.|ver → veía
Hacía mucho frío.|정말 추웠어요.|날씨 묘사
Mis padres trabajaban mucho.|부모님은 일을 많이 하셨어요.|
Íbamos al cine a menudo.|우리는 자주 영화관에 가곤 했어요.|a menudo = 자주
Antes estudiaba por la noche.|예전에는 밤에 공부했어요.|`,
quiz: `'어릴 때 부산에 살았어요'는?|De niño vivía en Busan.|De niño viví en Busan todos.|De niño vivaba en Busan.|De niño vivo en Busan. >> 과거의 한 시절 → 불완료과거, -ir → -ía.
comer의 yo 불완료과거는?|comía|comaba|comí|comia >> -er는 -ía (부호 있음).
ir의 nosotros 불완료과거는?|íbamos|ibamos|íamos|fuimos >> 불규칙 iba의 nosotros = íbamos.
'그 집은 작았어요'(묘사)는?|La casa era pequeña.|La casa fue pequeña.|La casa es pequeña.|La casa estaba pequeña era. >> 과거의 묘사 → 불완료과거.
'여름마다 해변에 가곤 했어요'에 알맞은 동사는?|iba|fui|voy|he ido >> 되풀이된 습관 → 불완료과거.` },
]);

LL.add('es', [
{ id: 'g32b', lv: 2, t: 'grammar', u: '⑥ 과거', o: 205, title: '두 과거 고르기: 무대(불완료과거)와 사건(단순과거)', sub: 'Estaba en casa cuando llamó Ana.', body: `
## 이 과에서 할 수 있게 되는 말
- **Estaba en casa cuando llamó Ana.** [에스**따**바 — 야**모**] — 집에 있는데 아나가 전화했어요.
- **Hacía sol y fuimos a la playa.** [아**시**아 **솔**] — 날씨가 맑아서 해변에 갔어요.
- **Antes iba a pie, pero ayer fui en metro.** — 예전에는 걸어 다녔는데 어제는 지하철로 갔어요.

과거형 두 가지, 단순과거와 불완료과거를 배웠어요. 한국어로는 둘 다 '~했어요'라서 고르기가 어려워요. 오늘은 연극 무대에 빗대어 고르는 법을 정리해요.

## 왜 두 개를 섞어 쓸까요: 연극으로 생각해요
과거 이야기를 연극이라고 생각해 보세요.
- **불완료과거 = 무대와 배경**: 날씨, 장소, 사람의 모습, 이미 진행되고 있던 일. 막이 오를 때 이미 그렇게 있던 것들이에요. **Hacía sol. Estaba en casa.**
- **단순과거 = 무대 위의 사건**: 일어나서 끝난 일, 이야기를 앞으로 밀고 가는 일. **Llamó Ana. Fuimos a la playa.**
한 이야기 안에서 둘이 함께 나오는 것이 자연스러워요.

## 규칙 1: 진행 중이던 일(불완료) + 끼어든 사건(단순)
- **Estaba** en casa cuando **llamó** Ana. — 집에 있는데 아나가 전화했어요.
- **Comíamos** cuando **llegó** mi padre. — 우리가 먹고 있는데 아버지가 도착하셨어요.
- **Dormía** cuando **sonó** el teléfono. — 자고 있는데 전화가 울렸어요.
- 길게 깔린 배경은 불완료, 그 위에 '툭' 일어난 일은 단순과거예요.

## 규칙 2: 묘사(불완료) + 그래서 한 일(단순)
- **Hacía** sol y **fuimos** a la playa. — 날씨가 맑아서 해변에 갔어요.
- **Estaba** cansado, por eso **me acosté** temprano. — 피곤해서 일찍 잤어요.
- **Era** un restaurante pequeño. **Pedimos** paella. — 작은 식당이었어요. 우리는 빠에야를 시켰어요.

## 규칙 3: 습관(불완료) ↔ 한 번(단순)
- **Antes iba** a pie, pero **ayer fui** en metro. — 예전에는 걸어 다녔는데 어제는 지하철로 갔어요.
- 되풀이·습관(todos los días, siempre, antes) → 불완료 / 한 번·정해진 때(ayer, el lunes pasado) → 단순
- 고르기 어려우면 물어보세요: "이건 **무대**인가, **사건**인가?"

## 자주 하는 실수
- 배경까지 단순과거: ✗ Estuve en casa cuando llamó Ana(배경 뜻으로) → ✓ **Estaba** en casa cuando llamó Ana.
- 날씨 묘사에 단순과거만: Hizo sol도 '그날 하루 맑았다'로 맞지만, 이야기의 배경을 깔 때는 **Hacía** sol이 자연스러워요.

## 확인 문제
?? '샤워하고 있는데 전화가 울렸어요'에서 '샤워하고 있었다'는 어느 과거일까요? :: 불완료과거 — Me duchaba cuando sonó el teléfono.
?? '어제 영화관에 갔어요'는? :: Ayer fui al cine. (한 번의 사건)
?? '날씨가 추워서 집에 있었어요'를 스페인어로? :: Hacía frío y me quedé en casa.

## 요약
| 불완료과거 (무대) | 단순과거 (사건) |
| 진행 중이던 일: Estaba en casa… | 끼어든 일: …cuando llamó Ana. |
| 묘사·날씨: Hacía sol. Era pequeño. | 그래서 한 일: Fuimos a la playa. |
| 습관: Antes iba a pie. | 한 번: Ayer fui en metro. |
| 함께 쓰는 말: antes, siempre, todos los días | ayer, el lunes pasado, una vez |`,
items: `llamó|(그·그녀가) 전화했어요 [야모]|Estaba en casa cuando llamó Ana.|집에 있는데 아나가 전화했어요.
llegó|(그가) 도착했어요 [예고]|Comíamos cuando llegó mi padre.|우리가 먹고 있는데 아버지가 도착하셨어요.
sonar|(소리가) 울리다 (ue) [소나르]|Sonó el teléfono.|전화가 울렸어요.
hacía sol|날씨가 맑았어요 (배경) [아시아 솔]|Hacía sol y fuimos a la playa.|날씨가 맑아서 해변에 갔어요.
estaba|(나는·그는) ~에 있었어요, ~한 상태였어요 [에스따바]|Estaba cansado.|피곤했어요.
me quedé|(나는) 머물렀어요 [메 께데]|Me quedé en casa.|집에 있었어요.
pedimos|(우리는) 주문했어요; 주문해요 [뻬디모스]|Pedimos paella.|우리는 빠에야를 시켰어요.`,
ex: `Estaba en casa cuando llamó Ana.|집에 있는데 아나가 전화했어요.|배경(불완료) + 사건(단순)
Comíamos cuando llegó mi padre.|우리가 먹고 있는데 아버지가 도착하셨어요.|
Dormía cuando sonó el teléfono.|자고 있는데 전화가 울렸어요.|
Hacía sol y fuimos a la playa.|날씨가 맑아서 해변에 갔어요.|묘사 + 그래서 한 일
Estaba cansado, por eso me acosté temprano.|피곤해서 일찍 잤어요.|acostarse → me acosté
Era un restaurante pequeño. Pedimos paella.|작은 식당이었어요. 우리는 빠에야를 시켰어요.|
Antes iba a pie, pero ayer fui en metro.|예전에는 걸어 다녔는데 어제는 지하철로 갔어요.|습관 ↔ 한 번
De niño siempre comía en casa de mi abuela.|어릴 때는 늘 할머니 댁에서 밥을 먹었어요.|습관 → 불완료
El sábado pasado comí en casa de mi abuela.|지난 토요일에 할머니 댁에서 밥을 먹었어요.|한 번 → 단순
Hacía frío y me quedé en casa.|추워서 집에 있었어요.|
Miguel tenía veinte años cuando llegó a Madrid.|미겔은 마드리드에 왔을 때 스무 살이었어요.|나이(배경) + 도착(사건)`,
quiz: `'집에 있는데 아나가 전화했어요'로 알맞은 것은?|Estaba en casa cuando llamó Ana.|Estuve en casa cuando llamaba Ana.|Estoy en casa cuando llamó Ana.|Estaba en casa cuando llama Ana. >> 배경은 불완료, 끼어든 사건은 단순과거.
이야기의 배경(날씨·장소·모습)에 주로 쓰는 것은?|불완료과거|단순과거|현재완료|현재형 >> 무대 = 불완료과거.
'어제 지하철로 갔어요'(한 번)에 알맞은 동사는?|fui|iba|voy|iré >> 정해진 때의 한 번 → 단순과거.
빈칸에 알맞은 말은? ___ sol y fuimos a la playa.|Hacía|Hizo que|Hace|Hacemos >> 배경 묘사 → 불완료과거.
'어릴 때는 늘 할머니 댁에서 먹었어요'의 '먹었어요'는?|comía|comí|como|he comido >> 습관(늘) → 불완료과거.` },
]);
