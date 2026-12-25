/* 영어 317 — 중급 앞부분 재설계 ①: g5(미래·조동사 총정리)를 나눔 — 추측 · 의무와 금지 · 충고와 기대 */
LL.replace('en', [
{ id: 'g5', lv: 3, t: 'grammar', u: '① 시제와 조동사', o: 100, title: '조동사 ① 추측: must·may·might·can\'t', sub: '"틀림없이 ~일 거야"부터 "~일 리 없어"까지 — 확신의 눈금', body: `
## 이 과에서 할 수 있게 되는 말
- **She must be tired.** — 그녀는 피곤한 게 틀림없어요.
- **He might be at home.** — 그는 어쩌면 집에 있을지도 몰라요.
- **It can't be true.** — 그럴 리가 없어요.

초급 단계에서 조동사 will(~할 것이다)과 can(~할 수 있다)을 배웠어요. 조동사에는 또 하나의 큰 쓰임이 있는데, 바로 **말하는 사람이 얼마나 확신하는지**를 나타내는 거예요. 중급 첫 단원은 조동사의 여러 뜻을 하나씩 나눠 배우고, 이번 과는 그 첫째인 **추측**이에요.

## 왜 조동사로 추측할까요
한국어는 '-ㄹ 거야, -ㄹ지도 몰라, -ㄹ 리가 없어, -임에 틀림없어'처럼 문장 끝의 어미로 확신의 정도를 나타내요. 영어는 그 일을 **동사 앞의 조동사**가 맡아요. 규칙은 초급 때와 같아요. 조동사 뒤에는 동사원형, 3인칭 -s 없음.
- She **must be** tired. (✗ must is, ✗ musts be)

## 규칙 1: 확신의 눈금
확신이 강한 쪽부터 늘어놓으면 이래요. 숫자는 느낌을 잡기 위한 대략이에요.

| 조동사 | 뜻 | 확신 |
| must | 틀림없이 ~일 거야 (근거가 있는 추론) | 아주 강함 |
| will | ~일 거야 | 강함 |
| should | 아마 ~일 거야 (그래야 정상) | 꽤 강함 |
| may | ~일지도 몰라 | 반반 |
| might, could | 어쩌면 ~일 수도 있어 | 약함 |

- She worked all day. She **must be** tired. — 하루 종일 일했으니 (근거) 틀림없이 피곤할 거예요.
- The train arrived ten minutes ago. She **should be** here soon. — 그녀는 곧 올 거예요.
- It **may** rain this afternoon. / He **might be** at home. / Who's at the door? — It **could be** the delivery guy.

## 규칙 2: 부정 추측은 can't — mustn't가 아니에요
'~일 리가 없다'는 **can't**예요. mustn't는 '~하면 안 된다'(금지)라는 전혀 다른 뜻이라 추측에 쓰지 않아요. (금지는 다음 과에서 배워요.)
- **It can't be true.** He was with me all day. 그럴 리 없어. 그는 하루 종일 나랑 있었어.
- That **can't be** Tom. He's in London. 저 사람이 톰일 리 없어. 톰은 런던에 있어.
- '~아닐지도 몰라'는 **may not, might not**: He **may not** know about it.

## 규칙 3: 지금 하고 있는 일을 추측할 때
조동사 + **be + -ing**로 '지금 ~하고 있을 거야'를 말해요.
- The baby **might be sleeping**. 아기가 자고 있을지도 몰라요.
- He **must be working**. 그는 일하고 있는 게 틀림없어요.
- 과거의 일에 대한 추측(must have ~)은 이 단원 뒤쪽의 '조동사 ⑤' 과에서 배워요.

## 자주 하는 실수
- ✗ It mustn't be true. → ✓ It **can't** be true.
- ✗ He might is at home. → ✓ He might **be** at home.

## 확인 문제
?? '그녀는 피곤한 게 틀림없어요'를 영어로? :: She must be tired.
?? '그럴 리가 없어요'를 영어로? :: It can't be true.
?? may와 must 중 확신이 더 강한 것은? :: must

## 요약
| 뜻 | 조동사 | 예 |
| 틀림없이 ~일 거야 | must | She must be tired. |
| 아마 ~일 거야 | should | She should be here soon. |
| ~일지도 몰라 | may | It may rain. |
| 어쩌면 ~일 수도 | might, could | He might be at home. |
| ~일 리 없어 | can't | It can't be true. |
| ~아닐지도 몰라 | may not, might not | He may not know. |
| 지금 ~하고 있을 거야 | 조동사 + be + -ing | He must be working. |`,
items: `must|틀림없이 ~일 것이다 (추측)|She must be tired.|그녀는 피곤한 게 틀림없어요.
may|~일지도 모른다|It may rain this afternoon.|오후에 비가 올지도 몰라요.
might|어쩌면 ~일 수도 있다|He might be at home.|그는 어쩌면 집에 있을지도 몰라요.
could|~일 수도 있다 (추측)|It could be the delivery guy.|택배 기사일 수도 있어요.
can't|~일 리가 없다 (추측)|It can't be true.|그럴 리가 없어요.
should|아마 ~일 것이다 (그래야 정상)|She should be here soon.|그녀는 곧 올 거예요.
true|사실인, 진짜인|It can't be true.|그럴 리가 없어요.
delivery|배달|It could be the delivery guy.|택배 기사일 수도 있어요.`,
ex: `She must be tired. She worked all day.|그녀는 피곤한 게 틀림없어요. 하루 종일 일했거든요.|근거 + must
It can't be true. He was with me all day.|그럴 리가 없어요. 그는 하루 종일 저랑 있었어요.|부정 추측은 can't
He might be at home.|그는 어쩌면 집에 있을지도 몰라요.|might = 약한 추측
It may rain this afternoon.|오후에 비가 올지도 몰라요.|may = 반반
The keys must be in your bag.|열쇠는 틀림없이 네 가방에 있을 거야.|강한 추측
That can't be Tom. He's in London.|저 사람이 톰일 리 없어요. 톰은 런던에 있어요.|~일 리 없다
She should be here soon. The train arrived ten minutes ago.|그녀는 곧 올 거예요. 기차가 10분 전에 도착했거든요.|should = 그래야 정상
You must be hungry.|배고프시겠어요.|상대의 상태를 짐작
He may not know about it.|그는 그 일을 모를지도 몰라요.|may not
The baby might be sleeping.|아기가 자고 있을지도 몰라요.|조동사 + be + -ing
Who's at the door? — It could be the delivery guy.|누가 왔지? — 택배 기사일 수도 있어요.|could = 가능성`,
quiz: `It ___ be true. He was with me all day. (그럴 리 없다)|can't|mustn't|shouldn't|needn't >> 부정 추측은 can't. mustn't는 금지예요.
"그녀는 피곤한 게 틀림없어요"|She must be tired.|She must is tired.|She musts be tired.|She must to be tired. >> 조동사 + 동사원형.
가장 확신이 강한 추측은?|must|might|may|could >> must > should > may > might·could.
"He might be at home"의 뜻은?|어쩌면 집에 있을지도 몰라|틀림없이 집에 있어|집에 있어야 해|집에 있을 리가 없어 >> might = 약한 추측.
"아기가 자고 있을지도 몰라요"|The baby might be sleeping.|The baby might sleeping.|The baby might is sleeping.|The baby might be sleep. >> 조동사 + be + -ing.` },
]);

LL.add('en', [
{ id: 'g5b', lv: 3, t: 'grammar', u: '① 시제와 조동사', o: 101, title: '조동사 ② 의무와 금지: have to·must, don\'t have to·mustn\'t', sub: '"해야 한다"와 "안 해도 된다", 그리고 "하면 안 된다"', body: `
## 이 과에서 할 수 있게 되는 말
- **I have to work tomorrow.** — 내일 일해야 해요.
- **You don't have to come.** — 안 와도 돼요.
- **You mustn't tell anyone.** — 아무에게도 말하면 안 돼요.

앞 과에서 must를 '틀림없이 ~일 거야'(추측)로 배웠어요. must에는 '~해야 한다'(의무)라는 뜻도 있어요. 이번 과에서는 의무를 나타내는 have to와 must, 그리고 둘의 부정이 왜 전혀 다른 뜻이 되는지를 배워요.

## 왜 부정이 갈라질까요
한국어는 '해야 한다'의 반대로 '안 해도 된다'와 '하면 안 된다'를 따로 말하죠. 영어도 마찬가지인데, 함정은 모양이에요. **don't have to**는 '안 해도 된다'(불필요), **mustn't**는 '하면 안 된다'(금지)예요. 긍정일 때는 비슷한 두 말이 부정에서는 정반대 방향으로 갈려요.

## 규칙 1: have to와 must — 해야 한다
- **have to**: 규칙·일정 같은 **바깥 사정** 때문에 해야 할 때. 회화에서 훨씬 많이 써요.
- **must**: 말하는 사람이 **강하게 필요하다고 느낄 때**, 또는 규칙·안내문처럼 딱딱한 글에서.
- have to는 일반동사처럼 움직여요: She **has to** get up at five. / **Do** you **have to** wear a uniform? — No, I **don't**.
- 말할 때 have to는 [해프 터], has to는 [해스 터]처럼 들려요.

## 규칙 2: don't have to와 mustn't — 정반대
| 표현 | 뜻 | 예 |
| don't have to | ~할 필요 없다 (해도 되고 안 해도 됨) | You **don't have to** pay. It's free. |
| mustn't | ~하면 안 된다 (금지) | You **mustn't** tell anyone. |

- don't need to도 '할 필요 없다'로 같은 뜻이에요: We **don't need to** hurry.
- 미국 회화에서는 금지를 말할 때 mustn't보다 **can't**나 **don't**를 더 자주 써요: You **can't** smoke here. / **Don't** tell anyone.

## 규칙 3: 과거와 미래는 have to로
must에는 과거형과 미래형이 없어요. 그래서 '해야 했다, 해야 할 것이다'는 have to를 바꿔서 말해요.
- 과거: I **had to** wait for an hour. 한 시간이나 기다려야 했어요. (✗ musted)
- 미래: You**'ll have to** show your passport. 여권을 보여 줘야 할 거예요.

## 자주 하는 실수
- '안 와도 돼'를 mustn't로: ✗ You mustn't come. (오면 안 돼!) → ✓ You **don't have to** come.
- ✗ She have to go. → ✓ She **has to** go.

## 확인 문제
?? '안 와도 돼요'를 영어로? :: You don't have to come.
?? '아무에게도 말하면 안 돼요'를 영어로? :: You mustn't tell anyone. (회화에서는 Don't tell anyone.도 자주 써요)
?? '어제 늦게까지 일해야 했어요'를 영어로? :: I had to work late yesterday.

## 요약
| 뜻 | 표현 | 예 |
| 해야 한다 (바깥 사정) | have to / has to | I have to work. |
| 해야 한다 (강한 필요, 규칙) | must | You must wear a seat belt. |
| 할 필요 없다 | don't have to, don't need to | You don't have to pay. |
| 하면 안 된다 | mustn't (회화: can't, don't) | You mustn't tell anyone. |
| 해야 했다 | had to | I had to wait. |
| 해야 할 것이다 | will have to | You'll have to show it. |`,
items: `have to|~해야 한다 (바깥 사정)|I have to work tomorrow.|내일 일해야 해요.
has to|have to의 3인칭 단수형|She has to get up at five.|그녀는 5시에 일어나야 해요.
had to|~해야 했다|I had to wait for an hour.|한 시간이나 기다려야 했어요.
must|~해야 한다 (강한 필요, 규칙)|You must wear a seat belt.|안전벨트를 매야 해요.
don't have to|~할 필요 없다|You don't have to pay.|돈 안 내셔도 돼요.
mustn't|~하면 안 된다 (금지) [머슨트]|You mustn't tell anyone.|아무에게도 말하면 안 돼요.
don't need to|~할 필요 없다|We don't need to hurry.|서두를 필요 없어요.
uniform|제복, 교복|Do you have to wear a uniform?|교복(유니폼) 입어야 해요?
seat belt|안전벨트|You must wear a seat belt.|안전벨트를 매야 해요.
passport|여권|You'll have to show your passport.|여권을 보여 줘야 할 거예요.
attend|참석하다|Every employee has to attend the meeting.|모든 직원이 회의에 참석해야 해요.`,
ex: `I have to work tomorrow.|내일 일해야 해요.|have to = 바깥 사정
She has to get up at five.|그녀는 5시에 일어나야 해요.|3인칭 → has to
Do you have to wear a uniform? — No, I don't.|유니폼 입어야 해요? — 아니요.|do로 질문
Every employee has to attend the meeting.|모든 직원이 회의에 참석해야 해요.|every + 단수 → has to
You must wear a seat belt.|안전벨트를 매야 해요.|규칙·안내
You don't have to come if you're busy.|바쁘면 안 와도 돼요.|불필요
You don't have to pay. It's free.|돈 안 내셔도 돼요. 무료예요.|불필요
You mustn't tell anyone.|아무에게도 말하면 안 돼요.|금지
We don't need to hurry.|서두를 필요 없어요.|don't need to = don't have to
I had to wait for an hour.|한 시간이나 기다려야 했어요.|과거는 had to
You'll have to show your passport.|여권을 보여 줘야 할 거예요.|미래는 will have to`,
quiz: `You ___ pay. It's free. (낼 필요 없다)|don't have to|mustn't|shouldn't have|can't have >> 불필요는 don't have to.
"아무에게도 말하면 안 돼요"|You mustn't tell anyone.|You don't have to tell anyone.|You haven't to tell anyone.|You must tell not anyone. >> 금지는 mustn't. don't have to는 '말할 필요 없다'.
"어제 늦게까지 일해야 했어요"|I had to work late yesterday.|I must work late yesterday.|I musted work late yesterday.|I have to worked late yesterday. >> must에는 과거형이 없어서 had to.
She ___ get up at five. (해야 한다)|has to|have to|must to|has got >> 3인칭 단수 → has to.
"Do you have to wear a uniform?"에 '아니요'라고 짧게 대답하면?|No, I don't.|No, I mustn't.|No, I haven't.|No, I don't have. >> have to는 do로 묻고 do로 대답해요.` },

{ id: 'g5c', lv: 3, t: 'grammar', u: '① 시제와 조동사', o: 102, title: '조동사 ③ 충고와 기대: should·had better·be supposed to', sub: '"~하는 게 좋겠어", "~하는 게 좋을 거야(안 그러면 곤란해)", "~하기로 되어 있어"', body: `
## 이 과에서 할 수 있게 되는 말
- **You should see a doctor.** — 병원에 가 보는 게 좋겠어요.
- **You'd better hurry, or you'll miss the train.** — 서두르는 게 좋을 거예요. 안 그러면 기차 놓쳐요.
- **You're supposed to take off your shoes here.** — 여기서는 신발을 벗게 되어 있어요.

앞 과에서 '해야 한다'(have to, must)를 배웠어요. 이번에는 그보다 부드러운 표현이에요. 상대에게 **충고**할 때, **경고**할 때, 그리고 규칙이나 약속으로 **그러기로 되어 있을** 때 쓰는 세 가지예요.

## 왜 세 가지일까요
한국어도 '~하는 게 좋겠어'(부드러운 충고), '~하는 게 좋을걸'(안 하면 곤란하다는 경고), '~하기로 돼 있어'(정해진 일)를 구별하죠. 영어도 이 셋을 다른 표현으로 말해요. 특히 had better를 should처럼 가볍게 쓰면 협박처럼 들릴 수 있어서 구별이 중요해요.

## 규칙 1: should — ~하는 게 좋겠다 (충고·의견)
- You **should** see a doctor. / You **shouldn't** eat so late. 너무 늦게 먹지 않는 게 좋아요.
- 조언을 구할 때: **What should I do?** 어떻게 해야 할까요? / **Should I** bring anything? 뭐 가져갈까요?
- 추천할 때도 자주 써요: You **should** try the bibimbap here. 여기 비빔밥 꼭 드셔 보세요.
- **ought to**도 같은 뜻인데 조금 더 격식 있고 덜 쓰여요: You **ought to** call your mother.

## 규칙 2: had better — ~하는 게 좋을 거야 (안 그러면 곤란)
- 말할 때는 **'d better**로 줄여요: You**'d better** hurry, or you'll miss the train.
- 부정은 **had better not**: We**'d better not** be late. 늦지 않는 게 좋겠어.
- 모양은 had지만 과거가 아니라 **지금·앞으로**의 일이에요.
- '안 하면 나쁜 일이 생긴다'는 경고가 담겨 있어서, 윗사람에게 You'd better ~라고 하면 무례하게 들려요. 윗사람에게는 should나 Maybe you could ~가 안전해요.

## 규칙 3: be supposed to — ~하기로 되어 있다
규칙·약속·일정·기대 때문에 '원래 그래야 하는' 일을 말해요.
- You**'re supposed to** take off your shoes here. 여기서는 신발을 벗게 되어 있어요. (규칙)
- I**'m supposed to** meet him at six. 6시에 그를 만나기로 했어요. (약속)
- 과거형은 '그러기로 되어 있었는데 실제로는 아니었다'는 느낌이 강해요: The train **was supposed to** arrive at five, but it's late. 기차가 5시에 도착하기로 되어 있었는데 늦네요.
- 말할 때 supposed to는 [써포-스터]로 d가 거의 안 들리지만, 쓸 때는 꼭 -ed를 붙여요.

## 자주 하는 실수
- ✗ You should to see a doctor. → ✓ You should **see** a doctor.
- ✗ You suppose to take off your shoes. → ✓ You**'re supposed** to …

## 확인 문제
?? '병원에 가 보는 게 좋겠어요'를 영어로? :: You should see a doctor.
?? '서두르는 게 좋을 거야(안 그러면 늦어)'를 영어로? :: You'd better hurry.
?? '여기서는 신발을 벗게 되어 있어요'를 영어로? :: You're supposed to take off your shoes here.

## 요약
| 뜻 | 표현 | 예 |
| ~하는 게 좋겠다 | should (+ 원형) | You should see a doctor. |
| 같은 뜻, 격식 | ought to | You ought to call her. |
| 안 하면 곤란 (경고) | 'd better / 'd better not | You'd better hurry. |
| ~하기로 되어 있다 | be supposed to | You're supposed to take off your shoes. |
| ~하기로 되어 있었는데 | was supposed to | It was supposed to arrive at five. |
| 조언 구하기 | What should I do? / Should I ~? | |`,
items: `should|~하는 게 좋겠다|You should see a doctor.|병원에 가 보는 게 좋겠어요.
shouldn't|~하지 않는 게 좋겠다|You shouldn't eat so late.|너무 늦게 먹지 않는 게 좋아요.
ought to|~하는 게 좋다 (should와 같은 뜻, 격식)|You ought to call your mother.|어머니께 전화하는 게 좋겠어요.
had better|~하는 게 좋을 것이다 (경고)|You'd better hurry.|서두르는 게 좋을 거예요.
be supposed to|~하기로 되어 있다|I'm supposed to meet him at six.|6시에 그를 만나기로 했어요.
see a doctor|병원에 가다, 진찰받다|You should see a doctor.|병원에 가 보는 게 좋겠어요.
hurry|서두르다|You'd better hurry.|서두르는 게 좋을 거예요.
take off|(옷·신발을) 벗다|You're supposed to take off your shoes here.|여기서는 신발을 벗게 되어 있어요.
miss|놓치다|You'll miss the train.|기차를 놓칠 거예요.
advice|조언|What should I do? I need your advice.|어떻게 해야 할까요? 조언이 필요해요.`,
ex: `You should see a doctor.|병원에 가 보는 게 좋겠어요.|충고
You shouldn't eat so late.|너무 늦게 먹지 않는 게 좋아요.|부정 충고
What should I do?|어떻게 해야 할까요?|조언 구하기
Should I bring anything?|뭐 가져갈까요?|Should I ~?
You should try the bibimbap here.|여기 비빔밥 꼭 드셔 보세요.|추천
You ought to call your mother.|어머니께 전화하는 게 좋겠어요.|ought to = should
You'd better hurry, or you'll miss the train.|서두르는 게 좋을 거예요. 안 그러면 기차 놓쳐요.|경고
We'd better not be late.|늦지 않는 게 좋겠어요.|had better not
You're supposed to take off your shoes here.|여기서는 신발을 벗게 되어 있어요.|규칙
I'm supposed to meet him at six.|6시에 그를 만나기로 했어요.|약속
The train was supposed to arrive at five, but it's late.|기차가 5시에 도착하기로 되어 있었는데 늦네요.|예정과 다름`,
quiz: `"병원에 가 보는 게 좋겠어요"|You should see a doctor.|You should to see a doctor.|You should seeing a doctor.|You shoulds see a doctor. >> should + 동사원형.
had better를 말할 때 줄인 모양은?|'d better|'s better|'ve better|'re better >> You had better → You'd better.
"여기서는 신발을 벗게 되어 있어요"|You're supposed to take off your shoes here.|You suppose to take off your shoes here.|You're suppose taking off your shoes here.|You supposed take off your shoes here. >> be + supposed + to + 원형.
윗사람에게 쓰면 무례하게 들릴 수 있는 표현은?|You'd better ~|You should ~|Maybe you could ~|It might be a good idea to ~ >> had better에는 경고가 담겨 있어요.
"We'd better not be late"의 뜻은?|늦지 않는 게 좋겠어|늦는 게 낫겠어|늦지 않았어|늦을지도 몰라 >> had better not = ~하지 않는 게 좋다.` },
]);
