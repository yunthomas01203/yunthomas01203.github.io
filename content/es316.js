/* 스페인어 316 — 초급 재설계 ⑪: 전치사 a·en·de와 사람 앞의 a · 위치 표현과 전치사 뒤 대명사 · 시각 */
LL.replace('es', [
{ id: 'g29', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 180, title: '전치사 ① a·en·de: 어디로, 어디에, 어디서 — 그리고 사람 앞의 a', sub: 'Voy a la playa. · Estoy en la playa. · Veo a Ana.', body: `
## 이 과에서 할 수 있게 되는 말
- **Voy a la oficina. / Estoy en la oficina.** [오피**시**나] — 사무실에 가요. / 사무실에 있어요.
- **un vaso de agua** [운 **바**소 데 **아**구아] — 물 한 잔
- **Espero a mi hermana.** [에스**뻬**로 아 미 에르**마**나] — 여동생을 기다려요.

지금까지 Voy **a** Madrid, Estoy **en** casa, Soy **de** Corea처럼 a·en·de를 써 왔어요. 오늘은 이 세 전치사를 정리하고, 한국어에 없는 '사람 앞의 a'를 배워요.

## 왜 헷갈릴까요: 한국어 '~에'가 둘로 갈라져요
- '사무실**에** 가요' → Voy **a** la oficina. (가는 곳)
- '사무실**에** 있어요' → Estoy **en** la oficina. (있는 곳)
- 한국어는 둘 다 '~에'지만 스페인어는 움직임의 도착점이면 **a**, 머무는 곳이면 **en**이에요.

## 규칙 1: a = 가는 곳, en = 있는 곳
- **a**: Voy **a** la playa. Llego **a** casa. Vamos **al** cine. (a + el = al)
- **en**: Estoy **en** la playa. Vivo **en** Seúl. Trabajo **en** un banco.
- en은 '~안에'와 '~위에'를 모두 나타내요: **en** la mesa(탁자 위에), **en** la caja(상자 안에).

## 규칙 2: de = 출신·출발점·소유, 그리고 '무엇의'
- 출신·출발점: Soy **de** Corea. Vengo **del** trabajo.
- 소유: el coche **de** mi padre
- 종류·내용·재료: una clase **de** español(스페인어 수업), un vaso **de** agua(물 한 잔), una taza **de** café(커피 한 잔), una mesa **de** madera [마**데**라](나무 탁자)
- 한국어 '스페인어 수업', 영어 coffee cup처럼 명사를 나란히 놓지 않고, **명사 + de + 명사**로 순서를 바꿔 이어요.

## 규칙 3: 사람 앞의 a
'~을/를' 자리(**직접 목적어**)에 **정해진 사람**이 오면 그 앞에 a를 붙여요. 한국어·영어에 없는 규칙이라 자주 빠뜨려요.
- Veo **a** Ana. (아나를 봐요) / Veo la tele. (텔레비전을 봐요 — 사물에는 없음)
- Espero **a** mi hermana. (여동생을 기다려요) / Espero el autobús. (버스를 기다려요)
- Visito **a** mis abuelos. (조부모님을 찾아뵈어요) / Visito Madrid. (마드리드를 방문해요)
- ¿**A** quién buscas? (누구를 찾아?) / No conozco **a** nadie. (아무도 몰라요)
- 이 a는 '~에게'가 아니라 '이것은 사람이다'라는 표시예요. 한국어로 옮기지 않아요.

## 자주 하는 실수
- ✗ Voy en la playa → ✓ Voy **a** la playa / ✗ Estoy a casa → ✓ Estoy **en** casa
- ✗ Veo Ana → ✓ Veo **a** Ana
- 영어식 순서: ✗ español clase → ✓ clase **de** español

## 확인 문제
?? '은행에 가요'와 '은행에 있어요'를 스페인어로? :: Voy al banco. / Estoy en el banco.
?? '커피 한 잔'은? :: una taza de café
?? '나는 마리아를 찾고 있어요'(buscar)는? :: Busco a María.

## 요약
| 전치사 | 쓰임 | 예 |
| a | 가는 곳 (a + el = al) | Voy a la playa. |
| en | 있는 곳 (안에, 위에) | Estoy en la playa. |
| de | 출신·출발점 (de + el = del) | Soy de Corea. |
| de | 소유 | el coche de mi padre |
| de | 종류·내용·재료 | clase de español, vaso de agua |
| a | 정해진 사람인 직접 목적어 앞 | Veo a Ana. / Veo la tele. |`,
items: `oficina|사무실 [오피시나]|Estoy en la oficina.|사무실에 있어요.
vaso|(유리)잔, 컵 [바소]|un vaso de agua|물 한 잔
taza|(손잡이 있는) 잔 [따사]|una taza de café|커피 한 잔
madera|나무 (재료) [마데라]|una mesa de madera|나무 탁자
caja|상자 [까하]|Está en la caja.|상자 안에 있어요.
esperar|기다리다 [에스뻬라르]|Espero a mi hermana.|여동생을 기다려요.
buscar|찾다 [부스까르]|¿A quién buscas?|누구를 찾아?
visitar|방문하다, 찾아뵙다 [비시따르]|Visito a mis abuelos.|조부모님을 찾아뵈어요.
abuelos|조부모님 [아부엘로스]|Visito a mis abuelos.|조부모님을 찾아뵈어요.
clase de español|스페인어 수업 [끌라세 데 에스빠뇰]|Tengo clase de español.|스페인어 수업이 있어요.`,
ex: `Voy a la oficina.|사무실에 가요.|가는 곳 → a
Estoy en la oficina.|사무실에 있어요.|있는 곳 → en
Llego a casa a las siete.|7시에 집에 도착해요.|llegar a = ~에 도착하다
Las llaves están en la caja.|열쇠는 상자 안에 있어요.|en = 안에
Un vaso de agua, por favor.|물 한 잔 주세요.|명사 + de + 명사
Tengo clase de español hoy.|오늘 스페인어 수업이 있어요.|
Es una mesa de madera.|나무 탁자예요.|재료
Veo a Ana.|아나를 봐요.|정해진 사람 앞의 a
Veo la tele.|텔레비전을 봐요.|사물 앞에는 a 없음
Espero a mi hermana.|여동생을 기다려요.|
Espero el autobús.|버스를 기다려요.|
¿A quién buscas? — Busco a Miguel.|누구를 찾아? — 미겔을 찾아.|
Visito a mis abuelos los domingos.|일요일마다 조부모님을 찾아뵈어요.|`,
quiz: `'해변에 가요'는?|Voy a la playa.|Voy en la playa.|Voy de la playa.|Voy la playa. >> 가는 곳은 a.
'해변에 있어요'는?|Estoy en la playa.|Estoy a la playa.|Estoy de la playa.|Estoy al playa. >> 있는 곳은 en.
'커피 한 잔'은?|una taza de café|una café taza|una taza café|una taza en café >> 명사 + de + 명사.
'아나를 기다려요'는?|Espero a Ana.|Espero Ana.|Espero de Ana.|Espero en Ana. >> 정해진 사람이 목적어면 a.
a가 필요 없는 문장은?|Busco un taxi.|Busco ___ mi hermano.|Veo ___ Miguel.|Espero ___ mi madre. >> 사물(택시)에는 사람 앞의 a를 쓰지 않아요.` },

{ id: 'g24', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 182, title: '시각: ¿Qué hora es? — Son las dos y media.', sub: 'es la una / son las dos · y·menos · ¿A qué hora…? — A las ocho.', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Qué hora es? — Son las dos y media.** [께 **오**라 에스 — 손 라스 **도**스 이 **메**디아] — 몇 시예요? — 2시 반이에요.
- **Es la una.** [에스 라 **우**나] — 1시예요.
- **¿A qué hora empieza? — A las ocho.** — 몇 시에 시작해요? — 8시에요.

숫자와 ser를 배웠으니 시각을 말할 수 있어요. 앞에서 '7시에 일어나요(a las siete)'처럼 미리 써 본 표현의 원리를 오늘 정리해요.

## 왜 las일까요
'2시'는 직역하면 '그 두 시간(las dos horas)'이에요. hora(시간)가 여성 명사라서 **la·las**를 붙이고, 줄여서 horas를 빼요.
- 1시는 하나라서 **Es la una**, 2시부터는 여럿이라서 **Son las dos**. 값을 말할 때 1유로는 es, 2유로부터 son이었던 것과 같아요.

## 규칙 1: 몇 시예요? — Es la una / Son las + 숫자
- **Es la** una. — 1시예요.
- **Son las** dos / tres / diez. — 2시 / 3시 / 10시예요.
- 정각: Son las tres **en punto** [엔 **뿐**또].
- 낮 12시는 **mediodía** [메디오**디**아], 밤 12시는 **medianoche** [메디아**노**체]로도 말해요.

## 규칙 2: 분은 y(더하기), menos(빼기)
- **y** + 분: Son las dos **y** diez. (2시 10분)
- **y cuarto** [꾸**아**르또] 15분, **y media** 30분: Son las dos **y cuarto**. / Son las dos **y media**.
- 30분이 넘으면 다음 시각에서 **menos**: Son las tres **menos** diez. (3시 10분 전 = 2시 50분) / Son las tres **menos cuarto**. (2시 45분)
- 중남미 여러 나라에서는 '~분 전'을 para로도 말해요: Son diez **para** las tres. 디지털시계처럼 Son las dos y cincuenta라고 해도 통해요.

## 규칙 3: 몇 시에? — A la una / A las + 숫자
- ¿**A qué hora** empieza la clase? — **A las** ocho. (몇 시에 수업이 시작해요? — 8시에요.)
- 오전·오후는 뒤에 붙여요: a las ocho **de la mañana** (오전 8시), a las cinco **de la tarde** (오후 5시), a las diez **de la noche** (밤 10시)
- 기차 시간표 같은 공식 일정은 24시간제를 써요: a las **quince** treinta (15시 30분)

## 자주 하는 실수
- ✗ Son la una → ✓ **Es** la una / ✗ Es las dos → ✓ **Son** las dos
- 관사 빠뜨리기: ✗ Son dos → ✓ Son **las** dos / ✗ A ocho → ✓ **A las** ocho

## 확인 문제
?? 4시 15분은? :: Son las cuatro y cuarto.
?? 6시 40분을 menos로 말하면? :: Son las siete menos veinte.
?? '몇 시에 도착해?'는? :: ¿A qué hora llegas?

## 요약
| 하고 싶은 말 | 스페인어 |
| 몇 시예요? | ¿Qué hora es? |
| 1시 / 2시 | Es la una. / Son las dos. |
| 2시 15분 / 2시 반 | Son las dos y cuarto. / Son las dos y media. |
| 2시 45분 | Son las tres menos cuarto. |
| 몇 시에? — 8시에 | ¿A qué hora…? — A las ocho. |
| 오전 / 오후 / 밤 | de la mañana / de la tarde / de la noche |`,
items: `hora|시간, 시 [오라]|¿Qué hora es?|몇 시예요?
¿qué hora es?|몇 시예요? [께 오라 에스]|¿Qué hora es? — Son las tres.|몇 시예요? — 3시예요.
¿a qué hora?|몇 시에? [아 께 오라]|¿A qué hora llegas?|몇 시에 도착해?
y cuarto|15분 [이 꾸아르또]|Son las dos y cuarto.|2시 15분이에요.
y media|30분, 반 [이 메디아]|Son las dos y media.|2시 반이에요.
menos cuarto|15분 전 [메노스 꾸아르또]|Son las tres menos cuarto.|2시 45분이에요.
en punto|정각 [엔 뿐또]|Son las tres en punto.|3시 정각이에요.
mediodía|정오, 낮 12시 [메디오디아]|Comemos a mediodía.|우리는 정오에 점심을 먹어요.
medianoche|자정, 밤 12시 [메디아노체]|Me acuesto a medianoche.|밤 12시에 자요.
de la mañana|오전의 [데 라 마냐나]|a las ocho de la mañana|오전 8시에
de la tarde|오후의 [데 라 따르데]|a las cinco de la tarde|오후 5시에
de la noche|밤의 [데 라 노체]|a las diez de la noche|밤 10시에`,
ex: `¿Qué hora es? — Son las dos y media.|몇 시예요? — 2시 반이에요.|2시부터는 son las
Es la una.|1시예요.|1시만 es la
Son las tres en punto.|3시 정각이에요.|
Son las cuatro y cuarto.|4시 15분이에요.|y cuarto = 15분
Son las siete menos veinte.|6시 40분이에요.|menos = ~분 전
Son las tres menos cuarto.|2시 45분이에요.|
¿A qué hora empieza la clase? — A las ocho.|수업은 몇 시에 시작해요? — 8시에요.|a las + 숫자
Me levanto a las siete de la mañana.|아침 7시에 일어나요.|
Ceno a las nueve de la noche.|밤 9시에 저녁을 먹어요.|스페인의 저녁 식사는 늦어요
El tren sale a las quince treinta.|기차는 15시 30분에 출발해요.|시간표는 24시간제
Son diez para las tres.|3시 10분 전이에요.|중남미식 표현
¿A qué hora llegas? — A la una.|몇 시에 도착해? — 1시에.|a la una`,
quiz: `'1시예요'는?|Es la una.|Son la una.|Es una.|Son las una. >> 1시만 es la una.
'3시 반이에요'는?|Son las tres y media.|Es las tres y media.|Son tres y media las.|Son las tres media. >> 2시부터는 son las, 30분은 y media.
2시 45분을 스페인식으로 말하면?|Son las tres menos cuarto.|Son las dos menos cuarto.|Son las tres y cuarto.|Es la tres menos cuarto. >> 다음 시각(3시)에서 15분을 빼요.
'몇 시에 시작해요?'는?|¿A qué hora empieza?|¿Qué hora empieza?|¿A qué horas empieza?|¿Cuándo hora empieza? >> 몇 시에 = ¿A qué hora?
'오후 5시에'는?|a las cinco de la tarde|a las cinco en la tarde|a cinco de la tarde|en las cinco de la tarde >> a las + 숫자 + de la tarde.` },
]);

LL.add('es', [
{ id: 'g29b', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 181, title: '전치사 ② 위치 표현과 "나와 함께": cerca de, al lado de, conmigo', sub: '어디에 있는지 자세히 — 그리고 전치사 뒤의 mí·ti', body: `
## 이 과에서 할 수 있게 되는 말
- **El banco está al lado del hotel.** [알 **라**도 델 오**뗄**] — 은행은 호텔 옆에 있어요.
- **¿Vienes conmigo?** [꼰**미**고] — 나랑 같이 갈래?
- **Este regalo es para ti.** [**빠**라 **띠**] — 이 선물은 너 주려는 거야.

앞 과에서 en(~에)으로 위치를 말했어요. 오늘은 '옆에, 앞에, 뒤에'처럼 위치를 자세히 말하는 표현과, 전치사 뒤에서 모양이 바뀌는 대명사를 배워요.

## 왜 de가 붙을까요
'호텔 옆에'는 '호텔의 옆에'라고 말해요: al lado **de**l hotel. 그래서 위치 표현 대부분이 **de**로 끝나요. 뒤에 명사가 없으면 de도 빼요: Está **cerca**. / Está **cerca de** aquí.

## 규칙 1: 위치 표현
| 표현 | 뜻 |
| cerca de / lejos de [**레**호스] | ~에서 가까이 / ~에서 멀리 |
| al lado de | ~ 옆에 |
| delante de [델**란**떼] / detrás de [데뜨**라**스] | ~ 앞에 / ~ 뒤에 |
| encima de [엔**시**마] / debajo de [데**바**호] | ~ 위에 / ~ 아래에 |
| enfrente de [엔프**렌**떼] | ~ 맞은편에 |
| entre A y B | A와 B 사이에 |
- de + el = **del**: al lado **del** banco, cerca **del** parque
- La farmacia está **entre** el banco **y** el hotel. (약국은 은행과 호텔 사이에 있어요.)

## 규칙 2: 전치사 뒤의 대명사 — mí, ti
전치사(para, de, con, a 등) 뒤에서는 yo가 **mí**, tú가 **ti**로 바뀌어요. 나머지는 주어 모양 그대로예요.
- para **mí** (나를 위한), de **ti** (너의, 너에 대해), para **él**, con **ella**, para **nosotros**
- mí에는 부호가 있어요(mi '나의'와 구별). ti에는 없어요.
- **para** + 사람 = '~에게 줄, ~을 위한': Es **para** ti. (너 주려는 거야.)

## 규칙 3: con과 만나면 conmigo, contigo
- con + yo → **conmigo** (나와 함께) / con + tú → **contigo** (너와 함께)
- ¿Vienes **conmigo**? — Sí, voy **contigo**.
- 나머지는 그대로: con él, con ella, con usted, con nosotros
- sin(없이)도 같은 대명사: sin **ti** (너 없이)

## 자주 하는 실수
- ✗ con mí, ✗ con ti → ✓ **conmigo**, **contigo**
- ✗ para yo → ✓ para **mí** / ✗ al lado de el banco → ✓ al lado **del** banco

## 확인 문제
?? '약국은 은행 맞은편에 있어요'를 스페인어로? :: La farmacia está enfrente del banco.
?? '이건 나를 위한 거예요?'는? :: ¿Es para mí?
?? '너랑 같이 갈게'는? :: Voy contigo.

## 요약
| 하고 싶은 말 | 스페인어 |
| 가까이 / 멀리 | cerca de / lejos de |
| 옆 / 앞 / 뒤 | al lado de / delante de / detrás de |
| 위 / 아래 / 맞은편 | encima de / debajo de / enfrente de |
| A와 B 사이 | entre A y B |
| 전치사 뒤 나 / 너 | mí / ti (para mí, de ti) |
| 나와 / 너와 함께 | conmigo / contigo |`,
items: `cerca de|~에서 가까이 [세르까 데]|Vivo cerca del parque.|공원 근처에 살아요.
lejos de|~에서 멀리 [레호스 데]|Está lejos de aquí.|여기서 멀어요.
al lado de|~ 옆에 [알 라도 데]|El banco está al lado del hotel.|은행은 호텔 옆에 있어요.
delante de|~ 앞에 [델란떼 데]|Te espero delante del cine.|영화관 앞에서 기다릴게.
detrás de|~ 뒤에 [데뜨라스 데]|El parque está detrás de la iglesia.|공원은 성당 뒤에 있어요.
encima de|~ 위에 [엔시마 데]|Las llaves están encima de la mesa.|열쇠는 탁자 위에 있어요.
debajo de|~ 아래에 [데바호 데]|El gato está debajo de la cama.|고양이는 침대 밑에 있어요.
enfrente de|~ 맞은편에 [엔프렌떼 데]|La farmacia está enfrente del banco.|약국은 은행 맞은편에 있어요.
entre|~ 사이에 [엔뜨레]|entre el banco y el hotel|은행과 호텔 사이에
para|~을 위한, ~에게 줄 [빠라]|Es para ti.|너 주려는 거야.
conmigo|나와 함께 [꼰미고]|¿Vienes conmigo?|나랑 같이 갈래?
contigo|너와 함께 [꼰띠고]|Voy contigo.|너랑 같이 갈게.
regalo|선물 [ㄹ레갈로]|Este regalo es para ti.|이 선물은 너 주려는 거야.
iglesia|성당, 교회 [이글레시아]|Hay una iglesia en la plaza.|광장에 성당이 있어요.`,
ex: `El banco está al lado del hotel.|은행은 호텔 옆에 있어요.|de + el = del
La farmacia está entre el banco y el hotel.|약국은 은행과 호텔 사이에 있어요.|
Vivo cerca del parque.|공원 근처에 살아요.|
¿Está lejos? — No, está cerca.|멀어요? — 아니요, 가까워요.|뒤에 명사가 없으면 de도 빼요
Las llaves están encima de la mesa.|열쇠는 탁자 위에 있어요.|
El gato está debajo de la cama.|고양이는 침대 밑에 있어요.|
Te espero delante del cine.|영화관 앞에서 기다릴게.|te = 너를
La farmacia está enfrente del banco.|약국은 은행 맞은편에 있어요.|
Este regalo es para ti.|이 선물은 너 주려는 거야.|para + ti
¿Es para mí? — Sí, es para ti.|나 주는 거야? — 응, 너 주는 거야.|mí에는 부호
¿Vienes conmigo? — Sí, voy contigo.|나랑 같이 갈래? — 응, 같이 갈게.|conmigo, contigo
No quiero ir sin ti.|너 없이 가고 싶지 않아.|sin + ti`,
quiz: `'은행 옆에'는?|al lado del banco|al lado de el banco|al lado banco|en lado del banco >> de + el = del.
'나랑 같이 갈래?'는?|¿Vienes conmigo?|¿Vienes con mí?|¿Vienes con yo?|¿Vienes contigo? >> con + yo = conmigo.
'이건 너를 위한 거야'는?|Es para ti.|Es para tú.|Es para te.|Es para tí. >> 전치사 뒤 tú → ti (부호 없음).
'열쇠는 탁자 위에 있어요'에 알맞은 표현은?|encima de la mesa|debajo de la mesa|detrás de la mesa|lejos de la mesa >> encima de = ~ 위에.
'은행과 호텔 사이에'는?|entre el banco y el hotel|entre el banco con el hotel|entre del banco y hotel|en medio banco hotel >> entre A y B.` },
]);
