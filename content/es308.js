/* 스페인어 308 — 초급 재설계 ③: estar 전체 · ser와 estar 고르기 · 같은 형용사 다른 뜻 */
LL.replace('es', [
{ id: 'g2', lv: 2, t: 'grammar', u: '② ser·estar·hay·tener', o: 120, title: 'estar의 여섯 모양: 어디에 있어요, 어떤 상태예요', sub: 'estoy, estás, está, estamos, estáis, están', body: `
## 이 과에서 할 수 있게 되는 말
- **Estamos en Madrid.** [에스**따**모스 엔 마드**리**드] — 우리는 마드리드에 있어요.
- **¿Dónde estáis?** [**돈**데 에스**따**이스] — 너희 어디 있어?
- **La tienda está cerrada.** [라 띠**엔**다 에스**따** 세ㄹ**라**다] — 가게가 닫혀 있어요.

입문 단계의 '어디 있어요? 어때요?' 과에서 estoy, estás, está를 배웠어요. 오늘은 '우리·너희·그들'의 모양을 채우고, estar 뒤에 오는 상태의 말을 늘려요.

## 왜 estar를 따로 익힐까요
ser와 estar는 둘 다 한국어로 '~이다'로 옮겨지지만, estar는 **어디에 있는지(위치)**와 **지금 어떤 상태인지**만 말해요. 모양은 ser보다 규칙적이고, 끝이 -ar 동사들과 비슷해서 뒤에 배울 동사 활용의 좋은 연습이 돼요.

## 규칙 1: estar의 여섯 모양
| 주어 | estar |
| yo | estoy |
| tú | estás |
| él, ella, usted | está |
| nosotros, nosotras | **estamos** [에스**따**모스] |
| vosotros, vosotras | **estáis** [에스**따**이스] |
| ellos, ellas, ustedes | **están** [에스**딴**] |
- estás, está, estáis, están에는 부호가 있어요. 모두 마지막 음절을 세게 읽어요.

## 규칙 2: 위치 — 정해진 사람·물건이 어디에
- Mis padres **están** en Busan. — 우리 부모님은 부산에 계세요.
- ¿Dónde **están** las llaves [**야**베스]? — **Están** en la mesa. — 열쇠 어디 있어요? — 탁자 위에 있어요.
- en은 '~안에'와 '~위에'를 모두 나타내요: en la mesa = 탁자 위에.

## 규칙 3: 상태 — 형용사는 주어에 맞춰요
- 기분·몸: contento 기쁜, triste [뜨**리**스떼] 슬픈, cansado 피곤한, enfermo 아픈, nervioso [네르비**오**소] 긴장한
- 사물의 상태: **abierto** [아비**에**르또] 열린 / **cerrado** [세ㄹ**라**도] 닫힌, **limpio** [**림**삐오] 깨끗한 / **sucio** [**수**시오] 더러운
- 주어에 맞춰 성·수를 바꿔요: Ana **está** cansad**a**. Los niños **están** content**os**. La tienda **está** abiert**a**.

## 자주 하는 실수
- ✗ Nosotros estan → ✓ Nosotros **estamos**.
- 형용사 일치를 잊기: ✗ Las tiendas están cerrado → ✓ cerrad**as**

## 확인 문제
?? '우리는 서울에 있어요'를 스페인어로? :: Estamos en Seúl.
?? '그들은 피곤해요'(남녀 섞임)는? :: Están cansados.
?? '그 가게는 열려 있어요'는? :: La tienda está abierta.

## 요약
| 주어 | estar | 예 |
| yo / tú | estoy / estás | Estoy bien. ¿Estás cansado? |
| él, ella, usted | está | La tienda está cerrada. |
| nosotros/as | estamos | Estamos en Madrid. |
| vosotros/as | estáis | ¿Dónde estáis? (스페인) |
| ellos, ellas, ustedes | están | Las llaves están en la mesa. |
| 쓰는 곳 | 위치, 지금의 상태 | |`,
items: `estamos|(우리는) 있어요, ~한 상태예요 [에스따모스]|Estamos en Madrid.|우리는 마드리드에 있어요.
estáis|(너희는) 있어 (스페인) [에스따이스]|¿Dónde estáis?|너희 어디 있어?
están|(그들·여러분은) 있어요 [에스딴]|Están en casa.|그들은 집에 있어요.
tienda|가게 [띠엔다]|La tienda está cerrada.|가게가 닫혀 있어요.
abierto|열린 [아비에르또]|El banco está abierto.|은행이 열려 있어요.
cerrado|닫힌 [세ㄹ라도]|La farmacia está cerrada.|약국이 닫혀 있어요.
triste|슬픈 (남녀 같음) [뜨리스떼]|Estoy triste.|슬퍼요.
nervioso|긴장한, 초조한 [네르비오소]|Estamos nerviosos.|우리는 긴장돼요.
limpio|깨끗한 [림삐오]|La casa está limpia.|집이 깨끗해요.
sucio|더러운 [수시오]|Los zapatos están sucios.|신발이 더러워요.
llave|열쇠 [야베]|¿Dónde están las llaves?|열쇠 어디 있어요?
niño|아이, 남자아이 (여자아이는 niña) [니뇨]|Los niños están contentos.|아이들은 기뻐해요.`,
ex: `Estamos en Madrid.|우리는 마드리드에 있어요.|nosotros = estamos
¿Dónde estáis?|너희 어디 있어?|스페인: vosotros = estáis
¿Dónde están ustedes?|여러분 어디 계세요?|ustedes = están
Mis padres están en Busan.|우리 부모님은 부산에 계세요.|위치
¿Dónde están las llaves? — Están en la mesa.|열쇠 어디 있어요? — 탁자 위에 있어요.|en = ~ 위에, ~ 안에
La tienda está cerrada.|가게가 닫혀 있어요.|사물의 상태
El banco está abierto.|은행이 열려 있어요.|
Ana está cansada.|아나는 피곤해요.|여성 → -a
Los niños están contentos.|아이들은 기뻐해요.|남성 복수 → -os
Estoy un poco nervioso.|조금 긴장돼요.|un poco = 조금
La casa está limpia, pero los zapatos están sucios.|집은 깨끗한데 신발은 더러워요.|
¿Estáis bien?|너희 괜찮아?|`,
quiz: `'우리는 서울에 있어요'는?|Estamos en Seúl.|Somos en Seúl.|Estáis en Seúl.|Estamos de Seúl. >> 위치는 estar, nosotros = estamos.
'그들은 피곤해요'(남녀 섞임)는?|Están cansados.|Están cansadas.|Estamos cansados.|Son cansados. >> 지금의 상태는 estar, 남녀가 섞이면 남성 복수.
빈칸에 알맞은 말은? Las tiendas están ___.|cerradas|cerrados|cerrada|cerrado >> tiendas는 여성 복수.
빈칸에 알맞은 말은? ¿Dónde ___ vosotros?|estáis|están|estamos|estás >> vosotros = estáis.
'열쇠는 탁자 위에 있어요'는?|Las llaves están en la mesa.|Las llaves son en la mesa.|Hay las llaves en la mesa.|Las llaves está en la mesa. >> 정해진 것의 위치는 estar, 복수 주어는 están.` },
]);

LL.add('es', [
{ id: 'g2b', lv: 2, t: 'grammar', u: '② ser·estar·hay·tener', o: 121, title: 'ser와 estar 고르기: "어떤 사람인가" vs "지금 어떤가"', sub: 'Es simpático, pero hoy está triste.', body: `
## 이 과에서 할 수 있게 되는 말
- **Soy coreana, pero estoy en México.** — 저는 한국 사람인데, 지금 멕시코에 있어요.
- **Miguel es simpático, pero hoy está triste.** [오이] — 미겔은 상냥한 사람인데 오늘은 슬퍼해요.
- **Madrid está en España.** — 마드리드는 스페인에 있어요.

ser와 estar의 모양을 모두 배웠어요. 오늘은 둘 중 무엇을 고를지 판단하는 기준을 정리해요. 스페인어 학습자 누구나 오래 헷갈리는 부분이니, 질문 두 개로 단순하게 시작해요.

## 왜 둘일까요: 질문 두 개
한국어는 '그는 의사다'와 '그는 피곤하다'를 같은 방식으로 말하지만, 스페인어는 말하는 내용의 종류에 따라 동사를 바꿔요.
- **'그것은 어떤 것인가?'**(무엇인지·어떤 종류인지 분류) → **ser**
- **'그것은 지금 어디에, 어떤 상태로 있는가?'** → **estar**

## 규칙 1: ser — 정체와 분류
- 이름·직업·국적·출신: **Es** Ana. **Es** médica. **Es** de Perú.
- 그 사람·물건의 특징(원래 그런 성격·생김새): **Es** simpático. **Es** alta. La casa **es** grande.
- 누구 것인지: **Es** de mi padre.

## 규칙 2: estar — 위치와 지금의 상태
- 위치: **Está** en casa. Madrid **está** en España.
- 지금의 기분·몸 상태: **Está** triste. **Estoy** enfermo.
- 무언가가 바뀐 결과로 생긴 상태: La puerta [**뿌**에르따] **está** abierta. (문이 열려 있어요.)

## 규칙 3: '오래가면 ser, 잠깐이면 estar'만으로는 부족해요
흔히 이렇게 외우지만 틀리는 경우가 있어요.
- 마드리드의 위치는 영원해도 **위치는 언제나 estar**: Madrid **está** en España.
- '젊다'는 언젠가 끝나도 그 사람을 분류하는 특징이라 **ser**: **Es** joven.
그러니 '얼마나 오래가나'보다 **'분류인가, 위치·상태인가'**를 물어보세요.

## 자주 하는 실수
- ✗ Soy en casa → ✓ **Estoy** en casa. (위치)
- ✗ Estoy coreano → ✓ **Soy** coreano. (분류)
- ✗ Estoy médico → ✓ **Soy** médico. (직업)
- ✗ Soy cansado → ✓ **Estoy** cansado. (지금의 상태)

## 확인 문제
?? '저는 학생인데 지금 피곤해요'를 스페인어로? :: Soy estudiante, pero estoy cansado. (여자면 cansada)
?? Seúl ___ en Corea: es일까요, está일까요? :: está. 위치는 언제나 estar예요.
?? Mi abuela ___ joven(할머니는 젊으세요): es일까요, está일까요? :: es. 그 사람을 분류하는 특징이에요.

## 요약
| 말하는 것 | 동사 | 예 |
| 이름·직업·국적·출신 | ser | Es médica. Es de Perú. |
| 성격·생김새 (특징) | ser | Es simpático. Es alta. |
| 소유 | ser | Es de mi padre. |
| 위치 | estar | Madrid está en España. |
| 지금의 기분·몸 상태 | estar | Está triste. |
| 바뀐 결과의 상태 | estar | La puerta está abierta. |`,
items: `hoy|오늘 [오이]|Hoy estoy cansado.|오늘은 피곤해요.
pero|하지만, 그런데 [뻬로]|Es simpático, pero hoy está triste.|상냥한 사람인데 오늘은 슬퍼해요.
puerta|문 [뿌에르따]|La puerta está abierta.|문이 열려 있어요.
abuela|할머니 (할아버지는 abuelo) [아부엘라]|Mi abuela es joven.|우리 할머니는 젊으세요.
joven|젊은 (남녀 같음) [호벤]|Es joven.|젊어요.
ahora|지금 [아오라]|Ahora estoy en México.|지금 멕시코에 있어요.`,
ex: `Soy coreana, pero estoy en México.|저는 한국 사람인데, 지금 멕시코에 있어요.|국적은 ser, 위치는 estar
Miguel es simpático, pero hoy está triste.|미겔은 상냥한 사람인데 오늘은 슬퍼해요.|성격은 ser, 오늘의 기분은 estar
Madrid está en España.|마드리드는 스페인에 있어요.|위치는 영원해도 estar
Mi abuela es joven.|우리 할머니는 젊으세요.|분류하는 특징은 ser
Mi hermano es médico y está muy ocupado.|우리 형은 의사인데 아주 바빠요.|직업은 ser, 지금의 상태는 estar
Este coche es de mi padre.|이 차는 우리 아버지 거예요.|소유는 ser
La puerta está abierta.|문이 열려 있어요.|바뀐 결과의 상태는 estar
Ana es alta y muy simpática.|아나는 키가 크고 아주 상냥해요.|생김새·성격은 ser
¿Dónde estás? — Estoy en la universidad.|어디야? — 대학에 있어.|위치는 estar
Somos estudiantes y estamos un poco cansados.|우리는 학생이고 조금 피곤해요.|
Ahora estoy enfermo.|지금 아파요.|지금의 몸 상태`,
quiz: `빈칸에 알맞은 말은? Seúl ___ en Corea.|está|es|hay|son >> 위치는 언제나 estar.
빈칸에 알맞은 말은? Mi madre ___ profesora.|es|está|hay|son >> 직업은 ser.
빈칸에 알맞은 말은? Hoy ___ muy cansada.|estoy|soy|hay|eres >> 지금의 상태는 estar.
빈칸에 알맞은 말은? Miguel ___ muy simpático.|es|está|hay|estás >> 성격은 ser.
'저는 집에 있어요'는?|Estoy en casa.|Soy en casa.|Hay en casa.|Es en casa. >> 위치는 estar.
빈칸에 알맞은 말은? La puerta ___ abierta.|está|es|hay|son >> 바뀐 결과의 상태는 estar.` },

{ id: 'g2c', lv: 2, t: 'grammar', u: '② ser·estar·hay·tener', o: 122, title: 'ser와 estar ② 같은 말, 다른 뜻: es aburrido / está aburrido', sub: '형용사의 뜻이 바뀌는 짝과, 행사가 열리는 곳의 ser', body: `
## 이 과에서 할 수 있게 되는 말
- **Juan es aburrido. / Juan está aburrido.** [아부ㄹ**리**도] — 후안은 지루한 사람이에요. / 후안은 지루해해요.
- **¿Estás lista? — Sí, ya estoy.** [**리**스따] — 준비됐어? — 응, 됐어.
- **La fiesta es en mi casa.** [피**에**스따] — 파티는 우리 집에서 해요.

앞 과에서 '분류는 ser, 위치·지금의 상태는 estar'라는 기준을 배웠어요. 오늘은 이 기준 때문에 **같은 형용사가 ser와 estar에 따라 뜻이 달라지는** 경우와, 위치인데 ser를 쓰는 경우 하나를 배워요.

## 왜 뜻이 달라질까요
ser는 그 사람·물건이 '어떤 종류인가', estar는 '지금 어떻게 되어 있나'를 말하죠. 그래서 같은 aburrido도 ser와 함께면 '지루한 사람(남을 지루하게 하는 사람)', estar와 함께면 '지금 지루한 상태(지루해하는)'가 돼요.

## 규칙 1: 뜻이 바뀌는 형용사 네 개
| 형용사 | ser + | estar + |
| aburrido | 지루한 사람·것 | 지루해하는 |
| listo | 똑똑한 | 준비된 |
| malo | 나쁜 | 아픈, (음식이) 상한 |
| rico | 부유한 | 맛있는 |
- Eres muy **lista**. (너 정말 똑똑하다.) / ¿Estás **lista**? (준비됐어?)
- Es un hombre **rico**. (부자예요.) / La paella **está rica**. (빠에야가 맛있어요.)

## 규칙 2: 같은 뜻이라도 느낌이 달라요
- Ana **es** guapa [구**아**빠]. — 아나는 예쁜 사람이에요. (원래의 특징)
- Ana **está** guapa hoy. — 아나 오늘 예쁘다. (오늘 보이는 모습)
- La sopa **está** fría [프**리**아]. — 수프가 식었어요. (지금의 상태)
- 음식의 맛을 말할 때는 보통 estar: ¡Qué rico **está**! / Este café **está** bueno.

## 규칙 3: 행사가 열리는 곳은 ser
위치는 언제나 estar라고 했지만, **파티·수업·회의·콘서트 같은 행사가 '열리는' 곳**은 ser로 말해요. '그 행사가 어디에 놓여 있다'가 아니라 '어디에서 일어난다'는 뜻이기 때문이에요.
- La fiesta **es** en mi casa. / Mi casa **está** cerca. (파티는 우리 집에서 해요. / 우리 집은 가까워요.)
- La clase [끌**라**세] **es** en el aula dos. (수업은 2번 교실에서 해요.)
- 행사 날짜·시각도 ser: El concierto **es** hoy.

## 자주 하는 실수
- '준비됐어?'를 ✗ ¿Eres lista? → ✓ ¿**Estás** lista? (ser + listo는 '똑똑한')
- ✗ La fiesta está en mi casa → ✓ La fiesta **es** en mi casa.

## 확인 문제
?? '이 빠에야 맛있어요'는? :: Esta paella está rica.
?? Juan está aburrido의 뜻은? :: 후안은 (지금) 지루해해요.
?? '콘서트는 광장에서 해요'에는 es와 está 중 무엇을 쓸까요? :: es. 행사가 열리는 곳은 ser.

## 요약
| 말 | ser | estar |
| aburrido | 지루한 사람 | 지루해하는 |
| listo | 똑똑한 | 준비된 |
| malo | 나쁜 | 아픈 |
| rico | 부유한 | 맛있는 |
| guapo | 원래 잘생긴·예쁜 | 오늘 멋져 보이는 |
| 행사가 열리는 곳 | La fiesta es en mi casa. | |
| 사람·물건의 위치 | | Mi casa está cerca. |`,
items: `aburrido|(ser) 지루한 / (estar) 지루해하는 [아부ㄹ리도]|Estoy aburrido.|지루해요.
listo|(ser) 똑똑한 / (estar) 준비된 [리스또]|¿Estás lista?|준비됐어?
malo|(ser) 나쁜 / (estar) 아픈 [말로]|Hoy estoy malo.|오늘 몸이 안 좋아요.
guapo|잘생긴, 예쁜 [구아뽀]|Ana está guapa hoy.|아나 오늘 예쁘다.
frío|차가운, 식은 [프리오]|La sopa está fría.|수프가 식었어요.
fiesta|파티 [피에스따]|La fiesta es en mi casa.|파티는 우리 집에서 해요.
clase|수업, 교실 [끌라세]|La clase es en el aula dos.|수업은 2번 교실에서 해요.
concierto|콘서트 [꼰시에르또]|El concierto es hoy.|콘서트는 오늘이에요.
ya|이제, 이미 [야]|Ya estoy.|(준비) 다 됐어.`,
ex: `Juan es aburrido.|후안은 지루한 사람이에요.|ser + aburrido = 남을 지루하게 하는
Juan está aburrido.|후안은 지루해해요.|estar + aburrido = 지금 지루한 상태
¿Estás lista? — Sí, ya estoy.|준비됐어? — 응, 됐어.|estar + listo = 준비된
Eres muy lista.|너 정말 똑똑하다.|ser + listo = 똑똑한
Esta paella está rica.|이 빠에야 맛있어요.|estar + rico = 맛있는
Su padre es rico.|그의 아버지는 부자예요.|ser + rico = 부유한
Hoy estoy malo.|오늘 몸이 안 좋아요.|estar + malo = 아픈
Ana está guapa hoy.|아나 오늘 예쁘다.|오늘 보이는 모습
La sopa está fría.|수프가 식었어요.|지금의 상태
La fiesta es en mi casa.|파티는 우리 집에서 해요.|행사가 열리는 곳은 ser
Mi casa está cerca de aquí.|우리 집은 여기서 가까워요.|건물의 위치는 estar
El concierto es en la plaza.|콘서트는 광장에서 해요.|행사 = ser`,
quiz: `'준비됐어?'는?|¿Estás listo?|¿Eres listo?|¿Hay listo?|¿Es listo tú? >> ser + listo는 '똑똑한'이에요.
'이 수프 맛있어요'는?|Esta sopa está rica.|Esta sopa es rica.|Esta sopa hay rica.|Esta sopa son rica. >> 지금 먹어 보고 맛을 말할 때는 estar.
Juan es aburrido의 뜻은?|후안은 지루한 사람이에요.|후안은 지루해해요.|후안은 바빠요.|후안은 아파요. >> ser + aburrido = 남을 지루하게 하는 사람.
빈칸에 알맞은 말은? La fiesta ___ en la plaza.|es|está|hay|son >> 행사가 열리는 곳은 ser.
빈칸에 알맞은 말은? El hotel ___ en la plaza.|está|es|hay|son >> 건물의 위치는 estar.` },
]);
