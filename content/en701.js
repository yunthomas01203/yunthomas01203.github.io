/* 영어 701 — 중상급(lv4) 문법 재설계 ①: 트랙 B 용어 + g8(관계사·분사구문·수동태)을 관계사 세 과로 나눔 + g41(관계사 심화)의 격식 관계절 — 관계사 ①~④ */
LL.terms('en', `
선행사|관계절이 꾸며 주는 앞의 명사. the woman who lives next door의 the woman.
관계부사|장소·때·이유를 나타내며 관계절을 이어 주는 where, when, why. the house where I grew up의 where.
제한적 용법|쉼표 없이 관계절이 '어느 것인지'를 골라 주는 쓰임. my brother who lives in Busan(형이 여럿이고 그중 부산 사는 형).
계속적 용법|쉼표를 찍고 이미 정해진 명사에 정보를 덧붙이는 관계절의 쓰임. My mother, who is 70, still works.
복합 관계사|whoever, whatever, whichever, wherever, whenever, however처럼 -ever가 붙은 관계사. '누구든, 무엇이든, 어디든' 같은 뜻을 만든다.
관계절 축약|관계사 + be동사를 빼고 분사·형용사·전치사구만 남겨 명사를 꾸미는 것. the man (who is) standing there.
분사구문|분사로 시작해 문장에 때·이유·동시 동작 같은 정보를 더하는 구. Walking home, I saw a fox.
현수 분사|분사구문의 숨은 주어와 주절의 주어가 달라 뜻이 어긋난 문장. Walking into the room, the lights went out(불이 걸어 들어간 셈).
독립 분사구문|주절과 주어가 달라서 분사 앞에 자기 주어를 남긴 분사구문. The weather being fine, we went out.
`);

LL.replace('en', [
{ id: 'g8', lv: 4, t: 'grammar', u: '① 고급 문법', o: 100, title: `관계사 ① who·which·that: 명사를 뒤에서 꾸미는 문장`, sub: `주어 자리와 목적어 자리 · 목적어 자리는 생략 · 관계절 안에 대명사를 또 쓰지 않기`, body: `
## 이 과에서 할 수 있게 되는 말
- **The woman who lives next door is a lawyer.** — 옆집에 사는 여자는 변호사예요.
- **This is the restaurant (that) I told you about.** — 여기가 내가 말했던 식당이에요.
- **I lost the umbrella you gave me.** — 네가 준 우산을 잃어버렸어.

중급에서 that절과 what절로 문장을 명사처럼 쓰는 법(명사절)을 배웠어요. 이번에는 문장 하나로 **명사 하나를 꾸미는** 법이에요. 중급 읽기에서 '다음 단계에서 배운다'고 했던 people who lie, the best decision I've ever made가 바로 이 모양이에요. 꾸밈을 받는 앞의 명사를 **선행사**, 꾸미는 문장을 **관계절**, 둘을 잇는 who·which·that을 **관계대명사**라고 불러요.

## 왜 명사 뒤에서 꾸밀까요
한국어는 꾸미는 말이 늘 명사 앞에 와요. '옆집에 사는 / 여자'. 영어도 한 단어는 앞에 두지만(a tall woman), 주어와 동사를 갖춘 긴 꾸밈말은 **명사 뒤**에 둬요. 그래서 영어는 '여자, 어떤 여자냐면, 옆집에 사는'의 순서로 말해요. 읽을 때도 이 순서대로 받아들이면 빨라져요. the woman / who lives next door. 한국어로 옮길 때만 뒤에서부터 꾸며 주면 돼요.

## 규칙 1: 주어 자리 — who, which, that + 동사
관계대명사가 관계절의 주어를 대신하면 바로 뒤에 동사가 와요. 사람에게는 who, 사물·동물에게는 which를 쓰고, that은 둘 다에 써요.
- The woman **who lives** next door is a lawyer. (She lives next door.)
- I have a friend **who speaks** five languages. 다섯 개 언어를 하는 친구가 있어요.
- It's a phone **that takes** great photos. 사진이 아주 잘 나오는 휴대폰이에요.
- The bus **which goes** to the airport leaves every hour. 공항 가는 버스는 한 시간마다 있어요.
- 동사는 선행사에 맞춰요: a friend who **speaks**, the people who **work** here.

## 규칙 2: 목적어 자리 — 생략할 수 있어요
관계대명사가 관계절의 목적어를 대신하면 뒤에 '주어 + 동사'가 와요. 이때는 관계대명사를 자주 빼요. 대화에서는 빼는 쪽이 더 보통이에요.
- This is the restaurant (**that**) I told you about.
- I lost the umbrella (**that**) you gave me.
- The man (**who**) we met yesterday is her uncle. 어제 만난 남자가 그녀의 삼촌이에요.
- The movie (**which**) we watched was too long. 우리가 본 영화는 너무 길었어요.
- 구별법: 관계사 바로 뒤에 주어가 오면(that **you** gave) 뺄 수 있고, 동사가 오면(who **lives**) 뺄 수 없어요.

## 규칙 3: 관계절 안에는 빈자리가 하나 있어요
관계대명사가 이미 그 자리를 차지했으므로 관계절 안에 같은 대명사를 또 쓰지 않아요. 한국어에는 이런 빈자리 개념이 없어서 자주 틀려요.
- ✗ the umbrella that you gave **it** to me → ✓ the umbrella that you gave me
- ✗ the man who **he** lives here → ✓ the man who lives here

## 비슷한 표현과의 차이: who, which, that, 생략
| 선행사 | 주어 자리 | 목적어 자리 |
| 사람 | who, that | who, that, whom(격식), 생략 |
| 사물·동물 | which, that | which, that, 생략 |

## 문체와 격식
- 목적어 자리의 **whom**은 격식체예요: the candidate whom we interviewed. 대화에서는 who를 쓰거나 아예 빼요.
- 사물 선행사에 미국 영어는 that을, 영국 영어는 which도 자주 써요. 둘 다 맞아요.
- 사람에게 which는 쓰지 않아요: ✗ a friend which speaks Chinese

## 자주 하는 실수
- ✗ I know a man lives in Paris. → ✓ I know a man **who** lives in Paris. (주어 자리는 뺄 수 없어요)
- ✗ The people who works here are kind. → ✓ The people who **work** here are kind.

## 확인 문제
?? The book ___ I'm reading is great. 빈칸을 비워도 될까요? :: 네. 뒤에 주어 I가 와서 목적어 자리이므로 뺄 수 있어요.
?? '파리에 사는 남자를 알아요'를 영어로? :: I know a man who lives in Paris.
?? This is the bag that I bought it.에서 틀린 곳은? :: it이 겹쳤어요. that이 이미 목적어라서 This is the bag (that) I bought.

## 요약
| 무엇 | 규칙 | 예 |
| 위치 | 명사 뒤에서 꾸밈 | the woman who lives next door |
| 사람 | who, that | a friend who speaks Chinese |
| 사물 | which, that | a phone that takes great photos |
| 목적어 자리 | 생략 가능 | the umbrella (that) you gave me |
| 주어 자리 | 생략 불가 | a man who lives here |
| 빈자리 | 대명사를 또 쓰지 않음 | ✗ the bag that I bought it |`,
items: `who|(관계사) ~하는 사람|I have a friend who speaks five languages.|다섯 개 언어를 하는 친구가 있어요.
which|(관계사) ~하는 것 (사물·동물)|The bus which goes to the airport leaves every hour.|공항 가는 버스는 한 시간마다 있어요.
that|(관계사) ~하는 사람·것|It's a phone that takes great photos.|사진이 아주 잘 나오는 휴대폰이에요.
whom|(격식) ~가 …한 사람 (목적어 자리)|She is the candidate whom we interviewed.|그녀가 우리가 면접 본 지원자예요.
next door|옆집에|Who lives next door?|옆집에 누가 살아요?
tell someone about|~에게 …에 대해 이야기하다|I told you about this place.|이곳에 대해 너한테 말했었지.
candidate|지원자, 후보|We interviewed three candidates.|우리는 지원자 세 명을 면접했어요.
full-time|종일 근무로, 정규직으로|She works full-time.|그녀는 종일 근무를 해요.`,
ex: `The woman who lives next door is a lawyer.|옆집에 사는 여자는 변호사예요.|주어 자리 who
This is the restaurant that I told you about.|여기가 내가 말했던 식당이에요.|목적어 자리 that (생략 가능)
I have a friend who speaks five languages.|다섯 개 언어를 하는 친구가 있어요.|who + 동사
It's a phone that takes great photos.|사진이 아주 잘 나오는 휴대폰이에요.|사물 that
The bus which goes to the airport leaves every hour.|공항 가는 버스는 한 시간마다 있어요.|사물 which
I lost the umbrella you gave me.|네가 준 우산을 잃어버렸어.|목적어 자리 생략
The man we met yesterday is her uncle.|어제 만난 남자가 그녀의 삼촌이에요.|목적어 자리 생략
The movie which we watched was too long.|우리가 본 영화는 너무 길었어요.|which
The people who work here are very kind.|여기서 일하는 사람들은 아주 친절해요.|복수 선행사 → work
She is the candidate whom we interviewed last week.|그녀가 우리가 지난주에 면접 본 지원자예요.|whom (격식)
Is there anything I can do?|제가 할 수 있는 일이 있을까요?|anything + 생략
Everyone who came to the party brought a gift.|파티에 온 사람은 모두 선물을 가져왔다.|everyone은 단수 → came, brought`,
quiz: `"옆집에 사는 남자"|the man who lives next door|the man lives next door|the man which lives next door|the man who he lives next door >> 주어 자리의 관계사는 뺄 수 없고, 사람에게는 who.
"네가 준 우산"|the umbrella you gave me|the umbrella you gave me it|the umbrella who you gave me|the umbrella you gave it me >> 목적어 자리는 생략할 수 있고, 대명사를 또 쓰지 않아요.
The people who ___ here are very kind.|work|works|working|is working >> 선행사 people이 복수라서 work.
관계대명사를 생략할 수 있는 문장은?|The book that I bought was cheap.|The man that lives here is kind.|The dog that bit me ran away.|The bus that goes to Busan is full. >> 관계사 뒤에 주어(I)가 오는 목적어 자리만 뺄 수 있어요.
격식 있는 글에서 "우리가 면접한 지원자"|the candidate whom we interviewed|the candidate which we interviewed|the candidate whom we interviewed her|the candidate whose we interviewed >> 사람 목적어의 격식체는 whom.` },

{ id: 'g8b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 101, title: `관계사 ② whose와 where·when·why: "~의", "~하는 곳·때·이유"`, sub: `소유의 whose · 관계부사 where, when, why · where를 쓸까 which를 쓸까 · the way`, body: `
## 이 과에서 할 수 있게 되는 말
- **I have a friend whose father is a pilot.** — 아버지가 조종사인 친구가 있어요.
- **This is the house where I grew up.** — 여기가 제가 자란 집이에요.
- **That's the reason (why) I came here.** — 그게 제가 여기 온 이유예요.

앞 과에서 who, which, that으로 관계절의 주어·목적어 자리를 채웠어요. 이번에는 빈자리가 '~의'(소유)이거나 '그곳에서, 그때, 그 이유로'일 때 쓰는 연결어예요. 장소·때·이유를 잇는 where, when, why를 **관계부사**라고 불러요.

## 왜 연결어가 여러 가지일까요
한국어는 '아버지가 조종사인 친구', '내가 자란 집'처럼 꾸밈말만 앞에 붙이면 끝나요. 영어 관계절은 선행사가 관계절 안에서 **무슨 자리였는지**에 따라 연결어가 달라져요.
- I grew up **in the house**. → the house **where** I grew up (빈자리 = 장소 '그 집에서')
- I bought **the house**. → the house **(that)** I bought (빈자리 = 목적어)
- **His** father is a pilot. → a friend **whose** father is a pilot (빈자리 = '그의')

## 규칙 1: whose + 명사 — "그 사람의, 그것의"
whose는 언제나 바로 뒤에 명사를 데리고 와요.
- I have a friend **whose father** is a pilot.
- She's the writer **whose books** I love most. 제가 제일 좋아하는 책을 쓴 작가예요.
- The student **whose phone** rang had to leave. 휴대폰이 울린 학생은 나가야 했어요.
- It's a company **whose products** are sold worldwide. 제품이 전 세계에 팔리는 회사예요.
- 사물에도 whose를 써요. who's(= who is)와 소리가 같으니 쓸 때 조심하세요.

## 규칙 2: where, when, why — 장소·때·이유
- This is the house **where** I grew up.
- Do you know a café **where** we can talk quietly? 조용히 얘기할 수 있는 카페 알아요?
- I still remember the day (**when**) we first met. 우리가 처음 만난 날을 아직 기억해요.
- Summer is the season **when** most people travel. 여름은 사람들이 가장 많이 여행하는 계절이에요.
- That's the reason (**why**) I came here.
- the day, the reason 뒤의 when, why는 자주 빼요: the day we met, the reason I came.

## 규칙 3: where인가 that인가 — 동사를 보세요
관계절의 동사가 목적어를 바로 받으면 which·that(또는 생략), '~에서'가 빠져 있으면 where예요.
- This is the city **(that)** I visited last year. (visit the city) ✗ where I visited
- This is the city **where** I was born. (born in the city)
- 전치사를 끝에 남기면 that도 돼요: the house (that) I grew up **in** = the house where I grew up
- 방법은 **the way** 또는 **how** 하나만 써요: the way you talk / how you talk. ✗ the way how

## 비슷한 표현과의 차이: 빈자리에 따라 고르기
| 빠진 자리 | 연결어 | 예 |
| 주어·목적어 | who, which, that | the city that I visited |
| 소유 '~의' | whose | a friend whose father is a pilot |
| 장소 '~에서' | where | the house where I grew up |
| 때 '~에' | when | the day when we met |
| 이유 | why | the reason why I came |
| 방법 | the way 또는 how | the way you talk |

## 문체와 격식
- 대화에서는 the day we met, the reason I came, the house I grew up in처럼 짧게 말하는 쪽이 자연스러워요.
- 격식 있는 글에서는 전치사를 앞으로 옮긴 the house **in which** I grew up도 써요. 이 모양은 관계사 ④ 과에서 다뤄요.

## 자주 하는 실수
- ✗ This is the museum where we visited. → ✓ This is the museum (that) we visited.
- ✗ a friend who's father is a pilot → ✓ a friend **whose** father is a pilot

## 확인 문제
?? '내가 자란 도시'를 두 가지로 말하면? :: the city where I grew up / the city (that) I grew up in
?? This is the museum ___ we visited yesterday. where와 that 중? :: that (또는 생략). visit은 목적어를 바로 받아요.
?? '어머니가 의사인 친구'를 영어로? :: a friend whose mother is a doctor

## 요약
| 연결어 | 뒤에 오는 것 | 예 |
| whose | 명사 + 동사 | whose father is a pilot |
| where | 완전한 문장 (장소가 빠짐) | where I grew up |
| when | 완전한 문장 (때가 빠짐) | the day (when) we met |
| why | 완전한 문장 (이유가 빠짐) | the reason (why) I came |
| that, which | 목적어가 빠진 문장 | the city (that) I visited |
| the way / how | 둘 중 하나만 | the way you talk |`,
items: `whose|(관계사) 그 사람의, 그것의|I have a friend whose father is a pilot.|아버지가 조종사인 친구가 있어요.
where|(관계부사) ~하는 곳|This is the house where I grew up.|여기가 제가 자란 집이에요.
when|(관계부사) ~하는 때|Summer is the season when most people travel.|여름은 사람들이 가장 많이 여행하는 계절이에요.
why|(관계부사) ~하는 이유|That's the reason why I came here.|그게 제가 여기 온 이유예요.
the way|~하는 방식|I don't like the way he talks to people.|그가 사람들에게 말하는 방식이 싫어요.
grow up|자라다|I grew up in a small town.|저는 작은 마을에서 자랐어요.
worldwide|전 세계에|Their products are sold worldwide.|그들의 제품은 전 세계에 팔려요.
pilot|조종사|My father is a pilot.|우리 아버지는 조종사예요.
mystery|수수께끼, 알 수 없는 일|It's still a mystery.|그건 아직도 수수께끼예요.`,
ex: `I have a friend whose father is a pilot.|아버지가 조종사인 친구가 있어요.|whose + 명사
She's the writer whose books I love most.|제가 제일 좋아하는 책을 쓴 작가예요.|whose + 명사 (목적어)
It's a company whose products are sold worldwide.|제품이 전 세계에 팔리는 회사예요.|사물에도 whose
This is the house where I grew up.|여기가 제가 자란 집이에요.|where = 그 집에서
This is the house I grew up in.|여기가 제가 자란 집이에요.|전치사를 끝에 (구어)
Do you know a café where we can talk quietly?|조용히 얘기할 수 있는 카페 알아요?|where
I still remember the day we first met.|우리가 처음 만난 날을 아직도 기억해요.|when 생략
Summer is the season when most people travel.|여름은 사람들이 가장 많이 여행하는 계절이에요.|when
That's the reason why I came here.|그게 제가 여기 온 이유예요.|why
The reason she left is still a mystery.|그녀가 떠난 이유는 아직도 수수께끼예요.|why 생략
I don't like the way he talks to people.|그가 사람들에게 말하는 방식이 싫어요.|the way (how 없이)
This is the city that I visited last year.|이곳이 제가 작년에 방문한 도시예요.|visit + 목적어 → where 아님`,
quiz: `"아버지가 조종사인 친구"|a friend whose father is a pilot|a friend who's father is a pilot|a friend that father is a pilot|a friend whom father is a pilot >> 소유 '~의'는 whose. who's는 who is예요.
This is the house ___ I grew up.|where|which|that|whose >> grow up은 목적어를 받지 않아요. 빠진 자리는 '그 집에서'라는 장소예요.
This is the city ___ I visited last year.|that|where|when|whose >> visit은 목적어를 바로 받으므로 that(또는 생략).
"그가 그 문제를 푼 방식"|the way he solved the problem|the way how he solved the problem|the way which he solved the problem how|the how he solved the problem >> the way와 how는 함께 쓰지 않아요.
"우리가 처음 만난 날"|the day we first met|the day where we first met|the day which we first met|the day whose we first met >> 때는 when, 또는 생략.` },

{ id: 'g8c', lv: 4, t: 'grammar', u: '① 고급 문법', o: 102, title: `관계사 ③ 쉼표가 있는 관계절: 덧붙이는 정보와 ", which"`, sub: `제한적 용법과 계속적 용법 · 앞 문장 전체를 받는 which · that을 쓰는 자리와 못 쓰는 자리`, body: `
## 이 과에서 할 수 있게 되는 말
- **My mother, who is 70, still works full-time.** — 우리 어머니는 일흔이신데 아직 종일 근무를 하세요.
- **He didn't reply, which made me worried.** — 그가 답이 없었는데, 그게 나를 걱정하게 했어요.
- **It's the best decision that I've ever made.** — 그건 내가 내린 최고의 결정이에요.

지금까지 배운 관계절은 여러 개 가운데 '어느 것인지'를 골라 주었어요. 이것을 **제한적 용법**이라고 해요. 이번에는 쉼표를 찍고, 이미 누구인지 아는 명사에 정보를 덧붙이는 **계속적 용법**이에요.

## 왜 쉼표 하나로 뜻이 달라질까요
한국어 '부산에 사는 우리 형'은 형이 여럿인지 한 명인지 알려 주지 않아요. 영어는 쉼표로 이 차이를 보여 줘요. 말할 때는 쉼표 자리에서 잠깐 쉬고 억양을 내려요.
- My brother who lives in Busan is a chef. 형이 여럿이고, 그중 부산에 사는 형이 요리사예요.
- My brother, who lives in Busan, is a chef. 형은 한 명이고, 덧붙이면 부산에 살아요.
쉼표가 있는 관계절은 빼도 누구 이야기인지 그대로 알 수 있어요. 그래서 '덧붙이는 정보'예요.

## 규칙 1: 하나뿐인 대상에는 쉼표 + who, which
고유 명사, my mother처럼 하나뿐인 사람, 이미 정해진 것에는 쉼표를 찍어요.
- My mother, **who** is 70, still works full-time.
- Jeju Island, **which** is famous for its beaches, attracts many tourists. 해변으로 유명한 제주도는 관광객이 많이 찾아요.
- I called my grandmother, **who** answered on the second ring. 할머니께 전화했더니 벨이 두 번 울리자 받으셨어요.
- We stayed at the Grand Hotel, **which** was right on the beach. 그랜드 호텔에 묵었는데, 바로 해변에 있었어요.
- 쉼표 뒤에는 that을 쓰지 않고, 관계사를 빼지도 않아요: ✗ My mother, that is 70, …

## 규칙 2: ", which"로 앞 문장 전체 받기
which가 명사 하나가 아니라 앞 문장의 내용 전체를 가리킬 수 있어요. 한국어 '그런데 그게 ~, 그 바람에 ~'에 가까워요.
- He didn't reply, **which** made me worried.
- She passed the exam, **which** surprised everyone. 그녀가 시험에 붙었는데, 다들 놀랐어요.
- The train was late, **which** meant we missed the meeting. 기차가 늦었고, 그 바람에 회의를 놓쳤어요.
- The recipe just said "a little butter," **which** didn't help at all. 레시피에는 '버터 조금'이라고만 쓰여 있어서 전혀 도움이 안 됐어요.
- 이 자리에는 that이나 what을 쓸 수 없어요.

## 규칙 3: that이 잘 어울리는 자리, 쓸 수 없는 자리
- 최상급, the first, the only, all, anything, nothing 뒤에서는 which보다 that이 훨씬 자연스러워요: the **best** decision **that** I've ever made / the **only** thing (that) I want
- 쉼표 뒤, 그리고 전치사 바로 뒤에는 that을 쓰지 않아요: ✗ , that / ✗ in that I live

## 비슷한 표현과의 차이: 제한적 vs 계속적
| | 제한적 (쉼표 없음) | 계속적 (쉼표 있음) |
| 하는 일 | 어느 것인지 골라 줌 | 이미 아는 것에 정보 덧붙임 |
| that | 쓸 수 있음 | 쓸 수 없음 |
| 관계사 생략 | 목적어 자리면 가능 | 불가능 |
| 관계절을 빼면 | 뜻이 달라짐 | 정보만 줄어듦 |

## 문체와 격식
계속적 용법은 신문·설명문에서 아주 흔해요. 대화에서는 두 문장으로 나누는 일도 많아요: My mom's 70, and she still works. 다만 ", which is great", ", which was weird"처럼 앞말 전체를 받는 which는 대화에서도 자주 들려요.

## 자주 하는 실수
- ✗ My father, that is a teacher, loves reading. → ✓ My father, **who** is a teacher, …
- ✗ He was late again, what annoyed everyone. → ✓ …, **which** annoyed everyone.

## 확인 문제
?? My sister, ___ lives in Canada, is visiting next week. who와 that 중? :: who. 쉼표 뒤에는 that을 쓰지 않아요.
?? He forgot my birthday, ___ hurt my feelings. 빈칸은? :: which (앞 문장 전체를 받음)
?? The students who studied hard passed.와 The students, who studied hard, passed.의 차이는? :: 앞은 열심히 공부한 학생만 합격, 뒤는 학생 모두가 열심히 공부했고 모두 합격.

## 요약
| 무엇 | 규칙 | 예 |
| 제한적 | 쉼표 없이 골라 줌 | my brother who lives in Busan |
| 계속적 | 쉼표 + 덧붙임 | my mother, who is 70, |
| 계속적의 제약 | that 불가, 생략 불가 | ✗ my mother, that … |
| 문장 전체 | , which | He didn't reply, which made me worried. |
| that이 자연스러운 곳 | 최상급, the only, all 뒤 | the best decision that I've made |`,
items: `, who|(덧붙임) 그런데 그 사람은|My mother, who is 70, still works.|우리 어머니는 일흔이신데 아직 일하세요.
, which|(덧붙임) 그런데 그것은, 그 바람에|He didn't reply, which made me worried.|그가 답이 없었는데, 그게 걱정스러웠어요.
attract|끌어들이다|The island attracts many tourists.|그 섬은 관광객을 많이 끌어들여요.
on the second ring|벨이 두 번 울렸을 때|She answered on the second ring.|그녀는 벨이 두 번 울리자 받았어요.
right on the beach|바로 해변에|The hotel was right on the beach.|호텔은 바로 해변에 있었어요.
mean|(결과로) ~하게 되다|The delay meant we missed the meeting.|지연 때문에 우리는 회의를 놓쳤어요.
the only thing|유일한 것|The only thing I want is some rest.|내가 원하는 건 휴식뿐이에요.
ever|(최상급 뒤) 지금까지|It's the best book I've ever read.|지금까지 읽은 책 중 최고예요.`,
ex: `My mother, who is 70, still works full-time.|우리 어머니는 일흔이신데 아직도 종일 근무를 하세요.|계속적 who
He didn't reply, which made me worried.|그가 답이 없었는데, 그게 나를 걱정하게 했어요.|문장 전체를 받는 which
My brother who lives in Busan is a chef.|부산에 사는 형이 요리사예요. (형이 여럿)|제한적
My brother, who lives in Busan, is a chef.|우리 형은 부산에 사는데 요리사예요. (형은 한 명)|계속적
Jeju Island, which is famous for its beaches, attracts many tourists.|해변으로 유명한 제주도는 관광객이 많이 찾아요.|고유 명사 + which
I called my grandmother, who answered on the second ring.|할머니께 전화했더니 벨이 두 번 울리자 받으셨어요.|계속적 who
She passed the exam, which surprised everyone.|그녀가 시험에 붙었는데, 다들 놀랐어요.|, which
The train was late, which meant we missed the meeting.|기차가 늦었고, 그 바람에 회의를 놓쳤어요.|, which = 그 바람에
We stayed at the Grand Hotel, which was right on the beach.|그랜드 호텔에 묵었는데, 바로 해변에 있었어요.|계속적 which
It's the best decision that I've ever made.|그건 내가 내린 최고의 결정이에요.|최상급 + that
The only thing I want is some rest.|내가 원하는 건 휴식뿐이에요.|the only + (that) 생략`,
quiz: `My father, ___ is a teacher, loves reading.|who|that|which|whom >> 쉼표가 있는 계속적 용법에는 that을 쓸 수 없어요. 사람이 주어 자리이므로 who.
He was late again, ___ annoyed everyone.|which|what|that|who >> 앞 문장 전체를 받는 것은 ", which".
"형이 한 명인데, 부산에 산다"에 맞는 문장은?|My brother, who lives in Busan, is a chef.|My brother who lives in Busan is a chef.|My brother, that lives in Busan, is a chef.|My brother lives in Busan, who is a chef. >> 하나뿐인 대상에 정보를 덧붙일 때는 쉼표 + who.
계속적 용법에 대한 설명으로 옳은 것은?|관계사를 생략할 수 없다|that을 쓸 수 있다|쉼표를 찍지 않는다|어느 것인지 골라 주는 역할을 한다 >> 쉼표 뒤 관계사는 생략도, that도 안 돼요.
"내가 지금까지 본 가장 좋은 영화"|the best movie that I've ever seen|the best movie what I've ever seen|the best movie, that I've ever seen|the best movie who I've ever seen >> 최상급 뒤에는 that이 자연스러워요.` },

{ id: 'g41', lv: 4, t: 'grammar', u: '① 고급 문법', o: 103, title: `관계사 ④ 격식 있는 관계절: to whom, in which, all of whom`, sub: `전치사를 관계사 앞으로 · 수량 + of whom/which · 관계사처럼 쓰는 as와 than`, body: `
## 이 과에서 할 수 있게 되는 말
- **The colleague to whom I sent the email never replied.** — 내가 이메일을 보낸 동료는 끝내 답하지 않았다. (격식)
- **I have three sisters, all of whom are teachers.** — 나는 자매가 셋 있는데, 모두 교사다.
- **She offered several explanations, none of which made sense.** — 그녀는 여러 설명을 내놓았지만 어느 것도 말이 되지 않았다.

관계사 ②에서 the house I grew up in(구어)과 the house where I grew up을 봤고, ③에서 쉼표가 있는 계속적 용법을 배웠어요. 이번에는 논문·보고서·공문·신문에서 만나는 **격식 있는** 관계절이에요.

## 왜 전치사가 두 곳에 올 수 있을까요
영어 전치사는 원래 명사 앞에 붙어요: I sent the email **to the colleague**. 관계절에서 the colleague가 관계사로 바뀌면 전치사가 갈 곳이 둘이에요. 제자리(문장 끝)에 남기거나, 관계사와 함께 앞으로 가거나. 한국어는 조사가 명사에 붙어 다녀서 이런 선택이 없어요. 두 모양은 뜻이 같고 **문체**만 달라요.
- the colleague (who) I sent the email **to** — 대화
- the colleague **to whom** I sent the email — 격식

## 규칙 1: 전치사 + whom / which
- the house **in which** I grew up = the house I grew up in
- the topic **about which** she wrote = the topic she wrote about
- the conditions **under which** they work 그들이 일하는 조건
- He has no one **on whom to rely**. 그에게는 의지할 사람이 없다. (= no one to rely on, 격식에서는 + to부정사도 가능)
- 전치사 바로 뒤에는 whom, which만 와요: ✗ to who, ✗ in that
- 구동사의 일부인 전치사는 떼어 옮기지 않아요: the problem (that) we **looked into** (✗ into which we looked), the kids she **looks after**

## 규칙 2: 수량 + of whom / of which
계속적 용법에서 '그중 일부·전부'를 말할 때 써요. 사람은 whom, 사물은 which예요.
- I have three sisters, **all of whom** are teachers.
- She offered several explanations, **none of which** made sense.
- The company has 500 employees, **most of whom** work remotely. 직원 500명 중 대부분이 원격 근무를 한다.
- We tried two solutions, **neither of which** worked. 해결책 두 가지를 시도했는데 둘 다 통하지 않았다.
- some, many, both, each, half, the majority 등도 같은 틀에 들어가요.

## 규칙 3: 관계사처럼 쓰는 as와 than (문어)
- **As is often the case** with new apps, there were a few bugs. 새 앱이 흔히 그렇듯 버그가 몇 개 있었다.
- Don't spend more money **than is necessary**. 필요 이상으로 돈을 쓰지 마.
- as, than 바로 뒤에 주어 없이 is가 오는 것이 특징이에요. 통째로 익혀 두면 돼요.

## 비슷한 표현과의 차이: 격식과 구어
| 격식 | 구어 |
| the person to whom I spoke | the person I spoke to |
| the house in which I grew up | the house I grew up in, where I grew up |
| three sisters, all of whom are teachers | three sisters, and they're all teachers |
| more than is necessary | more than I need |

## 문체와 격식
대화에서 To whom did you speak?나 the person to whom I spoke라고 하면 딱딱하게 들려요. 반대로 논문이나 공식 편지에서는 전치사를 끝에 남기는 문장보다 이 격식형이 안정적으로 읽혀요. 상황에 따라 고르세요.

## 자주 하는 실수
- ✗ the person to who I spoke → ✓ to **whom**
- ✗ I have three brothers, all of them live abroad. → ✓ …, **all of whom** live abroad. (또는 …, and all of them live abroad.)

## 확인 문제
?? the house I grew up in을 격식체로? :: the house in which I grew up
?? She has two cars, both of ___ are electric. 빈칸은? :: which (사물)
?? the problem that we looked into를 into which로 바꿀 수 있나요? :: 아니요. look into는 구동사라서 into를 떼지 않아요.

## 요약
| 무엇 | 형태 | 예 |
| 전치사 + 관계사 | to whom, in which | the house in which I grew up |
| 전치사 뒤 금지 | who, that | ✗ to who, ✗ in that |
| 수량 + of | all of whom, none of which | three sisters, all of whom … |
| 사람 / 사물 | whom / which | most of whom, neither of which |
| as, than | 흔히 그렇듯, 필요 이상으로 | as is often the case, than is necessary |`,
items: `to whom|(격식) ~에게 …한 (사람)|The colleague to whom I sent the email never replied.|내가 이메일을 보낸 동료는 끝내 답하지 않았다.
in which|(격식) 그 안에서 ~하는|This is the house in which I grew up.|이곳이 내가 자란 집이다.
all of whom|그들 모두|I have three sisters, all of whom are teachers.|자매가 셋 있는데 모두 교사다.
none of which|그 어느 것도 ~않다|None of which made sense.|어느 것도 말이 되지 않았다.
most of whom|그들 중 대부분|500 employees, most of whom work remotely|대부분이 원격 근무하는 직원 500명
neither of which|둘 다 ~않다|two solutions, neither of which worked|둘 다 통하지 않은 해결책 두 가지
rely on|~에 의지하다|He has no one to rely on.|그에게는 의지할 사람이 없다.
as is often the case|흔히 그렇듯|As is often the case, he was late.|흔히 그렇듯 그는 늦었다.
than is necessary|필요 이상으로|Don't spend more than is necessary.|필요 이상으로 쓰지 마.
work remotely|원격 근무하다|Most of us work remotely.|우리 대부분은 원격 근무를 한다.`,
ex: `The colleague to whom I sent the email never replied.|내가 이메일을 보낸 동료는 끝내 답하지 않았다.|격식: 전치사 + whom
The colleague I sent the email to never replied.|내가 이메일을 보낸 동료는 끝내 답하지 않았다.|구어: 전치사를 끝에
The house in which I grew up has been sold.|내가 자란 집은 팔렸다.|in which = where
These are the conditions under which they work.|이것이 그들이 일하는 조건이다.|under which
I have three sisters, all of whom are teachers.|나는 자매가 셋 있는데, 모두 교사다.|all of whom
She offered several explanations, none of which made sense.|그녀는 여러 설명을 내놓았지만 어느 것도 말이 되지 않았다.|none of which
The company has 500 employees, most of whom work remotely.|그 회사는 직원이 500명인데 대부분 원격 근무를 한다.|most of whom
We tried two solutions, neither of which worked.|해결책 두 가지를 시도했는데 둘 다 통하지 않았다.|neither of which
He has no one on whom to rely.|그에게는 의지할 사람이 아무도 없다.|전치사 + whom + to부정사
That's a problem we need to look into.|그건 우리가 살펴봐야 할 문제다.|구동사 전치사는 떼지 않음
As is often the case with new apps, there were a few bugs.|새 앱이 흔히 그렇듯 버그가 몇 개 있었다.|관계사처럼 쓰는 as
Don't spend more money than is necessary.|필요 이상으로 돈을 쓰지 마.|관계사처럼 쓰는 than`,
quiz: `"내가 이야기를 나눈 사람"(격식)|the person to whom I spoke|the person to who I spoke|the person to that I spoke|the person whom to I spoke >> 전치사 바로 뒤에는 whom.
"형제가 셋 있는데 모두 해외에 산다"|I have three brothers, all of whom live abroad.|I have three brothers, all of them who live abroad.|I have three brothers, all of which live abroad.|I have three brothers, who all of live abroad. >> 사람이므로 all of whom.
She has two cars, both of ___ are electric.|which|whom|them which|that >> 사물에는 of which.
전치사를 관계사 앞으로 옮길 수 없는 것은?|the problem we looked into|the house I grew up in|the topic she wrote about|the person I spoke to >> look into는 구동사라 into를 떼어 옮기지 않아요.
"흔히 그렇듯"|As is often the case|Which is often the case,|That is often case|What is often the case >> 관계사처럼 쓰는 as.` },
]);
