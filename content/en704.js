/* 영어 704 — 중상급(lv4) 문법 재설계 ④: g43(무생물 주어와 영어식 발상)을 둘로 + g44(시제 심화)의 앞 두 과 */
LL.terms('en', `
무생물 주어|사람이 아닌 사물·사건·생각을 주어로 세워 사람에게 작용하게 하는 문장. The rain kept us inside(비 때문에 우리는 안에 있었다).
가벼운 동사|have, take, give, make처럼 뜻이 약하고 뒤의 명사가 실제 뜻을 나르는 동사. take a break, have a look.
미래진행|will be + -ing. 미래의 어느 때에 하고 있을 일, 또는 예정대로 될 일을 나타낸다. This time tomorrow, I'll be flying.
미래완료|will have + 과거분사. 미래의 어느 때까지 이미 끝나 있을 일을 나타낸다. By June, I'll have finished.
미래완료진행|will have been + -ing. 미래의 어느 때까지 계속해 온 기간을 나타낸다. By December, I'll have been working here for ten years.
`);

LL.replace('en', [
{ id: 'g43', lv: 4, t: 'grammar', u: '① 고급 문법', o: 112, title: `무생물 주어: What brings you here? The road takes you to the station.`, sub: `원인을 주어로 · 이동과 계기의 bring·take·lead · 정보와 가능의 show·enable·let`, body: `
## 이 과에서 할 수 있게 되는 말
- **What brings you to Seoul?** — 서울엔 어쩐 일이세요?
- **This road will take you to the station.** — 이 길로 가면 역이 나와요.
- **The scholarship enabled her to study abroad.** — 장학금 덕분에 그녀는 유학할 수 있었다.

앞의 동사 패턴 과에서 make + 목적어 + 형용사, prevent A from -ing를 배웠어요. 이 동사들의 주어 자리에 사람 대신 **사물이나 사건**을 세우면 아주 영어다운 문장이 돼요. 이런 문장을 **무생물 주어** 문장이라고 해요.

## 왜 사물을 주어로 세울까요
한국어는 사람을 주어로 두고 원인을 '~ 때문에, ~ 덕분에'로 말해요. '비 때문에 우리는 못 나갔다.' 영어도 Because of the rain, we couldn't go out.이라고 할 수 있어요. 하지만 영어는 '무엇이 누구에게 무엇을 했나'의 틀을 좋아해서 원인을 주어로 세우는 일이 많아요. **The rain kept us inside.** 문장이 짧아지고 원인이 맨 앞에 와서 힘이 생겨요.

## 규칙 1: 원인을 주어로 — make, keep, prevent, force
- The news **made** her cry. 그 소식을 듣고 그녀는 울었다.
- Heavy traffic **made** us an hour late. 심한 교통 체증 때문에 우리는 한 시간 늦었다.
- Coffee **keeps** me awake at night. 커피를 마시면 밤에 잠이 안 와요.
- Illness **prevented** him **from** attending the meeting. 그는 병 때문에 회의에 참석하지 못했다.
- The rain **forced** them **to** cancel the game. 비 때문에 그들은 경기를 취소해야 했다.

## 규칙 2: 이동과 계기 — bring, take, lead
- **What brings you** to Seoul? (무엇이 당신을 서울로 데려왔나요?)
- This road **will take you** to the station.
- A ten-minute walk **will bring you** to the beach. 10분 걸으면 해변이에요.
- **What led you to** become a teacher? 어떻게 교사가 되셨어요?
- The decision **led to** serious problems. 그 결정은 심각한 문제로 이어졌다.

## 규칙 3: 정보와 가능 — show, say, tell, enable, let
- Recent research **shows** that sleep improves memory. 최근 연구에 따르면 수면은 기억력을 높인다.
- The sign **says** the museum is closed on Mondays. 표지판에 박물관은 월요일 휴관이라고 쓰여 있다.
- His face **told** me he was angry. 그의 표정을 보니 화가 났다는 걸 알 수 있었다.
- The scholarship **enabled** her **to** study abroad.
- This app **lets** you translate menus instantly. 이 앱을 쓰면 메뉴를 바로 번역할 수 있다.

## 비슷한 표현과의 차이: 결과를 만드는 동사들
| 동사 | 틀 | 뜻 |
| make | + 목적어 + 형용사·동사원형 | ~하게 만들다 (감정·상태) |
| keep | + 목적어 + 형용사 | 계속 ~한 상태로 두다 |
| prevent, keep | + 목적어 + from -ing | ~하지 못하게 하다 |
| force | + 목적어 + to | 어쩔 수 없이 ~하게 하다 |
| enable, allow | + 목적어 + to | ~할 수 있게 해 주다 |
| let | + 목적어 + 동사원형 | ~하게 해 주다 (구어) |
| lead to | + 명사 | ~으로 이어지다 |

## 문체와 격식
- Research shows, The data suggest, The report says 같은 무생물 주어는 뉴스·보고서의 기본 문장이에요.
- What brings you here?는 가게·병원·사무실에서 '무슨 일로 오셨어요?'로 아주 흔해요.
- 너무 억지로 만들면 번역투가 돼요. Lack of money keeps me from traveling.은 문법은 맞지만 딱딱해요. 대화라면 I can't afford to travel.이 자연스러워요.

## 자주 하는 실수
- ✗ This road goes you to the station. → ✓ This road **takes** you to the station.
- ✗ The scholarship made me to study abroad. → ✓ The scholarship **enabled me to** study abroad. (made me study는 '억지로 시켰다'는 뜻이 돼요)

## 확인 문제
?? '여긴 어쩐 일이세요?'를 영어식으로? :: What brings you here?
?? '커피를 마시면 잠이 안 와요'를 coffee로 시작하면? :: Coffee keeps me awake.
?? '병 때문에 그는 일하지 못했다'를 illness로 시작하면? :: Illness prevented him from working.

## 요약
| 한국어 생각 | 영어식 무생물 주어 |
| ~ 때문에 늦었다 | The traffic made us late. |
| ~하면 잠이 안 온다 | Coffee keeps me awake. |
| ~ 때문에 못 했다 | Illness prevented him from working. |
| 어쩐 일이세요? | What brings you here? |
| 이 길로 가면 ~ | This road takes you to … |
| ~에 따르면 | Research shows that … |
| ~ 덕분에 할 수 있었다 | The scholarship enabled her to … |`,
items: `What brings you here?|여긴 어쩐 일이세요?|What brings you to Seoul?|서울엔 어쩐 일이세요?
take someone to|(길·교통이) ~에 데려다주다|This bus will take you to the airport.|이 버스를 타면 공항에 가요.
lead to|~으로 이어지다|The decision led to serious problems.|그 결정은 심각한 문제로 이어졌다.
What led you to|어떻게 ~하게 되셨어요?|What led you to become a teacher?|어떻게 교사가 되셨어요?
keep someone awake|잠을 못 자게 하다|Coffee keeps me awake.|커피를 마시면 잠이 안 와요.
force someone to|어쩔 수 없이 ~하게 하다|The rain forced them to cancel.|비 때문에 그들은 취소해야 했다.
enable someone to|~할 수 있게 해 주다|The scholarship enabled her to study abroad.|장학금 덕분에 그녀는 유학할 수 있었다.
scholarship|장학금|She won a scholarship.|그녀는 장학금을 받았다.
The sign says|표지판에 ~라고 쓰여 있다|The sign says "No parking."|표지판에 '주차 금지'라고 쓰여 있다.
can't afford to|~할 여유가 없다|I can't afford to travel this year.|올해는 여행 갈 여유가 없어요.`,
ex: `The news made her cry.|그 소식을 듣고 그녀는 울었다.|make + 목적어 + 동사원형
Heavy traffic made us an hour late.|심한 교통 체증 때문에 우리는 한 시간 늦었다.|make + 목적어 + 형용사
Coffee keeps me awake at night.|커피를 마시면 밤에 잠이 안 온다.|keep + 목적어 + 형용사
Illness prevented him from attending the meeting.|그는 병 때문에 회의에 참석하지 못했다.|prevent from
The rain forced them to cancel the game.|비 때문에 그들은 경기를 취소해야 했다.|force + 목적어 + to
What brings you to Seoul?|서울엔 어쩐 일이세요?|bring
This road will take you to the station.|이 길로 가면 역이 나와요.|take
A ten-minute walk will bring you to the beach.|10분 걸으면 해변이에요.|bring
What led you to become a teacher?|어떻게 교사가 되셨어요?|lead + 목적어 + to
Recent research shows that sleep improves memory.|최근 연구에 따르면 수면은 기억력을 향상시킨다.|show
The sign says the museum is closed on Mondays.|표지판에 박물관은 월요일에 휴관이라고 쓰여 있다.|say
His face told me he was angry.|그의 표정을 보니 화가 났다는 걸 알 수 있었다.|tell
The scholarship enabled her to study abroad.|장학금 덕분에 그녀는 유학할 수 있었다.|enable + 목적어 + to
This app lets you translate menus instantly.|이 앱을 쓰면 메뉴를 즉시 번역할 수 있다.|let + 목적어 + 동사원형`,
quiz: `"여긴 어쩐 일이세요?"(영어식)|What brings you here?|Why do you come here?|What makes you here?|How are you here for? >> 무생물 주어 what + bring.
"이 길로 가면 역이 나와요"|This road will take you to the station.|If you go this road, the station comes.|This road goes you to station.|You take this road the station. >> 길이 사람을 데려간다는 take.
"커피를 마시면 잠이 안 온다"|Coffee keeps me awake.|Coffee makes me not sleeping.|If I drink coffee, sleep doesn't come.|Coffee prevents me sleep. >> keep + 목적어 + 형용사.
"장학금 덕분에 유학할 수 있었다"|The scholarship enabled me to study abroad.|The scholarship enabled me studying abroad.|Thanks scholarship, I could study abroad it.|The scholarship made me to study abroad. >> enable + 목적어 + to.
"비 때문에 그들은 경기를 취소해야 했다"|The rain forced them to cancel the game.|The rain forced them cancel the game.|The rain forced them from canceling the game.|The rain forced to them cancel the game. >> force + 목적어 + to.` },

{ id: 'g43b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 113, title: `명사 중심 표현: He's an early riser. Let's take a break.`, sub: `사람을 명사로 말하기 · 가벼운 동사 + 명사 · 형용사로 정도와 느낌 더하기`, body: `
## 이 과에서 할 수 있게 되는 말
- **He's an early riser.** — 그는 일찍 일어나는 사람이에요.
- **Let's take a break.** — 잠깐 쉬어요.
- **She gave me a big smile.** — 그녀는 나에게 활짝 웃어 주었다.

앞 과에서 주어 자리를 사람에서 사물로 바꿔 봤어요. 이번에는 동사로 할 말을 **명사**로 바꾸는 영어의 습관이에요. 어휘 과에서 take a break, have a look 같은 표현을 많이 만났는데, 왜 그렇게 말하는지를 문법으로 정리해요.

## 왜 명사로 말할까요
한국어는 '그는 수영을 잘해요', '일찍 일어나요'처럼 동사로 사람을 설명해요. 영어는 He's **a good swimmer**.처럼 그 사람을 '어떤 사람'이라는 명사로 분류하는 말을 즐겨 써요. 또 동사 하나(look) 대신 **have a look**처럼 뜻이 약한 동사와 명사를 함께 써요. 이런 have, take, give, make를 **가벼운 동사**라고 해요. 명사로 바꾸면 앞에 형용사를 붙일 수 있어서 a **quick** look, a **big** smile처럼 정도와 느낌을 섬세하게 더할 수 있어요.

## 규칙 1: 사람을 명사로 — 형용사 + -er 명사
- He's **a good swimmer**. = He swims well.
- She's **a great cook**. 그녀는 요리를 아주 잘해요. (cooker는 '조리 기구'예요)
- I'm **not a big drinker**. 저는 술을 많이 안 마셔요.
- He's **an early riser**. 그는 아침형 인간이에요.
- She's **a fast learner**. 그녀는 배우는 게 빨라요.

## 규칙 2: 가벼운 동사 + 명사
동사마다 어울리는 명사가 정해져 있어요. 연어처럼 통째로 익히세요.
- **have** a look, a rest, a chat, a try: I'll **have a look**. 한번 볼게요.
- **take** a break, a shower, a walk, a look: Let's **take a break**.
- **give** someone a smile, a call, a hand: Can you **give me a hand**? 좀 도와줄래?
- **make** a decision, a mistake, an effort: We need to **make a decision** today. 오늘 결정을 내려야 해요.

## 규칙 3: 형용사로 정도·느낌 더하기
- I'll **take a quick look**. 금방 한번 볼게요.
- She **gave me a big smile**.
- We **had a long chat** last night. 어젯밤에 오래 이야기를 나눴어요.
- He **made a real effort** to be friendly. 그는 친근하게 대하려고 정말 애썼다.
- Why don't you **give it a try**? 한번 해 보는 게 어때?

## 비슷한 표현과의 차이: 동사와 명사 표현
| 동사 | 명사 표현 | 느낌 |
| I'll look at it. | I'll have a look at it. | 한 번, 가볍게, 부드럽게 |
| She smiled at me. | She gave me a smile. | 나에게 건넨 하나의 행동 |
| Let's rest. | Let's take a break. | 일·공부 중 잠깐 쉬기 |
| He swims well. | He's a good swimmer. | 그 사람의 특징 |
| I decided. | I made a decision. | 결정이라는 결과를 강조 |

## 문체와 격식
- have a look, have a go(한번 해 보다)는 영국 구어에서 특히 흔하고, 미국에서는 take a look을 많이 써요.
- 명사 표현은 말을 부드럽고 덜 직접적으로 만들어요. 반대로 글에서 명사를 지나치게 쌓으면 읽기 어려운데, 이것은 고급 단계의 학술 문체 과(명사화)에서 다뤄요.

## 자주 하는 실수
- ✗ She's a good cooker. → ✓ She's a good **cook**.
- ✗ I did a mistake. → ✓ I **made** a mistake. (mistake, decision, effort는 make)
- ✗ He's a good swimming. → ✓ He's a good **swimmer**.

## 확인 문제
?? '그는 요리를 잘해요'를 명사로? :: He's a good cook.
?? '잠깐 쉬자'를 take로? :: Let's take a break.
?? I'll have a look.과 I'll look.의 차이는? :: have a look은 한 번 가볍게 본다는 느낌으로 더 부드러워요.

## 요약
| 무엇 | 예 | 뜻 |
| 사람을 명사로 | a good swimmer | 수영을 잘하는 사람 |
| | an early riser | 일찍 일어나는 사람 |
| have + 명사 | have a look, have a chat | 보다, 얘기하다 |
| take + 명사 | take a break, take a walk | 쉬다, 산책하다 |
| give + 명사 | give me a hand | 도와주다 |
| make + 명사 | make a decision | 결정하다 |
| 형용사 더하기 | a quick look, a big smile | 정도·느낌 |`,
items: `a good swimmer|수영을 잘하는 사람|He's a good swimmer.|그는 수영을 잘해요.
a great cook|요리를 아주 잘하는 사람|She's a great cook.|그녀는 요리를 아주 잘해요.
an early riser|일찍 일어나는 사람|He's an early riser.|그는 일찍 일어나는 사람이에요.
not a big drinker|술을 많이 안 마시는 사람|I'm not a big drinker.|저는 술을 많이 안 마셔요.
a fast learner|빨리 배우는 사람|She's a fast learner.|그녀는 배우는 게 빨라요.
have a look|한번 보다|Let me have a look.|제가 한번 볼게요.
take a break|잠깐 쉬다|Let's take a break.|잠깐 쉬어요.
give someone a hand|~를 도와주다|Can you give me a hand?|좀 도와줄래?
make a decision|결정을 내리다|We need to make a decision.|결정을 내려야 해요.
have a chat|이야기를 나누다|We had a long chat.|우리는 오래 이야기를 나눴어요.
give it a try|한번 해 보다|Why don't you give it a try?|한번 해 보는 게 어때?`,
ex: `He's an early riser.|그는 일찍 일어나는 사람이다.|명사 중심
He's a good swimmer.|그는 수영을 잘한다.|형용사 + -er 명사
She's a great cook.|그녀는 요리를 아주 잘한다.|cook = 요리하는 사람
I'm not a big drinker.|저는 술을 많이 안 마셔요.|big + drinker
She's a fast learner.|그녀는 배우는 게 빠르다.|fast + learner
She gave me a big smile.|그녀는 나에게 활짝 웃어 주었다.|give + 사람 + 명사
Let's take a break.|잠깐 쉬어요.|take + 명사
I'll take a quick look.|금방 한번 볼게요.|형용사로 정도 더하기
Can you give me a hand?|좀 도와줄래?|give a hand
We need to make a decision today.|오늘 결정을 내려야 해요.|make + 명사
We had a long chat last night.|어젯밤에 오래 이야기를 나눴어요.|have + 명사
He made a real effort to be friendly.|그는 친근하게 대하려고 정말 애썼다.|make an effort
Why don't you give it a try?|한번 해 보는 게 어때?|give it a try`,
quiz: `"그는 수영을 잘한다"(명사 중심)|He's a good swimmer.|He's a good swimming.|He's a well swimmer.|He's good at swimmer. >> 형용사 + -er 명사.
"그녀는 요리를 아주 잘한다"|She's a great cook.|She's a great cooker.|She's a great cooking.|She's great cook. >> 요리하는 사람은 cook, cooker는 조리 기구.
"실수했어요"|I made a mistake.|I did a mistake.|I took a mistake.|I had a mistake. >> mistake는 make와 짝.
"잠깐 쉬어요"|Let's take a break.|Let's do a break.|Let's make a break.|Let's give a break. >> break는 take와 짝.
She gave me a big smile.과 뜻이 가장 가까운 것은?|She smiled at me warmly.|She gave me a present.|She laughed at me.|She made me smile. >> give + 사람 + a smile = ~에게 웃어 주다.` },

{ id: 'g44', lv: 4, t: 'grammar', u: '① 고급 문법', o: 114, title: `시제 심화 ① 미래진행과 미래완료: I'll be flying, I'll have finished`, sub: `미래의 그때 하고 있을 일 · 예정과 공손한 확인 · 그때까지 끝나 있을 일 · by와 by the time`, body: `
## 이 과에서 할 수 있게 되는 말
- **This time tomorrow, I'll be flying to Paris.** — 내일 이 시간엔 파리로 날아가고 있을 거야.
- **By next June, I'll have finished my degree.** — 내년 6월이면 학위를 마쳤을 거예요.
- **Will you be using the printer this afternoon?** — 오늘 오후에 프린터 쓰실 예정인가요?

초급에서 will과 진행형, 현재완료를 배웠고, 중급에서 과거완료로 '과거의 어느 때보다 먼저'를 말했어요. 이번에는 기준점을 **미래**로 옮겨요. 그때 무엇을 하고 있을지는 **미래진행**, 그때까지 무엇이 끝나 있을지는 **미래완료**로 말해요.

## 왜 미래에도 진행과 완료가 필요할까요
한국어도 '내일 이 시간엔 비행기 안에 있을 거야', '6월이면 졸업했을 거야'처럼 미래를 기준으로 말해요. 영어는 이것을 시제로 정확히 나눠요. 과거완료(had left)가 '과거 기준점에서 이미'였다면, 미래완료(will have left)는 '미래 기준점에서 이미'예요. 원리는 같고 기준점만 옮겨 가요.

## 규칙 1: 미래진행 will be + -ing — 그때 하고 있을 일
- This time tomorrow, I**'ll be flying** to Paris.
- This time next week, I**'ll be lying** on a beach in Bali. 다음 주 이맘때면 발리 해변에 누워 있을 거야.
- Don't call at eight. We**'ll be having** dinner. 8시엔 전화하지 마. 저녁 먹고 있을 거야.
- When you arrive, I**'ll be waiting** at the gate. 네가 도착하면 게이트에서 기다리고 있을게.

## 규칙 2: 미래진행의 또 다른 쓰임 — 예정대로, 그리고 공손한 확인
따로 마음먹지 않아도 일정상 자연히 일어날 일을 말해요. 그래서 상대의 계획을 묻는 **부드러운 확인**이 돼요.
- I**'ll be seeing** her at the meeting anyway. 어차피 회의에서 그녀를 볼 거야.
- **Will you be using** the printer this afternoon? (쓸 예정인지 확인)
- **Will you be paying** by card? 카드로 계산하시겠어요?
- We**'ll be landing** in about twenty minutes. 약 20분 뒤 착륙하겠습니다.

## 규칙 3: 미래완료 will have + 과거분사 — 그때까지 끝나 있을 일
'그때까지는'의 **by**, '~할 때쯤에는'의 **by the time**과 자주 함께 써요.
- **By** next June, I**'ll have finished** my degree.
- **By the time** you arrive, the movie **will have started**. 네가 도착할 때쯤이면 영화가 시작했을 거야.
- I**'ll have read** the report **by** Monday. 월요일까지는 보고서를 다 읽어 둘게요.
- **By** December, I**'ll have been living** here for five years. 12월이면 여기 산 지 5년이 된다. (**미래완료진행**: 그때까지 계속된 기간)
- by the time 뒤는 미래라도 현재형이에요: ✗ by the time you will arrive

## 비슷한 표현과의 차이: 미래를 말하는 네 가지 모양
| 문장 | 뜻 |
| I'll finish the report at 5. | 5시에 끝낼 것이다 (그 시점에 끝내는 동작) |
| I'll be writing the report at 5. | 5시엔 쓰고 있을 것이다 (진행 중) |
| I'll have finished the report by 5. | 5시까지는 끝나 있을 것이다 |
| I'll have been writing it for 3 hours by 5. | 5시면 세 시간째 쓰는 중일 것이다 |

## 문체와 격식
- Will you use the car tonight?는 '오늘 밤 차 좀 써 줄래?' 같은 요청으로 들릴 수 있어요. Will you be using …?은 계획만 묻기 때문에 더 공손해요. 그래서 점원·승무원 안내에 많이 나와요.
- 대화에서는 미래완료 대신 I'll be done by six. / I'll be finished by June.도 많이 써요.

## 자주 하는 실수
- ✗ By next month, I'll finish the project already. → ✓ By next month, I**'ll have finished** the project.
- ✗ This time tomorrow, I'll fly to Paris. → '그 시간에 진행 중'이면 ✓ I**'ll be flying** to Paris.

## 확인 문제
?? '내일 이 시간엔 시험을 보고 있을 거야'를 영어로? :: This time tomorrow, I'll be taking an exam.
?? By the time we get there, the store ___. (닫혀 있을 것이다) :: will have closed
?? Will you be using the car tonight?가 Will you use the car tonight?보다 공손한 이유는? :: 부탁이 아니라 예정만 묻는 확인으로 들리기 때문이에요.

## 요약
| 시제 | 형태 | 예 |
| 미래진행 | will be + -ing | I'll be flying. |
| 예정·공손한 확인 | Will you be + -ing? | Will you be paying by card? |
| 미래완료 | will have + 과거분사 | I'll have finished by June. |
| 미래완료진행 | will have been + -ing | I'll have been living here for 5 years. |
| 함께 쓰는 말 | by, by the time + 현재형 | By the time you arrive, … |`,
items: `this time tomorrow|내일 이 시간에|This time tomorrow, I'll be flying.|내일 이 시간엔 비행 중일 거야.
this time next week|다음 주 이맘때|This time next week, I'll be on holiday.|다음 주 이맘때면 휴가 중일 거야.
by next June|내년 6월까지는|By next June, I'll have graduated.|내년 6월이면 졸업했을 거예요.
by the time|~할 때쯤에는 (이미)|By the time you arrive, we'll have eaten.|네가 도착할 때쯤이면 우린 다 먹었을 거야.
degree|학위|I'll have finished my degree by June.|6월이면 학위를 마쳤을 거예요.
anyway|어차피, 어쨌든|I'll be seeing her anyway.|어차피 그녀를 볼 거야.
pay by card|카드로 계산하다|Will you be paying by card?|카드로 계산하시겠어요?
land|착륙하다|We'll be landing soon.|곧 착륙하겠습니다.
be done|다 끝나다|I'll be done by six.|6시면 다 끝나요.`,
ex: `This time tomorrow, I'll be lying on a beach in Bali.|내일 이 시간엔 발리 해변에 누워 있을 거야.|미래진행
This time tomorrow, I'll be flying to Paris.|내일 이 시간엔 파리로 날아가고 있을 거야.|미래진행
Don't call at eight. We'll be having dinner.|8시엔 전화하지 마. 저녁 먹고 있을 거야.|그때 하고 있을 일
When you arrive, I'll be waiting at the gate.|네가 도착하면 게이트에서 기다리고 있을게.|미래진행
I'll be seeing her at the meeting anyway.|어차피 회의에서 그녀를 볼 거야.|예정대로 될 일
Will you be using the printer this afternoon?|오늘 오후에 프린터 쓰실 예정인가요?|공손한 확인
Will you be paying by card?|카드로 계산하시겠어요?|점원의 공손한 질문
We'll be landing in about twenty minutes.|약 20분 뒤 착륙하겠습니다.|기내 안내
By next June, I'll have finished my degree.|내년 6월이면 학위를 마쳤을 것이다.|미래완료
By the time you arrive, the movie will have started.|네가 도착할 때쯤이면 영화가 시작했을 거야.|by the time + 현재형
I'll have read the report by Monday.|월요일까지는 보고서를 다 읽어 둘게요.|by + 시점
By December, I'll have been living here for five years.|12월이면 여기 산 지 5년이 된다.|미래완료진행
I'll be done by six.|6시면 다 끝나요.|대화체`,
quiz: `"내일 이 시간엔 비행기 안일 거야"|This time tomorrow, I'll be flying.|This time tomorrow, I'll fly.|This time tomorrow, I fly will.|This time tomorrow, I'll have flown. >> 그 시점에 진행 중인 일은 미래진행.
"다음 달이면 프로젝트를 끝냈을 것이다"|By next month, I'll have finished the project.|By next month, I'll finish the project already.|By next month, I finished the project.|By next month, I'm finishing the project. >> 미래 기준점까지 끝나 있을 일은 미래완료.
By the time you ___ here, we'll have left.|get|will get|will have got|got >> by the time 뒤는 미래라도 현재형.
상대의 계획을 부드럽게 확인하는 말은?|Will you be using the car tonight?|Will you use the car tonight?|Use the car tonight?|You must use the car tonight? >> 미래진행은 예정만 묻는 공손한 확인.
"12월이면 여기서 일한 지 10년이 된다"|By December, I'll have been working here for ten years.|By December, I'm working here for ten years.|By December, I'll work here for ten years.|By December, I've been working here for ten years. >> 미래 기준점까지 계속된 기간은 미래완료진행.` },

{ id: 'g44b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 115, title: `시제 심화 ② 과거에서 본 미래와 이야기의 현재형`, sub: `was going to · was about to · would · 농담·줄거리·중계의 현재형 · 헤드라인의 시제`, body: `
## 이 과에서 할 수 있게 되는 말
- **I was going to call you, but my phone died.** — 전화하려고 했는데 휴대폰이 꺼졌어.
- **I was about to leave when you called.** — 네가 전화했을 때 막 나가려던 참이었어.
- **So this guy walks into a café and orders a coffee.** — 그래서 어떤 남자가 카페에 들어가서 커피를 시키는 거야.

앞 과에서는 기준점을 미래로 옮겼어요. 이번에는 반대로 **과거의 한 시점에서 바라본 미래**, 그리고 지난 일을 일부러 **현재형**으로 말하는 경우예요. 중급의 '남의 말 전하기' 과에서 will이 would로 바뀌는 시제 후퇴를 배웠는데, 그것도 과거에서 본 미래의 한 예예요.

## 왜 기준점을 옮길까요
한국어도 '전화하려고 했는데', '막 나가려던 참이었어'처럼 과거 속의 계획을 말하고, 이야기할 때는 '그래서 걔가 들어오는 거야'처럼 지난 일을 현재형으로 생생하게 말해요. 영어도 똑같아요. 과거 속 계획은 **be going to, be about to**를 과거로 바꾸고, 생생하게 말할 때는 현재형을 써요.

## 규칙 1: was going to, was about to, would
- I **was going to** call you, but my phone died. (계획했지만 하지 못함)
- We **were going to** eat out, but it started raining. 외식하려고 했는데 비가 오기 시작했어.
- I **was about to** leave when you called. (막 ~하려던 참)
- He said he **would** help. / I knew you **would** understand. 네가 이해할 줄 알았어.
- The train **was supposed to** arrive at six. 기차는 6시에 도착하기로 되어 있었다. (중급 조동사 ③ 과)

## 규칙 2: 이야기·줄거리·중계의 현재형
- So this guy **walks** into a café and **orders** a coffee with no coffee. (농담)
- In the movie, a robot **falls** in love with a human. 그 영화에서 로봇이 인간과 사랑에 빠진다. (줄거리)
- Son **passes** to Kane, Kane **shoots**… and **scores**! (스포츠 중계)
- In the book, the author **argues** that cities should be built for people. 저자는 책에서 도시가 사람을 위해 지어져야 한다고 주장한다. (책 내용 인용)

## 규칙 3: 헤드라인의 시제
신문 제목은 짧게 쓰려고 정해진 규칙이 있어요.
- 현재형 = 막 일어난 일: **Earthquake Hits** Northern Japan 일본 북부에 지진 발생
- to + 동사원형 = 앞으로 할 일: **President to Visit** Seoul 대통령, 서울 방문 예정
- 과거분사 = 수동(be 생략): **Bridge Closed** After Storm 폭풍 후 다리 폐쇄
- 관사와 be동사는 대개 빼요.

## 비슷한 표현과의 차이: 과거 속의 미래
| 표현 | 뜻 | 예 |
| was going to | 하려고 했다 (대개 못 함) | I was going to call you. |
| was about to | 막 하려던 참이었다 | I was about to leave. |
| was supposed to | 하기로 되어 있었다 (약속·일정) | It was supposed to arrive at 6. |
| would | (그때 보기에) ~할 것이다 | I knew you would understand. |

## 문체와 격식
- 농담·일화의 현재형은 말할 때 생생함을 줘요. 글로 쓰는 이야기는 대개 과거형으로 일관해요.
- 줄거리 요약과 '저자가 ~라고 말한다'의 현재형은 리뷰·보고서·학술 글의 관습이에요. 한 단락 안에서 현재와 과거를 섞지 마세요.

## 자주 하는 실수
- ✗ I will call you, but I forgot. → ✓ I **was going to** call you, but I forgot.
- ✗ In the movie, a girl found a door and opens it. → ✓ … a girl **finds** a door and **opens** it. (줄거리는 현재형으로 일관)

## 확인 문제
?? '나가려던 참에 비가 오기 시작했다'를 about으로? :: I was about to go out when it started to rain.
?? 헤드라인 Minister to Resign의 뜻은? :: 장관이 사임할 예정이다 (to + 동사원형 = 앞으로)
?? 영화 줄거리를 소개할 때 주로 쓰는 시제는? :: 현재형

## 요약
| 무엇 | 형태 | 예 |
| 못 이룬 계획 | was going to | I was going to call you. |
| 막 ~하려던 참 | was about to | I was about to leave. |
| 과거에서 본 미래 | would | He said he would help. |
| 농담·중계 | 현재형 | This guy walks into a café … |
| 줄거리·인용 | 현재형 | A robot falls in love … |
| 헤드라인 | 현재형 / to + 동사 / 과거분사 | Earthquake Hits Japan |`,
items: `was going to|~하려고 했다 (못 함)|I was going to call you, but I forgot.|전화하려고 했는데 잊었어.
was about to|막 ~하려던 참이었다|I was about to leave when you called.|네가 전화했을 때 막 나가려던 참이었어.
was supposed to|~하기로 되어 있었다|The train was supposed to arrive at six.|기차는 6시에 도착하기로 되어 있었다.
my phone died|휴대폰이 꺼졌다|My phone died on the way.|오는 길에 휴대폰이 꺼졌어.
eat out|외식하다|We were going to eat out.|우리는 외식하려고 했어.
fall in love with|~와 사랑에 빠지다|A robot falls in love with a human.|로봇이 인간과 사랑에 빠진다.
score|득점하다|Kane shoots and scores!|케인이 슛, 골인!
argue|주장하다|The author argues that cities should be built for people.|저자는 도시가 사람을 위해 지어져야 한다고 주장한다.
headline|(신문) 제목|Headlines often use the present tense.|신문 제목에는 현재형을 자주 쓴다.`,
ex: `I was going to call you, but my phone died.|전화하려고 했는데 휴대폰이 꺼졌어.|못 이룬 계획
We were going to eat out, but it started raining.|외식하려고 했는데 비가 오기 시작했어.|was going to
I was about to leave when you called.|네가 전화했을 때 막 나가려던 참이었어.|was about to
I knew you would understand.|네가 이해할 줄 알았어.|과거에서 본 미래 would
He said he would help.|그는 돕겠다고 했다.|시제 후퇴
The train was supposed to arrive at six.|기차는 6시에 도착하기로 되어 있었다.|was supposed to
So this guy walks into a café and orders a coffee with no coffee.|그래서 어떤 남자가 카페에 들어가서 커피 없는 커피를 주문하는 거야.|이야기의 현재형
In the movie, a robot falls in love with a human.|그 영화에서 로봇이 인간과 사랑에 빠진다.|줄거리
Son passes to Kane, Kane shoots… and scores!|손흥민이 케인에게 패스, 케인 슛… 골!|중계
In the book, the author argues that cities should be built for people.|저자는 책에서 도시가 사람을 위해 지어져야 한다고 주장한다.|인용의 현재형
Earthquake Hits Northern Japan|일본 북부에 지진 발생|헤드라인 현재형
President to Visit Seoul Next Week|대통령, 다음 주 서울 방문 예정|헤드라인 to + 동사원형
Bridge Closed After Storm|폭풍 후 다리 폐쇄|헤드라인 과거분사 = 수동`,
quiz: `"전화하려고 했는데 잊었어"|I was going to call you, but I forgot.|I will call you, but I forgot.|I'm going to call you, but I forgot.|I called you, but I forgot. >> 과거에 세웠다가 이루지 못한 계획은 was going to.
"네가 왔을 때 막 자려던 참이었어"|I was about to go to bed when you came.|I was going to bed about when you came.|I am about to go to bed when you came.|I was about going to bed when you came. >> was about to + 동사원형.
뉴스 헤드라인 Earthquake Hits Japan이 나타내는 때는?|막 일어난 일|앞으로 일어날 일|오래전에 일어난 일|일어나지 않은 일 >> 헤드라인의 현재형은 최근의 사건.
헤드라인 Minister to Resign의 뜻은?|장관이 사임할 예정이다|장관이 사임했다|장관이 사임을 거부했다|장관에게 사임을 요구했다 >> to + 동사원형은 앞으로의 일.
영화 줄거리를 소개하는 문장으로 가장 자연스러운 것은?|A young girl finds a magic door.|A young girl found a magic door and opens it.|A young girl will find a magic door.|A young girl has found a magic door. >> 줄거리는 현재형으로 일관해요.` },
]);
