/* 스페인어 310 — 초급 재설계 ⑤: -ar 현재형 · -er/-ir 현재형 · 일반 동사로 묻기 · 이중 부정 */
LL.replace('es', [
{ id: 'g3', lv: 2, t: 'grammar', u: '③ 동사의 현재형', o: 140, title: '현재형 ① -ar 동사: hablo, hablas, habla…', sub: '원형에서 -ar를 떼고 주어에 맞는 끝을 붙여요', body: `
## 이 과에서 할 수 있게 되는 말
- **Hablo coreano y un poco de español.** — 한국어와 스페인어를 조금 해요.
- **¿Dónde trabajas? — Trabajo en un banco.** [뜨라**바**하스 — 뜨라**바**호] — 어디서 일해? — 은행에서 일해.
- **Estudiamos español.** [에스뚜디**아**모스] — 우리는 스페인어를 공부해요.

지금까지 ser, estar, tener처럼 모양을 통째로 외우는 동사를 배웠어요. 이제 **규칙대로 모양이 바뀌는 동사**를 배워요. 스페인어 동사의 대부분이 규칙 동사이고, 그중 가장 많은 것이 -ar로 끝나는 동사예요.

## 왜 끝을 바꿀까요
사전에 실린 동사의 기본 모양(**원형**)은 모두 -ar, -er, -ir로 끝나요. 문장에서는 이 끝을 떼고, 주어에 맞는 끝을 붙여요. 떼고 남는 앞부분을 **어간**, 붙이는 끝을 **인칭 어미**라고 해요.
- habl**ar** (말하다) → 어간 habl- + 어미 -o → habl**o** (나는 말해요)
- 끝만 보고도 주어를 아니까 yo, tú를 보통 빼요(**주어 생략**).

## 규칙 1: -ar 동사의 여섯 끝
| 주어 | 어미 | hablar | trabajar |
| yo | -o | hablo | trabajo |
| tú | -as | hablas | trabajas |
| él, ella, usted | -a | habla | trabaja |
| nosotros | -amos | hablamos | trabajamos |
| vosotros | -áis | habláis | trabajáis |
| ellos, ustedes | -an | hablan | trabajan |
- 강세는 nosotros·vosotros만 어미(-a**mos**의 a, -**áis**)에 오고, 나머지는 어간(**ha**blo, tra**ba**jo)에 와요.

## 규칙 2: 자주 쓰는 -ar 동사
trabajar 일하다, estudiar 공부하다, tomar 마시다·타다, comprar 사다, escuchar 듣다, mirar 보다, llegar 도착하다, cocinar 요리하다, bailar 춤추다, necesitar 필요하다
- 모두 같은 끝을 붙여요: compr**o**, escuch**as**, cocin**a**, necesit**amos**…
- 목적어는 동사 뒤: Compro **pan**. Escucho **música**. Necesito **un taxi**.

## 규칙 3: 현재형은 '지금'과 '늘' 모두
- 지금 하는 일: ¿Qué **miras**? — 뭐 봐?
- 늘 하는 일·사실: **Trabajo** en un banco. **Estudio** español.
- 한국어 '해요'가 지금의 일과 습관을 모두 말하는 것과 같아요.

## 자주 하는 실수
- 매번 yo 넣기: ✗ Yo hablo, yo trabajo, yo estudio… → ✓ Hablo, trabajo, estudio. 강조할 때만 yo.
- 어미 섞기: ✗ Nosotros hablan → ✓ habl**amos** / ✗ Ella hablas → ✓ habl**a**

## 확인 문제
?? '(나는) 은행에서 일해요'를 스페인어로? :: Trabajo en un banco.
?? estudiar의 nosotros 모양은? :: estudiamos
?? '그들은 음악을 들어요'는? :: Escuchan música.

## 요약
| 주어 | 어미 | 예 (hablar) |
| yo | -o | hablo |
| tú | -as | hablas |
| él, ella, usted | -a | habla |
| nosotros | -amos | hablamos |
| vosotros | -áis | habláis |
| ellos, ustedes | -an | hablan |`,
items: `hablar|말하다 [아블라르]|Hablo un poco de español.|스페인어를 조금 해요.
trabajar|일하다 [뜨라바하르]|Trabajo en un banco.|은행에서 일해요.
estudiar|공부하다 [에스뚜디아르]|Estudiamos español.|우리는 스페인어를 공부해요.
tomar|마시다; (교통수단을) 타다 [또마르]|Tomo un café.|커피를 마셔요.
comprar|사다 [꼼쁘라르]|Compro pan.|빵을 사요.
escuchar|듣다 [에스꾸차르]|Escuchan música.|그들은 음악을 들어요.
mirar|보다 [미라르]|¿Qué miras?|뭐 봐?
llegar|도착하다 [예가르]|Llegamos hoy.|우리는 오늘 도착해요.
cocinar|요리하다 [꼬시나르]|Mi padre cocina bien.|우리 아버지는 요리를 잘해요.
bailar|춤추다 [바일라르]|¿Bailas?|춤출래? (춤 춰?)
necesitar|필요하다 [네세시따르]|Necesito un taxi.|택시가 필요해요.
taxi|택시 [딱시]|Tomamos un taxi.|우리는 택시를 타요.`,
ex: `Hablo coreano y un poco de español.|한국어와 스페인어를 조금 해요.|yo → -o
¿Dónde trabajas? — Trabajo en un banco.|어디서 일해? — 은행에서 일해.|tú → -as
Ana estudia en la universidad.|아나는 대학에서 공부해요.|ella → -a
Estudiamos español.|우리는 스페인어를 공부해요.|nosotros → -amos
¿Habláis inglés?|너희 영어 해?|스페인: vosotros → -áis
Mis padres trabajan mucho.|우리 부모님은 일을 많이 하세요.|ellos → -an
Compro pan y leche.|빵과 우유를 사요.|목적어는 동사 뒤
Escucho música en casa.|집에서 음악을 들어요.|
¿Qué miras? — Miro las fotos.|뭐 봐? — 사진 봐.|지금 하는 일도 현재형
Mi padre cocina muy bien.|우리 아버지는 요리를 아주 잘하세요.|늘 그런 사실
Necesito un taxi.|택시가 필요해요.|
Tomamos un café.|우리 커피 마셔요.|tomar = 마시다`,
quiz: `'(나는) 은행에서 일해요'는?|Trabajo en un banco.|Trabaja en un banco.|Trabajas en un banco.|Yo trabaja en un banco. >> yo → -o.
빈칸에 알맞은 말은? Nosotros ___ español.|estudiamos|estudian|estudiáis|estudio >> nosotros → -amos.
빈칸에 알맞은 말은? Ella ___ música.|escucha|escuchas|escucho|escuchan >> ella → -a.
'그들은 영어를 해요'는?|Hablan inglés.|Habla inglés.|Hablamos inglés.|Hablas inglés. >> ellos → -an.
hablar에서 어간은?|habl-|ha-|-ar|hablar >> 원형에서 -ar를 뗀 부분이에요.` },
]);

LL.add('es', [
{ id: 'g3b', lv: 2, t: 'grammar', u: '③ 동사의 현재형', o: 141, title: '현재형 ② -er·-ir 동사: como, vivo', sub: '둘은 우리·너희 모양만 달라요 — comemos / vivimos', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Qué comes? — Como paella.** [**꼬**메스 — **꼬**모] — 뭐 먹어? — 빠에야 먹어.
- **Vivimos en Seúl.** [비**비**모스] — 우리는 서울에 살아요.
- **Leo un libro y bebo café.** [**레**오 — **베**보] — 책을 읽고 커피를 마셔요.

앞 과에서 -ar 동사의 끝을 배웠어요. 나머지 규칙 동사는 -er와 -ir로 끝나요. 다행히 둘은 거의 같아서 한 번에 배울 수 있어요. 입문에서 통째로 외운 Vivo en Seúl, ¿Dónde vives?도 이제 원리를 알게 돼요.

## 왜 쉬울까요: -ar의 a가 e로 바뀐 것
-ar 동사의 어미 -as, -a, -an에서 a를 e로 바꾸면 -er 동사의 어미가 돼요.
- habl**as** → com**es**, habl**a** → com**e**, habl**an** → com**en**
- yo는 똑같이 -o: habl**o**, com**o**, viv**o**

## 규칙 1: -er와 -ir 동사의 끝
| 주어 | comer (먹다) | vivir (살다) |
| yo | como | vivo |
| tú | comes | vives |
| él, ella, usted | come | vive |
| nosotros | com**emos** | viv**imos** |
| vosotros | com**éis** | viv**ís** |
| ellos, ustedes | comen | viven |
- **다른 곳은 nosotros와 vosotros뿐**이에요: -er는 -emos/-éis, -ir는 -imos/-ís.

## 규칙 2: 자주 쓰는 -er·-ir 동사
- **-er**: comer 먹다, beber 마시다, leer 읽다, aprender 배우다, comprender 이해하다, vender 팔다, correr 달리다
- **-ir**: vivir 살다, escribir 쓰다, abrir 열다, recibir 받다, compartir 나누다
- leer는 끝이 -eo처럼 모음이 겹쳐도 그대로: le**o**, le**es**, le**e**.

## 규칙 3: 세 무리를 한눈에
| 주어 | -ar | -er | -ir |
| yo | -o | -o | -o |
| tú | -as | -es | -es |
| él / ella | -a | -e | -e |
| nosotros | -amos | -emos | -imos |
| vosotros | -áis | -éis | -ís |
| ellos | -an | -en | -en |

## 자주 하는 실수
- -ar 끝을 붙이기: ✗ Ella coma → ✓ Ella **come** / ✗ Ellos coman → ✓ Ellos **comen**
- -er와 -ir 섞기: ✗ vivemos → ✓ viv**imos** / ✗ comimos(현재) → ✓ com**emos**

## 확인 문제
?? '우리는 마드리드에 살아요'를 스페인어로? :: Vivimos en Madrid.
?? beber의 tú 모양은? :: bebes
?? '그녀는 편지를 써요'는? :: Escribe una carta.

## 요약
| 주어 | -er (comer) | -ir (vivir) |
| yo | como | vivo |
| tú | comes | vives |
| él, ella, usted | come | vive |
| nosotros | comemos | vivimos |
| vosotros | coméis | vivís |
| ellos, ustedes | comen | viven |`,
items: `comer|먹다 [꼬메르]|¿Qué comes?|뭐 먹어?
beber|마시다 [베베르]|Bebo agua.|물을 마셔요.
leer|읽다 [레에르]|Leo un libro.|책을 읽어요.
aprender|배우다 [아쁘렌데르]|Aprendemos español.|우리는 스페인어를 배워요.
comprender|이해하다 [꼼쁘렌데르]|No comprendo.|이해가 안 돼요.
vender|팔다 [벤데르]|Venden pan aquí.|여기서 빵을 팔아요.
correr|달리다 [꼬ㄹ레르]|Corro en el parque.|공원에서 달려요.
vivir|살다 [비비르]|Vivimos en Seúl.|우리는 서울에 살아요.
escribir|쓰다 [에스끄리비르]|Escribe una carta.|그녀는 편지를 써요.
abrir|열다 [아브리르]|¿Abres la puerta?|문 열어 줄래?
recibir|받다 [ㄹ레시비르]|Recibo muchos correos.|이메일을 많이 받아요.
carta|편지 [까르따]|Escribo una carta.|편지를 써요.
correo|우편; 이메일 [꼬ㄹ레오]|Recibo un correo.|이메일을 받아요.`,
ex: `¿Qué comes? — Como paella.|뭐 먹어? — 빠에야 먹어.|tú → -es, yo → -o
Bebo agua, no bebo cerveza.|물을 마셔요, 맥주는 안 마셔요.|
Leo un libro y bebo café.|책을 읽고 커피를 마셔요.|leer: leo, lees, lee
Comemos en casa.|우리는 집에서 먹어요.|-er의 nosotros → -emos
Vivimos en Seúl.|우리는 서울에 살아요.|-ir의 nosotros → -imos
¿Dónde vivís?|너희 어디 살아?|스페인: -ir의 vosotros → -ís
Mi hermana vive en Madrid.|우리 언니는 마드리드에 살아요.|ella → -e
No comprendo.|이해가 안 돼요.|
Aprendemos español en la universidad.|우리는 대학에서 스페인어를 배워요.|
¿Abres la puerta, por favor?|문 좀 열어 줄래?|부탁도 현재형 질문으로
En esta tienda venden zapatos.|이 가게에서는 신발을 팔아요.|
Escribo un correo a mi profesora.|선생님께 이메일을 써요.|`,
quiz: `'우리는 마드리드에 살아요'는?|Vivimos en Madrid.|Vivemos en Madrid.|Viven en Madrid.|Vivamos en Madrid. >> -ir의 nosotros는 -imos.
빈칸에 알맞은 말은? Nosotros ___ paella.|comemos|comimos|comamos|comen >> -er의 nosotros는 -emos.
빈칸에 알맞은 말은? Tú ___ mucho café.|bebes|bebas|bebe|bebo >> -er의 tú는 -es.
'그녀는 편지를 써요'는?|Escribe una carta.|Escriba una carta.|Escribes una carta.|Escribo una carta. >> ella → -e.
-er 동사와 -ir 동사의 현재형이 다른 곳은?|nosotros와 vosotros|yo와 tú|él과 ellos|모든 곳 >> comemos/vivimos, coméis/vivís.` },
]);

LL.replace('es', [
{ id: 'g23', lv: 2, t: 'grammar', u: '③ 동사의 현재형', o: 142, title: '일반 동사로 묻기: ¿Hablas inglés? ¿Con quién vives?', sub: '주어의 자리, 새 의문사 cuándo·por qué·cuál, 전치사 + 의문사', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Habla usted inglés?** — 영어 하세요?
- **¿Con quién vives? — Vivo con mis padres.** [꼰 끼**엔** **비**베스] — 누구랑 살아? — 부모님이랑 살아.
- **¿Por qué estudias español? — Porque...** — 왜 스페인어를 공부해? — 왜냐하면…

입문 단계에서 ser·estar·hay로 질문을 만들었어요. 이제 일반 동사를 배웠으니, 같은 방법으로 무엇이든 물을 수 있어요. 오늘은 주어의 자리와 새 의문사 몇 개를 더해요.

## 왜 쉬울까요
영어는 Do you speak…?처럼 do를 넣지만, 스페인어는 그런 도우미 동사가 없어요. 입문에서처럼 **순서는 그대로, 끝만 올리면** 돼요. ¿Hablas inglés? ↗

## 규칙 1: 주어를 말할 때는 보통 동사 뒤
- ¿Habla **usted** inglés? / ¿Trabaja **Ana** aquí?
- ¿**Ana** trabaja aquí?처럼 앞에 두어도 틀리지 않지만, 동사 뒤가 더 흔해요.
- 의문사 질문에서는 반드시 **의문사 + 동사 + 주어**: ¿Dónde vive **tu hermano**? (✗ ¿Dónde tu hermano vive?)

## 규칙 2: 새 의문사
- **¿cuándo?** [꾸**안**도] 언제 — ¿Cuándo llegas? 언제 도착해?
- **¿por qué?** [뽀르 **께**] 왜 — 대답은 **porque** [**뽀**르께] '왜냐하면'(한 단어, 부호 없음): ¿Por qué estudias español? — Porque trabajo en México.
- **¿cuál?** [꾸**알**] 어느 것 — 여럿 중 하나를 고를 때. ser 앞에서는 '무엇'도 대개 cuál로 물어요: ¿**Cuál** es tu número de teléfono? (✗ ¿Qué es tu número? — '번호란 무엇인가'처럼 들려요.)

## 규칙 3: 전치사는 의문사 앞에
- ¿**Con** quién vives? — 누구랑 살아?
- ¿**En** qué trabajas? — 무슨 일 해? (직역: 무엇에서 일해?)
- ¿**De** dónde eres? (입문에서 배운 것)
- 영어처럼 문장 끝에 두지 않아요. ✗ ¿Quién vives con?

## 자주 하는 실수
- ✗ ¿Por qué? — Por qué… → 대답은 ✓ **Porque**… (한 단어, 부호 없음)
- ✗ ¿Qué es tu nombre? → ✓ ¿**Cuál** es tu nombre? 또는 ¿Cómo te llamas?

## 확인 문제
?? 친구에게 '어디 살아?'라고 물으면? :: ¿Dónde vives?
?? '누구랑 일해?'를 스페인어로? :: ¿Con quién trabajas?
?? '네 전화번호가 뭐야?'는? :: ¿Cuál es tu número de teléfono?

## 요약
| 질문 | 예 |
| 예/아니요 | ¿Hablas inglés? / ¿Habla usted inglés? |
| 의문사 + 동사 + 주어 | ¿Dónde vive tu hermano? |
| 언제 | ¿Cuándo llegas? |
| 왜 — 왜냐하면 | ¿Por qué…? — Porque… |
| 어느 것 (ser 앞의 '무엇') | ¿Cuál es tu número? |
| 전치사 + 의문사 | ¿Con quién vives? ¿En qué trabajas? |`,
items: `¿cuándo?|언제? [꾸안도]|¿Cuándo llegas?|언제 도착해?
¿por qué?|왜? [뽀르 께]|¿Por qué estudias español?|왜 스페인어를 공부해?
porque|왜냐하면, ~ 때문에 [뽀르께]|Porque trabajo en México.|멕시코에서 일하기 때문이에요.
¿cuál?|어느 것? (ser 앞의 '무엇') [꾸알]|¿Cuál es tu número?|네 번호가 뭐야?
¿con quién?|누구와? [꼰 끼엔]|¿Con quién vives?|누구랑 살아?
¿en qué trabajas?|무슨 일 해? [엔 께 뜨라바하스]|¿En qué trabajas? — Soy profesor.|무슨 일 해? — 선생님이야.
nombre|이름 [놈브레]|¿Cuál es tu nombre?|이름이 뭐예요?`,
ex: `¿Hablas inglés? — Sí, un poco.|영어 해? — 응, 조금.|순서는 그대로, 끝만 올려요
¿Habla usted inglés?|영어 하세요?|주어는 보통 동사 뒤
¿Trabaja Ana aquí?|아나가 여기서 일해요?|
¿Dónde vive tu hermano?|네 형은 어디 살아?|의문사 + 동사 + 주어
¿Qué estudia Miguel?|미겔은 뭘 공부해요?|
¿Cuándo llegas? — Hoy.|언제 도착해? — 오늘.|
¿Por qué estudias español? — Porque trabajo en México.|왜 스페인어를 공부해? — 멕시코에서 일하거든.|porque = 왜냐하면
¿Cuál es tu número de teléfono?|네 전화번호가 뭐야?|ser 앞의 '무엇'은 cuál
¿Con quién vives? — Vivo con mis padres.|누구랑 살아? — 부모님이랑 살아.|전치사는 의문사 앞
¿En qué trabajas? — Soy médica.|무슨 일 해? — 의사야.|
¿Qué comes? — Como un bocadillo.|뭐 먹어? — 바게트 샌드위치 먹어.|
¿Cuál quieres, este o ese?|어느 걸 원해, 이거 아니면 그거?|여럿 중 고르기`,
quiz: `'네 형은 어디 살아?'의 바른 순서는?|¿Dónde vive tu hermano?|¿Dónde tu hermano vive?|¿Tu hermano dónde vive vive?|¿Vive dónde tu hermano? >> 의문사 + 동사 + 주어.
'왜냐하면'은?|porque|por qué|porqué|por que >> 질문의 '왜'는 por qué, 대답의 '왜냐하면'은 porque.
'누구랑 살아?'는?|¿Con quién vives?|¿Quién vives con?|¿Quién con vives?|¿Con qué vives? >> 전치사는 의문사 앞.
'네 이름이 뭐야?'로 알맞은 것은?|¿Cuál es tu nombre?|¿Qué es tu nombre?|¿Quién es tu nombre?|¿Dónde es tu nombre? >> ser 앞에서 여럿 중 하나를 물을 때는 cuál.
'언제 도착해?'는?|¿Cuándo llegas?|¿Cuánto llegas?|¿Dónde llegas?|¿Cuál llegas? >> cuándo = 언제.` },
]);

LL.add('es', [
{ id: 'g23b', lv: 2, t: 'grammar', u: '③ 동사의 현재형', o: 143, title: '"아무것도·아무도·한 번도": nada, nadie, nunca', sub: 'No como nada. — 스페인어에서는 부정이 겹쳐도 정상이에요', body: `
## 이 과에서 할 수 있게 되는 말
- **No como nada.** [노 **꼬**모 **나**다] — 아무것도 안 먹어요.
- **No hay nadie.** [**나**디에] — 아무도 없어요.
- **Nunca bebo café.** [**눈**까 **베**보 까**페**] — 저는 커피를 절대 안 마셔요.

no를 동사 앞에 놓아 부정문을 만드는 법은 입문에서 배웠어요. 오늘은 '아무것도·아무도·한 번도' 같은 **부정어**를 써요. 한국어와 놀랄 만큼 비슷한 부분이 있어요.

## 왜 부정이 겹칠까요
영어에서는 I don't eat nothing이 틀린 말이지만, 스페인어에서는 **No como nada**가 정상이에요. 이렇게 no와 다른 부정어를 함께 쓰는 것을 **이중 부정**이라고 해요.
- 한국어도 똑같아요: '아무것도 **안** 먹어요'. '아무것도'와 '안'이 함께 오죠.
- 그러니 한국어 감각대로 말하면 돼요.

## 규칙 1: no + 동사 + 부정어
| 긍정 | 부정어 |
| algo [**알**고] 뭔가 | **nada** 아무것도 |
| alguien [**알**기엔] 누군가 | **nadie** 아무도 |
| siempre [시**엠**쁘레] 항상 | **nunca** 한 번도, 절대 |
- **No** como **nada**. / **No** hay **nadie**. / **No** bebo **nunca** café.
- ¿Quieres **algo**? — No, **no** quiero **nada**. (뭐 원해? — 아니, 아무것도.)

## 규칙 2: 부정어가 동사 앞에 오면 no를 빼요
- **Nadie** habla. = No habla nadie. (아무도 말하지 않아요.)
- **Nunca** bebo café. = No bebo nunca café.
- 부정어 하나가 동사 앞에 있으면 그것만으로 부정이 돼요. ✗ Nadie no habla.

## 규칙 3: '~도'는 también, '~도 아니다'는 tampoco
- Hablo inglés. — Yo **también**. (나 영어 해. — 나도.)
- No hablo francés. — Yo **tampoco**. (나 프랑스어 못 해. — 나도 못 해.)
- 부정문에 맞장구칠 때 ✗ Yo también no → ✓ Yo **tampoco**.

## 자주 하는 실수
- 영어식으로 no 빼기: ✗ Como nada → ✓ **No** como nada.
- ✗ Nadie no viene → ✓ **Nadie** viene. (앞에 오면 no 없이)

## 확인 문제
?? '아무것도 없어요'를 hay로 말하면? :: No hay nada.
?? Nunca como carne를 no를 써서 바꾸면? :: No como nunca carne.
?? No tengo hermanos. — '나도 없어'는? :: Yo tampoco.

## 요약
| 긍정 | 부정 | 예 |
| algo 뭔가 | nada 아무것도 | No quiero nada. |
| alguien 누군가 | nadie 아무도 | No hay nadie. / Nadie habla. |
| siempre 항상 | nunca 한 번도 | No bebo nunca. / Nunca bebo. |
| también ~도 | tampoco ~도 아니다 | Yo también. / Yo tampoco. |
| 규칙 | 부정어가 동사 뒤면 no + 동사, 앞이면 no 없음 | |`,
items: `nada|아무것도 (~않다) [나다]|No como nada.|아무것도 안 먹어요.
nadie|아무도 (~않다) [나디에]|No hay nadie.|아무도 없어요.
nunca|한 번도, 절대 (~않다) [눈까]|Nunca bebo café.|커피는 절대 안 마셔요.
algo|뭔가 [알고]|¿Quieres algo?|뭐 원해?
alguien|누군가 [알기엔]|¿Hay alguien?|누구 있어요?
siempre|항상 [시엠쁘레]|Siempre como en casa.|항상 집에서 먹어요.
también|~도 (긍정) [땀비엔]|Yo también.|나도.
tampoco|~도 (부정) [땀뽀꼬]|Yo tampoco.|나도 아니야.
carne|고기 [까르네]|No como carne.|고기를 안 먹어요.
francés|프랑스어; 프랑스 사람(남자) [프란세스]|No hablo francés.|프랑스어를 못 해요.`,
ex: `No como nada.|아무것도 안 먹어요.|no + 동사 + nada
No hay nadie en casa.|집에 아무도 없어요.|
Nadie habla inglés aquí.|여기서는 아무도 영어를 안 해요.|nadie가 앞에 오면 no 없이
Nunca bebo café.|커피는 절대 안 마셔요.|nunca가 앞
No bebo nunca café.|커피는 절대 안 마셔요.|nunca가 뒤 → no 필요
¿Quieres algo? — No, nada, gracias.|뭐 원해? — 아니, 아무것도, 고마워.|
¿Hay alguien? — No, no hay nadie.|누구 있어요? — 아니요, 아무도 없어요.|
Siempre como en casa.|항상 집에서 먹어요.|
Hablo inglés. — Yo también.|영어 해. — 나도.|
No como carne. — Yo tampoco.|고기 안 먹어. — 나도 안 먹어.|부정에 맞장구는 tampoco
Mi hermano nunca estudia.|우리 형은 공부를 한 번도 안 해요.|
No necesito nada.|아무것도 필요 없어요.|`,
quiz: `'아무것도 안 먹어요'는?|No como nada.|Como nada.|No como algo.|Nada no como. >> 부정어가 동사 뒤에 있으면 no + 동사.
'아무도 없어요'는?|No hay nadie.|Hay nadie.|No hay alguien.|Nadie no hay. >> no + 동사 + nadie.
No hablo francés.에 '나도 못 해'라고 하면?|Yo tampoco.|Yo también.|Yo también no.|Yo no también. >> 부정에 맞장구칠 때는 tampoco.
no 없이도 맞는 문장은?|Nunca bebo café.|Bebo nunca café.|Como nada.|Hay nadie. >> 부정어가 동사 앞에 오면 no를 빼요.
'항상'의 반대말은?|nunca|nada|nadie|tampoco >> siempre ↔ nunca.` },
]);
