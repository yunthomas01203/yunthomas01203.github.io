/* 스페인어 320 — 초급 재설계 ⑮: 현재완료 ① 오늘의 일 · ② 경험과 ya/todavía · 단순과거 ① 규칙형 */
LL.replace('es', [
{ id: 'g33', lv: 2, t: 'grammar', u: '⑥ 과거', o: 200, title: '과거 ① 현재완료: He comido. — 오늘·이번 주에 한 일', sub: 'he, has, ha, hemos, habéis, han + -ado / -ido', body: `
## 이 과에서 할 수 있게 되는 말
- **Hoy he trabajado mucho.** [오이 **에** 뜨라바**하**도] — 오늘 일을 많이 했어요.
- **¿Has comido? — Sí, ya he comido.** [**아**스 꼬**미**도] — 밥 먹었어? — 응, 벌써 먹었어.
- **Esta semana he visto dos películas.** [**비**스또] — 이번 주에 영화를 두 편 봤어요.

드디어 과거를 말해요. 스페인어에는 과거를 말하는 동사 모양이 여럿 있는데, 오늘은 가장 만들기 쉬운 **현재완료**부터 시작해요. 스페인에서는 '오늘 한 일'을 말할 때 이 모양을 써요.

## 왜 '현재'완료일까요
'오늘', '이번 주', '올해'는 아직 끝나지 않은 시간이죠. 스페인 표준어에서는 **아직 끝나지 않은 시간 안에서 한 일**을 현재완료로 말해요. 지금과 이어져 있는 과거라는 느낌이에요.
- **Hoy** he comido paella. — 오늘 빠에야를 먹었어요. (오늘은 아직 안 끝났어요)
- 어제처럼 이미 끝난 시간의 일은 다음다음 과의 단순과거로 말해요.

## 규칙 1: haber의 현재형 + 과거분사
| 주어 | haber | + 과거분사 |
| yo | **he** [에] | he comido |
| tú | **has** [아스] | has comido |
| él, ella, usted | **ha** [아] | ha comido |
| nosotros | **hemos** [**에**모스] | hemos comido |
| vosotros | **habéis** [아**베**이스] | habéis comido |
| ellos, ustedes | **han** [안] | han comido |
- haber는 '가지다'가 아니라 완료를 만드는 도우미 동사예요. h는 소리가 없어요.

## 규칙 2: 과거분사 만들기
- -ar → **-ado**: hablar → habl**ado**, trabajar → trabaj**ado**, estar → est**ado**
- -er·-ir → **-ido**: comer → com**ido**, vivir → viv**ido**, ir → **ido**, ser → s**ido**
- 자주 쓰는 불규칙 넷: hacer → **hecho** [**에**초], ver → **visto**, decir → **dicho** [**디**초], escribir → **escrito**
- 이렇게 -ado·-ido로 끝나는 모양을 **과거분사**라고 해요. haber 뒤에서는 언제나 -o로 끝나고 바뀌지 않아요.

## 규칙 3: he와 분사는 붙어 다녀요
- no는 he **앞**: **No** he comido. (✗ He no comido)
- 재귀 대명사도 he 앞: **Me** he levantado tarde. (늦게 일어났어요.)
- 질문도 순서 그대로: ¿Has comido?

## 중남미에서는
멕시코·아르헨티나 등 중남미 대부분에서는 '오늘 한 일'도 다음다음 과에서 배울 단순과거로 말하는 일이 많아요(Hoy comí paella). 현재완료도 알아듣지만 덜 써요.

## 자주 하는 실수
- ✗ He comer, ✗ He como → ✓ He **comido**
- ✗ He no visto → ✓ **No** he visto / ✗ He hacido → ✓ He **hecho**

## 확인 문제
?? '오늘 공부를 많이 했어요'를 스페인어로? :: Hoy he estudiado mucho.
?? hacer의 과거분사는? :: hecho
?? '나 아직 저녁 안 먹었어'에서 no의 자리는? :: he 앞 — No he cenado.

## 요약
| 주어 | 형태 | 예 |
| yo / tú | he / has + 분사 | He comido. ¿Has trabajado? |
| él, ella, usted | ha + 분사 | Ha llegado. |
| nosotros / vosotros | hemos / habéis + 분사 | Hemos visto la película. |
| ellos, ustedes | han + 분사 | Han salido. |
| 분사 | -ar → -ado, -er·-ir → -ido | hablado, comido, vivido |
| 불규칙 | hecho, visto, dicho, escrito | |
| 쓰는 때 (스페인) | 오늘, 이번 주, 올해 | Hoy he trabajado mucho. |`,
items: `he|(나는) ~했어요 (현재완료) [에]|He comido.|먹었어요.
has|(너는) ~했어 [아스]|¿Has comido?|밥 먹었어?
ha|(그·그녀는) ~했어요 [아]|Ana ha llegado.|아나가 도착했어요.
hemos|(우리는) ~했어요 [에모스]|Hemos visto la película.|우리는 그 영화를 봤어요.
han|(그들은) ~했어요 [안]|Mis padres han salido.|부모님은 나가셨어요.
hecho|했다 (hacer의 과거분사) [에초]|¿Qué has hecho hoy?|오늘 뭐 했어?
visto|봤다 (ver의 과거분사) [비스또]|He visto a Miguel.|미겔을 봤어요.
dicho|말했다 (decir의 과거분사) [디초]|¿Qué ha dicho?|그가 뭐라고 했어요?
escrito|썼다 (escribir의 과거분사) [에스끄리또]|He escrito un correo.|이메일을 썼어요.
esta semana|이번 주 [에스따 세마나]|Esta semana he trabajado mucho.|이번 주에 일을 많이 했어요.
este año|올해 [에스떼 아뇨]|Este año he viajado a México.|올해 멕시코에 여행 갔어요.`,
ex: `Hoy he trabajado mucho.|오늘 일을 많이 했어요.|아직 끝나지 않은 '오늘' → 현재완료
¿Has comido? — Sí, ya he comido.|밥 먹었어? — 응, 벌써 먹었어.|
Esta semana he visto dos películas.|이번 주에 영화를 두 편 봤어요.|ver → visto
¿Qué has hecho hoy?|오늘 뭐 했어?|hacer → hecho
Ana ha llegado.|아나가 도착했어요.|
Hemos comido en un restaurante muy bueno.|우리는 아주 좋은 식당에서 먹었어요.|
Mis padres han salido.|부모님은 나가셨어요.|
No he dormido bien.|잠을 잘 못 잤어요.|no는 he 앞
Me he levantado tarde.|늦게 일어났어요.|재귀 대명사도 he 앞
He escrito un correo a mi profesora.|선생님께 이메일을 썼어요.|escribir → escrito
¿Qué ha dicho?|그가 뭐라고 했어요?|decir → dicho
Este año he viajado a México.|올해 멕시코에 여행 갔어요.|올해도 아직 안 끝난 시간`,
quiz: `'오늘 일을 많이 했어요'(스페인)는?|Hoy he trabajado mucho.|Hoy he trabajo mucho.|Hoy he trabajar mucho.|Hoy ha trabajado yo mucho. >> haber(he) + 과거분사.
hacer의 과거분사는?|hecho|hacido|haciendo|hacho >> 외워야 하는 불규칙이에요.
'밥 먹었어?'(tú)는?|¿Has comido?|¿He comido?|¿Has comer?|¿Ha comido tú? >> tú → has.
'잘 못 잤어요'의 바른 순서는?|No he dormido bien.|He no dormido bien.|He dormido no bien.|No dormido he bien. >> no는 he 앞.
빈칸에 알맞은 말은? Nosotros ___ visto la película.|hemos|han|habemos|he >> nosotros → hemos.` },
]);

LL.add('es', [
{ id: 'g33b', lv: 2, t: 'grammar', u: '⑥ 과거', o: 201, title: '현재완료 ② 경험과 ya·todavía no: ¿Has estado en México?', sub: '해 본 적 있어요? · 벌써 했어요 · 아직 안 했어요', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Has estado en México? — Sí, he estado dos veces.** [에스**따**도] — 멕시코에 가 봤어? — 응, 두 번 가 봤어.
- **Nunca he comido paella.** [**눈**까] — 빠에야를 한 번도 먹어 본 적이 없어요.
- **¿Ya has terminado? — Todavía no.** [**야** — 또다**비**아 **노**] — 벌써 끝냈어? — 아직.

앞 과에서 현재완료로 '오늘 한 일'을 말했어요. 현재완료의 또 다른 큰 쓰임은 **경험**('~해 본 적 있다')과, '벌써·아직'처럼 지금을 기준으로 일이 끝났는지 묻는 말이에요.

## 왜 현재완료일까요
'태어나서 지금까지'는 아직 끝나지 않은 시간이에요. 그 안에서 해 본 일, 그리고 '지금 이 순간까지 끝났는지'는 모두 지금과 이어진 과거라서 현재완료로 말해요. 한국어 '-어 본 적 있다', '벌써 -었다'와 비슷해요.

## 규칙 1: 경험 — ¿Has … alguna vez?
- ¿**Has estado** en México? — 멕시코에 가 봤어? ('가 보다'는 보통 estar의 과거분사 estado를 써요)
- ¿Has comido paella **alguna vez** [알**구**나 **베**스]? — 빠에야 먹어 본 적 있어?
- Sí, **he estado** dos veces. / **Nunca he** comido paella. / **No he** estado **nunca** en México.
- 횟수: una vez(한 번), dos veces(두 번), muchas veces(여러 번)

## 규칙 2: ya(벌써, 이미)와 todavía no(아직 안)
- **Ya** he comido. — 벌써 먹었어요.
- **Todavía no** he comido. — 아직 안 먹었어요.
- ¿**Ya** has terminado [떼르미**나**도]? — **Todavía no.** / **Sí, ya.**
- ya와 todavía no는 보통 he 앞에 놓아요.

## 규칙 3: 중남미에서는
중남미 대부분에서는 경험이나 ya도 다음 과에서 배울 단순과거로 말하는 일이 많아요: ¿**Ya comiste**? (밥 먹었어? — 멕시코 등) 두 방식 모두 알아들을 수 있으면 돼요. 이 과정은 스페인 표준을 따라 현재완료로 연습해요.

## 자주 하는 실수
- 경험에 현재형: ✗ ¿Estás en México alguna vez? → ✓ ¿**Has estado** en México alguna vez?
- ✗ Todavía he no comido → ✓ **Todavía no** he comido

## 확인 문제
?? '스페인에 가 본 적 있어?'를 스페인어로? :: ¿Has estado en España (alguna vez)?
?? '나는 한 번도 하몽을 먹어 본 적 없어'는? :: Nunca he comido jamón.
?? '아직 숙제 안 했어'는? :: Todavía no he hecho los deberes.

## 요약
| 하고 싶은 말 | 스페인어 |
| ~해 본 적 있어? | ¿Has + 분사 (alguna vez)? |
| ~에 가 본 적 있어? | ¿Has estado en…? |
| 두 번 해 봤어 | He + 분사 dos veces. |
| 한 번도 안 해 봤어 | Nunca he + 분사. / No he + 분사 nunca. |
| 벌써 했어 | Ya he + 분사. |
| 아직 안 했어 | Todavía no he + 분사. |
| 중남미 | ¿Ya comiste? (단순과거) |`,
items: `estado|있었다, 가 봤다 (estar의 과거분사) [에스따도]|¿Has estado en México?|멕시코에 가 봤어?
alguna vez|한 번이라도, 언젠가 [알구나 베스]|¿Has comido paella alguna vez?|빠에야 먹어 본 적 있어?
nunca he|한 번도 ~해 본 적 없어요 [눈까 에]|Nunca he estado en España.|스페인에 가 본 적이 없어요.
ya|벌써, 이미 [야]|Ya he comido.|벌써 먹었어요.
todavía no|아직 ~ 안 [또다비아 노]|Todavía no he terminado.|아직 안 끝냈어요.
terminar|끝내다 [떼르미나르]|¿Ya has terminado?|벌써 끝냈어?
una vez|한 번 [우나 베스]|He estado una vez.|한 번 가 봤어요.
muchas veces|여러 번 [무차스 베세스]|He visto esa película muchas veces.|그 영화를 여러 번 봤어요.`,
ex: `¿Has estado en México? — Sí, he estado dos veces.|멕시코에 가 봤어? — 응, 두 번 가 봤어.|경험은 현재완료
¿Has comido paella alguna vez?|빠에야 먹어 본 적 있어?|alguna vez = 한 번이라도
Nunca he comido paella.|빠에야를 한 번도 먹어 본 적이 없어요.|nunca가 앞이면 no 없이
No he estado nunca en España.|스페인에 한 번도 가 본 적이 없어요.|nunca가 뒤면 no + he
He visto esa película muchas veces.|그 영화를 여러 번 봤어요.|
Mis padres nunca han viajado en avión.|부모님은 비행기를 타 보신 적이 없어요.|
¿Ya has terminado? — Todavía no.|벌써 끝냈어? — 아직.|
Ya he comido, gracias.|벌써 먹었어요, 고마워요.|ya = 벌써
Todavía no he hecho los deberes.|아직 숙제를 안 했어요.|
¿Ya has hablado con Ana? — Sí, ya.|아나랑 벌써 이야기했어? — 응, 했어.|
¿Ya comiste?|밥 먹었어?|중남미식: 단순과거`,
quiz: `'멕시코에 가 본 적 있어?'는?|¿Has estado en México?|¿Estás en México alguna vez?|¿Has estar en México?|¿Has sido en México? >> 경험은 현재완료, '가 보다'는 보통 estado.
'아직 안 먹었어요'는?|Todavía no he comido.|Todavía he no comido.|Ya no he comido todavía.|No todavía he comido. >> todavía no + he + 분사.
'벌써 끝냈어요'는?|Ya he terminado.|Todavía he terminado.|He ya terminado.|Ya he terminar. >> ya + he + 분사.
'한 번도 먹어 본 적 없어요'는?|Nunca he comido.|Nunca no he comido.|He nunca comido.|No he nunca comido. >> nunca가 앞에 오면 no를 쓰지 않아요.
중남미에서 '밥 먹었어?'를 흔히 어떻게 말할까요?|¿Ya comiste?|¿Ya comes?|¿Ya vas a comer?|¿Ya comiendo? >> 중남미는 단순과거를 많이 써요.` },
]);

LL.replace('es', [
{ id: 'g5', lv: 2, t: 'grammar', u: '⑥ 과거', o: 202, title: '과거 ② 단순과거 규칙형: hablé, comí, viví', sub: '어제·지난주·~년에 끝난 일 — Ayer comí paella.', body: `
## 이 과에서 할 수 있게 되는 말
- **Ayer trabajé mucho.** [아**예**르 뜨라바**헤**] — 어제 일을 많이 했어요.
- **¿Qué comiste anoche?** [꼬**미**스떼 아**노**체] — 어젯밤에 뭐 먹었어?
- **Vivimos en Busan en 2020.** — 우리는 2020년에 부산에 살았어요.

앞의 두 과에서 현재완료로 '오늘 한 일'과 경험을 말했어요. 오늘은 **어제·지난주·작년처럼 이미 끝난 시간**에 한 일을 말하는 **단순과거**예요. 이야기할 때 가장 많이 쓰는 과거형이에요.

## 왜 과거형이 또 있을까요
- 현재완료: 아직 끝나지 않은 시간(오늘, 이번 주) 안의 일 — Hoy **he comido** paella.
- 단순과거: 이미 끝난 시간(어제, 작년)의 일 — Ayer **comí** paella.
- 한국어는 둘 다 '먹었어요'지만, 스페인어는 그 일이 일어난 시간이 끝났는지를 따져요. 중남미에서는 앞 과에서 본 것처럼 오늘 일에도 단순과거를 많이 써요.

## 규칙 1: -ar 동사 — 끝에 부호가 있는 é, ó
| 주어 | 어미 | hablar |
| yo | **-é** | habl**é** |
| tú | -aste | habl**aste** |
| él, ella, usted | **-ó** | habl**ó** |
| nosotros | -amos | habl**amos** |
| vosotros | -asteis | habl**asteis** |
| ellos, ustedes | -aron | habl**aron** |
- 부호가 뜻을 갈라요: **ha**blo (나는 말해요, 현재) / ha**bló** (그가 말했어요, 과거). 강세 ② 과에서 배운 '규칙을 벗어나면 부호'예요.
- nosotros는 현재형과 모양이 같아요(hablamos). ayer 같은 시간 말로 구별해요.

## 규칙 2: -er와 -ir 동사는 같아요
| 주어 | 어미 | comer | vivir |
| yo | **-í** | com**í** | viv**í** |
| tú | -iste | com**iste** | viv**iste** |
| él, ella, usted | **-ió** | com**ió** | viv**ió** |
| nosotros | -imos | com**imos** | viv**imos** |
| vosotros | -isteis | com**isteis** | viv**isteis** |
| ellos, ustedes | -ieron | com**ieron** | viv**ieron** |
- -er와 -ir의 단순과거는 완전히 같은 어미예요.

## 규칙 3: 함께 쓰는 시간 말
- **ayer** 어제, **anoche** [아**노**체] 어젯밤, **anteayer** 그저께
- **el lunes pasado** 지난 월요일, **la semana pasada** [빠**사**다] 지난주, **el año pasado** 작년
- **en 2020** 2020년에, **hace dos años** [**아**세] 2년 전에 (hace + 기간 = ~ 전에)
- 철자 하나: llegar의 yo는 소리를 지키려고 **llegué**(u를 넣어요). 다른 철자 바뀜은 정리 단원에서 봐요.

## 자주 하는 실수
- 부호 빼기: ✗ hable, ✗ hablo(과거 뜻으로) → ✓ habl**é**, habl**ó**
- ✗ Ayer he comido paella(스페인에서는 어색) → ✓ Ayer **comí** paella

## 확인 문제
?? '어제 영화를 봤어요'에서 ver 대신 mirar로 말하면? :: Ayer miré una película.
?? comer의 él 단순과거는? :: comió
?? '작년에 마드리드에 살았어요'는? :: El año pasado viví en Madrid.

## 요약
| 주어 | -ar (hablar) | -er·-ir (comer, vivir) |
| yo | hablé | comí, viví |
| tú | hablaste | comiste, viviste |
| él, ella, usted | habló | comió, vivió |
| nosotros | hablamos | comimos, vivimos |
| vosotros | hablasteis | comisteis, vivisteis |
| ellos, ustedes | hablaron | comieron, vivieron |
| 함께 쓰는 말 | ayer, anoche, la semana pasada, el año pasado, hace dos años | |`,
items: `trabajé|(나는) 일했어요 [뜨라바헤]|Ayer trabajé mucho.|어제 일을 많이 했어요.
habló|(그·그녀는) 말했어요 [아블로]|Ana habló con el profesor.|아나는 선생님과 이야기했어요.
comí|(나는) 먹었어요 [꼬미]|Ayer comí paella.|어제 빠에야를 먹었어요.
comiste|(너는) 먹었어 [꼬미스떼]|¿Qué comiste anoche?|어젯밤에 뭐 먹었어?
vivieron|(그들은) 살았어요 [비비에론]|Mis abuelos vivieron en Busan.|조부모님은 부산에 사셨어요.
llegué|(나는) 도착했어요 [예게]|Llegué tarde.|늦게 도착했어요.
anoche|어젯밤 [아노체]|Anoche cené en casa.|어젯밤에 집에서 저녁을 먹었어요.
pasado|지난 [빠사도]|el año pasado|작년
la semana pasada|지난주 [라 세마나 빠사다]|La semana pasada viajé a Madrid.|지난주에 마드리드에 여행 갔어요.
hace|(기간) ~ 전에 [아세]|Llegué hace dos años.|2년 전에 왔어요.
anteayer|그저께 [안떼아예르]|Anteayer compré un coche.|그저께 차를 샀어요.`,
ex: `Ayer trabajé mucho.|어제 일을 많이 했어요.|-ar의 yo → -é
¿Qué comiste anoche? — Comí pescado.|어젯밤에 뭐 먹었어? — 생선 먹었어.|-er의 tú → -iste, yo → -í
Ana habló con el profesor.|아나는 선생님과 이야기했어요.|-ar의 él → -ó
Hablo con Ana todos los días.|매일 아나와 이야기해요.|현재 hablo와 과거 habló를 비교
Mis abuelos vivieron en Busan.|조부모님은 부산에 사셨어요.|-ir의 ellos → -ieron
La semana pasada viajé a Madrid.|지난주에 마드리드에 여행 갔어요.|
El año pasado estudiamos en México.|작년에 우리는 멕시코에서 공부했어요.|nosotros는 현재형과 모양이 같아요
Llegué a España hace dos años.|2년 전에 스페인에 왔어요.|llegar → llegué, hace + 기간 = ~ 전에
Anoche bebimos mucho vino.|어젯밤에 우리는 와인을 많이 마셨어요.|
¿Escribiste a tu madre?|엄마한테 연락했어? (글로)|-ir의 tú → -iste
Hoy he comido paella y ayer comí pescado.|오늘은 빠에야를 먹었고 어제는 생선을 먹었어요.|오늘은 현재완료, 어제는 단순과거 (스페인)
Abrieron una tienda nueva.|새 가게를 열었어요.|`,
quiz: `'어제 일을 많이 했어요'는?|Ayer trabajé mucho.|Ayer trabajo mucho.|Ayer he trabajado mucho.|Ayer trabajó mucho yo. >> 끝난 시간(어제) → 단순과거, yo → -é.
comer의 él 단순과거는?|comió|comí|comó|comío >> -er·-ir의 él → -ió.
hablo와 habló의 차이는?|hablo는 '나는 말해요', habló는 '그가 말했어요'|둘 다 과거|둘 다 현재|뜻이 같다 >> 부호 하나로 시제와 주어가 바뀌어요.
'2년 전에'는?|hace dos años|desde dos años|dos años hace antes|hace de dos años >> hace + 기간 = ~ 전에.
빈칸에 알맞은 말은? Mis padres ___ en Busan. (살았다)|vivieron|vivían|vivió|vivimos >> ellos → -ieron.
llegar의 yo 단순과거는?|llegué|llegé|llegó|llegue >> 소리를 지키려고 u를 넣고, 부호를 찍어요.` },
]);
