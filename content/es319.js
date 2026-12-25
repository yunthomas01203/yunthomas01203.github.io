/* 스페인어 319 — 초급 재설계 ⑭: por와 para를 두 과로 */
LL.replace('es', [
{ id: 'c1', lv: 2, t: 'confuse', u: '⑤ 장소·시간·비교', o: 189, title: 'por와 para ① para: 목적·받는 사람·가는 곳·기한', sub: 'para는 "→ 목표"를 가리키는 화살표', body: `
## 이 과에서 할 수 있게 되는 말
- **Estudio español para trabajar en México.** [**빠**라] — 멕시코에서 일하려고 스페인어를 공부해요.
- **Este regalo es para ti.** — 이 선물은 너 주려는 거야.
- **¿Es para hoy? — No, es para el lunes.** — 오늘까지예요? — 아니요, 월요일까지예요.

por와 para는 둘 다 한국어로 '~을 위해, ~ 때문에, ~로' 등으로 옮겨져서 스페인어 학습자가 오래 헷갈려요. 그래서 한 번에 하지 않고 두 과로 나눠, 오늘은 **para**만 배워요. 전치사 과에서 써 본 Es para ti의 para예요.

## 왜 para부터일까요: 화살표 하나로 기억해요
para는 언제나 **앞에 있는 목표를 가리키는 화살표(→)**예요. 그 목표가 '하려는 일'이면 목적, '사람'이면 받는 사람, '장소'면 가는 곳, '때'면 기한이 돼요. 쓰임은 넷이지만 그림은 하나예요.

## 규칙 1: para + 원형 = ~하려고, ~하기 위해 (목적)
- Estudio español **para** trabajar en México. — 멕시코에서 일하려고 스페인어를 공부해요.
- Ahorro [아**오**로] dinero **para** viajar. — 여행하려고 돈을 모아요.
- ¿**Para qué** sirve esto? — 이건 무엇에 써요? (para qué = 무엇을 위해)

## 규칙 2: para + 사람 = ~에게 줄, ~을 위한 (받는 사람)
- Este regalo es **para** ti. — 이 선물은 너 주려는 거야.
- Un café **para** mí y un té **para** ella. — 커피는 저, 차는 그녀예요.
- **para mí**는 '내 생각에는'이라는 뜻도 있어요: **Para mí**, es caro. (내가 보기엔 비싸요.)

## 규칙 3: para + 장소 = ~로 향해 / para + 때 = ~까지 (기한)
- 가는 곳: el tren **para** Madrid (마드리드행 기차), Salgo **para** el aeropuerto [아에로뿌**에**르또]. (공항으로 출발해요.)
- 기한: Los deberes son **para** el lunes. (숙제는 월요일까지예요.) / Necesito el informe **para** mañana. (보고서가 내일까지 필요해요.)
- 기한의 para는 '그날이 목표 지점'이라는 뜻이에요. 시작부터 계속되는 '~까지'는 hasta예요: Trabajo **hasta** las cinco. (5시까지 계속 일해요.)

## 자주 하는 실수
- 목적에 por: ✗ Estudio por trabajar en México → ✓ **para** trabajar (~하려고)
- 기한에 hasta: ✗ Es hasta el lunes(제출 기한 뜻으로) → ✓ Es **para** el lunes

## 확인 문제
?? '건강해지려고 운동해요'의 '~하려고'에는 por와 para 중 무엇을 쓸까요? :: para — Hago deporte para estar sano.
?? '이 편지는 엄마께 드릴 거예요'는? :: Esta carta es para mi madre.
?? '숙제는 금요일까지예요'는? :: Los deberes son para el viernes.

## 요약
| para + | 뜻 | 예 |
| 원형 | ~하려고 (목적) | para trabajar en México |
| 사람 | ~에게 줄, ~을 위한 | Es para ti. |
| 장소 | ~로 향해 | el tren para Madrid |
| 때 | ~까지 (기한) | Es para el lunes. |
| para mí | 내 생각에는 | Para mí, es caro. |
| 그림 | → 목표를 가리키는 화살표 | |`,
items: `para|~하려고; ~에게 줄; ~행; ~까지 (기한) [빠라]|Es para ti.|너 주려는 거야.
para qué|무엇을 위해 [빠라 께]|¿Para qué estudias español?|무엇 때문에(무엇을 하려고) 스페인어를 공부해?
para mí|나에게 줄; 내 생각에는 [빠라 미]|Para mí, es caro.|내가 보기엔 비싸요.
ahorrar|(돈을) 모으다, 아끼다 [아오ㄹ라르]|Ahorro dinero para viajar.|여행하려고 돈을 모아요.
dinero|돈 [디네로]|No tengo dinero.|돈이 없어요.
aeropuerto|공항 [아에로뿌에르또]|Salgo para el aeropuerto.|공항으로 출발해요.
informe|보고서 [인포르메]|Necesito el informe para mañana.|보고서가 내일까지 필요해요.
sano|건강한 [사노]|Como fruta para estar sano.|건강하려고 과일을 먹어요.`,
ex: `Estudio español para trabajar en México.|멕시코에서 일하려고 스페인어를 공부해요.|para + 원형 = 목적
Ahorro dinero para viajar.|여행하려고 돈을 모아요.|
Como fruta para estar sano.|건강하려고 과일을 먹어요.|
¿Para qué estudias español?|무엇 때문에 스페인어를 공부해?|목적을 묻기
Este regalo es para ti.|이 선물은 너 주려는 거야.|para + 사람 = 받는 사람
Un café para mí y un té para ella.|커피는 저, 차는 그녀예요.|주문할 때
Para mí, es un poco caro.|내가 보기엔 좀 비싸요.|para mí = 내 생각에는
¿Este autobús va para el centro?|이 버스 시내로 가요?|para + 장소 = 향하는 곳
Salgo para el aeropuerto a las seis.|6시에 공항으로 출발해요.|
Los deberes son para el lunes.|숙제는 월요일까지예요.|para + 때 = 기한
Necesito el informe para mañana.|보고서가 내일까지 필요해요.|`,
quiz: `'일하려고 스페인어를 공부해요'의 빈칸은? Estudio español ___ trabajar.|para|por|de|a >> 목적(~하려고)은 para.
'이건 너 주려는 거야'는?|Es para ti.|Es por ti.|Es para tú.|Es de para ti. >> 받는 사람은 para + ti.
'숙제는 금요일까지예요'는?|Los deberes son para el viernes.|Los deberes son hasta el viernes.|Los deberes son por el viernes.|Los deberes son en el viernes. >> 제출 기한은 para.
para mí의 두 가지 뜻에 들어가는 것은?|내 생각에는|나 때문에|나 대신에|나를 지나서 >> Para mí, es caro = 내가 보기엔 비싸요.
para의 공통 그림은?|→ 앞에 있는 목표|← 뒤에 있는 이유|지나가는 길|주고받는 교환 >> 목적·받는 사람·향하는 곳·기한 모두 '목표'예요.` },
]);

LL.add('es', [
{ id: 'c1b', lv: 2, t: 'confuse', u: '⑤ 장소·시간·비교', o: 190, title: 'por와 para ② por: 이유·지나가는 곳·때·수단과 교환', sub: 'Gracias por todo. · por el parque · por la mañana · por teléfono', body: `
## 이 과에서 할 수 있게 되는 말
- **Gracias por todo.** [그**라**시아스 뽀르 **또**도] — 여러모로 고마워요.
- **Paseo por el parque.** [빠**세**오 뽀르] — 공원을 산책해요. (공원 이곳저곳을 지나며)
- **Lo compro por diez euros.** — 그걸 10유로에 살게요.

앞 과에서 para는 '→ 목표'를 가리키는 화살표라고 배웠어요. 오늘은 **por**예요. 이미 por favor, por la mañana, por teléfono, por aquí로 여러 번 써 봤어요. 오늘 그 공통점을 정리해요.

## 왜 por일까요: '뒤에 있는 이유'와 '지나가는 길'
para가 앞의 목표를 가리킨다면, por는 **뒤에서 밀어 주는 이유(←)**나 **지나가는 길·범위**를 말해요.
- para: Estudio **para** trabajar. — 일하려고 (앞의 목표)
- por: Estudio **por** mi trabajo. — 일 때문에 (뒤의 이유)

## 규칙 1: por + 이유 = ~ 때문에, ~에 대해 (고마워·미안해)
- Gracias **por** todo. / Gracias **por** tu ayuda [아**유**다]. — 도와줘서 고마워.
- Lo siento **por** el retraso [ㄹ레뜨**라**소]. — 늦어서 미안해요.
- **por eso** — 그래서: Estoy cansado, **por eso** me quedo en casa.
- ¿**Por qué**? (왜?) 도 '무엇 때문에'라는 뜻의 por예요.

## 규칙 2: por + 장소 = ~을 지나, ~ 근처·이곳저곳 / por + 시간대 = ~에
- 지나가는 곳: Paseo **por** el parque. / El autobús pasa **por** el centro. (버스가 시내를 지나가요.)
- 대략의 장소: ¿Hay un banco **por** aquí? (이 근처에 은행 있어요?)
- 하루의 때(시각 없이): **por** la mañana, **por** la tarde, **por** la noche
- 시각이 있으면 de: a las ocho **de** la mañana

## 규칙 3: por + 수단 / por + 값 (교환)
- 수단: **por** teléfono (전화로), **por** correo (우편·이메일로), **por** internet
- 교환·값: Lo compro **por** diez euros. (10유로에 살게요.) / Cambio [**깜**비오] mi coche **por** una moto. (내 차를 오토바이와 바꿔요.)
- 고마움도 '네 도움과 맞바꾸는 감사'라고 보면 Gracias **por**…와 같은 무리예요.

## 고르는 법
| 묻는 것 | 고를 말 | 예 |
| 무엇을 하려고? 누구에게 줄? 언제까지? 어디로? | para | para trabajar, para ti, para el lunes |
| 무엇 때문에? 어디를 지나서? 대략 언제? 무엇으로? 얼마에? | por | por eso, por el parque, por la tarde, por teléfono, por diez euros |

## 자주 하는 실수
- ✗ Gracias para todo → ✓ Gracias **por** todo
- ✗ para la mañana(아침에 뜻으로) → ✓ **por** la mañana

## 확인 문제
?? '전화로 이야기해요'는? :: Hablo por teléfono.
?? '선물 고마워'는? :: Gracias por el regalo.
?? '비가 와서, 그래서 집에 있어요'의 '그래서'는? :: por eso

## 요약
| por + | 뜻 | 예 |
| 이유 | ~ 때문에 | Gracias por todo. Por eso… |
| 장소 | ~을 지나, ~ 근처 | por el parque, por aquí |
| 하루의 때 | ~에 (시각 없이) | por la mañana |
| 수단 | ~로 | por teléfono, por correo |
| 값·교환 | ~에, ~와 맞바꿔 | por diez euros |
| 그림 | ← 뒤의 이유, 지나가는 길 | |`,
items: `por|~ 때문에; ~을 지나; ~로 (수단); ~에 (값) [뽀르]|Gracias por todo.|여러모로 고마워요.
por eso|그래서 [뽀르 에소]|Estoy cansado, por eso me quedo en casa.|피곤해서 집에 있을래요.
pasear|산책하다 [빠세아르]|Paseo por el parque.|공원을 산책해요.
pasar|지나가다 [빠사르]|El autobús pasa por el centro.|버스가 시내를 지나가요.
ayuda|도움 [아유다]|Gracias por tu ayuda.|도와줘서 고마워.
retraso|지각, 지연 [ㄹ레뜨라소]|Lo siento por el retraso.|늦어서 미안해요.
cambiar|바꾸다 [깜비아르]|Cambio mi coche por una moto.|내 차를 오토바이와 바꿔요.
internet|인터넷 [인떼르넷]|Compro por internet.|인터넷으로 사요.
todo|모든 것 [또도]|Gracias por todo.|여러모로 고마워요.`,
ex: `Gracias por todo.|여러모로 고마워요.|por + 이유
Gracias por tu ayuda.|도와줘서 고마워.|
Lo siento por el retraso.|늦어서 미안해요.|
Estoy cansado, por eso me quedo en casa.|피곤해서 집에 있을래요.|por eso = 그래서
Paseo por el parque.|공원을 산책해요.|por + 장소 = 지나가며
El autobús pasa por el centro.|버스가 시내를 지나가요.|
¿Hay un banco por aquí?|이 근처에 은행 있어요?|por aquí = 이 근처
Por la mañana estudio y por la tarde trabajo.|오전에는 공부하고 오후에는 일해요.|하루의 때
Hablo con mi madre por teléfono.|엄마와 전화로 이야기해요.|por + 수단
Compro los libros por internet.|책은 인터넷으로 사요.|
Lo compro por diez euros.|그걸 10유로에 살게요.|por + 값
Estudio para trabajar en México, y estudio por mis padres.|멕시코에서 일하려고, 그리고 부모님 때문에 공부해요.|para = 목표, por = 이유`,
quiz: `'여러모로 고마워요'는?|Gracias por todo.|Gracias para todo.|Gracias de todo.|Gracias a todo por. >> 고마운 이유는 por.
'공원을 산책해요'(공원 안을 지나며)는?|Paseo por el parque.|Paseo para el parque.|Paseo de el parque.|Paseo al por parque. >> 지나가는 곳은 por.
'오후에 일해요'(시각 없이)는?|Trabajo por la tarde.|Trabajo para la tarde.|Trabajo de la tarde.|Trabajo en tarde. >> 하루의 때는 por.
'전화로'는?|por teléfono|para teléfono|en por teléfono|de teléfono >> 수단은 por.
빈칸에 알맞은 말은? Ahorro dinero ___ viajar.|para|por|de|a >> 목적(~하려고)은 para.
'그래서'는?|por eso|para eso|por qué|porque >> por eso = 그 이유 때문에.` },
]);
