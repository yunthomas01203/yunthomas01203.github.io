/* 영어 707 — 고급(lv5) 문법 재설계 ①: g9(도치·강조·생략)를 도치 ①② · 강조와 생략 세 과로 나눔 */
LL.terms('en', `
도치|주어와 (조)동사의 순서를 바꾸는 것. 의문문 어순과 같다. Never have I seen such a thing.
강조 구문|It is ~ that 사이에 강조할 말을 넣어 '바로 ~가/를'이라고 초점을 주는 문장. It was John that broke the window.
대용|앞에 나온 말을 되풀이하지 않고 so, not, do, to 같은 짧은 말로 대신하는 것. I hope so. / I'd like to.
레지스터|상황·상대·매체에 따라 달라지는 말의 격식 수준과 문체. 격식체, 중립체, 구어체, 속어.
`);

LL.replace('en', [
{ id: 'g9', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 100, title: `도치 ① 부정어가 앞에 올 때: Never have I seen ~`, sub: `never, rarely, little · not only ~ but also · no sooner ~ than · only after, not until`, body: `
## 이 과에서 할 수 있게 되는 말
- **Never have I been so embarrassed.** — 그렇게 창피했던 적은 한 번도 없었다.
- **Not only did he apologize, but he also offered to pay for the damage.** — 그는 사과했을 뿐 아니라 손해를 배상하겠다고도 했다.
- **Little did I know that it would change my life.** — 그것이 내 인생을 바꿀 줄은 꿈에도 몰랐다.

중상급 부사 과에서 only, even은 자리에 따라 초점이 바뀐다고 배웠어요. 초급부터 써 온 질문 어순(Have you …? Does he …?)도 기억하죠. 이번에는 부정이나 제한의 말을 **문장 맨 앞**으로 보내면 뒤의 어순이 질문처럼 바뀌는 **도치**예요.

## 왜 어순이 바뀔까요
영어는 어순이 문법을 정하는 언어예요. 문장 맨 앞은 가장 눈에 띄는 자리라서, 부정어를 거기에 두면 그 부정이 강하게 부각돼요. 그리고 '보통 문장이 아니다'라는 신호로 뒤의 주어와 조동사가 자리를 바꿔요. 한국어는 '결코, 꿈에도' 같은 단어로 강조하고 어순은 그대로 두니까 이 현상이 낯설어요.
- I have never seen → **Never have I** seen (조동사를 주어 앞으로)
- He rarely complains → **Rarely does he** complain (조동사가 없으면 do, does, did를 넣어요)
- I was never so happy → **Never was I** so happy (be동사는 그대로 앞으로)

## 규칙 1: never, rarely, seldom, little, under no circumstances
- **Never have I** been so embarrassed.
- **Rarely does he** complain. 그는 좀처럼 불평하지 않는다.
- **Seldom have I** seen such talent. 그런 재능은 좀처럼 본 적이 없다.
- **Little did I know** that it would change my life.
- **Under no circumstances should you** share your password. 어떤 경우에도 비밀번호를 공유해서는 안 됩니다.

## 규칙 2: 두 일을 잇는 도치 — not only, no sooner, hardly
- **Not only did he** apologize, **but** he **also** offered to pay.
- **No sooner had I** left the house **than** it started to rain. 집을 나서자마자 비가 오기 시작했다.
- **Hardly had I** sat down **when** the phone rang. 앉자마자 전화가 울렸다.
- no sooner는 **than**, hardly·scarcely는 **when**과 짝을 이뤄요. 앞쪽은 대개 과거완료예요.

## 규칙 3: only, not until — "~하고 나서야 비로소"
- **Only after** I lost it **did I** realize how much it meant to me. 잃고 나서야 그게 얼마나 소중했는지 깨달았다.
- **Only then did I** understand what she meant. 그제야 그녀의 말뜻을 이해했다.
- **Not until** yesterday **did I** hear the news. 어제가 되어서야 그 소식을 들었다.
- 도치는 주절에서만 일어나요: Only after I lost it(그대로) / did I realize(도치).

## 비슷한 표현과의 차이: 보통 어순과 도치
| 보통 어순 | 도치 | 느낌 |
| I have never seen such a thing. | Never have I seen such a thing. | 강한 강조, 격식·문어 |
| As soon as I left, it rained. | No sooner had I left than it rained. | 문어, 극적인 연결 |
| I didn't know it would … | Little did I know it would … | 회고, 이야기의 반전 |
| I realized it only later. | Only later did I realize it. | 깨달음의 강조 |

## 문체와 격식
- 도치는 연설, 문학, 격식 있는 글, 공식 경고문에서 써요. Under no circumstances should you …는 안내문의 단골이에요.
- 대화에서는 Little did I know …를 일부러 극적으로 말할 때나, Not only that, … 정도로 써요. 한 글에 너무 자주 쓰면 과장되게 들려요.

## 자주 하는 실수
- ✗ Never I have seen such a thing. → ✓ Never **have I** seen …
- ✗ Rarely he complains. → ✓ Rarely **does he** complain.
- ✗ No sooner had I left when it rained. → ✓ … **than** it rained.

## 확인 문제
?? I have rarely felt so tired.를 도치로? :: Rarely have I felt so tired.
?? He not only sings but also dances.를 Not only로 시작하면? :: Not only does he sing, but he also dances.
?? Not until midnight ___ he come home. 빈칸은? :: did

## 요약
| 앞에 오는 말 | 짝 | 예 |
| never, rarely, seldom | 조동사 + 주어 | Never have I seen … |
| little | did + 주어 | Little did I know … |
| under no circumstances | should + 주어 | Under no circumstances should you … |
| not only | but also | Not only did he …, but he also … |
| no sooner | than | No sooner had I left than … |
| hardly, scarcely | when | Hardly had I sat down when … |
| only after, not until | 주절에서 도치 | Only after … did I realize |`,
items: `Never have I|나는 한 번도 ~한 적이 없다 (강조)|Never have I been so embarrassed.|그렇게 창피했던 적은 없었다.
Rarely does|좀처럼 ~하지 않는다|Rarely does he complain.|그는 좀처럼 불평하지 않는다.
Little did I know|~인 줄은 꿈에도 몰랐다|Little did I know what would happen.|무슨 일이 일어날지 꿈에도 몰랐다.
Not only ~ but also|~뿐 아니라 …도|Not only did he apologize, but he also paid.|그는 사과했을 뿐 아니라 돈도 냈다.
No sooner ~ than|~하자마자 …했다|No sooner had I left than it rained.|나서자마자 비가 왔다.
Hardly ~ when|~하자마자 …했다|Hardly had I sat down when the phone rang.|앉자마자 전화가 울렸다.
Only after|~하고 나서야 비로소|Only after I lost it did I realize.|잃고 나서야 깨달았다.
Not until|~가 되어서야 비로소|Not until yesterday did I hear.|어제가 되어서야 들었다.
under no circumstances|어떤 경우에도 ~않다|Under no circumstances should you share it.|어떤 경우에도 그것을 공유해서는 안 된다.
seldom|좀처럼 ~않다|Seldom have I seen such talent.|그런 재능은 좀처럼 못 봤다.`,
ex: `Never have I been so embarrassed.|그렇게 창피했던 적은 한 번도 없었다.|never + 조동사 + 주어
Rarely does he complain about anything.|그는 무엇에 대해서도 좀처럼 불평하지 않는다.|rarely + does
Seldom have I seen such talent.|그런 재능은 좀처럼 본 적이 없다.|seldom
Little did I know that it would change my life.|그것이 내 인생을 바꿀 줄은 꿈에도 몰랐다.|little + did
Under no circumstances should you share your password.|어떤 경우에도 비밀번호를 공유해서는 안 됩니다.|경고문
Not only did he apologize, but he also offered to pay for the damage.|그는 사과했을 뿐 아니라 손해를 배상하겠다고도 했다.|not only ~ but also
No sooner had I left the house than it started to rain.|집을 나서자마자 비가 오기 시작했다.|no sooner ~ than
Hardly had I sat down when the phone rang.|앉자마자 전화가 울렸다.|hardly ~ when
Only after I lost it did I realize how much it meant to me.|잃고 나서야 그것이 나에게 얼마나 큰 의미였는지 깨달았다.|only after
Only then did I understand what she meant.|그제야 그녀의 말뜻을 이해했다.|only then
Not until yesterday did I hear the news.|어제가 되어서야 그 소식을 들었다.|not until
Never was I so happy as on that day.|그날만큼 행복했던 적은 없었다.|be동사 도치`,
quiz: `Never ___ such a beautiful sunset.|have I seen|I have seen|I saw have|did I have seeing >> 부정어가 문장 앞에 오면 조동사 + 주어.
No sooner had we arrived ___ the show began.|than|when|then|that >> no sooner는 than과 짝.
Rarely ___ late for work.|is she|she is|does she is|she does >> be동사는 그대로 주어 앞으로.
"그걸 잃고 나서야 비로소 깨달았다"|Only after I lost it did I realize.|Only after did I lose it I realized.|Only after I lost it I realized did.|Only after I did lose it, I realized. >> 도치는 주절(did I realize)에서.
Not only ___ the exam, but she also got the top score.|did she pass|she passed|she did pass|passed she >> not only가 앞에 오면 did + 주어 + 동사원형.` },

{ id: 'g9b', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 101, title: `도치 ② if 없는 조건, 장소를 앞에 두는 문장, 형용사를 앞에 두는 문장`, sub: `Had I known · Should you need · Were it not for · Here comes the bus · On the hill stood · Strange as it may seem`, body: `
## 이 과에서 할 수 있게 되는 말
- **Should you need any further information, please contact us.** — 추가 정보가 필요하시면 저희에게 연락 주십시오.
- **On the hill stood an old house.** — 언덕 위에 낡은 집 한 채가 서 있었다.
- **Strange as it may seem, I actually enjoy doing taxes.** — 이상하게 보일지 모르지만 나는 사실 세금 신고를 즐긴다.

앞 과에서 부정어를 앞에 두면 도치가 일어난다고 배웠어요. 중급 가정법 ② 과에서는 Had I known …을 맛보기로 봤고, So do I, Neither can I도 이미 써 왔어요. 이번에는 **조건, 장소, 형용사**를 앞으로 보내는 세 가지 도치를 정리해요.

## 왜 앞으로 보낼까요
- 조건: if를 빼는 대신 조동사를 앞으로 올려 '이건 조건이다'라는 신호를 줘요. 질문 어순이 '혹시 ~라면'이라는 가정의 느낌과 잘 맞아요.
- 장소: '언덕 위에 / 낡은 집 한 채가 서 있었다'처럼 무대를 먼저 보여 주고 새 인물이나 사물을 문장 끝에서 등장시켜요. 한국어는 원래 이 순서로 말하지만, 영어는 주어가 앞에 와야 해서 도치로 이 효과를 내요.
- 형용사: 강조하고 싶은 성질을 맨 앞에 두어 '그 정도로 ~해서', '~하긴 하지만'이라는 뜻을 만들어요.

## 규칙 1: if 없는 조건 — had, should, were
- **Had I known** you were coming, I would have cooked something. (= If I had known)
- **Should you need** any further information, please contact us. (= If you need, 혹시라도)
- **Were I** in your position, I would accept the offer. 내가 당신 입장이라면 그 제안을 받아들이겠어요. (= If I were)
- **Were it not for** your help, we would fail. 당신의 도움이 없다면 우리는 실패할 거예요.
- 부정은 줄이지 않아요: ✗ Hadn't I known → ✓ **Had I not known**

## 규칙 2: 장소·방향 + 동사 + 주어
- **Here comes** the bus. 버스 온다.
- **There goes** my weekend. 내 주말은 날아갔네.
- **On the hill stood** an old house.
- **Into the room walked** a tall man in a black coat. 검은 코트를 입은 키 큰 남자가 방으로 걸어 들어왔다.
- 주어가 대명사면 도치하지 않아요: ✓ Here **it comes**. (✗ Here comes it.) / ✓ Here **she is**.
- 동사는 be, stand, sit, lie, come, go처럼 위치·이동을 나타내는 자동사예요.

## 규칙 3: 형용사를 앞으로 — so ~ that, 형용사 + as
- **So great was** the damage **that** the bridge had to be rebuilt. 피해가 너무 커서 다리를 다시 지어야 했다.
- **Such was** the demand **that** tickets sold out in minutes. 수요가 그 정도여서 표가 몇 분 만에 매진됐다.
- **Strange as it may seem**, I actually enjoy doing taxes. (= Although it may seem strange)
- **Tired as he was**, he kept working. 피곤했지만 그는 계속 일했다.
- **Hard as she tried**, she couldn't open the jar. 아무리 애써도 그녀는 병을 열 수 없었다.

## 비슷한 표현과의 차이
| if 문장 | 도치 | 느낌 |
| If I had known, … | Had I known, … | 격식, 글 |
| If you need any help, … | Should you need any help, … | 공손한 업무 문체 |
| If it were not for … | Were it not for … | 문어 |
| Although he was tired, … | Tired as he was, … | 문어, 양보를 강조 |

## 문체와 격식
- Should you have any questions, please do not hesitate to contact us.는 업무 이메일 끝인사의 정형구예요.
- Here comes, There goes는 대화체예요. 반면 On the hill stood …는 소설·묘사문에서 장면을 여는 문체예요.
- So great was …, Tired as he was …는 글에서 쓰는 격식 문체예요. 대화라면 It was so bad that …, Even though he was tired …로 말해요.

## 자주 하는 실수
- ✗ Here comes it. → ✓ Here it comes.
- ✗ Hadn't I known, … → ✓ Had I not known, …
- ✗ Tired as was he, … → ✓ Tired as **he was**, … (as 뒤는 보통 어순)

## 확인 문제
?? If you have any questions, …를 should로 시작하면? :: Should you have any questions, …
?? '버스 온다'를 here로? :: Here comes the bus.
?? Although it may seem strange, …를 as로 바꾸면? :: Strange as it may seem, …

## 요약
| 앞에 오는 말 | 형태 | 예 |
| had (= if had) | Had + 주어 + 과거분사 | Had I known, … |
| should (혹시) | Should + 주어 + 동사원형 | Should you need help, … |
| were | Were + 주어 / Were it not for | Were I you, … |
| 장소·방향 | 동사 + 주어 (명사) | On the hill stood a house. |
| 대명사 주어 | 도치 안 함 | Here it comes. |
| so + 형용사 | be + 주어 + that | So great was the damage that … |
| 형용사 + as | 주어 + 동사 | Tired as he was, … |`,
items: `Had I known|내가 알았더라면|Had I known, I would have called.|알았더라면 전화했을 거예요.
Should you need|혹시 ~이 필요하시면|Should you need help, please call us.|도움이 필요하시면 전화 주세요.
Were I in your position|내가 당신 입장이라면|Were I in your position, I'd accept.|내가 당신 입장이라면 받아들이겠어요.
Were it not for|~이 없다면|Were it not for your help, we would fail.|당신의 도움이 없다면 우리는 실패할 거예요.
Here comes|~이 온다|Here comes the bus.|버스 온다.
There goes|~은 날아갔네|There goes my weekend.|내 주말은 날아갔네.
So great was|너무 커서|So great was the damage that it closed.|피해가 너무 커서 문을 닫았다.
Strange as it may seem|이상하게 보일지 모르지만|Strange as it may seem, I like it.|이상하게 보일지 모르지만 난 그게 좋아.
Tired as he was|피곤했지만|Tired as he was, he kept working.|피곤했지만 그는 계속 일했다.
do not hesitate to|주저하지 말고 ~하세요|Please do not hesitate to contact us.|언제든 편하게 연락 주십시오.`,
ex: `Should you need any further information, please contact us.|추가 정보가 필요하시면 저희에게 연락 주십시오.|should 도치 = if
Had I known you were coming, I would have cooked something.|네가 오는 줄 알았더라면 뭐라도 요리했을 텐데.|had 도치
Were I in your position, I would accept the offer.|내가 당신 입장이라면 그 제안을 받아들이겠어요.|were 도치
Were it not for your help, we would fail.|당신의 도움이 없다면 우리는 실패할 거예요.|were it not for
Had I not missed the train, I would have been on time.|기차를 놓치지 않았더라면 제시간에 왔을 거예요.|부정은 Had I not
Here comes the bus.|버스 온다.|장소 부사 + 동사 + 주어
Here it comes.|여기 온다.|대명사 주어는 도치 안 함
On the hill stood an old house.|언덕 위에 낡은 집 한 채가 서 있었다.|묘사문
Into the room walked a tall man in a black coat.|검은 코트를 입은 키 큰 남자가 방으로 걸어 들어왔다.|등장 장면
So great was the damage that the bridge had to be rebuilt.|피해가 너무 커서 다리를 다시 지어야 했다.|so + 형용사 도치
Strange as it may seem, I actually enjoy doing taxes.|이상하게 보일지 모르지만 나는 사실 세금 신고하는 걸 즐긴다.|형용사 + as
Tired as he was, he kept working.|피곤했지만 그는 계속 일했다.|양보의 as
Hard as she tried, she couldn't open the jar.|아무리 애써도 그녀는 병을 열 수 없었다.|부사 + as`,
quiz: `"혹시 질문이 있으시면"(격식)|Should you have any questions|Should you having any questions|If should you have any questions|You should have any questions >> if 대신 should를 주어 앞에.
"버스 온다"|Here comes the bus.|Here the bus comes it.|Here does the bus come.|Comes here the bus. >> 장소 부사 + 동사 + 명사 주어.
"여기 온다"(주어가 it)|Here it comes.|Here comes it.|Here does it come.|It here comes. >> 대명사 주어는 도치하지 않아요.
Hard ___ he tried, he couldn't solve it.|as|so|if|even >> 형용사·부사 + as + 주어 + 동사: 양보.
"그 사실을 몰랐더라면"(도치)|Had I not known|Hadn't I known|Had not I known|Did I not know >> 도치에서 부정은 줄이지 않고 Had I not.` },

{ id: 'g9c', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 102, title: `강조 구문과 생략: It was John who ~, What I need is ~, I hope so`, sub: `It is ~ that · What ~ is, All ~ is · 동사를 강조하는 do · so, not, to, do로 반복 피하기`, body: `
## 이 과에서 할 수 있게 되는 말
- **It was not until I became a parent that I understood my mother.** — 부모가 되고 나서야 비로소 어머니를 이해했다.
- **What surprised me most was his calmness.** — 나를 가장 놀라게 한 것은 그의 침착함이었다.
- **"Will it rain tomorrow?" "I hope not."** — "내일 비 올까?" "안 왔으면 좋겠다."

앞의 두 과에서 어순을 바꿔 강조하는 도치를 배웠어요. 중급 명사절 과에서는 What I need is time.을 배웠죠. 이번에는 강조의 다른 두 방법인 **강조 구문**과 do, 그리고 같은 말을 되풀이하지 않는 **생략과 대용**이에요. 글의 리듬은 무엇을 강조하고 무엇을 빼느냐에서 나와요.

## 왜 틀을 써서 강조할까요
한국어는 '창문을 깬 건 **바로** 존이야'처럼 '바로, -은 건'으로 초점을 주고, 어순도 비교적 자유로워요. 영어는 어순이 고정돼 있어서 강조할 말을 **It was ~ that**이나 **What ~ is** 같은 틀에 넣어 따로 떼어 내요. 또 한국어는 '응, 그랬으면 좋겠어'처럼 목적어를 쉽게 빼지만, 영어는 문법 자리를 비워 둘 수 없어서 so, not 같은 짧은 말로 그 자리를 채워요. 이것을 **대용**이라고 해요.

## 규칙 1: It is ~ that 강조 구문
- **It was** John **who** broke the window. (Tom이 아니라) 창문을 깬 건 바로 존이었다. (사람이면 who도 써요)
- **It was** yesterday **that** I met her. 내가 그녀를 만난 건 바로 어제였다.
- **It was** in Paris **that** they first met. 그들이 처음 만난 곳은 바로 파리였다.
- **It was not until** I became a parent **that** I understood my mother.
- 확인법: It was와 that을 지우면 완전한 문장이 남아요(They first met in Paris).

## 규칙 2: What ~ is, All ~ is, 그리고 do
- **What** surprised me most **was** his calmness.
- **All** I want **is** a quiet evening at home. 내가 원하는 건 그저 집에서 보내는 조용한 저녁뿐이야.
- I **do** appreciate everything you've done. 당신이 해 준 모든 것에 정말로 감사합니다.
- He **did** call you. You just didn't answer. 그는 분명히 전화했어. 네가 안 받았을 뿐이야.
- 부정의 강조: I'm not tired **at all**. / There is no doubt **whatsoever**. 의심의 여지가 전혀 없다.

## 규칙 3: 생략과 대용 — so, not, to, do
- "Will it rain?" "I hope **so**." / "I hope **not**." / "I'm afraid **not**." 유감이지만 아니에요.
- "Are you coming?" "I'd like **to**, but I can't." (to 뒤의 coming을 생략)
- He works harder than I **do**. 그는 나보다 더 열심히 일한다.
- **If so**, let me know. 그렇다면 알려 줘. / **If not**, we'll start without him. / **if necessary** 필요하면
- There are few, **if any**, mistakes. 실수가 있다 해도 거의 없다.

## 비슷한 표현과의 차이: 무엇을 강조하나
| 틀 | 강조하는 것 | 예 |
| It was ~ that | 하나의 요소를 다른 것과 대비 | It was John who broke it. |
| What ~ is | 뒤에 올 내용에 기대감 | What I need is sleep. |
| All ~ is | '그것뿐'이라는 소박함 | All I want is rest. |
| do, does, did | 동사가 사실임 (반박·확인) | I did call you. |

| 동사 | 긍정 대답 | 부정 대답 |
| think | I think so. | I don't think so. |
| hope | I hope so. | I hope not. (✗ I don't hope so.) |
| be afraid | I'm afraid so. | I'm afraid not. |

## 문체와 격식
- What we found was surprising. 같은 What 구문은 발표에서 청중의 주의를 끌 때 효과적이에요.
- do 강조는 대화에서 반박할 때 흔하고, 글에서는 I do appreciate처럼 진심을 담는 정중한 표현이 돼요.
- I'd like to.처럼 to로 끝내는 생략은 대화에서 아주 자연스러워요. to까지 빼면(I'd like.) 틀려요.

## 자주 하는 실수
- ✗ I don't hope so. → ✓ I hope **not**.
- ✗ It was not until midnight when he came back. → ✓ … **that** he came back.
- ✗ "Do you want to come?" "Yes, I'd like." → ✓ Yes, I'd like **to**.

## 확인 문제
?? I met her in Seoul.에서 in Seoul을 강조하면? :: It was in Seoul that I met her.
?? "Is it going to snow?" '안 왔으면 좋겠어'를 영어로? :: I hope not.
?? '전화했다니까!'를 do로 강조하면? :: I did call you!

## 요약
| 무엇 | 형태 | 예 |
| 강조 구문 | It is ~ that (사람은 who도) | It was John who broke it. |
| ~하고 나서야 | It was not until ~ that | It was not until 2020 that … |
| What 구문 | What ~ is | What I need is a break. |
| 동사 강조 | do, does, did + 동사원형 | I do appreciate it. |
| 대용 | so / not | I hope so. / I hope not. |
| 동사 생략 | to, do | I'd like to. / than I do |
| 짧은 조건 | if so, if not, if any | If so, let me know. |`,
items: `It was ~ that|바로 ~였다 (강조)|It was in Paris that they first met.|그들이 처음 만난 곳은 바로 파리였다.
It was not until ~ that|~하고 나서야 비로소|It was not until midnight that he came back.|자정이 되어서야 그가 돌아왔다.
What ~ was|~한 것은 …였다|What surprised me was his calmness.|나를 놀라게 한 건 그의 침착함이었다.
All I want is|내가 원하는 건 ~뿐이다|All I want is some peace and quiet.|내가 원하는 건 평온함뿐이야.
I do appreciate|정말로 감사하다|I do appreciate your help.|도와주셔서 정말 감사합니다.
I hope not|안 그랬으면 좋겠다|"Will it rain?" "I hope not."|"비 올까?" "안 왔으면 좋겠어."
I'm afraid not|유감이지만 아니다|"Is there any left?" "I'm afraid not."|"남은 거 있어요?" "죄송하지만 없어요."
if so|그렇다면|If so, let me know.|그렇다면 알려 줘.
if any|있다 해도|There are few, if any, errors.|오류가 있다 해도 거의 없다.
whatsoever|(부정 강조) 전혀|I have no idea whatsoever.|전혀 모르겠어요.`,
ex: `It was not until I became a parent that I understood my mother.|부모가 되고 나서야 비로소 어머니를 이해했다.|It was not until ~ that
It was John who broke the window, not Tom.|창문을 깬 건 톰이 아니라 바로 존이었다.|사람 강조 who
It was in Paris that they first met.|그들이 처음 만난 곳은 바로 파리였다.|장소 강조
What surprised me most was his calmness.|나를 가장 놀라게 한 것은 그의 침착함이었다.|What 구문
All I want is a quiet evening at home.|내가 원하는 건 그저 집에서 보내는 조용한 저녁뿐이야.|All 구문
I do appreciate everything you've done.|당신이 해 준 모든 것에 정말로 감사합니다.|do 강조
He did call you. You just didn't answer.|그는 분명히 전화했어. 네가 안 받았을 뿐이야.|did 강조 = 반박
There is no doubt whatsoever.|의심의 여지가 전혀 없다.|부정 강조
"Will it rain tomorrow?" "I hope not."|"내일 비 올까?" "안 왔으면 좋겠다."|대용 not
"Are you coming to the party?" "I'd like to, but I can't."|"파티에 와?" "가고 싶은데 못 가."|to 뒤 생략
He works harder than I do.|그는 나보다 더 열심히 일한다.|do 대용
Is the store still open? If so, I'll go now.|가게 아직 열었어? 그렇다면 지금 갈게.|if so
There are few, if any, mistakes in the report.|그 보고서에는 실수가 있다 해도 거의 없다.|if any`,
quiz: `It was in Paris ___ they first met.|that|what|where it|which was >> It is ~ that 강조 구문.
___ I want is a quiet evening at home.|All|That|Which|It >> All (that) I want is ~.
"I don't eat meat." 에 동의하는 대답은?|Neither do I.|So do I.|Neither I do.|I don't too. >> 부정문에 대한 동의는 Neither + 조동사 + 주어.
"Will it snow?" '안 왔으면 좋겠어'|I hope not.|I don't hope so.|I hope no.|I not hope. >> hope의 부정 대용은 I hope not.
"Do you want to join us?" '그러고 싶어요'|I'd love to.|I'd love.|I'd love it to.|I'd love so. >> to부정사의 동사는 생략해도 to는 남겨요.
"나는 정말로 그 선물이 마음에 든다"(do 강조)|I do like the gift.|I do liked the gift.|I does like the gift.|I like do the gift. >> do + 동사원형.` },
]);
