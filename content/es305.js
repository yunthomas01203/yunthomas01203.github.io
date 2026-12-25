/* 스페인어 305 — 완전 초보용 재설계 ⑤: 의문사 · 이어 말하기와 억양 · 자기소개와 tú/usted + lv2 단원 이동 */
LL.add('es', [
{ id: 'b11', lv: 1, t: 'grammar', u: '④ 묻고 답하기', o: 310, title: '의문사로 묻기: qué·quién·dónde·cómo·cuánto', sub: '¿Quién es? · ¿De dónde eres? · ¿Cuántos perros hay?', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Quién es? — Es Miguel.** [끼**엔** 에스 — 에스 미**겔**] — 누구예요? — 미겔이에요.
- **¿De dónde eres?** [데 **돈**데 **에**레스] — 어디 출신이야?
- **¿Cuántos perros hay?** [꾸**안**또스 **뻬**ㄹ로스 **아**이] — 개가 몇 마리 있어요?

앞에서 '네/아니요'로 대답하는 질문을 만들었어요(¿Eres coreana?). 오늘은 '누구·어디·무엇'처럼 내용을 묻는 질문이에요. 지금까지 배운 동사 ser(es), estar(está), hay, querer(quieres)와 짝지어 써요.

## 왜 의문사가 맨 앞일까요
한국어는 '아나는 **어디에** 있어요?'처럼 묻는 말이 가운데에 와요. 스페인어는 묻는 말(**의문사**)을 문장 맨 앞에 두고, 바로 뒤에 동사를 놓아요.
- **¿Dónde está** Ana? — 어디 / 있어요 / 아나는?
- 주어(Ana)는 동사 뒤로 가요. ¿Dónde Ana está?라고 하지 않아요.
- 의문사에는 언제나 악센트 부호가 있어요(강세 ② 과).

## 규칙 1: 의문사 + 동사 (+ 주어)
| 의문사 | 뜻 | 예 |
| ¿qué? | 무엇 | ¿Qué es esto? ¿Qué quieres? |
| ¿quién? | 누구 | ¿Quién es? |
| ¿dónde? | 어디 | ¿Dónde está el hotel? |
| ¿cómo? | 어떻게 | ¿Cómo estás? |
| ¿cuánto? | 얼마 | ¿Cuánto es? |

## 규칙 2: 전치사는 의문사 바로 앞에
- ¿**De** dónde eres? — Soy de Corea. (어디 출신이야? — 한국 출신이야.)
- ¿**De** quién es el perro? — Es de Ana. (그 개는 누구 거예요? — 아나 거예요.) de quién = 누구의
- 영어처럼 전치사를 문장 끝에 두지 않아요. ✗ ¿Dónde eres de?

## 규칙 3: '몇 개의'는 명사에 맞춰 바뀌어요
- 값을 물을 때는 그대로: ¿**Cuánto** es?
- 명사 앞에서는 명사의 성·수에 맞춰요: ¿**Cuántos** perros hay? (남성 복수) / ¿**Cuántas** cervezas quieres? (여성 복수)
- 대답은 숫자로: Hay dos. / Dos, por favor.

## 자주 하는 실수
- ✗ ¿Dónde Ana está? → ✓ ¿Dónde **está Ana**? 의문사 바로 뒤에 동사.
- ✗ ¿Dónde eres de? → ✓ ¿**De dónde** eres?
- ✗ ¿Cuántos cervezas? → ✓ ¿**Cuántas** cervezas? cerveza는 여성 명사예요.

## 확인 문제
?? '누구예요?'를 스페인어로? :: ¿Quién es?
?? 친구에게 '어디 출신이야?'라고 물으면? :: ¿De dónde eres?
?? '맥주 몇 잔 원해?'는? :: ¿Cuántas cervezas quieres?

## 요약
| 묻고 싶은 것 | 질문 | 대답 예 |
| 무엇 | ¿Qué es esto? | Es un libro. |
| 누구 | ¿Quién es? | Es Miguel. |
| 어디 | ¿Dónde está el hotel? | Está en la plaza. |
| 어떻게 | ¿Cómo estás? | Estoy bien. |
| 출신 | ¿De dónde eres? | Soy de Corea. |
| 누구의 | ¿De quién es? | Es de Ana. |
| 얼마 / 몇 개 | ¿Cuánto es? / ¿Cuántos perros hay? | Son ocho euros. / Hay dos. |`,
items: `¿de dónde?|어디에서? 어디 출신? [데 돈데]|¿De dónde eres?|어디 출신이야?
¿de quién?|누구의? [데 끼엔]|¿De quién es el libro?|그 책은 누구 거예요?
¿cuántos?|몇 개의 (남성 복수 명사 앞) [꾸안또스]|¿Cuántos perros hay?|개가 몇 마리 있어요?
¿cuántas?|몇 개의 (여성 복수 명사 앞) [꾸안따스]|¿Cuántas cervezas quieres?|맥주 몇 잔 원해?
Japón|일본 [하뽄]|Soy de Japón.|저는 일본에서 왔어요.
Argentina|아르헨티나 [아르헨띠나]|Carmen es de Argentina.|까르멘은 아르헨티나 출신이에요.
Colombia|콜롬비아 [꼴롬비아]|¿Eres de Colombia?|콜롬비아 출신이야?
Perú|페루 [뻬루]|Miguel es de Perú.|미겔은 페루 출신이에요.`,
ex: `¿Qué es esto? — Es un queso.|이게 뭐예요? — 치즈예요.|[께 에스 에스또 — 에스 운 께소]
¿Qué quieres? — Un café, por favor.|뭐 원해? — 커피 한 잔 줘.|
¿Quién es? — Es Miguel.|누구예요? — 미겔이에요.|[끼엔 에스 — 에스 미겔]
¿Dónde está el hotel? — Está en la plaza.|호텔이 어디 있어요? — 광장에 있어요.|의문사 + 동사 + 주어
¿Cómo estás? — Muy bien.|어떻게 지내? — 아주 잘 지내.|
¿De dónde eres? — Soy de Corea.|어디 출신이야? — 한국 출신이야.|전치사 de는 의문사 앞
¿De dónde es Ana? — Es de Colombia.|아나는 어디 출신이에요? — 콜롬비아요.|
¿De quién es el perro? — Es de Ana.|그 개는 누구 거예요? — 아나 거예요.|de quién = 누구의
¿Cuánto es? — Son ocho euros.|얼마예요? — 8유로예요.|
¿Cuántos perros hay? — Hay dos.|개가 몇 마리 있어요? — 두 마리요.|perro는 남성 → cuántos
¿Cuántas cervezas quieres? — Dos, por favor.|맥주 몇 잔 원해? — 두 잔 줘.|cerveza는 여성 → cuántas
¿Dónde estás? — Estoy en casa.|어디야? — 집이야.|`,
quiz: `'누구예요?'는?|¿Quién es?|¿Qué es?|¿Dónde es?|¿Cuánto es? >> quién = 누구.
친구에게 '어디 출신이야?'라고 할 때는?|¿De dónde eres?|¿Dónde eres de?|¿Dónde de eres?|¿De dónde estás? >> 전치사 de는 의문사 앞, 출신은 ser.
'아나는 어디 있어요?'를 바른 순서로 쓴 것은?|¿Dónde está Ana?|¿Dónde Ana está?|¿Está dónde Ana?|¿Dónde Ana es? >> 의문사 바로 뒤에 동사가 와요.
빈칸에 알맞은 말은? ¿___ cervezas quieres?|Cuántas|Cuántos|Cuánto|Cuánta >> cervezas는 여성 복수예요.
'그 책은 누구 거예요?'는?|¿De quién es el libro?|¿Quién es el libro?|¿Quién de es el libro?|¿De dónde es el libro? >> de quién = 누구의.` },
]);

LL.replace('es', [
{ id: 's3', lv: 1, t: 'script', u: '④ 묻고 답하기', o: 320, title: '이어 말하기와 억양: 단어를 넘어 문장의 소리로', sub: 'los amigos는 [로사미고스] · 질문은 끝을 올리고, 의문사 질문은 내려요', body: `
## 이 과에서 할 수 있게 되는 말
- **los amigos** [로사**미**고스] — 친구들 (s가 뒤 모음에 붙어요)
- **¿Cómo estás?** [**꼬**모에스**따**스] — 어떻게 지내? (o와 e가 한 박자로 이어져요)
- **¿Eres coreana?** ↗ / **¿De dónde eres?** ↘ — 두 질문의 억양 차이

지금까지는 단어 하나하나의 소리를 익혔어요. 그런데 단어는 다 아는데 원어민 말이 안 들린다면, 대개 **단어 사이의 경계가 소리에서 사라지기** 때문이에요. 오늘은 문장 전체의 소리를 배워요.

## 스페인어는 '따따따따' 리듬
스페인어는 음절을 거의 같은 길이로 고르게 이어 말해요. 영어처럼 약한 음절을 삼키지 않아요.
- chocolate [초꼴**라**떼]: 네 음절을 모두 또렷하게
- 강세 음절은 조금 세고 높게 할 뿐, 길게 끌지 않아요.

## 규칙 1: 자음 + 모음은 이어 읽어요
단어 끝 자음이 다음 단어의 첫 모음에 붙어 한 음절이 돼요. 이것을 **연음**이라고 해요. 한국어 '옷이'를 [오시]로 읽는 것과 같은 현상이에요.
- los amigos → lo-sa-mi-gos [로사**미**고스]
- el hotel → e-lo-tel [엘로**뗄**] (h는 소리가 없으니 모음으로 시작해요)
- un año → u-na-ño [우**나**뇨]
- Es un euro. → e-su-neu-ro [에수네**우**로]

## 규칙 2: 모음 + 모음은 한 박자로
앞 단어의 끝 모음과 뒤 단어의 첫 모음이 이어져 거의 한 음절처럼 들려요.
- ¿Cómo estás? → có-moes-tás
- Quiero un café. → quie-roun-ca-fé
- **같은 모음**이 만나면 하나로 합쳐져요: de España → des-pa-ña [데스**빠**냐], ¿Qué es esto? → qué-ses-to
- 한글 표기는 단어마다 띄어 적었지만, 실제로는 이렇게 이어서 말해요.

## 규칙 3: 억양 세 가지
| 문장 | 끝의 억양 | 예 |
| 보통 문장 | 내려가요 ↘ | Eres coreana. ↘ |
| 예/아니요 질문 | 올라가요 ↗ | ¿Eres coreana? ↗ |
| 의문사 질문 | 의문사를 높게 시작하고 끝은 내려요 ↘ | ¿De dónde eres? ↘ |

- 예/아니요 질문은 단어 순서가 보통 문장과 같아서, 억양이 질문이라는 것을 알려 줘요.
- 의문사 질문의 끝을 올리면 '어디라고요?' 하고 되묻는 느낌이 나요.
- 여러 개를 늘어놓을 때는 마지막 앞까지 살짝 올리고 마지막에서 내려요: pan ↗, queso ↗ y vino ↘.

## 지역마다 다른 소리 (알아듣기용)
- ce·ci·z: 스페인 중·북부는 혀를 내미는 th 소리, 중남미와 스페인 남부는 s 소리 (자음 ② 과)
- ll·y: 아르헨티나·우루과이에서는 [쇼, 샤]처럼 들려요.
- 음절 끝 s: 카리브해 지역·스페인 남부·아르헨티나 등에서는 약해져 h처럼 들리거나 사라져요. ¿Cómo estás? → [**꼬**모 에**따**]
- 말할 때는 한 가지 발음을 정해 일관되게 쓰고, 다른 소리도 알아들을 수 있으면 돼요.

## 자주 하는 실수
- 단어마다 끊어 읽기: [로스. 아미고스.] → 이어서 [로사**미**고스]
- 의문사 질문의 끝을 올리기: ¿De dónde eres? ↗ → 되묻는 말처럼 들려요. 끝을 내려요.

## 확인 문제
?? los amigos를 이어서 말하면 음절이 어떻게 나뉠까요? :: lo-sa-mi-gos [로사미고스]
?? ¿Eres coreana?의 끝 억양은? :: 올라가요 ↗
?? ¿Dónde está el baño?의 끝 억양은? :: 내려가요 ↘ 의문사 질문이에요.

## 요약
| 현상 | 예 |
| 자음 + 모음 이어 읽기 | los amigos → lo-sa-mi-gos |
| 모음 + 모음 한 박자 | cómo estás → có-moes-tás |
| 같은 모음은 하나로 | de España → des-pa-ña |
| 보통 문장 ↘ | Eres coreana. |
| 예/아니요 질문 ↗ | ¿Eres coreana? |
| 의문사 질문 ↘ | ¿De dónde eres? |`,
items: `los amigos|친구들 — lo-sa-mi-gos (s가 뒤 모음에 붙어요)
el hotel|그 호텔 — e-lo-tel (h는 소리 없음)
un año|일 년 — u-na-ño
es un euro|1유로예요 — e-su-neu-ro
cómo estás|어떻게 지내 — có-moes-tás
de España|스페인에서 — des-pa-ña (같은 모음은 하나로)
qué es esto|이게 뭐예요 — qué-ses-to
quiero un café|커피 원해요 — quie-roun-ca-fé
chocolate|초콜릿 — cho-co-la-te (네 음절 모두 또렷하게)`,
ex: `Los amigos de Ana.|아나의 친구들.|소리: lo-sa-mi-gos-dea-na
¿Cómo estás?|어떻게 지내?|소리: có-moes-tás
Es un euro.|1유로예요.|소리: e-su-neu-ro
Soy de España.|저는 스페인 출신이에요.|소리: soy-des-pa-ña (같은 모음 e가 하나로)
¿Qué es esto?|이게 뭐예요?|소리: qué-ses-to, 의문사 질문이라 끝을 내려요
Eres coreana.|너는 한국 사람이구나.|보통 문장: 끝을 내려요 ↘
¿Eres coreana?|너 한국 사람이야?|예/아니요 질문: 끝을 올려요 ↗
¿De dónde eres?|어디 출신이야?|의문사 질문: 끝을 내려요 ↘
Quiero pan, queso y vino.|빵, 치즈, 그리고 와인을 원해요.|늘어놓기: pan ↗ queso ↗ vino ↘
Hay un hotel en la plaza.|광장에 호텔이 하나 있어요.|소리: a-yu-no-te-len-la-pla-za`,
quiz: `los amigos를 이어 말할 때의 음절 흐름은?|lo-sa-mi-gos|los-a-mi-gos|lo-sam-i-gos|los-am-igos >> 자음이 뒤 단어의 모음에 붙어요.
¿Eres coreana?의 끝 억양은?|올라간다|내려간다|평평하다|중간에 끊긴다 >> 예/아니요 질문은 끝을 올려요.
¿De dónde eres?의 끝 억양은?|내려간다|올라간다|아주 높게 올라간다|중간에 끊긴다 >> 의문사 질문은 의문사를 높게 시작하고 끝은 내려요.
de España를 이어 말할 때 일어나는 일은?|같은 모음 e가 하나로 이어진다|e를 두 번 끊어 읽는다|d를 소리 내지 않는다|ñ를 n으로 읽는다 >> des-pa-ña
카리브해·스페인 남부 등에서 ¿Cómo estás?의 s가 약하게 들리는 이유는?|음절 끝 s를 약하게 내는 지역 말투라서|s가 원래 소리 없는 글자라서|질문이라서|강세가 없어서 >> 알아듣기만 하면 돼요.` },
]);

LL.add('es', [
{ id: 'v1b', lv: 1, t: 'phrase', u: '④ 묻고 답하기', o: 330, title: '자기소개: 이름·출신·사는 곳, 그리고 tú와 usted', sub: 'Me llamo… · Soy de… · Vivo en… · ¿Cómo está usted?', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Cómo te llamas? — Me llamo Minjun.** [**꼬**모 떼 **야**마스 — 메 **야**모 민준] — 이름이 뭐야? — 민준이야.
- **Soy de Corea y vivo en Seúl.** [이 **비**보 엔 세**울**] — 한국에서 왔고 서울에 살아요.
- **Mucho gusto. — Igualmente.** [**무**초 **구**스또 — 이구알**멘**떼] — 반가워요. — 저도요.

입문 단계의 마지막 과예요. 지금까지 배운 soy, estoy, quiero, 의문사를 모아 자기소개를 해요. 아직 안 배운 동사 모양은 **통째로 외우는 표현**이라고 표시해 둘게요.

## 이름 말하기: Me llamo ~ (통째로)
- **Me llamo** Minjun. — 제 이름은 민준이에요. 직역하면 '나는 나를 민준이라고 불러요'예요. 이런 동사의 원리는 초급 단계에서 배우니, 지금은 통째로 외우세요.
- **Soy** Minjun.이라고 해도 똑같이 자연스러워요.
- 친구에게 이름 묻기: **¿Cómo te llamas?**

## tú와 usted: 상대를 부르는 두 가지 말
- **tú** [**뚜**]: 친구·가족·또래·아이에게 쓰는 '너'. 지금까지 배운 eres, estás, quieres가 tú의 모양이에요.
- **usted** [우스**떼**드]: 처음 만난 어른, 손님, 윗사람에게 쓰는 '당신'. 한국어 존댓말처럼 존중을 담아요.
- 중요한 점: usted와 쓰는 동사는 '그 사람' 모양이에요(es, está, quiere). ¿Cómo **está** usted? / ¿De dónde **es** usted? / ¿Qué **quiere** usted?
- 이름 묻기: **¿Cómo se llama usted?** (통째로)
- 스페인에서는 tú를 넓게 써서 가게 점원이나 처음 만난 또래에게도 tú로 말해요. 중남미에서는 usted를 더 자주 써요. 잘 모르겠으면 usted로 시작하고, 상대가 tú로 말하면 맞추세요.
- 여러 사람에게 말할 때 스페인은 친한 사이에 vosotros, 격식 있게 ustedes를 쓰고, 중남미는 언제나 ustedes를 써요. 자세한 것은 초급 단계에서 배워요.

## 출신·사는 곳·언어
- **Soy de** Corea. / Soy coreano, coreana. (복습)
- **Vivo en** Seúl. — 서울에 살아요. (vivir '살다'의 '나' 모양. 통째로)
- **¿Dónde vives?** — 어디 살아? (통째로)
- **Hablo** coreano y **un poco de** español. [운 **뽀**꼬 데] — 한국어와 스페인어를 조금 해요.

## 만나서 반가워요
- **Mucho gusto.** — 남녀 누구나 써요.
- **Encantado** (남자가 말할 때) / **Encantada** (여자가 말할 때) [엔깐**따**도 / 엔깐**따**다]
- 대답: **Igualmente.** — 저도요.

## 짧은 자기소개 예
Hola, buenos días. Me llamo Minjun. Soy coreano, de Seúl. Soy estudiante. Hablo coreano y un poco de español. Mucho gusto.

## 자주 하는 실수
- usted에게 tú 모양 쓰기: ✗ ¿Cómo estás, usted? → ✓ ¿Cómo **está** usted?
- 여자가 Encantado → ✓ Encantad**a**. 말하는 사람의 성에 맞춰요.
- ✗ Me llamo es Minjun → ✓ Me llamo Minjun.

## 확인 문제
?? 처음 만난 어르신께 '어떻게 지내세요?'라고 하면? :: ¿Cómo está usted?
?? 여자가 '반가워요'를 한 단어로 하면? :: Encantada.
?? '서울에 살아요'는? :: Vivo en Seúl.

## 요약
| 상황 | 표현 |
| 이름 묻기 (tú / usted) | ¿Cómo te llamas? / ¿Cómo se llama usted? |
| 이름 말하기 | Me llamo Minjun. / Soy Minjun. |
| 출신 | Soy de Corea. — ¿De dónde eres? / ¿De dónde es usted? |
| 사는 곳 | Vivo en Seúl. — ¿Dónde vives? |
| 언어 | Hablo coreano y un poco de español. |
| 반가워요 | Mucho gusto. / Encantado, Encantada. — Igualmente. |
| usted의 동사 | '그 사람' 모양: es, está, quiere |`,
items: `me llamo|제 이름은 ~예요 [메 야모]|Me llamo Minjun.|제 이름은 민준이에요.
¿cómo te llamas?|이름이 뭐야? (tú) [꼬모 떼 야마스]|¿Cómo te llamas? — Me llamo Ana.|이름이 뭐야? — 아나야.
¿cómo se llama usted?|성함이 어떻게 되세요? (usted) [꼬모 세 야마 우스떼드]|¿Cómo se llama usted, señor?|선생님, 성함이 어떻게 되세요?
usted|당신 (존중하는 말, 동사는 '그 사람' 모양) [우스떼드]|¿Cómo está usted?|어떻게 지내세요?
vivo en|(나는) ~에 살아요 [비보 엔]|Vivo en Seúl.|서울에 살아요.
¿dónde vives?|어디 살아? [돈데 비베스]|¿Dónde vives? — Vivo en Busan.|어디 살아? — 부산에 살아.
un poco de|조금의 [운 뽀꼬 데]|Hablo un poco de español.|스페인어를 조금 해요.
mucho gusto|만나서 반가워요 [무초 구스또]|Me llamo Minsu. Mucho gusto.|민수라고 해요. 반가워요.
encantado|반가워요 (남자가 말할 때) [엔깐따도]|Encantado, Ana.|반가워요, 아나.
encantada|반가워요 (여자가 말할 때) [엔깐따다]|Encantada, Miguel.|반가워요, 미겔. (여자)
igualmente|저도요, 마찬가지예요 [이구알멘떼]|Mucho gusto. — Igualmente.|반가워요. — 저도요.
señor|(남자 어른을 부를 때) 선생님, ~씨 [세뇨르]|Buenos días, señor.|안녕하세요. (남자 어른에게)
señora|(여자 어른을 부를 때) 부인, ~씨 [세뇨라]|Buenas tardes, señora.|안녕하세요. (여자 어른에게)`,
ex: `¿Cómo te llamas? — Me llamo Minjun.|이름이 뭐야? — 민준이야.|tú에게 묻기
¿Cómo se llama usted? — Me llamo Carmen López.|성함이 어떻게 되세요? — 까르멘 로페스입니다.|usted에게 묻기 (통째로)
Buenos días, señora. ¿Cómo está usted?|안녕하세요, 부인. 어떻게 지내세요?|usted에게는 '그 사람' 모양 está
Muy bien, gracias. ¿Y usted?|아주 잘 지내요, 고마워요. 당신은요?|
¿De dónde es usted? — Soy de México.|어디 출신이세요? — 멕시코 출신이에요.|usted + es
Soy de Corea y vivo en Seúl.|한국에서 왔고 서울에 살아요.|vivo en = ~에 살아요 (통째로)
¿Dónde vives? — Vivo en Madrid.|어디 살아? — 마드리드에 살아.|
Hablo coreano y un poco de español.|한국어와 스페인어를 조금 해요.|
Mucho gusto. — Igualmente.|반가워요. — 저도요.|
Encantada.|반가워요.|여자가 말할 때
Hola, me llamo Minjun. Soy estudiante. Encantado.|안녕하세요, 민준이라고 해요. 학생이에요. 반가워요.|남자가 하는 짧은 자기소개
¿Qué quiere usted? — Un café, por favor.|무엇을 드릴까요? — 커피 한 잔 주세요.|usted에게는 quiere`,
quiz: `처음 만난 어르신께 '어떻게 지내세요?'라고 할 때는?|¿Cómo está usted?|¿Cómo estás?|¿Cómo estás usted?|¿Cómo eres usted? >> usted에는 '그 사람' 모양(está)을 써요.
여자가 '반가워요'라고 한 단어로 말할 때는?|Encantada.|Encantado.|Encantados.|Gusto. >> 말하는 사람이 여자면 -a.
usted와 함께 쓰는 동사 모양은?|'그 사람' 모양 (es, está)|'너' 모양 (eres, estás)|'나' 모양 (soy, estoy)|원형 (ser, estar) >> 뜻은 '당신'이지만 동사는 3인칭이에요.
'서울에 살아요'는?|Vivo en Seúl.|Soy en Seúl.|Vivo de Seúl.|Hay en Seúl. >> 사는 곳은 vivo en.
Mucho gusto에 대한 대답은?|Igualmente.|De nada.|Lo siento.|Hasta luego. >> Igualmente = 저도요.
친구에게 '이름이 뭐야?'라고 할 때는?|¿Cómo te llamas?|¿Cómo se llama usted?|¿Qué te llamas?|¿Cómo llamas tú? >> 통째로 외우는 표현이에요.` },
]);

/* lv2 단원 재편: 다시 쓰지 않는 과는 단원 이름·순서만 옮긴다 */
LL.move('es', {
  g31: [2, 225, '⑦ 정리와 심화'], g34: [2, 226, '⑦ 정리와 심화'], g35: [2, 227, '⑦ 정리와 심화'],
  v10: [2, 400, '⑧ 어휘'], v11: [2, 401, '⑧ 어휘'], v12: [2, 402, '⑧ 어휘'], v13: [2, 403, '⑧ 어휘'], v14: [2, 404, '⑧ 어휘'], v16: [2, 405, '⑧ 어휘'],
  v17: [2, 406, '⑧ 어휘'], v18: [2, 407, '⑧ 어휘'], v19: [2, 408, '⑧ 어휘'], v15: [2, 409, '⑧ 어휘'], v20: [2, 410, '⑧ 어휘'], v21: [2, 411, '⑧ 어휘'],
  p1: [2, 500, '⑨ 실생활 회화'], p10: [2, 501, '⑨ 실생활 회화'], p11: [2, 502, '⑨ 실생활 회화'], p12: [2, 503, '⑨ 실생활 회화'], p13: [2, 504, '⑨ 실생활 회화'], p14: [2, 505, '⑨ 실생활 회화'],
  r1: [2, 600, '⑩ 읽기·듣기'], r10: [2, 601, '⑩ 읽기·듣기'], r11: [2, 602, '⑩ 읽기·듣기'], r12: [2, 603, '⑩ 읽기·듣기'], r13: [2, 604, '⑩ 읽기·듣기'],
});
