/* 영어 501 — 중급(lv3) 문법 재설계 ①: 트랙 B 용어 + g20(이야기하는 시제)·g21(현재완료 실전)을 나눔 — 과거완료 · 이야기 엮기 · 현재완료 실전 · 현재완료진행, 그리고 ① 단원 순서 정리 */
LL.terms('en', `
과거완료|had + 과거분사. 과거의 어느 때보다 '더 먼저' 일어난 일을 나타낸다. When I arrived, the train had left(내가 도착했을 때 기차는 이미 떠나고 없었다).
현재완료진행|have/has been + -ing. 과거에 시작해 지금까지 계속해 온 동작을 나타낸다. I've been waiting for an hour(한 시간째 기다리고 있어요).
과거완료진행|had been + -ing. 과거의 어느 때까지 계속되던 동작을 나타낸다. I had been waiting for an hour when she came.
행위자|수동태 문장에서 실제로 그 동작을 한 사람이나 것. by 뒤에 쓴다. painted by Leonardo의 Leonardo.
사역동사|'남에게 ~하게 하다, 시키다'를 뜻하는 동사. make, let, have, get.
지각동사|보고 듣고 느끼는 감각을 나타내는 동사. see, hear, watch, feel, notice.
조건문|'~하면 …한다'처럼 조건(if 쪽)과 결과로 이루어진 문장. If it rains, I'll stay home.
가정법 과거|if + 과거형, would + 동사원형. 지금 사실과 다르거나 일어날 가능성이 낮은 일을 상상할 때 쓴다. If I had time, I would help.
가정법 과거완료|if + had + 과거분사, would have + 과거분사. 이미 지난 일을 사실과 반대로 상상할 때 쓴다. If I had known, I would have told you.
명사절|주어와 동사를 갖춘 문장 덩어리가 문장 안에서 명사처럼 주어·목적어가 되는 것. I think that he's right의 that he's right.
가주어|긴 주어를 문장 뒤로 보내고 주어 자리에 대신 놓는 it. 뜻은 없다. It's clear that he lied의 It.
간접 의문문|질문을 다른 문장 속에 넣은 것. 어순이 평서문과 같다. Do you know where he lives?의 where he lives.
직접 화법|남의 말을 따옴표 안에 그대로 옮기는 방법. He said, "I'm tired."
간접 화법|남의 말을 내 말로 바꿔 전하는 방법. He said he was tired.
시제 후퇴|간접 화법에서 전하는 동사가 과거일 때 원래 말의 시제를 한 칸 과거로 옮기는 것. am → was, will → would.
전달 동사|남의 말을 전할 때 쓰는 동사. say, tell, ask, explain, promise.
부사절|문장에 때·이유·조건·양보 같은 정보를 더하는 절. because, although, if, unless 등으로 시작한다.
한정사|명사 앞에서 그 명사가 어느 것인지, 얼마나 되는지를 정해 주는 말. the, this, some, no, every, both.
콩글리시|영어처럼 보이지만 한국에서만 쓰거나 영어와 뜻·모양이 달라진 말. 핸드폰, 아이쇼핑.
유의어|뜻이 비슷하지만 쓰임이 조금씩 다른 말. job과 work, price와 fee.
`);

LL.replace('en', [
{ id: 'g20', lv: 3, t: 'grammar', u: '① 시제와 조동사', o: 104, title: `과거완료: had + 과거분사로 "그보다 먼저"`, sub: `과거의 어느 때보다 앞선 일 · already, by the time, never ~ before`, body: `
## 이 과에서 할 수 있게 되는 말
- **When I got to the station, the train had already left.** — 제가 역에 도착했을 때 기차는 이미 떠나고 없었어요.
- **I had never seen snow before I moved to Canada.** — 캐나다로 이사하기 전에는 눈을 본 적이 없었어요.
- **By the time we arrived, the movie had started.** — 우리가 도착했을 때는 영화가 이미 시작돼 있었어요.

초급에서 과거진행형(I was cooking when you called)으로 '그때 하고 있던 일'을 말했고, 현재완료(have + 과거분사)로 '지금까지의 경험과 결과'를 말했어요. 이번 과의 **과거완료**는 현재완료의 have를 had로 바꾼 모양이에요. 그러면 기준점이 '지금'에서 '과거의 어느 때'로 옮겨 가요.

## 왜 과거완료가 필요할까요
한국어는 '도착했을 때 기차는 이미 떠났었어요', '떠나고 없었어요'처럼 '-었었-'이나 '이미'로 순서를 드러내요. 영어는 과거의 일 두 개를 말할 때, 기준이 되는 일은 과거형으로, **그보다 먼저 끝난 일**은 had + 과거분사로 써서 순서를 동사 모양으로 보여 줘요.
- 기준점: When I **got** to the station (과거형)
- 그보다 먼저: the train **had left** (과거완료)

현재완료가 '지금'을 기준으로 한 완료라면, 과거완료는 '과거의 그때'를 기준으로 한 완료예요.

## 규칙 1: had + 과거분사 — 모든 주어에 had
주어가 무엇이든 had 하나로 써요. 말할 때는 I'd, she'd처럼 줄여요.
- When I got to the station, the train **had** already **left**.
- She **had finished** dinner when I called. 제가 전화했을 때 그녀는 저녁을 다 먹은 뒤였어요.
- I realized I **had left** my keys at the office. 열쇠를 사무실에 두고 왔다는 걸 깨달았어요.
- 부정: I **hadn't seen** him in ten years. 그를 10년 동안 못 봤었어요.
- 질문: **Had** you **met** her before? — No, I **hadn't**. 그전에 그녀를 만난 적 있었어요? — 아니요.

## 규칙 2: 과거완료를 쓰면 순서가 바뀌어요
같은 문장이라도 과거완료를 쓰느냐 마느냐로 일어난 순서가 달라져요.
- When I got to the station, the train **had left**. 기차가 먼저 떠났고, 나는 나중에 도착했어요.
- When I got to the station, the train **left**. 내가 도착하자 (그다음에) 기차가 떠났어요.
- When she arrived, the meeting **had started**. 그녀가 왔을 때 회의는 이미 시작돼 있었어요.
- When she arrived, the meeting **started**. 그녀가 오자 회의가 시작됐어요.

## 규칙 3: 함께 자주 쓰는 말
- **already** (이미): The movie had **already** started.
- **just** (막): The bus had **just** left. 버스가 막 떠난 참이었어요.
- **by the time** (~할 때쯤에는 이미): **By the time** we arrived, everyone had gone home. 우리가 도착했을 때쯤엔 모두 집에 가고 없었어요.
- **never ~ before** (그전에는 ~한 적이 없었다): I had **never** seen snow **before** I moved to Canada.

## 비슷한 표현과의 차이: 과거형만으로 충분할 때
before, after가 이미 순서를 분명히 해 주면 과거형만 써도 돼요. 원어민도 이럴 때는 과거완료를 잘 쓰지 않아요.
- **After** I finished dinner, I went out. (After I had finished … 도 맞아요)
- I locked the door **before** I left.
- 일어난 순서대로 늘어놓을 때도 과거형: I got up, took a shower, and went to work.

과거완료는 이야기 시점보다 **앞선 일로 되돌아갈 때**만 꺼내는 도구라고 생각하세요. 현재완료와 비교하면 I**'ve lost** my key.는 '지금' 열쇠가 없다는 말이고, I **had lost** my key.는 '그때' 열쇠가 없었다는 말이에요.

## 자주 하는 실수
- 기준점 없이 과거완료: ✗ Yesterday I had gone to the park. → ✓ Yesterday I **went** to the park.
- had 뒤에 과거형: ✗ She had went home. → ✓ She had **gone** home.

## 확인 문제
?? '내가 도착했을 때 기차는 이미 떠나고 없었다'를 영어로? :: When I arrived, the train had already left.
?? When I arrived, the meeting started.는 어떤 순서예요? :: 내가 먼저 도착했고, 그다음에 회의가 시작됐어요.
?? '그전에는 눈을 본 적이 없었어요'를 영어로? :: I had never seen snow before.

## 요약
| 무엇 | 형태·뜻 | 예 |
| 과거완료 | had + 과거분사 | The train had left. |
| 부정 / 질문 | hadn't + 과거분사 / Had + 주어 + 과거분사? | I hadn't seen him. |
| 쓰는 때 | 과거의 기준점보다 먼저 일어난 일 | When I got there, she had left. |
| 함께 쓰는 말 | already, just, by the time, never ~ before | By the time we arrived, … |
| 과거형만 | before, after로 순서가 분명할 때 | After I finished dinner, I went out. |
| 현재완료와 차이 | 기준이 지금이냐 과거냐 | I've lost / I had lost |`,
items: `already|이미, 벌써|The train had already left.|기차는 이미 떠나고 없었어요.
by the time|~할 때쯤에는 (이미)|By the time we arrived, the movie had started.|우리가 도착했을 때는 영화가 이미 시작돼 있었어요.
had never|(그전에) 한 번도 ~한 적이 없었다|I had never seen snow before.|그전에는 눈을 본 적이 없었어요.
hadn't|had not의 줄임말|I hadn't seen him in ten years.|그를 10년 동안 못 봤었어요.
realize|깨닫다|I realized I had left my keys at the office.|열쇠를 사무실에 두고 왔다는 걸 깨달았어요.
leave|떠나다, 두고 오다 (left - left)|She had left when I got there.|제가 도착했을 때 그녀는 떠나고 없었어요.
get to|~에 도착하다|When I got to the station, the train had left.|역에 도착했을 때 기차는 떠나고 없었어요.
station|역|I ran to the station.|저는 역으로 뛰어갔어요.
snow|눈|I had never seen snow before.|그전에는 눈을 본 적이 없었어요.
meeting|회의|The meeting had already started.|회의는 이미 시작돼 있었어요.`,
ex: `When I got to the station, the train had already left.|내가 역에 도착했을 때 기차는 이미 떠나고 없었다.|과거완료 = 그보다 먼저
When I got to the station, the train left.|내가 역에 도착하자 기차가 떠났다.|과거형 = 순서대로
She had finished dinner when I called.|제가 전화했을 때 그녀는 저녁을 다 먹은 뒤였어요.|had + 과거분사
I realized I had left my keys at the office.|열쇠를 사무실에 두고 왔다는 걸 깨달았어요.|깨닫기 전에 일어난 일
I hadn't seen him in ten years.|그를 10년 동안 못 봤었어요.|부정
Had you met her before? — No, I hadn't.|그전에 그녀를 만난 적 있었어요? — 아니요.|질문과 짧은 대답
When she arrived, the meeting had started.|그녀가 왔을 때 회의는 이미 시작돼 있었다.|회의가 먼저
The bus had just left.|버스가 막 떠난 참이었어요.|just
By the time we arrived, the movie had already started.|우리가 도착했을 때는 영화가 이미 시작된 뒤였다.|by the time
I had never seen snow before I moved to Canada.|캐나다로 이사하기 전에는 눈을 본 적이 없었다.|never ~ before
After I finished dinner, I went out.|저녁을 먹은 뒤에 나갔어요.|after가 순서를 보여 주면 과거형
She had gone home when I got there.|제가 도착했을 때 그녀는 집에 가고 없었어요.|go - went - gone`,
quiz: `"도착했을 때 그는 이미 떠난 뒤였다"|When I arrived, he had already left.|When I arrived, he already leaves.|When I had arrived, he left already.|When I was arriving, he has left. >> 기준점(도착)은 과거형, 그보다 먼저 일어난 일은 과거완료.
"When I arrived, the meeting started"의 뜻은?|내가 도착하자 회의가 시작됐다|내가 도착했을 때 이미 회의 중이었다|회의가 끝난 뒤에 도착했다|회의가 시작되기 전에 떠났다 >> 둘 다 과거형이면 일어난 순서대로예요.
"그녀는 집에 가고 없었다"|She had gone home.|She had went home.|She has went home.|She had go home. >> had 뒤에는 과거분사(gone).
"어제 공원에 갔어요" (앞선 기준점 없음)|Yesterday I went to the park.|Yesterday I had gone to the park.|Yesterday I have gone to the park.|Yesterday I had go to the park. >> 기준점 없이 과거의 일 하나만 말할 때는 과거형.
"우리가 도착했을 때쯤엔 모두 집에 가고 없었다"|By the time we arrived, everyone had gone home.|By the time we arrived, everyone has gone home.|By the time we had arrived, everyone goes home.|Until we arrived, everyone had went home. >> by the time + 과거형, 먼저 끝난 일은 과거완료.` },

{ id: 'g20b', lv: 3, t: 'grammar', u: '① 시제와 조동사', o: 105, title: `이야기 엮기: 배경·사건·회상의 세 시제`, sub: `과거진행은 배경, 과거형은 사건, 과거완료는 회상 · 이야기의 흐름을 이끄는 연결어`, body: `
## 이 과에서 할 수 있게 되는 말
- **It was raining, and people were hurrying home.** — 비가 내리고 있었고 사람들은 서둘러 집에 가고 있었어요.
- **Suddenly, someone called my name.** — 갑자기 누가 제 이름을 불렀어요.
- **It was my old friend. I hadn't seen him in ten years.** — 옛 친구였어요. 10년 동안 못 본 친구였죠.

앞 과에서 과거완료를 배웠어요. 초급에서 배운 과거진행형, 과거형과 합치면 경험담을 영어로 생생하게 들려줄 수 있어요. 이 과는 새 형태를 배우지 않고, 이미 아는 세 시제를 **이야기 속에서 나눠 쓰는 법**과 이야기를 이어 주는 연결어를 익혀요.

## 왜 세 시제를 섞을까요
한국어로 이야기할 때도 '비가 오고 있었어요(배경) → 그때 누가 저를 불렀어요(사건) → 몇 년째 연락이 끊겼던 친구였거든요(회상)'처럼 시간의 층을 나눠요. 영어는 이 층을 시제로 구분해요. 연극에 비유하면 과거진행형은 **무대 배경**, 과거형은 **주인공의 행동**, 과거완료는 **회상 장면**이에요.

| 역할 | 시제 | 예 |
| 배경 | 과거진행형 (was/were + -ing) | It was raining. |
| 사건 | 과거형 | The lights went out. |
| 회상 | 과거완료 (had + 과거분사) | I had forgotten my umbrella. |

## 규칙 1: 배경은 과거진행형 — 장면 깔기
이야기 첫머리에서 '그때 무엇이 진행 중이었는지'를 보여 줘요. 날씨, 장소, 사람들의 모습이 주로 와요.
- It **was raining**, and people **were hurrying** home.
- One day, I **was walking** home from work. 어느 날 저는 퇴근해서 집에 걸어가고 있었어요.
- Meanwhile, my sister **was waiting** for me at home. 그사이 언니는 집에서 저를 기다리고 있었어요.
- 진행할 수 없는 상태는 과거형으로 그려요: It **was** a cold night, and the streets **were** almost empty.

## 규칙 2: 사건은 과거형 — 이야기를 앞으로
일어난 순서대로 과거형을 늘어놓으면 이야기가 앞으로 나아가요.
- Suddenly, the lights **went** out. 갑자기 불이 나갔어요.
- I **turned** around and **saw** him. 뒤돌아보니 그가 있었어요.
- I **was cooking** dinner when the power **went** out. (배경 + 사건)
- When the phone **rang**, I **answered** it. 전화가 울리자 받았어요. (사건 + 사건은 둘 다 과거형)

## 규칙 3: 회상은 과거완료 — 잠깐 뒤로
이야기 시점보다 앞선 일을 끼워 넣을 때만 과거완료를 써요.
- It was my old friend Jake. I **hadn't seen** him in ten years.
- I couldn't get in. I **had forgotten** my keys. 들어갈 수 없었어요. 열쇠를 깜빡했었거든요.
- She was upset because she **had lost** her phone. 그녀는 휴대폰을 잃어버려서 속상해했어요.
- 회상이 끝나면 다시 과거형으로 돌아와요: … I hadn't seen him in ten years. We **hugged**. 우리는 껴안았어요.

## 이야기의 흐름을 이끄는 연결어
| 기능 | 연결어 |
| 시작 | One day, … / A few years ago, … |
| 이어서 | Then, … / After that, … / The next morning, … |
| 갑자기 | Suddenly, … / All of a sudden, … / Just then, … |
| 그사이에 | Meanwhile, … |
| 결국 | In the end, … / Eventually, … / Finally, … |

## 비슷한 표현과의 차이: when과 while
- **when** + 짧은 사건: I was walking home **when** I saw an accident.
- **while** + 길게 이어진 배경: **While** I was waiting for the bus, my phone rang.
- 두 배경이 나란히: **While** I was studying, my roommate was watching TV.

## 자주 하는 실수
- 갑자기 일어난 일을 진행형으로: ✗ Suddenly, the lights were going out. → ✓ Suddenly, the lights **went** out.
- 짧은 사건을 진행형으로: ✗ When I was arriving, he left. → ✓ When I **arrived**, he left.

## 확인 문제
?? 이야기에서 '배경'을 깔 때 주로 쓰는 시제는? :: 과거진행형 (was/were + -ing)
?? I couldn't get in. I ___ my keys. (forget, 그보다 먼저 일어난 일) :: had forgotten
?? 이야기에서 '결국'을 뜻하는 연결어 하나? :: In the end (또는 Eventually, Finally)

## 요약
| 역할 | 시제·말 | 예 |
| 배경 | 과거진행형 | It was raining. |
| 사건 | 과거형 | Suddenly, the lights went out. |
| 회상 | 과거완료 | I hadn't seen him in ten years. |
| 배경 + 짧은 사건 | when | I was walking home when I saw an accident. |
| 긴 배경 | while | While I was waiting, … |
| 연결어 | One day, Then, Suddenly, Meanwhile, In the end | |`,
items: `suddenly|갑자기|Suddenly, the lights went out.|갑자기 불이 나갔어요.
all of a sudden|갑자기 (= suddenly)|All of a sudden, the lights went out.|갑자기 불이 나갔어요.
meanwhile|그사이에, 한편|Meanwhile, my sister was waiting at home.|그사이 언니는 집에서 기다리고 있었어요.
in the end|결국|In the end, everything turned out fine.|결국 모든 게 잘 풀렸어요.
eventually|결국, 마침내|Eventually, we found the hotel.|결국 우리는 호텔을 찾았어요.
one day|어느 날|One day, I was walking home from work.|어느 날 저는 퇴근해서 집에 걸어가고 있었어요.
turn around|뒤돌아보다|I turned around and saw him.|뒤돌아보니 그가 있었어요.
go out|(불이) 나가다, 꺼지다|The power went out.|정전이 됐어요.
turn out|(결과가) ~로 되다|Everything turned out fine.|모든 게 잘 풀렸어요.
hurry|서두르다|People were hurrying home.|사람들은 서둘러 집에 가고 있었어요.
empty|텅 빈|The streets were almost empty.|거리는 거의 텅 비어 있었어요.
upset|속상한|She was upset.|그녀는 속상해했어요.`,
ex: `I was cooking dinner when the power went out.|저녁을 하고 있는데 정전이 됐다.|배경 + 사건
While I was waiting for the bus, my phone rang.|버스를 기다리는 동안 전화가 울렸다.|while + 배경
It was a cold night, and the streets were almost empty.|추운 밤이었고 거리는 거의 텅 비어 있었다.|배경 묘사
One day, I was walking home from work.|어느 날 저는 퇴근해서 집에 걸어가고 있었어요.|이야기의 시작
Suddenly, someone called my name.|갑자기 누가 제 이름을 불렀어요.|사건
I turned around and saw him.|뒤돌아보니 그가 있었어요.|사건이 순서대로
It was my old friend. I hadn't seen him in ten years.|옛 친구였다. 그를 10년 동안 못 봤었다.|회상
I couldn't get in. I had forgotten my keys.|들어갈 수 없었어요. 열쇠를 깜빡했었거든요.|회상
She was upset because she had lost her phone.|그녀는 휴대폰을 잃어버려서 속상해했어요.|원인이 먼저
Meanwhile, my sister was waiting for me at home.|그사이 언니는 집에서 나를 기다리고 있었다.|meanwhile
When the phone rang, I answered it.|전화가 울리자 받았어요.|사건 + 사건
All of a sudden, the lights went out.|갑자기 불이 나갔어요.|all of a sudden
In the end, everything turned out fine.|결국 모든 게 잘 풀렸다.|결말`,
quiz: `"샤워하고 있는데 전화가 울렸다"|I was taking a shower when the phone rang.|I took a shower when the phone was ringing.|I was taking a shower when the phone was rung.|I had taken a shower while the phone rang. >> 긴 배경은 과거진행형, 끼어든 사건은 과거형.
이야기에서 "결국"을 뜻하는 연결어는?|In the end|Meanwhile|Just then|One day >> Meanwhile은 '그사이에', Just then은 '바로 그때', One day는 '어느 날'.
"갑자기 불이 나갔다"|Suddenly, the lights went out.|Suddenly, the lights was going out.|Suddenly, the lights goes out.|Suddenly, the lights have went out. >> 갑자기 일어난 사건은 과거형.
"들어갈 수 없었다. 열쇠를 깜빡했었거든." I couldn't get in. I ___ my keys.|had forgotten|have forgotten|was forgetting|forget >> 이야기 시점보다 앞선 일은 과거완료.
"버스를 기다리는 동안 전화가 울렸다"|While I was waiting for the bus, my phone rang.|While I wait for the bus, my phone rang.|When I was waiting for the bus, my phone was rang.|While I was waiting for the bus, my phone ringing. >> while + 과거진행(배경), 사건은 과거형.` },

{ id: 'g21', lv: 3, t: 'grammar', u: '① 시제와 조동사', o: 107, title: `현재완료 실전: 현재완료로 묻고, 과거형으로 이어 가기`, sub: `Have you ever ~? 다음엔 과거형 · This is the first time · It's been ~ since · still`, body: `
## 이 과에서 할 수 있게 되는 말
- **Have you ever been to Japan? — Yes, I went there last year.** — 일본에 가 본 적 있어요? — 네, 작년에 갔어요.
- **This is the first time I've tried kimchi.** — 김치를 먹어 보는 건 이번이 처음이에요.
- **It's been ages since we last met!** — 우리 마지막으로 만난 지 정말 오래됐네요!

초급 단원에서 현재완료를 세 과에 걸쳐 배웠어요. 경험(ever, never), 계속(for, since), 완료와 결과(just, already, yet)예요. 그리고 이 단원 앞부분에서 과거 이야기를 하는 시제를 정리했어요. 이 과에서는 둘을 이어서, 실제 대화에서 **현재완료로 말을 꺼내고 과거형으로 이어 가는** 흐름과 자주 쓰는 틀을 익혀요.

## 왜 대화 중에 시제가 바뀔까요
현재완료는 '지금까지 통틀어 ~한 적이 있다'처럼 **때를 정하지 않고** 말해요. 그런데 이야기가 '언제, 어디서, 어땠는지'로 들어가면 때가 정해진 과거의 한 장면이 돼요. 그래서 과거형으로 바뀌어요. 한국어도 '가 본 적 있어요'로 시작해서 '작년에 갔는데 좋았어요'로 넘어가죠. 같은 흐름이에요.

## 규칙 1: 현재완료로 열고, 과거형으로 이어 가기
- A: **Have you ever been** to Japan? B: Yes, I**'ve been** there twice. I **went** to Osaka last year.
- A: How **was** it? B: It **was** amazing. I **ate** so much.
- A: **Have you seen** the new Marvel movie? B: Yes, I **saw** it on Sunday.
- 때를 묻는 질문은 과거형이에요: **When did** you **go**? (✗ When have you gone?)
- 경험을 말한 뒤 때를 붙이면 과거형: I've been to Paris. I **went** there in 2019.

## 규칙 2: 대화에서 자주 쓰는 틀
| 틀 | 뜻 | 예 |
| This is the first time I've + 과거분사 | ~하는 건 이번이 처음이다 | This is the first time I've tried kimchi. |
| It's been + 기간 + since + 과거형 | ~한 지 (기간)이 됐다 | It's been two years since I moved here. |
| How long have you + 과거분사? | ~한 지 얼마나 됐어요? | How long have you lived in Seoul? |
| I still haven't + 과거분사 | 아직도 ~하지 못했다 | I still haven't heard back. |
| So far, I've + 과거분사 | 지금까지 ~했다 | So far, I've visited five countries. |
- It's been의 It's는 It has의 줄임말이에요.
- since 뒤에 문장이 오면 시작점이 되는 과거형을 써요: since I **moved** here / since we last **met**
- still은 haven't 앞에, yet은 문장 끝에 와요: I **still** haven't decided. / I haven't decided **yet**.

## 규칙 3: 지금의 상황을 알릴 때
결과가 지금 남아 있으면 현재완료로 '그래서 지금 이렇다'를 알려요. 부탁이나 설명이 뒤따르는 경우가 많아요.
- I**'ve lost** my phone. Can I use yours? 휴대폰을 잃어버렸어요. 당신 것 좀 써도 될까요?
- She**'s gone** to the store. She'll be back soon. 가게에 갔어요. 곧 돌아올 거예요.
- Look! Someone **has broken** the window. 누가 창문을 깼어요!
- 비교: He**'s been** to the store. 가게에 갔다 왔어요. (지금은 여기 있어요)

## 비슷한 표현과의 차이: recently, lately, so far
- **recently** (최근에): 현재완료와도 과거형과도 써요. I**'ve** recently **started** yoga. / I recently **started** yoga.
- **lately** (요즘): 주로 현재완료와 써요. I**'ve been** really busy **lately**.
- **so far** (지금까지): 현재완료와 써요. 아직 끝나지 않은 기간이기 때문이에요.
- 미국 구어에서는 just, already, yet을 과거형과도 써요: Did you eat yet? / I just finished.

## 자주 하는 실수
- 때를 밝히면서 현재완료: ✗ I've been to Paris in 2019. → ✓ I **went** to Paris in 2019.
- 기간을 현재형으로: ✗ I live here for five years. → ✓ I**'ve lived** here for five years.

## 확인 문제
?? '김치를 먹어 보는 건 이번이 처음이에요'를 영어로? :: This is the first time I've tried kimchi.
?? Have you ever been to Japan? — Yes, I ___ there last year. (go) :: went (last year는 끝난 때라서)
?? '여기로 이사 온 지 2년 됐어요'를 It's been으로? :: It's been two years since I moved here.

## 요약
| 무엇 | 형태 | 예 |
| 경험 묻기 | Have you ever + 과거분사? | Have you ever been to Japan? |
| 자세히 이어 가기 | 과거형 | I went there last year. |
| 처음 | This is the first time I've ~ | the first time I've tried kimchi |
| ~한 지 얼마 | It's been + 기간 + since ~ | It's been ages since we last met. |
| 아직도 못 함 | still haven't + 과거분사 | I still haven't heard back. |
| 지금의 상황 | have + 과거분사 | I've lost my phone. |
| 때를 묻기 | When did ~? | When did you arrive? |`,
items: `ever|(질문에서) 한 번이라도|Have you ever been to Japan?|일본에 가 본 적 있어요?
the first time|처음 (This is the first time I've ~)|This is the first time I've tried kimchi.|김치를 먹어 보는 건 이번이 처음이에요.
It's been|~가 됐다 (It has been)|It's been two years since I moved here.|여기로 이사 온 지 2년 됐어요.
since|~ 이후로, ~부터|How long have you lived here? — Since 2018.|여기 산 지 얼마나 됐어요? — 2018년부터요.
still|아직도 (haven't 앞)|I still haven't decided.|아직도 못 정했어요.
hear back|답을 받다, 연락을 받다|I still haven't heard back from the company.|아직도 그 회사에서 연락이 없어요.
so far|지금까지|So far, I've visited five countries.|지금까지 다섯 나라를 가 봤어요.
ages|아주 오랜 시간 (구어)|It's been ages since we last met!|우리 마지막으로 만난 지 정말 오래됐네요!
recently|최근에|I've recently started yoga.|최근에 요가를 시작했어요.
lately|요즘, 최근에|I've been really busy lately.|요즘 정말 바빴어요.`,
ex: `Have you ever been to Japan? — Yes, I've been there three times.|일본 가 본 적 있어? — 응, 세 번 가 봤어.|경험
I've been to Paris. I went there in 2019.|파리에 가 봤어요. 2019년에 갔어요.|때를 밝히면 과거형
Have you seen the new movie? — Yes, I saw it on Sunday.|새 영화 봤어요? — 네, 일요일에 봤어요.|현재완료 → 과거형
This is the first time I've tried kimchi.|김치를 먹어 보는 건 이번이 처음이에요.|the first time
It's been ages since we last met!|우리 마지막으로 만난 지 진짜 오래됐다!|It's been ~ since
It's been two years since I moved here.|여기로 이사 온 지 2년 됐어요.|since + 과거형
How long have you lived in Seoul? — Since 2018.|서울에 산 지 얼마나 됐어? — 2018년부터.|How long
I still haven't heard back from the company.|아직도 그 회사에서 연락이 없다.|still
Have you had lunch yet? — Not yet.|점심 먹었어? — 아직.|yet
So far, I've visited five countries.|지금까지 다섯 나라를 가 봤어요.|so far
I've lost my phone. Can I use yours?|휴대폰을 잃어버렸어. 네 거 좀 써도 돼?|결과
She's gone to the store. She'll be back soon.|그녀는 가게에 갔어. 곧 돌아올 거야.|gone = 지금 없음
When did you arrive? — I arrived yesterday.|언제 도착했어? — 어제 도착했어.|When = 과거형`,
quiz: `"서울에 산 지 5년 됐다"|I've lived in Seoul for five years.|I live in Seoul for five years.|I lived in Seoul since five years.|I'm living in Seoul since five years. >> 지금까지 이어진 기간은 현재완료 + for.
"점심 먹었어?" (아직 안 먹었을 수도)|Have you had lunch yet?|Have you had lunch already yet?|Did you have lunch since?|Have you lunch yet had? >> 의문문 끝의 yet.
"그는 집에 가서 지금 없다"|He's gone home.|He's been home.|He went home already is.|He has go home. >> gone = 가서 지금 없음, been = 갔다 왔음.
"언제 도착했어?"|When did you arrive?|When have you arrived?|When you have arrived?|When are you arrived? >> When으로 묻는 것은 끝난 때 → 과거형.
"작년에 파리에 갔어요"|I went to Paris last year.|I've been to Paris last year.|I've gone to Paris last year.|I go to Paris last year. >> last year 같은 끝난 때와는 과거형.
"김치를 먹어 보는 건 이번이 처음이에요"|This is the first time I've tried kimchi.|This is the first time I try kimchi.|This is first time I tried kimchi ever.|This is the first time I have try kimchi. >> This is the first time 뒤에는 현재완료.` },

{ id: 'g21b', lv: 3, t: 'grammar', u: '① 시제와 조동사', o: 108, title: `현재완료진행: I've been waiting for an hour.`, sub: `지금까지 계속해 온 일과 그 흔적 · 과거로 옮기면 had been -ing`, body: `
## 이 과에서 할 수 있게 되는 말
- **I've been waiting for an hour.** — 한 시간째 기다리고 있어요.
- **You look tired. — I've been working all day.** — 피곤해 보여요. — 하루 종일 일했거든요.
- **I had been waiting for an hour when she finally came.** — 한 시간째 기다리고 있었는데 그녀가 마침내 왔어요.

현재완료(have + 과거분사)와 진행형(be + -ing)을 모두 배웠어요. 둘을 합치면 **현재완료진행**, 곧 have been + -ing가 돼요. 과거에 시작해 **지금까지 계속해 온 동작**을 말할 때 써요.

## 왜 필요할까요
한국어는 '한 시간째 기다리고 있어요', '3년째 영어를 공부하고 있어요'처럼 '-째 -고 있다'로 말해요. 이걸 현재진행형(I'm waiting)으로만 말하면 '지금 기다리는 중'일 뿐 '얼마나 오래'가 담기지 않아요. 현재형(✗ I wait for an hour)은 아예 틀린 말이 돼요. 시작점부터 지금까지 이어진 시간은 현재완료가, 동작이 계속되는 느낌은 진행형이 담당해요. 그래서 둘을 합쳐요.
- have + been(be의 과거분사) + -ing → I**'ve been waiting**

## 규칙 1: have/has been + -ing — 지금까지 계속
- I**'ve been waiting** for an hour.
- I**'ve been studying** English for three years. 영어를 공부한 지 3년째예요.
- It**'s been raining** since this morning. 아침부터 비가 오고 있어요.
- How long **have** you **been learning** English? 영어를 배운 지 얼마나 됐어요?
- 3인칭 단수는 has: She**'s been working** here since 2020. 그녀는 2020년부터 여기서 일하고 있어요.

## 규칙 2: 방금까지 하던 일의 흔적
지금은 멈췄어도, 방금까지 하던 일 때문에 지금 그 흔적이 보일 때도 써요.
- You look tired. — I**'ve been working** all day.
- Your eyes are red. **Have** you **been crying**? 눈이 빨개요. 울었어요?
- I'm sweaty because I**'ve been running**. 뛰었더니 땀이 나요.
- The ground is wet. It**'s been raining**. 땅이 젖었네요. 비가 왔나 봐요.

## 규칙 3: 과거로 옮기면 had been + -ing
기준점이 과거의 어느 때라면 have를 had로 바꿔요. 이것을 **과거완료진행**이라고 해요. 앞에서 배운 과거완료와 같은 원리예요.
- I **had been waiting** for an hour when she finally came.
- He was tired because he **had been driving** all night. 밤새 운전해서 그는 피곤했어요.
- They **had been dating** for five years before they got married. 그들은 결혼하기 전에 5년 동안 사귀었어요.
- When I got home, my kids **had been playing** games for hours. 집에 와 보니 아이들은 몇 시간째 게임을 하고 있었어요.

## 비슷한 표현과의 차이: 현재완료 vs 현재완료진행
| 현재완료 | 현재완료진행 |
| 결과·횟수·양: I've written three emails. | 과정·계속: I've been writing emails all morning. |
| 다 끝냄: I've painted the room. | 하던 중·흔적: I've been painting. (옷에 페인트가 묻음) |
- **상태 동사**(know, like, want, be, '가지다'의 have)는 진행형으로 쓰지 않으니 현재완료로 써요: I**'ve known** him for years. (✗ I've been knowing)
- live, work, study는 둘 다 자연스러워요: I've lived here for ten years. = I've been living here for ten years.

## 자주 하는 실수
- ✗ I'm waiting for an hour. → ✓ I**'ve been waiting** for an hour.
- ✗ I've been knowing him for years. → ✓ I**'ve known** him for years.

## 확인 문제
?? '아침부터 비가 오고 있어요'를 영어로? :: It's been raining since this morning.
?? I've written three emails.와 I've been writing emails.의 차이는? :: 앞은 다 쓴 결과(세 통), 뒤는 계속 쓰고 있던 과정
?? '그녀가 왔을 때 나는 한 시간째 기다리고 있었다'를 영어로? :: I had been waiting for an hour when she came.

## 요약
| 무엇 | 형태 | 예 |
| 현재완료진행 | have/has been + -ing | I've been waiting for an hour. |
| 얼마나 오래? | How long have you been + -ing? | How long have you been learning English? |
| 방금까지 한 일의 흔적 | have been + -ing | I've been working all day. |
| 과거완료진행 | had been + -ing | I had been waiting when she came. |
| 결과·개수 | 현재완료 | I've written three emails. |
| 상태 동사 | 현재완료 (진행형 불가) | I've known him for years. |`,
items: `I've been waiting|(지금까지) 계속 기다리고 있다|I've been waiting for an hour.|한 시간째 기다리고 있어요.
How long have you been|~한 지 얼마나 됐어요?|How long have you been learning English?|영어를 배운 지 얼마나 됐어요?
all day|하루 종일|I've been working all day.|하루 종일 일했어요.
all morning|아침 내내|I've been writing emails all morning.|아침 내내 이메일을 쓰고 있었어요.
cry|울다|Have you been crying?|울었어요?
sweaty|땀이 난|I'm sweaty because I've been running.|뛰었더니 땀이 나요.
wet|젖은|The ground is wet.|땅이 젖었어요.
date|사귀다|They had been dating for five years.|그들은 5년 동안 사귀었어요.
all night|밤새|He had been driving all night.|그는 밤새 운전했어요.
finally|마침내|She finally came.|그녀가 마침내 왔어요.`,
ex: `I've been waiting for an hour.|한 시간째 기다리고 있어요.|have been + -ing
I've been studying English for three years.|영어를 공부한 지 3년째다.|for + 기간
It's been raining since this morning.|아침부터 비가 오고 있어요.|since + 시작점
How long have you been learning English?|영어를 배운 지 얼마나 됐어요?|How long
She's been working here since 2020.|그녀는 2020년부터 여기서 일하고 있어요.|3인칭 단수 has
You look tired. — I've been working all day.|피곤해 보여. — 하루 종일 일했거든.|과정의 흔적
Your eyes are red. Have you been crying?|눈이 빨개요. 울었어요?|흔적
I've written three emails.|이메일을 세 통 썼어요.|결과·개수는 현재완료
I've been writing emails all morning.|아침 내내 이메일을 쓰고 있었어요.|과정
I've known him since we were kids.|나는 그를 어릴 때부터 알았다.|상태 동사는 현재완료
I had been waiting for an hour when she finally showed up.|한 시간째 기다리고 있었는데 그녀가 마침내 나타났다.|과거완료진행
He was tired because he had been driving all night.|밤새 운전해서 그는 피곤했어요.|과거완료진행
They had been dating for five years before they got married.|그들은 결혼하기 전에 5년 동안 사귀었어요.|과거완료진행`,
quiz: `"아침부터 비가 오고 있다"|It's been raining since this morning.|It's raining since this morning.|It rained since this morning.|It has rain since this morning. >> 시작점부터 지금까지 계속된 동작은 현재완료진행.
"그를 오래 알아 왔다"|I've known him for years.|I've been knowing him for years.|I know him since years.|I'm knowing him for years. >> know 같은 상태 동사는 진행형으로 쓰지 않아요.
"그녀가 왔을 때 나는 한 시간째 기다리고 있었다"|I had been waiting for an hour when she came.|I was waited for an hour when she came.|I have been waiting an hour when she came.|I waited since an hour when she has come. >> 과거의 기준점까지 계속된 일은 과거완료진행.
"한 시간째 기다리고 있어요"|I've been waiting for an hour.|I'm waiting for an hour.|I wait for an hour.|I've been waited for an hour. >> '-째 -고 있다'는 have been + -ing.
"이메일을 세 통 썼어요" (다 쓴 결과)|I've written three emails.|I've been writing three emails.|I'm writing three emails since morning.|I've been wrote three emails. >> 다 끝낸 결과의 개수는 현재완료.` },
]);

/* ① 단원 순서: 조동사 넷 → 과거완료·이야기 엮기 → used to → 현재완료 실전·현재완료진행 → 조동사 + have → 수동태 셋 → 사역·지각 셋 */
LL.move('en', {
  g5f: [3, 106], g5e: [3, 109], g22: [3, 110], g23: [3, 113],
});
