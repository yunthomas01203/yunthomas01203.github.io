/* 영어 311 — 초급 재설계 ⑥: 과거 — was/were · 규칙 -ed · 불규칙 15 · didn't와 Did you ~? */
LL.replace('en', [
{ id: 'g16', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 200, title: '과거 ① was와 were: 어제는 ~였어요', sub: 'am·is → was, are → were — wasn\'t, Were you ~?, ~ ago', body: `
## 이 과에서 할 수 있게 되는 말
- **I was tired yesterday.** [아이 워즈 타이어r드 예스터r데이] — 어제 피곤했어요.
- **Were you at home last night? — No, I wasn't.** — 어젯밤에 집에 있었어요? — 아니요.
- **There were a lot of people at the concert.** — 콘서트에 사람이 많았어요.

지금까지 배운 문장은 모두 **현재**, 곧 지금이나 평소의 일이었어요. 이번 단원에서는 시간을 옮겨 과거·진행·미래·완료를 차례로 배워요. 첫 과는 가장 단순한 be동사의 과거예요.

## 왜 동사 모양을 바꿀까요
한국어는 '피곤해요 → 피곤**했**어요'처럼 '-았/었-'을 넣어 과거를 나타내요. 영어는 동사 **모양 자체**를 과거형으로 바꿔요. 이렇게 시간을 동사 모양으로 나타내는 것을 **시제**라고 해요. 다행히 be동사의 과거형은 **was**와 **were** 두 개뿐이에요.

## 규칙 1: am·is → was, are → were
| 주어 | 현재 | 과거 |
| I | am | **was** |
| he, she, it, 한 사람·물건 | is | **was** |
| you, we, they, 여럿 | are | **were** |

- I **was** tired. / She **was** a teacher. / It **was** cold last night.
- We **were** in Busan last week. / The movies **were** great.
- 과거형은 줄여 쓰지 않아요. I'm처럼 I was를 줄이는 모양은 없어요.

## 규칙 2: 부정과 질문은 현재와 같은 방법
- 부정: was not → **wasn't** [워즌트], were not → **weren't** [워r언트]: I **wasn't** hungry.
- 질문: was, were를 주어 앞으로: **Were** you at home? / **Was** it expensive?
- 짧은 대답: Yes, I **was**. / No, it **wasn't**.
- '있었어요'도 같아요: **There was** a party. / **There were** a lot of people.

## 규칙 3: 과거를 나타내는 시간 표현
- **yesterday** 어제, **last** night 어젯밤, **last** week 지난주, **last** year 작년
- 숫자 + **ago** = 지금부터 ~ 전: two days **ago** 이틀 전, three years **ago** 3년 전
- **in** + 연도: in 2020
- last, ago 앞에는 전치사를 쓰지 않아요. (✗ in last week)

## 자주 하는 실수
- ago를 한국어 순서대로: ✗ before three years → ✓ three years **ago**
- you에 was: ✗ You was late. → ✓ You **were** late. you는 한 명이어도 were예요.

## 확인 문제
?? '어제 바빴어요'를 영어로? :: I was busy yesterday.
?? They ___ at home last night. 빈칸에 was와 were 중? :: were
?? '3년 전에'를 영어로? :: three years ago

## 요약
| 무엇 | 형태 | 예 |
| I, he, she, it | was | I was tired. |
| you, we, they | were | We were in Busan. |
| 부정 | wasn't, weren't | It wasn't cold. |
| 질문 | Was/Were + 주어? | Were you at home? |
| 있었어요 | There was / There were | There was a party. |
| 시간 표현 | yesterday, last ~, ~ ago | three years ago |`,
items: `was|am·is의 과거형 (~였다, ~에 있었다)|I was tired yesterday.|어제 피곤했어요.
were|are의 과거형|We were in Busan last week.|우리는 지난주에 부산에 있었어요.
wasn't|was not의 줄임|I wasn't hungry.|배고프지 않았어요.
weren't|were not의 줄임|They weren't at home.|그들은 집에 없었어요.
yesterday|어제|It was cold yesterday.|어제는 추웠어요.
last night|어젯밤|Were you at home last night?|어젯밤에 집에 있었어요?
last week|지난주|I was very busy last week.|지난주에 정말 바빴어요.
ago|(지금부터) ~ 전에|Two years ago, I was a student.|2년 전에 저는 학생이었어요.
concert|콘서트, 공연|There were a lot of people at the concert.|콘서트에 사람이 많았어요.
party|파티|There was a party last night.|어젯밤에 파티가 있었어요.`,
ex: `I was tired yesterday.|어제 피곤했어요.|I + was
She was a teacher.|그녀는 선생님이었어요.|she + was
It was cold last night.|어젯밤은 추웠어요.|날씨의 it + was
We were in Busan last week.|우리는 지난주에 부산에 있었어요.|we + were, ~에 있었다
The movie was great!|영화 정말 좋았어요!|was + 형용사
I wasn't hungry.|배고프지 않았어요.|wasn't = was not
Were you at home yesterday? — No, I wasn't.|어제 집에 있었어요? — 아니요.|be동사 과거 질문
Was it expensive? — Yes, it was.|비쌌어요? — 네.|짧은 대답
There was a problem with my phone.|제 휴대폰에 문제가 있었어요.|There was
There were a lot of people at the concert.|콘서트에 사람이 많았어요.|There were + 복수
Two years ago, I was a student.|2년 전에 저는 학생이었어요.|~ ago = ~ 전에`,
quiz: `"Were you tired?"의 부정 짧은 대답은?|No, I wasn't.|No, I didn't.|No, I weren't.|No, I wasn't be. >> be동사로 물으면 be동사로 대답해요.
"3년 전에"|three years ago|before three years|three years before ago|ago three years >> 숫자 + ago.
They ___ at home last night.|were|was|are|did >> they의 과거는 were.
"어젯밤에 추웠어요"|It was cold last night.|It cold was last night.|It were cold last night.|It is cold last night. >> it + was.
"콘서트에 사람이 많았어요"|There were a lot of people at the concert.|There are a lot of people at the concert.|There was being people at the concert.|It were a lot of people at the concert. >> 과거 + 여럿 = There were.` },
]);

LL.add('en', [
{ id: 'g16b', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 201, title: '과거 ② 규칙 동사: worked, played, studied', sub: '-ed 붙이는 법과 세 가지 소리 [트]·[드]·[이드]', body: `
## 이 과에서 할 수 있게 되는 말
- **I worked late yesterday.** [아이 웍트 레잇 예스터r데이] — 어제 늦게까지 일했어요.
- **We watched a movie last night.** — 어젯밤에 영화를 봤어요.
- **She studied English for three hours.** — 그녀는 영어를 세 시간 공부했어요.

앞 과에서 be동사의 과거 was, were를 배웠어요. 이번에는 일반동사의 과거예요. 대부분의 동사는 끝에 **-ed**를 붙이면 과거형이 돼요. 이렇게 정해진 규칙을 따르는 동사를 **규칙 동사**라고 해요.

## 왜 이번엔 쉬울까요: 주어를 따지지 않아요
현재형은 주어가 3인칭 단수일 때 -s를 붙여야 했죠. 과거형은 **주어가 누구든 같은 모양**이에요. I worked, she worked, they worked. 외울 것은 -ed를 붙이는 철자와 그 소리뿐이에요.

## 규칙 1: -ed 붙이는 법
| 동사 끝 | 규칙 | 예 |
| 대부분 | + ed | work → worked, play → played, watch → watched |
| -e | + d | live → lived, like → liked |
| 자음 + y | y → ied | study → studied, try → tried (모음 + y는 + ed: play → played) |
| 짧은 모음 + 자음 하나 | 자음을 겹치고 + ed | stop → stopped, plan → planned |

## 규칙 2: -ed의 세 가지 소리
3인칭 -s처럼 -ed도 앞소리에 따라 소리가 달라요.
- **[트]**: 울리지 않는 소리(p, k, s, sh, ch, f) 뒤 — worked [웍트], stopped [스탑트], watched [와치트]
- **[드]**: 울리는 소리와 모음 뒤 — played [플레이드], called [콜-드], lived [리브드]
- **[이드]**: t, d 뒤 — wanted [원티드], needed [니-디드]
- [이드]일 때만 음절이 하나 늘어요. worked는 한 음절 [웍트]예요. [워크드]처럼 세 박자로 말하지 마세요.

## 규칙 3: 과거형이 나타내는 것
과거형은 **이미 끝난 일**을 말해요. 그래서 yesterday, last week, ~ ago 같은 '끝난 때'와 함께 자주 써요.
- I **called** my mom this morning. 오늘 아침에 엄마한테 전화했어요.
- She **lived** in Canada for two years. 그녀는 캐나다에서 2년 살았어요. (지금은 아니에요.)

## 자주 하는 실수
- 철자: ✗ studyed, stoped → ✓ **studied**, **stopped**
- 소리: ✗ worked [워크드], watched [와치드] → ✓ [웍트], [와치트] 한 음절

## 확인 문제
?? study의 과거형은? :: studied
?? wanted의 -ed는 어떻게 소리 날까요? :: [이드]. 원-티드, 두 음절이에요.
?? stop의 과거형은? :: stopped (p를 겹쳐요)

## 요약
| 무엇 | 규칙 | 예 |
| 기본 | + ed | worked, played |
| -e | + d | lived |
| 자음 + y | -ied | studied |
| 짧은 모음 + 자음 | 자음 겹침 + ed | stopped |
| 소리 | [트] / [드] / [이드] | worked / played / wanted |
| 주어 | 상관없이 같은 모양 | I worked. She worked. |`,
items: `worked|일했다 [웍트]|I worked late yesterday.|어제 늦게까지 일했어요.
played|놀았다, (경기를) 했다 [플레이드]|He played soccer after school.|그는 방과 후에 축구를 했어요.
watched|봤다 [와치트]|We watched a movie last night.|어젯밤에 영화를 봤어요.
lived|살았다 [리브드]|She lived in Canada for two years.|그녀는 캐나다에서 2년 살았어요.
studied|공부했다|She studied English for three hours.|그녀는 영어를 세 시간 공부했어요.
tried|해 봤다, 노력했다|I tried kimchi for the first time.|김치를 처음 먹어 봤어요.
stopped|멈췄다, 들렀다|We stopped at a café on the way.|가는 길에 카페에 들렀어요.
wanted|원했다 [원티드]|I wanted a new phone.|새 휴대폰을 갖고 싶었어요.
needed|필요했다 [니-디드]|I needed help.|도움이 필요했어요.
called|전화했다, 불렀다 [콜-드]|My mom called me this morning.|오늘 아침에 엄마가 저한테 전화했어요.
planned|계획했다|They planned a trip to Jeju.|그들은 제주 여행을 계획했어요.
missed|놓쳤다, 그리워했다 [미스트]|I missed the bus.|버스를 놓쳤어요.`,
ex: `I worked late and missed the bus.|늦게까지 일해서 버스를 놓쳤어요.|worked [웍트], missed [미스트]
We watched a movie last night.|어젯밤에 영화를 봤어요.|watched [와치트]
I studied English for three hours yesterday.|어제 영어를 세 시간 공부했어요.|study → studied
We stopped at a café on the way.|가는 길에 카페에 들렀어요.|stop → stopped
She lived in Canada for two years.|그녀는 캐나다에서 2년 살았어요.|live → lived
My mom called me this morning.|오늘 아침에 엄마가 저한테 전화했어요.|called [콜-드]
He played soccer after school.|그는 방과 후에 축구를 했어요.|played [플레이드]
I wanted a new phone.|새 휴대폰을 갖고 싶었어요.|wanted [원티드]
I needed help.|도움이 필요했어요.|needed [니-디드]
It rained all day.|하루 종일 비가 왔어요.|rain → rained
They planned a trip to Jeju.|그들은 제주 여행을 계획했어요.|plan → planned`,
quiz: `wanted의 -ed 발음은?|[이드]|[트]|[드]|발음 안 함 >> t, d 뒤에서는 [이드].
worked의 -ed 발음은?|[트]|[드]|[이드]|[에드] >> 울리지 않는 k 뒤에서는 [트]. [워크드]가 아니에요.
"study"의 과거형은?|studied|studyed|studed|studdied >> 자음 + y → ied.
"stop"의 과거형은?|stopped|stoped|stopt|stopping >> 짧은 모음 + 자음 하나는 자음을 겹쳐요.
"worked"는 몇 음절일까요?|1음절|2음절|3음절|4음절 >> [웍트] 한 음절이에요.` },

{ id: 'g16c', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 202, title: '과거 ③ 불규칙 동사: went, had, saw', sub: '자주 쓰는 동사일수록 불규칙 — 먼저 외울 15개', body: `
## 이 과에서 할 수 있게 되는 말
- **I went to Jeju three years ago.** [아이 웬트 투 제주] — 3년 전에 제주도에 갔어요.
- **I bought this jacket last week.** [아이 보-트 디스 재킷] — 지난주에 이 재킷을 샀어요.
- **She told me the news this morning.** — 그녀가 오늘 아침 그 소식을 말해 줬어요.

앞 과에서 -ed를 붙이는 규칙 동사를 배웠어요. 그런데 go, have, see처럼 가장 자주 쓰는 동사들은 -ed를 붙이지 않고 모양이 완전히 바뀌어요. 이런 동사를 **불규칙 동사**라고 해요. 이 과에서는 그중 가장 자주 쓰는 15개만 먼저 외워요. 나머지는 이 단원 끝의 정리 과에서 모아서 배워요.

## 왜 불규칙일까요
영어는 오래전 모양이 바뀌어 왔는데, 사람들이 매일 쓰는 동사는 워낙 자주 써서 옛날 모양이 그대로 남았어요. 그래서 불규칙 동사는 숫자는 많지 않지만 **매일 쓰는 말**이에요. 반대로 말하면, 이 15개만 알아도 과거 이야기의 상당 부분을 말할 수 있어요. 규칙 동사처럼 **주어가 누구든 같은 모양**이에요.

## 규칙 1: 모음만 바뀌는 무리
| 원래 | 과거 | 뜻 |
| come | came [케임] | 왔다 |
| give | gave [게이브] | 줬다 |
| eat | ate [에잇] | 먹었다 |
| get | got [갓] | 얻었다, 받았다 |
| see | saw [쏘-] | 봤다 |
| take | took [툭] | 가져갔다, 탔다 |

## 규칙 2: 끝이 -t, -d로 바뀌는 무리
| 원래 | 과거 | 뜻 |
| have | had [해드] | 가졌다, 먹었다 |
| make | made [메이드] | 만들었다 |
| say | said [쎄드] | 말했다 |
| tell | told [토울드] | 말해 줬다 |
| leave | left [레프트] | 떠났다, 두고 왔다 |
| buy | bought [보-트] | 샀다 |
| think | thought [쏘-트] | 생각했다 |

- buy → bought, think → thought는 '-ought [오-트]'로 끝나요. 철자에 gh가 있지만 소리 나지 않아요.
- **said**는 [세이드]가 아니라 [쎄드]예요.

## 규칙 3: 완전히 다른 모양
| 원래 | 과거 | 뜻 |
| go | went [웬트] | 갔다 |
| do | did [디드] | 했다 |

- do는 '하다'라는 동사로도, 도우미 동사로도 써요. 과거의 도우미 did는 다음 과에서 배워요.

## 자주 하는 실수
- 규칙처럼 -ed 붙이기: ✗ goed, buyed, eated → ✓ **went**, **bought**, **ate**
- bought와 brought 섞기: bought는 buy(사다), brought는 bring(가져오다)의 과거예요.

## 확인 문제
?? go의 과거형은? :: went
?? buy의 과거형은? :: bought [보-트]
?? said는 어떻게 소리 날까요? :: [쎄드]

## 요약
| 무리 | 동사 |
| 모음이 바뀜 | come-came, give-gave, eat-ate, get-got, see-saw, take-took |
| -t·-d로 끝남 | have-had, make-made, say-said, tell-told, leave-left |
| -ought | buy-bought, think-thought |
| 완전히 다름 | go-went, do-did |
| 공통 | 주어에 상관없이 같은 모양 |`,
items: `went|갔다 (go의 과거)|We went to Jeju three years ago.|우리는 3년 전에 제주도에 갔어요.
had|가졌다, 먹었다 (have의 과거)|I had a great time.|정말 즐거웠어요.
did|했다 (do의 과거)|I did my homework.|숙제를 했어요.
made|만들었다 (make의 과거)|I made a mistake.|제가 실수했어요.
got|얻었다, 받았다 (get의 과거)|I got a new job!|새 직장을 구했어요!
saw|봤다 (see의 과거)|I saw Tom at the station.|역에서 톰을 봤어요.
came|왔다 (come의 과거)|He came home late.|그는 늦게 집에 왔어요.
took|탔다, 가져갔다 (take의 과거)|We took a taxi.|우리는 택시를 탔어요.
gave|줬다 (give의 과거)|She gave me a present.|그녀가 저한테 선물을 줬어요.
said|말했다 [쎄드] (say의 과거)|He said nothing.|그는 아무 말도 안 했어요.
told|말해 줬다 (tell의 과거)|She told me the news.|그녀가 그 소식을 말해 줬어요.
ate|먹었다 (eat의 과거)|I ate too much.|너무 많이 먹었어요.
bought|샀다 (buy의 과거)|I bought this jacket last week.|지난주에 이 재킷을 샀어요.
thought|생각했다 (think의 과거)|I thought about you.|당신 생각을 했어요.
left|떠났다, 두고 왔다 (leave의 과거)|I left my umbrella on the bus.|버스에 우산을 두고 내렸어요.`,
ex: `I bought this jacket last week.|지난주에 이 재킷을 샀어요.|buy → bought
She told me the news this morning.|그녀가 오늘 아침 그 소식을 말해 줬어요.|tell → told
I left my umbrella on the bus.|버스에 우산을 두고 내렸어요.|leave → left
We went to Jeju three years ago.|우리는 3년 전에 제주도에 갔어요.|go → went
I had a great time.|정말 즐거웠어요.|have → had
I saw Tom at the station.|역에서 톰을 봤어요.|see → saw
He came home late.|그는 늦게 집에 왔어요.|come → came
I ate too much.|너무 많이 먹었어요.|eat → ate
She gave me a present.|그녀가 저한테 선물을 줬어요.|give → gave
I made a mistake.|제가 실수했어요.|make → made
We took a taxi.|우리는 택시를 탔어요.|take → took
I got a new job!|새 직장을 구했어요!|get → got`,
quiz: `"buy"의 과거형은?|bought|buyed|brought|boughten >> brought는 bring의 과거예요.
"go"의 과거형은?|went|goed|gone|wented >> 완전히 다른 모양이에요.
"say"의 과거형 said의 소리는?|[쎄드]|[세이드]|[쎄이]|[사이드] >> 철자와 달리 [쎄드].
"그녀가 저한테 선물을 줬어요"|She gave me a present.|She gived me a present.|She give me a present.|She given me a present. >> give → gave.
"어제 많이 먹었어요"|I ate a lot yesterday.|I eated a lot yesterday.|I eat a lot yesterday.|I eaten a lot yesterday. >> eat → ate.` },

{ id: 'g16d', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 203, title: "과거 ④ didn't와 Did you ~?", sub: 'did + 동사원형 — 주어를 묻는 Who called you?', body: `
## 이 과에서 할 수 있게 되는 말
- **I didn't sleep well last night.** [아이 디든트 슬립- 웰] — 어젯밤에 잠을 잘 못 잤어요.
- **Did you see the game? — Yes, I did.** — 경기 봤어요? — 네.
- **What did you do last weekend?** — 지난 주말에 뭐 했어요?

현재형의 부정과 질문에는 도우미 do, does를 썼죠(I don't…, Do you…?). 과거형도 같은 방법인데, 도우미가 **did** 하나로 바뀌어요. 앞의 두 과에서 배운 과거형(worked, went)을 묻고 부정하는 법이에요.

## 왜 did를 쓸까요
현재와 마찬가지로 일반동사는 스스로 not을 달거나 앞으로 나가지 못해요. 그래서 도우미가 일을 맡는데, 과거라는 표시도 도우미 **did**가 가져가요. 그러면 원래 동사는 **동사원형**으로 돌아가요. 주어가 누구든 did 하나예요. does와 달리 따질 게 없어요.

## 규칙 1: 부정 — didn't + 동사원형
- I **didn't go** to school yesterday. (✗ didn't went)
- She **didn't eat** breakfast. (✗ didn't ate)
- didn't = did not. 말할 때는 대부분 didn't예요.

## 규칙 2: 질문 — Did + 주어 + 동사원형?
- **Did** you **see** the game? — Yes, I **did**. / No, I **didn't**.
- 의문사 질문: **What did** you **do** last weekend? / **Where did** you **go**? — I went to Busan.
- be동사 과거는 did 없이 그대로예요: **Were** you at home? / How **was** your weekend? 주말 어땠어요?

## 규칙 3: 주어를 묻는 과거 질문 — did 없음
현재에서 배운 것처럼, 의문사가 주어 자리에 있으면 순서를 바꾸지 않아요. 이때는 동사를 그대로 과거형으로 써요.
- **Who called** you last night? 어젯밤에 누가 너한테 전화했어? (who = 주어)
- **Who did** you **call** last night? 어젯밤에 너는 누구한테 전화했어? (who = 목적어)
- **What happened?** 무슨 일이야? (✗ What did happen?)

## 자주 하는 실수
- did 뒤에 과거형: ✗ Did you saw it? → ✓ Did you **see** it?
- 주어를 묻는데 did: ✗ Who did make this cake? → ✓ Who **made** this cake?

## 확인 문제
?? I went to school. 을 부정문으로 바꾸면? :: I didn't go to school.
?? You saw the movie. 를 질문으로 바꾸면? :: Did you see the movie?
?? '무슨 일 있었어요?'를 영어로? :: What happened?

## 요약
| 무엇 | 형태 | 예 |
| 부정 | didn't + 원형 | I didn't go. |
| 질문 | Did + 주어 + 원형? | Did you see it? |
| 짧은 대답 | Yes, 주어 did. / No, 주어 didn't. | Yes, I did. |
| 의문사 질문 | 의문사 + did + 주어 + 원형? | Where did you go? |
| 주어를 물음 | 의문사 + 과거형? | Who called you? |
| be동사 과거 | did 없이 | Were you there? |`,
items: `didn't|did not의 줄임 (~하지 않았다)|I didn't sleep well.|잠을 잘 못 잤어요.
sleep|자다|Did you sleep well?|잘 잤어요?
happen|일어나다, 생기다|What happened?|무슨 일이에요?
weekend|주말|How was your weekend?|주말 어땠어요?
game|경기, 게임|Did you see the game?|경기 봤어요?
call|전화하다|Who called you?|누가 전화했어요?
early|일찍|Why did you leave early?|왜 일찍 갔어요?
cake|케이크|Who made this cake?|누가 이 케이크를 만들었어요?`,
ex: `I didn't sleep well last night.|어젯밤에 잠을 잘 못 잤어요.|didn't + 원형
I didn't go to school yesterday.|어제 학교에 안 갔어요.|✗ didn't went
Did you see the game last night? — Yes, it was amazing!|어젯밤 경기 봤어요? — 네, 대단했어요!|did + 원형
Did you sleep well?|잘 잤어요?|아침 인사로 자주 써요
Did she call you? — No, she didn't.|그녀가 전화했어요? — 아니요.|주어가 누구든 did
What did you do last weekend?|지난 주말에 뭐 했어요?|의문사 + did + 주어 + 원형
Where did you go? — I went to Busan.|어디 갔었어요? — 부산에 갔어요.|대답은 과거형
Why did you leave early?|왜 일찍 갔어요?|why + did
How was your weekend?|주말 어땠어요?|be동사 과거는 did 없이
Who called you last night?|어젯밤에 누가 너한테 전화했어?|주어를 묻는 질문: did 없음
Who did you call last night?|어젯밤에 너는 누구한테 전화했어?|목적어를 묻는 질문: did 있음
What happened?|무슨 일이에요?|✗ What did happen?`,
quiz: `"어제 학교에 안 갔어요"|I didn't go to school yesterday.|I didn't went to school yesterday.|I don't went to school yesterday.|I not go to school yesterday. >> didn't + 동사원형.
"누가 이 케이크를 만들었어요?"|Who made this cake?|Who did make this cake?|Who did made this cake?|Who makes did this cake? >> who가 주어면 did 없이 과거형.
"무슨 일이에요?"|What happened?|What did happen?|What happens did?|What was happen? >> what이 주어라 did를 쓰지 않아요.
"Did you ___ him?" (see)|see|saw|seen|seeing >> did 뒤에는 동사원형.
"Did you like it?"에 '네'라고 짧게 대답하면?|Yes, I did.|Yes, I liked.|Yes, I do.|Yes, I was. >> did로 물으면 did로 대답해요.` },
]);
