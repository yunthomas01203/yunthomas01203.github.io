/* 스페인어 317 — 초급 재설계 ⑫: 요일·월·날짜 · 큰 숫자와 서수 · 시간의 전치사 */
LL.add('es', [
{ id: 'g24b', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 183, title: '요일·달·날짜: el lunes, en mayo, el 5 de mayo', sub: '요일 앞에는 el, 달 앞에는 en — 날짜는 "일 + de + 달"', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Qué día es hoy? — Hoy es viernes.** [오이 에스 비**에**르네스] — 오늘 무슨 요일이에요? — 금요일이에요.
- **El sábado voy a la playa.** [엘 **사**바도] — 토요일에 해변에 가요.
- **Mi cumpleaños es el 5 de mayo.** [꿈쁠레**아**뇨스] — 제 생일은 5월 5일이에요.

앞 과에서 시각을 배웠어요. 오늘은 요일·달·날짜예요. 단어는 외워야 하지만, 쓰는 규칙은 두 가지뿐이에요: **요일 앞에는 el**, **달 앞에는 en**.

## 왜 '월요일에'가 el lunes일까요
한국어는 '월요일**에**', 영어는 **on** Monday라고 하죠. 스페인어는 전치사 없이 **정관사 el**만 붙여요. el lunes = 월요일에(이번 월요일). 이것이 스페인어 학습자가 가장 자주 틀리는 부분이에요.

## 규칙 1: 요일 — 소문자, 남성, 앞에 el
| 월 | 화 | 수 | 목 | 금 | 토 | 일 |
| lunes | martes | miércoles | jueves | viernes | sábado | domingo |
- 첫 글자를 소문자로 써요.
- **el** lunes = (이번) 월요일에 / **los** lunes = 월요일마다
- lunes~viernes는 -s로 끝나서 복수도 같은 모양, sábado·domingo만 -s를 붙여요: los sábados
- ✗ en el lunes, ✗ en lunes → ✓ **el** lunes

## 규칙 2: 달 — 소문자, 앞에 en
enero 1월, febrero 2월, marzo 3월, abril 4월, mayo 5월, junio 6월, julio 7월, agosto 8월, septiembre 9월, octubre 10월, noviembre 11월, diciembre 12월
- 달·연도·계절 앞에는 **en**: **en** mayo, **en** verano [베**라**노](여름에), **en** 2025
- 달도 첫 글자를 소문자로 써요.

## 규칙 3: 날짜 — el + 숫자 + de + 달
- **el** 5 **de** mayo (5월 5일) — 한국어와 반대로 '일 → 달' 순서예요.
- ¿Qué fecha es hoy? / ¿A qué día estamos? — (Hoy) es **el** 12 **de** octubre.
- 1일은 스페인에서 **el uno**, 중남미에서는 **el primero**를 많이 써요: el uno de enero / el primero de enero
- 글로 쓸 때도 일/월/년 순서: 05/10/2025 = 10월 5일

## 날을 가리키는 말
hoy 오늘, mañana 내일, ayer [아**예**르] 어제, pasado mañana 모레, el fin de semana 주말에

## 자주 하는 실수
- ✗ en el lunes → ✓ el lunes / ✗ el mayo → ✓ en mayo
- ✗ Lunes, ✗ Mayo (대문자) → ✓ lunes, mayo
- ✗ el mayo 5 → ✓ el 5 de mayo

## 확인 문제
?? '토요일마다 축구를 해요'를 스페인어로? :: Los sábados juego al fútbol.
?? '8월에 스페인에 가요'는? :: En agosto voy a España.
?? 10월 12일은? :: el 12 de octubre

## 요약
| 말하는 것 | 규칙 | 예 |
| 요일에 | el + 요일 | el lunes |
| 요일마다 | los + 요일 | los lunes, los sábados |
| 달·계절·연도에 | en + 달 | en mayo, en verano |
| 날짜 | el + 숫자 + de + 달 | el 5 de mayo |
| 오늘 무슨 요일? | ¿Qué día es hoy? | Hoy es viernes. |
| 쓰기 | 요일·달은 소문자 | martes, julio |`,
items: `lunes|월요일 [루네스]|El lunes empiezo.|월요일에 시작해요.
martes|화요일 [마르떼스]|Hoy es martes.|오늘은 화요일이에요.
miércoles|수요일 [미에르꼴레스]|El miércoles tengo clase.|수요일에 수업이 있어요.
jueves|목요일 [후에베스]|Los jueves ceno con mis padres.|목요일마다 부모님과 저녁을 먹어요.
viernes|금요일 [비에르네스]|Hoy es viernes.|오늘은 금요일이에요.
sábado|토요일 [사바도]|El sábado voy a la playa.|토요일에 해변에 가요.
domingo|일요일 [도밍고]|Los domingos descanso.|일요일마다 쉬어요.
enero|1월 [에네로]|en enero|1월에
mayo|5월 [마요]|el 5 de mayo|5월 5일
agosto|8월 [아고스또]|En agosto voy a España.|8월에 스페인에 가요.
diciembre|12월 [디시엠브레]|el 25 de diciembre|12월 25일
cumpleaños|생일 [꿈쁠레아뇨스]|Mi cumpleaños es el 5 de mayo.|제 생일은 5월 5일이에요.
fecha|날짜 [페차]|¿Qué fecha es hoy?|오늘 며칠이에요?
ayer|어제 [아예르]|ayer, hoy y mañana|어제, 오늘, 그리고 내일
verano|여름 [베라노]|En verano hace calor.|여름에는 더워요.`,
ex: `¿Qué día es hoy? — Hoy es viernes.|오늘 무슨 요일이에요? — 금요일이에요.|
El sábado voy a la playa.|토요일에 해변에 가요.|요일에 = el + 요일
Los domingos descanso.|일요일마다 쉬어요.|요일마다 = los + 요일
Los lunes y los jueves tengo clase de español.|월요일과 목요일마다 스페인어 수업이 있어요.|
En agosto voy a España.|8월에 스페인에 가요.|달에 = en + 달
En verano hace mucho calor.|여름에는 아주 더워요.|계절에도 en
Mi cumpleaños es el 5 de mayo.|제 생일은 5월 5일이에요.|일 + de + 달
¿Qué fecha es hoy? — Es el 12 de octubre.|오늘 며칠이에요? — 10월 12일이에요.|
El uno de enero no trabajo.|1월 1일에는 일하지 않아요.|중남미에서는 el primero de enero
¿Cuándo es tu cumpleaños?|생일이 언제야?|
Pasado mañana es sábado.|모레는 토요일이에요.|`,
quiz: `'월요일에 시작해요'는?|El lunes empiezo.|En el lunes empiezo.|En lunes empiezo.|Lunes en empiezo. >> 요일 앞에는 전치사 없이 el.
'일요일마다 쉬어요'는?|Los domingos descanso.|El domingos descanso.|En domingo descanso.|Los domingo descanso. >> 요일마다 = los + 복수.
'5월에'는?|en mayo|el mayo|a mayo|de mayo >> 달 앞에는 en.
5월 5일을 스페인어로 바르게 쓴 것은?|el 5 de mayo|el mayo 5|5 mayo el|en 5 de mayo >> el + 숫자 + de + 달.
요일과 달의 첫 글자는?|소문자|대문자|요일만 대문자|달만 대문자 >> lunes, mayo처럼 소문자로 써요.` },

{ id: 'g24c', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 184, title: '큰 숫자와 서수: cien, quinientos, mil · primero, segundo', sub: '100 이상의 수, 연도 읽기, 첫째·둘째', body: `
## 이 과에서 할 수 있게 되는 말
- **Cuesta doscientos euros.** [도스시**엔**또스] — 200유로예요.
- **en dos mil veinticinco** [엔 **도**스 **밀** 베인띠**신**꼬] — 2025년에
- **Vivo en el primer piso.** [쁘리**메**르 **삐**소] — 저는 1층(스페인식 2층)에 살아요.

입문 단계에서 100(cien)까지 셌어요. 오늘은 그보다 큰 수와 연도, 그리고 '첫째·둘째' 같은 순서의 수(**서수**)를 배워요.

## 왜 성을 맞출까요
200~900은 '이백 개의'처럼 명사를 꾸미는 말이라서, 형용사처럼 뒤의 명사의 성에 맞춰요: doscient**os** euros, doscient**as** personas. 이것만 주의하면 큰 수는 규칙적이에요.

## 규칙 1: 100~999
- 100 정확히: **cien** (cien euros) / 101 이상: **ciento** + 나머지 (ciento uno, ciento veinte)
- 200 doscientos, 300 trescientos, 400 cuatrocientos, 600 seiscientos, 800 ochocientos
- 외울 셋: **500 quinientos** [끼니**엔**또스], **700 setecientos**, **900 novecientos**
- 여성 명사 앞: doscient**as** personas [뻬르**소**나스], quinient**as** casas
- y는 십의 자리와 일의 자리 사이에만: 125 = ciento veinticinco, 342 = trescientos cuarenta **y** dos

## 규칙 2: 1000 이상과 연도
- **mil** 1000 (un을 붙이지 않아요), dos mil 2000, diez mil 10000
- **un millón** 백만 — 명사라서 뒤에 de: un millón **de** personas, dos millones **de** euros
- 연도는 통째로 읽어요: 1999 = mil novecientos noventa y nueve / 2025 = dos mil veinticinco
- 스페인에서는 천 단위에 마침표(1.500), 소수점에 쉼표(2,5)를 써요.

## 규칙 3: 서수 — 첫째·둘째…
| 1.º primero | 2.º segundo | 3.º tercero | 4.º cuarto | 5.º quinto |
| 6.º sexto | 7.º séptimo | 8.º octavo | 9.º noveno | 10.º décimo |
- 형용사처럼 성·수를 맞춰요: la primer**a** vez (첫 번째), la segund**a** calle (두 번째 거리)
- primero·tercero는 남성 단수 명사 앞에서 -o가 떨어져요: el **primer** piso, el **tercer** día
- 11 이상은 보통 기수로 말해요: el piso doce (12층), el siglo veintiuno (21세기)
- 스페인의 primer piso는 한국식 2층이에요. 땅과 같은 높이는 planta baja(0층)라고 해요.

## 자주 하는 실수
- ✗ ciento euros → ✓ **cien** euros (딱 100) / ✗ cien veinte → ✓ **ciento** veinte
- ✗ un mil → ✓ **mil** / ✗ un millón euros → ✓ un millón **de** euros
- ✗ el primero piso → ✓ el **primer** piso

## 확인 문제
?? 500유로는? :: quinientos euros
?? 1999년을 읽으면? :: mil novecientos noventa y nueve
?? '첫 번째 날'은? :: el primer día

## 요약
| 수 | 스페인어 | 주의 |
| 100 / 101 | cien / ciento uno | 딱 100만 cien |
| 200~900 | doscientos… novecientos | 여성 명사 앞 -as, 500 quinientos |
| 1000 / 2000 | mil / dos mil | un mil이라고 하지 않음 |
| 1,000,000 | un millón (de) | 뒤에 명사가 오면 de |
| 연도 | dos mil veinticinco | 통째로 읽기 |
| 서수 | primero, segundo, tercero… | 남성 단수 앞 primer, tercer |`,
items: `ciento|100 + 나머지 (101~199) [시엔또]|ciento veinte euros|120유로
doscientos|200 (여성 명사 앞 doscientas) [도스시엔또스]|Cuesta doscientos euros.|200유로예요.
quinientos|500 (여성 명사 앞 quinientas) [끼니엔또스]|quinientas personas|500명
setecientos|700 [세떼시엔또스]|setecientos euros|700유로
novecientos|900 [노베시엔또스]|novecientos kilómetros|900킬로미터
mil|1000 [밀]|dos mil euros|2000유로
millón|백만 (뒤에 명사가 오면 de) [미욘]|un millón de personas|백만 명
persona|사람 [뻬르소나]|doscientas personas|200명
primero|첫째의 (남성 단수 명사 앞 primer) [쁘리메로]|el primer día|첫날
segundo|둘째의 [세군도]|la segunda calle|두 번째 거리
tercero|셋째의 (남성 단수 명사 앞 tercer) [떼르세로]|el tercer piso|3층 (스페인식)
piso|층; 아파트 (스페인) [삐소]|Vivo en el primer piso.|저는 스페인식 1층에 살아요.
vez|번, 회 [베스]|la primera vez|처음 (첫 번째)`,
ex: `Cuesta doscientos euros.|200유로예요.|남성 명사 앞 -os
Hay doscientas personas.|200명이 있어요.|여성 명사 앞 -as
Son cien euros.|100유로예요.|딱 100은 cien
Son ciento veinte euros.|120유로예요.|101부터는 ciento
Quinientos euros es mucho dinero.|500유로는 큰돈이에요.|500 = quinientos
Madrid tiene más de tres millones de habitantes.|마드리드 인구는 300만 명이 넘어요.|millón + de (más de = ~ 이상, habitantes = 주민)
Nací en mil novecientos noventa y nueve.|저는 1999년에 태어났어요.|nací(태어났다)는 통째로
Estamos en dos mil veinticinco.|지금은 2025년이에요.|
Es la primera vez.|처음이에요.|여성 명사 앞 primera
Vivo en el tercer piso.|저는 (스페인식) 3층에 살아요.|남성 단수 앞 tercer
El primer día es difícil.|첫날은 어려워요.|primero → primer
Es la segunda calle a la derecha.|오른쪽 두 번째 거리예요.|a la derecha = 오른쪽에`,
quiz: `'500유로'는?|quinientos euros|cincocientos euros|quinientas euros|cinco cientos euros >> 500은 따로 외우는 quinientos.
딱 100유로는?|cien euros|ciento euros|un cien euros|cientos euros >> 정확히 100이면 cien.
'200명'(personas)은?|doscientas personas|doscientos personas|dos cientas personas|doscienta personas >> 여성 명사 앞 -as.
'2000'은?|dos mil|dos miles|dosmil|un dos mil >> mil은 복수형 없이 그대로.
'첫날'은?|el primer día|el primero día|la primera día|el uno día >> 남성 단수 명사 앞 primero → primer.
'백만 명'은?|un millón de personas|un millón personas|mil millón personas|un millones de personas >> millón 뒤에 명사가 오면 de.` },

{ id: 'g29c', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 185, title: '시간의 전치사: desde·hasta, antes de, después de, desde hace', sub: 'de nueve a cinco · antes de comer · Estudio español desde hace un año.', body: `
## 이 과에서 할 수 있게 되는 말
- **Trabajo de nueve a cinco.** [데 누**에**베 아 **신**꼬] — 9시부터 5시까지 일해요.
- **Me lavo las manos antes de comer.** [**안**떼스 데] — 먹기 전에 손을 씻어요.
- **Estudio español desde hace un año.** [**데**스데 **아**세] — 1년째 스페인어를 공부하고 있어요.

시각과 날짜를 배웠으니, 이제 '~부터, ~까지, ~ 전에, ~ 후에'처럼 시간의 범위와 순서를 말해요. 한국어 조사와 비슷하지만 스페인어는 명사 앞에 와요.

## 왜 한국어와 거꾸로일까요
한국어는 '9시**부터**'처럼 조사가 뒤에 오지만, 스페인어 전치사는 **앞에** 와요: **desde** las nueve. 뜻은 그대로이고 자리만 바뀌어요.

## 규칙 1: 시작과 끝
- **de** A **a** B — A부터 B까지: **de** nueve **a** cinco, **de** lunes **a** viernes
- **desde** A **hasta** B — A부터 B까지 (시작점·끝점을 더 강조): **desde** las nueve **hasta** las cinco
- **hasta** — ~까지: **Hasta** mañana. (내일까지 = 내일 봐요) Trabajo **hasta** las siete.
- 시각에는 관사가 붙어요: desde **las** nueve, hasta **la** una. 다만 de nueve a cinco처럼 de… a…는 관사 없이도 자주 써요.

## 규칙 2: 앞과 뒤 — antes de, después de
- **antes de** + 명사/원형 = ~ 전에: **antes de** la clase, **antes de** comer
- **después de** + 명사/원형 = ~ 후에: **después de** la cena, **después de** trabajar
- 전치사 뒤의 동사는 언제나 **원형**이에요. ✗ antes de como
- **dentro de** + 기간 = (지금부터) ~ 후에: Vuelvo **dentro de** una hora. (한 시간 후에 돌아올게요.)

## 규칙 3: desde hace + 기간 = ~째 (지금도 계속)
- Estudio español **desde hace** un año. — 1년째 스페인어를 공부하고 있어요.
- Vivo aquí **desde hace** tres meses. — 석 달째 여기 살고 있어요.
- 지금도 계속되는 일이라 동사는 **현재형**이에요. 영어 I have been studying처럼 다른 시제를 쓰지 않아요.
- 시작한 때를 말할 때는 desde만: Vivo aquí **desde** 2020. (2020년부터 여기 살아요.)
- 참고: hace + 기간(~ 전에)은 과거형과 함께 쓰니 '과거' 단원에서 배워요.

## 자주 하는 실수
- ✗ antes de como → ✓ antes de **comer** (전치사 뒤는 원형)
- ✗ Estoy estudiando español desde hace un año(틀리지는 않지만 어색) → ✓ **Estudio** español desde hace un año
- 한국어 순서대로 ✗ las nueve desde → ✓ desde las nueve

## 확인 문제
?? '월요일부터 금요일까지'를 스페인어로? :: de lunes a viernes
?? '자기 전에 책을 읽어요'는? :: Leo antes de dormir.
?? '2년째 마드리드에 살고 있어요'는? :: Vivo en Madrid desde hace dos años.

## 요약
| 하고 싶은 말 | 스페인어 | 예 |
| A부터 B까지 | de A a B / desde A hasta B | de nueve a cinco |
| ~까지 | hasta | hasta las siete |
| ~ 전에 / ~ 후에 | antes de / después de + 명사·원형 | antes de comer |
| (지금부터) ~ 후에 | dentro de + 기간 | dentro de una hora |
| ~째 (지금도) | 현재형 + desde hace + 기간 | Vivo aquí desde hace un año. |
| ~부터 (시작한 때) | desde + 때 | desde 2020 |`,
items: `desde|~부터 [데스데]|desde las nueve|9시부터
hasta|~까지 [아스따]|Trabajo hasta las siete.|7시까지 일해요.
antes de|~ 전에 [안떼스 데]|antes de comer|먹기 전에
después de|~ 후에 [데스뿌에스 데]|después de trabajar|일한 후에
dentro de|(지금부터) ~ 후에 [덴뜨로 데]|Vuelvo dentro de una hora.|한 시간 후에 돌아올게요.
desde hace|~째, ~ 전부터 (지금까지) [데스데 아세]|Vivo aquí desde hace un año.|1년째 여기 살고 있어요.
de… a…|~부터 ~까지 [데… 아…]|de lunes a viernes|월요일부터 금요일까지
mes|달, 개월 [메스]|desde hace tres meses|석 달째`,
ex: `Trabajo de nueve a cinco.|9시부터 5시까지 일해요.|de A a B
La tienda abre de lunes a sábado.|그 가게는 월요일부터 토요일까지 문을 열어요.|
Estoy en la oficina desde las ocho hasta las seis.|8시부터 6시까지 사무실에 있어요.|desde A hasta B
Hasta mañana.|내일 봐요.|hasta = ~까지
Me lavo las manos antes de comer.|먹기 전에 손을 씻어요.|전치사 뒤는 원형
Antes de la clase tomo un café.|수업 전에 커피를 마셔요.|antes de + 명사
Después de trabajar voy al gimnasio.|일 끝나고 헬스장에 가요.|gimnasio = 헬스장
Vuelvo dentro de una hora.|한 시간 후에 돌아올게요.|dentro de + 기간
Estudio español desde hace un año.|1년째 스페인어를 공부하고 있어요.|지금도 계속 → 현재형
Vivo en Madrid desde hace tres meses.|석 달째 마드리드에 살고 있어요.|
Vivo aquí desde 2020.|2020년부터 여기 살아요.|시작한 때는 desde만
¿Desde cuándo estudias español?|언제부터 스페인어를 공부해?|desde cuándo = 언제부터`,
quiz: `'9시부터 5시까지'는?|de nueve a cinco|de nueve hasta a cinco|desde nueve a las cinco de|a nueve de cinco >> de A a B.
'먹기 전에'는?|antes de comer|antes de como|antes comer|antes que comer >> 전치사 뒤의 동사는 원형.
'1년째 스페인어를 공부하고 있어요'는?|Estudio español desde hace un año.|Estudié español hace un año.|Estudio español hace desde un año.|Estudio español de un año. >> 지금도 계속되는 일은 현재형 + desde hace.
'한 시간 후에 돌아올게요'는?|Vuelvo dentro de una hora.|Vuelvo antes de una hora.|Vuelvo desde una hora.|Vuelvo hasta una hora. >> 지금부터 ~ 후에 = dentro de.
빈칸에 알맞은 말은? Trabajo ___ las siete. (7시까지)|hasta|desde|antes|dentro >> hasta = ~까지.` },
]);
