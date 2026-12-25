/* 스페인어 303 — 완전 초보용 재설계 ③: no와 질문 · 숫자 0~15 · 강세 규칙 · hay */
LL.add('es', [
{ id: 'b5', lv: 1, t: 'grammar', u: '② 첫 문장', o: 140, title: '아니에요·~예요?: no와 질문 만들기', sub: 'No soy español. · ¿Eres coreana? — Sí, soy coreana.', body: `
## 이 과에서 할 수 있게 되는 말
- **No soy español.** [노 **소**이 에스빠**뇰**] — 저는 스페인 사람이 아니에요.
- **¿Eres coreana? — Sí, soy coreana.** — 한국 사람이에요? — 네, 한국 사람이에요.
- **¿Es caro? — No, es barato.** [에스 **까**로 — 노 에스 바**라**또] — 비싸요? — 아니요, 싸요.

앞에서 soy, eres, es로 '~예요'를 말했어요. 오늘은 같은 문장을 '~가 아니에요'와 '~예요?'로 바꿔요. 새로 외울 것은 거의 없어요.

## 왜 쉬울까요: 한국어와 닮았어요
영어는 질문할 때 단어 순서를 바꾸죠(You are → Are you?). 스페인어는 **순서를 그대로 두고 끝만 올리면** 질문이 돼요. 한국어 '학생이에요 → 학생이에요?'와 같은 방식이에요. 부정도 동사 앞에 **no** 하나만 놓으면 돼요. 한국어 '안 가요'의 '안'처럼 동사 앞에 오는 거예요.

## 규칙 1: 동사 바로 앞에 no = ~가 아니에요
- **No** soy estudiante. — 저는 학생이 아니에요.
- Ana **no** es profesora. — 아나는 선생님이 아니에요.
- **No** es caro. — 비싸지 않아요.
- no는 꼭 동사 바로 앞이에요. 영어처럼 뒤에 두지 않아요.

## 규칙 2: 질문은 ¿ ?와 올라가는 억양
- Eres coreana. ↘ (한국 사람이구나.) → **¿Eres coreana?** ↗ (한국 사람이에요?)
- **¿Es un hotel?** — 호텔이에요?
- **¿Es el perro de Ana?** — 아나의 개예요?
- 글로 쓸 때는 문장 앞에 거꾸로 된 **¿**를 붙여 '여기서부터 질문'이라고 알려 줘요. 앞의 ¿를 빼먹지 마세요.

## 규칙 3: 대답은 Sí / No, no ~
- ¿Eres estudiante? — **Sí**, soy estudiante. / **No, no** soy estudiante.
- 두 번째 대답에는 no가 두 번 나와요. 첫 No는 '아니요', 둘째 no는 '~가 아니다'예요. 이게 정상이에요.
- 짧게 Sí. / No.만 말해도 돼요.
- '네'는 부호를 찍은 **sí**예요. 부호 없는 si는 다른 단어라서, 다음 강세 과에서 구별을 배워요.

## 덤: 확인하는 꼬리 질문 ¿no?
문장 끝에 **¿no?**를 붙이면 '~죠?' 하고 확인하는 말이 돼요.
- Eres mexicana, **¿no?** [메히**까**나] — 멕시코 사람이죠?
- Es caro, **¿no?** — 비싸죠?

## 자주 하는 실수
- ✗ Soy no coreano. → ✓ **No soy** coreano. no는 동사 앞.
- ✗ Eres coreana? (앞의 ¿ 없음) → ✓ **¿**Eres coreana?
- ✗ No, soy no profesor. → ✓ No, **no soy** profesor.

## 확인 문제
?? Soy de Corea.를 '~가 아니에요'로 바꾸면? :: No soy de Corea.
?? Es caro.를 질문으로 바꾸면? :: ¿Es caro?
?? ¿Eres profesor?에 '아니요'로 완전하게 대답하면? :: No, no soy profesor.

## 요약
| 하고 싶은 말 | 방법 | 예 |
| ~가 아니에요 | no + 동사 | No soy español. |
| ~예요? | ¿ + 문장 + ? (끝을 올림) | ¿Eres coreana? |
| 네 | Sí, + 문장 | Sí, soy coreana. |
| 아니요 | No, no + 동사 | No, no soy coreana. |
| ~죠? | 문장 + ¿no? | Es caro, ¿no? |`,
items: `no|아니요; ~가 아니다 (동사 앞) [노]|No soy español.|저는 스페인 사람이 아니에요.
sí|네 [시]|Sí, soy coreana.|네, 한국 사람이에요.
¿no?|~죠? (확인하는 꼬리 질문) [노]|Eres coreano, ¿no?|한국 사람이죠?
barato|싼 [바라또]|No es caro, es barato.|비싸지 않아요, 싸요.
chino|중국 사람(남자); 중국어 [치노]|¿Eres chino?|중국 사람이에요?
china|중국 사람(여자) [치나]|No soy china.|저는 중국 사람이 아니에요.
mexicano|멕시코 사람(남자) [메히까노]|Es mexicano.|그는 멕시코 사람이에요.
mexicana|멕시코 사람(여자) [메히까나]|Eres mexicana, ¿no?|멕시코 사람이죠?
México|멕시코 [메히꼬]|Ana es de México.|아나는 멕시코에서 왔어요.`,
ex: `No soy español.|저는 스페인 사람이 아니에요.|[노 소이 에스빠뇰] no는 동사 바로 앞
No soy estudiante.|저는 학생이 아니에요.|[노 소이 에스뚜디안떼]
Ana no es profesora.|아나는 선생님이 아니에요.|
¿Eres coreana?|한국 사람이에요? (여자에게)|[에레스 꼬레아나] 끝을 올려요
Sí, soy coreana.|네, 한국 사람이에요.|
¿Eres chino? — No, no soy chino. Soy coreano.|중국 사람이에요? — 아니요, 중국 사람이 아니에요. 한국 사람이에요.|대답의 no가 두 번
¿Es caro? — No, es barato.|비싸요? — 아니요, 싸요.|[에스 까로 — 노 에스 바라또]
¿Es un hotel? — Sí.|호텔이에요? — 네.|짧은 대답
¿Es el perro de Ana?|아나의 개예요?|[에스 엘 뻬ㄹ로 데 아나]
Eres mexicana, ¿no?|멕시코 사람이죠?|[에레스 메히까나 노] 확인하는 꼬리 질문
No es de España. Es de México.|스페인 출신이 아니에요. 멕시코 출신이에요.|`,
quiz: `'저는 학생이 아니에요'는?|No soy estudiante.|Soy no estudiante.|Soy estudiante no.|No estudiante soy. >> no는 동사 바로 앞에 와요.
'비싸요?'를 글로 바르게 쓴 것은?|¿Es caro?|Es caro?|¿Es caro.|Es caro¿ >> 문장 앞에 ¿, 뒤에 ?
¿Eres profesor?에 '아니요'로 완전하게 대답하면?|No, no soy profesor.|No, soy no profesor.|No, no eres profesor.|Sí, no soy profesor. >> 첫 No는 '아니요', 둘째 no는 부정.
스페인어로 '~예요?' 질문을 만드는 가장 쉬운 방법은?|순서는 그대로 두고 끝을 올린다|동사를 맨 끝으로 옮긴다|주어를 반드시 맨 앞에 넣는다|동사를 두 번 말한다 >> 한국어처럼 끝만 올리면 돼요.
'멕시코 사람이죠?'(확인하는 말)는?|Eres mexicana, ¿no?|No eres mexicana.|¿No mexicana eres?|Eres no mexicana. >> 문장 + ¿no?` },

{ id: 'b6', lv: 1, t: 'vocab', u: '② 첫 문장', o: 150, title: '숫자 0~15', sub: 'cero, uno, dos… quince — 개수와 번호 말하기', body: `
## 이 과에서 할 수 있게 되는 말
- **uno, dos, tres** [**우**노 **도**스 뜨**레**스] — 하나, 둘, 셋
- **Dos cafés y un té, por favor.** — 커피 두 잔과 차 한 잔 주세요.
- **Es el número ocho.** [에스 엘 **누**메로 **오**초] — 8번이에요.

앞 과 '그 책, 책들'에서 dos cafés처럼 숫자 뒤에 복수가 오는 것을 봤어요. 오늘은 0부터 15까지 익혀요. 개수를 세는 이런 수를 **기수**라고 해요.

## 0~10
| 숫자 | 스페인어 | 발음 |
| 0 | cero | [**세**로] |
| 1 | uno | [**우**노] |
| 2 | dos | [**도**스] |
| 3 | tres | [뜨**레**스] |
| 4 | cuatro | [꾸**아**뜨로] |
| 5 | cinco | [**신**꼬] |
| 6 | seis | [**세**이스] |
| 7 | siete | [시**에**떼] |
| 8 | ocho | [**오**초] |
| 9 | nueve | [누**에**베] |
| 10 | diez | [디**에**스] |

## 11~15: 하나씩 따로 외워요
한국어는 '열하나, 열둘'처럼 '열'에 붙여 만들지만, 스페인어 11~15는 각각 다른 단어예요. 16부터는 규칙적으로 만들어요(다음 숫자 과에서).
| 숫자 | 스페인어 | 발음 |
| 11 | once | [**온**세] |
| 12 | doce | [**도**세] |
| 13 | trece | [뜨**레**세] |
| 14 | catorce | [까**또**르세] |
| 15 | quince | [**낀**세] |

## 규칙: 1은 명사 앞에서 un / una
- 그냥 셀 때는 **uno**: uno, dos, tres…
- 명사 앞에서는 **un**(남성) / **una**(여성): **un** café, **una** cerveza. '명사의 성' 과에서 배운 '하나의'가 바로 이 숫자 1이었어요.
- 2부터는 성에 따라 바뀌지 않아요: dos cafés, dos cervezas.

## 개수와 번호 말하기
- 숫자 + 복수 명사: **tres** libros(책 세 권), **diez** perros(개 열 마리)
- 주문할 때: **Dos** cafés y **un** té, por favor.
- 번호는 el número + 숫자: Es **el número** siete. 7번이에요.

## 자주 하는 실수
- 헷갈리는 짝: **seis**(6)와 **siete**(7), **dos**(2)와 **doce**(12), **tres**(3)와 **trece**(13).
- ✗ uno café → ✓ **un** café. 명사 앞에서는 o가 빠져요.

## 확인 문제
?? 7은? :: siete
?? '맥주 한 잔'은 uno cerveza일까요? :: 아니요. una cerveza예요.
?? quince는 몇일까요? :: 15

## 요약
| 범위 | 숫자 |
| 0 | cero |
| 1~5 | uno, dos, tres, cuatro, cinco |
| 6~10 | seis, siete, ocho, nueve, diez |
| 11~15 | once, doce, trece, catorce, quince |
| 명사 앞의 1 | un (남성) / una (여성) |
| 개수 | 숫자 + 복수 명사 (tres libros) |`,
items: `cero|0 [세로]
uno|1 [우노]
dos|2 [도스]
tres|3 [뜨레스]
cuatro|4 [꾸아뜨로]
cinco|5 [신꼬]
seis|6 [세이스]
siete|7 [시에떼]
ocho|8 [오초]
nueve|9 [누에베]
diez|10 [디에스]
once|11 [온세]
doce|12 [도세]
trece|13 [뜨레세]
catorce|14 [까또르세]
quince|15 [낀세]
número|번호, 숫자 [누메로]|Es el número ocho.|8번이에요.`,
ex: `uno, dos, tres|하나, 둘, 셋|[우노 도스 뜨레스]
cuatro, cinco, seis|넷, 다섯, 여섯|[꾸아뜨로 신꼬 세이스]
siete, ocho, nueve, diez|일곱, 여덟, 아홉, 열|[시에떼 오초 누에베 디에스]
once, doce, trece|열하나, 열둘, 열셋|[온세 도세 뜨레세]
catorce, quince|열넷, 열다섯|[까또르세 낀세]
Dos cafés y un té, por favor.|커피 두 잔과 차 한 잔 주세요.|1은 명사 앞에서 un
Una cerveza, por favor.|맥주 한 잔 주세요.|여성 명사 앞에서는 una
tres libros|책 세 권|숫자 + 복수 명사
diez perros|개 열 마리|[디에스 뻬ㄹ로스]
Es el número ocho.|8번이에요.|[에스 엘 누메로 오초]
¿Es el número trece? — No, es el tres.|13번이에요? — 아니요, 3번이에요.|trece와 tres를 구별해요`,
quiz: `7은?|siete|seis|sete|siet >> seis는 6이에요.
'맥주 한 잔'은?|una cerveza|uno cerveza|un cerveza|unos cerveza >> 명사 앞의 1은 un / una.
quince는 몇일까요?|15|5|50|14 >> 11~15는 once, doce, trece, catorce, quince.
12는?|doce|dos|diez|trece >> dos는 2, diez는 10, trece는 13.
'책 세 권'은?|tres libros|tres libro|trece libros|tres los libros >> 숫자 뒤에는 복수 명사.
cuatro + cinco는?|nueve|diez|ocho|once >> 4 + 5 = 9` },
]);

LL.replace('es', [
{ id: 's2', lv: 1, t: 'script', u: '③ 강세와 생활 표현', o: 200, title: '강세 ① 어디를 세게 읽을까: 규칙 두 개', sub: '모음·n·s로 끝나면 뒤에서 둘째, 그 밖의 자음이면 마지막', body: `
## 이 과에서 할 수 있게 되는 말
- **amigo** [아**미**고], **tomate** [또**마**떼] — 뒤에서 둘째 음절을 세게
- **hotel** [오**뗄**], **español** [에스빠**뇰**] — 마지막 음절을 세게
- 처음 보는 단어도 어디를 세게 읽을지 스스로 찾을 수 있어요.

지금까지는 한글 표기의 굵은 글자를 따라 읽었어요. 오늘은 그 자리를 스스로 찾는 규칙을 배워요. 스페인어는 쓰는 대로 읽는 언어라서, 철자만 보고도 세게 읽을 자리를 알 수 있어요.

## 강세란, 왜 중요할까요
단어마다 한 음절을 조금 더 세고 높게 읽어요. 이것이 **강세**예요. 길게 끌지는 않아요.
- 한국어는 어디를 세게 읽어도 뜻이 같지만, 스페인어는 강세 자리가 바뀌면 다른 단어가 되기도 해요.
- **papá** [빠**빠**] 아빠 ↔ **papa** [**빠**빠] 감자 (중남미에서 쓰는 말. 스페인에서는 patata)

## 먼저 음절 세기
강세는 '뒤에서 몇째 **음절**'로 정해요. 음절은 모음 하나를 중심으로 한 소리 덩어리예요.
- 자음 하나는 뒤 모음에 붙어요: ca-sa, a-mi-go, to-ma-te
- 이중모음(ue, ie, ia…)은 한 음절이에요: bue-no(2음절), sie-te(2음절), gra-cias(2음절)

## 규칙 1: 모음, n, s로 끝나면 → 뒤에서 둘째 음절
- **ca**-sa, a-**mi**-go, to-**ma**-te, cho-co-**la**-te
- n으로 끝나는 말: **Car**-men (사람 이름), **ha**-blan ((그들은) 말해요)
- s로 끝나는 말: **no**-ches, **li**-bros, **bue**-nas
- 스페인어 단어 대부분이 이 유형이에요. 복수 -s가 붙어도 강세 자리는 그대로예요.

## 규칙 2: n·s를 뺀 자음으로 끝나면 → 마지막 음절
- ho-**tel**, es-pa-**ñol**, Ma-**drid**, pro-fe-**sor**
- 동사의 기본 모양(**원형**)은 모두 r로 끝나서 언제나 마지막을 세게 읽어요: ha-**blar** [아블**라**르] 말하다.

## 규칙을 벗어나면 악센트 부호를 찍어요
규칙대로 읽히지 않는 단어는 세게 읽을 모음 위에 작은 빗금(´)을 찍어요. 부호가 있으면 규칙보다 부호가 먼저예요.
- ca-**fé**: 모음으로 끝나는데 마지막을 세게 → 부호
- a-**diós**, ja-**món**: s·n으로 끝나는데 마지막을 세게 → 부호
- **nú**-me-ro: 뒤에서 셋째를 세게 → 부호
- 부호를 언제 찍고 어떤 단어를 구별하는지는 '강세 ②' 과에서 더 배워요.

## 규칙으로 찾아보기
| 단어 | 끝 글자 | 강세 |
| amigo | 모음 | a-**mi**-go |
| noches | s | **no**-ches |
| Carmen | n | **Car**-men |
| profesor | r | pro-fe-**sor** |
| café | 부호 | ca-**fé** |

## 자주 하는 실수
- 영어 습관대로 앞을 세게: hotel을 [**호**텔], Madrid를 [**매**드리드] → [오**뗄**], [마드**리**드]
- 강세 음절을 길게 끌기 → 세고 높게만 하고, 길이는 다른 음절과 비슷하게 해요.

## 확인 문제
?? tomate는 어디를 세게 읽을까요? :: ma예요. 모음으로 끝나니 뒤에서 둘째(to-ma-te).
?? profesor는 어디를 세게 읽을까요? :: sor예요. r로 끝나니 마지막(pro-fe-sor).
?? café는 모음으로 끝나는데 왜 마지막을 세게 읽을까요? :: 악센트 부호가 있기 때문이에요.

## 요약
| 단어 끝 | 강세 자리 | 예 |
| 모음 | 뒤에서 둘째 | a-mi-go, to-ma-te |
| n, s | 뒤에서 둘째 | Car-men, no-ches |
| 그 밖의 자음 | 마지막 | ho-tel, Ma-drid, ha-blar |
| 악센트 부호가 있음 | 부호가 있는 곳 | ca-fé, a-diós, nú-me-ro |`,
items: `amigo|친구 — a-MI-go (모음 끝: 뒤에서 둘째)
tomate|토마토 — to-MA-te (모음 끝)
noches|밤들 — NO-ches (s 끝: 뒤에서 둘째)
Carmen|까르멘 (이름) — CAR-men (n 끝: 뒤에서 둘째)
hablan|(그들은) 말해요 — HA-blan (n 끝)
hotel|호텔 — ho-TEL (l 끝: 마지막)
español|스페인어 — es-pa-ÑOL (l 끝)
Madrid|마드리드 — Ma-DRID (d 끝)
profesor|선생님(남자) — pro-fe-SOR (r 끝)
hablar|말하다 (원형) — ha-BLAR (r 끝)
café|커피 — ca-FÉ (부호)
papá|아빠 — pa-PÁ (부호)
papa|감자 (중남미) — PA-pa
número|번호 — NÚ-me-ro (부호)
chocolate|초콜릿 — cho-co-LA-te`,
ex: `a-mi-go|친구|모음 끝 → 뒤에서 둘째 mi
to-ma-te|토마토|모음 끝 → ma
Buenas noches.|안녕히 주무세요.|noches는 s 끝 → no
Carmen es profesora.|까르멘은 선생님이에요.|Carmen은 n 끝 → car, profesora는 모음 끝 → so
Es un hotel.|호텔이에요.|hotel은 l 끝 → 마지막 tel
Soy de Madrid.|저는 마드리드 출신이에요.|Madrid는 d 끝 → drid
Es profesor.|그는 선생님이에요.|r 끝 → sor
Un café, por favor.|커피 한 잔 주세요.|café는 부호가 있는 fé, favor는 r 끝 → vor
Es el número cinco.|5번이에요.|número는 부호 → nú
Hablo español.|저는 스페인어를 해요.|hablo는 모음 끝 → ha, español은 l 끝 → ñol`,
quiz: `amigo에서 세게 읽는 음절은?|mi|a|go|없다 >> 모음으로 끝나면 뒤에서 둘째.
hotel에서 세게 읽는 음절은?|tel|ho|둘 다 같다|없다 >> l로 끝나면 마지막.
profesor를 바르게 읽은 것은?|pro-fe-SOR|PRO-fe-sor|pro-FE-sor|모두 같은 세기 >> r로 끝나면 마지막 음절.
Carmen에서 세게 읽는 음절은?|Car|men|둘 다 같다|없다 >> n으로 끝나면 뒤에서 둘째.
café의 강세가 마지막 음절에 있는 이유는?|악센트 부호가 있어서|모음으로 끝나서|여성 명사여서|한 음절이라서 >> 부호가 있으면 규칙보다 부호가 먼저예요.
'아빠'는?|papá|papa|pápa|papaa >> papa(부호 없음)는 중남미에서 '감자'예요.` },
]);

LL.add('es', [
{ id: 'b7', lv: 1, t: 'grammar', u: '③ 강세와 생활 표현', o: 210, title: '"있어요?": hay', sub: '¿Hay café? — Sí, hay. / No, no hay.', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Hay café?** [**아**이 까**페**] — 커피 있어요?
- **Sí, hay. / No, no hay.** — 네, 있어요. / 아니요, 없어요.
- **Hay un hotel aquí.** [**아**이 운 오**뗄** 아**끼**] — 여기 호텔이 하나 있어요.

앞에서 soy, eres, es로 '~예요'를 말했어요. 오늘은 '~이 있어요, 없어요'를 말해요. 가게에서 물건을 찾을 때, 길에서 화장실을 찾을 때 바로 쓰는 표현이에요.

## 한 단어로 '있다': hay
**hay** [**아**이]는 '~이 있다'라는 뜻이에요. h는 소리가 없고 ay는 [아이]로 읽어요.
- 모양이 **절대 바뀌지 않아요.** 하나가 있어도, 여럿이 있어도 hay예요.
- 한국어 '커피 있어요'처럼 따로 주어가 없어요. 영어의 there is와 there are를 hay 하나로 말하는 셈이에요.

## 규칙 1: Hay + 명사 = ~이 있어요
- **Hay** un hotel. — 호텔이 하나 있어요.
- **Hay** dos hoteles. — 호텔이 두 개 있어요.
- **Hay** café. — 커피 있어요.
- 커피·물·빵처럼 양으로 말하는 것은 관사 없이 써요: Hay leche [**레**체]. 우유 있어요.
- 장소를 붙이려면 aquí(여기), cerca [**세**르까](가까이), 또는 **en** [엔](~에, ~안에) + 장소: Hay un perro **en** la casa. 집에 개가 한 마리 있어요.

## 규칙 2: 묻고 대답하기
- **¿Hay** café? — **Sí, hay.** / **No, no hay.**
- **¿Hay** un baño [**바**뇨] aquí? — 여기 화장실 있어요?
- '하나 있어요'라고 명사를 빼고 대답할 때는 **uno / una**: ¿Hay un banco [**반**꼬] cerca? — Sí, hay **uno**. (은행 가까이 있어요? — 네, 하나 있어요.)
- 숫자 과에서 배운 것처럼 명사 앞에서는 un, 명사 없이 혼자 쓸 때는 uno예요.

## 규칙 3: hay 뒤에는 el·la를 쓰지 않아요
hay는 '처음 꺼내는, 정해지지 않은 것'이 있다는 말이에요. 그래서 뒤에는 un·una, 숫자, 관사 없는 명사가 와요.
- ✓ Hay **un** banco cerca. / ✗ Hay **el** banco cerca.
- '그 은행이 어디에 있는지'처럼 정해진 것의 위치는 다른 동사(estar)로 말해요. '어디 있어요?' 과에서 배워요.

## 자주 하는 실수
- 여럿이라고 모양 바꾸기: hay는 언제나 hay예요. Hay dos perros.
- h를 소리 내서 [하이] → [**아**이]
- ✗ Hay el baño. → ✓ Hay un baño.

## 확인 문제
?? '고양이가 두 마리 있어요'를 스페인어로? :: Hay dos gatos.
?? ¿Hay cerveza?에 '아니요, 없어요'라고 하면? :: No, no hay.
?? Hay ___ farmacia aquí. 빈칸에 la와 una 중 무엇이 맞을까요? :: una

## 요약
| 하고 싶은 말 | 스페인어 |
| ~이 있어요 | Hay + 명사 |
| ~이 있어요? | ¿Hay + 명사? |
| 네, 있어요 / 아니요, 없어요 | Sí, hay. / No, no hay. |
| 하나 있어요 | Hay uno. / Hay una. |
| hay 뒤에 오는 것 | un·una, 숫자, 관사 없는 명사 |
| hay 뒤에 오지 않는 것 | el·la·los·las |`,
items: `hay|~이 있다 (모양이 바뀌지 않음) [아이]|¿Hay café?|커피 있어요?
cerca|가까이, 근처에 [세르까]|¿Hay un banco cerca?|근처에 은행 있어요?
en|~에, ~안에 [엔]|Hay un perro en la casa.|집에 개가 한 마리 있어요.
banco|은행 [반꼬]|Hay un banco aquí.|여기 은행이 있어요.
farmacia|약국 [파르마시아]|¿Hay una farmacia cerca?|근처에 약국 있어요?
baño|화장실 [바뇨]|¿Hay un baño aquí?|여기 화장실 있어요?
leche|우유 [레체]|Hay leche y pan.|우유와 빵이 있어요.
restaurante|식당 [ㄹ레스따우란떼]|Hay dos restaurantes aquí.|여기 식당이 두 곳 있어요.
plaza|광장 [쁠라사]|Hay una plaza cerca.|근처에 광장이 하나 있어요.`,
ex: `¿Hay café? — Sí, hay.|커피 있어요? — 네, 있어요.|[아이 까페 — 시 아이]
¿Hay cerveza? — No, no hay.|맥주 있어요? — 아니요, 없어요.|
Hay un hotel aquí.|여기 호텔이 하나 있어요.|[아이 운 오뗄 아끼]
Hay dos hoteles aquí.|여기 호텔이 두 개 있어요.|여럿이어도 hay
¿Hay un banco cerca? — Sí, hay uno.|근처에 은행 있어요? — 네, 하나 있어요.|명사 없이 '하나'는 uno
¿Hay una farmacia cerca? — Sí, hay una.|근처에 약국 있어요? — 네, 하나 있어요.|여성 명사면 una
¿Hay un baño aquí?|여기 화장실 있어요?|[아이 운 바뇨 아끼]
Hay un perro en la casa.|집에 개가 한 마리 있어요.|en = ~에, ~안에
Hay leche y pan.|우유와 빵이 있어요.|양으로 말하는 것은 관사 없이
¿Qué hay? — Hay paella.|뭐가 있어요? — 빠에야가 있어요.|[께 아이 — 아이 빠에야]
No hay agua.|물이 없어요.|`,
quiz: `'개가 두 마리 있어요'는?|Hay dos perros.|Hayn dos perros.|Hay dos perro.|Dos perros es. >> hay는 모양이 바뀌지 않아요.
¿Hay leche?에 '아니요, 없어요'는?|No, no hay.|No, hay no.|No, no es.|Sí, no hay. >> no는 동사(hay) 앞.
빈칸에 알맞은 말은? Hay ___ farmacia aquí.|una|la|el|las >> hay 뒤에는 정해지지 않은 것이 와요.
hay의 발음은?|[아이]|[하이]|[헤이]|[아] >> h는 소리가 없어요.
¿Hay un banco cerca?에 '네, 하나 있어요'라고 하면?|Sí, hay uno.|Sí, hay un.|Sí, es uno.|Sí, hay el. >> 명사 없이 혼자 쓸 때는 uno.` },
]);
