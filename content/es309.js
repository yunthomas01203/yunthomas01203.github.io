/* 스페인어 309 — 초급 재설계 ④: hay와 estar · tener ① 가지다·나이 · tener ② 몸의 느낌 */
LL.replace('es', [
{ id: 'g22', lv: 2, t: 'grammar', u: '② ser·estar·hay·tener', o: 123, title: 'hay와 estar: "있어요?"와 "어디 있어요?"', sub: '처음 꺼내는 것은 hay, 이미 정해진 것의 자리는 estar', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Hay un supermercado cerca?** [수뻬르메르**까**도] — 근처에 슈퍼마켓 있어요?
- **Sí, hay uno. Está en la plaza.** — 네, 하나 있어요. 광장에 있어요.
- **Hay muchos turistas.** [**무**초스 뚜**리**스따스] — 관광객이 많아요.

입문 단계에서 hay(있다)와 estar(어디에 있다)를 따로 배웠어요. 한국어로는 둘 다 '있어요'라서 섞어 쓰기 쉬워요. 오늘은 둘을 나란히 놓고 고르는 법을 배워요.

## 왜 '있다'가 둘일까요
- **hay**는 '그런 것이 존재하느냐'를 말해요. 듣는 사람이 아직 모르는 것을 처음 꺼낼 때 써요.
- **estar**는 '이미 정해진 그것이 어디에 있느냐'를 말해요.
- 한국어로 바꾸면 hay는 '~이 있어요', estar는 '~은 …에 있어요'에 가까워요. 조사 '이/가'와 '은/는'의 차이와 비슷하죠.

## 규칙 1: hay + 정해지지 않은 것
hay 뒤에는 이런 말이 와요.
- un·una·unos·unas: **Hay** un museo [무**세**오] aquí.
- 숫자: **Hay** dos parques [**빠**르께스].
- **mucho·poco**(많은·적은): **Hay** muchos turistas. **Hay** poca gente.
- 관사 없는 명사: **Hay** leche. No **hay** problema.
- mucho도 형용사처럼 성·수를 맞춰요: much**o** tiempo, much**a** gente, much**os** turistas, much**as** tiendas.

## 규칙 2: estar + 이미 정해진 것
estar의 주어는 이런 말이에요.
- el·la·los·las: **El** museo **está** en el centro [**센**뜨로].
- 이름: Ana **está** en casa.
- 소유사·지시사: **Mi** casa **está** cerca. **Este** hotel **está** en la plaza.
- ✗ Hay el museo. / ✗ Un museo está aquí. (처음 꺼내는 것은 hay로 말해요.)

## 규칙 3: 대화는 hay로 시작해서 estar로 이어져요
- ¿**Hay** una farmacia por aquí [뽀르 아**끼**]? — Sí, **hay** una. **Está** en la calle Mayor.
- 처음에는 '있느냐'를 묻고(hay), 있다는 것이 정해지면 '어디에'를 말해요(está).

## 자주 하는 실수
- ✗ ¿Dónde hay el baño? → ✓ ¿Dónde **está** el baño? (정해진 화장실의 위치)
- ✗ Hay mucho turistas → ✓ Hay much**os** turistas (mucho도 명사에 맞춰요)

## 확인 문제
?? '근처에 공원이 있어요?'를 스페인어로? :: ¿Hay un parque cerca?
?? '그 박물관은 시내에 있어요'는? :: El museo está en el centro.
?? '사람이 많아요'는? :: Hay mucha gente.

## 요약
| | hay | estar |
| 묻는 것 | 있는가, 없는가 | 어디에 있는가 |
| 대상 | 처음 꺼내는 것 | 이미 정해진 것 |
| 함께 오는 말 | un·una, 숫자, mucho, 관사 없음 | el·la, 이름, mi, este |
| 모양 | 언제나 hay | está, están… |
| 예 | Hay un museo aquí. | El museo está en el centro. |`,
items: `supermercado|슈퍼마켓 [수뻬르메르까도]|¿Hay un supermercado cerca?|근처에 슈퍼마켓 있어요?
museo|박물관, 미술관 [무세오]|El museo está en el centro.|그 박물관은 시내에 있어요.
parque|공원 [빠르께]|Hay dos parques aquí.|여기 공원이 두 개 있어요.
centro|시내, 중심 [센뜨로]|Estamos en el centro.|우리는 시내에 있어요.
turista|관광객 (남녀 같음) [뚜리스따]|Hay muchos turistas.|관광객이 많아요.
gente|사람들 (여성 단수 명사) [헨떼]|Hay mucha gente.|사람이 많아요.
mucho|많은 (mucha, muchos, muchas) [무초]|Hay mucho tiempo.|시간이 많아요.
poco|적은, 조금 (poca, pocos, pocas) [뽀꼬]|Hay poca gente.|사람이 적어요.
tiempo|시간; 날씨 [띠엠뽀]|No hay tiempo.|시간이 없어요.
por aquí|이 근처에 [뽀르 아끼]|¿Hay un banco por aquí?|이 근처에 은행 있어요?
parada|정류장 [빠라다]|¿Dónde está la parada?|정류장이 어디 있어요?
metro|지하철 [메뜨로]|¿Hay metro aquí?|여기 지하철 있어요?`,
ex: `¿Hay un supermercado cerca? — Sí, hay uno.|근처에 슈퍼마켓 있어요? — 네, 하나 있어요.|처음 꺼내는 것은 hay
El supermercado está en la plaza.|그 슈퍼마켓은 광장에 있어요.|정해진 것의 위치는 estar
Hay un museo aquí.|여기 박물관이 하나 있어요.|
El museo está en el centro.|그 박물관은 시내에 있어요.|
Hay muchos turistas en Madrid.|마드리드에는 관광객이 많아요.|muchos: 남성 복수
Hay mucha gente en la calle.|거리에 사람이 많아요.|gente는 여성 단수
Hay poca gente hoy.|오늘은 사람이 적어요.|
¿Hay una farmacia por aquí? — Sí, está en la calle Mayor.|이 근처에 약국 있어요? — 네, 마요르 거리에 있어요.|hay로 묻고 está로 대답
¿Dónde está el baño?|화장실이 어디 있어요?|정해진 것 → está
Mi casa está cerca de aquí.|우리 집은 여기서 가까워요.|소유사가 붙으면 estar
No hay problema.|문제없어요.|관사 없는 명사
¿Dónde está la parada del metro?|지하철 정류장은 어디 있어요?|del = de + el (전치사 과에서 자세히)`,
quiz: `'근처에 공원이 있어요?'는?|¿Hay un parque cerca?|¿Está un parque cerca?|¿Hay el parque cerca?|¿Es un parque cerca? >> 있는지 없는지는 hay + un.
'그 박물관은 시내에 있어요'는?|El museo está en el centro.|Hay el museo en el centro.|El museo es en el centro.|El museo hay en el centro. >> 정해진 것의 위치는 estar.
빈칸에 알맞은 말은? Hay ___ turistas.|muchos|mucho|muchas|mucha >> turistas(남성 복수)에 맞춰요.
빈칸에 알맞은 말은? ¿Dónde ___ mi libro?|está|hay|es|son >> 소유사가 붙은 정해진 것의 위치.
'사람이 많아요'는?|Hay mucha gente.|Hay mucho gente.|Está mucha gente.|Hay muchas gente. >> gente는 여성 단수.` },
]);

LL.add('es', [
{ id: 'g22b', lv: 2, t: 'grammar', u: '② ser·estar·hay·tener', o: 124, title: 'tener ① "가지고 있어요": 가족·물건·나이', sub: 'tengo, tienes, tiene, tenemos, tenéis, tienen', body: `
## 이 과에서 할 수 있게 되는 말
- **Tengo dos hermanos.** [**뗑**고 **도**스 에르**마**노스] — 형제가 둘 있어요.
- **¿Tienes coche? — No, no tengo coche.** [띠**에**네스] — 차 있어? — 아니, 없어.
- **¿Cuántos años tienes? — Tengo veinte años.** — 몇 살이야? — 스무 살이야.

앞 과까지 hay로 '~이 있어요'를 말했어요. 오늘은 '내가 ~을 가지고 있어요'를 뜻하는 **tener** [떼**네**르]를 배워요. 한국어로는 둘 다 '있어요'지만, 스페인어는 '어디에 존재하는지'(hay)와 '누가 가졌는지'(tener)를 나눠요.

## 왜 tener일까요
- 한국어: 저는 형제가 둘 **있어요**. → 스페인어: (나는) 형제 둘을 **가지고 있어요**. Tengo dos hermanos.
- 가족, 물건, 시간, 나이까지 '가진 것'으로 말해요.
- Hay un perro en la casa. (집에 개가 있어요 — 존재) / Tengo un perro. (나는 개를 키워요 — 소유)

## 규칙 1: tener의 여섯 모양
| 주어 | tener |
| yo | **tengo** [**뗑**고] |
| tú | **tienes** [띠**에**네스] |
| él, ella, usted | **tiene** [띠**에**네] |
| nosotros | **tenemos** [떼**네**모스] |
| vosotros | **tenéis** [떼**네**이스] |
| ellos, ustedes | **tienen** [띠**에**넨] |
- tener는 불규칙이라 통째로 외워요. yo의 -go, 그리고 e가 ie로 바뀌는 무늬는 '동사의 현재형' 단원에서 다른 동사와 함께 다시 만나요. 나머지(tenemos, tenéis)는 원형 그대로예요.

## 규칙 2: 가족·물건·시간
- **Tengo** un perro y dos gatos. / **Tenemos** dos hijos.
- ¿**Tienes** hermanos? — Sí, **tengo** una hermana.
- **No tengo** coche. — 부정문에서 막연한 하나는 관사를 빼는 일이 많아요.
- ¿**Tienes** tiempo? — 시간 있어?

## 규칙 3: 나이는 tener + 숫자 + años
- ¿Cuántos **años** tienes? — **Tengo** veinte **años**. (직역: 스무 해를 가지고 있어요)
- ¿Cuántos años **tiene** usted? — 연세가 어떻게 되세요?
- ✗ Soy veinte años. 영어 I am twenty의 영향으로 ser를 쓰지 않도록 주의하세요.

## 자주 하는 실수
- ✗ Soy veinticinco años → ✓ **Tengo** veinticinco años.
- ✗ Yo tieno → ✓ Yo **tengo**. / ✗ Nosotros tienemos → ✓ **tenemos** (우리·너희는 e 그대로)

## 확인 문제
?? '여동생이 하나 있어요'를 스페인어로? :: Tengo una hermana.
?? 친구에게 '몇 살이야?'라고 물으면? :: ¿Cuántos años tienes?
?? '우리는 차가 없어요'는? :: No tenemos coche.

## 요약
| 주어 | tener | 예 |
| yo / tú | tengo / tienes | Tengo un perro. ¿Tienes tiempo? |
| él, ella, usted | tiene | Tiene dos hijos. |
| nosotros / vosotros | tenemos / tenéis | Tenemos coche. |
| ellos, ustedes | tienen | Tienen una casa grande. |
| 나이 | tener + 숫자 + años | Tengo veinte años. |
| 존재 vs 소유 | Hay un perro aquí. / Tengo un perro. | |`,
items: `tener|가지다, 가지고 있다 [떼네르]
tengo|(나는) 가지고 있어요 [뗑고]|Tengo dos hermanos.|형제가 둘 있어요.
tienes|(너는) 가지고 있어 [띠에네스]|¿Tienes coche?|차 있어?
tiene|(그·그녀·당신은) 가지고 있어요 [띠에네]|Ana tiene un perro.|아나는 개를 키워요.
tenemos|(우리는) 가지고 있어요 [떼네모스]|Tenemos dos hijos.|우리는 아이가 둘이에요.
tenéis|(너희는) 가지고 있어 (스페인) [떼네이스]|¿Tenéis tiempo?|너희 시간 있어?
tienen|(그들·여러분은) 가지고 있어요 [띠에넨]|Tienen una casa grande.|그들은 큰 집이 있어요.
año|해, 살 (나이) [아뇨]|Tengo veinte años.|스무 살이에요.
¿cuántos años tienes?|몇 살이야? [꾸안또스 아뇨스 띠에네스]|¿Cuántos años tienes? — Tengo treinta.|몇 살이야? — 서른이야.
hermanos|형제자매 [에르마노스]|¿Tienes hermanos?|형제 있어?`,
ex: `Tengo dos hermanos.|형제가 둘 있어요.|[뗑고 도스 에르마노스]
¿Tienes coche? — No, no tengo coche.|차 있어? — 아니, 없어.|부정문에서는 관사를 빼는 일이 많아요
Ana tiene un perro y dos gatos.|아나는 개 한 마리와 고양이 두 마리를 키워요.|tiene = 그·그녀
Tenemos dos hijos.|우리는 아이가 둘이에요.|nosotros = tenemos
¿Tenéis tiempo hoy?|너희 오늘 시간 있어?|스페인: vosotros = tenéis
Mis padres tienen una casa grande.|우리 부모님은 큰 집이 있으세요.|ellos = tienen
¿Cuántos años tienes? — Tengo veinte años.|몇 살이야? — 스무 살이야.|나이는 tener + años
¿Cuántos años tiene usted?|연세가 어떻게 되세요?|usted = tiene
Mi abuela tiene ochenta años.|우리 할머니는 여든 살이세요.|
Hay un perro en el parque.|공원에 개가 한 마리 있어요.|존재 = hay
Tengo un perro.|저는 개를 키워요.|소유 = tener
No tengo tiempo.|시간이 없어요.|`,
quiz: `'스무 살이에요'는?|Tengo veinte años.|Soy veinte años.|Estoy veinte años.|Hay veinte años. >> 나이는 tener + 숫자 + años.
빈칸에 알맞은 말은? Nosotros ___ dos hijos.|tenemos|tienemos|tienen|tengo >> 우리·너희 모양은 e가 그대로예요.
'(나는) 차가 없어요'는?|No tengo coche.|No hay coche yo.|No soy coche.|Tengo no coche. >> no는 동사 앞.
빈칸에 알맞은 말은? Mis padres ___ una casa grande.|tienen|tiene|tenéis|tenemos >> ellos = tienen.
'저는 개를 키워요(개가 있어요)'로 알맞은 것은?|Tengo un perro.|Hay un perro yo.|Estoy un perro.|Soy un perro. >> 소유는 tener.` },

{ id: 'g22c', lv: 2, t: 'grammar', u: '② ser·estar·hay·tener', o: 125, title: 'tener ② "배고파요·추워요": tener hambre, tener frío', sub: '몸의 느낌을 "가지고 있다"로 말해요 — 그리고 Hace frío와의 차이', body: `
## 이 과에서 할 수 있게 되는 말
- **Tengo hambre.** [**뗑**고 **암**브레] — 배고파요.
- **¿Tienes frío?** [띠**에**네스 프**리**오] — 추워?
- **Tengo mucha sed.** [**무**차 **세**드] — 목이 많이 말라요.

앞 과에서 tener로 가족·물건·나이를 말했어요. 오늘은 tener로 **몸의 느낌**을 말해요. 한국어나 영어와 생각하는 방식이 달라서 꼭 따로 익혀야 하는 표현들이에요.

## 왜 '가지고 있다'일까요
- 한국어: 배가 **고파요**. (형용사) / 영어: I **am** hungry.
- 스페인어: 배고픔을 **가지고 있어요**. Tengo **hambre**. hambre는 '배고픔'이라는 명사예요.
- 그래서 영어식으로 ✗ Estoy hambre, ✗ Soy hambre라고 하면 틀려요.

## 규칙 1: tener + 느낌의 명사
| 표현 | 뜻 |
| tener hambre [**암**브레] | 배고프다 |
| tener sed [**세**드] | 목마르다 |
| tener frío [프**리**오] / calor [깔**로**르] | 춥다 / 덥다 (사람이 느끼는 것) |
| tener sueño [수**에**뇨] | 졸리다 |
| tener miedo [미**에**도] | 무섭다 |
| tener prisa [쁘**리**사] | 급하다, 바쁘다 |
| tener razón [ㄹ라**손**] | (말이) 맞다 |

## 규칙 2: '많이'는 muy가 아니라 mucho
hambre·frío 같은 말은 명사라서, '매우'를 뜻하는 muy를 쓰지 않고 '많은'을 뜻하는 **mucho**를 써요. mucho는 명사의 성에 맞춰요.
- 여성 명사: **mucha** hambre, **mucha** sed, **mucha** prisa
- 남성 명사: **mucho** frío, **mucho** calor, **mucho** sueño, **mucho** miedo
- ✗ Tengo muy hambre → ✓ Tengo **mucha** hambre.

## 규칙 3: 누가 춥나 — 사람·날씨·물건
| 말하는 것 | 표현 | 뜻 |
| 사람이 느끼는 추위 | **Tengo** frío. | (나는) 추워요. |
| 날씨 | **Hace** frío. | 날씨가 추워요. (통째로 외우는 표현) |
| 물건의 온도 | La sopa **está** fría. | 수프가 차가워요. |
- 덥다도 같아요: Tengo calor. / Hace calor.
- Hace frío의 hace는 날씨를 말할 때 쓰는 굳은 표현이에요. 지금은 통째로 외우세요.

## 자주 하는 실수
- ✗ Estoy frío → ✓ **Tengo** frío. (Estoy frío는 '내 몸이 차갑게 식어 있다'처럼 들려요.)
- ✗ Tengo muy sueño → ✓ Tengo **mucho** sueño.

## 확인 문제
?? '목이 많이 말라요'를 스페인어로? :: Tengo mucha sed.
?? 날씨가 덥다고 할 때는 Tengo calor와 Hace calor 중 무엇일까요? :: Hace calor. Tengo calor는 '내가 더워요'예요.
?? 친구 말에 '네 말이 맞아'라고 하면? :: Tienes razón.

## 요약
| 하고 싶은 말 | 스페인어 |
| 배고파요 / 목말라요 | Tengo hambre. / Tengo sed. |
| (내가) 추워요 / 더워요 | Tengo frío. / Tengo calor. |
| 졸려요 / 무서워요 / 급해요 | Tengo sueño. / Tengo miedo. / Tengo prisa. |
| 네 말이 맞아 | Tienes razón. |
| 아주 ~해요 | mucha hambre, mucho frío (muy 아님) |
| 날씨가 추워요 | Hace frío. |
| 물건이 차가워요 | Está frío / fría. |`,
items: `hambre|배고픔 (여성 명사) [암브레]|Tengo hambre.|배고파요.
sed|목마름 (여성 명사) [세드]|Tengo mucha sed.|목이 많이 말라요.
frío|추위 (남성 명사) [프리오]|¿Tienes frío?|추워?
calor|더위 (남성 명사) [깔로르]|Tengo calor.|더워요.
sueño|졸음; 꿈 (남성 명사) [수에뇨]|Tengo mucho sueño.|너무 졸려요.
miedo|무서움 (남성 명사) [미에도]|Tengo miedo.|무서워요.
prisa|급함 (여성 명사) [쁘리사]|Tengo prisa.|급해요.
razón|옳음, 이유 (여성 명사) [ㄹ라손]|Tienes razón.|네 말이 맞아.
hace frío|날씨가 추워요 [아세 프리오]|Hoy hace frío.|오늘은 추워요.
hace calor|날씨가 더워요 [아세 깔로르]|Hace mucho calor.|날씨가 아주 더워요.`,
ex: `Tengo hambre.|배고파요.|[뗑고 암브레] '배고픔을 가지고 있어요'
¿Tienes frío? — Sí, un poco.|추워? — 응, 조금.|
Tengo mucha sed.|목이 많이 말라요.|sed는 여성 → mucha
Los niños tienen sueño.|아이들이 졸려 해요.|ellos = tienen
Tengo mucho calor.|너무 더워요.|calor는 남성 → mucho
No tengo miedo.|무섭지 않아요.|
Lo siento, tengo prisa.|미안해요, 급해서요.|
Tienes razón.|네 말이 맞아.|tener razón = 말이 맞다
Hoy hace frío.|오늘은 날씨가 추워요.|날씨는 hace (통째로)
Hace frío y tengo frío.|날씨가 추워서 저도 추워요.|날씨는 hace, 사람은 tener
La sopa está fría.|수프가 식었어요.|물건의 온도는 estar
¿Tienes hambre? — Sí, mucha.|배고파? — 응, 많이.|`,
quiz: `'배고파요'는?|Tengo hambre.|Estoy hambre.|Soy hambre.|Hay hambre. >> 몸의 느낌은 tener + 명사.
'너무 졸려요'는?|Tengo mucho sueño.|Tengo muy sueño.|Estoy mucho sueño.|Tengo mucha sueño. >> sueño는 남성 명사라 mucho.
'목이 많이 말라요'는?|Tengo mucha sed.|Tengo mucho sed.|Tengo muy sed.|Estoy mucha sed. >> sed는 여성 명사라 mucha.
날씨가 춥다고 할 때는?|Hace frío.|Tengo frío.|Estoy frío.|Es frío. >> 날씨는 hace.
'네 말이 맞아'는?|Tienes razón.|Eres razón.|Estás razón.|Hay razón. >> tener razón.
빈칸에 알맞은 말은? La sopa ___ fría.|está|tiene|hace|hay >> 물건의 온도는 estar.` },
]);
