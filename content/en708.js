/* 영어 708 — 고급(lv5) 문법 재설계 ②: g50(레지스터)와 g51(학술 문체)을 각각 둘로 나눔 */
LL.terms('en', `
명사화|동사·형용사로 말할 내용을 명사로 바꿔 표현하는 것. decide → decision, rose sharply → a sharp rise.
헤징|주장의 확신 정도를 증거에 맞게 낮추는 표현. may, suggest, likely, to some extent.
비인칭 구문|개인을 주어로 내세우지 않고 it이나 사물을 주어로 쓰는 문장. It is argued that ~, This paper examines ~.
`);

LL.replace('en', [
{ id: 'g50', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 103, title: `레지스터 ① 격식 어휘와 구어 어휘: buy와 purchase, look into와 investigate`, sub: `네 가지 레지스터 · 구동사와 한 단어 동사 · 게르만계와 라틴계 어휘 · 연결어의 격식`, body: `
## 이 과에서 할 수 있게 되는 말
- **We need to look into this problem. / This issue requires further investigation.** — 이 문제를 살펴봐야 해요. / 이 사안은 추가 조사가 필요합니다.
- **Can you help me move? / I would be grateful for your assistance.** — 이사 좀 도와줄래? / 도와주시면 감사하겠습니다.
- **Prices went up a lot. / Prices increased substantially.** — 물가가 많이 올랐다. / 물가가 상당히 상승했다.

앞에서 도치처럼 격식 있는 글에서 쓰는 문법을 배웠어요. 이번에는 같은 내용을 상황·상대·매체에 맞는 격식 수준으로 말하는 힘, 곧 **레지스터**예요. 원어민 수준이란 문법이 맞는 것을 넘어서, 친구에게는 친구 말로, 보고서에는 보고서 말로 쓰는 것이에요.

## 왜 단어로 격식이 갈릴까요
한국어는 '해/해요/합니다' 같은 어미와 함께, 고유어와 한자어로 격식을 나눠요. '알아보다/조사하다', '미루다/연기하다', '돕다/지원하다'. 영어에는 높임 어미가 없는 대신 이 한자어와 비슷한 일을 **라틴·프랑스계 어휘**가 해요. 일상어 get, buy, help는 오래된 게르만계 말이고, obtain, purchase, assist는 중세에 프랑스어·라틴어에서 들어온 말이라 공식적인 느낌을 줘요. 또 구동사는 구어, 한 단어 동사는 격식인 경우가 많아요.

## 규칙 1: 구동사(구어)와 한 단어 동사(격식)
- **look into** → **investigate**: We need to look into it. / The police are investigating the case.
- **put off** → **postpone**: Let's put it off. / The meeting has been postponed.
- **find out** → **discover**: I found out the truth. / It was discovered that …
- **go up** → **increase**: Prices went up. / Prices increased by 5%.
- **turn down** → **reject, decline**: She turned down the offer. / She declined the offer.

## 규칙 2: 게르만계 일상어와 라틴·프랑스계 격식어
- get → **obtain, receive**: Where did you get it? / Applicants must obtain a visa.
- buy → **purchase**: Tickets can be purchased online.
- help → **assist**: How can I assist you today?
- need → **require**: This job requires experience.
- start → **commence**: The ceremony will commence at ten. 기념식은 10시에 시작됩니다.
- try → **attempt**, show → **demonstrate**, enough → **sufficient**

## 규칙 3: 연결어와 수식어의 격식
- but → **however**: However는 접속사가 아니라서 새 문장이나 세미콜론 뒤에 써요: It was cheap; **however**, it broke.
- so → **therefore, consequently** / also → **furthermore, in addition**
- about(숫자) → **approximately** / about(주제) → **regarding**
- a lot → **considerably, substantially** / really → **extremely, highly**

## 비슷한 표현과의 차이: 네 가지 레지스터
| 레지스터 | 쓰이는 곳 | 특징 |
| formal (격식) | 논문, 공문서, 공식 연설 | 라틴계 어휘, 수동태, 명사화, 축약 없음 |
| neutral (중립) | 뉴스, 업무 이메일, 교과서 | 표준적이고 균형 잡힘 |
| informal (구어) | 친구·동료와의 대화, 문자 | 구동사, 축약, 생략 |
| slang (속어) | 친한 사이, 특정 집단 | 유행어, 비표준 |

## 문체와 격식
- 격식어를 친구에게 쓰면 농담이거나 비꼬는 말로 들려요. I shall commence eating.은 일부러 웃기려는 말이에요.
- 너무 격식만 차리면 pompous(잘난 체하는)로 들려요. 업무에서는 간결하고 분명한 **중립체**가 가장 안전해요.
- 같은 글 안에서 레지스터를 오락가락하지 마세요. 보고서 중간의 super, totally는 눈에 띄어요.

## 자주 하는 실수
- 친구에게: ✗ I would like to request your assistance with moving. → ✓ Can you help me move?
- 보고서에: ✗ Prices went up a lot. → ✓ Prices increased substantially.
- ✗ It was cheap, however it broke. → ✓ It was cheap, **but** it broke. / It was cheap; **however**, it broke.

## 확인 문제
?? buy의 격식 대응어는? :: purchase
?? The meeting was put off.를 격식체로? :: The meeting was postponed.
?? 친구에게 How may I assist you?라고 하면 어떻게 들릴까요? :: 점원이나 상담원처럼 딱딱하고 어색하게 들려요.

## 요약
| 구어 | 격식 |
| look into | investigate |
| put off | postpone |
| find out | discover |
| get | obtain, receive |
| buy | purchase |
| help | assist |
| need | require |
| but / so | however / therefore |
| about (숫자) | approximately |`,
items: `investigate|조사하다 (격식)|The police are investigating the case.|경찰이 그 사건을 조사하고 있다.
postpone|연기하다 (격식)|The meeting has been postponed.|회의가 연기되었다.
obtain|얻다, 취득하다 (격식)|Applicants must obtain a visa.|지원자는 비자를 취득해야 한다.
purchase|구매하다 (격식)|Tickets can be purchased online.|표는 온라인으로 구매할 수 있습니다.
assist|돕다 (격식)|How can I assist you today?|무엇을 도와드릴까요?
require|필요로 하다 (격식)|This job requires experience.|이 일은 경력이 필요하다.
commence|시작하다 (격식)|The ceremony will commence at ten.|기념식은 10시에 시작됩니다.
decline|정중히 거절하다|She declined the offer.|그녀는 제안을 정중히 거절했다.
sufficient|충분한 (격식)|We do not have sufficient evidence.|충분한 증거가 없습니다.
approximately|약 (격식)|It takes approximately two hours.|약 두 시간 걸립니다.
regarding|~에 관하여 (격식)|I'm writing regarding your order.|주문 건으로 연락드립니다.
pompous|거만한, 잘난 체하는|His speech sounded pompous.|그의 연설은 잘난 체하는 것처럼 들렸다.`,
ex: `We need to look into this problem.|이 문제를 살펴봐야 한다.|구어: 구동사
This issue requires further investigation.|이 사안은 추가 조사가 필요하다.|격식: 명사·라틴계 어휘
Prices went up a lot last year.|작년에 물가가 많이 올랐다.|구어
Prices increased substantially in the previous year.|전년도에 물가가 상당히 상승했다.|격식
Can you help me move this weekend?|이번 주말에 이사 좀 도와줄래?|친구에게
I would be grateful for your assistance.|도와주시면 감사하겠습니다.|공식 편지
Let's put the meeting off until Friday.|회의를 금요일로 미루자.|구어
The meeting has been postponed until Friday.|회의가 금요일로 연기되었습니다.|격식
Tickets can be purchased online.|표는 온라인으로 구매하실 수 있습니다.|purchase
The ceremony will commence at ten.|기념식은 10시에 시작됩니다.|commence
It was cheap; however, it broke after a week.|싸긴 했지만 일주일 만에 고장 났다.|however + 세미콜론
I am very enthusiastic about this position.|저는 이 직책에 큰 열정을 가지고 있습니다.|지원서`,
quiz: `"buy"의 격식 대응어는?|purchase|get|grab|pick up >> 라틴·프랑스계 격식어.
"postpone"의 구어 대응어는?|put off|put on|put up|put away >> 구동사 put off = 미루다.
친구에게 이사를 도와 달라고 할 때 가장 자연스러운 말은?|Can you help me move?|I would like to request your assistance with relocation.|Your assistance is hereby requested.|It is requested that you assist me. >> 레지스터를 상황에 맞춰요.
문법적으로 맞는 것은?|It was cheap; however, it broke.|It was cheap, however it broke.|It was cheap however, it broke.|It was cheap, however, but it broke. >> however는 접속사가 아니라 세미콜론이나 새 문장 뒤에.
지원서에 가장 알맞은 문장은?|I believe I would be a strong fit for this position.|I'd totally be awesome at this job.|This job is super cool.|I'm the best, hire me. >> 지원서는 중립~격식체.` },

{ id: 'g50b', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 104, title: `레지스터 ② 문법으로 격식 바꾸기: We can't → We are unable to`, sub: `축약과 생략 · 사람 주어와 비인칭·수동 · 명사화와 전치사 위치 · 격식이 곧 공손은 아니다`, body: `
## 이 과에서 할 수 있게 되는 말
- **Sorry, but we can't give you your money back. → We regret that we are unable to offer a refund.** — 죄송하지만 환불해 드릴 수 없어요. → 유감스럽게도 환불을 해 드릴 수 없습니다.
- **They found out the data was wrong. → It was discovered that the data were inaccurate.** — 그 자료가 틀렸다는 걸 알아냈다. → 그 자료가 부정확하다는 사실이 밝혀졌다.
- **Who did you talk to? → To whom did you speak?** — 누구랑 얘기했어? → 누구와 말씀을 나누셨습니까?

앞 과에서는 **어휘**로 레지스터를 바꿨어요. 이번에는 **문법**으로 바꿔요. 지금까지 배운 수동태, 관계사 ④의 to whom, 중상급의 명사 중심 표현이 모두 격식을 조절하는 도구예요.

## 왜 문법이 격식을 바꿀까요
한국어는 '-어/-어요/-습니다' 어미 하나로 격식을 바꿔요. 영어에는 그런 어미가 없어서 문장의 **짜임새**가 그 일을 해요. 짧게 줄이고 '나, 너'를 앞세우면 가깝고 편하게 들리고, 다 풀어 쓰고 사람을 뒤로 숨기면 멀고 공식적으로 들려요. 격식은 결국 **거리**예요.

## 규칙 1: 축약과 생략 — 구어의 표시
- 구어: I'm, don't, it's, can't / 격식: I am, do not, it is, cannot
- 구어는 주어나 조동사를 빼요: Sounds good. / Want some? / Got it. / See you there.
- 격식은 다 갖춰요: That sounds good. / Would you like some? / I understand.
- gonna, wanna는 말에서는 흔하지만 글에서는 대화 인용이 아니면 쓰지 않아요.

## 규칙 2: 사람 주어 → 비인칭·수동
- We found that the data was wrong. → **It was found** that the data **were** inaccurate.
- You can't park here. → **Parking is not permitted** in this area. 이 구역은 주차 금지입니다.
- We'll tell you the results next week. → **You will be notified of** the results next week. 결과는 다음 주에 통보됩니다.
- data는 격식 글에서 복수(the data were)로, 일상에서는 단수(the data is)로도 흔히 써요.

## 규칙 3: 동사 → 명사, 전치사를 앞으로, 감정 대신 정형구
- We decided to close the branch. → **The decision was made** to close the branch.
- Who did you talk to? → **To whom** did you speak?
- Sorry, but we can't … → **We regret that we are unable to** …
- Can you get back to me ASAP? → **I would appreciate a prompt response.** 빠른 답변 주시면 감사하겠습니다.

## 비슷한 표현과의 차이: 문체 전환
| 구어 | 격식 |
| We need to look into this. | This issue requires further investigation. |
| They found out the data was wrong. | It was discovered that the data were inaccurate. |
| Sorry, we can't give you a refund. | We regret that we are unable to offer a refund. |
| You can't smoke here. | Smoking is not permitted on the premises. |
| Can you get back to me ASAP? | I would appreciate a prompt response. |

## 문체와 격식
- 격식이 곧 공손은 아니에요. We regret that we are unable to …는 정중하지만 차갑게 들릴 수 있어요. 고객 응대라면 I'm sorry, but we can't refund this item. Here's what we can do …처럼 따뜻한 중립체가 더 좋은 인상을 줘요.
- 한 글 안에서 축약형과 격식어를 섞지 마세요. 공지문 중간의 can't, 친구 문자 속의 hereby는 모두 튀어요.
- 업무 이메일은 대개 중립체예요. 축약형(I'm, we'll)은 사내 이메일에서 흔하고, 외부 공식 문서에서는 피해요.

## 자주 하는 실수
- 에세이에 ✗ I'm gonna argue that … → ✓ This essay will argue that …
- 동료에게 ✗ Your prompt response is hereby requested. → ✓ Could you get back to me by Friday?

## 확인 문제
?? You can't park here.를 공지문 문체로? :: Parking is not permitted here.
?? Who did you give it to?를 격식체로? :: To whom did you give it?
?? We regret that we are unable to help.의 문체상 약점은? :: 정중하지만 차갑고 거리감 있게 들릴 수 있어요.

## 요약
| 도구 | 구어 | 격식 |
| 축약 | can't, I'm | cannot, I am |
| 생략 | Sounds good. | That sounds good. |
| 주어 | We found … | It was found that … |
| 금지 | You can't … | … is not permitted. |
| 명사화 | We decided … | The decision was made … |
| 전치사 | Who … to? | To whom …? |
| 사과·거절 | Sorry, we can't … | We regret that we are unable to … |`,
items: `It was found that|~라는 것이 밝혀졌다|It was found that the data were inaccurate.|자료가 부정확한 것으로 밝혀졌다.
is not permitted|허용되지 않는다|Smoking is not permitted on the premises.|구내에서는 흡연이 허용되지 않습니다.
be notified of|~을 통보받다|You will be notified of the results.|결과를 통보해 드리겠습니다.
We regret that|유감스럽게도 ~|We regret that we are unable to help.|유감스럽게도 도와드릴 수 없습니다.
be unable to|~할 수 없다 (격식)|We are unable to offer a refund.|환불해 드릴 수 없습니다.
prompt|신속한|I would appreciate a prompt response.|빠른 답변 주시면 감사하겠습니다.
premises|구내, 부지|No pets are allowed on the premises.|구내에 반려동물을 데려올 수 없습니다.
inaccurate|부정확한|The figures were inaccurate.|수치가 부정확했다.
get back to someone|~에게 다시 연락하다|Can you get back to me by Friday?|금요일까지 다시 연락 줄래요?`,
ex: `Sorry, but we can't give you your money back.|죄송하지만 환불해 드릴 수 없어요.|구어
We regret that we are unable to offer a refund.|유감스럽게도 환불을 해 드릴 수 없습니다.|격식
They found out the data was wrong.|그들은 그 자료가 틀렸다는 걸 알아냈다.|구어
It was discovered that the data were inaccurate.|그 자료가 부정확하다는 사실이 밝혀졌다.|격식·수동
Who did you talk to?|누구랑 얘기했어?|구어: 전치사 끝
To whom did you speak?|누구와 말씀을 나누셨습니까?|격식: 전치사 앞
Want some coffee? — Sounds good.|커피 마실래? — 좋지.|생략
Would you like some coffee? — That sounds lovely, thank you.|커피 드시겠어요? — 좋습니다, 감사합니다.|격식: 생략 없음
Parking is not permitted in this area.|이 구역은 주차 금지입니다.|공지문
You will be notified of the results next week.|결과는 다음 주에 통보됩니다.|비인칭·수동
The decision was made to close the branch.|지점을 폐쇄하기로 결정되었다.|명사화 + 수동
I would appreciate a prompt response.|빠른 답변 주시면 감사하겠습니다.|격식 요청
I'm sorry, but we can't refund this item. Here's what we can do.|죄송하지만 이 상품은 환불이 안 돼요. 대신 이렇게 해 드릴 수 있어요.|따뜻한 중립체`,
quiz: `격식 문체의 특징이 아닌 것은?|축약형을 많이 쓴다|명사화|수동태|라틴계 어휘 >> 축약형은 구어의 특징.
"Can you get back to me ASAP?"의 격식 표현은?|I would appreciate a prompt response.|Answer me quickly, please.|Get back ASAP to me.|I need a reply soon, okay? >> 문법과 어휘를 함께 바꿔요.
"You can't park here."의 공지문 문체는?|Parking is not permitted here.|You are not park here.|No you park here.|Park here is not permitting. >> 사람 주어 대신 명사 주어 + 수동.
"Who did you speak to?"의 격식체는?|To whom did you speak?|To who did you speak?|Whom did you speak to whom?|To that did you speak? >> 전치사를 앞으로, 그 뒤에는 whom.
고객에게 거절할 때 정중하면서도 따뜻한 문장은?|I'm sorry, but we can't refund this item. Here's what we can do.|We regret that refunds are hereby denied.|No refund.|You can't get your money back, sorry. >> 격식이 곧 공손은 아니에요. 대안을 함께 주면 따뜻해요.` },

{ id: 'g51', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 105, title: `학술 문체 ① 명사화: rose sharply → a sharp rise`, sub: `동사를 명사로 · 부사를 형용사로 · this + 명사로 앞 내용 받기 · 지나친 명사화 피하기`, body: `
## 이 과에서 할 수 있게 되는 말
- **The government's decision to raise taxes provoked an angry reaction.** — 세금을 인상하기로 한 정부의 결정은 분노한 반응을 불러일으켰다.
- **There was a sharp rise in housing prices.** — 주택 가격이 급격히 상승했다.
- **Careful analysis of the data revealed several errors.** — 자료를 꼼꼼히 분석한 결과 몇 가지 오류가 드러났다.

중상급에서 take a break, make a decision처럼 명사로 말하는 영어의 습관을 배웠고, 앞의 레지스터 과에서 명사화가 격식의 신호라는 것을 봤어요. 이번에는 논문·보고서의 핵심 장치인 **명사화**를 제대로 다뤄요.

## 왜 학술 글은 명사를 좋아할까요
일반 문장은 '누가 무엇을 했다'를 동사로 말해요. 학술 글은 그 사건을 **하나의 개념**(명사)으로 만들어서, 다음 문장의 주어로 삼고 그 위에 논의를 쌓아요. 정보를 한 문장에 촘촘히 담을 수 있고, 행위자가 뒤로 빠져 객관적으로 보여요. 한국어 학술문도 '가격이 급격히 올랐다'를 '가격의 급격한 상승'으로 바꾸죠. 영어도 똑같은 일을 해요.

## 규칙 1: 동사 → 명사, 주어 → 소유격이나 of
- The government **decided** to raise taxes. → The government's **decision** to raise taxes …
- If we **analyze** the data carefully, … → Careful **analysis** of the data …
- People **reacted** angrily. → an angry **reaction**
- The project **failed**. → the **failure** of the project
- 짝 전치사를 함께 익혀요: an increase **in**, a decline **in**, the effect **of** A **on** B

## 규칙 2: 부사 → 형용사
동사가 명사가 되면 그것을 꾸미던 부사는 형용사로 바뀌어요.
- Prices **rose sharply**. → There was a **sharp rise** in prices.
- The population is **aging rapidly**. → the **rapid aging** of the population
- Unemployment **fell slightly**. → a **slight fall** in unemployment 실업률의 소폭 하락
- They **responded quickly**. → their **quick response**

## 규칙 3: 명사화한 개념으로 논의 쌓기
- Due to **the aging of the population**, healthcare costs are rising. 인구 고령화로 인해 의료 비용이 오르고 있다.
- Housing prices rose by 20%. **This increase** has made it harder for young people to buy a home. 이 상승으로 젊은 층의 주택 구입이 더 어려워졌다.
- **The lack of** affordable housing **has contributed to** a fall in birth rates. 적정 가격 주택의 부족이 출생률 하락의 한 원인이 되었다.
- 명사 주어와 잘 어울리는 동사: lead to, result in, contribute to, reveal, provoke

## 비슷한 표현과의 차이
| 동사 중심 (일반) | 명사 중심 (학술) |
| The government decided to raise taxes, and people reacted angrily. | The government's decision to raise taxes provoked an angry reaction. |
| Because the population is aging, … | Due to the aging of the population, … |
| If we analyze the data carefully, … | Careful analysis of the data … |
| Prices rose sharply. | There was a sharp rise in prices. |

## 문체와 격식
- 명사화는 논문, 보고서, 정책 문서의 기본 문체예요. 대화에서 쓰면 딱딱하고 거리감 있게 들려요.
- 지나치면 읽기 어려워요. '명사 of 명사 of 명사'가 세 번 넘게 이어지면 동사로 풀어 보세요: the improvement of the evaluation of the performance of staff → how we evaluate staff performance.
- 행위자를 숨기기 때문에 책임을 흐리는 문장으로 읽힐 수도 있어요. 누가 했는지가 중요하면 동사 문장이 더 정직해요.

## 자주 하는 실수
- ✗ a sharp rise of prices → ✓ a sharp rise **in** prices (증감은 in)
- ✗ Their decide quickly → ✓ Their **quick decision**. 부사는 형용사로 바꿔요.

## 확인 문제
?? They decided quickly.를 명사화하면? :: their quick decision
?? Unemployment fell slightly.를 There was로 시작하면? :: There was a slight fall in unemployment.
?? Careful analysis of the data를 동사 문장으로 풀면? :: If we analyze the data carefully

## 요약
| 무엇 | 일반 | 학술 |
| 동사 → 명사 | decide | decision |
| 부사 → 형용사 | rose sharply | a sharp rise |
| 주어 → 소유격·of | the government decided | the government's decision |
| 증감 | prices rose | a rise in prices |
| 앞 내용 받기 | (반복) | this increase, this decision |
| 원인·결과 동사 | because | lead to, result in, contribute to |`,
items: `decision|결정|The government's decision provoked anger.|정부의 결정은 분노를 불러일으켰다.
analysis|분석|Careful analysis of the data revealed errors.|자료를 꼼꼼히 분석한 결과 오류가 드러났다.
reaction|반응|There was an angry reaction.|분노한 반응이 나왔다.
a sharp rise in|~의 급격한 상승|There was a sharp rise in prices.|물가가 급격히 상승했다.
a slight fall in|~의 소폭 하락|There was a slight fall in unemployment.|실업률이 소폭 하락했다.
aging|고령화|the aging of the population|인구 고령화
provoke|불러일으키다, 유발하다|The decision provoked protests.|그 결정은 시위를 불러일으켰다.
contribute to|~의 한 원인이 되다|Stress can contribute to illness.|스트레스는 질병의 한 원인이 될 수 있다.
result in|~이라는 결과를 낳다|The changes resulted in higher costs.|그 변화로 비용이 늘었다.
lack of|~의 부족|The lack of sleep affects memory.|수면 부족은 기억력에 영향을 준다.`,
ex: `The government's decision to raise taxes provoked an angry reaction.|세금을 인상하기로 한 정부의 결정은 분노한 반응을 불러일으켰다.|명사화
Due to the aging of the population, healthcare costs are rising.|인구 고령화로 인해 의료 비용이 상승하고 있다.|명사구 + due to
There was a sharp rise in housing prices.|주택 가격이 급격히 상승했다.|부사 → 형용사
Careful analysis of the data revealed several errors.|자료를 꼼꼼히 분석한 결과 몇 가지 오류가 드러났다.|analyze → analysis
There was a slight fall in unemployment last quarter.|지난 분기 실업률이 소폭 하락했다.|a slight fall in
The failure of the project was widely reported.|그 프로젝트의 실패는 널리 보도되었다.|fail → failure
This increase has made it harder for young people to buy a home.|이 상승으로 젊은 층이 집을 사기가 더 어려워졌다.|this + 명사로 앞 내용 받기
The lack of affordable housing has contributed to a fall in birth rates.|적정 가격 주택의 부족이 출생률 하락의 한 원인이 되었다.|contribute to
Their quick response prevented a disaster.|그들의 신속한 대응이 재난을 막았다.|responded quickly → quick response
The changes resulted in higher costs.|그 변화는 비용 증가로 이어졌다.|result in
Air quality has deteriorated considerably over the past decade.|지난 10년간 대기 질이 상당히 악화되었다.|학술 어휘
We need to improve how we evaluate staff performance.|직원 성과를 평가하는 방식을 개선해야 한다.|지나친 명사화를 동사로 풀기`,
quiz: `"They decided quickly"를 명사화하면?|their quick decision|their decide quickly|their deciding quick|their decision quick >> 동사는 명사로, 부사는 형용사로.
"Prices rose sharply"를 명사화하면?|a sharp rise in prices|a sharply rise of prices|a sharp rising of prices in|a rise sharp in prices >> 증감 명사는 in과 짝.
"Careful analysis of the data"를 일반 문장으로 풀면?|If we analyze the data carefully|If data careful analyze|Analysis carefully data|We data analyze careful >> 명사 → 동사, 형용사 → 부사.
앞 문장의 '가격 상승'을 다음 문장 주어로 받을 때 가장 알맞은 것은?|This increase|This increasing it|It increase|These increased >> this + 명사로 앞 내용을 받아요.
명사화에 대한 설명으로 틀린 것은?|많이 쓸수록 언제나 읽기 쉬워진다|정보를 촘촘하게 담는다|행위자를 뒤로 숨긴다|학술 글에서 흔하다 >> 지나친 명사화는 읽기 어렵게 만들어요.` },

{ id: 'g51b', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 106, title: `학술 문체 ② 헤징과 비인칭: The results suggest that ~, It is believed that ~`, sub: `확신을 증거에 맞추기 · 상관과 인과 구별 · It is argued that · be said to · 분야별 we의 쓰임`, body: `
## 이 과에서 할 수 있게 되는 말
- **These findings suggest that sleep may play a role in memory.** — 이 결과는 수면이 기억에서 어떤 역할을 할 수 있음을 시사한다.
- **It is widely believed that early education is crucial.** — 조기 교육이 매우 중요하다고 널리 여겨진다.
- **He is said to be the richest man in town.** — 그는 이 도시에서 가장 부자라고 한다.

중급에서 may, might로 추측의 정도를 나타냈고, 중상급 문장 부사 과에서 arguably, apparently로 말하는 사람의 태도를 더했어요. 학술 글은 이 도구들을 체계적으로 써서 **증거만큼만** 말해요. 이것을 **헤징**이라고 해요. 그리고 개인을 내세우지 않는 **비인칭 구문**으로 객관적인 거리를 둬요.

## 왜 단정하지 않을까요
학술 글에서 '이것이 원인이다'라고 단정하면, 반대 사례 하나로 주장 전체가 무너져요. 그래서 증거의 강도에 맞춰 확신을 조절해요. 한국어 논문의 '~로 보인다, ~일 가능성이 있다, ~로 판단된다'와 같은 역할이에요. 헤징은 자신감이 없다는 뜻이 아니라 **정확하다**는 뜻이에요.

## 규칙 1: 헤징 도구 — 조동사, 동사, 부사, 수량
- 조동사: This **may** explain the difference. 이것이 그 차이를 설명할 수도 있다.
- 동사: The results **suggest** that … / Prices **tend to** rise in winter. 겨울에는 가격이 오르는 경향이 있다.
- 형용사·부사: This is **likely to be** one of several factors. / The policy has been **largely** ineffective.
- 수량: **some** studies, **in most cases**, **to some extent** 어느 정도

## 규칙 2: 상관과 인과를 구별하기
두 가지가 함께 나타난다고(상관) 하나가 다른 하나를 일으킨다고(인과) 단정할 수는 없어요.
- ✗ This proves that social media causes depression.
- ✓ These findings suggest that social media use **may be associated with** depression.
- **is linked to, is correlated with**: 관련이 있다 / **contributes to**: 한 원인이 된다
- 인과를 말할 근거가 충분할 때만 cause, lead to를 써요.

## 규칙 3: 비인칭 구문 — 사람을 뒤로
- I think … → **It could be argued that** the policy has been largely ineffective.
- People believe … → **It is widely believed that** early education is crucial.
- We found … → **It was found that** participants performed better in the morning.
- People say he is rich. → **It is said that** he is rich. = He **is said to be** rich.
- I will discuss … → **This paper examines** the effects of remote work.

## 비슷한 표현과의 차이: 확신의 세기
| 표현 | 확신 |
| proves, establishes | 아주 강함 (드물게 씀) |
| shows, demonstrates | 강함 |
| indicates | 중간 |
| suggests | 조심스러움 |
| may be associated with | 가장 조심스러움 |

## 문체와 격식
- 과학·공학 논문에서는 We found that …처럼 we를 많이 써요. 인문학에서는 I도 허용되는 경우가 있어요. 분야의 관례를 따르되, I think, you는 대부분 피해요.
- 헤징을 겹겹이 쌓으면(It might possibly perhaps be suggested …) 아무 주장도 하지 않는 글이 돼요. 한 문장에 한두 개면 충분해요.
- significant는 통계에서 '유의미한'이라는 특수한 뜻이 있어요. 그냥 '중요한'이라면 important, considerable을 쓰는 게 오해가 없어요.

## 자주 하는 실수
- ✗ He is said that he is rich. → ✓ **It is said that** he is rich. / He **is said to be** rich.
- 표본이 작은 연구에 ✗ This proves … → ✓ This suggests …

## 확인 문제
?? This is the cause.를 헤징하면? :: This is likely to be one of the causes. (또는 This may be a cause.)
?? People say she is a genius.를 is said to로? :: She is said to be a genius.
?? associated with와 causes의 차이는? :: associated with는 관련이 있다(상관), causes는 원인이다(인과).

## 요약
| 도구 | 예 |
| 조동사 | may, might, could |
| 동사 | suggest, indicate, appear, tend to |
| 형용사·부사 | likely, possibly, largely, relatively |
| 수량 | some, in most cases, to some extent |
| 상관 | associated with, linked to |
| 비인칭 | It is argued that …, It was found that … |
| be said to | He is said to be rich. |
| 사물 주어 | This paper examines … |`,
items: `suggest|시사하다|The results suggest that sleep matters.|결과는 수면이 중요하다는 것을 시사한다.
indicate|나타내다, 가리키다|The data indicate a clear trend.|자료는 뚜렷한 추세를 보여 준다.
tend to|~하는 경향이 있다|Prices tend to rise in winter.|겨울에는 가격이 오르는 경향이 있다.
likely to|~할 가능성이 높은|This is likely to be one of the causes.|이것이 원인 중 하나일 가능성이 높다.
to some extent|어느 정도|This is true to some extent.|이것은 어느 정도 사실이다.
associated with|~와 관련된|It may be associated with depression.|그것은 우울증과 관련이 있을 수 있다.
correlated with|~와 상관관계가 있는|Income is correlated with health.|소득은 건강과 상관관계가 있다.
It is widely believed that|~라고 널리 여겨진다|It is widely believed that exercise helps.|운동이 도움이 된다고 널리 여겨진다.
It could be argued that|~라고 주장할 수도 있다|It could be argued that it failed.|그것이 실패했다고 주장할 수도 있다.
be said to|~라고 한다|He is said to be very rich.|그는 아주 부자라고 한다.
examine|검토하다|This paper examines remote work.|본 논문은 원격 근무를 검토한다.`,
ex: `These findings suggest that sleep may play a role in memory.|이 결과는 수면이 기억에서 어떤 역할을 할 수 있음을 시사한다.|헤징: suggest + may
Social media use may be associated with lower well-being.|소셜 미디어 사용은 낮은 행복감과 관련이 있을 수 있다.|associated with
It could be argued that the policy has been largely ineffective.|그 정책이 대체로 효과가 없었다고 주장할 수도 있다.|비인칭 + 헤징
This is likely to be one of several contributing factors.|이것은 여러 기여 요인 중 하나일 가능성이 높다.|likely to
Prices tend to rise in winter.|겨울에는 가격이 오르는 경향이 있다.|tend to
It is widely believed that early education is crucial.|조기 교육이 매우 중요하다고 널리 여겨진다.|비인칭
It was found that participants performed better in the morning.|참가자들은 아침에 더 좋은 성과를 보인 것으로 나타났다.|It was found that
This paper examines the effects of remote work on productivity.|본 논문은 원격 근무가 생산성에 미치는 영향을 검토한다.|사물 주어
He is said to be the richest man in town.|그는 이 도시에서 가장 부자라고 한다.|be said to
It is said that he is the richest man in town.|그가 이 도시에서 가장 부자라고들 한다.|It is said that
The data reveal a significant difference between the two groups.|자료는 두 집단 사이에 유의미한 차이가 있음을 보여 준다.|significant = 통계적으로 유의미한
This is true to some extent.|이것은 어느 정도 사실이다.|수량 헤징`,
quiz: `가장 신중한(헤징된) 표현은?|The results suggest that it may be a factor.|This proves it is the cause.|Everyone knows it's the cause.|It is definitely the reason. >> suggest + may로 확신을 낮춰요.
"관련이 있다"를 뜻하며 인과를 단정하지 않는 표현은?|associated with|causes|leads directly to|proves >> 상관관계와 인과관계를 구별해요.
학술 글에서 "I think that…" 대신 쓰는 표현은?|It could be argued that…|You know that…|I feel like…|Honestly, … >> 비인칭 구문.
"그는 부자라고 한다"|He is said to be rich.|He is said that he is rich.|He says to be rich.|It is said him to be rich. >> be said to + 동사원형, 또는 It is said that.
"이것은 어느 정도 사실이다"|This is true to some extent.|This is true to some extend.|This is true in some extent.|This is some extent true. >> to some extent.` },
]);
