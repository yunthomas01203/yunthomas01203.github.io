/* 스페인어 311 — 초급 재설계 ⑥: 어간 모음 변화 e→ie · o→ue · e→i */
LL.add('es', [
{ id: 'g3c', lv: 2, t: 'grammar', u: '③ 동사의 현재형', o: 144, title: '어간이 바뀌는 동사 ① e → ie: quiero, pienso, empiezo', sub: '세게 읽는 e가 ie로 — 우리·너희 모양은 그대로', body: `
## 이 과에서 할 수 있게 되는 말
- **Pienso en ti.** [삐**엔**소 엔 **띠**] — 네 생각을 해.
- **La clase empieza hoy.** [엠삐**에**사] — 수업은 오늘 시작해요.
- **Preferimos el té.** [쁘레페**리**모스] — 우리는 차가 더 좋아요.

입문에서 querer가 quiero, quieres로, 앞 단원에서 tener가 tienes, tiene로 바뀌는 것을 봤어요. 둘 다 e가 ie로 바뀌었죠. 오늘은 이 무늬를 규칙으로 정리해요. 어미는 앞에서 배운 규칙 동사와 **똑같고**, 바뀌는 것은 어간의 모음 하나뿐이에요.

## 왜 바뀔까요: 세게 읽는 자리에서만
현재형에서 yo, tú, él, ellos 모양은 강세가 **어간**에 와요(**quie**ro). nosotros, vosotros는 강세가 **어미**로 가요(que**re**mos). 이 동사들은 어간의 e가 강세를 받을 때만 ie로 바뀌어요. 이것을 **어간 모음 변화**라고 해요.
- 표에 바뀌는 칸을 칠해 보면 장화 모양이 나와서 '장화 동사'라고도 불러요.

## 규칙 1: e → ie, 우리·너희는 그대로
| 주어 | querer | pensar |
| yo | qu**ie**ro | p**ie**nso |
| tú | qu**ie**res | p**ie**nsas |
| él, ella, usted | qu**ie**re | p**ie**nsa |
| nosotros | queremos | pensamos |
| vosotros | queréis | pensáis |
| ellos, ustedes | qu**ie**ren | p**ie**nsan |

## 규칙 2: 자주 쓰는 e → ie 동사
- **pensar** [뻰**사**르] 생각하다 (pensar en ~: ~을 생각하다)
- **empezar** [엠뻬**사**르] 시작하다 → emp**ie**zo, emp**ie**zas…
- **cerrar** [세**ㄹ라**르] 닫다 → c**ie**rro
- **preferir** [쁘레페**리**르] 더 좋아하다 → pref**ie**ro (마지막 e가 바뀌어요)
- **entender** [엔뗀**데**르] 이해하다 → ent**ie**ndo
- 어미는 원형에 따라 -ar(pensar), -er(querer, entender), -ir(preferir)의 규칙 그대로예요.

## 규칙 3: 원형만 보고는 알 수 없어요
comer와 querer는 둘 다 e가 있는 -er 동사지만 querer만 바뀌어요. 그래서 사전에는 **querer (ie)**처럼 표시해요. 새 동사를 외울 때 (ie)도 함께 외우세요.
- tener도 e → ie 무리지만 yo만 **tengo**로 달라요. 이런 yo 모양은 다음다음 과에서 배워요.

## 자주 하는 실수
- 우리·너희까지 바꾸기: ✗ quieremos, ✗ piensamos → ✓ **queremos**, **pensamos**
- 바꾸는 것을 잊기: ✗ Yo enteno, ✗ Ella cerra → ✓ ent**ie**ndo, c**ie**rra

## 확인 문제
?? empezar의 yo 모양은? :: empiezo
?? preferir의 nosotros 모양은? :: preferimos (그대로)
?? '이해가 안 돼요'를 entender로 말하면? :: No entiendo.

## 요약
| 주어 | 바뀌나? | 예 |
| yo, tú, él, ellos | e → ie | quiero, piensas, empieza, cierran |
| nosotros, vosotros | 그대로 | queremos, pensáis |
| 자주 쓰는 동사 | querer, pensar, empezar, cerrar, preferir, entender | |
| 사전 표시 | querer (ie) | |`,
items: `pensar|생각하다 (ie) [뻰사르]|Pienso en ti.|네 생각을 해.
empezar|시작하다 (ie) [엠뻬사르]|La clase empieza hoy.|수업은 오늘 시작해요.
cerrar|닫다 (ie) [세ㄹ라르]|¿Cierras la puerta?|문 닫아 줄래?
preferir|더 좋아하다 (ie) [쁘레페리르]|Prefiero el té.|저는 차가 더 좋아요.
entender|이해하다 (ie) [엔뗀데르]|No entiendo.|이해가 안 돼요.
querer|원하다; 사랑하다 (ie) [께레르]|Queremos un café.|우리는 커피를 원해요.
pienso|(나는) 생각해요 [삐엔소]|Pienso que sí.|그렇다고 생각해요.
empiezo|(나는) 시작해요 [엠삐에소]|Empiezo hoy.|저는 오늘 시작해요.
entiendo|(나는) 이해해요 [엔띠엔도]|Ahora entiendo.|이제 이해해요.
prefieres|(너는) 더 좋아해 [쁘레피에레스]|¿Qué prefieres, té o café?|차랑 커피 중에 뭐가 더 좋아?`,
ex: `Pienso en ti.|네 생각을 해.|pensar en ~ = ~을 생각하다
La clase empieza hoy.|수업은 오늘 시작해요.|empezar → empieza
¿Qué prefieres, té o café? — Prefiero té.|차랑 커피 중에 뭐가 더 좋아? — 차.|preferir → prefiero
Preferimos el té.|우리는 차가 더 좋아요.|nosotros는 그대로
No entiendo. ¿Hablas inglés?|이해가 안 돼요. 영어 하세요?|entender → entiendo
¿Entendéis?|너희 이해했어?|vosotros는 그대로
La tienda cierra los domingos.|그 가게는 일요일마다 문을 닫아요.|cerrar → cierra
Mis padres quieren un coche nuevo.|우리 부모님은 새 차를 원하세요.|ellos → quieren
Queremos una mesa para dos.|두 명 자리 원해요.|nosotros는 그대로
¿Cierras la puerta, por favor?|문 좀 닫아 줄래?|`,
quiz: `empezar의 yo 모양은?|empiezo|empezo|empiezamos|empiezar >> 세게 읽는 e가 ie로 바뀌어요.
빈칸에 알맞은 말은? Nosotros ___ el té.|preferimos|prefierimos|prefieren|prefiero >> nosotros는 바뀌지 않아요.
'이해가 안 돼요'는?|No entiendo.|No entendo.|No entiende.|No entendemos yo. >> entender → entiendo.
빈칸에 알맞은 말은? La tienda ___ a las ocho.|cierra|cerra|cierran|cierro >> 가게(그것) → cierra.
어간 모음이 바뀌지 않는 주어는?|nosotros|yo|tú|ellos >> 강세가 어미로 가는 nosotros·vosotros는 그대로예요.` },

{ id: 'g3d', lv: 2, t: 'grammar', u: '③ 동사의 현재형', o: 145, title: '어간이 바뀌는 동사 ② o → ue: puedo, vuelvo, cuesta', sub: '세게 읽는 o가 ue로 — jugar는 u가 ue로', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Cuánto cuesta? — Cuesta diez euros.** [꾸**에**스따] — 얼마예요? — 10유로예요.
- **Vuelvo a casa.** [부**엘**보 아 **까**사] — 집에 돌아가요.
- **Duermo ocho horas.** [두**에**르모] — 여덟 시간 자요.

앞 과에서 e가 ie로 바뀌는 동사를 배웠어요. 오늘은 같은 원리로 **o가 ue로** 바뀌는 동사예요. 바뀌는 자리(yo, tú, él, ellos)와 그대로인 자리(nosotros, vosotros)는 앞 과와 똑같아요.

## 왜 같은 원리일까요
강세를 받는 어간 모음이 '부풀어' 이중모음이 되는 현상이에요. e는 ie로, o는 ue로 부풀어요. 강세가 어미로 가는 nosotros·vosotros에서는 그대로예요.

## 규칙 1: o → ue
| 주어 | poder (할 수 있다) | volver (돌아가다) | dormir (자다) |
| yo | p**ue**do | v**ue**lvo | d**ue**rmo |
| tú | p**ue**des | v**ue**lves | d**ue**rmes |
| él, ella, usted | p**ue**de | v**ue**lve | d**ue**rme |
| nosotros | podemos | volvemos | dormimos |
| vosotros | podéis | volvéis | dormís |
| ellos, ustedes | p**ue**den | v**ue**lven | d**ue**rmen |

## 규칙 2: 자주 쓰는 o → ue 동사
- **costar** [꼬스**따**르] 값이 ~이다 → **cuesta**, **cuestan**: 물건이 주어라 거의 이 두 모양만 써요.
  - ¿Cuánto **cuesta** el libro? — **Cuesta** veinte euros. / ¿Cuánto **cuestan** los zapatos?
- **encontrar** [엔꼰뜨**라**르] 찾아내다 → enc**ue**ntro / **recordar** [ㄹ레꼬르**다**르] 기억하다 → rec**ue**rdo
- **poder**는 뒤에 동사 원형이 와서 '~할 수 있다'가 되는데, 이것은 다음 단원에서 배워요. 지금은 No **puedo**.(못 해요) / ¿**Puedes**?(할 수 있어?)만 써요.

## 규칙 3: jugar는 u → ue
- **jugar** [후**가**르] (놀다, 경기를 하다) → **juego**, **juegas**, **juega**, jugamos, jugáis, **juegan**
- 운동을 한다고 할 때는 jugar al + 운동: **Juego al** fútbol. (al = a + el, 전치사 과에서 자세히)

## 자주 하는 실수
- 우리 모양까지 바꾸기: ✗ puedemos → ✓ **podemos** (우리는 그대로)
- 값을 물을 때 ✗ ¿Cuánto costa? → ✓ ¿Cuánto **cuesta**?

## 확인 문제
?? dormir의 yo 모양은? :: duermo
?? '그 신발은 얼마예요?'(신발은 복수)는? :: ¿Cuánto cuestan los zapatos?
?? jugar의 nosotros 모양은? :: jugamos (그대로)

## 요약
| 무리 | 바뀌는 모양 | 그대로인 모양 |
| o → ue | puedo, vuelves, duerme, cuestan | podemos, volvéis |
| u → ue (jugar 하나) | juego, juegas, juega, juegan | jugamos, jugáis |
| 자주 쓰는 동사 | poder, volver, dormir, costar, encontrar, recordar | |
| 값 묻기 | ¿Cuánto cuesta? / ¿Cuánto cuestan? | |`,
items: `poder|할 수 있다 (ue) [뽀데르]|No puedo.|못 해요.
volver|돌아가다, 돌아오다 (ue) [볼베르]|Vuelvo a casa.|집에 돌아가요.
dormir|자다 (ue) [도르미르]|Duermo ocho horas.|여덟 시간 자요.
costar|값이 ~이다 (ue) [꼬스따르]|¿Cuánto cuesta?|얼마예요?
encontrar|찾아내다 (ue) [엔꼰뜨라르]|No encuentro las llaves.|열쇠를 못 찾겠어요.
recordar|기억하다 (ue) [ㄹ레꼬르다르]|No recuerdo su nombre.|그의 이름이 기억나지 않아요.
jugar|놀다, (경기를) 하다 (ue) [후가르]|Juego al fútbol.|축구를 해요.
hora|시간, 시 [오라]|Duermo siete horas.|일곱 시간 자요.
fútbol|축구 [풋볼]|Jugamos al fútbol.|우리는 축구를 해요.
cuestan|(그것들은) 값이 ~예요 [꾸에스딴]|¿Cuánto cuestan?|(이것들은) 얼마예요?`,
ex: `¿Cuánto cuesta? — Cuesta diez euros.|얼마예요? — 10유로예요.|costar → cuesta
¿Cuánto cuestan los zapatos?|그 신발은 얼마예요?|복수 → cuestan
Vuelvo a casa.|집에 돌아가요.|volver → vuelvo, a casa = 집으로
¿Cuándo volvéis?|너희 언제 돌아와?|vosotros는 그대로
Duermo ocho horas.|여덟 시간 자요.|dormir → duermo
Los niños duermen.|아이들이 자요.|ellos → duermen
Dormimos poco.|우리는 잠을 조금 자요.|nosotros는 그대로
No encuentro las llaves.|열쇠를 못 찾겠어요.|encontrar → encuentro
No recuerdo su nombre.|그의 이름이 기억나지 않아요.|recordar → recuerdo
Juego al fútbol con mis amigos.|친구들과 축구를 해요.|jugar → juego
¿Puedes? — No, no puedo.|할 수 있어? — 아니, 못 해.|poder → puedes, puedo`,
quiz: `dormir의 yo 모양은?|duermo|dormo|duermimos|dorme >> 세게 읽는 o가 ue로.
'그 책은 얼마예요?'는?|¿Cuánto cuesta el libro?|¿Cuánto costa el libro?|¿Cuánto cuestan el libro?|¿Cuánto cuesto el libro? >> 책(그것) 하나 → cuesta.
빈칸에 알맞은 말은? Nosotros ___ a casa.|volvemos|vuelvemos|vuelven|vuelvo >> nosotros는 바뀌지 않아요.
jugar의 tú 모양은?|juegas|jugas|juegues|jueges >> jugar는 u가 ue로.
빈칸에 알맞은 말은? Los niños ___ mucho.|duermen|dormen|duermemos|duerme >> ellos → duermen.` },

{ id: 'g3e', lv: 2, t: 'grammar', u: '③ 동사의 현재형', o: 146, title: '어간이 바뀌는 동사 ③ e → i: pido, repito, sirvo', sub: '-ir 동사에만 있는 무늬 — 그리고 세 무리 정리', body: `
## 이 과에서 할 수 있게 되는 말
- **Pido un café.** [**삐**도 운 까**페**] — (주문할 때) 커피 시킬게요.
- **¿Puede repetir? — Repito: …** [ㄹ레**삐**또] — 다시 말씀해 주시겠어요? — 다시 말할게요…
- **¿Para qué sirve esto?** [**시**르베] — 이건 어디에 써요?

앞의 두 과에서 e → ie, o → ue를 배웠어요. 마지막 무리는 **e가 i로** 바뀌는 동사예요. 이 무리는 **-ir 동사에만** 있어요. 바뀌는 자리는 앞 과들과 같아요.

## 왜 또 다른 무리일까요
같은 e라도 어떤 동사는 ie로 부풀고(querer → quiero), 어떤 -ir 동사는 i로 좁아져요(pedir → pido). 역사적으로 다르게 변해 온 결과라 원형만 보고는 알 수 없어요. 사전에는 **pedir (i)**처럼 표시해요.

## 규칙 1: e → i (-ir 동사만)
| 주어 | pedir (주문하다, 부탁하다) | repetir (반복하다) |
| yo | p**i**do | rep**i**to |
| tú | p**i**des | rep**i**tes |
| él, ella, usted | p**i**de | rep**i**te |
| nosotros | pedimos | repetimos |
| vosotros | pedís | repetís |
| ellos, ustedes | p**i**den | rep**i**ten |

## 규칙 2: 자주 쓰는 e → i 동사
- **pedir** [뻬**디**르] 주문하다, 부탁하다: ¿Qué **pides**? (뭐 시킬래?)
- **repetir** [ㄹ레뻬**띠**르] 반복하다: ¿Puede **repetir**, por favor? (다시 말씀해 주시겠어요? — 통째로)
- **servir** [세르**비**르] 쓸모가 있다, 내오다: ¿Para qué **sirve**? (어디에 써요?)
- **seguir** [세**기**르] 계속하다, 따라가다: yo는 **sigo**(gu의 u가 필요 없어져 빠져요), tú **sigues**, él **sigue**

## 규칙 3: 세 무리를 한눈에
| 무리 | 예 | yo | nosotros |
| e → ie | querer, pensar, empezar | quiero | queremos |
| o → ue | poder, volver, dormir | puedo | podemos |
| u → ue | jugar | juego | jugamos |
| e → i (-ir만) | pedir, repetir, servir | pido | pedimos |
- 어느 무리든 **nosotros·vosotros는 그대로**예요. 이것 하나만 확실히 기억하세요.

## 자주 하는 실수
- pedir를 ie로: ✗ piedo → ✓ **pido**
- ✗ pidimos → ✓ **pedimos** (우리는 그대로)

## 확인 문제
?? pedir의 tú 모양은? :: pides
?? '다시 말씀해 주시겠어요?'는? :: ¿Puede repetir, por favor?
?? seguir의 yo 모양은? :: sigo

## 요약
| 주어 | pedir | 바뀌나? |
| yo / tú | pido / pides | e → i |
| él, ella, usted | pide | e → i |
| nosotros / vosotros | pedimos / pedís | 그대로 |
| ellos, ustedes | piden | e → i |
| 같은 무리 | repetir, servir, seguir (sigo) | -ir 동사만 |`,
items: `pedir|주문하다, 부탁하다 (i) [뻬디르]|Pido un café.|커피 시킬게요.
repetir|반복하다 (i) [ㄹ레뻬띠르]|¿Puede repetir, por favor?|다시 말씀해 주시겠어요?
servir|쓸모가 있다, (음식을) 내오다 (i) [세르비르]|¿Para qué sirve esto?|이건 어디에 써요?
seguir|계속하다, 따라가다 (i, yo는 sigo) [세기르]|Sigo aquí.|아직 여기 있어요.
pido|(나는) 주문해요 [삐도]|Yo pido la paella.|저는 빠에야 시킬게요.
pides|(너는) 주문해 [삐데스]|¿Qué pides?|뭐 시킬래?
sigo|(나는) 계속해요, 따라가요 [시고]|Sigo en Madrid.|저는 아직 마드리드에 있어요.
¿para qué?|무엇에 쓰려고? 왜? [빠라 께]|¿Para qué sirve?|어디에 써요?`,
ex: `Pido un café.|커피 시킬게요.|pedir → pido
¿Qué pides? — La paella.|뭐 시킬래? — 빠에야.|tú → pides
Siempre pedimos lo mismo.|우리는 항상 같은 걸 시켜요.|nosotros는 그대로 (lo mismo = 같은 것)
¿Puede repetir, por favor?|다시 말씀해 주시겠어요?|통째로 외우는 부탁
Repito la pregunta.|질문을 다시 할게요.|repetir → repito
¿Para qué sirve esto?|이건 어디에 써요?|servir → sirve
Aquí sirven buen café.|여기는 커피가 맛있어요. (좋은 커피를 내와요)|ellos → sirven
Sigo en Madrid.|저는 아직 마드리드에 있어요.|seguir → sigo
Ana sigue en casa.|아나는 아직 집에 있어요.|él/ella → sigue
Mis hijos piden mucho.|우리 아이들은 이것저것 많이 달라고 해요.|`,
quiz: `pedir의 yo 모양은?|pido|piedo|pedo|pidemos >> pedir는 e가 i로 바뀌어요.
빈칸에 알맞은 말은? Nosotros ___ una paella.|pedimos|pidimos|piden|pido >> nosotros는 그대로예요.
'다시 말씀해 주시겠어요?'는?|¿Puede repetir, por favor?|¿Puede repito, por favor?|¿Repite usted por favor puede?|¿Puede repetís? >> 통째로 외우는 표현이에요.
seguir의 yo 모양은?|sigo|sigueo|seguo|siguo >> 소리를 지키려고 철자가 sigo가 돼요.
e → i 무리가 있는 동사는?|-ir 동사만|-ar 동사만|-er 동사만|모든 동사 >> pedir, repetir, servir, seguir.` },
]);
