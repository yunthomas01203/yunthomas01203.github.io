/* 영어 316 — 초급 재설계 ⑪: 헷갈리는 동사 c1을 넷으로 나눔 + lv2 단원 번호 정리 */
LL.replace('en', [
{ id: 'c1', lv: 2, t: 'confuse', u: '⑤ 어휘', o: 310, title: '헷갈리는 동사 ① 말하다 넷, 하다 둘', sub: 'say·tell·speak·talk / make·do — 뒤에 무엇이 오는지로 구별', body: `
## 이 과에서 할 수 있게 되는 말
- **He told me the truth.** — 그는 나에게 사실을 말했어요.
- **Can I speak to Mr. Kim, please?** — 김 선생님과 통화할 수 있을까요?
- **I made a mistake, but I did my best.** — 실수는 했지만 최선을 다했어요.

문법 단원을 모두 마쳤어요. 이제 문법은 맞는데 단어 선택이 어색해지는 곳을 다듬어요. 첫 과는 한국어 '말하다' 하나에 대응하는 영어 동사 넷과, '하다' 하나에 대응하는 둘이에요.

## 왜 헷갈릴까요
한국어 '말하다'는 '안녕이라고 말하다, 그에게 말하다, 영어를 말하다, 그와 말하다'에 모두 써요. 영어는 **뒤에 무엇이 오는지**에 따라 동사가 달라요. 말의 내용이 오는지, 듣는 사람이 오는지, 언어가 오는지를 보면 구별돼요. '하다'도 마찬가지로 '만들어 내는 일'인지 '해치우는 일'인지에 따라 make와 do로 나뉘어요.

## 규칙 1: say와 tell — 내용이냐, 사람이냐
- **say + 말의 내용**: say hello, say yes, say something. 사람을 넣으려면 **say to + 사람**: He said nothing **to me**.
- **tell + 사람 + 내용**: tell **me** the truth, tell **him** a story. tell 뒤에는 듣는 사람이 바로 와요.
- tell과 짝을 이루는 굳어진 말: tell a story 이야기를 들려주다, tell a lie 거짓말하다, tell the truth 사실을 말하다
- ✗ He said me. / ✗ He told to me. → ✓ He **told me**. / He **said to me**.

## 규칙 2: speak와 talk — 언어·공식이냐, 대화냐
- **speak**: 언어를 할 줄 알다, 공식적으로 말하다, 전화로 누구를 바꿔 달라고 할 때. **Do you speak English?** / **Can I speak to Mr. Kim?**
- **talk**: 서로 주고받는 대화. **talk to / with** 사람 **about** 내용. We **talked about** the movie for hours.

## 규칙 3: make와 do — 만들어 내느냐, 해치우느냐
- **make**: 없던 것이 생겨나는 일. make a cake, make **a mistake** 실수하다, make **a decision** 결정하다, make **money** 돈을 벌다, make **friends** 친구를 사귀다, make **noise** 시끄럽게 하다, make **a reservation** 예약하다
- **do**: 해야 할 일·작업을 해치우는 일. do **homework**, do **the dishes** 설거지하다, do **the laundry** 빨래하다, do **exercise** 운동하다, do **your best** 최선을 다하다, do **someone a favor** 부탁을 들어주다
- 짝이 정해진 표현이 많으니 덩어리로 외우세요.

## 자주 하는 실수
- ✗ make homework → ✓ **do** homework / ✗ do a mistake → ✓ **make** a mistake
- ✗ Please say me. → ✓ Please **tell me**.

## 확인 문제
?? '그녀가 나에게 비밀을 말해 줬어요'를 영어로? :: She told me a secret.
?? '설거지하다'를 영어로? :: do the dishes
?? '결정하다'를 영어로? :: make a decision

## 요약
| 동사 | 뒤에 오는 것 | 예 |
| say | 말의 내용 (사람은 to) | say hello, say to me |
| tell | 사람 + 내용 | tell me the truth |
| speak | 언어, 공식적 말, 전화 | speak English |
| talk | 대화 (to/with 사람, about 내용) | talk about the movie |
| make | 만들어 내는 것 | make a mistake, make a decision |
| do | 해치우는 일 | do homework, do the dishes |`,
items: `say|(내용을) 말하다|Say hello to your mom.|어머니께 안부 전해 줘요.
tell|(사람에게) 말해 주다|Tell me about your weekend.|주말 얘기 좀 해 줘요.
speak|(언어를) 하다, (공식적으로) 말하다|Do you speak English?|영어 할 줄 알아요?
talk|이야기하다, 대화하다|We talked about the movie for hours.|우리는 그 영화에 대해 몇 시간이나 얘기했어요.
truth|사실, 진실|He told me the truth.|그는 나에게 사실을 말했어요.
lie|거짓말|Don't tell a lie.|거짓말하지 마.
mistake|실수|I made a mistake on the test.|시험에서 실수를 했어요.
decision|결정|I need to make a decision.|결정을 내려야 해요.
favor|부탁, 호의|Could you do me a favor?|부탁 하나 들어줄 수 있어요?
the dishes|설거지 (할 그릇)|I do the dishes every night.|저는 매일 밤 설거지를 해요.
the laundry|빨래|I do the laundry on Sundays.|저는 일요일마다 빨래를 해요.
make money|돈을 벌다|He makes a lot of money.|그는 돈을 많이 벌어요.
do your best|최선을 다하다|Just do your best.|그냥 최선을 다해요.`,
ex: `She told me that she was leaving.|그녀는 떠난다고 나에게 말했어요.|tell + 사람 + 내용
He said nothing to me about it.|그는 그것에 대해 나에게 아무 말도 하지 않았어요.|say + 내용 + to 사람
Say hello to your mom.|어머니께 안부 전해 줘요.|say hello
Can I speak to Mr. Kim, please?|김 선생님과 통화할 수 있을까요?|전화에서 speak to
Do you speak English?|영어 할 줄 알아요?|언어 → speak
We talked about the movie for hours.|우리는 그 영화에 대해 몇 시간이나 얘기했어요.|talk about
I made a mistake on the test.|시험에서 실수를 했어요.|make a mistake
I need to make a decision.|결정을 내려야 해요.|make a decision
Could you do me a favor?|부탁 하나 들어줄 수 있어요?|do someone a favor
I do the dishes every night.|저는 매일 밤 설거지를 해요.|do the dishes
I did my homework before dinner.|저녁 먹기 전에 숙제를 했어요.|do homework`,
quiz: `He ___ me the truth.|told|said|spoke|talked >> tell + 사람 + 내용.
I need to ___ a decision.|make|do|take a|have do >> make a decision.
I ___ my homework before dinner.|did|made|played|worked >> do homework.
"그는 나에게 아무 말도 하지 않았어요"|He said nothing to me.|He said me nothing.|He spoke me nothing.|He talked me nothing. >> say 뒤에 사람을 넣으려면 to.
"영어 할 줄 알아요?"|Do you speak English?|Do you talk English?|Do you say English?|Do you tell English? >> 언어는 speak.` },
]);

LL.add('en', [
{ id: 'c1b', lv: 2, t: 'confuse', u: '⑤ 어휘', o: 311, title: '헷갈리는 동사 ② 보다·듣다, 오다·가다', sub: 'see·look·watch, hear·listen / come·go, bring·take — 저절로냐 일부러냐, 누구 쪽이냐', body: `
## 이 과에서 할 수 있게 되는 말
- **Look at this picture!** — 이 사진 좀 봐요!
- **Dinner's ready! — I'm coming!** — 저녁 다 됐어! — 가요!
- **Bring your friends!** — 친구들도 데려와요!

앞 과에서 '말하다'와 '하다'를 나눴어요. 이번에는 '보다·듣다'와 '오다·가다'예요. 한국어로는 같은 말인데, 영어는 **일부러 하는지**, 그리고 **누구 쪽으로 움직이는지**를 따져요.

## 왜 다를까요
한국어 '보다'는 눈에 들어오는 것도, 일부러 쳐다보는 것도, TV를 지켜보는 것도 다 '보다'예요. 영어는 이 셋을 나눠요. '가다·오다'도 한국어는 말하는 '나'를 기준으로 하지만, 영어는 **듣는 사람 쪽으로 가는 것**도 come이라고 해요. 그래서 엄마가 부를 때 '가요!'는 I'm coming!이 돼요.

## 규칙 1: 보다와 듣다 — 저절로, 일부러, 지켜보기
| 뜻 | 보다 | 듣다 |
| 저절로 눈·귀에 들어옴 | **see** | **hear** |
| 일부러 주의를 기울임 | **look at** | **listen to** |
| 움직이는 것을 한동안 지켜봄 | **watch** (TV, 경기) | |

- I can't **see** anything. 아무것도 안 보여요. / Did you **hear** that? 방금 그 소리 들었어요?
- **Look at** this picture. / **Listen to** this song. — at, to를 빼먹지 마세요.
- I **watched** the game on TV. 영화관에서 영화를 볼 때는 보통 **see** a movie, 집에서 볼 때는 watch a movie도 많이 써요.

## 규칙 2: come과 go — 듣는 사람 쪽이면 come
- 말하는 사람이나 **듣는 사람이 있는 곳**으로 움직이면 **come**: Dinner's ready! — **I'm coming!** / **Can you come** to my party? (내 파티에)
- 둘 다에게서 **멀어지는** 곳으로 가면 **go**: I'm **going** to the bank. 은행에 가요.
- 엄마가 부를 때 I'm going!이라고 하면 '나 (딴 데로) 간다!'로 들려요.

## 규칙 3: bring과 take — 같은 원리
- **bring**: 이쪽으로, 또는 상대 쪽으로 가져오다·데려오다. **Bring** your friends! (내가 있을 파티에)
- **take**: 다른 곳으로 가져가다·데려가다. **Take** an umbrella with you. (네가 가는 곳으로)

## 자주 하는 실수
- ✗ Look this. / ✗ Listen music. → ✓ **Look at** this. / **Listen to** music.
- 엄마가 불러서: ✗ I'm going! → ✓ **I'm coming!**

## 확인 문제
?? 엄마가 '밥 먹어라!' 할 때 '가요!'를 영어로? :: I'm coming!
?? '이 노래 들어 봐요'를 영어로? :: Listen to this song.
?? 파티에 오는 친구에게 '친구들도 데려와!'는 bring과 take 중? :: bring. 내가 있을 곳으로 데려오는 거라서요.

## 요약
| 동사 | 핵심 | 예 |
| see / hear | 저절로 | I can't see. Did you hear that? |
| look at / listen to | 일부러 | Look at this. Listen to me. |
| watch | 움직이는 것을 지켜봄 | watch TV |
| come | 말하는 사람·듣는 사람 쪽으로 | I'm coming! |
| go | 둘 다에게서 멀어지는 곳으로 | I'm going to the bank. |
| bring / take | 이쪽으로 / 다른 곳으로 | Bring your friends. / Take an umbrella. |`,
items: `see|보이다, 보다 (저절로)|I can't see anything.|아무것도 안 보여요.
look at|~을 보다 (일부러)|Look at this picture!|이 사진 좀 봐요!
watch|지켜보다 (TV, 경기)|I watched the game on TV.|TV로 경기를 봤어요.
hear|들리다, 듣다 (저절로)|Did you hear that?|방금 그 소리 들었어요?
listen to|~을 듣다 (일부러)|Listen to this song.|이 노래 들어 봐요.
come|오다; (상대 쪽으로) 가다|I'm coming!|가요!
go|가다 (멀어지는 곳으로)|I'm going to the bank.|은행에 가요.
bring|가져오다, 데려오다|Bring your friends!|친구들도 데려와요!
take|가져가다, 데려가다|Take an umbrella with you.|우산 가져가세요.
picture|사진, 그림|Look at this picture.|이 사진 좀 봐요.
song|노래|Listen to this song.|이 노래 들어 봐요.`,
ex: `I'm coming! Wait for me.|가요! 기다려 주세요.|상대 쪽으로 가니까 come
Dinner's ready! — I'm coming!|저녁 다 됐어! — 가요!|going이 아니에요
Can you come to my party?|제 파티에 올 수 있어요?|내가 있을 곳으로 → come
I'm going to the bank.|은행에 가요.|멀어지는 곳 → go
I can't see anything.|아무것도 안 보여요.|저절로 → see
Look at this picture!|이 사진 좀 봐요!|일부러 → look at
Did you hear that?|방금 그 소리 들었어요?|저절로 → hear
Listen to this song.|이 노래 들어 봐요.|일부러 → listen to
I watched the game on TV.|TV로 경기를 봤어요.|지켜보기 → watch
Let's see a movie tonight.|오늘 밤에 영화 보러 가요.|영화관 → see a movie
Bring your friends!|친구들도 데려와요!|이쪽으로 → bring
Take an umbrella with you.|우산 가져가세요.|다른 곳으로 → take`,
quiz: `"Dinner's ready!" "OK, I'm ___!"|coming|going|arriving to|bringing >> 듣는 사람 쪽으로 가는 건 come.
"이 사진 좀 봐요"|Look at this picture.|See at this picture.|Watch this picture at.|Look this picture. >> 일부러 보는 건 look at.
"이 노래 들어 봐요"|Listen to this song.|Hear to this song.|Listen this song.|Hear at this song. >> 일부러 듣는 건 listen to.
"TV로 경기를 봤어요"|I watched the game on TV.|I looked the game on TV.|I saw at the game on TV.|I looked at the game on TV. >> 움직이는 것을 지켜보는 건 watch.
파티에 초대하며 "친구들도 데려와요!"|Bring your friends!|Take your friends!|Come your friends!|Go your friends! >> 내가 있을 곳으로 데려오는 건 bring.` },

{ id: 'c1c', lv: 2, t: 'confuse', u: '⑤ 어휘', o: 312, title: '헷갈리는 동사 ③ 빌리다·입다·만나다', sub: 'borrow·lend·rent / wear·put on / meet·see·hang out', body: `
## 이 과에서 할 수 있게 되는 말
- **Can I borrow your charger?** — 충전기 좀 빌려도 돼요?
- **She's wearing a red coat.** — 그녀는 빨간 코트를 입고 있어요.
- **I hung out with my friends last weekend.** — 지난 주말에 친구들이랑 놀았어요.

'말하다·보다' 짝에 이어, 일상에서 매일 쓰는 세 묶음을 정리해요. 셋 다 한국어 한 단어가 영어 두세 단어로 갈라지는 경우예요.

## 왜 갈라질까요
한국어 '빌리다'는 문맥에 따라 '빌리다·빌려주다'로 방향을 바꾸지만, 영어는 **방향마다 다른 동사**를 써요. '입다'도 한국어는 동작과 상태를 함께 말하지만 영어는 둘을 나눠요. '만나다'와 '놀다'는 **누구를, 어떻게** 만나는지에 따라 달라져요.

## 규칙 1: borrow, lend, rent — 누가 받고 누가 주나
- **borrow** 빌리다: 내가 받아요. borrow 물건 **from** 사람. **Can I borrow** your pen?
- **lend** 빌려주다: 내가 줘요. lend **사람 물건** 또는 lend 물건 **to** 사람. **Can you lend me** your pen?
- 위 두 문장은 같은 부탁이에요. 주어만 바뀌었어요.
- **rent** 돈을 내고 빌리다: **rent** a car 차를 렌트하다, **rent** an apartment 아파트를 세내다

## 규칙 2: wear와 put on — 상태냐 동작이냐
- **wear** 입고·쓰고·끼고 **있다**(상태): 옷, 안경, 모자, 시계, 반지 모두 wear. She**'s wearing** a red coat. / I **wear** glasses. 저는 안경을 써요.
- **put on** 입다·쓰다(동작): **Put on** your coat. It's cold. 코트 입어. 추워.
- **try on** 입어 보다(가게에서): Can I **try** this **on**?

## 규칙 3: meet, see, hang out — 처음이냐, 아는 사이냐, 노는 거냐
- **meet**: 처음 만나다, 약속해서 만나다. **Nice to meet you.** 처음 뵙겠습니다.
- **see**: 아는 사람을 만나다·보다. **Nice to see you again.** 다시 만나서 반가워요. / I'm **seeing** a friend tonight. 오늘 밤에 친구 만나요.
- **hang out (with)**: 친구와 어울려 놀다. 어른이 '친구랑 놀았다'고 할 때 써요. play with friends는 주로 아이들에게 써요.
- 헤어질 때: **It was nice meeting you.** 만나서 반가웠어요. (meeting은 '만난 것'이라는 뜻으로, 통째로 외우는 표현)

## 자주 하는 실수
- ✗ Can you borrow me your pen? → ✓ Can you **lend** me your pen? / Can I **borrow** your pen?
- 어른이 ✗ I played with my friends. → ✓ I **hung out** with my friends.

## 확인 문제
?? '펜 좀 빌려줄래요?'를 lend로 말하면? :: Can you lend me your pen?
?? '저는 안경을 써요'를 영어로? :: I wear glasses.
?? 처음 만났을 때와 다시 만났을 때 인사는? :: Nice to meet you. / Nice to see you again.

## 요약
| 동사 | 뜻 | 예 |
| borrow | 빌리다 (받음) | Can I borrow your pen? |
| lend | 빌려주다 (줌) | Can you lend me your pen? |
| rent | 돈 내고 빌리다 | rent a car |
| wear / put on | 입고 있다 / 입다 | I wear glasses. Put on your coat. |
| meet / see | 처음 만나다 / 아는 사람을 보다 | Nice to meet you. / Nice to see you. |
| hang out | 어울려 놀다 (어른) | hang out with friends |`,
items: `borrow|빌리다 (받음)|Can I borrow your charger?|충전기 좀 빌려도 돼요?
lend|빌려주다 (줌)|Can you lend me ten dollars?|10달러만 빌려줄래요?
rent|(돈 내고) 빌리다, 세내다|We rented a car in Jeju.|제주에서 차를 렌트했어요.
charger|충전기|Can I borrow your charger?|충전기 좀 빌려도 돼요?
wear|입고 있다, 쓰고 있다 (상태)|I wear glasses.|저는 안경을 써요.
put on|입다, 쓰다 (동작)|Put on your coat.|코트 입어요.
try on|입어 보다|Can I try this on?|이거 입어 봐도 돼요?
meet|(처음) 만나다, 약속해서 만나다|Nice to meet you.|처음 뵙겠습니다.
see|(아는 사람을) 보다, 만나다|Nice to see you again.|다시 만나서 반가워요.
hang out|어울려 놀다|I hung out with my friends.|친구들이랑 놀았어요.
coat|외투, 코트|She's wearing a red coat.|그녀는 빨간 코트를 입고 있어요.`,
ex: `Can I borrow your charger?|충전기 좀 빌려도 돼요?|borrow = 빌리다
Can you lend me ten dollars?|10달러만 빌려줄래요?|lend + 사람 + 물건
We rented a car in Jeju.|제주에서 차를 렌트했어요.|rent = 돈 내고 빌리다
She's wearing a red coat.|그녀는 빨간 코트를 입고 있어요.|wear = 입고 있는 상태
I wear glasses.|저는 안경을 써요.|안경도 wear
Put on your coat. It's cold.|코트 입어. 추워.|put on = 입는 동작
Can I try this on?|이거 입어 봐도 돼요?|try on = 입어 보다
Nice to see you again.|다시 만나서 반가워요.|아는 사람 → see
I'm seeing a friend tonight.|오늘 밤에 친구 만나요.|약속 → see / meet
I hung out with my friends last weekend.|지난 주말에 친구들이랑 놀았어요.|어른은 hang out
It was nice meeting you.|만나서 반가웠어요.|헤어질 때`,
quiz: `Can you ___ me some money?|lend|borrow|rent to|owe >> 빌려주다는 lend.
(성인이 친구와 놀았다고 할 때) I ___ with my friends.|hung out|played|toyed|gamed >> play with는 주로 아이들에게 쓰는 말이에요.
"펜 좀 빌려도 돼요?"|Can I borrow your pen?|Can I lend your pen?|Can I borrow me your pen?|Can you borrow me your pen? >> 내가 받으면 borrow.
"저는 안경을 써요"|I wear glasses.|I put on glasses always.|I wearing glasses.|I'm put on glasses. >> 쓰고 있는 상태는 wear.
오랜만에 아는 사람을 만났을 때 인사는?|Nice to see you again.|Nice to meet you first.|Nice to watch you again.|Nice to look you again. >> 아는 사람은 see.` },
]);

LL.add('en', [
{ id: 'c1d', lv: 3, t: 'confuse', u: '③ 어휘와 구별', o: 299, title: '헷갈리는 동사 ④ 배우다·알다·바라다', sub: 'study·learn / know·find out·realize / hope·wish·expect·look forward to', body: `
## 이 과에서 할 수 있게 되는 말
- **I just found out the truth.** — 방금 사실을 알게 됐어요.
- **I hope you pass the exam.** — 시험에 붙길 바라요.
- **I'm looking forward to seeing you.** — 만나는 날만 기다리고 있어요.

초급 단계에서 '말하다·보다·빌리다' 같은 일상 동사 짝을 정리했어요. 이번에는 머릿속에서 일어나는 일, 곧 **배우고, 알고, 바라는** 동사예요. 앞의 '동명사' 과에서 배운 -ing와 '가정법' 과에서 배운 '사실과 반대' 표현이 여기서 다시 쓰여요.

## 왜 헷갈릴까요
한국어 '알다'는 '알고 있다'(상태)와 '알게 되다'(변화)를 모두 말하고, '바라다'는 이루어질 수 있는 일에도 없는 일에도 써요. 영어는 **상태인지 변화인지**, **이루어질 수 있는 일인지 아닌지**에 따라 동사를 나눠요.

## 규칙 1: study와 learn — 노력이냐 결과냐
- **study**: 공부하는 **행위**. 책상에 앉아 노력하는 것. I'm **studying** for the exam.
- **learn**: 익혀서 **할 수 있게 되는 것**(결과). I **learned to** swim when I was six.
- 그래서 '공부는 했는데 배운 게 없다'는 I studied a lot, but I didn't learn much. 처럼 말할 수 있어요.

## 규칙 2: know, find out, realize — 상태와 변화
- **know**: 이미 알고 있는 **상태**. Do you **know** his name?
- **find out**: 몰랐던 것을 **알아내다**(찾아보거나 듣고). I **found out** the truth yesterday.
- **realize**: 문득 **깨닫다**. I didn't **realize** it was so late. 이렇게 늦은 줄 몰랐어요.
- **get to know**: 사람을 시간을 두고 **알아 가다**. I'd like to **get to know** you better.

## 규칙 3: hope, wish, expect, look forward to
- **hope**: 이루어질 수 **있는** 일을 바라다. 뒤는 현재형이나 미래: I **hope** you **pass**. / I hope it doesn't rain.
- **wish**: 사실과 **반대**인 일을 바라다. 뒤에 과거형을 써서 '현실은 아님'을 나타내요: I **wish** I **had** more time. 시간이 더 있으면 좋을 텐데. / I wish I **were** taller. (구어에서는 was도 써요) 축복의 말에도 써요: I **wish** you luck.
- **expect**: 그럴 거라고 **예상하다**. 설렘의 뜻은 없어요. I didn't **expect** so many people. 사람이 이렇게 많을 줄 몰랐어요.
- **look forward to + 명사/-ing**: 설레며 **기다리다**. 이 to는 전치사라서 뒤에 동사원형이 아니라 -ing가 와요. I'm **looking forward to seeing** you.

## 자주 하는 실수
- ✗ I'm looking forward to see you. → ✓ looking forward to **seeing** you
- 가능한 일에 wish: ✗ I wish you pass. → ✓ I **hope** you pass.

## 확인 문제
?? '시험에 붙길 바라요'를 영어로? :: I hope you pass (the exam).
?? '시간이 더 있으면 좋을 텐데'를 영어로? :: I wish I had more time.
?? '그 사실을 방금 알게 됐어요'를 영어로? :: I just found out (the truth).

## 요약
| 동사 | 핵심 | 예 |
| study / learn | 노력 / 익힌 결과 | study for a test / learn to swim |
| know | 알고 있는 상태 | I know his name. |
| find out / realize | 알아내다 / 깨닫다 | I found out. / I didn't realize. |
| hope | 가능한 바람 (+ 현재·미래) | I hope you pass. |
| wish | 사실과 반대 (+ 과거형), 축복 | I wish I had time. |
| expect / look forward to | 예상 / 설레며 기다림 (+ -ing) | looking forward to seeing you |`,
items: `study|공부하다 (행위)|I'm studying for the exam.|시험 공부를 하고 있어요.
learn|배우다, 익히다 (결과)|I learned to swim when I was six.|여섯 살 때 수영을 배웠어요.
find out|알아내다, 알게 되다|I found out the truth yesterday.|어제 사실을 알게 됐어요.
realize|깨닫다|I didn't realize it was so late.|이렇게 늦은 줄 몰랐어요.
get to know|(사람을) 알아 가다|I'd like to get to know you better.|당신을 더 알고 싶어요.
hope|바라다 (가능한 일)|I hope you have a great trip.|즐거운 여행 되길 바라요.
wish|(사실과 반대로) ~라면 좋을 텐데; 빌다|I wish I had more time.|시간이 더 있으면 좋을 텐데.
expect|예상하다|I didn't expect so many people.|사람이 이렇게 많을 줄 몰랐어요.
look forward to|~을 고대하다 (+ 명사, -ing)|I'm looking forward to the weekend.|주말만 기다리고 있어요.
exam|시험|I hope you pass the exam.|시험에 붙길 바라요.`,
ex: `I'm studying for the exam.|시험 공부를 하고 있어요.|study = 노력
I learned to swim when I was six.|여섯 살 때 수영을 배웠어요.|learn = 익힌 결과
Do you know his name?|그 사람 이름 알아요?|know = 상태
I found out the truth yesterday.|어제 사실을 알게 됐어요.|find out = 알아내다
I didn't realize it was so late.|이렇게 늦은 줄 몰랐어요.|realize = 깨닫다
I'd like to get to know you better.|당신을 더 알고 싶어요.|get to know = 알아 가다
I hope you have a great trip.|즐거운 여행 되길 바라요.|hope + 현재형
I hope it doesn't rain tomorrow.|내일 비가 안 오면 좋겠어요.|이루어질 수 있는 바람
I wish I had more time.|시간이 더 있으면 좋을 텐데.|wish + 과거형 = 사실과 반대
I wish I were taller.|키가 더 크면 좋을 텐데.|wish + were
I didn't expect so many people.|사람이 이렇게 많을 줄 몰랐어요.|expect = 예상
I'm looking forward to seeing you.|만나는 날만 기다리고 있어요.|look forward to + -ing`,
quiz: `I'm looking forward to ___ from you.|hearing|hear|heard|be heard >> look forward to의 to는 전치사라 -ing.
"시험에 붙길 바라요"|I hope you pass.|I wish you pass.|I hope you to pass.|I'm hoping you passing. >> 이루어질 수 있는 바람은 hope + 현재형.
"키가 더 크면 좋을 텐데"|I wish I were taller.|I hope I were taller.|I wish I am taller.|I hope I'm taller. >> 사실과 반대인 바람은 wish + 과거형.
"그 사실을 알아냈어요"|I found out the truth.|I knew out the truth.|I found the truth out of.|I realized out the truth. >> 알아내다 = find out.
"여섯 살 때 수영을 배웠어요"(할 줄 알게 됨)|I learned to swim when I was six.|I studied to swim when I was six.|I learned swim when I was six.|I studied swimming to when I was six. >> 익힌 결과는 learn to + 동사원형.` },
]);

/* lv2의 다시 쓰지 않은 과: 단원 번호만 새 문법 단원(①~④) 뒤로 맞춤. 순서(o)는 그대로 */
LL.move('en', {
  v10: [2, 300, '⑤ 어휘'], v11: [2, 301, '⑤ 어휘'], v12: [2, 302, '⑤ 어휘'], v13: [2, 303, '⑤ 어휘'], v14: [2, 304, '⑤ 어휘'],
  v15: [2, 305, '⑤ 어휘'], v16: [2, 306, '⑤ 어휘'], v17: [2, 307, '⑤ 어휘'], v18: [2, 308, '⑤ 어휘'], v19: [2, 309, '⑤ 어휘'],
  p1: [2, 400, '⑥ 실생활 회화'], p2: [2, 401, '⑥ 실생활 회화'], p10: [2, 402, '⑥ 실생활 회화'], p11: [2, 403, '⑥ 실생활 회화'], p12: [2, 404, '⑥ 실생활 회화'], p13: [2, 405, '⑥ 실생활 회화'],
  r1: [2, 500, '⑦ 읽기·듣기'], r10: [2, 501, '⑦ 읽기·듣기'], r11: [2, 502, '⑦ 읽기·듣기'], r12: [2, 503, '⑦ 읽기·듣기'], r13: [2, 504, '⑦ 읽기·듣기'], r14: [2, 505, '⑦ 읽기·듣기'],
});
