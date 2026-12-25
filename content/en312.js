/* 영어 312 — 초급 재설계 ⑦: 현재진행형 · 현재형과 진행형 · 과거진행형 · 미래 will */
LL.replace('en', [
{ id: 'g1', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 204, title: "진행 ① 지금 하고 있어요: I'm eating.", sub: 'am/is/are + -ing — 만드는 법, 부정과 질문', body: `
## 이 과에서 할 수 있게 되는 말
- **I'm eating lunch now.** [아임 이-팅 런치 나우] — 지금 점심 먹고 있어요.
- **It's raining.** [잇츠 레이닝] — 비가 오고 있어요.
- **What are you doing?** [왓 아r 유 두-잉] — 뭐 하고 있어요?

과거 네 과를 마쳤으니 이번에는 **진행**이에요. 습관 과에서 현재형(I eat)은 '평소의 일'이라고 배웠죠. 그렇다면 '지금 이 순간 하고 있는 일'은 어떻게 말할까요? 그게 이번 과의 **현재진행형**이에요.

## 왜 따로 필요할까요
한국어 '먹어요'는 '지금 먹는 중'과 '평소에 먹는다' 둘 다 될 수 있어요. 영어는 둘을 엄격하게 나눠요. 지금 점심을 먹는 사람이 I eat lunch. 라고 하면 '저는 (평소에) 점심을 먹는 사람이에요'처럼 들려요. 지금 진행 중인 일은 한국어 '-고 있다'처럼 **be동사 + -ing형**으로 말해요.

## 규칙 1: am/is/are + 동사-ing
- I**'m eating** lunch. / She**'s talking** on the phone. / They**'re playing** soccer.
- be동사는 주어에 맞춰요(I am, he is, they are). be동사를 빼면 틀린 문장이에요: ✗ I eating.

## 규칙 2: -ing 붙이는 법
| 동사 끝 | 규칙 | 예 |
| 대부분 | + ing | eat → eating, read → reading, play → playing |
| 소리 없는 -e | e를 빼고 + ing | make → making, come → coming |
| 짧은 모음 + 자음 하나 | 자음을 겹치고 + ing | run → running, sit → sitting, swim → swimming |
| -ie | ie → y + ing | lie → lying (눕다, 거짓말하다) |

## 규칙 3: 부정과 질문은 be동사 그대로
진행형의 도우미는 be동사라서, 부정과 질문은 be동사 문장과 똑같이 만들어요. do는 필요 없어요.
- 부정: He **isn't working** today. 그는 오늘 일하지 않아요.
- 질문: **Are** you **listening**? — Yes, I **am**. 듣고 있어요? — 네.
- 의문사: **What are** you **doing**? — I**'m cooking** dinner. 뭐 해요? — 저녁 하고 있어요.
- 날씨: **It's raining.** 비가 와요. / **It's snowing.** 눈이 와요. (지금 내리는 중이니까 진행형)

## 자주 하는 실수
- be동사 빼먹기: ✗ I watching TV. → ✓ I**'m watching** TV.
- 질문에 do: ✗ Do you watching TV? → ✓ **Are** you watching TV?

## 확인 문제
?? '지금 공부하고 있어요'를 영어로? :: I'm studying now.
?? run의 -ing형은? :: running (n을 겹쳐요)
?? You are watching TV. 를 질문으로 바꾸면? :: Are you watching TV?

## 요약
| 무엇 | 형태 | 예 |
| 현재진행형 | am/is/are + -ing | I'm eating. |
| -e로 끝남 | e 빼고 + ing | making |
| 짧은 모음 + 자음 | 자음 겹침 + ing | running |
| 부정 | be + not + -ing | He isn't working. |
| 질문 | be + 주어 + -ing? | Are you listening? |
| 날씨 | It's raining / snowing. | |`,
items: `rain|비가 오다; 비|It's raining.|비가 오고 있어요.
snow|눈이 오다; 눈|Look! It's snowing.|봐요! 눈이 와요.
cook|요리하다|I'm cooking dinner.|저녁 하고 있어요.
talk|이야기하다|She's talking on the phone.|그녀는 통화 중이에요.
listen|듣다 (귀 기울여)|Are you listening?|듣고 있어요?
run|달리다|She's running in the park.|그녀는 공원에서 달리고 있어요.
swim|수영하다|The kids are swimming.|아이들이 수영하고 있어요.
sleep|자다|The baby is sleeping.|아기가 자고 있어요.
wait for|~을 기다리다|We're waiting for the bus.|우리는 버스를 기다리고 있어요.
now|지금|I'm eating lunch now.|지금 점심 먹고 있어요.`,
ex: `I'm eating lunch now.|지금 점심 먹고 있어요.|am + -ing
It's cold today, and it's raining.|오늘은 춥고 비가 와요.|지금 내리는 비 → 진행형
She's talking on the phone.|그녀는 통화 중이에요.|is + -ing
They're playing soccer in the park.|그들은 공원에서 축구를 하고 있어요.|are + -ing
What are you doing? — I'm cooking dinner.|뭐 하고 있어요? — 저녁 하고 있어요.|의문사 + be + 주어 + -ing
Are you listening? — Yes, I am.|듣고 있어요? — 네.|짧은 대답은 be동사로
He isn't working today.|그는 오늘 일하지 않아요.|be + not + -ing
The baby is sleeping.|아기가 자고 있어요.|조용히 해 달라는 뜻으로도 써요
We're waiting for the bus.|우리는 버스를 기다리고 있어요.|wait for = ~을 기다리다
Look! It's snowing.|봐요! 눈이 와요.|지금 눈앞의 일
She's running in the park.|그녀는 공원에서 달리고 있어요.|run → running`,
quiz: `"지금 비가 오고 있어요"|It's raining now.|It rains now.|It's rain now.|It raining now. >> 지금 진행 중인 일은 be + -ing.
"run"의 -ing형은?|running|runing|runnning|runeing >> 짧은 모음 + 자음 하나는 자음을 겹쳐요.
"make"의 -ing형은?|making|makeing|makking|maked >> 소리 없는 e를 빼고 + ing.
"뭐 하고 있어요?"|What are you doing?|What do you doing?|What are you do?|What you are doing? >> 진행형의 질문은 be동사를 앞으로.
"그는 오늘 일하고 있지 않아요"|He isn't working today.|He doesn't working today.|He not working today.|He isn't work today. >> 진행형의 부정은 be + not + -ing.` },
]);

LL.add('en', [
{ id: 'g1b', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 205, title: "진행 ② 평소에 vs 지금: I work vs I'm working", sub: '습관과 지금 이 순간, 잠깐 동안의 일, 진행형으로 쓰지 않는 상태 동사', body: `
## 이 과에서 할 수 있게 되는 말
- **I usually take the subway, but I'm driving today.** — 보통은 지하철을 타는데 오늘은 운전해요.
- **I'm working from home this week.** — 이번 주에는 재택근무를 해요.
- **I know what you mean.** — 무슨 말인지 알아요. (✗ I'm knowing)

앞 과에서 현재진행형 만드는 법을 배웠어요. 이번 과는 언제 현재형을 쓰고 언제 진행형을 쓰는지 고르는 법이에요. 그리고 진행형으로 쓰지 **않는** 동사도 알아 둬요.

## 왜 고르기가 헷갈릴까요
한국어는 '운전해요' 하나로 '평소에'와 '지금'을 다 말할 수 있어서, 영어로 옮길 때 무엇을 써야 할지 망설여져요. 기준은 하나예요. **늘 그런 일인가, 지금(또는 요즘 잠깐) 벌어지는 일인가?**

## 규칙 1: 평소에는 현재형, 지금은 진행형
| 현재형 — 평소·늘 | 현재진행형 — 지금 이 순간 |
| I **work** at a bank. 은행에서 일해요. | I**'m working** now. 지금 일하는 중이에요. |
| He usually **walks** to work. | Today he**'s taking** a taxi. |
| 함께 쓰는 말: usually, always, every day | 함께 쓰는 말: now, right now, Look!, Listen! |

## 규칙 2: 요즘 잠깐 동안의 일도 진행형
지금 이 순간은 아니어도, **잠깐 동안만** 그런 일이면 진행형을 써요. 늘 그런 게 아니라는 느낌이에요.
- I**'m working** from home **this week**. 이번 주만 재택근무해요.
- I**'m reading** a good book **these days**. 요즘 좋은 책을 읽고 있어요.

## 규칙 3: 상태 동사는 진행형으로 쓰지 않아요
know(알다), like(좋아하다), love(사랑하다), want(원하다), need(필요하다), understand(이해하다), believe(믿다), have(가지고 있다)처럼 움직임이 아니라 **마음이나 상태**를 나타내는 동사를 **상태 동사**라고 해요. 상태는 '하는 중'이라고 할 수 없어서 지금의 일이라도 현재형을 써요.
- I **know** what you mean. (✗ I'm knowing)
- I **need** a new phone. (✗ I'm needing)
- 단, 같은 동사가 **동작**의 뜻일 때는 진행형이 돼요. have가 '먹다'일 때: I**'m having** lunch. 점심 먹는 중이에요. think가 '곰곰이 생각하는 중'일 때: I**'m thinking** about it. 생각해 보는 중이에요. (의견을 말하는 I **think** so. 는 상태라 현재형)

## 자주 하는 실수
- ✗ I'm wanting a coffee. → ✓ I **want** a coffee.
- ✗ I'm having a car. → ✓ I **have** a car. (가지고 있다는 상태)

## 확인 문제
?? I ___ what you mean. (know) :: know. know는 상태 동사예요.
?? 지금 샤워하는 중인 그녀: She ___ a shower. :: 's taking (She's taking a shower.)
?? '이번 주에는 재택근무해요'에 진행형을 쓰는 이유는? :: 잠깐 동안만 그런 일이라서요.

## 요약
| 무엇 | 쓰는 모양 | 예 |
| 습관·사실 | 현재형 | I work at a bank. |
| 지금 이 순간 | 현재진행형 | I'm working now. |
| 요즘 잠깐 | 현재진행형 | I'm working from home this week. |
| 상태 동사 | 현재형 | I know. I need it. |
| have(먹다), think(생각 중) | 진행형 가능 | I'm having lunch. |`,
items: `these days|요즘|I'm reading a good book these days.|요즘 좋은 책을 읽고 있어요.
this week|이번 주|I'm working from home this week.|이번 주에는 재택근무를 해요.
right now|바로 지금|I'm having lunch right now.|지금 점심 먹는 중이에요.
understand|이해하다 (상태 동사)|Do you understand?|이해했어요?
believe|믿다 (상태 동사)|I don't believe it!|믿을 수가 없어요!
need|필요하다 (상태 동사)|I need a new phone.|새 휴대폰이 필요해요.
mean|의미하다, 뜻하다|I know what you mean.|무슨 말인지 알아요.
drive|운전하다|I'm driving today.|오늘은 운전해요.
take the subway|지하철을 타다|I usually take the subway.|저는 보통 지하철을 타요.
sing|노래하다|Listen! Someone is singing.|들어 봐요! 누가 노래하고 있어요.`,
ex: `I usually take the subway, but I'm driving today.|보통은 지하철을 타는데 오늘은 운전해요.|평소 vs 오늘
I work at a bank, but I'm not working today.|은행에서 일하지만 오늘은 일 안 해요.|평소 vs 오늘
He usually walks to work, but today he's taking a taxi.|그는 보통 걸어서 출근하지만 오늘은 택시를 타요.|usually vs today
I'm working from home this week.|이번 주에는 재택근무를 해요.|잠깐 동안의 일
I'm reading a good book these days.|요즘 좋은 책을 읽고 있어요.|these days = 요즘
I know what you mean.|무슨 말인지 알아요.|상태 동사 → 현재형
I need a new phone.|새 휴대폰이 필요해요.|상태 동사 → 현재형
I'm having lunch right now.|지금 점심 먹는 중이에요.|have = 먹다 → 진행형 가능
I'm thinking about it.|생각해 보는 중이에요.|think = 생각 중 → 진행형
I think so.|그런 것 같아요.|의견 → 현재형
Listen! Someone is singing.|들어 봐요! 누가 노래하고 있어요.|Listen! → 지금`,
quiz: `I ___ what you mean.|know|am knowing|knowing|am know >> know는 상태 동사라 진행형으로 쓰지 않아요.
"평소에 저는 커피를 마셔요"|I drink coffee.|I'm drinking coffee.|I drinking coffee.|I'm drink coffee. >> 습관은 현재형.
"지금 점심 먹는 중이에요"|I'm having lunch now.|I'm have lunch now.|I having lunch now.|I has lunch now. >> have가 '먹다'일 때는 진행형이 돼요.
"Look! It ___." (snow)|'s snowing|snows|snow|is snow >> Look!은 지금 눈앞의 일이에요.
"새 휴대폰이 필요해요"|I need a new phone.|I'm needing a new phone.|I'm need a new phone.|I needing a new phone. >> need는 상태 동사예요.` },

{ id: 'g1c', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 206, title: '진행 ③ 그때 하고 있었어요: I was cooking.', sub: 'was/were + -ing — 배경과 사건(when), 동시에(while)', body: `
## 이 과에서 할 수 있게 되는 말
- **I was cooking when you called.** — 네가 전화했을 때 나는 요리하고 있었어.
- **What were you doing at nine last night?** — 어젯밤 9시에 뭐 하고 있었어요?
- **While I was studying, my brother was watching TV.** — 제가 공부하는 동안 남동생은 TV를 보고 있었어요.

현재진행형(I'm cooking)은 '지금 하고 있는 일'이었어요. 같은 원리로 be동사를 과거형 was, were로 바꾸면 '**그때** 하고 있던 일'이 돼요. 이것을 **과거진행형**이라고 해요.

## 왜 필요할까요
과거형(I cooked)은 '요리했다'는 사실을 한 덩어리로 말해요. 과거진행형(I was cooking)은 과거 어느 순간에 '요리하는 **중이었다**'는 장면을 보여 줘요. 그래서 이야기의 **배경**을 깔 때, 또는 '그때 뭐 하고 있었어?'에 대답할 때 써요.

## 규칙 1: was/were + -ing
- I **was cooking**. / They **were watching** TV.
- 부정: He **wasn't listening**. 그는 듣고 있지 않았어요.
- 질문: **Were** you **sleeping**? — No, I **wasn't**.
- 과거의 어느 때와 함께: What **were** you **doing at nine last night**? — I **was watching** a movie.

## 규칙 2: 배경은 과거진행, 끼어든 사건은 과거형 — when
길게 이어지던 일(배경) 중간에 짧은 일(사건)이 끼어들면, 배경은 과거진행형, 사건은 과거형으로 써요. when(~할 때)으로 이어요.
- I **was cooking** when you **called**. 요리하고 있었는데 네가 전화했어.
- I **was walking** home when I **saw** an accident. 집에 걸어가고 있는데 사고를 봤어요.
- 순서에 주의하세요. When you called, I **cooked**. 는 '네가 전화하자 (그다음에) 요리했다'는 뜻이 돼요.

## 규칙 3: 동시에 이어진 두 일 — while
while(~하는 동안)은 길게 이어진 일과 함께 써요. 두 일이 나란히 진행 중이었다면 둘 다 과거진행형이에요.
- **While** I **was studying**, my brother **was watching** TV.

## 더 알아 두기
'그보다 먼저 이미 ~했었다'처럼 과거의 순서를 더 섬세하게 말하는 시제는 중급 단계의 '이야기하는 시제' 과에서 배워요.

## 자주 하는 실수
- be동사 빼먹기: ✗ I cooking when you called. → ✓ I **was cooking** when you called.
- 끼어든 짧은 사건까지 진행형: ✗ I was cooking when you were calling. → ✓ when you **called**

## 확인 문제
?? '네가 전화했을 때 나는 자고 있었어'를 영어로? :: I was sleeping when you called.
?? They ___ watching TV. 빈칸에 was와 were 중? :: were
?? '어젯밤 9시에 뭐 하고 있었어요?'를 영어로? :: What were you doing at nine last night?

## 요약
| 무엇 | 형태 | 예 |
| 과거진행형 | was/were + -ing | I was cooking. |
| 부정 | wasn't/weren't + -ing | He wasn't listening. |
| 질문 | Was/Were + 주어 + -ing? | Were you sleeping? |
| 배경 + 사건 | 과거진행 + when + 과거형 | I was cooking when you called. |
| 동시에 | while + 과거진행 | While I was studying, … |`,
items: `when|~할 때 (접속사)|I was cooking when you called.|네가 전화했을 때 나는 요리하고 있었어.
while|~하는 동안|While I was studying, he was watching TV.|제가 공부하는 동안 그는 TV를 보고 있었어요.
accident|사고|I saw an accident.|사고를 봤어요.
take a shower|샤워하다|I was taking a shower.|샤워하고 있었어요.
shine|빛나다 (해가 비치다)|The sun was shining.|햇볕이 쨍쨍했어요.
arrive|도착하다|We were having dinner when she arrived.|그녀가 도착했을 때 우리는 저녁을 먹고 있었어요.
all morning|아침 내내|It was raining all morning.|아침 내내 비가 왔어요.
last night|어젯밤|What were you doing last night?|어젯밤에 뭐 하고 있었어요?`,
ex: `I was cooking when you called.|네가 전화했을 때 나는 요리하고 있었어.|배경 + 사건
I was taking a shower when you called.|네가 전화했을 때 샤워 중이었어.|was + -ing
What were you doing at nine last night? — I was watching a movie.|어젯밤 9시에 뭐 하고 있었어요? — 영화 보고 있었어요.|그때의 장면
It was raining all morning.|아침 내내 비가 왔어요.|길게 이어진 일
While I was studying, my brother was watching TV.|제가 공부하는 동안 남동생은 TV를 보고 있었어요.|while + 둘 다 진행
We were having dinner when she arrived.|그녀가 도착했을 때 우리는 저녁을 먹고 있었어요.|have = 먹다
I was walking home when I saw an accident.|집에 걸어가고 있는데 사고를 봤어요.|see → saw
He wasn't listening.|그는 듣고 있지 않았어요.|wasn't + -ing
Were you sleeping? — No, I wasn't.|자고 있었어요? — 아니요.|짧은 대답은 be동사로
The sun was shining.|햇볕이 쨍쨍했어요.|배경 묘사`,
quiz: `"샤워하고 있는데 네가 전화했어"|I was taking a shower when you called.|I took a shower when you were calling.|I was taking a shower when you were call.|I am taking a shower when you called. >> 배경은 과거진행, 끼어든 일은 과거형.
They ___ watching TV.|were|was|are being|did >> they의 과거 be동사는 were.
"어젯밤 9시에 뭐 하고 있었어요?"|What were you doing at nine last night?|What did you doing at nine last night?|What you were doing at nine last night?|What were you do at nine last night? >> 의문사 + were + 주어 + -ing.
"He wasn't listening"의 뜻은?|그는 듣고 있지 않았다|그는 듣지 않는다|그는 듣지 않을 것이다|그는 들은 적이 없다 >> 과거 어느 때 진행 중이 아니었던 일.
두 일이 동시에 이어졌을 때 쓰는 접속사는?|while|when|because|after >> while = ~하는 동안.` },
]);

LL.replace('en', [
{ id: 'g17', lv: 2, t: 'grammar', u: '③ 과거·진행·미래·완료', o: 207, title: "미래 ① will: 할게요, ~일 거예요", sub: "말하는 순간의 결정·약속·예측 — I'll, won't, Will you ~?", body: `
## 이 과에서 할 수 있게 되는 말
- **The phone's ringing. — I'll get it!** [아일 겟 잇] — 전화 울려요. — 제가 받을게요!
- **I'll call you tomorrow.** — 내일 전화할게요.
- **You'll love it.** [유일 러브 잇] — 정말 좋아할 거예요.

과거와 진행을 배웠으니 이제 **미래**예요. 영어에는 '미래형'이라는 동사 모양이 따로 없어요. 대신 will, be going to, 진행형 같은 몇 가지 방법을 상황에 따라 골라 써요. 이 과에서는 가장 기본인 **will**을 배워요.

## 왜 will일까요
will은 do, did처럼 다른 동사 앞에 붙는 **조동사**예요. 그래서 규칙이 아주 단순해요.
- will 뒤에는 언제나 **동사원형**: I will **go**. (✗ will goes, ✗ will to go)
- 주어가 누구든 같은 모양: I will, she will, they will. 3인칭 -s도 없어요.

한국어로는 '-ㄹ게요'(결정·약속)와 '-ㄹ 거예요'(예측)에 해당해요.

## 규칙 1: 모양 — 줄임, 부정, 질문
- 줄임: I'll [아일], you'll, he'll, she'll, it'll [이를], we'll, they'll
- 부정: will not → **won't** [워운트]. 입문 때 배운 '오우' 소리를 살려야 want [완트]와 구별돼요.
- 질문: will을 주어 앞으로: **Will** you be home tonight? — Yes, I **will**. / No, I **won't**.

## 규칙 2: 쓰임 — 결정, 약속, 예측
- **말하는 순간 정한 일**: The phone's ringing. — **I'll get it!** / (메뉴를 보다가) **I'll have** the pasta.
- **약속·제안**: **I'll call** you tomorrow. / I promise I **won't be** late again. / **I'll help** you.
- **예측·의견**: I think it**'ll be** sunny tomorrow. / You**'ll love** it. / Don't worry. Everything **will be** OK.

## 규칙 3: Will you ~? 로 부탁하기, Shall I ~? 로 제안하기
- **Will you help me?** — 좀 도와줄래요? 친한 사이의 부탁이에요. 더 공손하게는 Could you ~?를 써요(중급에서 배워요).
- **Shall I** carry that for you? — 그거 들어 드릴까요? 상대를 위해 내가 해 줄지 묻는 말이에요. 주로 영국 영어이고, 미국에서는 **Do you want me to** carry that? 이 더 흔해요.

## 자주 하는 실수
- will 뒤에 to: ✗ I will to go. → ✓ I **will go**.
- will에 -s: ✗ She wills come. → ✓ She **will come**.

## 확인 문제
?? '내일 전화할게요'를 영어로? :: I'll call you tomorrow.
?? will not을 줄이면, 그리고 소리는? :: won't [워운트]
?? 전화가 울리는 순간 '제가 받을게요!'는? :: I'll get it!

## 요약
| 무엇 | 형태 | 예 |
| 기본 | will + 동사원형 | I will go. |
| 줄임 | I'll, she'll, it'll | I'll call you. |
| 부정 | won't + 원형 | I won't tell anyone. |
| 질문 | Will + 주어 + 원형? | Will you be home? |
| 쓰임 | 순간의 결정, 약속, 예측 | I'll get it! / You'll love it. |
| 제안 | Shall I ~? (영국) / Do you want me to ~? (미국) | |`,
items: `will|~할 것이다, ~할게요 (조동사)|I will call you.|전화할게요.
I'll|I will의 줄임 [아일]|I'll get it!|제가 받을게요!
won't|will not의 줄임 [워운트]|I won't tell anyone.|아무에게도 말하지 않을게요.
tomorrow|내일|I'll call you tomorrow.|내일 전화할게요.
promise|약속하다|I promise I won't be late again.|다시는 안 늦을게요, 약속해요.
soon|곧|She'll be here soon.|그녀는 곧 올 거예요.
ring|(전화·벨이) 울리다|The phone's ringing.|전화가 울려요.
help|돕다|Will you help me?|좀 도와줄래요?
carry|들고 가다, 나르다|Shall I carry that for you?|그거 들어 드릴까요?
sunny|화창한|It'll be sunny tomorrow.|내일은 화창할 거예요.
everything|모든 것|Everything will be OK.|다 괜찮을 거예요.`,
ex: `The phone's ringing. — I'll get it!|전화 울려요. — 제가 받을게요!|말하는 순간의 결정
I'll have the pasta, please.|파스타로 할게요.|메뉴를 보다가 정함
I'll call you tomorrow.|내일 전화할게요.|약속
I promise I won't be late again.|다시는 안 늦을게요, 약속해요.|won't + 원형
I won't tell anyone.|아무에게도 말하지 않을게요.|won't = will not
I think you'll love this book.|네가 이 책을 정말 좋아할 것 같아.|의견 예측
It'll be sunny tomorrow.|내일은 화창할 거예요.|it'll [이를]
She'll be here soon.|그녀는 곧 올 거예요.|she will → she'll
Will you be home tonight? — Yes, I will.|오늘 밤 집에 있을 거예요? — 네.|will 질문
Will you help me? — Sure.|좀 도와줄래요? — 그럼요.|부탁
Shall I carry that for you?|그거 들어 드릴까요?|제안 (주로 영국)
Don't worry. Everything will be OK.|걱정 마요. 다 괜찮을 거예요.|예측`,
quiz: `전화가 울릴 때 "제가 받을게요!"|I'll get it!|I'm going to get it!|I get it!|I'm getting it tomorrow! >> 말하는 순간 정한 일은 will.
"I won't tell anyone"의 뜻은?|아무에게도 말하지 않을게|아무에게도 말하고 싶지 않아|아무도 나에게 말하지 않았다|아무도 원하지 않는다 >> won't = will not.
"그녀는 곧 올 거예요"|She'll be here soon.|She'll is here soon.|She wills be here soon.|She will to be here soon. >> will + 동사원형, -s 없음.
will 바로 뒤에 오는 동사 모양은?|동사원형|-ing형|과거형|to + 동사원형 >> will go, will be.
"won't"는 무엇의 줄임?|will not|want not|would not|was not >> [워운트]. want [완트]와 소리가 달라요.` },
]);
