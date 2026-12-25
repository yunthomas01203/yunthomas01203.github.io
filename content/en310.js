/* 영어 310 — 초급 재설계 ⑤: 시각과 요일 · 달·날짜·서수 · 시간의 전치사 */
LL.replace('en', [
{ id: 'g15', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 139, title: '시각과 요일: It\'s ten thirty. It\'s Monday.', sub: '디지털 방식과 past·to 방식, a.m./p.m., 일주일 일곱 날', body: `
## 이 과에서 할 수 있게 되는 말
- **What time is it? — It's ten thirty.** [잇츠 텐 써r리] — 몇 시예요? — 10시 30분이에요.
- **The meeting starts at a quarter past ten.** — 회의는 10시 15분에 시작해요.
- **What day is it today? — It's Monday.** — 오늘 무슨 요일이에요? — 월요일이에요.

입문 단계에서 It's seven.(7시예요)과 13~100의 숫자를 배웠어요. 이번 과에서는 분까지 넣어 시각을 말하고, 요일 이름을 익혀요. 날짜는 다음 과, '몇 시에·무슨 요일에'처럼 앞에 붙는 전치사는 그다음 과에서 배워요.

## 왜 두 가지 방식일까요
한국어는 '3시 15분'처럼 시와 분을 차례로 말해요. 영어도 이렇게 숫자를 그대로 읽는 **디지털 방식**이 가장 쉽고 흔해요. 그런데 원어민은 '3시 15분 지남, 4시 15분 전'처럼 말하는 **전통 방식**도 자주 써서, 알아듣는 데 꼭 필요해요.

## 규칙 1: 디지털 방식 — 숫자를 그대로
- 3:15 **three fifteen**, 3:30 **three thirty**, 3:45 **three forty-five**
- 정각: 3:00 **three o'clock** [쓰리- 어클락] 또는 그냥 **three**
- 1~9분은 0을 [오우]로: 7:05 **seven oh five**
- 오전은 **a.m.** [에이엠], 오후는 **p.m.** [피-엠]: 2 p.m. 오후 2시. 말로는 in the morning(아침·오전에), in the afternoon(오후에), in the evening(저녁에), at night(밤에)도 써요.
- 정오는 **noon**, 자정은 **midnight**

## 규칙 2: 전통 방식 — past(지나서)와 to(전)
| 시각 | 전통 방식 | 직역 |
| 3:10 | ten past three | 3시에서 10분 지남 |
| 3:15 | a quarter past three | 3시에서 4분의 1 지남 |
| 3:30 | half past three | 3시에서 반 지남 |
| 3:45 | a quarter to four | 4시까지 4분의 1 남음 |
| 3:50 | ten to four | 4시까지 10분 남음 |

- quarter는 4분의 1, 곧 15분이에요.
- 미국에서는 past 대신 **after**, to 대신 **of**를 쓰기도 해요: a quarter after three, ten of four.
- '~시쯤'은 **around**: around seven 7시쯤

## 규칙 3: 일주일 일곱 날
**Monday** 월요일, **Tuesday** 화요일, **Wednesday** 수요일, **Thursday** 목요일, **Friday** 금요일, **Saturday** 토요일, **Sunday** 일요일
- 요일은 이름이라서 언제나 **대문자**로 시작해요.
- **Wednesday**는 d를 소리 내지 않아요 [웬즈데이]. **Tuesday** [투-즈데이]와 **Thursday** [써r즈데이]는 th 소리로 구별해요.
- 주말은 **the weekend**(토·일), 평일은 **weekdays**예요.

## 자주 하는 실수
- 7:05를 seven five로 → **seven oh five**
- a quarter to four를 4시 15분으로 → to는 '~ 전'이라 **3시 45분**이에요.

## 확인 문제
?? 3:45를 전통 방식으로 말하면? :: a quarter to four
?? 7:05를 디지털 방식으로 말하면? :: seven oh five
?? 수요일의 철자와 소리는? :: Wednesday [웬즈데이]. d는 소리 나지 않아요.

## 요약
| 무엇 | 말하기 | 예 |
| 디지털 | 시 + 분 | 3:15 three fifteen |
| 1~9분 | oh + 숫자 | 7:05 seven oh five |
| 지나서 / 전 | past / to | ten past three / ten to four |
| 15분, 30분 | a quarter, half | a quarter past ten, half past six |
| 오전 / 오후 | a.m. / p.m. | 2 p.m. |
| 요일 | 대문자로 시작 | Monday … Sunday |`,
items: `o'clock|~시 정각|It's three o'clock.|3시 정각이에요.
a quarter|15분 (4분의 1시간)|It's a quarter past ten.|10시 15분이에요.
half past|~시 반|It's half past six.|6시 반이에요.
a.m.|오전|I get up at six a.m.|저는 오전 6시에 일어나요.
p.m.|오후|The store closes at nine p.m.|가게는 오후 9시에 닫아요.
noon|정오, 낮 12시|I have lunch at noon.|저는 정오에 점심을 먹어요.
midnight|자정, 밤 12시|It's midnight. Go to bed!|자정이야. 가서 자!
around|~쯤, 대략|Let's meet around seven.|7시쯤 만나요.
Monday|월요일|It's Monday today.|오늘은 월요일이에요.
Tuesday|화요일 [투-즈데이]|I have class on Tuesday.|화요일에 수업이 있어요.
Wednesday|수요일 [웬즈데이]|Is it Wednesday today?|오늘 수요일이에요?
Thursday|목요일 [써r즈데이]|Thursday is a busy day.|목요일은 바쁜 날이에요.
Friday|금요일|See you on Friday!|금요일에 봐요!
Saturday|토요일|I don't work on Saturday.|저는 토요일에는 일 안 해요.
Sunday|일요일|We go to church on Sunday.|우리는 일요일에 교회에 가요.`,
ex: `What time is it? — It's ten thirty.|몇 시예요? — 10시 30분이에요.|디지털 방식
The meeting starts at a quarter past ten.|회의는 10시 15분에 시작해요.|a quarter past = 15분 지나서
It's half past six.|6시 반이에요.|half past = 반 지나서
It's five to nine.|9시 5분 전이에요.|to = ~ 전
The train leaves at seven oh five.|기차는 7시 5분에 떠나요.|1~9분은 oh
Let's meet around seven.|7시쯤 만나요.|Let's + 원형 = ~하자, around = 쯤
I get up at six a.m.|저는 오전 6시에 일어나요.|a.m. = 오전
The store closes at nine p.m.|가게는 오후 9시에 닫아요.|p.m. = 오후
I have lunch at noon.|저는 정오에 점심을 먹어요.|noon = 낮 12시
What day is it today? — It's Monday.|오늘 무슨 요일이에요? — 월요일이에요.|요일 묻기
I don't work on Saturday.|저는 토요일에는 일 안 해요.|요일은 대문자`,
quiz: `"3:45"를 전통 방식으로 말하면?|a quarter to four|a quarter past three|three quarter|half to four >> to = ~ 전. 4시 15분 전이에요.
"6:30"을 전통 방식으로 말하면?|half past six|half to six|six half|half past seven >> half past = 반 지나서.
"7:05"를 디지털 방식으로 말하면?|seven oh five|seven five|five seven|seven and five >> 1~9분은 oh + 숫자.
'7시쯤'|around seven|at seven around|seven around|by seven >> around = ~쯤.
'수요일'은?|Wednesday|Wendsday|Wensday|Wednesdy >> d는 소리 나지 않지만 철자에는 있어요.` },
]);

LL.add('en', [
{ id: 'g15b', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 140, title: '달·날짜·서수: May third, the first day', sub: '순서를 나타내는 수(서수), 날짜와 연도 읽기, 미국식과 영국식', body: `
## 이 과에서 할 수 있게 되는 말
- **My birthday is on May third.** [마이 버r쓰데이 이즈 온 메이 써r드] — 제 생일은 5월 3일이에요.
- **What's the date today? — It's June fifth.** — 오늘 며칠이에요? — 6월 5일이에요.
- **It's the first day of school.** — 개학 첫날이에요.

앞 과에서 시각과 요일을 배웠어요. 이번에는 달 이름과 날짜예요. 영어는 날짜를 '5월 3'이 아니라 '5월 **셋째**'처럼 순서를 나타내는 수로 말해요. 그래서 먼저 그 수를 배워요.

## 왜 '셋째'로 말할까요
한국어는 '3일'처럼 개수를 세는 수를 그대로 써요. 영어는 날짜를 '그달의 몇 번째 날'로 보고, 순서를 나타내는 수(**서수**)를 써요. 서수는 날짜 말고도 '첫째, 둘째, 몇 층'을 말할 때 늘 쓰여요.

## 규칙 1: 서수 만들기 — 대부분 + th
- 1~3만 특별해요: **first** 1st 첫째, **second** 2nd 둘째, **third** 3rd 셋째
- 나머지는 **+th**: fourth 4th, sixth 6th, seventh 7th, tenth 10th
- 철자가 바뀌는 것: **fifth** 5th(five → fif), **eighth** 8th(t 하나), **ninth** 9th(e 없음), **twelfth** 12th(ve → f)
- -ty는 **-tieth**: twentieth 20th, thirtieth 30th
- 21 이상은 끝자리만 서수: twenty-**first** 21st, thirty-**second** 32nd
- 층도 서수예요: the **second floor**. 미국에서는 2층이지만, 영국에서는 1층을 ground floor라고 해서 the second floor가 3층이에요.

## 규칙 2: 달과 날짜
**January** 1월, **February** 2월, **March** 3월, **April** 4월, **May** 5월, **June** 6월, **July** 7월, **August** 8월, **September** 9월, **October** 10월, **November** 11월, **December** 12월
- 달 이름도 대문자로 시작해요.
- 미국식: **May third** (쓸 때는 May 3 또는 5/3). 영국식: **the third of May** (쓸 때는 3 May 또는 3/5).
- 숫자로만 쓴 5/3은 미국에서는 5월 3일, 영국에서는 3월 5일이에요. 헷갈리면 달 이름으로 쓰세요.

## 규칙 3: 연도 읽기
- 1998 → **nineteen ninety-eight** — 두 자리씩 끊어 읽어요.
- 2005 → **two thousand five** (영국에서는 two thousand and five)
- 2026 → **twenty twenty-six**
- '~세기'도 서수: the **twenty-first** century 21세기. the 1800s(the eighteen hundreds)는 1800~1899년, 곧 **19세기**예요.

## 자주 하는 실수
- 날짜에 기수: ✗ May three → ✓ May **third**
- 서수 철자: ✗ fiveth, ✗ nineth → ✓ **fifth**, **ninth**

## 확인 문제
?? '5월 3일'을 미국식으로 말하면? :: May third (쓸 때는 May 3, May 3rd)
?? '열두 번째'를 영어로? :: twelfth
?? 1998년을 읽으면? :: nineteen ninety-eight

## 요약
| 무엇 | 규칙 | 예 |
| 서수 1~3 | 특별한 모양 | first, second, third |
| 그 밖의 서수 | + th | fourth, tenth |
| 철자 주의 | fifth, eighth, ninth, twelfth | |
| 날짜 (미국) | 달 + 서수 | May third |
| 날짜 (영국) | the 서수 of 달 | the third of May |
| 연도 | 두 자리씩 | nineteen ninety-eight |`,
items: `first|첫째, 첫 번째|It's the first day of school.|개학 첫날이에요.
second|둘째, 두 번째|My office is on the second floor.|제 사무실은 2층에 있어요.
third|셋째, 세 번째|My birthday is on May third.|제 생일은 5월 3일이에요.
fifth|다섯째 (철자 주의)|It's June fifth.|6월 5일이에요.
twelfth|열두째 (철자 주의)|It's the twelfth of March.|3월 12일이에요.
twentieth|스무째|It's my twentieth birthday.|제 스무 번째 생일이에요.
January|1월|It's cold in January.|1월에는 추워요.
March|3월|School starts in March.|학교는 3월에 시작해요.
May|5월|My birthday is in May.|제 생일은 5월이에요.
June|6월|It's June fifth.|6월 5일이에요.
August|8월|It's very hot in August.|8월에는 아주 더워요.
December|12월|Christmas is on December twenty-fifth.|크리스마스는 12월 25일이에요.
date|날짜|What's the date today?|오늘 며칠이에요?
century|세기, 100년|We're in the twenty-first century.|우리는 21세기에 살아요.`,
ex: `My birthday is on May third.|제 생일은 5월 3일이에요.|날짜는 서수로
What's the date today? — It's June fifth.|오늘 며칠이에요? — 6월 5일이에요.|날짜 묻기
It's the first day of school.|개학 첫날이에요.|first = 첫째
Christmas is on December twenty-fifth.|크리스마스는 12월 25일이에요.|twenty-fifth = 25번째
My office is on the second floor.|제 사무실은 2층에 있어요.|미국식 2층
She was born in nineteen ninety-eight.|그녀는 1998년에 태어났어요.|was born = 태어났다 (통째로)
It's twenty twenty-six now.|지금은 2026년이에요.|연도는 두 자리씩
We're in the twenty-first century.|우리는 21세기에 살아요.|세기도 서수
School starts in March.|학교는 3월에 시작해요.|달 이름은 대문자`,
quiz: `"the 1800s"는 몇 세기?|19세기|18세기|20세기|17세기 >> 1800~1899년은 19세기예요.
'다섯 번째'는?|fifth|fiveth|fifeth|fivth >> five가 fif로 바뀌어요.
'열두 번째'는?|twelfth|twelveth|twelvth|twelfeth >> ve가 f로 바뀌어요.
'1998년'을 읽으면?|nineteen ninety-eight|one nine nine eight|nineteen nine eight|ninety-eight nineteen >> 연도는 두 자리씩 끊어 읽어요.
'5월 3일'(미국식)|May third|May three|three May|May the three >> 날짜는 서수로 말해요.` },

{ id: 'g4b', lv: 2, t: 'grammar', u: '② 명사와 꾸밈말', o: 141, title: '시간의 전치사: at 7, on Monday, in May', sub: '점·날·기간 — next week 앞에는 없음, for·by·until·in', body: `
## 이 과에서 할 수 있게 되는 말
- **The meeting starts at nine on Monday.** — 회의는 월요일 9시에 시작해요.
- **Please finish it by Friday.** — 금요일까지 끝내 주세요.
- **The bus comes in ten minutes.** — 버스는 10분 뒤에 와요.

장소의 전치사 in, on, at을 배웠고, 바로 앞 두 과에서 시각·요일·날짜를 익혔어요. 시간에도 같은 세 전치사를 쓰는데, 고르는 원리가 장소와 아주 비슷해요.

## 왜 장소와 같을까요
장소에서 at은 한 **지점**, on은 닿아 있는 **면**, in은 둘러싸인 **공간**이었죠. 시간도 똑같이 그려 보세요. 시각은 시계 위의 한 점이라 **at**, 하루는 달력 위의 한 칸이라 **on**, 달·연도·계절은 여러 날을 품은 긴 기간이라 **in**이에요.

## 규칙 1: at · on · in
| 전치사 | 무엇 앞에 | 예 |
| at | 시각, 때의 한 점 | at 7, at noon, at midnight, at night |
| on | 요일, 날짜, 특정한 날 | on Monday, on May 3rd, on my birthday, on Friday morning |
| in | 달, 연도, 계절, 하루 중 때 | in May, in 2026, in summer, in the morning |

- '아침에'는 in the morning인데 '밤에'는 **at night**이에요. 굳어진 표현이니 그대로 외우세요.
- 요일과 아침이 합쳐지면 날이 중심이라 on: **on** Friday morning

## 규칙 2: 전치사를 쓰지 않는 경우
**this, next, last, every** 앞, 그리고 **today, tomorrow, yesterday** 앞에는 전치사를 쓰지 않아요. 이 말들이 이미 '언제'를 정해 주기 때문이에요.
- See you **next week**. (✗ on next week) / I study **every day**. / I'm busy **today**.

## 규칙 3: 기간과 기한 — for, during, by, until, in
- **for** + 기간의 길이: I study **for** two hours every day. 매일 두 시간 동안 공부해요.
- **during** + 어떤 일: Don't use your phone **during** the movie. 영화 보는 동안 휴대폰 쓰지 마세요.
- **by** + 때 = 그때까지 **끝내기**(기한): Please finish it **by** Friday.
- **until** + 때 = 그때까지 **계속**: I work **until** six. 저는 6시까지 일해요.
- **in** + 시간 = 지금부터 그만큼 **뒤에**: The bus comes **in** ten minutes. 10분 뒤에 와요.

## 자주 하는 실수
- next·this 앞에 전치사: ✗ on next Monday → ✓ **next Monday**
- by와 until 섞기: '금요일까지 내세요'는 한 번 끝내는 일이라 **by** Friday, '금요일까지 머물러요'는 계속되는 일이라 **until** Friday.

## 확인 문제
?? See you ___ Friday. 빈칸에? :: on. 요일은 on.
?? '다음 주에 봐요'를 영어로? :: See you next week. 전치사 없이.
?? '6시까지 일해요'(계속)는 by와 until 중? :: until

## 요약
| 무엇 | 전치사 | 예 |
| 시각 | at | at 7, at noon, at night |
| 요일·날짜 | on | on Monday, on May 3rd |
| 달·연도·계절·오전 | in | in May, in 2026, in the morning |
| this·next·last·every | 없음 | next week |
| 기간의 길이 / 어떤 일 동안 | for / during | for two hours / during the movie |
| 기한 / 계속 | by / until | by Friday / until six |
| ~ 뒤에 | in | in ten minutes |`,
items: `at night|밤에|I don't drink coffee at night.|저는 밤에는 커피를 안 마셔요.
in the morning|아침에, 오전에|I exercise in the morning.|저는 아침에 운동해요.
next week|다음 주 (전치사 없이)|See you next week.|다음 주에 봐요.
every|매 ~, ~마다 (전치사 없이)|I go to the gym every Monday.|저는 월요일마다 헬스장에 가요.
for|~ 동안 (기간의 길이)|I study for two hours every day.|저는 매일 두 시간 동안 공부해요.
during|~ 동안 (어떤 일이 벌어지는)|Don't use your phone during the movie.|영화 보는 동안 휴대폰 쓰지 마세요.
by|~까지 (기한, 그때까지 끝내기)|Please finish it by Friday.|금요일까지 끝내 주세요.
until|~까지 (계속)|I work until six.|저는 6시까지 일해요.
in ten minutes|10분 뒤에|The bus comes in ten minutes.|버스는 10분 뒤에 와요.
summer|여름|It's very hot in summer.|여름에는 아주 더워요.
winter|겨울|It snows a lot in winter.|겨울에는 눈이 많이 와요.
meeting|회의|The meeting starts at nine.|회의는 9시에 시작해요.`,
ex: `The meeting starts at nine on Monday morning.|회의는 월요일 아침 9시에 시작해요.|시각 at, 요일 on
See you on Friday!|금요일에 봐요!|요일 → on
My birthday is in May.|제 생일은 5월이에요.|달 → in
I exercise in the morning.|저는 아침에 운동해요.|in the morning
I don't drink coffee at night.|저는 밤에는 커피를 안 마셔요.|at night
See you next week.|다음 주에 봐요.|next 앞에는 전치사 없음
I study for two hours every day.|저는 매일 두 시간 동안 공부해요.|for + 기간
Please finish it by Friday.|금요일까지 끝내 주세요.|by = 기한
I work until six.|저는 6시까지 일해요.|until = 계속
The bus comes in ten minutes.|버스는 10분 뒤에 와요.|in + 시간 = ~ 뒤에
Don't use your phone during the movie.|영화 보는 동안 휴대폰 쓰지 마세요.|during + 어떤 일
It snows a lot in winter.|겨울에는 눈이 많이 와요.|계절 → in`,
quiz: `See you ___ Friday.|on|in|at|to >> 요일은 on.
See you ___ next week.|(전치사 없음)|on|in|at >> next, last, this, every 앞에는 전치사를 쓰지 않아요.
Please finish this ___ 5 p.m. (기한)|by|until|for|during >> 그때까지 끝내는 기한은 by.
I study English ___ an hour every day.|for|during|while|since >> 기간의 길이는 for.
"5월 3일에"|on May 3rd|in May 3rd|at May 3rd|May on 3rd >> 날짜는 on.
'밤에'|at night|in night|on night|in the night time >> at night은 굳어진 표현이에요.` },
]);
