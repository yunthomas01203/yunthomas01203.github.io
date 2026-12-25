/* 영어 308 — 초급 재설계 ③: 's와 of, these/those · 관사 a와 the · 관사를 쓰지 않을 때 · 셀 수 있는/없는 명사 */
LL.add('en', [
{ id: 'g13b', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 131, title: "'s와 of, these와 those: '~의'와 '이것들·저것들'", sub: "Tom's car, my parents' house, the end of the movie", body: `
## 이 과에서 할 수 있게 되는 말
- **Is this Tom's bag?** [이즈 디스 탐즈 백] — 이거 톰 가방이에요?
- **My parents' house is near the sea.** — 부모님 댁은 바다 근처에 있어요.
- **These shoes are too small.** [디-즈 슈-즈 아r 투- 스몰] — 이 신발은 너무 작아요.

대명사 과에서 my, his, their 같은 '~의' 모양(소유격)을 배웠어요. 그런데 '톰의', '엄마의'처럼 이름이나 명사에는 어떻게 붙일까요? 그리고 앞 과에서 복수형을 배웠으니, this와 that의 복수형도 함께 익혀요.

## 왜 두 가지일까요: 's와 of
한국어는 무엇이든 '~의'를 붙이면 돼요. 영어는 '~의'를 나타내는 방법이 두 가지인데, 대체로 **사람·동물**이면 **'s**, **물건·추상적인 것**이면 **of**를 써요. 순서도 반대예요. 's는 한국어처럼 '주인 → 물건' 순서, of는 '물건 → of → 주인' 순서예요.

## 규칙 1: 사람·동물 + 's
- **Tom's** car 톰의 차, my **mother's** birthday 엄마의 생일, the **dog's** name 그 개의 이름
- -s로 끝나는 복수에는 아포스트로피만: my **parents'** house 부모님의 집, the **students'** books 학생들의 책
- 불규칙 복수에는 's: the **children's** room 아이들 방, **women's** clothes 여성복
- 's 뒤의 명사를 빼면 '~의 것'이 돼요: Whose bag is this? — It's **Jisu's**. 지수 거예요.
- 시간에도 's를 써요: **today's** news 오늘 뉴스, **today's** weather 오늘 날씨

## 규칙 2: 물건·추상적인 것은 of
- the end **of** the movie 영화의 결말, the name **of** this street 이 길의 이름, the capital **of** Korea 한국의 수도
- of 앞의 명사에는 보통 the가 붙어요. the는 다음 과에서 자세히 배워요.

## 규칙 3: this → these, that → those
가까운 것·먼 것을 가리키는 말(**지시어**)도 여럿이면 모양이 바뀌어요. 뒤의 명사와 be동사도 복수로 맞춰요.

| | 가까이 | 멀리 |
| 하나 | this book 이 책 | that car 저 차 |
| 여럿 | **these** books 이 책들 | **those** cars 저 차들 |

- **These are** my friends. 이 사람들은 제 친구들이에요.
- **Those cars are** very expensive. 저 차들은 정말 비싸요.
- these [디-즈]는 끝 e 규칙대로 긴 '이', this [디스]는 짧은 '이'예요.

## 자주 하는 실수
- 부모님 두 분인데 's: ✗ my parent's house (한 분만 뜻함) → ✓ my **parents'** house
- 여럿인데 this: ✗ this shoes → ✓ **these** shoes

## 확인 문제
?? '톰의 차'를 영어로? :: Tom's car
?? '부모님의 집'을 영어로? :: my parents' house
?? this book을 여럿으로 바꾸면? :: these books

## 요약
| 무엇 | 규칙 | 예 |
| 사람·동물의 | 명사 + 's | Tom's car |
| -s 복수의 | 명사 + ' | my parents' house |
| 불규칙 복수의 | 명사 + 's | the children's room |
| 물건·추상의 | the + 명사 + of + 명사 | the end of the movie |
| 이것들 | these + 복수 | these shoes |
| 저것들 | those + 복수 | those cars |`,
items: `these|이것들, 이 (+ 복수)|These shoes are too small.|이 신발은 너무 작아요.
those|저것들, 저 (+ 복수)|Those cars are very expensive.|저 차들은 정말 비싸요.
of|~의 (물건·추상)|I don't like the end of the movie.|저는 그 영화 결말이 마음에 안 들어요.
end|끝, 결말|the end of the movie|영화의 결말
birthday|생일|It's my mother's birthday today.|오늘은 엄마 생신이에요.
shoes|신발 (보통 복수)|These shoes are new.|이 신발은 새것이에요.
sea|바다|My parents' house is near the sea.|부모님 댁은 바다 근처에 있어요.
street|거리, 길|What's the name of this street?|이 길 이름이 뭐예요?
capital|수도|What's the capital of Korea?|한국의 수도는 어디예요?
expensive|비싼|Those cars are very expensive.|저 차들은 정말 비싸요.`,
ex: `Is this Tom's bag?|이거 톰 가방이에요?|이름 + 's
It's my mother's birthday today.|오늘은 엄마 생신이에요.|mother's = 엄마의
My parents' house is near the sea.|부모님 댁은 바다 근처에 있어요.|-s로 끝나는 복수는 '만
The children's room is upstairs.|아이들 방은 위층에 있어요.|불규칙 복수 + 's
I don't like the end of the movie.|저는 그 영화 결말이 마음에 안 들어요.|물건·작품은 of
What's the name of this street?|이 길 이름이 뭐예요?|the name of ~
Today's weather is great.|오늘 날씨 정말 좋아요.|시간 + 's
Whose bag is this? — It's Jisu's.|이거 누구 가방이에요? — 지수 거예요.|'s = ~의 것
These shoes are too small.|이 신발은 너무 작아요.|these + 복수 + are
These are my friends from university.|이 사람들은 대학 친구들이에요.|these = 이 사람들
Those cars are very expensive.|저 차들은 정말 비싸요.|those + 복수`,
quiz: `"부모님의 집"|my parents' house|my parent's house|my parents's house|my parents house's >> 두 분이면 parents, -s 복수 뒤에는 '만 붙여요.
"톰의 차"|Tom's car|Toms car|car Tom|Tom's of car >> 사람 + 's + 물건.
"이 신발" (한 켤레, 여러 짝)|these shoes|this shoes|these shoe|this shoe's >> 여럿이면 these + 복수.
"영화의 결말"|the end of the movie|the movie of end|the end's movie|end movie of the >> 물건·작품의 '~의'는 보통 of.
"These ___ my friends."|are|is|am|be >> these는 여럿이라 are.` },
]);

LL.replace('en', [
{ id: 'g2', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 132, title: '관사 ① a와 the: 처음 말할 때와 서로 알 때', sub: "a/an은 '어떤 하나', the는 '바로 그것' — 한국어에 없는 표시", body: `
## 이 과에서 할 수 있게 되는 말
- **I have a dog and a cat. The dog is big.** — 개 한 마리와 고양이 한 마리가 있어요. 그 개는 커요.
- **Open the window, please.** — 창문 좀 열어 주세요.
- **She's an engineer.** [쉬즈 언 엔지니어r] — 그녀는 엔지니어예요.

입문 단계에서 직업 앞에 a를 붙였고(I'm a student), the는 '서로 아는 것' 앞에 붙인다고만 하고 넘어갔어요. 이번 과에서 둘의 차이를 정확히 배워요. 이렇게 명사 앞에 붙는 a, an, the를 **관사**라고 해요.

## 왜 어려울까요: 한국어에는 없는 표시예요
한국어는 '개가 있어요'라고만 해도 충분하지만, 영어는 셀 수 있는 명사 하나를 말할 때 거의 언제나 앞에 무언가를 붙여야 해요(a, the, my, this 등). a와 the를 고르는 기준은 하나예요. **듣는 사람이 어느 것인지 아는가?**
- 모른다 → **a / an**: '어떤 하나'
- 안다 → **the**: '바로 그것'

## 규칙 1: a / an — 듣는 사람이 아직 모르는 하나
- 처음 말할 때: I have **a** dog. 저는 개가 한 마리 있어요.
- 여럿 중 아무거나 하나: I need **an** umbrella. 우산이 하나 필요해요.
- 직업·종류: She's **a** doctor. / It's **a** pen.
- **an**은 뒤 단어가 **모음 소리**로 시작할 때: **an** apple, **an** egg, **an** engineer, **an** hour(h가 소리 나지 않아서)
- 기준은 철자가 아니라 **소리**예요: **a** university [어 유-니버r시티] — u로 시작하지만 소리가 [유]라서 a

## 규칙 2: the — 서로 어느 것인지 아는 것
- 앞에서 이미 말한 것: I have a dog. **The** dog is big. 그 개는 커요.
- 상황상 어느 것인지 뻔한 것: Open **the** window, please. (이 방의 그 창문) / Where's **the** restroom?
- 세상에 하나뿐인 것: **the** sun 해, **the** moon 달
- 뒤에서 '어느 것'인지 정해 줄 때: **the** capital of Korea 한국의 수도, **the** end of the movie

## 규칙 3: the의 두 가지 소리
- 자음 소리 앞에서는 약하게 [더]: the dog [더 도-그]
- 모음 소리 앞에서는 [디]: the apple [디 애플], the end [디 엔드]

## 자주 하는 실수
- 직업 앞의 a 빼먹기: ✗ She's doctor. → ✓ She's **a** doctor. 한국인이 가장 자주 하는 실수예요.
- 철자만 보고 an: ✗ an university → ✓ **a** university / ✗ a hour → ✓ **an** hour

## 확인 문제
?? She's ___ honest person. 빈칸에 a와 an 중 무엇? :: an. honest의 h는 소리 나지 않아서 모음 소리로 시작해요.
?? 처음 말한 a dog을 두 번째로 말할 때는? :: the dog
?? the sun에 the를 쓰는 이유는? :: 세상에 하나뿐이라 누구나 어느 것인지 알기 때문이에요.

## 요약
| 관사 | 언제 | 예 |
| a | 처음 말하는 하나, 직업 (자음 소리 앞) | a dog, a doctor, a university |
| an | 위와 같음 (모음 소리 앞) | an apple, an hour |
| the | 서로 아는 것, 앞에서 말한 것 | the dog, the window |
| the | 하나뿐인 것, 뒤에서 정해 주는 것 | the sun, the capital of Korea |
| the 소리 | 자음 앞 [더], 모음 앞 [디] | the end [디 엔드] |`,
items: `a|어떤 하나의 (자음 소리 앞)|I have a dog.|저는 개가 한 마리 있어요.
an|어떤 하나의 (모음 소리 앞)|I need an umbrella.|우산이 하나 필요해요.
the|그, 바로 그 (서로 아는 것)|The dog is very big.|그 개는 아주 커요.
umbrella|우산|I need an umbrella.|우산이 하나 필요해요.
engineer|엔지니어, 기술자|She's an engineer.|그녀는 엔지니어예요.
honest|정직한 (h는 소리 없음)|He's an honest man.|그는 정직한 사람이에요.
window|창문|Open the window, please.|창문 좀 열어 주세요.
sun|해, 태양|The sun is very hot today.|오늘 햇볕이 정말 뜨거워요.
university|대학교|He's a university student.|그는 대학생이에요.
salt|소금|Pass me the salt, please.|소금 좀 건네주세요.`,
ex: `I have a dog and a cat. The dog is big.|개 한 마리와 고양이 한 마리가 있어요. 그 개는 커요.|처음은 a, 다시 말할 때는 the
I have a new laptop. The laptop is very light.|새 노트북이 있어요. 그 노트북은 아주 가벼워요.|a → the
She's an engineer at a tech company.|그녀는 기술 회사의 엔지니어예요.|모음 소리 앞 an
Pass me the salt, please.|소금 좀 건네주세요.|식탁 위의 그 소금
Open the window, please.|창문 좀 열어 주세요.|이 방의 그 창문
The sun is very hot today.|오늘 햇볕이 정말 뜨거워요.|하나뿐인 것
I need an umbrella.|우산이 하나 필요해요.|아무 우산이나 하나
It takes an hour.|한 시간 걸려요.|hour의 h는 소리 없음 → an
He's a university student.|그는 대학생이에요.|university는 [유] 소리 → a
What's the capital of Korea? — Seoul.|한국의 수도는 어디예요? — 서울이요.|of로 정해 주면 the`,
quiz: `She is ___ honest person.|an|a|the|(관사 없음) >> honest의 h는 묵음이라 모음 소리로 시작해요.
___ sun is very hot today.|The|A|An|(관사 없음) >> 세상에 하나뿐인 것에는 the.
I have a dog. ___ dog is very big.|The|A|An|(관사 없음) >> 앞에서 말한 그 개 → the.
(처음 소개하며) 그는 대학생이에요: He's ___ university student.|a|an|the|(관사 없음) >> university는 [유] 소리로 시작해서 a.
"그녀는 의사예요"|She's a doctor.|She's doctor.|She's the doctor a.|She's an doctor. >> 직업 앞에는 a.` },
]);

LL.add('en', [
{ id: 'g2b', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 133, title: '관사 ② 관사를 쓰지 않을 때', sub: '일반적인 것 · 식사·운동·언어 · go to school · 이름 앞의 the', body: `
## 이 과에서 할 수 있게 되는 말
- **I like music.** — 저는 음악을 좋아해요. (✗ the music)
- **I have breakfast at seven.** — 저는 7시에 아침을 먹어요.
- **He goes to work by bus.** — 그는 버스로 출근해요.

앞 과에서 '처음 말하는 하나'에는 a, '서로 아는 것'에는 the를 쓴다고 배웠어요. 이번에는 반대로 **아무 관사도 쓰지 않는** 경우를 배워요. 여기서 한국인이 the를 너무 많이 붙이는 실수가 자주 생겨요.

## 왜 관사가 없을까요
a는 '하나', the는 '바로 그것'을 가리켜요. 그런데 '음악이라는 것 전반', '개라는 동물 전체'처럼 **특정한 하나도, 특정한 그것도 아닌 것**을 말할 때는 가리킬 대상이 없어서 관사를 붙이지 않아요. 또 식사·운동처럼 오래 굳어진 표현에서도 관사가 빠져요.

## 규칙 1: '~라는 것 전반'을 말할 때
- 셀 수 있는 명사는 **복수형**으로: **Dogs** are loyal. 개는 충성스러워요. / I like **cats**.
- 셀 수 없는 명사는 **그대로**: I like **music**. / **Life** is short. 인생은 짧아요. (✗ The life is short.)
- 비교해 보세요: I love **coffee**, but **the coffee** here is terrible. 저는 커피를 좋아하지만 여기 커피는 형편없어요. 앞은 커피 전반, 뒤는 '여기 이 커피'라서 the예요.

## 규칙 2: 굳어진 표현
- 식사: have **breakfast** / **lunch** / **dinner** 아침·점심·저녁을 먹다
- 운동: play **soccer**, play **tennis** (악기는 the: play **the** piano. 미국에서는 play piano라고도 해요.)
- 언어·과목: speak **English**, study **history**
- by + 교통수단: by **bus**, by **car**, by **subway**
- 장소의 원래 목적으로 갈 때: go to **school**(공부하러), go to **work**(일하러), go to **bed**(자러), at **home**
- 건물 자체에 볼일이 있으면 the: My mom goes to **the school** to meet my teacher. 엄마가 선생님을 만나러 학교에 가요. (to meet은 '만나러'라는 뜻으로, 중급 단계에서 배워요.)

## 규칙 3: 이름 앞 — 대부분 없고, 몇몇만 the
- 사람·나라·도시·산 이름에는 관사가 없어요: **Korea**, **Seoul**, **Minjun**, **Mount Halla** 한라산
- the가 붙는 이름: 여러 주·섬이 모인 나라 **the United States**, **the UK**, **the Philippines**, **the Netherlands** / 강과 바다 **the Han River**, **the Pacific** 태평양

## 자주 하는 실수
- 일반적인 뜻에 the: ✗ I like the music. (어떤 특정한 음악?) → ✓ I like **music**.
- 굳어진 표현에 the: ✗ I go to the school by the bus. → ✓ I go to **school** by **bus**.

## 확인 문제
?? I have ___ breakfast at seven. 빈칸에 들어갈 관사는? :: 없어요. 식사 이름에는 관사를 쓰지 않아요.
?? He lives in ___ Netherlands. :: the. 여러 지역이 모인 나라 이름에는 the.
?? '인생은 짧아요'를 영어로? :: Life is short.

## 요약
| 경우 | 관사 | 예 |
| ~라는 것 전반 | 없음 (복수형 / 불가산 그대로) | Dogs are loyal. I like music. |
| 식사·운동·언어 | 없음 | have lunch, play tennis, speak English |
| by + 교통수단 | 없음 | by bus |
| 원래 목적의 장소 | 없음 | go to school, go to bed, at home |
| 악기 | the (미국은 생략도) | play the piano |
| 대부분의 이름 | 없음 | Korea, Seoul |
| 모인 나라·강·바다 | the | the United States, the Han River |`,
items: `music|음악|I like music.|저는 음악을 좋아해요.
life|삶, 인생|Life is short.|인생은 짧아요.
loyal|충성스러운|Dogs are loyal.|개는 충성스러워요.
lunch|점심|I have lunch at noon.|저는 정오에 점심을 먹어요.
dinner|저녁 식사|We have dinner at seven.|우리는 7시에 저녁을 먹어요.
soccer|축구|Do you play soccer?|축구 해요?
piano|피아노|She plays the piano.|그녀는 피아노를 쳐요.
history|역사|I study history.|저는 역사를 공부해요.
subway|지하철|I go to work by subway.|저는 지하철로 출근해요.
go to bed|자러 가다, 자다|I go to bed at eleven.|저는 11시에 자요.
river|강|The Han River is beautiful at night.|한강은 밤에 아름다워요.
country|나라|The United States is a big country.|미국은 큰 나라예요.`,
ex: `I like music.|저는 음악을 좋아해요.|음악 전반: 관사 없음
Dogs are loyal.|개는 충성스러워요.|개라는 동물 전반: 복수형
Life is short.|인생은 짧아요.|✗ The life is short.
I love coffee, but the coffee here is terrible.|저는 커피를 좋아하지만 여기 커피는 형편없어요.|전반 vs 이 커피
I have breakfast at seven.|저는 7시에 아침을 먹어요.|식사: 관사 없음
He goes to work by bus.|그는 버스로 출근해요.|go to work, by bus
Do you play tennis?|테니스 쳐요?|운동: 관사 없음
She plays the piano.|그녀는 피아노를 쳐요.|악기: the
I speak English and Korean.|저는 영어와 한국어를 해요.|언어: 관사 없음
I'm at home now.|지금 집이에요.|at home
The United States is a big country.|미국은 큰 나라예요.|모인 나라 이름: the
The Han River is beautiful at night.|한강은 밤에 아름다워요.|강 이름: the`,
quiz: `I usually have ___ breakfast at seven.|(관사 없음)|a|the|an >> 식사 이름에는 관사를 쓰지 않아요.
I like ___ music. (음악 전반)|(관사 없음)|the|a|an >> 일반적인 뜻의 셀 수 없는 명사는 관사 없이.
He lives in ___ Netherlands.|the|a|(관사 없음)|an >> 여러 지역이 모인 나라 이름에는 the.
"인생은 짧아요"|Life is short.|The life is short.|A life is short.|Lives is short. >> 일반적인 뜻에는 관사를 쓰지 않아요.
"그는 버스로 학교에 다녀요"|He goes to school by bus.|He goes to the school by the bus.|He goes to a school by a bus.|He goes school by the bus. >> 원래 목적의 school, by + 교통수단에는 관사 없음.` },
]);

LL.replace('en', [
{ id: 'g3', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 134, title: '셀 수 있는 명사와 셀 수 없는 명사', sub: 'a book·two books / water·money·information — informations ✗', body: `
## 이 과에서 할 수 있게 되는 말
- **I need more information.** [아이 니-드 모어r 인포r메이션] — 정보가 더 필요해요. (✗ informations)
- **Two cups of coffee, please.** — 커피 두 잔 주세요.
- **That's good advice.** — 좋은 조언이네요. (✗ a good advice)

복수형 과에서 셀 수 있는 명사가 둘 이상이면 -s를 붙인다고 배웠어요. 그리고 관사 과에서 '하나'에는 a를 붙였죠. 그런데 영어에는 **하나, 둘로 세지 않는** 명사가 있고, 이런 명사에는 a도 -s도 붙지 않아요. 이번 과는 그 구별을 배워요.

## 왜 나눌까요: 영어는 '덩어리'를 세지 않아요
한국어는 '정보 하나, 조언 두 개'처럼 거의 무엇이든 셀 수 있게 말해요. 영어는 명사를 두 무리로 나눠요.
- **가산 명사**: 하나하나 떨어져 있어서 셀 수 있는 것. a book, two books, a chair
- **불가산 명사**: 물·돈처럼 덩어리이거나, 정보·조언처럼 모양이 없거나, 가구처럼 여러 종류를 묶어 부르는 것. water, money, information, advice, furniture

불가산 명사에는 세 가지 특징이 있어요. **a/an을 붙이지 않고**, **복수형이 없고**, 동사는 **단수(is)**로 맞춰요.

## 규칙 1: 한국인이 자주 복수로 만드는 불가산 명사
- **information** 정보, **advice** 조언, **homework** 숙제, **furniture** 가구, **luggage / baggage** 짐, **money** 돈, **weather** 날씨, **work** 일
- **news** 소식은 -s로 끝나지만 단수예요: The news **is** good. 좋은 소식이에요.
- ✗ informations, ✗ advices, ✗ homeworks, ✗ a furniture

## 규칙 2: 셀 때는 '단위'를 앞에
불가산 명사를 세고 싶을 때는 단위가 되는 셀 수 있는 명사를 앞에 세우고 of로 이어요. 그러면 단위 쪽에 a나 -s를 붙여요.
- **a cup of** coffee 커피 한 잔, **two cups of** coffee 커피 두 잔
- **a glass of** water 물 한 잔(유리잔), **a bottle of** water 물 한 병
- **a piece of** cake 케이크 한 조각, **a piece of** advice 조언 하나, **two pieces of** furniture 가구 두 점

## 규칙 3: 같은 단어도 뜻에 따라 달라져요
- **chicken**: 닭고기(먹는 것)는 불가산 — I like **chicken**. / 살아 있는 닭 한 마리는 가산 — We have **a chicken** and two ducks.
- **coffee**: 음료로서의 커피는 불가산 — I like **coffee**. / 카페에서 '한 잔'을 주문할 때는 **a coffee**, **two coffees**라고도 해요.

## 자주 하는 실수
- ✗ Thank you for the informations. → ✓ Thank you for the **information**.
- ✗ She gave me an advice. → ✓ She gave me **some advice** / **a piece of advice**. (some은 다음 과에서 배워요.)

## 확인 문제
?? information의 복수형은? :: 없어요. 불가산 명사라서 복수형이 없어요.
?? '조언 하나'를 영어로? :: a piece of advice
?? The news ___ good. 빈칸에 is와 are 중? :: is. news는 단수로 취급해요.

## 요약
| 무엇 | 가산 명사 | 불가산 명사 |
| 예 | book, chair, apple | water, money, information, advice |
| a/an | 붙임 (a book) | 안 붙임 |
| 복수형 | 있음 (books) | 없음 |
| 동사 | 하나 is, 여럿 are | 늘 is |
| 셀 때 | 그냥 숫자 | a cup of, a piece of + 명사 |`,
items: `information|정보 (불가산)|I need more information.|정보가 더 필요해요.
advice|조언 (불가산)|That's good advice.|좋은 조언이네요.
homework|숙제 (불가산)|I have homework tonight.|오늘 밤 숙제가 있어요.
furniture|가구 (불가산)|We need new furniture.|새 가구가 필요해요.
luggage|짐, 수하물 (불가산)|How much luggage do you have?|짐이 얼마나 돼요?
news|소식, 뉴스 (단수 취급)|The news is good.|좋은 소식이에요.
money|돈 (불가산)|Money isn't everything.|돈이 전부는 아니에요.
weather|날씨 (불가산)|The weather is nice today.|오늘 날씨가 좋아요.
a cup of|한 잔의 (따뜻한 음료)|Two cups of coffee, please.|커피 두 잔 주세요.
a glass of|한 잔의 (유리잔)|A glass of water, please.|물 한 잔 주세요.
a bottle of|한 병의|I need a bottle of water.|물 한 병이 필요해요.
a piece of|한 조각의, 하나의|Here's a piece of advice.|조언 하나 할게요.
chicken|닭고기 (불가산); 닭 (가산)|I like chicken.|저는 닭고기를 좋아해요.`,
ex: `I need more information about the course.|그 과정에 대한 정보가 더 필요해요.|information: 복수형 없음
Thank you for the information.|정보 고마워요.|✗ informations
That's good advice.|좋은 조언이네요.|✗ a good advice
I have homework tonight.|오늘 밤 숙제가 있어요.|✗ a homework, ✗ homeworks
The news is good.|좋은 소식이에요.|news는 단수 취급
Two cups of coffee, please.|커피 두 잔 주세요.|단위 + of
A glass of water, please.|물 한 잔 주세요.|a glass of
We need two pieces of furniture.|가구 두 점이 필요해요.|a piece of → two pieces of
I like chicken.|저는 닭고기를 좋아해요.|먹는 닭고기: 불가산
Money isn't everything.|돈이 전부는 아니에요.|불가산 → is
How much money do you have?|돈 얼마나 있어요?|불가산의 양 → how much`,
quiz: `Thank you for the ___.|information|informations|an information|informationes >> information은 불가산이라 복수형이 없어요.
Here's ___.|a piece of advice|an advice|advices|a advices >> advice는 a piece of로 세요.
"물 한 잔 주세요"|A glass of water, please.|A water glass, please.|One waters, please.|A glass water, please. >> 단위 + of + 불가산 명사.
"The news ___ good."|is|are|be|am >> news는 -s로 끝나도 단수예요.
'숙제'를 바르게 쓴 것은?|I have homework.|I have a homework.|I have homeworks.|I have two homeworks. >> homework는 불가산이에요.` },
]);
