/* 영어 ③ — 단원 재편성 + 기존 짧은 과 보강 */
LL.meta('en', {
  s1: ['① 문자와 발음', 100], s2: ['① 문자와 발음', 101], s3: ['① 문자와 발음', 102],
  g1: ['② 시제와 관사', 200], g2: ['② 시제와 관사', 203], g3: ['② 시제와 관사', 204], g4: ['② 시제와 관사', 205],
  c1: ['③ 어휘', 310],
  p1: ['④ 실생활 회화', 400], p2: ['④ 실생활 회화', 401],
  r1: ['⑤ 읽기·듣기', 500],
  g5: ['① 시제와 조동사', 100], g6: ['② 문장 구조', 200], g7: ['② 문장 구조', 201],
  v1: ['③ 어휘와 구별', 300], c2: ['③ 어휘와 구별', 301],
  g8: ['① 고급 문법', 100], v2: ['② 어휘와 관용', 200], c3: ['② 어휘와 관용', 201], i1: ['② 어휘와 관용', 202],
  p3: ['③ 직장과 격식', 300], r2: ['④ 읽기·듣기', 400],
  g9: ['① 문체와 고급 문법', 100], r3: ['③ 읽기·듣기', 300],
});

LL.revise('en', [
{ id: 'p1', body: `
"How are you?" — "I'm fine, thank you. And you?"는 틀리지는 않지만 지나치게 교과서적이고 딱딱하게 들립니다. 원어민에게 **How are you?**는 대부분 **인사**이지 진짜 질문이 아닙니다. 짧게 받고 되묻는 것이 자연스럽습니다.

## 인사와 대답

| 인사 | 상황 | 자연스러운 대답 |
| How's it going? / How are you doing? | 가장 흔한 일상 인사 | Good, thanks. You? / Pretty good. / Not bad. |
| What's up? / What's new? | 친한 사이 | Not much. You? / Nothing much. |
| How have you been? | 오랜만에 만났을 때 | I've been good! Busy, but good. |
| Long time no see! | 오랜만이야! | I know! It's been ages. |
| Nice to meet you. | 처음 만남 | Nice to meet you, too. |
| How's your day going? | 점원·동료 | Good so far, thanks! |

- **What's up?**에 "I'm fine"이라고 하면 어색합니다. 「별일 없어」라는 뜻의 **Not much**가 정답입니다.
- 진짜로 안 좋을 때: **Honestly, not great.** / **Could be better.** — 친한 사이에서만.

## 스몰토크의 화제

- **안전한 화제**: 날씨, 주말 계획, 일·공부, 음식, 여행, 취미, 영화·드라마, 스포츠, 반려동물
- **피할 화제**(처음 만난 사이): 나이, 결혼·출산 계획, 연봉, 체중·외모, 종교, 정치
- 대화를 이어 가는 질문: **What do you do?**(무슨 일 하세요?) / **Where are you from originally?** / **Did you do anything fun this weekend?** / **What do you do for fun?**

## 맞장구 (back-channeling)

맞장구가 없으면 듣지 않는 것처럼 보입니다. 상황별로 바꿔 쓰세요.

| 상황 | 맞장구 |
| 듣고 있음 | I see. / Right. / Uh-huh. / Mm-hmm. |
| 흥미 | Really? / Oh, nice! / That's interesting. / No way! |
| 좋은 소식 | That's great! / Good for you! / Congratulations! / I'm so happy for you. |
| 나쁜 소식 | Oh no. / I'm sorry to hear that. / That sounds tough. / That must be hard. |
| 동의 | Exactly. / Totally. / Tell me about it.(내 말이!) / I know, right? |
| 이해 | That makes sense. / Got it. |

## 대화 마무리

- **Well, it was great talking to you.** / **I should get going.**(이만 가 봐야겠어요) / **Let's catch up soon!** / **Talk to you later!** / **Take care!**
- 바로 떠나지 않고 「마무리 신호 → 인사」의 두 단계를 거치는 것이 영어권 예절입니다.`,
quiz: `"Long time no see!"에 대한 자연스러운 대답은?|I know! It's been ages.|Yes, I don't see.|No, I see you.|Me too, nice to meet you. >> 오랜만에 만남.
처음 만난 사람에게 피해야 할 질문은?|How much do you make?|What do you do?|Where are you from?|What do you do for fun? >> 연봉.
대화를 마무리하는 신호로 알맞은 것은?|I should get going.|What's up?|How have you been?|Nice to meet you. >> 마무리.` },

{ id: 'p2', body: `
주문하거나 부탁할 때 **I want…**나 **Give me…**는 한국어 「~ 주세요」와 달리 무례하게 들릴 수 있습니다. 영어권 서비스 대화에는 정해진 공손한 틀이 있으니, 아래 표현으로 바꿔 쓰세요.

## 주문의 틀

| 표현 | 느낌 | 예 |
| **Can I get** … ? | 가장 흔함 (카페·패스트푸드) | Can I get a large iced latte? |
| **Could I have** … ? | 조금 더 공손 | Could I have the check, please? |
| **I'd like** … | 공손·중립 (식당) | I'd like the steak, medium rare. |
| **I'll have** … | 메뉴를 고르고 말할 때 | I'll have the salmon. |
| **I'll go with** … | 「~로 할게요」 (구어) | I'll go with the soup of the day. |

- 끝에 **please**를 붙이면 충분히 공손합니다. **Thank you** / **Thanks**로 마무리.

## 식당의 흐름

| 단계 | 직원 | 손님 |
| 입장 | **How many?** / **Do you have a reservation?** | **Table for two, please.** / **We have a reservation under Kim.** |
| 메뉴 | **Can I get you something to drink?** | **Just water for now, thanks.** |
| 주문 | **Are you ready to order?** | **We need a few more minutes.** / **What do you recommend?** |
| 식사 중 | **How is everything?** | **Great, thanks!** |
| 계산 | **Can I get you anything else?** | **Just the check, please.**(미) / **Could we have the bill?**(영) |

- 미국에서는 보통 **팁 15~20%**를 계산서에 더합니다. **Is service included?**(봉사료 포함인가요?)
- 따로 계산: **Can we get separate checks?** / 함께: **It's on me.**(내가 낼게)

## 카페

- **For here or to go?**(드시고 가세요, 가져가세요?) — **To go, please.** / **For here.** (영국: **Eat in or take away?**)
- 사이즈: small / medium / large, (스타벅스) tall / grande / venti
- 맞춤: **with oat milk**, **no sugar**, **extra shot**, **decaf**(디카페인), **iced**

## 쇼핑

| 상황 | 표현 |
| 구경 중 | **I'm just looking, thanks.** / **I'm just browsing.** |
| 찾을 때 | **Do you have this in a medium / in black?** |
| 입어 보기 | **Can I try this on?** / **Where are the fitting rooms?** |
| 가격 | **How much is this?** / **Is this on sale?** |
| 결정 | **I'll take it.** / **I'll think about it.** |
| 결제 | **Can I pay by card?** / **Do you take Apple Pay?** |
| 교환·환불 | **Can I return this?** / **Can I exchange this for a different size?** |`,
quiz: `식당에서 계산서를 요청하는 자연스러운 표현은?|Could we have the check, please?|Give me the bill.|I want to pay money.|Bring check now. >> 공손한 요청.
"It's on me."의 뜻은?|내가 낼게|내 위에 있다|나에게 달렸다|내 차례야 >> 대접.
옷을 입어 보고 싶을 때는?|Can I try this on?|Can I wear this?|Can I put this?|Can I test this? >> try on.` },

{ id: 'r1', body: `
새 직장에 들어간 지 3주 된 사람의 이야기입니다. 이 짧은 글 안에서 **과거 단순, 과거완료, 현재 단순, 현재완료, 현재진행**이 각자 역할을 나눠 맡습니다. 시제를 표로 정리하며 읽으면 영어 시제 체계가 한눈에 들어옵니다.

## 시제의 역할

| 시제 | 예 | 역할 |
| 과거 단순 | I **started** a new job three weeks ago. | 끝난 시점의 사건 (ago와 함께) |
| 과거완료 | I **had worked** at a bookstore for five years. | 과거보다 더 이전 |
| 현재 단순 | Now I **work** for a company… | 현재의 일반적 사실 |
| 현재완료 | Everything **has gone** well. | 과거부터 지금까지의 결과 |
| 현재진행 | This week I**'m learning**… | 지금 이 시기에 진행 중 |

## 읽은 뒤에

- **ago**(과거 단순)와 **for / since**(현재완료)를 대비해 보세요.
- 자신의 학교·직장 생활을 같은 다섯 시제를 써서 5문장으로 써 보세요.`},

{ id: 'v1', body: `
원어민의 일상 회화는 라틴계의 어려운 단어(postpone, tolerate, discover)보다 **구동사(phrasal verb)**로 이루어집니다: put off, put up with, find out. 쉬운 동사(get, take, put, come, go) + 짧은 부사·전치사(up, out, off, on)의 조합이라 단어 자체는 쉽지만, **뜻은 조합마다 새로 외워야** 합니다.

## 라틴계 단어 vs 구동사

| 격식 (라틴계) | 일상 (구동사) |
| postpone | put off |
| tolerate | put up with |
| discover | find out |
| cancel | call off |
| reject | turn down |
| invent | come up with |
| arrive | show up / turn up |
| continue | carry on / go on |
| raise (a child) | bring up |
| exercise | work out |

- 글에서는 왼쪽, 말할 때는 오른쪽이 자연스럽습니다.

## 목적어의 위치

- **분리 가능**: turn **the light** off / turn off **the light** / turn **it** off. **대명사는 반드시 사이에**: ✗ turn off it.
- **분리 불가**: look after **him**, run into **her**, get over **it** — 동사와 전치사가 붙어 다님.
- **세 단어 구동사**는 항상 분리 불가: look forward to, put up with, come up with, run out of, get along with, catch up with, look down on.
- 사전 표기: **turn sth off**(분리 가능) / **look after sb**(분리 불가)

## 부사의 기본 의미 — 추측의 실마리

| 부사 | 기본 의미 | 예 |
| up | 완성·증가·위로 | **fill up**(가득 채우다), **cheer up**, **end up**(결국 ~하게 되다) |
| out | 밖으로·끝까지·드러남 | **find out**, **run out**, **figure out**, **work out** |
| off | 분리·취소·출발 | **call off**, **take off**(이륙하다; 벗다), **put off** |
| on | 계속·접촉 | **carry on**, **go on**, **hold on** |
| down | 감소·거절·기록 | **turn down**, **slow down**, **write down** |
| over | 넘어감·반복 | **get over**(극복하다), **go over**(검토하다), **think over** |`},

{ id: 'v2', body: `
"strong rain"은 문법적으로 맞지만 원어민은 **heavy rain**이라고만 말합니다. 이렇게 단어끼리 관습적으로 짝을 이루는 것을 **콜로케이션(collocation)**이라고 합니다. 콜로케이션을 틀리면 뜻은 통해도 「외국인 영어」로 들립니다. 단어를 외울 때 **짝으로** 외우는 습관이 자연스러운 영어의 지름길입니다.

## 동사 + 명사: make / do / take / have

| make (만들어 내다) | do (수행하다) | take (취하다) | have (경험하다) |
| make a decision | do homework | take a break | have a look |
| make a mistake | do business | take a risk | have a chat |
| make money | do the dishes | take a photo | have a good time |
| make progress | do research | take notes | have breakfast |
| make an effort | do someone a favor | take place(열리다) | have an argument |
| make sense | do your best | take part in | have a shower |

## 강조 부사의 짝

- **highly** recommended / unlikely / successful / competitive
- **deeply** concerned / grateful / moved
- **strongly** agree / recommend / oppose
- **bitterly** disappointed / cold
- **fully** aware / booked
- **completely / totally** different / wrong
- **utterly** ridiculous / exhausted
- **perfectly** normal / clear
- **heavily** dependent / influenced
- **widely** used / known
- **badly** damaged / needed

## 형용사 + 명사

| 형용사 | 명사 |
| heavy | rain, traffic, smoker, drinker |
| strong | wind, coffee, accent, opinion |
| high | price, speed, quality, risk |
| big | mistake, decision, deal |
| close | friend, relationship |
| rich | food(기름진 음식), history |

## 한국인이 자주 틀리는 짝

| ✗ | ✓ |
| strong rain | heavy rain |
| make a photo | take a photo |
| do a mistake | make a mistake |
| big rain | heavy rain |
| high traffic | heavy traffic |
| say a lie | tell a lie |
| open the light | turn on the light |
| eat medicine | take medicine |`},

{ id: 'i1', body: `
"It's raining cats and dogs"는 교과서에는 나오지만 원어민이 거의 쓰지 않는 표현입니다. 이 과는 **오늘날 일상과 직장에서 실제로 자주 들리는** 이디엄만 골랐습니다. 이디엄은 **알아듣는 것이 우선**이고, 쓸 때는 상황(격식·친밀도)에 맞는지 확인하세요.

## 쉬움과 어려움

- **a piece of cake**(식은 죽 먹기), **get the hang of**(요령을 터득하다), **bite the bullet**(이를 악물고 하다), **cut corners**(대충 하다, 절차를 생략하다)

## 직장에서

| 이디엄 | 뜻 |
| on the same page | 같은 생각인, 이해가 일치하는 |
| touch base | 잠깐 연락하다 |
| call it a day | 오늘은 여기까지 하다 |
| the ball is in your court | 이제 당신이 결정할 차례 |
| up in the air | 아직 미정인 |
| go the extra mile | 기대 이상으로 애쓰다 |
| think outside the box | 고정관념을 깨고 생각하다 |
| back to square one | 원점으로 돌아가다 |

## 사람과 대화

| 이디엄 | 뜻 |
| break the ice | 어색함을 깨다 |
| beat around the bush | 빙빙 돌려 말하다 |
| hit the nail on the head | 정곡을 찌르다 |
| speak of the devil | 호랑이도 제 말 하면 온다 |
| under the weather | 몸이 좀 안 좋은 |

## 돈과 시간

- **cost an arm and a leg**(엄청 비싸다), **once in a blue moon**(아주 드물게), **in the long run**(장기적으로), **play it by ear**(상황 봐서 정하다)

## 쓰는 요령

- 직장 이디엄(touch base, on the same page)은 이메일·회의에서 흔하지만, 너무 많이 쓰면 상투적으로 들립니다.
- **the last straw**(참을 수 있는 한계를 넘은 마지막 일), **a blessing in disguise**(전화위복)처럼 한국어 표현과 대응하는 것부터 익히면 쉽습니다.`},

{ id: 'p3', body: `
영어에는 존댓말이 없다고들 하지만, 실제로는 **거리 두기**로 공손함을 표현합니다. **과거형·진행형·조건문·부정 의문**으로 한 발 물러설수록 정중해집니다. 직장 영어의 핵심은 이 「완충」 기술입니다.

## 공손함의 사다리

| 직설 | 공손 | 더 공손 |
| I want… | I'd like… | I was wondering if I could… |
| Do this. | Could you…? | Would you mind -ing…? / Do you think you could possibly…? |
| You're wrong. | I'm not sure that's quite right. | I see it a little differently. |
| No. | I'm afraid that won't be possible. | I'd love to, but unfortunately… |
| It's bad. | It's not ideal. | There's room for improvement. |
| You must… | You might want to… | It might be worth -ing… |

- **과거형이 현재를 공손하게**: I **was wondering**…, I **wanted** to ask…, **Did** you want some coffee?
- **Would you mind…?**의 대답: 「괜찮다」는 **No, not at all.** / **Of course not.** (mind = 꺼리다이므로 No가 승낙!)

## 완충어 (softeners)

- **just**(잠깐, 그냥): I **just** wanted to check…
- **a bit / a little**: It's **a bit** late.
- **kind of / sort of**: It's **kind of** complicated.
- **I think / I feel like / maybe / perhaps**
- **actually / to be honest**: 반대·정정 직전
- **with all due respect**: 강한 반대 직전 (오히려 날이 선 표현이니 주의)

## 이메일 정형

| 부분 | 표현 |
| 시작 | I hope this email finds you well. / I'm writing to… / Thank you for your prompt reply. / Following up on our conversation… |
| 요청 | Could you please…? / I would appreciate it if you could… / Would it be possible to…? |
| 첨부 | Please find attached… / I've attached… |
| 맺음 | Please let me know if you have any questions. / I look forward to hearing from you. |
| 서명 | Best regards, / Kind regards, / Best, / Thanks, |

## 회의에서

- 의견: **I'd suggest that…** / **Have we considered…?**
- 끼어들기: **Sorry to interrupt, but…** / **Can I just add something?**
- 확인: **Just to clarify, …** / **Correct me if I'm wrong, but…**
- 보류: **Let me get back to you on that.**(확인하고 다시 말씀드릴게요)`},

{ id: 'r2', body: `
「멀티태스킹을 잘한다」는 자부심에 의문을 던지는 설명문입니다. 학술적 설명문의 전형적 구조 **통념 제시 → 반박 → 근거 → 함의**와, 각 단계를 잇는 **연결어**에 주목하세요.

## 구조와 연결어

| 단계 | 연결어 | 기능 |
| 통념 | Many people… / It is widely believed that… | 일반적인 생각 소개 |
| 반박 | **However**, … | 방향 전환 |
| 근거 | **In fact**, … / Research suggests… | 사실로 뒷받침 |
| 부연 | **In other words**, … | 쉽게 다시 말하기 |
| 결과 | **As a result**, … | 인과 |
| 함의 | **This means that**… / **So**… | 독자에게 주는 시사점 |

## 학술 어휘

- **demanding**(많은 노력이 드는), **switch**(전환하다), **cost**(대가), **efficiency**(효율), **focus**(집중), **suggest**(시사하다 — 「제안하다」가 아님)`},

{ id: 'r3', body: `
「틀렸음을 인정하는 것」에 관한 짧은 에세이입니다. 영어 에세이 문체의 핵심 장치 — **도치(Rarely do we…)**, **양보 구문(Uncomfortable as it may be)**, **대구**, **절제된 어휘** — 가 촘촘하게 쓰였습니다. 뜻을 가린 채 소리 내어 읽으며 문장의 리듬을 느껴 보세요.

## 문체 장치

| 장치 | 예 | 효과 |
| 부정어 도치 | **Rarely do we** stop to ask… | 강조, 격식 |
| 양보 as 도치 | **Uncomfortable as it may be**, … | 「~하긴 하지만」의 세련된 표현 |
| 비교 구문 | as universal, or as carefully avoided, as… | 리듬감 있는 병렬 |
| nothing but | is **nothing but** a little pride | 「~에 불과한」 |
| more often than not | | 「대개는」 |

## 읽은 뒤에

- 에세이의 주장을 한 문장으로 요약해 보세요.
- **Rarely / Seldom / Never / Little / Not only** 로 시작하는 도치 문장을 직접 하나씩 만들어 보세요.`},
]);
