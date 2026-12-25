/* 영어 705 — 중상급(lv4) 문법 재설계 ⑤: g44의 마지막(공손함·감정의 시제) + g45(부사의 위치와 문장 부사)를 세 과로 나눔 */
LL.terms('en', `
초점 부사|only, even, also, just처럼 문장 속 특정한 말에 초점을 맞춰 '~만, ~조차, ~도' 같은 뜻을 더하는 부사. 위치가 바뀌면 초점도 바뀐다.
문장 부사|문장 전체에 대한 말하는 사람의 태도·판단을 나타내는 부사. 흔히 문장 앞에 쉼표와 함께 쓴다. Frankly, Apparently, Hopefully.
극단 형용사|뜻 안에 이미 '매우'가 들어 있는 형용사. freezing(= very cold), exhausted(= very tired). very 대신 absolutely, really와 쓴다.
`);

LL.replace('en', [
{ id: 'g44c', lv: 4, t: 'grammar', u: '① 고급 문법', o: 116, title: `시제 심화 ③ 거리를 두는 과거형, 감정을 싣는 진행형`, sub: `I wanted to ask · I was wondering if · Did you want ~? · always + 진행형 · He's being rude`, body: `
## 이 과에서 할 수 있게 되는 말
- **I was wondering if you could give me some advice.** — 조언을 좀 해 주실 수 있을까 해서요.
- **Did you want anything else?** — 더 필요하신 건 없으셨어요?
- **You're always leaving your socks on the floor!** — 넌 맨날 양말을 바닥에 벗어 놓잖아!

중급 조동사 ④ 과에서 Could you ~?, Would you mind ~?로 공손하게 부탁했고, 간접 의문문 과에서 I was wondering if ~를 만났어요. 이번에는 **왜 과거형이 공손하게 들리는지** 원리를 정리하고, 진행형이 짜증이나 놀람 같은 **감정**을 싣는 쓰임을 배워요.

## 왜 과거형이 공손할까요
한국어는 '-시-, -ㄹ까 해서요' 같은 높임·완곡 어미로 공손함을 나타내요. 영어에는 그런 어미가 없는 대신 시제를 **한 칸 뒤로** 옮겨요. 과거형은 '지금'에서 떨어진 시간이에요. 이 시간의 거리가 마음의 거리가 되어 '지금 꼭 그래 달라는 건 아니고요'라는 느낌을 줘요. 그래서 상대가 거절하기도 쉬워지고, 그만큼 공손하게 들려요. could, would가 can, will보다 공손한 것도 같은 원리예요.

## 규칙 1: 과거형으로 거리 두기
- I **wanted** to ask you something. 여쭤보고 싶은 게 있었어요. (지금도 묻고 싶지만 과거형으로)
- **Did** you **want** anything else? (점원이 손님에게)
- I **thought** you might like this. 이거 좋아하실 것 같아서요.
- How much **did** you **want** to spend? 예산은 얼마쯤 생각하셨어요?

## 규칙 2: 과거진행으로 더 조심스럽게
- I **was wondering** if you could give me some advice.
- I **was hoping** you could help me with this. 이 일을 좀 도와주실 수 있을까 했어요.
- We **were thinking** of going to the beach. Do you want to come? 바닷가에 갈까 생각 중이었는데, 같이 갈래?
- 진행형은 '아직 생각하는 중'이라는 느낌을 더해서 부탁의 무게를 한 번 더 덜어 줘요.

## 규칙 3: 감정을 싣는 진행형
- **always + 진행형**은 반복되는 행동에 대한 감정, 주로 짜증을 나타내요: You**'re always leaving** your socks on the floor! / She**'s always complaining** about her job.
- 상태 동사 be를 진행형으로 쓰면 '평소와 달리 지금 그렇게 군다'는 뜻이에요: He**'s being** rude today. 그는 오늘따라 무례하게 군다. / You**'re being** silly. 너 지금 바보같이 굴고 있어.
- 광고 문구 I'm loving it처럼 구어에서 '지금 정말 좋다'는 감정을 강조하기도 해요.

## 비슷한 표현과의 차이
| 직접적 | 공손·완곡 |
| I want to ask you something. | I wanted to ask you something. |
| Do you want anything else? | Did you want anything else? |
| I hope you can come. | I was hoping you could come. |
| Can you help me? | I was wondering if you could help me. |

| 문장 | 뜻 |
| He always leaves at six. | 늘 6시에 나간다 (사실) |
| He's always leaving early! | 맨날 일찍 가 버린다니까 (감정) |
| He is rude. | 무례한 사람이다 (성격) |
| He's being rude. | 지금 무례하게 군다 (일시적 행동) |

## 문체와 격식
- 과거형·과거진행형 부탁은 서비스업, 업무 이메일, 처음 만난 사람과의 대화에서 아주 흔해요.
- 너무 겹치면(I was just wondering if you might possibly …) 지나치게 조심스러워 보여요. 하나면 충분해요.
- always + 진행형은 칭찬에도 써요(She's always helping people. 그녀는 늘 남을 돕는다니까). 억양과 문맥으로 감정을 읽어요.

## 자주 하는 실수
- I was wondering if you **can** help me. → ✓ … if you **could** help me. (과거형끼리 맞추는 쪽이 자연스러워요)
- 오늘만 무례한 사람에게 He is rude today.보다 ✓ He**'s being** rude today.가 정확해요.

## 확인 문제
?? Do you want some coffee?를 점원처럼 더 공손하게? :: Did you want some coffee?
?? I hope you can join us.를 과거진행으로 더 조심스럽게? :: I was hoping you could join us.
?? You're always interrupting me!의 감정은? :: 짜증·불평

## 요약
| 무엇 | 형태 | 예 |
| 거리 두기 | 과거형 | I wanted to ask you … |
| 점원의 질문 | Did you want ~? | Did you want anything else? |
| 더 조심스럽게 | 과거진행 | I was wondering if you could … |
| 짜증·감정 | always + 진행형 | You're always leaving … |
| 일시적 행동 | be being + 형용사 | He's being rude today. |`,
items: `I was wondering if|~해 주실 수 있을까 해서요|I was wondering if you could help me.|저를 좀 도와주실 수 있을까 해서요.
I was hoping|~했으면 했어요|I was hoping you could come.|와 주셨으면 했어요.
I wanted to ask|여쭤보고 싶었어요|I wanted to ask you something.|여쭤볼 게 있었어요.
Did you want|~하시겠어요? (점원)|Did you want anything else?|더 필요하신 건 없으셨어요?
We were thinking of|~할까 생각 중이었어요|We were thinking of going out.|나갈까 생각 중이었어요.
always + -ing|맨날 ~한다니까 (감정)|You're always interrupting me!|넌 맨날 내 말을 끊어!
be being rude|(지금) 무례하게 굴다|He's being rude today.|그는 오늘따라 무례하게 군다.
complain|불평하다|She's always complaining.|그녀는 맨날 불평이야.`,
ex: `I was wondering if you could give me some advice.|조언을 좀 해 주실 수 있을까 해서요.|공손한 과거진행
I wanted to ask you something.|여쭤보고 싶은 게 있었어요.|과거형으로 거리 두기
Did you want anything else?|더 필요하신 건 없으셨어요?|점원의 공손한 질문
I thought you might like this.|이거 좋아하실 것 같아서요.|과거형
How much did you want to spend?|예산은 얼마쯤 생각하셨어요?|과거형
I was hoping you could help me with this.|이 일을 좀 도와주실 수 있을까 했어요.|과거진행
We were thinking of going to the beach. Do you want to come?|바닷가에 갈까 생각 중이었는데, 같이 갈래?|가벼운 제안
You're always leaving your socks on the floor!|넌 맨날 양말을 바닥에 벗어 놓잖아!|always + 진행 = 불평
She's always complaining about her job.|그녀는 맨날 일 불평만 해.|always + 진행
He's being really rude today.|그는 오늘따라 정말 무례하게 군다.|일시적 행동
You're being silly.|너 지금 바보같이 굴고 있어.|be being + 형용사
She's always helping people.|그녀는 늘 남을 돕는다니까.|감탄으로도 쓰임`,
quiz: `가장 공손한 부탁은?|I was wondering if you could help.|I want you to help.|Help me.|Can you help? >> 과거진행 + could로 거리를 두면 가장 조심스러워요.
"You're always interrupting me!"의 뉘앙스는?|짜증·불평|칭찬|단순한 사실|미래 예측 >> always + 진행형은 반복되는 행동에 대한 감정.
점원이 "더 필요하신 건 없으세요?"라고 공손하게 물을 때|Did you want anything else?|Do you wanted anything else?|Were you want anything else?|Did you wanting anything else? >> 과거형 Did you want로 거리를 둬요.
"그는 오늘따라 무례하게 군다"|He's being rude today.|He's rude being today.|He's been rude today always.|He being rude today. >> be동사의 진행형 = 일시적 행동.
I was hoping you ___ join us.|could|can|will|are >> 과거진행과 짝을 맞춰 could.` },

{ id: 'g45', lv: 4, t: 'grammar', u: '① 고급 문법', o: 117, title: `부사 ① 자리가 뜻을 바꾸는 부사: only, even, also, either`, sub: `부사의 세 자리 · 동사와 목적어 사이는 비워 두기 · only와 even의 초점 · also, too, as well, either`, body: `
## 이 과에서 할 수 있게 되는 말
- **Only I knew the password.** — 나만 비밀번호를 알았다.
- **He didn't even say goodbye.** — 그는 작별 인사조차 하지 않았다.
- **I don't like horror movies either.** — 나도 공포 영화를 안 좋아해.

초급에서 always, usually 같은 빈도 부사는 일반동사 앞, be동사 뒤에 둔다고 배웠어요. 이번에는 **자리가 바뀌면 뜻도 바뀌는** 부사들이에요. only, even, also처럼 문장 속 특정한 말에 초점을 맞추는 부사를 **초점 부사**라고 해요.

## 왜 자리가 중요할까요
한국어는 '나**만**, 그녀**만**, 어제**만**'처럼 조사를 해당 말에 바로 붙여요. 그래서 무엇에 초점이 있는지 헷갈릴 일이 없어요. 영어 only, even은 단어에 붙는 조사가 아니라 문장 안의 **자리**로 초점을 나타내요. 그래서 한 단어만 옮겨도 뜻이 달라져요.

## 규칙 1: 부사의 세 자리
- 문장 앞: **Unfortunately**, we missed the train. 안타깝게도 기차를 놓쳤어요.
- 중간 (일반동사 앞, be·조동사 뒤): I **often** forget. / She**'s always** late. / I've **never** been there.
- 문장 끝 (방법 → 장소 → 시간): She sang **beautifully at the concert last night**.
- 동사와 목적어 사이에는 넣지 않아요: ✗ I like very much coffee. → ✓ I like coffee **very much**. / ✗ She speaks well English. → ✓ She speaks English **well**.

## 규칙 2: only와 even — 초점 바로 앞에
| 문장 | 뜻 |
| **Only** I saw her yesterday. | 나만 어제 그녀를 봤다 |
| I saw **only** her yesterday. | 어제 그녀만 봤다 |
| I saw her **only** yesterday. | 바로 어제(에야) 그녀를 봤다 |
- 대화에서는 only를 동사 앞에 두고 초점이 되는 말에 강세를 주는 일이 많아요: I only saw **her**.
- **Even** my grandmother uses Instagram. 심지어 우리 할머니도 인스타그램을 해요.
- He didn't **even** say goodbye. (부정문에서는 조동사 뒤)
- It's cold here **even** in summer. 여기는 여름에도 추워요.

## 규칙 3: also, too, as well, either — '~도'
- **also**는 중간 자리: I **also** like jazz.
- **too, as well**은 문장 끝: I like jazz **too**. / I like jazz **as well**.
- 부정문의 '~도'는 **either**: I don't like it **either**. (✗ I don't like it too.)
- **just**도 자리에 따라 뜻이 여러 가지예요: I **just** wanted to say thanks. 그냥 고맙다고 말하고 싶었어. / I've **just** arrived. 방금 도착했어.

## 비슷한 표현과의 차이: '~도'의 네 가지
| 말 | 자리 | 문장 | 느낌 |
| also | 중간 | 긍정 | 말과 글 모두, 조금 더 글다움 |
| too | 문장 끝 | 긍정 | 대화에서 가장 흔함 |
| as well | 문장 끝 | 긍정 | 영국 구어에서 특히 흔함 |
| either | 문장 끝 | 부정 | not ~ either |

## 문체와 격식
- 글에서는 only를 초점이 되는 말 바로 앞에 두는 것이 오해가 없어요. 말에서는 강세가 그 일을 대신해요.
- Only를 문장 맨 앞에 두고 Only then did I …처럼 어순을 바꾸는 격식체는 고급 단계의 도치 과에서 배워요.

## 자주 하는 실수
- ✗ I don't like it too. → ✓ I don't like it **either**.
- ✗ I like very much coffee. → ✓ I like coffee very much.
- ✗ Even he didn't say goodbye. ('그조차 인사하지 않았다'가 돼요) → '인사조차 안 했다'면 ✓ He didn't **even** say goodbye.

## 확인 문제
?? '나만 그 사실을 알았다'를 영어로? :: Only I knew the truth.
?? I saw her only yesterday.의 뜻은? :: 바로 어제(에야) 그녀를 봤다.
?? "I can't swim." 에 '나도 못 해'를 either로? :: I can't either.

## 요약
| 무엇 | 규칙 | 예 |
| 문장 앞 | 태도·연결 | Unfortunately, … |
| 중간 | 일반동사 앞, be 뒤 | I often forget. |
| 문장 끝 | 방법 → 장소 → 시간 | sang beautifully there last night |
| 금지 | 동사와 목적어 사이 | ✗ like very much coffee |
| only, even | 초점 바로 앞 | Only I saw her. |
| '~도' (긍정) | also / too, as well | I also like it. |
| '~도' (부정) | either | I don't like it either. |`,
items: `only|~만, 겨우, 바로|Only I knew the password.|나만 비밀번호를 알았다.
even|~조차, 심지어|He didn't even say goodbye.|그는 작별 인사조차 하지 않았다.
also|또한, ~도|I also like jazz.|나도 재즈를 좋아해.
as well|~도 (문장 끝)|I like jazz as well.|나도 재즈를 좋아해.
either|(부정문에서) ~도|I don't like it either.|나도 그거 안 좋아해.
just|그냥, 방금, 딱|I just wanted to say thanks.|그냥 고맙다고 말하고 싶었어.
unfortunately|안타깝게도|Unfortunately, we missed the train.|안타깝게도 기차를 놓쳤어요.
password|비밀번호|I forgot my password.|비밀번호를 잊어버렸어요.`,
ex: `Only I knew the password.|나만 비밀번호를 알았다.|only + 주어
I only wanted to help.|나는 그저 돕고 싶었을 뿐이야.|only + 동사
I saw him only yesterday.|바로 어제 그를 봤다.|only + 때
I saw only her yesterday.|어제 그녀만 봤다.|only + 목적어
He didn't even say goodbye.|그는 작별 인사조차 하지 않았다.|even
Even my grandfather has a smartphone now.|심지어 우리 할아버지도 이제 스마트폰이 있다.|even + 주어
It's cold here even in summer.|여기는 여름에도 추워요.|even + 때
I just wanted to say thank you.|그냥 고맙다고 말하고 싶었어.|just = 그냥
I also like jazz.|나도 재즈를 좋아해.|also는 중간
I like jazz as well.|나도 재즈를 좋아해.|as well은 문장 끝
I don't like horror movies either.|나도 공포 영화를 안 좋아해.|부정 = either
I like coffee very much.|나는 커피를 아주 좋아한다.|목적어 뒤에 부사
She sang beautifully at the concert last night.|그녀는 어젯밤 콘서트에서 아름답게 노래했다.|방법 → 장소 → 시간`,
quiz: `"나만 그 사실을 알았다"|Only I knew the truth.|I only knew the truth.|I knew only the truth.|I knew the truth only. >> 주어에 초점이 있으니 only를 주어 앞에.
"나도 안 좋아해"|I don't like it either.|I don't like it too.|I don't like it also.|I also don't like it too. >> 부정문의 '~도'는 either.
"나는 커피를 아주 좋아한다"|I like coffee very much.|I like very much coffee.|I very like coffee.|I like much very coffee. >> 동사와 목적어 사이에 부사를 넣지 않아요.
"그는 작별 인사조차 하지 않았다"|He didn't even say goodbye.|Even he didn't say goodbye.|He didn't say even goodbye.|He even didn't say goodbye. >> '인사조차'에 초점이므로 didn't even say.
I like jazz ___.(문장 끝, '나도')|as well|also|either|even >> 문장 끝 '~도'는 too 또는 as well.` },

{ id: 'g45b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 118, title: `부사 ② 문장 부사: Frankly, Apparently, Hopefully`, sub: `말하는 사람의 태도를 한 단어로 · 정보의 출처와 확신 · 감정과 평가 · 말하는 방식`, body: `
## 이 과에서 할 수 있게 되는 말
- **Apparently, they're getting married next spring.** — 듣자 하니 그 둘이 내년 봄에 결혼한대.
- **Hopefully, the weather will clear up by the weekend.** — 주말까지는 날씨가 개면 좋겠어.
- **It's arguably the best restaurant in town.** — 이 동네 최고의 식당이라고 해도 될 거야.

중급 조동사 과에서 must, may로 확신의 정도를 나타냈어요. 이번에는 문장 맨 앞의 부사 하나로 **말하는 사람의 태도**를 얹는 법이에요. 이런 부사를 **문장 부사**라고 해요.

## 왜 부사 하나로 태도를 나타낼까요
한국어는 어미로 태도를 나타내요. '결혼한**대**'(들은 말), '개**면 좋겠다**'(바람), '거짓말이**잖아**'(뻔함). 영어에는 이런 어미가 없어서 그 일을 문장 앞 부사가 맡아요. 그래서 문장 부사는 한국어 어미와 짝지어 익히면 쉬워요.
- **Apparently** = '-대, -라던데' / **Hopefully** = '-면 좋겠다' / **Obviously** = '-잖아, 당연히'

## 규칙 1: 정보의 출처와 확신 — apparently, obviously, clearly, surely
- **Apparently**, they broke up. 걔네 헤어졌대. (들은 말이나 겉모습으로 판단)
- **Obviously**, he was lying. 뻔히 거짓말이었지.
- **Clearly**, something went wrong. 분명히 뭔가 잘못됐어.
- **Surely** you don't believe that? 설마 그걸 믿는 건 아니겠지?
- apparently는 '분명히'가 아니에요. 한국인이 가장 많이 오해하는 문장 부사예요.

## 규칙 2: 감정과 평가 — luckily, surprisingly, sadly, hopefully
- **Luckily**, no one was hurt. 다행히 다친 사람은 없었다.
- **Surprisingly**, nobody complained about the price. 놀랍게도 가격에 불평한 사람이 없었다.
- **Sadly**, the shop closed last year. 안타깝게도 그 가게는 작년에 문을 닫았다.
- **Hopefully**, the weather will clear up by the weekend. (= I hope …)
- **Interestingly**, the youngest player scored the most points. 흥미롭게도 가장 어린 선수가 가장 많은 점수를 냈다.

## 규칙 3: 말하는 방식 — frankly, personally, admittedly, arguably
- **Frankly**, I don't care. 솔직히 난 상관 안 해.
- **Personally**, I prefer tea. 개인적으로 저는 차가 더 좋아요.
- **Admittedly**, the plan has some weaknesses. 인정하건대 그 계획에는 약점이 좀 있다.
- It's **arguably** the best film of the year. (이견은 있겠지만 ~라고 할 만하다)

## 비슷한 표현과의 차이: 근거가 어디에 있나
| 부사 | 근거 | 느낌 |
| apparently | 들은 말, 겉모습 | ~래, 보아하니 |
| supposedly | 남들 말 (의심 섞임) | ~라고들 하던데, 글쎄 |
| obviously | 누구나 알 만함 | 당연히, 뻔히 |
| clearly | 눈에 보이는 증거 | 분명히 |
| arguably | 내 판단 (이견 인정) | ~라고 할 만하다 |

## 문체와 격식
- 같은 단어가 문장 부사인지 방법 부사인지는 자리로 구별해요: **Honestly**, I don't know.(솔직히) / She answered **honestly**.(정직하게 대답했다)
- Frankly는 비판 앞에 오면 퉁명스럽게 들릴 수 있어요. 부드럽게 말하려면 To be honest, …가 무난해요.
- Obviously를 상대가 몰랐던 일에 쓰면 '그것도 몰라?'처럼 들려 무례할 수 있어요.
- Hopefully를 문장 부사로 쓰는 것을 예전에는 일부 문법가들이 비판했지만, 지금은 표준으로 받아들여져요.

## 자주 하는 실수
- Apparently, he's the new manager.를 '분명히 그가 새 매니저다'로 읽으면 틀려요. ✓ '그가 새 매니저래, 보아하니 그런가 봐'.
- 문장 부사 뒤 쉼표를 빼먹지 마세요: ✓ **Luckily,** no one was hurt.

## 확인 문제
?? Apparently, they broke up.을 자연스러운 한국어로? :: 걔네 헤어졌대.
?? '바라건대 내일은 비가 안 오면 좋겠다'를 문장 부사로? :: Hopefully, it won't rain tomorrow.
?? It's arguably the best book on the topic.에서 arguably의 뜻은? :: 이견은 있을 수 있지만 그렇게 말할 만하다

## 요약
| 부사 | 뜻 | 한국어 어미와 짝 |
| apparently | 듣자 하니, 보아하니 | -대, -라던데 |
| obviously | 뻔히, 당연히 | -잖아 |
| hopefully | 바라건대 | -면 좋겠다 |
| luckily, fortunately | 다행히 | |
| surprisingly | 놀랍게도 | |
| frankly | 솔직히 (직설적) | |
| admittedly | 인정하건대 | -긴 하지만 |
| arguably | ~라고 할 만하다 | |`,
items: `apparently|듣자 하니, 보아하니|Apparently, they broke up.|걔네 헤어졌대.
obviously|뻔히, 당연히|Obviously, he was lying.|뻔히 거짓말이었지.
clearly|분명히|Clearly, something went wrong.|분명히 뭔가 잘못됐어.
surely|설마, 틀림없이|Surely you don't believe that?|설마 그걸 믿는 건 아니겠지?
hopefully|바라건대|Hopefully, it won't rain.|비가 안 오면 좋겠다.
luckily|다행히|Luckily, no one was hurt.|다행히 다친 사람은 없었다.
surprisingly|놀랍게도|Surprisingly, nobody complained.|놀랍게도 아무도 불평하지 않았다.
frankly|솔직히 (직설적)|Frankly, I don't care.|솔직히 난 상관 안 해.
personally|개인적으로|Personally, I prefer tea.|개인적으로 저는 차가 더 좋아요.
admittedly|인정하건대|Admittedly, the plan has weaknesses.|인정하건대 그 계획엔 약점이 있다.
arguably|~라고 할 만하다|It's arguably the best film of the year.|올해 최고의 영화라고 할 만하다.
supposedly|~라고들 하던데|Supposedly, it's the best hotel in town.|여기서 제일 좋은 호텔이라고들 하던데.`,
ex: `Apparently, they're getting married next spring.|듣자 하니 그들은 내년 봄에 결혼한대.|apparently = ~라더라
Hopefully, the weather will clear up by the weekend.|주말까지는 날씨가 개면 좋겠어.|hopefully = I hope
It's arguably the best restaurant in town.|이 동네 최고의 식당이라고 해도 될 거야.|arguably
Obviously, he was lying.|뻔히 거짓말이었지.|obviously
Clearly, something went wrong.|분명히 뭔가 잘못됐어.|clearly
Surely you don't believe that?|설마 그걸 믿는 건 아니겠지?|surely = 설마
Luckily, no one was hurt.|다행히 다친 사람은 없었다.|luckily
Surprisingly, nobody complained about the price.|놀랍게도 아무도 가격에 대해 불평하지 않았다.|surprisingly
Sadly, the shop closed last year.|안타깝게도 그 가게는 작년에 문을 닫았다.|sadly
Frankly, I don't care.|솔직히 난 상관 안 해.|frankly (직설적)
Personally, I prefer tea.|개인적으로 저는 차가 더 좋아요.|personally
Admittedly, the plan has some weaknesses.|인정하건대 그 계획에는 약점이 좀 있다.|admittedly
She answered honestly.|그녀는 정직하게 대답했다.|방법 부사 (문장 끝)`,
quiz: `"Apparently, they broke up"의 뜻은?|듣자 하니 그들이 헤어졌대|분명히 그들이 헤어졌다|겉으로만 헤어졌다|그들이 헤어지길 바란다 >> apparently = 들은 말·겉모습에 따른 판단.
"바라건대 비가 안 왔으면"|Hopefully, it won't rain.|Hopeful, it won't rain.|Hopefully it doesn't rains.|Hoping, it won't rain. >> 문장 부사 hopefully + 쉼표.
"남들은 최고라고들 하던데(난 글쎄)"에 가장 가까운 부사는?|supposedly|obviously|clearly|luckily >> supposedly는 남들 말에 의심을 섞어요.
문장 부사로 쓰인 honestly는?|Honestly, I don't know.|She answered honestly.|He always plays honestly.|Please tell me honestly. >> 문장 앞 + 쉼표면 '솔직히'라는 태도.
"다행히 다친 사람은 없었다"|Luckily, no one was hurt.|Lucky, no one was hurt.|Luckily no one hurt.|Luckily, no one was hurting. >> luckily + 수동태 was hurt.` },

{ id: 'g45c', lv: 4, t: 'grammar', u: '① 고급 문법', o: 119, title: `부사 ③ 정도와 때의 부사: absolutely freezing, pretty good, no longer`, sub: `very와 absolutely · 극단 형용사 · pretty, fairly, quite, rather의 세기 · still, anymore, no longer`, body: `
## 이 과에서 할 수 있게 되는 말
- **The food was absolutely delicious.** — 음식이 정말 맛있었어요.
- **It's pretty expensive, but it's worth it.** — 꽤 비싸지만 그만한 가치가 있어요.
- **I no longer work for that company.** — 저는 더 이상 그 회사에서 일하지 않아요.

초급에서 very로 형용사를 세게 만들었고, already, yet, still로 때를 말했어요. 이번에는 형용사의 종류에 따라 어울리는 정도 부사가 다르다는 것, 그리고 '꽤, 좀'처럼 **약하게** 말하는 부사들의 세기 차이를 배워요.

## 왜 very를 아무 데나 못 붙일까요
한국어 '정말, 너무, 완전'은 거의 모든 형용사와 어울려요. 영어 형용사는 두 종류로 나뉘어요. cold, tired처럼 정도를 조절할 수 있는 보통 형용사와, freezing(= very cold), exhausted(= very tired)처럼 뜻 안에 이미 '매우'가 들어 있는 **극단 형용사**예요. 극단 형용사는 이미 끝까지 간 말이라 very로 더 세게 만들 수 없어요. 대신 absolutely, totally처럼 '완전히'를 붙여요.

## 규칙 1: very는 보통 형용사, absolutely는 극단 형용사
| 보통 형용사 | 극단 형용사 |
| very cold | absolutely freezing |
| very tired | absolutely exhausted |
| very good | absolutely amazing |
| very big | absolutely huge |
| very hungry | absolutely starving |
- **really**는 양쪽 모두와 어울려요: really cold, really freezing.
- very delicious는 원어민도 가끔 쓰지만 really delicious, absolutely delicious가 훨씬 자연스러워요.

## 규칙 2: 약하게 말하는 부사 — pretty, fairly, quite, rather, a bit
- It's **pretty** expensive. 꽤 비싸. (구어, 생각보다 꽤)
- The test was **fairly** easy. 시험은 그런대로 쉬웠어. (가장 약함)
- The movie was **quite** good. 미국에서는 '꽤 좋았다', 영국에서는 억양에 따라 '그럭저럭 괜찮았다'
- It's **rather** cold today. 오늘은 좀 추운 편이네. (영국 느낌, 기대보다 더해서 아쉬울 때 자주)
- It's **a bit** expensive. 좀 비싸네. (불만을 부드럽게)

## 규칙 3: 때의 부사 — still, anymore, no longer
- I'm **still** working on it. 아직 하고 있어요.
- I **still** haven't heard back. 아직도 연락이 없어요. (부정 앞의 still = 답답함)
- I don't live there **anymore**. 이제 거기 안 살아요. (부정문 끝, 영국은 any more로도 씀)
- I **no longer** work for that company. (더 격식, not을 따로 쓰지 않음)
- I can't wait **any longer**. 더는 못 기다려요.

## 비슷한 표현과의 차이: 세기 비교
| 표현 | 세기 | 느낌 |
| a bit / slightly | 약 | 좀 (불만을 부드럽게) |
| fairly | 약~중 | 그런대로 |
| quite (영국) | 중 | 꽤, 그럭저럭 |
| pretty | 중~강 | 생각보다 꽤 (구어) |
| quite (미국), really, very | 강 | 정말, 매우 |
| absolutely, totally | 최강 | 완전히 (극단 형용사와) |

## 문체와 격식
- pretty는 대화체예요. 보고서에는 fairly, relatively, considerably가 어울려요.
- 영국 영어의 not bad, quite good은 칭찬이 미지근할 수도, 오히려 진심일 수도 있어요. 억양과 상황을 함께 봐야 해요.
- anymore는 대화, no longer는 글과 공지에 많아요: This service is no longer available. 이 서비스는 더 이상 제공되지 않습니다.

## 자주 하는 실수
- ✗ It's very freezing. → ✓ It's **absolutely** freezing. / It's **very** cold.
- ✗ I don't work there no longer. → ✓ I **no longer** work there. / I don't work there **anymore**. (부정을 두 번 쓰지 않아요)

## 확인 문제
?? '정말 꽁꽁 얼 정도로 추워'를 freezing으로? :: It's absolutely freezing.
?? I don't live there anymore.를 no longer로? :: I no longer live there.
?? 영국인이 The food was quite good.이라고 하면 어떤 평가일 수 있나요? :: 아주 좋다기보다 '그럭저럭 괜찮았다'는 미지근한 평가일 수 있어요.

## 요약
| 무엇 | 규칙 | 예 |
| 보통 형용사 | very, really | very cold |
| 극단 형용사 | absolutely, totally, really | absolutely freezing |
| 꽤 (구어) | pretty | pretty expensive |
| 그런대로 | fairly | fairly easy |
| 좀 (부드럽게) | a bit, rather | a bit expensive |
| 아직도 | still | I still haven't heard. |
| 더 이상 ~않다 | not ~ anymore / no longer | I no longer work there. |`,
items: `absolutely|완전히, 정말|The food was absolutely delicious.|음식이 정말 맛있었어요.
freezing|몹시 추운|It's absolutely freezing.|정말 꽁꽁 얼 정도로 추워요.
exhausted|녹초가 된|I'm absolutely exhausted.|완전히 녹초가 됐어요.
starving|몹시 배고픈|I'm starving.|배고파 죽겠어요.
pretty|꽤 (구어)|It's pretty expensive.|꽤 비싸요.
fairly|그런대로, 꽤|The test was fairly easy.|시험은 그런대로 쉬웠어요.
rather|좀, 다소|It's rather cold today.|오늘은 좀 추운 편이네요.
a bit|좀, 약간|It's a bit expensive.|좀 비싸네요.
no longer|더 이상 ~않다|I no longer work there.|더 이상 거기서 일하지 않아요.
any longer|더는|I can't wait any longer.|더는 못 기다려요.
worth it|그만한 가치가 있는|It's expensive, but it's worth it.|비싸지만 그만한 가치가 있어요.`,
ex: `The food was absolutely delicious.|음식이 정말 맛있었다.|absolutely + 극단 형용사
It's absolutely freezing outside.|밖이 정말 꽁꽁 얼 정도로 추워요.|very freezing ✗
I'm absolutely exhausted.|완전히 녹초가 됐어요.|극단 형용사
It's very cold today.|오늘 아주 추워요.|very + 보통 형용사
It's pretty expensive, but it's worth it.|꽤 비싸지만 그만한 가치가 있어요.|pretty (구어)
The test was fairly easy.|시험은 그런대로 쉬웠어요.|fairly
The movie was quite good.|영화는 꽤 괜찮았어요.|quite (영국에서는 미지근할 수도)
It's rather cold for May.|5월치고는 좀 추운 편이네요.|rather
It's a bit expensive.|좀 비싸네요.|a bit = 부드러운 불만
I still haven't heard back from them.|아직도 그쪽에서 연락이 없다.|still + 부정
I don't live there anymore.|이제 거기 안 살아요.|not ~ anymore
I no longer work for that company.|나는 더 이상 그 회사에서 일하지 않는다.|no longer (격식)
This service is no longer available.|이 서비스는 더 이상 제공되지 않습니다.|공지 문체
I can't wait any longer.|더는 못 기다려요.|any longer`,
quiz: `"정말 꽁꽁 얼 정도로 춥다"|It's absolutely freezing.|It's very freezing.|It's much freezing.|It's so much freeze. >> 극단 형용사에는 very 대신 absolutely.
"그는 더 이상 여기 살지 않는다"|He no longer lives here.|He doesn't longer live here.|He no more lives here any.|He doesn't live here no longer. >> no longer는 not 없이, 부정을 두 번 쓰지 않아요.
가장 약하게 '그런대로 쉬웠다'는 뜻은?|The test was fairly easy.|The test was absolutely easy.|The test was really easy.|The test was extremely easy. >> fairly는 정도 부사 가운데 약한 편.
very와 함께 쓰기 가장 자연스러운 형용사는?|tired|exhausted|starving|freezing >> exhausted, starving, freezing은 극단 형용사.
"아직도 답을 못 들었어"|I still haven't heard back.|I haven't still heard back.|I yet haven't heard back.|I already haven't heard back. >> 부정 앞의 still = 아직도.` },
]);
