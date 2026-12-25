/* 영어 703 — 중상급(lv4) 문법 재설계 ③: g40의 남은 부분(주어가 다른 분사구문) + g42(동사 패턴과 목적보어)를 세 과로 나눔 */
LL.terms('en', `
목적보어|목적어 뒤에서 목적어의 상태나 정체를 보충해 주는 말. keep the door open의 open, They elected him president의 president.
가목적어|진짜 목적어(to부정사·that절)가 길 때 그것을 뒤로 보내고 목적어 자리에 대신 놓는 it. I find it hard to concentrate의 it.
이중 목적어|give him a book처럼 '~에게'와 '~을'을 전치사 없이 둘 다 받는 구조. explain, introduce 같은 동사는 이 구조를 쓰지 않는다.
가정법 현재|요구·제안·필요를 나타내는 that절에서 주어·시제와 상관없이 동사원형을 쓰는 것. I suggest that he take a break.
`);

LL.replace('en', [
{ id: 'g40c', lv: 4, t: 'grammar', u: '① 고급 문법', o: 108, title: `분사구문 ③: Weather permitting, with his eyes closed, judging from`, sub: `주어가 다를 때 — 독립 분사구문 · with + 목적어 + 분사 · 굳어진 관용 분사`, body: `
## 이 과에서 할 수 있게 되는 말
- **Weather permitting, the concert will be held in the park.** — 날씨가 허락하면 콘서트는 공원에서 열린다.
- **He listened to the music with his eyes closed.** — 그는 눈을 감은 채 음악을 들었다.
- **Judging from her accent, she must be from Scotland.** — 억양으로 보아 그녀는 스코틀랜드 출신인 게 틀림없다.

앞 두 과에서 분사구문의 숨은 주어는 주절의 주어와 같아야 하고, 다르면 현수 분사가 된다고 배웠어요. 그럼 주어가 다를 때는 어떻게 할까요? 이 과에서 세 가지 방법을 배워요. 분사 앞에 주어를 남기거나, with를 쓰거나, 주어와 상관없이 굳어진 관용 분사를 쓰는 거예요.

## 왜 주어를 남길까요
한국어 '날씨가 좋아서 우리는 소풍을 갔다'는 주어가 둘이어도 자연스럽게 이어져요. 영어 분사구문은 주절과 같은 주어를 빼는 것이 원칙이에요. 그래서 주어가 다르면 그 주어를 **남겨 둬야** 누가 그 일을 하는지 알 수 있어요. 이렇게 자기 주어를 가진 분사구문을 **독립 분사구문**이라고 해요.

## 규칙 1: 독립 분사구문 — 분사 앞에 주어를 남겨요
- **The weather being** fine, we decided to eat outside. 날씨가 좋아서 우리는 밖에서 먹기로 했다.
- **Weather permitting**, the concert will be held in the park.
- **Time permitting**, we'll take questions at the end. 시간이 되면 끝에 질문을 받겠습니다.
- **All things considered**, it was a success. 모든 것을 고려하면 성공이었다.
- **That done**, we went home. 그 일을 마치고 우리는 집에 갔다.

## 규칙 2: with + 목적어 + 분사·형용사·전치사구 — "~한 채로, ~하면서"
목적어가 하는 쪽이면 -ing, 당하는 쪽이면 과거분사예요.
- He listened to the music **with his eyes closed**. (눈은 감기는 쪽)
- Don't leave the car **with the engine running**. 시동을 켜 둔 채 차를 떠나지 마세요.
- Don't talk **with your mouth full**. 입에 음식을 가득 넣은 채 말하지 마.
- He stood **with his hands in his pockets**. 그는 주머니에 손을 넣은 채 서 있었다.
- **With prices rising**, many families are cutting back. 물가가 오르면서 많은 가정이 지출을 줄이고 있다.

## 규칙 3: 관용 분사 — 주어와 상관없이 쓰는 말
- **Generally speaking**, … 일반적으로 말해서 / **Strictly speaking**, … 엄밀히 말하면
- **Judging from** her accent, she must be from Scotland.
- **Considering** his age, he's very fit. 나이를 생각하면 그는 아주 건강하다.
- **Given (that)** he's only been here a month, he's doing remarkably well.
- **Speaking of** movies, have you seen the new one? 영화 얘기가 나와서 말인데, 새로 나온 거 봤어?

## 비슷한 표현과의 차이: 판단의 근거를 말하는 관용 분사
| 표현 | 뒤에 오는 것 | 느낌 |
| judging from/by | 겉으로 보이는 단서 | 단서로 추측해 보면 |
| considering | 명사, that절 | 그 사정을 감안하면 (평가가 달라짐) |
| given (that) | 명사, that절 | 이미 사실인 전제를 받아들이고 |
| assuming (that) | that절 | 아직 모르는 것을 가정하고 |

## 문체와 격식
The weather being fine 같은 독립 분사구문은 글에서도 꽤 문어적이에요. 대화에서는 Because the weather was nice로 말해요. 다만 weather permitting, all things considered, generally speaking 같은 굳어진 말과 with 구문은 말과 글 모두에서 자연스러워요.

## 자주 하는 실수
- ✗ with his eyes closing → ✓ with his eyes **closed**. 눈은 감기는 쪽이에요.
- ✗ Weather permitted, … / ✗ Judged from her accent, … → 굳어진 꼴 그대로 **Weather permitting**, **Judging from**

## 확인 문제
?? '팔짱을 낀 채'를 with로? :: with his arms folded (팔은 접히는 쪽이라 과거분사)
?? Because the weather was fine, we went out.을 독립 분사구문으로? :: The weather being fine, we went out.
?? '그녀의 표정으로 보아'를 영어로? :: Judging from her face (또는 her expression)

## 요약
| 방법 | 형태 | 예 |
| 주어를 남김 | 주어 + 분사 | The weather being fine, … |
| 굳어진 독립형 | 명사 + permitting 등 | Weather permitting, … |
| with (하는 쪽) | with + 목적어 + -ing | with the engine running |
| with (당하는 쪽) | with + 목적어 + 과거분사 | with his eyes closed |
| with + 형용사·전치사구 | 상태 | with your mouth full |
| 관용 분사 | 주어와 무관 | Judging from, Given that |`,
items: `weather permitting|날씨가 허락하면|Weather permitting, we'll eat outside.|날씨가 좋으면 밖에서 먹을 거예요.
all things considered|모든 것을 고려하면|All things considered, it was a success.|모든 것을 고려하면 성공이었다.
with his eyes closed|눈을 감은 채|He listened with his eyes closed.|그는 눈을 감은 채 들었다.
with the engine running|시동을 켜 둔 채|Don't leave the car with the engine running.|시동을 켜 둔 채 차를 떠나지 마세요.
generally speaking|일반적으로 말해서|Generally speaking, people here are friendly.|일반적으로 이곳 사람들은 친절하다.
judging from|~로 판단하건대|Judging from the sky, it'll rain.|하늘을 보니 비가 올 것 같다.
given that|~라는 점을 감안하면|Given that he's new, he's doing well.|신입인 걸 감안하면 그는 잘하고 있다.
speaking of|~ 얘기가 나와서 말인데|Speaking of food, I'm starving.|음식 얘기가 나와서 말인데, 배고파 죽겠어.
cut back|지출을 줄이다|Many families are cutting back.|많은 가정이 지출을 줄이고 있다.`,
ex: `The weather being fine, we decided to eat outside.|날씨가 좋아서 우리는 밖에서 먹기로 했다.|독립 분사구문
Weather permitting, the concert will be held in the park.|날씨가 허락하면 콘서트는 공원에서 열린다.|굳어진 독립형
Time permitting, we'll take questions at the end.|시간이 되면 끝에 질문을 받겠습니다.|발표에서 자주
All things considered, it was a success.|모든 것을 고려하면 성공이었다.|관용
He listened to the music with his eyes closed.|그는 눈을 감은 채 음악을 들었다.|with + 목적어 + 과거분사
Don't leave the car with the engine running.|시동을 켜 둔 채 차를 떠나지 마세요.|with + 목적어 + -ing
Don't talk with your mouth full.|입에 음식을 가득 넣은 채 말하지 마.|with + 목적어 + 형용사
He stood with his hands in his pockets.|그는 주머니에 손을 넣은 채 서 있었다.|with + 목적어 + 전치사구
With prices rising, many families are cutting back.|물가가 오르면서 많은 가정이 지출을 줄이고 있다.|with = 배경·이유
Judging from her accent, she must be from Scotland.|억양으로 보아 그녀는 스코틀랜드 출신임이 틀림없다.|관용 분사
Given that he's only been here a month, he's doing remarkably well.|여기 온 지 한 달밖에 안 됐다는 걸 감안하면 그는 놀랄 만큼 잘하고 있다.|given that
Considering his age, he's very fit.|나이를 생각하면 그는 아주 건강하다.|considering
Speaking of movies, have you seen the new one?|영화 얘기가 나와서 말인데, 새로 나온 거 봤어?|speaking of`,
quiz: `"눈을 감은 채"|with his eyes closed|with his eyes closing|with closed his eyes|with his eyes close >> 눈은 감기는 쪽이라 with + 목적어 + 과거분사.
"날씨가 허락하면"|Weather permitting|Weather permitted|Permitting weather|If weather permit >> 굳어진 독립 분사구문.
"억양으로 판단하건대"|Judging from her accent|Judged from her accent|To judge her accent from|Judge by her accent >> 관용 분사 judging from.
"시동을 켜 둔 채"|with the engine running|with the engine run|with running the engine|with the engine ran >> 엔진은 스스로 도는 쪽이라 -ing.
아직 사실인지 모르는 것을 가정할 때 쓰는 말은?|Assuming that|Given that|Judging from|Speaking of >> given은 이미 사실인 전제, assuming은 가정.` },

{ id: 'g42', lv: 4, t: 'grammar', u: '① 고급 문법', o: 109, title: `동사 패턴 ① 목적어 + 보어: keep the door open, find it hard to`, sub: `목적어 뒤의 형용사·명사 · find + 목적어 + 형용사의 뉘앙스 · 가목적어 it`, body: `
## 이 과에서 할 수 있게 되는 말
- **The news made everyone nervous.** — 그 소식에 모두가 긴장했다.
- **I find it difficult to concentrate in noisy places.** — 나는 시끄러운 곳에서 집중하기가 어렵다.
- **She made it clear that she wasn't interested.** — 그녀는 관심이 없다는 것을 분명히 했다.

중급에서 make, let, have + 사람 + 동사원형(사역동사)과 want + 사람 + to를 배웠어요. 이번에는 목적어 뒤에 **형용사나 명사**가 와서 목적어가 어떤 상태인지, 무엇인지를 말하는 틀이에요. 이 형용사·명사를 **목적보어**라고 해요. 그리고 중급의 가주어 it과 짝을 이루는 **가목적어** it도 배워요.

## 왜 형용사가 목적어 뒤에 올까요
한국어는 '모두를 긴장하게 만들었다', '문을 열어 두다'처럼 동사 어미로 결과를 말해요. 영어는 '동사 + 목적어 + 결과 상태'의 순서로 말해요. make everyone nervous는 '모두를 → 긴장한 상태로 만들다'예요. 상태를 말하므로 부사가 아니라 **형용사**를 써요.
- ✗ The news made everyone nervously. / ✗ made everyone to be nervous

## 규칙 1: 동사 + 목적어 + 형용사 — 상태
- The news **made everyone nervous**.
- Please **keep the window closed**. 창문을 닫아 두세요.
- **Leave the door open**, please. 문을 열어 둬 주세요.
- I **found the movie boring**. 영화를 보니 지루했어요.
- The heat **drove me crazy**. 더위 때문에 미치는 줄 알았어요.

## 규칙 2: 동사 + 목적어 + 명사 — 정체·이름
- They **elected him president**. 그들은 그를 대통령으로 뽑았다. (직책에는 a, the를 붙이지 않는 일이 많아요)
- We **named our dog Max**. 우리 개 이름을 맥스라고 지었어요.
- Everyone **considers her an expert**. 모두가 그녀를 전문가로 여긴다.
- They **appointed her team leader**. 그들은 그녀를 팀장으로 임명했다.

## 규칙 3: 가목적어 it — 긴 목적어는 뒤로
to부정사나 that절이 목적어인데 뒤에 보어까지 오면 문장이 무거워져요. 그래서 그 자리에 it을 두고 진짜 목적어는 뒤로 보내요.
- I **find it difficult to concentrate** in noisy places. (✗ I find to concentrate difficult.)
- She **made it clear that** she wasn't interested.
- I **find it strange that** he left without a word. 그가 말 한마디 없이 떠난 게 이상해.
- I'd **appreciate it if** you could reply by Friday. 금요일까지 답해 주시면 감사하겠습니다.
- We often **take it for granted that** clean water will always be there. 깨끗한 물이 늘 있을 거라고 당연하게 여긴다.

## 비슷한 표현과의 차이: find의 세 가지 모양
| 문장 | 뜻 |
| I found the book easy. | 직접 읽어 보니 쉬웠다 |
| I found that the book was easy. | (알아보니) 쉽다는 사실을 알게 됐다 |
| I found the book easily. | 책을 쉽게 찾았다 |
첫째 문장의 easy는 목적보어, 셋째 문장의 easily는 '찾았다'를 꾸미는 부사예요.

## 문체와 격식
- consider는 격식 있는 말에서 to be를 넣기도 해요: We consider him (to be) the best candidate.
- I'd appreciate it if you could …는 업무 이메일의 단골 표현이에요. Please reply …보다 부드러워요.
- elect, appoint, declare는 공식 발표·뉴스에서 많이 써요.

## 자주 하는 실수
- ✗ I find hard to concentrate. → ✓ I find **it** hard to concentrate.
- Keep the door opened.보다 ✓ Keep the door **open**.이 자연스러워요. open은 그 자체로 형용사예요. (반대말은 closed를 그대로 써요)

## 확인 문제
?? '그 소식에 그녀는 슬펐다'를 무생물 주어로? :: The news made her sad.
?? I find ___ hard to wake up early. 빈칸은? :: it (가목적어)
?? I found the test easily.와 I found the test easy.의 차이는? :: 앞은 시험지를 쉽게 찾았다, 뒤는 시험이 쉽다고 느꼈다.

## 요약
| 틀 | 뜻 | 예 |
| 동사 + 목적어 + 형용사 | 목적어의 상태 | keep the window closed |
| 동사 + 목적어 + 명사 | 목적어의 정체 | elected him president |
| find + 목적어 + 형용사 | 겪어 보니 ~하다 | I found the movie boring. |
| 동사 + it + 형용사 + to | 가목적어 | find it hard to concentrate |
| 동사 + it + 형용사 + that | 가목적어 | made it clear that … |
| appreciate it if | 정중한 부탁 | I'd appreciate it if you could … |`,
items: `keep ~ closed|~을 닫아 두다|Please keep the window closed.|창문을 닫아 두세요.
leave ~ open|~을 열어 두다|Leave the door open, please.|문을 열어 둬 주세요.
find ~ boring|~이 지루하다고 느끼다|I found the movie boring.|영화를 보니 지루했다.
elect|(투표로) 뽑다|They elected him president.|그들은 그를 대통령으로 뽑았다.
appoint|임명하다|They appointed her team leader.|그들은 그녀를 팀장으로 임명했다.
consider|~을 …로 여기다|Everyone considers her an expert.|모두가 그녀를 전문가로 여긴다.
make it clear that|~을 분명히 하다|She made it clear that she wasn't interested.|그녀는 관심이 없다는 것을 분명히 했다.
I'd appreciate it if|~해 주시면 감사하겠습니다|I'd appreciate it if you could help.|도와주시면 감사하겠습니다.
take it for granted that|~을 당연하게 여기다|We take it for granted that water is clean.|우리는 물이 깨끗한 걸 당연하게 여긴다.
drive someone crazy|~를 미치게 하다|The noise is driving me crazy.|소음 때문에 미치겠어.`,
ex: `The news made everyone nervous.|그 소식에 모두가 긴장했다.|make + 목적어 + 형용사
Please keep the window closed.|창문을 닫아 두세요.|keep + 목적어 + 과거분사
Leave the door open, please.|문을 열어 둬 주세요.|open은 형용사
I found the movie boring.|영화를 보니 지루했다.|find + 목적어 + 형용사
They elected him president.|그들은 그를 대통령으로 뽑았다.|목적어 + 명사
We named our dog Max.|우리 개 이름을 맥스라고 지었어요.|name + 목적어 + 명사
Everyone considers her an expert.|모두가 그녀를 전문가로 여긴다.|consider + 목적어 + 명사
I find it difficult to concentrate in noisy places.|나는 시끄러운 곳에서 집중하기가 어렵다.|가목적어 it
She made it clear that she wasn't interested.|그녀는 관심이 없다는 것을 분명히 했다.|가목적어 + that절
I'd appreciate it if you could reply by Friday.|금요일까지 답해 주시면 감사하겠습니다.|정중한 부탁
I find it strange that he left without a word.|그가 말 한마디 없이 떠난 게 이상해.|가목적어 + that절
We often take it for granted that clean water will always be there.|우리는 깨끗한 물이 늘 있을 거라고 흔히 당연하게 여긴다.|take it for granted`,
quiz: `"집중하기 어렵다고 느낀다"|I find it hard to concentrate.|I find hard to concentrate.|I find to concentrate hard.|I find it hard concentrating to. >> 긴 목적어는 뒤로 보내고 자리에 가목적어 it.
"그 소식에 모두가 긴장했다"|The news made everyone nervous.|The news made everyone nervously.|The news made everyone to be nervous.|The news made nervous everyone. >> 목적어 뒤에 상태를 나타내는 형용사.
"문을 열어 두세요"|Leave the door open.|Leave the door opening.|Leave open the door to.|Leave the door to open. >> open은 형용사로 목적보어가 돼요.
"그녀는 관심이 없다는 것을 분명히 했다"|She made it clear that she wasn't interested.|She made clear she wasn't interested it.|She made it clearly that she wasn't interested.|She made that clear she wasn't interested. >> make it clear that.
"직접 해 보니 그 시험은 쉬웠다"|I found the test easy.|I found the test easily.|I found easy the test.|I found the test to easy. >> 목적보어는 형용사 easy. easily는 '쉽게 찾았다'.` },

{ id: 'g42b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 110, title: `동사 패턴 ② 정해진 짝: explain it to me, blame A for B, prevent A from`, sub: `이중 목적어가 되는 동사와 안 되는 동사 · 동사 + 목적어 + 전치사 · 막는 동사 + from -ing`, body: `
## 이 과에서 할 수 있게 되는 말
- **Could you explain the rules to me?** — 규칙을 설명해 주시겠어요?
- **They blamed the delay on the weather.** — 그들은 지연을 날씨 탓으로 돌렸다.
- **The storm prevented us from leaving.** — 폭풍 때문에 우리는 떠날 수 없었다.

초급 정리 과에서 discuss, marry는 전치사 없이 목적어를 받고, explain은 explain it to me로 쓴다고 배웠어요. 이번에는 목적어를 두 개 거느리는 동사들의 **정해진 짝**을 정리해요. 문법을 다 알아도 끝까지 남는 실수가 바로 여기서 나와요.

## 왜 동사마다 짝을 외워야 할까요
한국어는 '나에게 규칙을 설명하다'처럼 조사가 역할을 정해 줘서 순서를 바꿔도 뜻이 통해요. 영어는 위치와 전치사가 역할을 정해요. 그런데 어떤 전치사를 쓰는지는 동사마다 달라서 규칙 하나로 묶을 수 없어요. 동사와 전치사를 **한 덩어리**로 익혀야 해요.
- give **him** a book (사람 + 물건, **이중 목적어**) / give a book **to** him
- explain the rule **to** him (✗ explain him the rule)

## 규칙 1: 이중 목적어가 되는 동사, 안 되는 동사
- give, send, show, tell, teach, lend, offer는 '사람 + 물건'이 돼요: She **showed me** her photos. / I'll **send you** the file.
- explain, describe, introduce, suggest, mention, announce는 안 돼요. 사람 앞에 to를 써요.
- Could you **explain the rules to me**?
- Let me **introduce my colleague to you**. 제 동료를 소개해 드릴게요.
- She **described the man to the police**. 그녀는 경찰에게 그 남자의 생김새를 설명했다.

## 규칙 2: 동사 + 목적어 + 정해진 전치사
- **blame** 사람 **for** 일 = **blame** 일 **on** 사람: They blamed **him for** the accident. = They blamed **the accident on** him.
- **provide** 사람 **with** 물건 = 물건 **for** 사람: The hotel provides **guests with** towels.
- **remind** 사람 **of** 명사 (떠올리게 하다): This song reminds **me of** my childhood.
- **accuse** 사람 **of** -ing (~했다고 비난·고발하다): They accused **him of** lying.
- **rob** 사람·장소 **of** 물건 / **steal** 물건 **from** 사람: Two men robbed **him of** his watch. / Someone stole **my wallet from** my bag.

## 규칙 3: 막는 동사 + 목적어 + from -ing
'~이 …하지 못하게 하다'는 from + -ing로 말해요. to부정사를 쓰지 않아요.
- The storm **prevented us from leaving**.
- The noise **kept me from sleeping**. 소음 때문에 잠을 못 잤다.
- This law **stops companies from selling** user data. 이 법은 회사가 사용자 정보를 팔지 못하게 한다.
- My parents **discouraged me from quitting**. 부모님은 내가 그만두지 않도록 말리셨다.

## 비슷한 표현과의 차이: rob과 steal, remind의 세 모양
| 동사 | 짝 | 예 |
| rob | 사람·장소 + of 물건 | rob a bank, rob him of his watch |
| steal | 물건 + from 사람 | steal a wallet from him |
| remind A of B | B를 떠올리게 하다 | She reminds me of my mother. |
| remind A to | ~하라고 일깨우다 | Remind me to call her. |
| remind A that | ~임을 일깨우다 | He reminded me that the shop was closed. |

## 문체와 격식
- provide A with B는 업무·공식 글에서 아주 흔해요. 대화에서는 give를 많이 써요.
- accuse A of B는 뉴스·법률 문맥에서 자주 나와요(be accused of fraud 사기 혐의를 받다).
- 대화에서 '~때문에 못 했다'는 I couldn't sleep because of the noise.도 자연스러워요. 무생물 주어 문장은 다음 과들에서 더 다뤄요.

## 자주 하는 실수
- ✗ Please explain me the rules. → ✓ Please explain the rules **to me**.
- ✗ The rain prevented us to go out. → ✓ The rain prevented us **from going** out.
- ✗ He stole me my wallet. → ✓ He stole my wallet (from me). / He robbed me of my wallet.

## 확인 문제
?? '제 친구를 소개해 드릴게요'를 영어로? :: Let me introduce my friend to you.
?? They blamed him for the mistake.를 on으로 바꾸면? :: They blamed the mistake on him.
?? '소음 때문에 집중할 수 없었다'를 keep으로? :: The noise kept me from concentrating.

## 요약
| 동사 | 틀 | 예 |
| give, send, show | 사람 + 물건 | show me the photos |
| explain, introduce | 물건 + to 사람 | explain it to me |
| blame | A for B / B on A | blame him for it |
| provide | A with B / B for A | provide guests with towels |
| remind | A of B | reminds me of home |
| accuse | A of -ing | accused him of lying |
| prevent, keep, stop | A from -ing | prevented us from leaving |`,
items: `explain ~ to|…에게 ~을 설명하다|Could you explain it to me?|그걸 설명해 주시겠어요?
introduce ~ to|~을 …에게 소개하다|Let me introduce my colleague to you.|제 동료를 소개해 드릴게요.
describe|묘사하다, 설명하다|She described the man to the police.|그녀는 경찰에게 그 남자를 묘사했다.
blame A for B|B를 A의 탓으로 하다|They blamed him for the accident.|그들은 사고를 그의 탓으로 돌렸다.
blame B on A|B를 A 탓으로 돌리다|They blamed the delay on the weather.|그들은 지연을 날씨 탓으로 돌렸다.
provide A with B|A에게 B를 제공하다|The hotel provides guests with towels.|호텔은 손님에게 수건을 제공한다.
remind A of B|A에게 B를 떠올리게 하다|This song reminds me of my childhood.|이 노래를 들으면 어린 시절이 생각난다.
accuse A of B|A를 B로 비난하다, 고발하다|They accused him of lying.|그들은 그가 거짓말했다고 비난했다.
rob A of B|A에게서 B를 빼앗다|Two men robbed him of his watch.|두 남자가 그에게서 시계를 빼앗았다.
prevent A from -ing|A가 ~하지 못하게 막다|The storm prevented us from leaving.|폭풍 때문에 우리는 떠날 수 없었다.
discourage A from -ing|A가 ~하지 않도록 말리다|They discouraged me from quitting.|그들은 내가 그만두지 않도록 말렸다.`,
ex: `Could you explain the rules to me?|규칙을 설명해 주시겠어요?|explain + 물건 + to 사람
Let me introduce my colleague to you.|제 동료를 소개해 드릴게요.|introduce + 사람 + to
She showed me her photos.|그녀는 나에게 사진을 보여 줬다.|이중 목적어 가능
She described the man to the police.|그녀는 경찰에게 그 남자의 생김새를 설명했다.|describe + to
They blamed him for the accident.|그들은 사고를 그의 탓으로 돌렸다.|blame A for B
They blamed the delay on the weather.|그들은 지연을 날씨 탓으로 돌렸다.|blame B on A
The hotel provides guests with towels.|호텔은 손님에게 수건을 제공한다.|provide A with B
This song reminds me of my childhood.|이 노래를 들으면 어린 시절이 생각난다.|remind A of B
They accused him of lying.|그들은 그가 거짓말을 했다고 비난했다.|accuse A of -ing
Someone stole my wallet from my bag.|누군가 내 가방에서 지갑을 훔쳐 갔다.|steal + 물건
The storm prevented us from leaving.|폭풍 때문에 우리는 떠날 수 없었다.|prevent A from -ing
The noise kept me from sleeping.|소음 때문에 잠을 못 잤다.|keep A from -ing
My parents discouraged me from quitting.|부모님은 내가 그만두지 않도록 말리셨다.|discourage A from -ing`,
quiz: `"규칙을 설명해 주세요"|Please explain the rules to me.|Please explain me the rules.|Please explain to me about the rules.|Please explain me about the rules. >> explain은 이중 목적어가 안 돼요. 사람 앞에 to.
"비 때문에 우리는 나가지 못했다"|The rain prevented us from going out.|The rain prevented us to go out.|The rain prevented us go out.|The rain prevented from us going. >> prevent A from -ing.
They blamed the accident ___ the driver.|on|for|to|with >> 일 + on + 사람, 사람 + for + 일.
"호텔은 손님에게 수건을 제공한다"|The hotel provides guests with towels.|The hotel provides guests towels.|The hotel provides towels to with guests.|The hotel provides with guests towels. >> provide A with B.
"누군가 내 지갑을 훔쳤다"|Someone stole my wallet.|Someone stole me my wallet.|Someone robbed my wallet.|Someone stole me of my wallet. >> steal은 물건을, rob은 사람·장소를 목적어로.` },

{ id: 'g42c', lv: 4, t: 'grammar', u: '① 고급 문법', o: 111, title: `동사 패턴 ③ 요구·제안의 that절: I suggest that he take a break.`, sub: `insist·demand·recommend + that + 동사원형 · It is essential that ~ be · to부정사와 -ing로 바꿔 말하기`, body: `
## 이 과에서 할 수 있게 되는 말
- **I suggest that he take a few days off.** — 그가 며칠 쉬는 게 좋겠어요.
- **It's essential that everyone be on time.** — 모두가 제시간에 오는 것이 꼭 필요합니다.
- **They insisted on paying for dinner.** — 그들은 저녁값을 자기들이 내겠다고 고집했다.

중급의 '남의 말 전하기 ②' 과에서 She suggested that I see a doctor.처럼 suggest 뒤 that절에는 동사원형을 쓴다고 배웠어요. 이번에는 이 규칙을 insist, demand, recommend 같은 동사와 essential, important 같은 형용사로 넓혀요. 이 동사원형을 **가정법 현재**라고 불러요.

## 왜 동사원형을 쓸까요
I know that he **takes** a break every day.의 that절은 '그가 쉰다'는 **사실**을 전해요. 그런데 I suggest that he **take** a break.의 that절은 사실이 아니라 '그가 쉬어야 한다'는 **요구**예요. 아직 일어나지 않은, 일어나기를 바라는 일이라서 시제나 인칭에 맞추지 않고 동사원형을 써요. 한국어 '-도록 하다, -해야 한다고'에 가까워요.

## 규칙 1: 요구·제안 동사 + that + 주어 + 동사원형
- I **suggest that** he **take** a few days off. (✗ takes)
- The committee **recommended that** the plan **be** delayed. 위원회는 계획을 미루라고 권고했다.
- She **insisted that** he **stay** for dinner. 그녀는 그가 저녁을 먹고 가야 한다고 고집했다.
- They **demanded that** the company **pay** for the damage. 그들은 회사가 피해를 배상하라고 요구했다.
- 문장이 과거여도 동사원형이에요: She insisted that he **stay** (✗ stayed).
- 단, insist가 '사실이라고 우기다'면 보통 시제예요: He **insisted that** he **had paid**. 그는 돈을 냈다고 우겼다.

## 규칙 2: It is + 형용사 + that + 동사원형
필요·중요를 나타내는 형용사 뒤에서도 같아요. 부정은 do 없이 not + 동사원형이에요.
- It's **essential** that everyone **be** on time.
- It's **important** that she **get** enough sleep. 그녀가 잠을 충분히 자는 게 중요하다.
- It's **vital** that the patient **not eat** anything before surgery. 수술 전 환자가 아무것도 먹지 않는 것이 매우 중요하다.
- It's **necessary** that the form **be** signed by a parent. 그 서류는 부모가 서명해야 한다.

## 규칙 3: to부정사·-ing로 바꿔 말하기 — 동사마다 달라요
- **advise** + 사람 + to: The doctor **advised me to** get more rest.
- **recommend** + -ing: I **recommend booking** early. 일찍 예약하시길 권해요.
- **insist on** + -ing: They **insisted on paying** for dinner. (✗ insisted to pay)
- **demand to** + 동사 (자기가 하겠다고): He **demanded to see** the manager. 그는 매니저를 만나겠다고 요구했다. (✗ demanded me to)

## 비슷한 표현과의 차이: 동사별 가능한 틀
| 동사 | 사람 + to | -ing | that + 동사원형 |
| suggest | ✗ | ○ | ○ |
| recommend | 영국에서 일부 | ○ | ○ |
| advise | ○ | ○ | ○ (격식) |
| insist | ✗ | on -ing | ○ |
| demand | ✗ | ✗ | ○ |

## 문체와 격식
미국 영어는 that절의 동사원형을 일상에서도 자연스럽게 써요. 영국 영어는 should를 넣는 일이 많아요: I suggest that he **should** take a break. 영국 구어에서는 그냥 현재형(takes)도 들려요. 공식 문서·회의록·규정에서는 양쪽 모두 동사원형이 표준이에요.

## 자주 하는 실수
- ✗ I suggested him to take a break. → ✓ I suggested **that he take** a break. / I suggested **taking** a break.
- ✗ It's important that she doesn't miss the train. (격식 글) → ✓ … that she **not miss** the train.

## 확인 문제
?? The manager insisted that the report ___ finished today. is와 be 중? :: be (요구의 that절은 동사원형)
?? '그는 매니저를 만나겠다고 요구했다'를 to부정사로? :: He demanded to see the manager.
?? He insisted that he was innocent.에서 was를 쓴 이유는? :: 요구가 아니라 '결백하다고 우겼다'는 사실 주장이라서요.

## 요약
| 무엇 | 형태 | 예 |
| 요구·제안 동사 | that + 주어 + 동사원형 | suggest that he take |
| 필요·중요 형용사 | It's ~ that + 동사원형 | It's essential that he be there. |
| 부정 | not + 동사원형 | that she not eat |
| 영국식 | should + 동사원형 | that he should take |
| insist on | + -ing | insisted on paying |
| demand to | + 동사 (자기가) | demanded to see the manager |
| 사실 주장의 insist | 보통 시제 | insisted that he had paid |`,
items: `suggest that|~하는 게 좋겠다고 제안하다|I suggest that he take a few days off.|그가 며칠 쉬는 게 좋겠어요.
recommend that|~하도록 권고하다|They recommended that the plan be delayed.|그들은 계획을 미루라고 권고했다.
insist that|~해야 한다고 고집하다|She insisted that he stay for dinner.|그녀는 그가 저녁을 먹고 가야 한다고 고집했다.
demand that|~하라고 요구하다|They demanded that the company pay.|그들은 회사가 배상하라고 요구했다.
essential|꼭 필요한|It's essential that everyone be on time.|모두가 제시간에 오는 것이 꼭 필요하다.
vital|매우 중요한, 필수적인|It's vital that you rest.|쉬는 게 매우 중요해요.
insist on -ing|~하겠다고 고집하다|They insisted on paying for dinner.|그들은 저녁값을 내겠다고 고집했다.
demand to|~하겠다고 요구하다|He demanded to see the manager.|그는 매니저를 만나겠다고 요구했다.
take a day off|하루 쉬다|I'm taking a day off tomorrow.|내일 하루 쉬어요.
surgery|수술|She had surgery last week.|그녀는 지난주에 수술을 받았다.`,
ex: `I suggest that he take a few days off.|나는 그가 며칠 쉬는 게 좋겠다고 생각해요.|that + 동사원형
The committee recommended that the plan be delayed.|위원회는 계획을 미루라고 권고했다.|be + 과거분사
She insisted that he stay for dinner.|그녀는 그가 저녁을 먹고 가야 한다고 고집했다.|과거 문장이어도 stay
They demanded that the company pay for the damage.|그들은 회사가 피해를 배상하라고 요구했다.|demand that
He insisted that he had paid.|그는 돈을 냈다고 우겼다.|사실 주장 = 보통 시제
It's essential that everyone be on time.|모두가 제시간에 오는 것이 꼭 필요합니다.|It's essential that
It's important that she get enough sleep.|그녀가 잠을 충분히 자는 게 중요하다.|get (✗ gets)
It's vital that the patient not eat anything before surgery.|수술 전 환자가 아무것도 먹지 않는 것이 매우 중요하다.|not + 동사원형
The doctor advised me to get more rest.|의사는 나에게 더 쉬라고 조언했다.|advise + 사람 + to
I recommend booking early.|일찍 예약하시길 권해요.|recommend + -ing
They insisted on paying for dinner.|그들은 저녁값을 자기들이 내겠다고 고집했다.|insist on -ing
He demanded to see the manager.|그는 매니저를 만나겠다고 요구했다.|demand to
I suggest that he should take a break.|그가 좀 쉬는 게 좋겠어요.|영국식 should`,
quiz: `"나는 그에게 쉬라고 제안했다"|I suggested that he take a rest.|I suggested him to take a rest.|I suggested him taking a rest to.|I suggested to him take a rest. >> suggest + that + 주어 + 동사원형.
It's essential that every student ___ the form.|sign|signs|signed|will sign >> 필요를 나타내는 형용사 뒤 that절은 동사원형.
"그들은 계산하겠다고 고집했다"|They insisted on paying.|They insisted to pay.|They insisted paying on.|They insisted that pay. >> insist on -ing.
"그는 매니저를 만나겠다고 요구했다"|He demanded to see the manager.|He demanded seeing the manager.|He demanded me to see the manager.|He demanded the manager to see. >> 자기가 하겠다는 요구는 demand to.
"환자는 아무것도 먹으면 안 된다는 것이 중요하다"(격식)|It's important that the patient not eat anything.|It's important that the patient doesn't eats anything.|It's important that the patient not eats anything.|It's important that the patient don't eat anything. >> 가정법 현재의 부정은 not + 동사원형.` },
]);
