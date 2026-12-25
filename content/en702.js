/* 영어 702 — 중상급(lv4) 문법 재설계 ②: g41(관계사 심화)의 -ever·관계절 축약 + g40(분사구문 심화)를 나눔 — 관계사 ⑤ · 분사로 꾸미기 · 분사구문 ①② */
LL.replace('en', [
{ id: 'g41b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 104, title: `관계사 ⑤ whoever·whatever: "누구든, 무엇이든, 무슨 일이 있어도"`, sub: `복합 관계사의 두 쓰임 · 명사 자리와 양보 · no matter wh- · however + 형용사`, body: `
## 이 과에서 할 수 있게 되는 말
- **Whoever finishes first will win a prize.** — 가장 먼저 끝내는 사람이 누구든 상을 받는다.
- **Take whatever you want.** — 원하는 건 뭐든 가져가.
- **Whatever happens, don't panic.** — 무슨 일이 일어나도 당황하지 마.

관계사 ①~④에서 who, which, what 같은 말로 관계절을 만들었어요. 여기에 **-ever**를 붙이면 '누구든, 무엇이든, 어디든'이라는 뜻이 더해져요. 이런 말을 **복합 관계사**라고 해요. 중급의 Call me whenever you need help.에서 whenever를 이미 만났어요.

## 왜 -ever 하나로 두 가지 뜻이 날까요
한국어는 '-든(지)'와 '-더라도'로 두 뜻을 나눠요. '원하는 것은 뭐든(지)'은 명사처럼 목적어가 되고, '무슨 일이 일어나더라도'는 문장 앞에 붙는 조건이에요. 영어는 같은 whatever가 두 자리에 다 들어가요. 그래서 **문장에서 어느 자리에 있는지**를 보고 뜻을 정해요.
- Take **whatever you want**. → 목적어 자리 = 원하는 것은 무엇이든
- **Whatever happens**, don't panic. → 쉼표 앞의 부사절 = 무슨 일이 일어나더라도

## 규칙 1: 명사 자리 — "~하는 사람은 누구든, ~하는 것은 무엇이든"
- **Whoever** finishes first will win a prize. (= Anyone who finishes first)
- Take **whatever** you want. (= anything that you want)
- Feel free to take **whichever** one you like. 마음에 드는 건 어느 것이든 가져가.
- I'll invite **whoever** you want. 네가 원하는 사람은 누구든 초대할게.
- whichever는 '정해진 몇 개 가운데 어느 것이든', whatever는 범위를 정하지 않은 '무엇이든'이에요.

## 규칙 2: 양보 — "누가·무엇이·어디서 ~하더라도"
- **Whatever** happens, don't panic.
- **Whoever** calls, tell them I'm out. 누가 전화하든 나 없다고 해.
- **Wherever** you go, I'll follow you. 네가 어디를 가든 따라갈게.
- **However** hard I try, I can't remember his name. 아무리 애써도 그의 이름이 생각나지 않아.
- 같은 뜻을 **no matter** + wh-로도 말해요: **No matter what** happens = Whatever happens.

## 규칙 3: however는 바로 뒤에 형용사·부사
'아무리 ~해도'의 however는 형용사나 부사를 바로 뒤에 붙여요.
- **However hard** I try … (✗ However I try hard)
- **However tired** you are, brush your teeth. 아무리 피곤해도 이는 닦아.
- 이 부사절도 미래의 일을 현재형으로 말해요: Whatever **happens** (✗ will happen)

## 비슷한 표현과의 차이
| 표현 | 쓰임 | 예 |
| whoever (명사) | ~하는 사람은 누구든 | Whoever wins gets a prize. |
| anyone who | 같은 뜻, 더 평이 | Anyone who wins gets a prize. |
| whoever (양보) | 누가 ~하든 | Whoever calls, I'm out. |
| no matter who | 양보, 대화에서 흔함 | No matter who calls, I'm out. |
| however + 형용사 | 아무리 ~해도 | However hard I try, … |
| however, (쉼표) | 그러나 | However, it was too late. |

## 문체와 격식
- 대화에서는 no matter what, no matter how가 특히 자주 쓰여요.
- 한 단어 대답 **Whatever.**는 '뭐 어쨌든, 됐어'라는 무관심이나 짜증으로 들려서 윗사람에게 쓰면 무례해요.

## 자주 하는 실수
- ✗ Who finishes first will win. → ✓ **Whoever** finishes first will win.
- ✗ However I try hard, I can't do it. → ✓ **However hard I try**, I can't do it.

## 확인 문제
?? Whatever happens를 no matter로 바꾸면? :: No matter what happens
?? '아무리 바빠도 전화해'를 영어로? :: However busy you are, call me.
?? Take whatever you want.의 whatever는 명사 자리인가요, 양보인가요? :: 명사 자리 (take의 목적어)

## 요약
| 말 | 명사 자리 | 양보 |
| whoever | ~하는 사람은 누구든 | 누가 ~하든 |
| whatever | ~하는 것은 무엇이든 | 무엇이 ~하든 |
| whichever | (정해진 것 중) 어느 것이든 | 어느 쪽을 ~하든 |
| wherever / whenever | | 어디서 / 언제 ~하든 |
| however + 형용사 | | 아무리 ~해도 |
| no matter wh- | | 양보, 구어에서 흔함 |`,
items: `whoever|~하는 사람은 누구든 / 누가 ~하든|Whoever finishes first will win a prize.|가장 먼저 끝내는 사람이 상을 받는다.
whatever|~하는 것은 무엇이든 / 무엇이 ~하든|Take whatever you want.|원하는 건 뭐든 가져가.
whichever|(정해진 것 중) 어느 것이든|Take whichever one you like.|마음에 드는 건 어느 것이든 가져가.
wherever|어디로 ~하든|Wherever you go, I'll follow you.|네가 어디를 가든 따라갈게.
however hard|아무리 열심히 ~해도|However hard I try, I can't remember.|아무리 애써도 기억이 안 나.
no matter what|무슨 일이 있어도|No matter what happens, stay calm.|무슨 일이 있어도 침착해.
feel free to|마음껏 ~하세요|Feel free to ask questions.|편하게 질문하세요.
panic|당황하다, 겁에 질리다|Don't panic.|당황하지 마.`,
ex: `Whoever finishes first will win a prize.|가장 먼저 끝내는 사람이 상을 받는다.|명사 자리 (주어)
Whatever happens, don't panic.|무슨 일이 일어나도 당황하지 마.|양보
Feel free to take whichever one you like.|마음에 드는 건 어느 것이든 가져가.|whichever
Take whatever you want.|원하는 건 뭐든 가져가.|명사 자리 (목적어)
I'll invite whoever you want.|네가 원하는 사람은 누구든 초대할게.|명사 자리
Whoever calls, tell them I'm out.|누가 전화하든 나 없다고 해.|양보
Wherever you go, I'll follow you.|네가 어디를 가든 따라갈게.|wherever
However hard I try, I can't remember his name.|아무리 애써도 그의 이름이 생각나지 않아.|however + 부사
However tired you are, brush your teeth.|아무리 피곤해도 이는 닦아.|however + 형용사
No matter what people say, I believe in you.|사람들이 뭐라고 하든 나는 너를 믿어.|no matter what
No matter how busy you are, call your parents.|아무리 바빠도 부모님께 전화드려.|no matter how`,
quiz: `"무슨 일이 있어도"|Whatever happens|Whichever happens|However happens|Whatever will happen >> 양보의 whatever, 미래라도 현재형 happens.
___ wins the game will get a prize.|Whoever|Who|Whatever|Anyone >> 주어 자리의 '이기는 사람은 누구든' = whoever (anyone은 who가 있어야 해요).
"아무리 열심히 해도"|However hard I try|However I try hard|Whatever hard I try|No matter I try hard >> however 바로 뒤에 부사 hard.
"사람들이 뭐라고 하든"|No matter what people say|No matter people say|No matter how people say|Whatever people says >> no matter what = whatever.
두 개 중 하나를 고르라고 할 때 "마음에 드는 걸 아무거나 가져"|Take whichever you like.|Take whoever you like.|Take however you like.|Take wherever you like. >> 정해진 것 중 어느 것이든 = whichever.` },

{ id: 'g41c', lv: 4, t: 'grammar', u: '① 고급 문법', o: 105, title: `관계절 줄이기: 분사로 명사 꾸미기 — the man standing there, a letter written in 1900`, sub: `관계사 + be를 빼면 남는 것 · -ing는 하는 쪽, 과거분사는 당하는 쪽 · 형용사·전치사구`, body: `
## 이 과에서 할 수 있게 되는 말
- **The woman standing by the door is my boss.** — 문 옆에 서 있는 여자가 내 상사예요.
- **Most of the cars made in this factory are exported.** — 이 공장에서 만든 차는 대부분 수출돼요.
- **Anyone interested in joining should contact me.** — 참여에 관심 있는 분은 누구든 저에게 연락 주세요.

관계사 과에서 the woman who is standing by the door처럼 관계절로 명사를 꾸몄어요. 중급 수동태 ③ 과에서는 boring과 bored처럼 분사가 형용사로 쓰이는 것을 배웠어요. 이 둘을 합친 것이 이번 과예요. **관계사 + be동사**를 빼면 분사만 남아 명사를 꾸며요. 이것을 **관계절 축약**이라고 해요.

## 왜 줄여 쓸까요
한국어는 '서 있는 여자', '만든 차'처럼 어미 '-는, -ㄴ' 하나로 꾸며요. 영어 관계절은 who is, which were 같은 말이 붙어 길어져요. 그래서 영어 글에서는 뜻을 잃지 않는 범위에서 이 부분을 빼고 분사만 남기는 일이 아주 많아요.
- the woman **who is standing** by the door → the woman **standing** by the door
- the cars **which are made** in this factory → the cars **made** in this factory

## 규칙 1: -ing — "~하는, ~하고 있는" (명사가 하는 쪽)
- Who's the man **talking** to Jenny? 제니와 얘기하고 있는 남자는 누구야?
- There's a bus **leaving** in five minutes. 5분 뒤에 출발하는 버스가 있어요.
- I found a box **containing** old letters. 옛 편지가 든 상자를 발견했어요.
- Anyone **wanting** to join should sign up today. 함께하고 싶은 사람은 오늘 신청하세요.
- want, contain처럼 진행형으로 잘 안 쓰는 동사도 이 자리에서는 -ing가 돼요.

## 규칙 2: 과거분사 — "~된, ~한" (명사가 당하는 쪽)
- a letter **written** in 1900 1900년에 쓰인 편지
- Most of the cars **made** in this factory are exported.
- We found a wallet **left** on the bench. 벤치에 놓고 간 지갑을 발견했어요.
- The suspect **arrested** yesterday was released this morning. 어제 체포된 용의자가 오늘 아침 풀려났다.

## 규칙 3: 형용사·전치사구도 남아요, 그리고 위치
- people **interested** in art 미술에 관심 있는 사람들 / Anyone **interested** in joining
- the book **on** the table 탁자 위의 책 / a room **full of** people 사람들로 가득한 방
- 분사 한 단어는 명사 앞: a **broken** window, a **sleeping** baby
- 뒤에 말이 붙으면 명사 뒤: a window **broken** by the storm, a baby **sleeping** in the car

## 비슷한 표현과의 차이: 줄일 수 있을 때와 없을 때
| 관계절 | 줄인 꼴 | 가능? |
| the man who is standing there | the man standing there | 가능 |
| a letter which was written in 1900 | a letter written in 1900 | 가능 |
| people who are interested in art | people interested in art | 가능 |
| the man who stole my bike yesterday | ✗ the man stealing my bike yesterday | 불가 |
-ing로 줄이면 '그때 하고 있던, 늘 하는' 느낌이 돼요. 과거에 한 번 끝난 행동은 관계절을 그대로 둬요.

## 문체와 격식
줄인 꼴은 신문·설명서·공지에서 특히 흔해요(Passengers traveling to Busan …, Items left on the train …). 대화에서도 the guy sitting next to me처럼 자연스럽게 써요.

## 자주 하는 실수
- ✗ The man stood by the door is my boss. → ✓ The man **standing** by the door … (stood는 문장의 동사가 돼 버려요)
- ✗ people who interested in art → ✓ people **interested** in art / people **who are** interested in art

## 확인 문제
?? the girl who is singing on the stage를 줄이면? :: the girl singing on the stage
?? '중국에서 만든 장난감'을 영어로? :: toys made in China
?? the woman who called me yesterday를 the woman calling me yesterday로 줄일 수 있나요? :: 아니요. 어제 한 번 끝난 일이라 관계절을 그대로 써요.

## 요약
| 남는 것 | 뜻 | 예 |
| -ing | 하는 쪽, 진행 | the man standing there |
| 과거분사 | 당하는 쪽, 완료 | a letter written in 1900 |
| 형용사 | 상태 | people interested in art |
| 전치사구 | 위치·소속 | the book on the table |
| 한 단어 | 명사 앞 | a broken window |
| 여러 단어 | 명사 뒤 | a window broken by the storm |`,
items: `standing|서 있는|The woman standing by the door is my boss.|문 옆에 서 있는 여자가 내 상사예요.
containing|~이 들어 있는|I found a box containing old letters.|옛 편지가 든 상자를 발견했어요.
made in|~에서 만든|These toys were made in China.|이 장난감들은 중국에서 만들어졌어요.
left|두고 간, 남겨진|Items left on the train are kept for a week.|열차에 두고 간 물건은 일주일간 보관됩니다.
interested in|~에 관심 있는|Anyone interested in joining should contact me.|참여에 관심 있는 분은 저에게 연락 주세요.
full of|~으로 가득한|The room was full of people.|방은 사람들로 가득했어요.
suspect|용의자|The suspect was arrested yesterday.|용의자는 어제 체포됐어요.
export|수출하다|Most of the cars are exported.|차는 대부분 수출돼요.
sign up|신청하다, 등록하다|Sign up today.|오늘 신청하세요.`,
ex: `The woman standing by the door is my boss.|문 옆에 서 있는 여자가 내 상사다.|축약: who is standing
Anyone interested in joining should contact me.|참여에 관심 있는 사람은 누구든 나에게 연락하세요.|축약: who is interested
Who's the man talking to Jenny?|제니와 얘기하고 있는 남자는 누구야?|-ing = 하는 쪽
There's a bus leaving in five minutes.|5분 뒤에 출발하는 버스가 있어요.|-ing
I found a box containing old letters.|옛 편지가 든 상자를 발견했어요.|상태 동사도 -ing
Most of the cars made in this factory are exported.|이 공장에서 만든 차는 대부분 수출돼요.|과거분사 = 당하는 쪽
We found a wallet left on the bench.|벤치에 놓고 간 지갑을 발견했어요.|과거분사
The suspect arrested yesterday was released this morning.|어제 체포된 용의자가 오늘 아침 풀려났다.|뉴스 문체
I'm reading a letter written in 1900.|1900년에 쓰인 편지를 읽고 있어요.|과거분사 + 때
The book on the table is mine.|탁자 위의 책은 내 거예요.|전치사구
Don't wake the sleeping baby.|자는 아기 깨우지 마.|한 단어는 명사 앞
The window broken by the storm hasn't been fixed yet.|폭풍에 깨진 창문은 아직 수리되지 않았다.|여러 단어는 명사 뒤`,
quiz: `"문 옆에 서 있는 남자"(줄인 꼴)|the man standing by the door|the man stood by the door|the man is standing by the door|the man who standing by the door >> 관계사 + be를 빼고 -ing만 남겨요.
"중국에서 만든 장난감"|toys made in China|toys making in China|toys were made in China|toys make in China >> 장난감은 만들어지는 쪽이라 과거분사.
"미술에 관심 있는 사람들"|people interested in art|people interesting in art|people who interested in art|people are interested in art >> 관계사를 쓰려면 who are까지, 줄이면 interested만.
줄여 쓸 수 없는 것은?|the man who stole my bike yesterday|the girl who is singing on the stage|a house which was built in 1950|the book which is on the table >> 과거에 한 번 끝난 행동은 -ing로 줄이지 않아요.
"자는 아기"|a sleeping baby|a baby sleeping|a slept baby|a sleep baby >> 분사 한 단어는 명사 앞에 둬요.` },

{ id: 'g40', lv: 4, t: 'grammar', u: '① 고급 문법', o: 106, title: `분사구문 ①: Walking down the street, I ran into an old friend.`, sub: `부사절을 분사로 줄이기 · 때·이유·동시 동작 · 결과의 ", -ing" · not의 위치 · 현수 분사`, body: `
## 이 과에서 할 수 있게 되는 말
- **Walking down the street, I ran into an old friend.** — 길을 걷다가 옛 친구를 우연히 만났다.
- **Not knowing what to say, I just smiled.** — 무슨 말을 해야 할지 몰라서 그냥 웃었다.
- **Prices rose sharply, causing widespread anger.** — 물가가 급등해 광범위한 분노를 낳았다.

앞 과에서는 분사가 명사를 꾸몄어요. 이번에는 분사가 **문장 전체**에 때·이유·동시 동작 같은 정보를 더해요. 이것을 **분사구문**이라고 해요. 중급의 부사절(when, while, because)을 줄인 모양이라고 생각하면 쉬워요.

## 왜 분사구문을 쓸까요
한국어는 '-다가, -어서, -면서' 같은 어미 하나로 두 문장을 이어요. 영어에서 이것과 가장 닮은 것이 분사구문이에요. 만드는 순서는 이래요.
- While I was walking down the street, I ran into an old friend.
- 접속사를 빼요 → 주절과 같은 주어를 빼요 → 동사를 -ing로 바꿔요
- → **Walking** down the street, I ran into an old friend.
접속사가 사라지므로 '때'인지 '이유'인지는 문맥으로 읽어요. 그래서 짧지만 뜻이 조금 덜 분명해요.

## 규칙 1: 때·이유·동시 동작
- **Walking** down the street, I ran into an old friend. (= While I was walking)
- **Feeling** tired, I went to bed early. 피곤해서 일찍 잤다. (= Because I felt tired)
- **Hearing** the news, she burst into tears. 소식을 듣자 그녀는 울음을 터뜨렸다. (= When she heard)
- She sat by the window, **reading** a book. 그녀는 창가에 앉아 책을 읽고 있었다. (동시)
- "Just follow the recipe," my mother said, **handing** me a card. 엄마가 카드를 건네며 말했다. (동시)

## 규칙 2: 결과의 ", -ing" — "그래서 ~하게 되었다"
주절 뒤에 쉼표와 -ing를 붙이면 앞 일의 결과를 말해요. 신문 기사에서 아주 흔해요.
- Prices rose sharply, **causing** widespread anger.
- The storm knocked down trees, **leaving** thousands without power. 폭풍이 나무를 쓰러뜨려 수천 가구가 정전되었다.
- The train left at 6, **arriving** in Busan at 9. 기차는 6시에 출발해 9시에 부산에 도착했다.
- The company cut prices, **making** its products more popular. 회사가 가격을 내려 제품이 더 잘 팔리게 됐다.

## 규칙 3: 부정은 분사 앞에 not
- **Not knowing** what to say, I just smiled.
- **Not wanting** to wake the baby, he whispered. 아기를 깨우고 싶지 않아서 그는 속삭였다.
- ✗ Knowing not, ✗ Don't knowing

## 비슷한 표현과의 차이: 분사구문과 부사절
| 부사절 | 분사구문 | 차이 |
| While I was walking home, I saw a fox. | Walking home, I saw a fox. | 뜻은 같고 분사구문이 더 글다움 |
| Because I felt tired, I went to bed. | Feeling tired, I went to bed. | 이유가 덜 분명함 |
| Prices rose, and this caused anger. | Prices rose, causing anger. | 결과를 한 문장에 |

## 문체와 격식
분사구문은 소설·신문·보고서에서 흔하고, 대화에서는 because, when 같은 부사절이 더 자연스러워요. 다만 동시 동작(He came in, carrying a box.)은 대화에서도 꽤 써요.

## 자주 하는 실수
가장 흔한 실수는 **현수 분사**예요. 분사구문의 숨은 주어는 **주절의 주어**와 같아야 해요. 다르면 이상한 뜻이 돼요.
- ✗ Walking into the room, **the lights** went out. → 불이 방으로 걸어 들어간 셈이에요.
- ✓ Walking into the room, **I** noticed the lights go out. / ✓ **As I walked** into the room, the lights went out.

## 확인 문제
?? Because I didn't know the answer, I stayed silent.을 분사구문으로? :: Not knowing the answer, I stayed silent.
?? Prices rose sharply, causing anger.에서 causing이 나타내는 것은? :: 결과 (그래서 분노를 낳았다)
?? Driving to work, a deer jumped in front of my car.가 어색한 이유는? :: 운전한 것은 나인데 주절의 주어가 a deer라서요. While I was driving to work, a deer …로 고쳐요.

## 요약
| 무엇 | 형태 | 예 |
| 만드는 법 | 접속사·같은 주어를 빼고 -ing | Walking home, I … |
| 때·이유 | 문맥으로 판단 | Feeling tired, I went to bed. |
| 동시 동작 | 주절 뒤 , -ing | She sat there, reading. |
| 결과 | 주절 뒤 , -ing | …, causing anger. |
| 부정 | not + -ing | Not knowing what to say, … |
| 현수 분사 | 숨은 주어 = 주절의 주어 | ✗ Walking in, the lights … |`,
items: `run into|우연히 만나다|I ran into an old friend.|옛 친구를 우연히 만났다.
burst into tears|울음을 터뜨리다|She burst into tears.|그녀는 울음을 터뜨렸다.
hand|건네다|She handed me a card.|그녀가 나에게 카드를 건넸다.
widespread|널리 퍼진|There was widespread anger.|분노가 널리 퍼졌다.
knock down|쓰러뜨리다|The storm knocked down trees.|폭풍이 나무를 쓰러뜨렸다.
without power|전기가 끊긴|Thousands were left without power.|수천 가구가 정전되었다.
whisper|속삭이다|He whispered so as not to wake her.|그는 그녀를 깨우지 않으려고 속삭였다.
not knowing|~을 몰라서|Not knowing what to say, I smiled.|무슨 말을 할지 몰라 웃었다.`,
ex: `Walking down the street, I ran into an old friend.|길을 걷다가 옛 친구를 우연히 만났다.|때 (= While I was walking)
Feeling tired, I went to bed early.|피곤해서 일찍 잤다.|이유
Hearing the news, she burst into tears.|소식을 듣자 그녀는 울음을 터뜨렸다.|때
She sat by the window, reading a book.|그녀는 창가에 앉아 책을 읽고 있었다.|동시 동작
"Just follow the recipe," my mother said, handing me a card.|"레시피대로만 해." 엄마가 카드를 건네며 말했다.|동시 동작
Prices rose sharply, causing widespread anger.|물가가 급등해 광범위한 분노를 낳았다.|결과
The storm knocked down trees, leaving thousands without power.|폭풍이 나무를 쓰러뜨려 수천 가구가 정전되었다.|결과
The train left at 6, arriving in Busan at 9.|기차는 6시에 출발해 9시에 부산에 도착했다.|연속·결과
Not knowing what to say, I just smiled.|무슨 말을 해야 할지 몰라 그냥 웃었다.|부정: not + -ing
Not knowing the answer, I stayed silent.|답을 몰라서 나는 조용히 있었다.|부정
Not wanting to wake the baby, he whispered.|아기를 깨우고 싶지 않아서 그는 속삭였다.|부정
As I walked into the room, the lights went out.|내가 방에 들어가자 불이 나갔다.|주어가 다르면 부사절로`,
quiz: `"무엇을 해야 할지 몰라서"|Not knowing what to do|Knowing not what to do|Don't knowing what to do|No knowing what to do >> 부정은 not + 분사.
현수 분사 오류가 있는 문장은?|Walking into the room, the lights went out.|Walking into the room, I saw the lights go out.|As I walked in, the lights went out.|Walking into the room, I noticed the dark. >> 걸어 들어간 것은 사람인데 주절의 주어가 the lights예요.
Prices rose sharply, ___ widespread anger.|causing|caused|to cause|and causing it >> 결과를 나타내는 ", -ing".
Feeling tired, I went to bed early.의 Feeling tired와 뜻이 가장 가까운 것은?|Because I felt tired|Although I felt tired|If I feel tired|Unless I felt tired >> 문맥상 이유예요.
"그녀는 창가에 앉아 책을 읽고 있었다"|She sat by the window, reading a book.|She sat by the window, read a book.|She sat by the window, to read a book.|She sat by the window, was reading a book. >> 동시 동작은 ", -ing".` },

{ id: 'g40b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 107, title: `분사구문 ②: Having finished, Written in 1813, When asked`, sub: `먼저 일어난 일 having + 과거분사 · 당하는 쪽은 과거분사 · 형용사로 시작 · 접속사를 남긴 분사구문`, body: `
## 이 과에서 할 수 있게 되는 말
- **Having finished the report, she finally went home.** — 보고서를 끝내고 나서야 그녀는 집에 갔다.
- **Written in 1813, Pride and Prejudice is still widely read today.** — 1813년에 쓰인 『오만과 편견』은 오늘날에도 널리 읽힌다.
- **When asked about the rumor, the actor refused to comment.** — 소문에 대해 질문받자 그 배우는 논평을 거부했다.

앞 과의 -ing 분사구문은 주절과 **같은 때**의 일이었어요. 이번에는 주절보다 **먼저** 일어난 일, 주어가 **당하는** 일, 그리고 뜻을 분명히 하려고 접속사를 남긴 분사구문이에요. 중급의 완료형(have + 과거분사)과 수동태(be + 과거분사)를 분사구문에 옮긴다고 보면 돼요.

## 왜 모양이 여러 가지일까요
한국어는 '-고 나서'(먼저), '-된'(당함), '-자'(때)처럼 어미로 시간과 능동·수동을 나타내요. 영어 분사구문은 접속사가 빠지므로 **분사의 모양**이 그 일을 맡아요.
- having + 과거분사 = 주절보다 먼저
- 과거분사로 시작 = 주어가 당하는 쪽 (being이 빠진 모양)

## 규칙 1: having + 과거분사 — "~하고 나서, ~했기 때문에"
- **Having finished** the report, she went home.
- **Having lived** abroad for years, she speaks three languages. 수년간 해외에 살아서 그녀는 3개 국어를 한다.
- **Having lost** my key, I had to wait outside. 열쇠를 잃어버려서 밖에서 기다려야 했다.
- **Having been warned** about the traffic, we left early. 교통 체증 경고를 받았기 때문에 일찍 출발했다. (먼저 + 수동)

## 규칙 2: 과거분사로 시작 — 주어가 당하는 쪽
주절의 주어가 그 동작을 **받는** 쪽이면 과거분사로 시작해요.
- **Written** in 1813, Pride and Prejudice is still widely read. (소설은 쓰이는 것)
- **Built** in 1900, the building is still in use. 1900년에 지어진 그 건물은 아직도 쓰인다.
- **Written** in simple English, the book is easy to read. 쉬운 영어로 쓰여서 그 책은 읽기 쉽다.
- **Shocked** by the news, he couldn't say a word. 소식에 충격을 받아 그는 한마디도 못 했다.

## 규칙 3: 형용사로 시작, 접속사를 남기기
- **Unable** to sleep, he read until dawn. 잠들 수 없어서 그는 새벽까지 책을 읽었다. (Being이 빠진 모양)
- **When asked** about the rumor, the actor refused to comment.
- **While waiting** for the bus, I read the news. 버스를 기다리면서 뉴스를 읽었다.
- **If used** correctly, this tool can save hours. 제대로 쓰면 이 도구로 몇 시간을 아낄 수 있다.
- **Once opened**, keep the jar in the fridge. 개봉 후에는 냉장 보관하세요.
- 접속사를 남기면 '때'인지 '조건'인지가 분명해져요.

## 비슷한 표현과의 차이: 먼저 끝낸 일을 말하는 세 가지
| 표현 | 느낌 |
| Having finished the report, she went home. | 끝낸 일이 먼저임을 분명히, 글다운 문체 |
| After finishing the report, she went home. | 순서가 가장 분명, 글과 말 모두 |
| After she finished the report, she went home. | 가장 평이한 대화체 |

## 문체와 격식
이 과의 모양은 신문·소설·학술문에서 많이 써요. 접속사를 남긴 짧은 꼴은 안내문과 상품 라벨의 단골이에요: Once opened, refrigerate. / If swallowed, seek medical advice.(삼켰을 경우 의사의 진찰을 받으세요)

## 자주 하는 실수
- ✗ **Writing** in 1813, the novel is still popular. → 소설이 글을 쓴 셈이에요. ✓ **Written** in 1813, …
- ✗ Having been finished the report, she left. → 그녀가 끝낸 것이므로 ✓ **Having finished** the report, …

## 확인 문제
?? '보고서를 끝낸 뒤에'를 having으로? :: Having finished the report
?? ___ in 1900, the bridge is still used. Building과 Built 중? :: Built (다리는 지어지는 쪽)
?? When asked에서 생략된 말은? :: 주어와 be동사 (When he was asked)

## 요약
| 형태 | 뜻 | 예 |
| having + 과거분사 | 주절보다 먼저 | Having finished the report, … |
| having been + 과거분사 | 먼저 + 당함 | Having been warned, … |
| 과거분사 | 당하는 쪽 | Written in 1813, … |
| 형용사 | 상태·이유 | Unable to sleep, … |
| 접속사 + 분사 | 뜻을 분명히 | When asked, / While waiting, |
| 라벨·안내문 | 짧은 꼴 | Once opened, refrigerate. |`,
items: `having finished|~을 끝내고 나서|Having finished the report, she went home.|보고서를 끝내고 그녀는 집에 갔다.
widely read|널리 읽히는|The novel is still widely read.|그 소설은 아직도 널리 읽힌다.
in use|사용 중인|The building is still in use.|그 건물은 아직 쓰이고 있다.
unable to|~할 수 없는|Unable to sleep, he read until dawn.|잠들 수 없어 그는 새벽까지 책을 읽었다.
refuse to comment|논평을 거부하다|The actor refused to comment.|그 배우는 논평을 거부했다.
once opened|개봉 후에는|Once opened, keep in the fridge.|개봉 후에는 냉장 보관하세요.
if used correctly|제대로 쓰면|If used correctly, it saves time.|제대로 쓰면 시간이 절약된다.
until dawn|새벽까지|He read until dawn.|그는 새벽까지 책을 읽었다.
warn|경고하다, 미리 알려 주다|We were warned about the traffic.|우리는 교통 체증에 대해 경고를 받았다.`,
ex: `Having finished the report, she finally went home.|보고서를 끝내고 나서야 그녀는 집에 갔다.|having + 과거분사 = 먼저
Having lived abroad for years, she speaks three languages.|수년간 해외에 살았기 때문에 그녀는 3개 국어를 한다.|먼저 + 이유
Having lost my key, I had to wait outside.|열쇠를 잃어버려서 밖에서 기다려야 했다.|먼저
Having been warned about the traffic, we left early.|교통 체증 경고를 받아서 우리는 일찍 출발했다.|먼저 + 수동
Written in 1813, Pride and Prejudice is still widely read today.|1813년에 쓰인 『오만과 편견』은 오늘날에도 널리 읽힌다.|과거분사 = 당하는 쪽
Built in 1900, the building is still in use.|1900년에 지어진 그 건물은 아직도 쓰인다.|과거분사
Written in simple English, the book is easy to read.|쉬운 영어로 쓰여서 그 책은 읽기 쉽다.|과거분사 + 이유
Shocked by the news, he couldn't say a word.|소식에 충격을 받아 그는 한마디도 못 했다.|과거분사
Unable to sleep, he read until dawn.|잠들 수 없어서 그는 새벽까지 책을 읽었다.|형용사로 시작
When asked about the rumor, the actor refused to comment.|소문에 대해 질문받자 그 배우는 논평을 거부했다.|접속사 + 과거분사
While waiting for the bus, I read the news.|버스를 기다리면서 뉴스를 읽었다.|접속사 + -ing
Once opened, keep the jar in the fridge.|개봉 후에는 병을 냉장 보관하세요.|라벨 문체`,
quiz: `"Having finished the work, …"의 뜻은?|일을 끝낸 뒤에|일을 끝내는 중에|일을 끝내지 못해서|일을 끝낼 예정이라서 >> having + 과거분사는 주절보다 먼저.
___ in 1900, the building is still in use.|Built|Building|Having built|To build >> 건물은 지어지는 쪽이라 과거분사.
"잠들 수 없어서 그는 책을 읽었다"|Unable to sleep, he read a book.|Unabling to sleep, he read a book.|Not able sleeping, he read a book.|Being not able sleep, he read a book. >> 형용사 unable로 시작해요.
"질문을 받자 그는 대답을 거부했다"|When asked, he refused to answer.|When asking, he refused to answer.|When he asked, he refused to answer.|When was asked, he refused to answer. >> 질문을 받는 쪽이므로 when + 과거분사.
"보고서를 끝낸 뒤에 그녀는 떠났다"|Having finished the report, she left.|Having been finished the report, she left.|Had finished the report, she left.|Finished the report, she left. >> 그녀가 끝낸 것이라 능동의 having finished.` },
]);
