/* 영어 309 — 초급 재설계 ④: 수량 표현 · 형용사와 부사 · 비교급과 최상급 · 장소의 전치사 */
LL.add('en', [
{ id: 'g3b', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 135, title: '얼마나 많이: many, much, a lot of, some, any', sub: '셀 수 있는 것과 없는 것에 맞춰 고르는 수량 표현', body: `
## 이 과에서 할 수 있게 되는 말
- **I have a lot of homework.** [아이 해브 어 랏 어브 호움워r크] — 숙제가 많아요.
- **Do you have any questions?** [두 유 해브 애니 퀘스천즈] — 질문 있어요?
- **I have a few friends in London.** — 런던에 친구가 몇 명 있어요.

앞 과에서 명사를 셀 수 있는 것(가산)과 셀 수 없는 것(불가산)으로 나눴어요. '많은, 조금, 약간' 같은 수량 표현은 이 구별에 따라 골라 써요. 이번 과의 수량 표현만 알면 How many와 How much도 저절로 정리돼요.

## 왜 나눠 쓸까요
한국어 '많은'은 '많은 책'에도 '많은 돈'에도 그대로 써요. 영어는 **개수가 많은 것**(가산 복수)과 **양이 많은 것**(불가산)을 다른 말로 표현해요. 다행히 둘 다에 쓸 수 있는 만능 표현(a lot of, some, any)도 있어요.

## 규칙 1: 많은 — many, much, a lot of
| 표현 | 함께 쓰는 명사 | 예 |
| many | 가산 복수 | many cafés, many friends |
| much | 불가산 | much time, much money |
| a lot of | 둘 다 | a lot of friends, a lot of homework |

- 긍정문에서는 **a lot of**가 가장 자연스러워요. much는 주로 부정문·의문문에 써요: I don't have **much** time. / Do you have **much** money? (I have much money. 는 어색해요.)

## 규칙 2: 조금 있는 — a few, a little
- **a few** + 가산 복수: I have **a few** friends in London. 친구가 몇 명 있어요.
- **a little** + 불가산: I need **a little** sugar. 설탕이 조금 필요해요.
- a를 빼면 뜻이 뒤집혀 '**거의 없는**'이 돼요: I have **few** friends here. 여기엔 친구가 거의 없어요. / We have **little** time. 시간이 거의 없어요.

## 규칙 3: 약간·좀 — some과 any
some과 any는 가산 복수, 불가산 모두에 써요. '정확히 얼마인지 말하지 않는 약간'이에요.
- **긍정문**은 some: I have **some** questions. 질문이 좀 있어요.
- **부정문·의문문**은 any: I don't have **any** money. 돈이 하나도 없어요. / Do you have **any** questions? 질문 있어요?
- **권하거나 부탁할 때**는 의문문이라도 some: **Would you like some** coffee? 커피 좀 드릴까요? (Would you like는 '~ 드릴까요?'라는 통째로 외우는 표현) / Can I have **some** water? 물 좀 주시겠어요?

## 자주 하는 실수
- 셀 수 없는 명사에 many: ✗ many homework → ✓ **a lot of** homework
- 부정문에 some: ✗ I don't have some money. → ✓ I don't have **any** money.

## 확인 문제
?? '돈이 많아요'를 가장 자연스럽게 말하면? :: I have a lot of money.
?? '친구가 몇 명 있어요'를 영어로? :: I have a few friends.
?? Do you have ___ questions? 빈칸에 some과 any 중? :: any. 보통 의문문이니까요.

## 요약
| 뜻 | 가산 복수 | 불가산 | 둘 다 |
| 많은 | many | much (부정·의문) | a lot of |
| 조금 있는 | a few | a little | some |
| 거의 없는 | few | little | |
| 부정·의문의 약간 | | | any |
| 권유·부탁 | | | some (Would you like some…?) |`,
items: `a lot of|많은 (가산·불가산 모두)|I have a lot of homework.|숙제가 많아요.
many|많은 (가산 복수)|There are many cafés on this street.|이 길에는 카페가 많아요.
much|많은 (불가산, 주로 부정·의문)|I don't have much time.|시간이 별로 없어요.
a few|몇몇의, 조금 있는 (가산)|I have a few friends in London.|런던에 친구가 몇 명 있어요.
a little|조금 있는 (불가산)|I need a little sugar.|설탕이 조금 필요해요.
few|거의 없는 (가산)|I have few friends here.|여기엔 친구가 거의 없어요.
little|거의 없는 (불가산)|We have little time.|시간이 거의 없어요.
some|약간의, 좀 (긍정문·권유)|Would you like some coffee?|커피 좀 드릴까요?
any|조금이라도, 하나도 (부정·의문)|Do you have any questions?|질문 있어요?
sugar|설탕|I need a little sugar.|설탕이 조금 필요해요.
experience|경험 (불가산)|She has a lot of experience.|그녀는 경험이 많아요.
would you like|~ 드릴까요?, ~ 하실래요?|Would you like some tea?|차 좀 드릴까요?`,
ex: `I have a lot of homework.|숙제가 많아요.|a lot of + 불가산
I don't have much time, but I have a lot of work.|시간은 별로 없는데 일은 많아요.|부정문 much, 긍정문 a lot of
There are many cafés on this street.|이 길에는 카페가 많아요.|many + 복수
She has a lot of experience in marketing.|그녀는 마케팅 경험이 많아요.|experience는 불가산
I have a few friends in London.|런던에 친구가 몇 명 있어요.|a few = 조금 있다
I have few friends in London.|런던에는 친구가 거의 없어요.|few = 거의 없다
I need a little sugar.|설탕이 조금 필요해요.|a little + 불가산
We have little time.|시간이 거의 없어요.|little = 거의 없다
Would you like some coffee?|커피 좀 드릴까요?|권할 때는 some
Do you have any questions?|질문 있어요?|의문문 any
I don't have any money.|돈이 하나도 없어요.|부정문 any
Can I have some water?|물 좀 주시겠어요?|부탁할 때 some`,
quiz: `I have ___ homework tonight.|a lot of|many|a few|several >> homework는 불가산이라 many, a few를 쓸 수 없어요.
We have ___ milk. Let's buy some.|little|few|a few|many >> 불가산 + 거의 없는 = little.
"I have little money"의 뜻은?|돈이 거의 없다|돈이 조금 있다|돈이 많다|돈이 딱 맞게 있다 >> a little은 '조금 있다', little은 '거의 없다'.
Do you have ___ questions?|any|some of|much|a little >> 의문문에는 any. questions는 복수라 much, a little은 안 돼요.
"커피 좀 드릴까요?"|Would you like some coffee?|Would you like many coffee?|Would you like a few coffee?|Would you like few coffee? >> 권할 때는 some.` },
]);

LL.replace('en', [
{ id: 'g14', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 136, title: '형용사와 부사: a careful driver, drive carefully', sub: '명사를 꾸미는 말과 동사를 꾸미는 말 — -ly, good과 well, look + 형용사', body: `
## 이 과에서 할 수 있게 되는 말
- **She drives very carefully.** [쉬 드라이브즈 베리 케어r펄리] — 그녀는 아주 조심스럽게 운전해요.
- **You look tired.** [유 룩 타이어r드] — 피곤해 보여요.
- **She speaks English really well.** — 그녀는 영어를 정말 잘해요.

입문 때부터 hungry, big, kind 같은 **형용사**를 써 왔어요. 이번 과에서는 형용사가 놓이는 자리를 정리하고, 동사를 꾸미는 **부사**를 만드는 법을 배워요. 빈도 부사(always, never)도 부사의 한 종류였어요.

## 왜 모양을 바꿀까요
한국어는 '빠른 차 / 빨리 달린다'처럼 끝(-ㄴ, -리)을 바꿔 명사를 꾸밀지 동사를 꾸밀지 정해요. 영어는 **형용사 + ly = 부사**가 기본이에요. quick(빠른) → quickly(빨리), careful(조심스러운) → carefully(조심스럽게).
- 형용사: **명사**를 꾸미거나 주어의 상태를 말해요.
- 부사: **동사·형용사·문장**을 꾸며 '어떻게, 얼마나'를 더해요.

## 규칙 1: 형용사의 자리
- 명사 앞: a **beautiful** day, **old** books
- be동사 뒤: The soup is **hot**.
- look(~해 보이다), sound(~하게 들리다), smell(~한 냄새가 나다), taste(~한 맛이 나다), feel(~하게 느껴지다) 뒤: You look **tired**. That sounds **great**! It smells **good**. 이 동사들은 '어떤 상태로 느껴진다'는 뜻이라 부사가 아니라 **형용사**가 와요. (✗ You look happily.)
- 숫자 + 명사가 붙어 다른 명사를 꾸밀 때는 단수형에 붙임표: a **ten-minute** walk 걸어서 10분 거리, a **five-year-old** boy 다섯 살 소년

## 규칙 2: 부사 만들기
| 형용사 끝 | 규칙 | 예 |
| 대부분 | + ly | quick → quickly, careful → carefully, slow → slowly |
| -y | y → ily | easy → easily, happy → happily |
| -le | e → y | simple → simply, gentle → gently |
| -ic | + ally | basic → basically |
| 같은 모양 | 그대로 | fast, hard, late, early |

- **hard**(열심히)에 ly를 붙인 **hardly**는 '거의 ~ 않다'로 뜻이 완전히 달라요. He works **hard**. 그는 열심히 일해요. / He **hardly** works. 그는 거의 일하지 않아요.

## 규칙 3: good과 well
- **good**은 형용사: She's a **good** singer. 그녀는 노래를 잘하는 사람이에요.
- **well**은 부사: She sings **well**. 그녀는 노래를 잘해요.
- 단, 건강을 말할 때 well은 형용사로 '몸이 괜찮은'이라는 뜻이에요: I'm not **well** today. 오늘 몸이 안 좋아요.

## 자주 하는 실수
- ✗ You look happily. → ✓ You look **happy**.
- ✗ She speaks English very good. → ✓ She speaks English very **well**.

## 확인 문제
?? '행복해 보여요'를 영어로? :: You look happy.
?? He hardly works. 의 뜻은? :: 그는 거의 일하지 않는다.
?? good을 부사로 바꾸면? :: well

## 요약
| 무엇 | 규칙 | 예 |
| 형용사 | 명사 앞, be동사 뒤 | a good day / It's hot. |
| look·sound 등 뒤 | 형용사 | You look tired. |
| 부사 | 형용사 + ly | carefully, easily |
| 같은 모양 | fast, hard, late, early | He works hard. |
| 뜻이 다른 것 | hardly = 거의 ~ 않다 | He hardly sleeps. |
| good / well | 형용사 / 부사 | a good singer / sings well |`,
items: `careful|조심스러운|Be careful!|조심해요!
carefully|조심스럽게|She drives very carefully.|그녀는 아주 조심스럽게 운전해요.
quickly|빨리|He eats quickly.|그는 빨리 먹어요.
slowly|천천히|Please speak slowly.|천천히 말해 주세요.
easily|쉽게|She makes friends easily.|그녀는 친구를 쉽게 사귀어요.
hard|열심히; 어려운, 딱딱한|He works hard.|그는 열심히 일해요.
hardly|거의 ~ 않다|He hardly sleeps.|그는 잠을 거의 안 자요.
well|잘; (건강이) 괜찮은|She speaks English really well.|그녀는 영어를 정말 잘해요.
look|~해 보이다|You look tired.|피곤해 보여요.
sound|~하게 들리다|That sounds great!|그거 좋은데요!
smell|~한 냄새가 나다|It smells good.|좋은 냄새가 나요.
early|일찍; 이른|He gets up early.|그는 일찍 일어나요.
walk|걷기, 산책 (명사)|It's a ten-minute walk from here.|여기서 걸어서 10분 거리예요.`,
ex: `You look tired. Are you OK?|피곤해 보여요. 괜찮아요?|look + 형용사
That sounds great!|그거 좋은데요!|sound + 형용사
It smells good.|좋은 냄새가 나요.|smell + 형용사
She drives very carefully.|그녀는 아주 조심스럽게 운전해요.|careful + ly
He works hard, but he hardly sleeps.|그는 열심히 일하지만 잠은 거의 안 자요.|hard / hardly
She speaks English really well.|그녀는 영어를 정말 잘해요.|well = 잘 (부사)
She's a good singer.|그녀는 노래를 잘하는 사람이에요.|good = 형용사
Please speak slowly.|천천히 말해 주세요.|slow + ly
I'm not well today.|오늘 몸이 안 좋아요.|건강의 well
He gets up early.|그는 일찍 일어나요.|early: 형용사와 부사 모양이 같음
It's a ten-minute walk from here.|여기서 걸어서 10분 거리예요.|꾸밀 때는 단수 minute`,
quiz: `"You look ___." (행복해 보여요)|happy|happily|happiness|happier than >> look 뒤에는 형용사.
"He hardly works"의 뜻은?|그는 거의 일하지 않는다|그는 열심히 일한다|그는 힘들게 일한다|그는 단단하게 일한다 >> hardly = 거의 ~ 않다.
"여기서 걸어서 10분 거리예요"|It's a ten-minute walk from here.|It's a ten-minutes walk from here.|It's a ten minute's walks from here.|It's ten-minutes walking from here. >> 꾸미는 자리에서는 단수 minute.
"그녀는 노래를 잘해요"|She sings well.|She sings good.|She sings goodly.|She well sings good. >> 동사를 꾸미는 것은 부사 well.
"careful"의 부사형은?|carefully|carefuly|carefullly|careful >> careful + ly.` },
]);

LL.add('en', [
{ id: 'g14b', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 137, title: '비교하기: bigger than, the biggest', sub: '-er/more, -est/most, 불규칙 better·best, 훨씬 = much', body: `
## 이 과에서 할 수 있게 되는 말
- **Seoul is bigger than Busan.** [서울 이즈 비거r 댄 부산] — 서울은 부산보다 커요.
- **It's the tallest building in the city.** — 그 도시에서 가장 높은 건물이에요.
- **This is much better.** — 이게 훨씬 나아요.

앞 과에서 형용사와 부사를 정리했어요. 이번에는 둘 이상을 비교해 '더 ~한', '가장 ~한'을 말해 봐요. '더'의 모양을 **비교급**, '가장'의 모양을 **최상급**이라고 해요.

## 왜 단어 끝이 바뀔까요
한국어는 '더 크다, 가장 크다'처럼 형용사 앞에 '더, 가장'을 붙여요. 영어는 짧은 형용사는 **끝에 -er, -est**를 붙이고, 긴 형용사는 한국어처럼 앞에 **more, most**를 붙여요. 비교 대상 '~보다'는 **than**으로 형용사 뒤에 와요.

## 규칙 1: 비교급 — A is 비교급 than B
| 형용사 | 규칙 | 비교급 |
| 1음절 | + er | tall → taller, cheap → cheaper |
| -e로 끝남 | + r | large → larger, nice → nicer |
| 짧은 모음 + 자음 하나 | 자음을 겹치고 + er | big → bigger, hot → hotter |
| 자음 + y | y → ier | happy → happier, easy → easier |
| 2음절 이상 (대부분) | more + 원래 모양 | more expensive, more beautiful |

- Seoul is **bigger than** Busan. / This bag is **more expensive than** that one.
- '훨씬 더'는 **much** + 비교급: This is **much** better. (✗ very better)
- than 뒤의 대명사는 말할 때 보통 목적격을 써요: My sister is taller **than me**. (격식 있는 글에서는 than I am)

## 규칙 2: 최상급 — the 최상급 + in/of
- 짧은 형용사: **the** tall**est**, **the** big**gest**, **the** happ**iest**
- 긴 형용사: **the most** expensive, **the most** popular
- 범위는 장소·집단이면 **in**, 셋 이상의 구성원이면 **of**: the tallest building **in** the city / the oldest **of** the three brothers
- 최상급 앞에는 거의 언제나 **the**가 붙어요. 하나뿐인 '가장 ~한 것'이라 서로 어느 것인지 알기 때문이에요.

## 규칙 3: 불규칙 — 따로 외우는 세 짝
| 원래 | 비교급 | 최상급 |
| good / well | better | the best |
| bad | worse | the worst |
| many / much | more | the most |

## 자주 하는 실수
- 두 번 비교: ✗ more bigger → ✓ **bigger** / ✗ the most tallest → ✓ **the tallest**
- very로 강조: ✗ very better → ✓ **much** better

## 확인 문제
?? big의 비교급은? :: bigger (자음 g를 겹쳐요)
?? beautiful의 최상급은? :: the most beautiful
?? '훨씬 낫다'를 영어로? :: much better

## 요약
| 무엇 | 짧은 형용사 | 긴 형용사 |
| 비교급 | -er + than | more ~ than |
| 최상급 | the -est | the most ~ |
| 훨씬 | much + 비교급 | much more ~ |
| 불규칙 | good → better → best | bad → worse → worst |
| 범위 | in + 장소·집단 | of + 구성원 |`,
items: `bigger|더 큰 (big의 비교급)|Seoul is bigger than Busan.|서울은 부산보다 커요.
than|~보다|My sister is taller than me.|우리 언니는 저보다 키가 커요.
the tallest|가장 높은, 가장 키가 큰|It's the tallest building in the city.|그 도시에서 가장 높은 건물이에요.
more expensive|더 비싼|This bag is more expensive than that one.|이 가방이 저것보다 더 비싸요.
the most popular|가장 인기 있는|Which is the most popular?|어느 게 가장 인기 있어요?
better|더 좋은, 더 잘 (good·well의 비교급)|This is much better.|이게 훨씬 나아요.
the best|가장 좋은|You're the best!|당신이 최고예요!
worse|더 나쁜 (bad의 비교급)|The weather is worse today.|오늘 날씨가 더 나빠요.
the worst|가장 나쁜|It's the worst day of the year.|올해 최악의 날이에요.
cheap|싼|This one is cheaper.|이게 더 싸요.
building|건물|It's a very tall building.|아주 높은 건물이에요.
hometown|고향|Seoul is much bigger than my hometown.|서울은 제 고향보다 훨씬 커요.`,
ex: `Seoul is bigger than Busan.|서울은 부산보다 커요.|big → bigger
Seoul is much bigger than my hometown.|서울은 제 고향보다 훨씬 커요.|much + 비교급
My sister is taller than me.|우리 언니는 저보다 키가 커요.|than me
Today is hotter than yesterday.|오늘이 어제보다 더워요.|hot → hotter
This bag is more expensive than that one.|이 가방이 저것보다 더 비싸요.|긴 형용사는 more
This one is cheaper.|이게 더 싸요.|cheap → cheaper
It's the tallest building in the city.|그 도시에서 가장 높은 건물이에요.|the + -est + in
He's the oldest of the three brothers.|그는 삼 형제 중 맏이에요.|of + 구성원
Which is the most popular?|어느 게 가장 인기 있어요?|the most + 긴 형용사
This is much better.|이게 훨씬 나아요.|good → better
The weather is worse today.|오늘 날씨가 더 나빠요.|bad → worse`,
quiz: `"good"의 비교급은?|better|gooder|more good|best >> 불규칙: good → better → best.
"훨씬 더 좋다"|much better|very better|more better|so best >> 비교급을 강조할 때는 much.
"beautiful"의 최상급은?|the most beautiful|the beautifulest|the more beautiful|most beautifuller >> 긴 형용사는 the most.
"서울은 부산보다 커요"|Seoul is bigger than Busan.|Seoul is more big than Busan.|Seoul is bigger that Busan.|Seoul is big than Busan. >> 짧은 형용사 + er + than.
"big"의 비교급은?|bigger|biger|more big|bigest >> 짧은 모음 + 자음 하나는 자음을 겹쳐요.` },
]);

LL.replace('en', [
{ id: 'g4', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 138, title: '장소의 전치사: in, on, at', sub: '안에(in)·표면에(on)·그 지점에(at) — 버스는 on, 택시는 in', body: `
## 이 과에서 할 수 있게 되는 말
- **My keys are on the table.** [마이 키-즈 아r 온 더 테이블] — 열쇠는 탁자 위에 있어요.
- **I'm at the bus stop.** — 저 버스 정류장이에요.
- **She lives in Seoul.** — 그녀는 서울에 살아요.

지금까지 in my bag, at home, from Korea처럼 명사 앞의 짧은 말을 통째로 써 왔어요. 이렇게 명사 앞에 붙어 장소·시간·방향을 나타내는 말을 **전치사**라고 해요. 이번 과에서는 장소를 나타내는 가장 중요한 세 전치사를 정리해요.

## 왜 '~에'가 셋일까요
한국어는 '집에, 탁자에, 서울에'를 모두 '~에' 하나로 말해요. 영어는 그 장소를 **어떻게 보느냐**에 따라 고르고, 한국어 조사와 달리 명사 **앞**에 붙여요.
- 둘러싸인 **공간 안**으로 보면 → **in**
- 닿아 있는 **표면**으로 보면 → **on**
- 지도 위의 **한 지점**으로 보면 → **at**

## 규칙 1: in — 안에
- **in** the room 방 안에, **in** the box 상자 안에, **in** my bag 가방 안에
- 도시·나라처럼 넓은 영역: **in** Seoul, **in** Korea
- **in** the car, **in** a taxi 차·택시 안에 (몸을 숙여 들어가 앉는 작은 탈것)
- **in** bed 침대에 (누워서), **in** the picture 사진 속에

## 규칙 2: on — 표면에 닿아
- **on** the table 탁자 위에, **on** the wall 벽에, **on** the floor 바닥에
- 층: **on** the second floor 2층에
- 방향: **on** the left 왼쪽에, **on** the right 오른쪽에
- **on** the bus, **on** the train, **on** the plane — 일어서서 걸어 다닐 수 있는 큰 탈것

## 규칙 3: at — 그 지점에
- **at** the bus stop 버스 정류장에, **at** the door 문 앞에, **at** the airport 공항에
- 목적이 있는 활동 장소: **at** home 집에, **at** work 직장에, **at** school 학교에, **at** a party 파티에

## 함께 알아 두면 좋은 위치 전치사
**under** 아래에, **next to** 옆에, **in front of** 앞에, **behind** 뒤에, **between** A **and** B A와 B 사이에

## 자주 하는 실수
- 버스·지하철에 in: ✗ I'm in the bus. → ✓ I'm **on** the bus.
- 집에 in: ✗ I'm in home. → ✓ I'm **at** home.

## 확인 문제
?? '저 지금 버스 안이에요'를 영어로? :: I'm on the bus.
?? '그는 집에 있어요'를 영어로? :: He's at home.
?? 벽에 걸린 그림은 in the wall과 on the wall 중? :: on the wall. 벽 표면에 닿아 있으니까요.

## 요약
| 전치사 | 그림 | 예 |
| in | 공간 안, 넓은 지역 | in the room, in Seoul, in a taxi |
| on | 표면, 층, 큰 탈것 | on the table, on the 2nd floor, on the bus |
| at | 한 지점, 활동 장소 | at the bus stop, at home, at work |
| 그 밖 | under, next to, in front of, behind, between | |`,
items: `in|~ 안에, (도시·나라)에|She lives in Seoul.|그녀는 서울에 살아요.
on|~ 위에 (닿아서), (버스·기차)에|My keys are on the table.|열쇠는 탁자 위에 있어요.
at|~ (지점)에|I'm at the bus stop.|저 버스 정류장이에요.
table|탁자, 식탁|My keys are on the table.|열쇠는 탁자 위에 있어요.
wall|벽|There's a picture on the wall.|벽에 그림이 걸려 있어요.
floor|바닥; 층|My office is on the fifth floor.|제 사무실은 5층에 있어요.
under|~ 아래에|The cat is under the bed.|고양이가 침대 밑에 있어요.
next to|~ 옆에|The bank is next to the café.|은행은 카페 옆에 있어요.
in front of|~ 앞에|I'm in front of the station.|저 역 앞이에요.
behind|~ 뒤에|The park is behind the school.|공원은 학교 뒤에 있어요.
between|~ 사이에|It's between the bank and the café.|은행과 카페 사이에 있어요.
at work|직장에 (있는)|I'm at work now.|저 지금 회사예요.
key|열쇠|Where are my keys?|내 열쇠 어디 있지?`,
ex: `My keys are on the table.|열쇠는 탁자 위에 있어요.|표면 → on
I'm at the bus stop.|저 버스 정류장이에요.|지점 → at
She lives in Seoul.|그녀는 서울에 살아요.|도시 → in
My office is on the fifth floor.|제 사무실은 5층에 있어요.|층 → on
I usually read on the train.|저는 보통 기차에서 책을 읽어요.|큰 탈것 → on
Get in the car!|차에 타!|작은 탈것 → in
There's a picture on the wall.|벽에 그림이 걸려 있어요.|벽 표면 → on
The cat is under the bed.|고양이가 침대 밑에 있어요.|under = 아래에
The bank is next to the café.|은행은 카페 옆에 있어요.|next to = 옆에
I'm at work now.|저 지금 회사예요.|at work
He's in his room.|그는 자기 방에 있어요.|공간 안 → in
The pharmacy is on the left.|약국은 왼쪽에 있어요.|방향 → on`,
quiz: `I'm ___ the bus now.|on|in|at|by >> 버스·기차·비행기는 on.
My keys are ___ the table. (탁자 위)|on|in|at|to >> 표면에 닿아 있으면 on.
"그녀는 서울에 살아요"|She lives in Seoul.|She lives on Seoul.|She lives at Seoul.|She lives to Seoul. >> 도시·나라는 in.
"저 지금 집이에요"|I'm at home now.|I'm in home now.|I'm on home now.|I'm to home now. >> at home은 굳어진 표현이에요.
"저 택시 안이에요"|I'm in a taxi.|I'm on a taxi.|I'm at a taxi.|I'm by a taxi. >> 차·택시처럼 작은 탈것은 in.` },
]);
