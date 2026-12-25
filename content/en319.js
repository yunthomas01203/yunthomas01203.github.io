/* 영어 319 — 중급 앞부분 재설계 ③: g7(동명사·to부정사 동사 목록)을 나눔 — 동명사 · to부정사 · 뜻이 바뀌는 동사 · 동사+사람+to, 그리고 lv3 앞 단원 순서 정리 */
LL.replace('en', [
{ id: 'g7', lv: 3, t: 'grammar', u: '② 문장 구조', o: 201, title: '동명사: -ing로 "~하는 것" — I enjoy cooking.', sub: '동사에 -ing를 붙여 명사처럼 쓰기 · -ing만 오는 동사 8개', body: `
## 이 과에서 할 수 있게 되는 말
- **Swimming is good exercise.** — 수영은 좋은 운동이에요.
- **I enjoy cooking.** — 저는 요리하는 걸 즐겨요.
- **Thank you for coming.** — 와 주셔서 감사해요.

초급에서 -ing형을 현재진행형(I'm cooking. 요리하고 있어요)으로 배웠어요. 같은 -ing형이 이번에는 전혀 다른 일을 해요. '~하는 것'이라는 **명사** 노릇이에요.

## 동명사란?
**동명사**는 동사에 -ing를 붙여 '~하는 것, ~하기'라는 명사처럼 쓰는 말이에요. 이름 그대로 '동사 + 명사'예요. 한국어에서 '요리하다'를 '요리하기, 요리하는 것'으로 바꿔 문장의 주어나 목적어로 쓰는 것과 같아요.
- 모양은 현재진행형의 -ing와 똑같아요. 구별은 자리로 해요. be동사 뒤에서 '~하고 있다'면 진행형, 명사 자리에 있으면 동명사예요.

## 규칙 1: 동명사가 들어가는 세 자리
- **주어**: **Swimming** is good exercise. / **Learning** a language takes time. 언어를 배우는 건 시간이 걸려요.
- 동사 뒤 **목적어**: I enjoy **cooking**. / He finished **writing** the report.
- **전치사 뒤**: 전치사(for, at, about, of …) 뒤에 동사가 올 때는 반드시 -ing예요.
  - Thank you **for coming**. / I'm good **at cooking**. 저는 요리를 잘해요. / How **about going** out? 나가는 건 어때요?

## 규칙 2: 뒤에 -ing만 오는 동사
아래 동사 뒤에는 to + 동사원형이 아니라 **-ing**가 와요. 이 8개부터 외워 두세요.

| 동사 | 뜻 | 예 |
| enjoy | 즐기다 | I enjoy cooking. |
| finish | 끝내다 | He finished writing the report. |
| mind | 꺼리다 | Would you mind waiting? |
| avoid | 피하다 | I avoid eating late at night. |
| keep | 계속하다 | She kept talking. |
| practice | 연습하다 | I practice speaking every day. |
| give up | 포기하다 | Don't give up learning English. |
| stop | 그만하다 | Stop worrying. |

- 덩어리로 외울 것: **can't help -ing** (~하지 않을 수 없다) I **can't help laughing**. / **feel like -ing** (~하고 싶다) I **feel like eating** pizza.

## 규칙 3: 부정은 not + -ing
'~하지 않는 것'은 -ing 바로 앞에 **not**을 붙여요.
- **Thank you for not smoking.** 담배를 피우지 않아 주셔서 감사합니다. (금연 안내문)
- I'm sorry for **not calling** you. 전화 못 드려서 죄송해요.

## 자주 하는 실수
- ✗ I enjoy to cook. → ✓ I enjoy **cooking**.
- ✗ Thank you for come. → ✓ Thank you for **coming**.

## 확인 문제
?? 동명사란? :: 동사에 -ing를 붙여 '~하는 것'이라는 명사처럼 쓰는 말
?? '저는 요리하는 걸 즐겨요'를 영어로? :: I enjoy cooking.
?? '와 주셔서 감사해요'를 영어로? :: Thank you for coming.

## 요약
| 자리 | 예 |
| 주어 | Swimming is good exercise. |
| 동사 뒤 | I enjoy cooking. |
| 전치사 뒤 | Thank you for coming. |
| -ing만 오는 동사 | enjoy, finish, mind, avoid, keep, practice, give up, stop |
| 덩어리 표현 | can't help -ing, feel like -ing |
| 부정 | not + -ing |`,
items: `swimming|수영 (헤엄치는 것)|Swimming is good exercise.|수영은 좋은 운동이에요.
exercise|운동|Swimming is good exercise.|수영은 좋은 운동이에요.
enjoy|즐기다 (+ -ing)|I enjoy cooking.|저는 요리하는 걸 즐겨요.
finish|끝내다 (+ -ing)|He finished writing the report.|그는 보고서 쓰는 걸 끝냈어요.
avoid|피하다 (+ -ing)|I avoid eating late at night.|저는 밤늦게 먹는 걸 피해요.
keep|계속 ~하다 (+ -ing)|She kept talking.|그녀는 계속 이야기했어요.
practice|연습하다 (+ -ing)|I practice speaking every day.|저는 매일 말하기를 연습해요.
give up|포기하다 (+ -ing)|Don't give up learning English.|영어 배우는 걸 포기하지 마세요.
be good at|~을 잘하다 (+ -ing)|I'm good at cooking.|저는 요리를 잘해요.
How about|~하는 건 어때요? (+ -ing)|How about going out?|나가는 건 어때요?
can't help|~하지 않을 수 없다 (+ -ing)|I can't help laughing.|웃지 않을 수가 없어요.
feel like|~하고 싶다 (+ -ing)|I feel like eating pizza.|피자가 먹고 싶어요.`,
ex: `Swimming is good exercise.|수영은 좋은 운동이에요.|주어 자리
Learning a language takes time.|언어를 배우는 건 시간이 걸려요.|주어 자리
I enjoy cooking.|저는 요리하는 걸 즐겨요.|enjoy + -ing
He finished writing the report.|그는 보고서 쓰는 걸 끝냈어요.|finish + -ing
I avoid eating late at night.|저는 밤늦게 먹는 걸 피해요.|avoid + -ing
She kept talking.|그녀는 계속 이야기했어요.|keep + -ing
I practice speaking every day.|저는 매일 말하기를 연습해요.|practice + -ing
Don't give up learning English.|영어 배우는 걸 포기하지 마세요.|give up + -ing
Thank you for coming.|와 주셔서 감사해요.|전치사 뒤
I'm good at cooking.|저는 요리를 잘해요.|전치사 at 뒤
How about going out?|나가는 건 어때요?|How about + -ing
I feel like eating pizza.|피자가 먹고 싶어요.|feel like + -ing
Thank you for not smoking.|담배를 피우지 않아 주셔서 감사합니다.|not + -ing`,
quiz: `"저는 요리하는 걸 즐겨요"|I enjoy cooking.|I enjoy to cook.|I enjoy cook.|I enjoy cooked. >> enjoy 뒤에는 -ing.
"와 주셔서 감사해요"|Thank you for coming.|Thank you for come.|Thank you for to come.|Thank you to coming. >> 전치사 뒤에 동사가 오면 -ing.
뒤에 -ing가 오는 동사는?|finish|want|decide|hope >> want, decide, hope 뒤에는 to + 동사원형이 와요(다음 과).
"Swimming is good exercise."에서 Swimming의 역할은?|주어 (수영하는 것)|현재진행형|형용사|과거분사 >> 명사 자리에 온 -ing = 동명사.
"전화 못 드려서 죄송해요"|I'm sorry for not calling you.|I'm sorry for calling not you.|I'm sorry for don't calling you.|I'm sorry not for call you. >> 동명사의 부정은 not + -ing.` },
]);

LL.add('en', [
{ id: 'g7b', lv: 3, t: 'grammar', u: '② 문장 구조', o: 202, title: 'to부정사: to + 동사원형으로 "~할 것, ~하려고"', sub: 'to만 오는 동사 · 목적의 to · 형용사 + to · 둘 다 오는 동사', body: `
## 이 과에서 할 수 있게 되는 말
- **I want to go home.** — 집에 가고 싶어요.
- **I came here to study English.** — 영어를 공부하려고 여기 왔어요.
- **Nice to meet you.** — 만나서 반가워요.

앞 과에서 동명사(-ing)를 배웠어요. 동사를 명사처럼 쓰는 방법이 하나 더 있어요. 바로 **to + 동사원형**이에요. 초급에서 I want to ~, I'd like to ~를 통째로 외웠는데, 이번에 그 정체를 배워요.

## to부정사란?
**to부정사**는 'to + 동사원형' 덩어리예요. '~할 것, ~하기'(명사처럼), '~하려고, ~하기 위해'(목적)처럼 여러 일을 해요. 이름의 '부정'은 '정해지지 않은'이라는 뜻으로, 주어나 시제에 따라 모양이 바뀌지 않는다는 말이에요. She wants **to go**.(✗ to goes) / He wanted **to go**.(✗ to went)
- 동명사와의 느낌 차이: -ing는 '실제로 하는 일, 해 본 일', to는 '앞으로 할 일, 하려는 일' 쪽이에요. 그래서 바람·계획·결정을 나타내는 동사 뒤에 to가 와요.

## 규칙 1: 뒤에 to만 오는 동사
| 동사 | 뜻 | 예 |
| want, would like | 원하다 | I want to go home. |
| hope | 바라다 | I hope to see you again. |
| plan | 계획하다 | We plan to travel in May. |
| decide | 결정하다 | She decided to quit her job. |
| promise | 약속하다 | He promised to call me. |
| need | 필요가 있다 | I need to rest. |
| learn | 배우다 | I'm learning to drive. |
| afford | ~할 여유가 있다 | I can't afford to buy a car. |
| refuse | 거절하다 | He refused to answer. |

- 회화에서 want to는 **wanna** [워너]로 들려요. 글에서는 want to로 쓰세요.

## 규칙 2: 목적의 to — ~하려고, ~하기 위해
문장 끝에 to + 동사원형을 붙이면 '왜'를 말할 수 있어요.
- I came here **to study** English. / She went to the store **to buy** some milk. 우유를 사러 가게에 갔어요.
- Why are you learning English? — **To get** a better job. 더 좋은 직장을 얻으려고요.

## 규칙 3: 형용사 + to, 그리고 둘 다 오는 동사
- 감정·판단 형용사 뒤: Nice **to meet** you. / I'm happy **to help**. 기꺼이 도울게요. / It's hard **to say**. 말하기 어려워요.
- like, love, hate, start, begin, continue 뒤에는 -ing와 to가 **둘 다** 오고 뜻도 거의 같아요: It started **to rain**. = It started **raining**.
- 단, **would like** 뒤에는 to만: I'd like **to order**. (✗ I'd like ordering.)

## 자주 하는 실수
- ✗ I want go home. → ✓ I want **to go** home.
- ✗ I came here for study English. → ✓ I came here **to study** English.

## 확인 문제
?? '영어를 공부하려고 여기 왔어요'를 영어로? :: I came here to study English.
?? want 뒤에 오는 것은 -ing와 to 중 무엇? :: to (I want to go.)
?? It started to rain.을 -ing로 바꾸면? :: It started raining.

## 요약
| 쓰임 | 예 |
| to만 오는 동사 | want, would like, hope, plan, decide, promise, need, learn, afford, refuse |
| 목적 (~하려고) | I came here to study English. |
| 형용사 + to | Nice to meet you. / I'm happy to help. |
| 둘 다 오는 동사 | like, love, hate, start, begin, continue |
| would like | 뒤에 to만 |
| 모양 | 주어·시제와 상관없이 to + 동사원형 |`,
items: `want to|~하고 싶다|I want to go home.|집에 가고 싶어요.
hope|바라다 (+ to)|I hope to see you again.|다시 뵙기를 바라요.
plan|계획하다 (+ to)|We plan to travel in May.|우리는 5월에 여행할 계획이에요.
decide|결정하다 (+ to)|She decided to quit her job.|그녀는 일을 그만두기로 결정했어요.
promise|약속하다 (+ to)|He promised to call me.|그는 저에게 전화하겠다고 약속했어요.
need to|~할 필요가 있다|I need to rest.|저는 쉬어야 해요.
learn to|~하는 법을 배우다|I'm learning to drive.|운전을 배우고 있어요.
afford|~할 여유가 있다 (+ to)|I can't afford to buy a car.|차를 살 여유가 없어요.
refuse|거절하다 (+ to)|He refused to answer.|그는 대답하기를 거부했어요.
rest|쉬다|I need to rest.|저는 쉬어야 해요.
order|주문하다|I'd like to order.|주문할게요.
wanna|want to의 회화체 발음 [워너]|I wanna go home.|집에 가고 싶어.`,
ex: `I want to go home.|집에 가고 싶어요.|want + to
I hope to see you again.|다시 뵙기를 바라요.|hope + to
We plan to travel in May.|우리는 5월에 여행할 계획이에요.|plan + to
She decided to quit her job.|그녀는 일을 그만두기로 결정했어요.|decide + to
He promised to call me.|그는 저에게 전화하겠다고 약속했어요.|promise + to
I can't afford to buy a car.|차를 살 여유가 없어요.|afford + to
He refused to answer.|그는 대답하기를 거부했어요.|refuse + to
I came here to study English.|영어를 공부하려고 여기 왔어요.|목적
She went to the store to buy some milk.|그녀는 우유를 사러 가게에 갔어요.|목적
Why are you learning English? — To get a better job.|왜 영어를 배워요? — 더 좋은 직장을 얻으려고요.|목적만 대답
I'm happy to help.|기꺼이 도울게요.|형용사 + to
It's hard to say.|말하기 어려워요.|형용사 + to
It started to rain.|비가 오기 시작했어요.|start + to (= raining)`,
quiz: `"집에 가고 싶어요"|I want to go home.|I want go home.|I want going home.|I want to going home. >> want + to + 동사원형.
"영어를 공부하려고 여기 왔어요"|I came here to study English.|I came here for study English.|I came here studying English.|I came here for to study English. >> 목적은 to + 동사원형.
뒤에 to가 오는 동사는?|decide|enjoy|finish|avoid >> enjoy, finish, avoid 뒤에는 -ing.
"She wants ___ a doctor." (되다)|to become|to becomes|becoming to|to became >> to 뒤에는 늘 동사원형.
-ing와 to가 둘 다 오는 동사는?|start|want|enjoy|decide >> like, love, hate, start, begin, continue는 둘 다 가능.` },

{ id: 'g7c', lv: 3, t: 'grammar', u: '② 문장 구조', o: 203, title: '-ing냐 to냐로 뜻이 바뀌는 동사: remember, forget, stop, try', sub: '"한 일"은 -ing, "할 일"은 to', body: `
## 이 과에서 할 수 있게 되는 말
- **Remember to lock the door.** — 문 잠그는 거 잊지 마세요.
- **I remember meeting her.** — 그녀를 만났던 게 기억나요.
- **He stopped to smoke.** / **He stopped smoking.** — 담배를 피우려고 멈췄다 / 담배를 끊었다

앞의 두 과에서 -ing만 오는 동사와 to만 오는 동사를 배웠어요. 그런데 몇몇 동사는 둘 다 올 수 있고, 무엇이 오느냐에 따라 **뜻이 달라져요**. 실수하면 정반대 뜻이 되니 따로 모아 배워요.

## 왜 뜻이 갈라질까요
앞 과에서 본 느낌 차이를 떠올려 보세요. -ing는 **이미 한 일**, to는 **앞으로 할 일**이에요. 한국어로 '만났던 것을 기억하다'와 '만날 것을 기억하다(잊지 않고 만나다)'가 다르듯, 영어는 그 차이를 -ing와 to로 나타내요.

## 규칙 1: remember, forget
| 표현 | 뜻 | 예 |
| remember + -ing | (과거에) ~한 것을 기억하다 | I remember meeting her. |
| remember + to | (앞으로) ~할 것을 잊지 않다 | Remember to lock the door. |
| forget + -ing | (과거에) ~한 것을 잊다 | I'll never forget seeing the ocean for the first time. |
| forget + to | ~할 것을 잊다 (그래서 안 했다) | I forgot to call him. |

- forget + -ing는 주로 I'll never forget ~(절대 못 잊을 거예요)으로 써요.

## 규칙 2: stop
- **stop + -ing**: ~하던 것을 그만두다 — He **stopped smoking**. 담배를 끊었어요.
- **stop + to**: ~하려고 (하던 일을) 멈추다 — He **stopped to smoke**. 담배를 피우려고 멈췄어요. 여기서 to는 앞 과의 '목적'이에요.

## 규칙 3: try
- **try to**: ~하려고 애쓰다 (어렵다) — I **tried to open** the window, but it was stuck. 창문을 열려고 애썼는데 꽉 끼어 있었어요.
- **try + -ing**: 시험 삼아 ~해 보다 — **Try restarting** your computer. 컴퓨터를 다시 켜 보세요.
- 참고: **regret + -ing**는 '~한 것을 후회하다'예요: I **regret saying** that. 그 말 한 걸 후회해요.

## 자주 하는 실수
- '문 잠그는 거 잊지 마' ✗ Remember locking the door. → ✓ Remember **to lock** the door.
- '담배 끊었어' ✗ I stopped to smoke. (피우려고 멈췄다) → ✓ I stopped **smoking**.

## 확인 문제
?? '그에게 전화하는 걸 잊었어요'를 영어로? :: I forgot to call him.
?? He stopped smoking.과 He stopped to smoke.의 차이는? :: 앞은 '담배를 끊었다', 뒤는 '담배를 피우려고 멈췄다'
?? '컴퓨터를 다시 켜 보세요(시험 삼아)'를 영어로? :: Try restarting your computer.

## 요약
| 동사 | + -ing (한 일) | + to (할 일) |
| remember | ~한 것을 기억하다 | 잊지 않고 ~하다 |
| forget | ~한 것을 잊다 | ~할 것을 잊다 |
| stop | ~하던 것을 그만두다 | ~하려고 멈추다 |
| try | 시험 삼아 ~해 보다 | ~하려고 애쓰다 |
| regret | ~한 것을 후회하다 | (중급 이상에서 따로) |`,
items: `remember|기억하다|I remember meeting her.|그녀를 만났던 게 기억나요.
forget|잊다 (과거형 forgot)|I forgot to call him.|그에게 전화하는 걸 잊었어요.
lock|잠그다|Remember to lock the door.|문 잠그는 거 잊지 마세요.
stop|멈추다, 그만두다|He stopped smoking.|그는 담배를 끊었어요.
try|애쓰다, 시험 삼아 해 보다|Try restarting your computer.|컴퓨터를 다시 켜 보세요.
restart|다시 시작하다, 재부팅하다|Try restarting your computer.|컴퓨터를 다시 켜 보세요.
stuck|꽉 끼인, 움직이지 않는|The window was stuck.|창문이 꽉 끼어 있었어요.
regret|후회하다|I regret saying that.|그 말 한 걸 후회해요.
ocean|바다, 대양|I'll never forget seeing the ocean for the first time.|처음 바다를 본 걸 절대 못 잊을 거예요.`,
ex: `I remember meeting her.|그녀를 만났던 게 기억나요.|remember + -ing = 한 일
Remember to lock the door.|문 잠그는 거 잊지 마세요.|remember + to = 할 일
Did you remember to buy milk?|우유 사는 거 잊지 않았어요?|할 일
I forgot to call him.|그에게 전화하는 걸 잊었어요.|forget + to
Don't forget to bring your passport.|여권 가져오는 거 잊지 마세요.|할 일
I'll never forget seeing the ocean for the first time.|처음 바다를 본 걸 절대 못 잊을 거예요.|forget + -ing
He stopped smoking.|그는 담배를 끊었어요.|stop + -ing = 그만두다
He stopped to smoke.|그는 담배를 피우려고 멈췄어요.|stop + to = 목적
I tried to open the window, but it was stuck.|창문을 열려고 애썼는데 꽉 끼어 있었어요.|try to = 애쓰다
Try restarting your computer.|컴퓨터를 다시 켜 보세요.|try + -ing = 시험 삼아
I'm trying to lose weight.|살을 빼려고 노력 중이에요.|try to
I regret saying that.|그 말 한 걸 후회해요.|regret + -ing`,
quiz: `"문 잠그는 거 잊지 마세요"|Remember to lock the door.|Remember locking the door.|Remember lock the door.|Remember to locking the door. >> 앞으로 할 일은 remember + to.
"그는 담배를 끊었어요"|He stopped smoking.|He stopped to smoke.|He stopped smoke.|He stopped to smoking. >> stop + -ing = 그만두다.
"I remember meeting her"의 뜻은?|그녀를 만났던 게 기억나|그녀를 만날 걸 잊지 않을게|그녀를 만나려고 기억해|그녀를 만나는 걸 잊었어 >> remember + -ing = 과거에 한 일.
"컴퓨터를 다시 켜 보세요(시험 삼아)"|Try restarting your computer.|Try to restarting your computer.|Try restart your computer.|Try restarted your computer. >> 시험 삼아 해 보다 = try + -ing.
"그에게 전화하는 걸 잊었어요"|I forgot to call him.|I forgot calling him.|I forgot call him.|I forget to called him. >> 할 일을 잊음 = forget + to.` },

{ id: 'g7d', lv: 3, t: 'grammar', u: '② 문장 구조', o: 204, title: '동사 + 사람 + to: I want you to come.', sub: '"네가 ~하기를 원해", "~하라고 부탁하다·말하다"', body: `
## 이 과에서 할 수 있게 되는 말
- **I want you to come.** — 당신이 왔으면 좋겠어요.
- **She asked me to help her.** — 그녀가 저에게 도와 달라고 부탁했어요.
- **The doctor told me to rest.** — 의사가 저에게 쉬라고 했어요.

앞 과들에서 I want to come.(내가 오고 싶다)을 배웠어요. 그런데 오기를 바라는 사람이 내가 아니라 **다른 사람**이면 어떻게 말할까요? 동사와 to 사이에 그 사람을 넣으면 돼요.

## 왜 사람을 끼워 넣을까요
한국어는 '네가 오기를 원해', '나에게 도와 달라고 부탁했다'처럼 '-기를, -라고'로 이어 말해요. 영어는 **동사 + 사람 + to + 동사원형** 한 가지 틀로 이런 말을 모두 만들어요. 사람 자리에는 목적격(me, you, him, her, us, them)이 와요.
- ✗ I want that you come. (한국어식 직역) → ✓ I want **you to come**.

## 규칙 1: want, would like, expect + 사람 + to
- I want **you to come**. / I'd like **you to meet** my sister. 제 여동생을 소개할게요.
- My parents expect **me to get** good grades. 부모님은 제가 좋은 성적을 받기를 기대하세요.
- 비교: I want **to come**. (내가 오고 싶다) ↔ I want **you to come**. (네가 왔으면 좋겠다)

## 규칙 2: 부탁·지시·허락의 동사
| 동사 | 뜻 | 예 |
| ask | 부탁하다 | She asked me to help her. |
| tell | ~하라고 말하다 | The doctor told me to rest. |
| remind | 잊지 않게 말해 주다 | Remind me to call Mom. |
| allow | 허락하다 | They don't allow us to use phones. |
| advise | 조언하다 | He advised me to save money. |
| encourage | 격려하다 | My teacher encouraged me to try. |

- 참고: make, let, have는 to 없이 동사원형이 와요(He made me **wait**.). 앞 단원의 '사역동사와 지각동사' 과에서 배웠어요.

## 규칙 3: '~하지 말라고'는 not to
to 바로 앞에 not을 넣어요.
- She told me **not to worry**. 그녀는 저에게 걱정하지 말라고 했어요.
- I asked him **not to be** late. 저는 그에게 늦지 말라고 부탁했어요.

## 자주 하는 실수
- ✗ I want that you come. → ✓ I want **you to come**.
- ✗ She told me don't worry. → ✓ She told me **not to worry**.

## 확인 문제
?? '당신이 왔으면 좋겠어요'를 영어로? :: I want you to come.
?? '의사가 저에게 쉬라고 했어요'를 영어로? :: The doctor told me to rest.
?? '걱정하지 말라고 했어요'에서 not의 자리는? :: to 바로 앞 (told me not to worry)

## 요약
| 틀 | 예 |
| want/would like + 사람 + to | I want you to come. |
| expect + 사람 + to | They expect me to get good grades. |
| ask + 사람 + to | She asked me to help her. |
| tell + 사람 + to | The doctor told me to rest. |
| remind, allow, advise, encourage + 사람 + to | Remind me to call Mom. |
| 부정 | told me not to worry |
| make, let, have | to 없이 동사원형 |`,
items: `want you to|네가 ~하기를 원하다|I want you to come.|당신이 왔으면 좋겠어요.
expect|기대하다 (+ 사람 + to)|My parents expect me to get good grades.|부모님은 제가 좋은 성적을 받기를 기대하세요.
ask|부탁하다 (+ 사람 + to)|She asked me to help her.|그녀가 저에게 도와 달라고 부탁했어요.
tell|~하라고 말하다 (+ 사람 + to)|The doctor told me to rest.|의사가 저에게 쉬라고 했어요.
remind|잊지 않게 말해 주다|Remind me to call Mom.|엄마한테 전화하라고 나중에 말해 줘.
allow|허락하다 (+ 사람 + to)|They don't allow us to use phones.|그들은 우리가 휴대폰 쓰는 걸 허락하지 않아요.
advise|조언하다 (+ 사람 + to)|He advised me to save money.|그는 저에게 돈을 모으라고 조언했어요.
encourage|격려하다 (+ 사람 + to)|My teacher encouraged me to try.|선생님이 저에게 해 보라고 격려하셨어요.
grade|성적, 학점|My parents expect me to get good grades.|부모님은 제가 좋은 성적을 받기를 기대하세요.
save|(돈을) 모으다, 저축하다|He advised me to save money.|그는 저에게 돈을 모으라고 조언했어요.`,
ex: `I want you to come.|당신이 왔으면 좋겠어요.|want + 사람 + to
I'd like you to meet my sister.|제 여동생을 소개할게요.|would like + 사람 + to
My parents expect me to get good grades.|부모님은 제가 좋은 성적을 받기를 기대하세요.|expect
She asked me to help her.|그녀가 저에게 도와 달라고 부탁했어요.|ask
The doctor told me to rest.|의사가 저에게 쉬라고 했어요.|tell
Remind me to call Mom.|엄마한테 전화하라고 나중에 말해 줘.|remind
They don't allow us to use phones in class.|수업 중에는 휴대폰을 못 쓰게 해요.|allow
He advised me to save money.|그는 저에게 돈을 모으라고 조언했어요.|advise
My teacher encouraged me to try.|선생님이 저에게 해 보라고 격려하셨어요.|encourage
She told me not to worry.|그녀는 저에게 걱정하지 말라고 했어요.|not to
I asked him not to be late.|저는 그에게 늦지 말라고 부탁했어요.|not to`,
quiz: `"당신이 왔으면 좋겠어요"|I want you to come.|I want that you come.|I want you come.|I want to you come. >> want + 사람 + to + 동사원형.
"그녀는 저에게 걱정하지 말라고 했어요"|She told me not to worry.|She told me don't worry.|She told me to not worrying.|She told not me to worry. >> 부정은 to 바로 앞에 not.
"그녀가 저에게 도와 달라고 부탁했어요"|She asked me to help her.|She asked me help her.|She asked to me help her.|She asked me helping her. >> ask + 사람 + to.
I want to come. 과 I want you to come. 의 차이는?|오는 사람이 나 / 오는 사람이 너|뜻이 같다|앞은 과거, 뒤는 현재|앞은 부정, 뒤는 긍정 >> to 앞의 사람이 행동하는 사람이에요.
to 없이 동사원형이 오는 동사는?|make|ask|tell|want >> make, let, have + 사람 + 동사원형.` },
]);

LL.move('en', {
  g20: [3, 104], g21: [3, 106], g22: [3, 108], g23: [3, 109],
  g24: [3, 205], g25: [3, 206], g26: [3, 207], g27: [3, 208],
});
