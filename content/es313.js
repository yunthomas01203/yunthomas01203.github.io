/* 스페인어 313 — 초급 재설계 ⑧: querer/poder + 원형 · saber + 원형 · 의무 · ir a + 원형 */
LL.replace('es', [
{ id: 'g26', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 160, title: '"~하고 싶어요, ~할 수 있어요": quiero + 원형, puedo + 원형', sub: '첫 동사만 바꾸고 둘째 동사는 원형 그대로', body: `
## 이 과에서 할 수 있게 되는 말
- **Quiero viajar a México.** [끼**에**로 비아**하**르] — 멕시코에 여행 가고 싶어요.
- **¿Puedo pagar con tarjeta?** [**뿌**에도 빠**가**르 꼰 따르**헤**따] — 카드로 계산해도 돼요?
- **Hoy no puedo salir.** — 오늘은 못 나가요.

지금까지는 한 문장에 동사가 하나였어요. 오늘은 동사 두 개를 이어서 '~하고 싶다', '~할 수 있다'를 말해요. 이미 아는 querer(원하다)와 poder(할 수 있다)를 써요.

## 왜 둘째 동사는 원형일까요
- 한국어: 여행 가**고 싶어요**. — '여행 가다'에 '-고 싶다'를 붙여요.
- 스페인어: Quiero **viajar**. — 앞 동사(quiero)가 주어에 맞춰 바뀌고, 뒤 동사는 사전 모양(원형)으로 둬요.
- 주어 정보는 첫 동사에만 있으면 충분하기 때문이에요. 영어 I want to travel과 비슷하지만 to 같은 말이 없어요.

## 규칙 1: querer + 원형 = ~하고 싶어요
- **Quiero** comer paella. — 빠에야 먹고 싶어요.
- ¿**Quieres** venir? — 올래?
- **Queremos** viajar a México. — 우리는 멕시코에 여행 가고 싶어요.
- querer 뒤에 명사가 오면 '~을 원해요'(Quiero un café), 원형이 오면 '~하고 싶어요'예요.

## 규칙 2: poder + 원형 = ~할 수 있어요, ~해도 돼요
- 가능: Hoy no **puedo** salir. — 오늘은 못 나가요.
- 허락 구하기: ¿**Puedo** entrar [엔뜨**라**르]? — 들어가도 돼요? / ¿**Puedo** pagar con tarjeta?
- 부탁: ¿**Puedes** cerrar la puerta? — 문 좀 닫아 줄래? / ¿**Puede** repetir? — 다시 말씀해 주시겠어요? (usted)

## 규칙 3: no는 첫 동사 앞
- **No** quiero ir. — 가고 싶지 않아요.
- **No** puedo dormir. — 잠을 못 자겠어요.
- ✗ Quiero no ir. (이렇게 하면 '안 가기를 원한다'처럼 다른 뜻이 돼요.)

## 자주 하는 실수
- 둘째 동사도 바꾸기: ✗ Quiero como → ✓ Quiero **comer**
- 영어식 to 넣기: ✗ Quiero a viajar → ✓ Quiero viajar

## 확인 문제
?? '스페인에 가고 싶어요'를 스페인어로? :: Quiero ir a España.
?? 가게에서 '카드로 계산해도 돼요?'는? :: ¿Puedo pagar con tarjeta?
?? '오늘은 일 못 해요'는? :: Hoy no puedo trabajar.

## 요약
| 하고 싶은 말 | 형태 | 예 |
| ~하고 싶어요 | querer + 원형 | Quiero viajar. |
| ~할 수 있어요 | poder + 원형 | Puedo venir mañana. |
| ~해도 돼요? | ¿Puedo + 원형? | ¿Puedo entrar? |
| ~해 줄래요? | ¿Puedes / Puede + 원형? | ¿Puede repetir? |
| 부정 | no + 첫 동사 | No quiero ir. No puedo dormir. |`,
items: `viajar|여행하다 [비아하르]|Quiero viajar a México.|멕시코에 여행 가고 싶어요.
pagar|돈을 내다, 계산하다 [빠가르]|¿Puedo pagar con tarjeta?|카드로 계산해도 돼요?
tarjeta|카드 [따르헤따]|Pago con tarjeta.|카드로 계산해요.
entrar|들어가다 [엔뜨라르]|¿Puedo entrar?|들어가도 돼요?
ayudar|돕다 [아유다르]|¿Puedes ayudar a Ana?|아나 좀 도와줄 수 있어?
descansar|쉬다 [데스깐사르]|Quiero descansar.|쉬고 싶어요.
mañana|내일 [마냐나]|Mañana puedo venir.|내일은 올 수 있어요.
puedo|(나는) 할 수 있어요 [뿌에도]|No puedo dormir.|잠을 못 자겠어요.
puedes|(너는) 할 수 있어 [뿌에데스]|¿Puedes cerrar la puerta?|문 좀 닫아 줄래?`,
ex: `Quiero viajar a México.|멕시코에 여행 가고 싶어요.|querer + 원형
Quiero comer paella.|빠에야 먹고 싶어요.|
¿Quieres venir a la fiesta?|파티에 올래?|
Queremos descansar.|우리는 쉬고 싶어요.|
¿Puedo pagar con tarjeta?|카드로 계산해도 돼요?|허락 구하기
¿Puedo entrar? — Sí, claro.|들어가도 돼요? — 네, 물론이죠.|claro = 물론
Hoy no puedo salir.|오늘은 못 나가요.|no는 첫 동사 앞
No quiero ir.|가고 싶지 않아요.|
¿Puedes cerrar la puerta?|문 좀 닫아 줄래?|부탁
¿Puede repetir, por favor?|다시 말씀해 주시겠어요?|usted에게 부탁
Mañana puedo venir.|내일은 올 수 있어요.|
No puedo dormir.|잠을 못 자겠어요.|`,
quiz: `'멕시코에 가고 싶어요'는?|Quiero ir a México.|Quiero voy a México.|Quiero a ir México.|Quiero en ir México. >> 둘째 동사는 원형, 가는 곳은 a.
'들어가도 돼요?'는?|¿Puedo entrar?|¿Puedo entro?|¿Quiero entrar?|¿Puedo a entrar? >> 허락은 poder + 원형.
'가고 싶지 않아요'는?|No quiero ir.|Quiero no ir.|Quiero ir no.|No quiero voy. >> no는 첫 동사 앞.
빈칸에 알맞은 말은? ¿___ cerrar la ventana? (너에게 부탁)|Puedes|Puedo|Puede|Puedas >> 상대(tú)에게 부탁할 때는 puedes.
'우리는 쉬고 싶어요'는?|Queremos descansar.|Quieremos descansar.|Queremos descansamos.|Queremos a descansar. >> nosotros는 queremos, 뒤는 원형.` },

{ id: 'g36', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 163, title: '"~할 거예요": ir a + 원형, 그리고 현재형으로 말하는 미래', sub: '¿Qué vas a hacer mañana? — Voy a estudiar.', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Qué vas a hacer mañana? — Voy a estudiar.** — 내일 뭐 할 거야? — 공부할 거야.
- **Vamos a comer.** [**바**모스 아 꼬**메**르] — 밥 먹자. / 우리 밥 먹을 거예요.
- **Mañana trabajo.** — 내일은 일해요.

앞 과까지 ir(가다)와 '동사 + 원형'을 배웠어요. 둘을 합치면 미래를 말할 수 있어요. 일상 회화에서 미래를 말할 때 가장 많이 쓰는 방법이에요.

## 왜 '가다'로 미래를 말할까요
- 한국어도 '먹으러 **가요**', '비가 오려고 해요'처럼 움직임·의도로 앞일을 말하죠.
- 스페인어 **ir a + 원형**은 '~하는 쪽으로 가고 있다' → '~할 거예요, ~하려고 해요'가 됐어요. 영어 be going to와 같아요.
- 미래 시제라는 동사 모양(hablaré)도 따로 있지만, 그것은 중급 단계의 '미래형' 과에서 배워요. 회화는 ir a로 충분해요.

## 규칙 1: ir a + 원형 = ~할 거예요
| 주어 | 형태 | 예 |
| yo | voy a + 원형 | Voy a estudiar. |
| tú | vas a + 원형 | ¿Qué vas a hacer? |
| él, ella, usted | va a + 원형 | Va a llover [요**베**르]. 비가 올 거예요. |
| nosotros | vamos a + 원형 | Vamos a cenar fuera. |
| ellos, ustedes | van a + 원형 | Van a venir mañana. |
- ir만 주어에 맞춰 바꾸고, a 뒤는 원형이에요.

## 규칙 2: vamos a + 원형 = ~하자
- **Vamos a** comer. — (우리) 밥 먹자. / 우리 밥 먹을 거예요. 문맥으로 구별해요.
- ¡**Vamos**! — 가자! / 자, 하자!

## 규칙 3: 정해진 일정은 현재형으로도
이미 정해진 가까운 일정은 현재형에 시간 말만 붙여도 미래가 돼요.
- **Mañana trabajo.** — 내일은 일해요.
- El tren **sale** mañana. — 기차는 내일 출발해요.
- 미래를 알려 주는 말: **mañana** 내일, **esta noche** 오늘 밤, **el fin de semana** [핀 데 세**마**나] 주말에, **la semana que viene** 다음 주에, **el año que viene** 내년에

## 자주 하는 실수
- a 빠뜨리기: ✗ Voy estudiar → ✓ Voy **a** estudiar
- ir a + 장소와 섞기: Voy **a** Madrid. (마드리드에 가요) / Voy **a** viajar. (여행할 거예요) — a 뒤가 장소냐 원형이냐로 구별해요.

## 확인 문제
?? '오늘 밤에 영화 볼 거예요'를 스페인어로? :: Esta noche voy a ver una película.
?? 친구에게 '주말에 뭐 할 거야?'는? :: ¿Qué vas a hacer el fin de semana?
?? '먹자!'는? :: ¡Vamos a comer!

## 요약
| 하고 싶은 말 | 형태 | 예 |
| ~할 거예요 | ir a + 원형 | Voy a estudiar. |
| ~하자 | vamos a + 원형 | Vamos a comer. |
| 정해진 일정 | 현재형 + 시간 말 | Mañana trabajo. |
| 미래의 시간 말 | mañana, esta noche, el fin de semana, la semana que viene | |
| ~에 가요 (비교) | ir a + 장소 | Voy a Madrid. |`,
items: `voy a|(나는) ~할 거예요 [보이 아]|Voy a estudiar.|공부할 거예요.
vamos a|~하자; (우리는) ~할 거예요 [바모스 아]|Vamos a comer.|밥 먹자.
llover|비가 오다 [요베르]|Va a llover.|비가 올 거예요.
cenar|저녁을 먹다 [세나르]|Vamos a cenar fuera.|우리 외식할 거예요.
fuera|밖에서 [푸에라]|Hoy cenamos fuera.|오늘은 외식해요.
esta noche|오늘 밤 [에스따 노체]|Esta noche voy a ver una película.|오늘 밤에 영화 볼 거예요.
el fin de semana|주말 (에) [엘 핀 데 세마나]|¿Qué vas a hacer el fin de semana?|주말에 뭐 할 거야?
semana|주, 일주일 [세마나]|la semana que viene|다음 주
que viene|다음의 (다가오는) [께 비에네]|el año que viene|내년`,
ex: `¿Qué vas a hacer mañana? — Voy a estudiar.|내일 뭐 할 거야? — 공부할 거야.|ir a + 원형
Esta noche voy a ver una película.|오늘 밤에 영화 볼 거예요.|
Va a llover.|비가 올 거예요.|
Vamos a cenar fuera.|우리 외식할 거예요.|
Mis padres van a venir el fin de semana.|부모님이 주말에 오실 거예요.|ellos → van a
¡Vamos a comer!|밥 먹자!|vamos a = ~하자
No voy a trabajar mañana.|내일은 일 안 할 거예요.|no는 ir 앞
Mañana trabajo.|내일은 일해요.|정해진 일정은 현재형으로도
El tren sale mañana.|기차는 내일 출발해요.|
La semana que viene voy a Madrid.|다음 주에 마드리드에 가요.|ir a + 장소
El año que viene voy a viajar a México.|내년에 멕시코에 여행 갈 거예요.|ir a + 원형
¿Vas a venir?|올 거야?|`,
quiz: `'공부할 거예요'는?|Voy a estudiar.|Voy estudiar.|Voy a estudio.|Vamos estudiar. >> ir a + 원형.
'주말에 뭐 할 거야?'는?|¿Qué vas a hacer el fin de semana?|¿Qué vas hacer el fin de semana?|¿Qué vas a haces el fin de semana?|¿Qué va a hacer tú el fin de semana? >> tú → vas a + 원형.
'밥 먹자!'는?|¡Vamos a comer!|¡Vamos comer!|¡Voy a comer!|¡Van a comer! >> vamos a + 원형 = ~하자.
'비가 올 거예요'는?|Va a llover.|Voy a llover.|Va llover.|Van a llueve. >> 날씨는 3인칭 단수.
Voy a Madrid와 Voy a viajar의 차이는?|앞은 장소(가요), 뒤는 원형(~할 거예요)|둘 다 '여행해요'|앞은 과거, 뒤는 현재|차이가 없다 >> a 뒤가 장소인지 원형인지 보세요.` },
]);

LL.add('es', [
{ id: 'g26b', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 161, title: '"~할 줄 알아요": saber + 원형, necesitar·preferir + 원형', sub: 'Sé nadar, pero hoy no puedo. — 배운 능력과 지금의 사정', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Sabes nadar? — Sí, sé nadar.** [**사**베스 나**다**르] — 수영할 줄 알아? — 응, 할 줄 알아.
- **Sé nadar, pero hoy no puedo.** — 수영할 줄은 아는데 오늘은 못 해.
- **Necesito descansar.** [네세**시**또] — 쉬어야겠어요. (쉬는 게 필요해요)

앞 과에서 querer·poder 뒤에 원형을 붙였어요. 같은 방식으로 saber, necesitar, preferir 뒤에도 원형을 붙일 수 있어요. 오늘의 핵심은 한국어로 둘 다 '할 수 있다'인 **saber**와 **poder**의 차이예요.

## 왜 '할 수 있다'가 둘일까요
- **saber + 원형**: 배워서 **할 줄 안다** (기술·능력). Sé nadar. 수영할 줄 알아요.
- **poder + 원형**: 지금 상황·몸 상태·허락 때문에 **할 수 있다·없다**. Hoy no puedo nadar. 오늘은 수영 못 해요.
- 한국어 '할 줄 알다'와 '할 수 있다'를 떠올리면 비슷해요.

## 규칙 1: saber + 원형 = ~할 줄 알아요
- ¿**Sabes** cocinar? — 요리할 줄 알아?
- **Sé** tocar la guitarra [또**까**르]. — 기타 칠 줄 알아요.
- No **sé** conducir [꼰두**시**르]. — 운전할 줄 몰라요.
- 언어는 보통 hablar로 말해요: **Hablo** español. (스페인어 해요.) Puedo hablar español이라고 하면 '(상황상) 스페인어로 말해도 된다'처럼 들릴 수 있어요.

## 규칙 2: saber와 poder를 한 문장에
- **Sé** nadar, pero hoy no **puedo**. — 수영할 줄은 아는데 오늘은 못 해요. (감기에 걸렸거나 수영장이 닫혀서)
- **Sé** conducir, pero no **puedo** conducir hoy porque estoy cansado. — 운전할 줄은 알지만 오늘은 피곤해서 운전 못 해요.

## 규칙 3: necesitar + 원형, preferir + 원형
- **necesitar** + 원형 = ~해야 해요, ~할 필요가 있어요: **Necesito** descansar. **Necesitamos** comprar pan.
- **preferir** + 원형 = ~하는 게 더 좋아요: **Prefiero** ir a pie. (걸어가는 게 더 좋아요.)
- 이렇게 원형을 붙이는 것은 두 동작의 주어가 같을 때예요. 다른 사람이 하기를 바랄 때의 모양은 중급 단계에서 배워요.

## 자주 하는 실수
- 능력에 poder: ✗ Puedo nadar (수영을 배웠다는 뜻으로) → ✓ **Sé** nadar
- ✗ Sabo cocinar → ✓ **Sé** cocinar (yo 모양은 sé)

## 확인 문제
?? '운전할 줄 알아?'를 스페인어로? :: ¿Sabes conducir?
?? '요리할 줄은 아는데 오늘은 시간이 없어서 못 해'의 '못 해'는 saber와 poder 중 무엇일까요? :: poder — hoy no puedo.
?? '걸어가는 게 더 좋아요'는? :: Prefiero ir a pie.

## 요약
| 하고 싶은 말 | 형태 | 예 |
| ~할 줄 알아요 (능력) | saber + 원형 | Sé nadar. |
| (지금) ~할 수 있어요 | poder + 원형 | Hoy no puedo nadar. |
| ~해야 해요, ~할 필요가 있어요 | necesitar + 원형 | Necesito descansar. |
| ~하는 게 더 좋아요 | preferir + 원형 | Prefiero ir a pie. |
| 언어 | hablar + 언어 | Hablo español. |`,
items: `nadar|수영하다 [나다르]|¿Sabes nadar?|수영할 줄 알아?
conducir|운전하다 [꼰두시르]|No sé conducir.|운전할 줄 몰라요.
tocar|(악기를) 연주하다; 만지다 [또까르]|Sé tocar la guitarra.|기타 칠 줄 알아요.
necesito|(나는) ~이 필요해요, ~해야 해요 [네세시또]|Necesito descansar.|쉬어야겠어요.
prefiero|(나는) ~이 더 좋아요 [쁘레피에로]|Prefiero ir a pie.|걸어가는 게 더 좋아요.
piano|피아노 [삐아노]|Mi hija sabe tocar el piano.|우리 딸은 피아노를 칠 줄 알아요.
esquiar|스키를 타다 [에스끼아르]|No sabemos esquiar.|우리는 스키를 탈 줄 몰라요.`,
ex: `¿Sabes nadar? — Sí, sé nadar.|수영할 줄 알아? — 응, 할 줄 알아.|saber + 원형 = 할 줄 알다
Sé nadar, pero hoy no puedo.|수영할 줄은 아는데 오늘은 못 해.|능력은 saber, 지금의 사정은 poder
¿Sabes cocinar? — Un poco.|요리할 줄 알아? — 조금.|
Sé tocar la guitarra.|기타 칠 줄 알아요.|
No sé conducir.|운전할 줄 몰라요.|
Mi hija sabe tocar el piano.|우리 딸은 피아노를 칠 줄 알아요.|ella → sabe
Hoy no puedo conducir porque estoy cansado.|오늘은 피곤해서 운전 못 해요.|지금의 몸 상태 → poder
Necesito descansar.|쉬어야겠어요.|necesitar + 원형
Necesitamos comprar pan.|우리 빵 사야 해요.|
Prefiero ir a pie.|걸어가는 게 더 좋아요.|preferir + 원형
¿Prefieres comer en casa o fuera?|집에서 먹는 게 좋아, 밖에서 먹는 게 좋아?|
Hablo español.|스페인어 해요.|언어는 hablar로`,
quiz: `'수영할 줄 알아요'(배운 능력)는?|Sé nadar.|Puedo nadar.|Conozco nadar.|Sé nado. >> 배워서 할 줄 아는 것은 saber + 원형.
'오늘은 피곤해서 운전 못 해요'의 '못 해요'는?|no puedo|no sé|no conozco|no quiero >> 지금의 사정 때문에 못 하는 것은 poder.
'쉬어야겠어요'는?|Necesito descansar.|Necesito descanso yo.|Necesito a descansar.|Necesito descansas. >> necesitar + 원형.
saber의 yo 모양은?|sé|sabo|se|sepo >> sé (부호 있음).
'걸어가는 게 더 좋아요'는?|Prefiero ir a pie.|Prefiero voy a pie.|Prefiero ir en pie.|Prefero ir a pie. >> preferir(ie) + 원형, 걸어서 = a pie.` },

{ id: 'g26c', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 162, title: '"~해야 해요": tener que, hay que, deber', sub: '누구의 의무인가, 얼마나 강한가에 따라 셋', body: `
## 이 과에서 할 수 있게 되는 말
- **Tengo que trabajar mañana.** [**뗑**고 께] — 내일 일해야 해요.
- **Hay que reservar.** [**아**이 께 ㄹ레세르**바**르] — 예약해야 해요. (누구든)
- **Debes descansar.** [**데**베스] — 너는 좀 쉬어야 해.

앞 과에서 necesitar + 원형(~할 필요가 있다)을 배웠어요. 스페인어에는 '~해야 한다'를 말하는 표현이 세 가지 더 있는데, 누구의 의무인지와 말투가 조금씩 달라요.

## 왜 셋일까요
- **tener que**: 사정이 있어서 내가(또는 누가) 해야 하는 일. 가장 흔해요.
- **hay que**: 주어 없이 '누구든 그래야 한다'는 일반적인 규칙.
- **deber**: '그렇게 하는 것이 옳다'는 도리나 충고.
한국어로는 모두 '해야 해요'라서, 주어가 있는지 없는지부터 보세요.

## 규칙 1: tener que + 원형 = (내가) ~해야 해요
- **Tengo que** trabajar mañana. — 내일 일해야 해요.
- ¿**Tienes que** estudiar hoy? — 오늘 공부해야 해?
- **Tenemos que** pagar en efectivo [에펙**띠**보]. — 현금으로 내야 해요.
- tener는 주어에 맞춰 바꾸고, que는 언제나 그대로, 그 뒤는 원형이에요.

## 규칙 2: hay que + 원형 = (누구든) ~해야 해요
- **Hay que** reservar. — 예약해야 해요. (이 식당은 누구든)
- **Hay que** estudiar mucho para aprender un idioma. — 언어를 배우려면 공부를 많이 해야 해요.
- hay는 모양이 바뀌지 않아요. 주어가 없으니 안내문·규칙·조언에 잘 써요.

## 규칙 3: deber + 원형 = ~해야 한다 (도리·충고)
- **Debes** descansar. — 너는 좀 쉬어야 해. (충고)
- **Debemos** decir la verdad. — 우리는 사실을 말해야 해요. (도리)
- deber는 규칙 -er 동사예요: debo, debes, debe, debemos, debéis, deben.

## 부정하면 뜻이 갈라져요
- **No tienes que** venir. — 올 **필요 없어**. (안 와도 돼)
- **No debes** fumar [푸**마**르] aquí. — 여기서 담배 피우면 **안 돼**.
- 한국어로 '안 해도 돼'와 '하면 안 돼'의 차이예요. 자주 헷갈리니 꼭 구별하세요.

## 자주 하는 실수
- que 빠뜨리기: ✗ Tengo trabajar → ✓ Tengo **que** trabajar
- ✗ No tienes que fumar(피우면 안 돼 뜻으로) → ✓ **No debes** fumar

## 확인 문제
?? '오늘 공부해야 해요'를 스페인어로? :: Tengo que estudiar hoy.
?? 박물관 안내: '표를 사야 합니다(누구나)'는? :: Hay que comprar la entrada. (entrada = 입장권)
?? '내일 안 와도 돼'는? :: No tienes que venir mañana.

## 요약
| 표현 | 성격 | 예 |
| tener que + 원형 | 사정 때문에 해야 함 (가장 흔함) | Tengo que trabajar. |
| hay que + 원형 | 주어 없이, 누구든 | Hay que reservar. |
| deber + 원형 | 도리, 충고 | Debes descansar. |
| no tener que | ~할 필요 없다 | No tienes que venir. |
| no deber | ~하면 안 된다 | No debes fumar aquí. |`,
items: `tener que|~해야 하다 [떼네르 께]|Tengo que trabajar mañana.|내일 일해야 해요.
hay que|(누구든) ~해야 하다 [아이 께]|Hay que reservar.|예약해야 해요.
deber|~해야 하다 (도리·충고) [데베르]|Debes descansar.|너는 좀 쉬어야 해.
reservar|예약하다 [ㄹ레세르바르]|Hay que reservar mesa.|자리를 예약해야 해요.
efectivo|현금 [에펙띠보]|Tenemos que pagar en efectivo.|현금으로 내야 해요.
fumar|담배를 피우다 [푸마르]|No debes fumar aquí.|여기서 담배 피우면 안 돼요.
entrada|입장권; 입구 [엔뜨라다]|Hay que comprar la entrada.|입장권을 사야 해요.`,
ex: `Tengo que trabajar mañana.|내일 일해야 해요.|tener que + 원형
¿Tienes que estudiar hoy?|오늘 공부해야 해?|
Tenemos que pagar en efectivo.|현금으로 내야 해요.|
Ana tiene que ir al médico.|아나는 병원에 가야 해요.|ir al médico = 병원에 가다
Hay que reservar.|예약해야 해요.|주어 없이 누구든
Hay que comprar la entrada.|입장권을 사야 해요.|안내문에 흔한 말
Hay que estudiar mucho para aprender un idioma.|언어를 배우려면 공부를 많이 해야 해요.|para = ~하려면
Debes descansar.|너는 좀 쉬어야 해.|충고
Debemos decir la verdad.|우리는 사실을 말해야 해요.|도리
No tienes que venir mañana.|내일 안 와도 돼.|no tener que = 필요 없다
No debes fumar aquí.|여기서 담배 피우면 안 돼.|no deber = 하면 안 된다`,
quiz: `'내일 일해야 해요'는?|Tengo que trabajar mañana.|Tengo trabajar mañana.|Tengo de trabajar mañana.|Hay que trabajo mañana. >> tener + que + 원형.
주어 없이 '(누구든) 예약해야 해요'는?|Hay que reservar.|Tiene que reservar hay.|Hay reservar.|Debe que reservar. >> hay que + 원형.
'내일 안 와도 돼'는?|No tienes que venir mañana.|No debes venir mañana.|No hay venir mañana.|Tienes no que venir mañana. >> no tener que = 할 필요 없다. No debes는 '오면 안 돼'.
'여기서 담배 피우면 안 돼'는?|No debes fumar aquí.|No tienes que fumar aquí.|No hay fumar aquí.|Debes no fumas aquí. >> no deber = 하면 안 된다.
빈칸에 알맞은 말은? Nosotros ___ que pagar.|tenemos|tienemos|hay|debemos >> tener: nosotros → tenemos.` },
]);
