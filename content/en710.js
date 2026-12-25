/* 영어 710 — 고급(lv5) 문법 재설계 ④: g54(수사 기법)와 g55(미국 영어와 영국 영어)를 각각 둘로 나눔 */
LL.terms('en', `
대조법|반대되는 생각을 같은 문법 틀에 나란히 놓아 차이를 돋보이게 하는 기법(antithesis). It was the best of times, it was the worst of times.
두운|가까운 단어들의 첫소리를 되풀이해 리듬을 만드는 기법(alliteration). big brands, bold bets.
수사 의문문|답을 기대하지 않고 주장을 강조하려고 던지는 질문. Who doesn't want to be happy?
완서법|반대말을 부정하거나 일부러 약하게 말해 오히려 뜻을 강조하는 기법. not bad(= 꽤 좋다).
과장법|사실보다 훨씬 크게 말해 감정을 강조하는 기법. I've told you a million times!
`);

LL.replace('en', [
{ id: 'g54', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 111, title: `수사 기법 ① 반복과 대구: 셋으로 나열하기, 나란히 놓기, 되풀이하기`, sub: `3의 법칙 · 대구와 대조법 · 교차 대구 · 문두 반복·문미 반복·두운`, body: `
## 이 과에서 할 수 있게 되는 말
- **Our service is fast, reliable, and affordable.** — 저희 서비스는 빠르고, 믿을 수 있고, 저렴합니다.
- **It was the best of times, it was the worst of times.** — 최고의 시절이었고, 최악의 시절이었다. (디킨스, 1859)
- **Easy come, easy go.** — 쉽게 얻은 것은 쉽게 잃는다.

앞의 에세이 과에서 병렬 구조로 나열을 다듬었어요. 이번에는 그 병렬 구조를 일부러 크게 키워 **설득하고 기억에 남게** 만드는 수사 기법이에요. 연설, 광고, 칼럼, 발표에서 원어민이 쓰는 패턴은 고대 그리스·로마 수사학 때부터 크게 달라지지 않았어요.

## 왜 리듬이 설득력을 만들까요
말은 귀로 듣는 순간 사라져요. 그래서 듣는 사람이 따라오고 기억하려면 **예측 가능한 리듬**이 필요해요. 같은 틀을 되풀이하면 듣는 사람은 다음에 올 말을 기대하게 되고, 그 기대가 채워질 때 말이 단단하게 느껴져요. 한국어 속담 '가는 말이 고와야 오는 말이 곱다'가 오래 기억되는 것도 대구의 힘이에요.

## 규칙 1: 3의 법칙 — 셋으로 나열하기
- **Veni, vidi, vici.** 왔노라, 보았노라, 이겼노라. (I came, I saw, I conquered. 카이사르)
- government **of the people, by the people, for the people** — 링컨, 1863년
- **Location, location, location.** 첫째도 위치, 둘째도 위치, 셋째도 위치. (부동산 격언)
- Our service is **fast, reliable, and affordable**.
- 둘은 대비, 셋은 완결감을 줘요. 넷 이상이면 목록처럼 들리기 쉬워요.

## 규칙 2: 대구와 대조법 — 같은 틀에 나란히
- **Easy come, easy go.** 같은 틀을 되풀이해요.
- **To err is human; to forgive, divine.** 실수는 인간의 일이요, 용서는 신의 일이다. (포프, 1711)
- **It was the best of times, it was the worst of times.** (반대되는 생각 = **대조법**)
- **Ask not what your country can do for you; ask what you can do for your country.** — 케네디 취임 연설, 1961년
- 교차 대구(chiasmus)는 A-B를 B-A로 뒤집어요: **Eat to live, not live to eat.** / **Fair is foul, and foul is fair.** — 셰익스피어 『맥베스』

## 규칙 3: 되풀이하기 — 문두 반복, 문미 반복, 두운
- 문두 반복(anaphora): **We shall fight** on the beaches, **we shall fight** on the landing grounds … (처칠, 1940)
- 문미 반복(epistrophe): … of **the people**, by **the people**, for **the people**
- **두운**(alliteration): **b**ig **b**rands, **b**old **b**ets / **P**eter **P**iper **p**icked a **p**eck of **p**ickled **p**eppers.
- 광고 문구와 기사 제목은 두운을 특히 좋아해요.

## 비슷한 표현과의 차이: 기법 한눈에 보기
| 기법 | 구조 | 효과 |
| 3의 법칙 | A, B, and C | 완결감, 리듬 |
| 대구 | 같은 틀 두 번 | 균형, 기억 |
| 대조법 | 같은 틀 + 반대 내용 | 차이를 돋보이게 |
| 교차 대구 | A-B / B-A | 재치, 인상 |
| 문두 반복 | 문장 첫머리 되풀이 | 고조, 열정 |
| 두운 | 첫소리 되풀이 | 입에 붙음 |

## 문체와 격식
- 연설·광고·칼럼·발표에서는 이 기법들이 아주 효과적이에요. 발표의 마지막 문장을 3의 법칙으로 끝내 보세요.
- 학술 에세이에서는 병렬 구조와 대조 정도만 쓰고, 두운이나 문두 반복은 아껴요. 지나치면 선동적이거나 광고처럼 들려요.

## 자주 하는 실수
- 셋을 나열하면서 모양이 어긋나요: ✗ It's fast, reliable, and costs little. → ✓ It's fast, reliable, and **affordable**.
- ✗ I like swimming, to run, and biking. → ✓ I like **swimming, running, and biking**.

## 확인 문제
?? fast, reliable, and affordable에 쓰인 기법은? :: 3의 법칙
?? Eat to live, not live to eat.의 구조는? :: 교차 대구 (A-B를 B-A로 뒤집음)
?? We shall fight …, we shall fight …처럼 문장 첫머리를 되풀이하는 기법은? :: 문두 반복(anaphora)

## 요약
| 기법 | 예 |
| 3의 법칙 | of the people, by the people, for the people |
| 대구 | Easy come, easy go. |
| 대조법 | the best of times, the worst of times |
| 교차 대구 | Eat to live, not live to eat. |
| 문두 반복 | We shall fight …, we shall fight … |
| 두운 | big brands, bold bets |`,
items: `rule of three|3의 법칙|Use the rule of three in your conclusion.|결론에 3의 법칙을 써 보세요.
parallelism|대구, 병렬 구조|Parallelism makes a speech memorable.|대구는 연설을 기억에 남게 한다.
antithesis|대조법|It was the best of times, it was the worst of times.|최고의 시절이었고 최악의 시절이었다.
chiasmus|교차 대구|Eat to live, not live to eat.|살기 위해 먹어라, 먹기 위해 살지 말고.
anaphora|문두 반복|We shall fight on the beaches, we shall fight on the landing grounds.|우리는 해변에서 싸울 것이며, 상륙 지점에서 싸울 것이다.
alliteration|두운|big brands, bold bets|큰 브랜드, 과감한 승부
affordable|가격이 알맞은, 저렴한|Our prices are affordable.|저희 가격은 합리적입니다.
reliable|믿을 수 있는|We need a reliable supplier.|믿을 수 있는 공급업체가 필요하다.
err|실수하다 (문어)|To err is human.|실수는 인간의 일이다.`,
ex: `Our service is fast, reliable, and affordable.|저희 서비스는 빠르고, 믿을 수 있고, 저렴합니다.|3의 법칙
Government of the people, by the people, for the people.|국민의, 국민에 의한, 국민을 위한 정부.|3의 법칙 + 문미 반복 (링컨, 1863)
Location, location, location.|첫째도 위치, 둘째도 위치, 셋째도 위치.|부동산 격언
Easy come, easy go.|쉽게 얻은 것은 쉽게 잃는다.|대구
To err is human; to forgive, divine.|실수는 인간의 일이요, 용서는 신의 일이다.|대구 (포프, 1711)
It was the best of times, it was the worst of times.|최고의 시절이었고, 최악의 시절이었다.|대조법 (디킨스)
Speech is silver, silence is golden.|말은 은이요, 침묵은 금이다.|대조법
Ask not what your country can do for you; ask what you can do for your country.|조국이 여러분을 위해 무엇을 해 줄지 묻지 말고, 여러분이 조국을 위해 무엇을 할지 물으십시오.|교차 대구 (케네디, 1961)
Eat to live, not live to eat.|살기 위해 먹어라, 먹기 위해 살지 말고.|교차 대구
Fair is foul, and foul is fair.|고운 것은 더럽고, 더러운 것은 곱다.|셰익스피어 『맥베스』
We shall fight on the beaches, we shall fight on the landing grounds.|우리는 해변에서 싸울 것이며, 상륙 지점에서 싸울 것이다.|문두 반복 (처칠, 1940)
Big brands are making bold bets.|대형 브랜드들이 과감한 승부수를 던지고 있다.|두운`,
quiz: `"fast, reliable, and affordable"의 수사 기법은?|3의 법칙|두운|수사 의문|완서법 >> 셋으로 나열하는 tricolon.
병렬 구조가 올바른 문장은?|I like swimming, running, and biking.|I like swimming, to run, and biking.|I like to swim, running, and bike.|I like swim, running, and to bike. >> 나열하는 말의 모양을 맞춰요.
"It was the best of times, it was the worst of times"의 기법은?|대조법 (antithesis)|과장|수사 의문|직유 >> 같은 틀에 반대 내용.
"Eat to live, not live to eat"의 기법은?|교차 대구 (chiasmus)|3의 법칙|두운|과장 >> A-B를 B-A로 뒤집는 구조.
"big brands, bold bets"에 쓰인 기법은?|두운|대조법|교차 대구|문미 반복 >> 첫소리 b의 되풀이.` },

{ id: 'g54b', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 112, title: `수사 기법 ② 세기 조절: 수사 의문문, 완서법, 과장, let alone`, sub: `답을 바라지 않는 질문 · not bad의 진짜 뜻 · a million times · 점층과 let alone, not so much A as B, if anything`, body: `
## 이 과에서 할 수 있게 되는 말
- **Who doesn't want to live a longer, healthier life?** — 더 길고 건강한 삶을 원하지 않는 사람이 어디 있겠는가?
- **It's not bad at all.** — 전혀 나쁘지 않아. (꽤 좋다는 뜻)
- **He can't even boil an egg, let alone cook a full meal.** — 그는 제대로 된 식사는커녕 달걀도 못 삶는다.

앞 과의 반복과 대구는 말의 **리듬**을 만들었어요. 이번에는 말의 **세기**를 조절하는 기법이에요. 일부러 크게 말하거나(과장), 일부러 작게 말하거나(완서법), 질문의 꼴로 주장하거나(수사 의문문), 단계를 밟아 세기를 올려요. 중상급 정도 부사 과의 not bad, quite good이 여기와 이어져요.

## 왜 세기를 비틀까요
한국어에서도 '그게 말이 돼?'(수사 의문), '나쁘지 않네'(완서법), '백 번은 말했잖아'(과장)처럼 말을 비틀어 감정을 실어요. 영어도 똑같아요. 다만 문화에 따라 선호가 달라서, 영국 영어는 완서법을 특히 좋아해요. 비튼 말을 글자 그대로 받아들이면 칭찬을 비판으로, 농담을 사실로 오해할 수 있어요.

## 규칙 1: 수사 의문문 — 질문의 꼴로 주장하기
- **Who doesn't want** to be happy? (= Everyone wants to be happy.)
- **Isn't it time** we did something about this? 이제 뭔가 할 때가 되지 않았나요? (중급 It's time + 과거형)
- **What could be more important than** our children's future? 아이들의 미래보다 중요한 게 뭐가 있겠어요?
- 부정 의문(Who doesn't …? Isn't it …?)은 강한 긍정 주장이 돼요.

## 규칙 2: 완서법과 과장
- 완서법: It's **not bad at all**. 꽤 좋다 / That's **no small** achievement. 결코 작은 성과가 아니다 / He's **not the brightest** person. (머리가 좋지 않다는 돌려 말하기)
- 일부러 약하게: The weather was **a bit chilly**. (영하 20도인 날에, 영국식 유머)
- 과장: I've told you **a million times**! / I'm **starving**. / This bag weighs **a ton**. 이 가방 엄청 무거워.

## 규칙 3: 단계를 밟아 세기 조절하기
- 점층: It's not just a good idea; it's a **necessary** one, an **urgent** one, a **moral** one.
- **let alone** (~은커녕): He can't even boil an egg, **let alone** cook a full meal. 약한 일을 부정해서 더 어려운 일은 말할 필요도 없게 만들어요. 부정문 뒤에 써요.
- **not so much A as B** (A라기보다 B): She is **not so much** shy **as** cautious. 그녀는 수줍다기보다 신중한 것이다.
- **if anything** (오히려): It hasn't improved. **If anything**, it's gotten worse. 나아지지 않았다. 오히려 더 나빠졌다.

## 비슷한 표현과의 차이: let alone과 not to mention
| 표현 | 앞 문장 | 예 |
| let alone | 부정 | I can't afford a bike, let alone a car. 차는커녕 자전거도 못 산다 |
| much less | 부정 (조금 더 격식) | He can't walk, much less run. |
| not to mention | 긍정 | She speaks French and German, not to mention English. 영어는 말할 것도 없고 |

## 문체와 격식
- 수사 의문문과 과장은 연설·광고·칼럼·대화에서 효과적이지만, 학술 글과 보고서에서는 근거 없는 단정으로 읽혀요.
- 영국 영어의 완서법: Not bad at all은 진심 어린 칭찬일 때가 많고, quite good은 오히려 미지근할 수 있어요. 억양과 상황을 함께 읽어요.
- 업무 보고에 I've told the client a million times처럼 과장을 쓰면 신뢰가 떨어져요.

## 자주 하는 실수
- ✗ He can cook pasta, let alone boil an egg. → let alone은 부정 뒤, 더 어려운 쪽을 뒤에: ✓ He can't boil an egg, let alone cook pasta.
- ✗ She is not so much shy than cautious. → ✓ … not so much shy **as** cautious.

## 확인 문제
?? Who doesn't love a good story?가 하려는 말은? :: 누구나 좋은 이야기를 좋아한다.
?? 영국인이 It's not bad at all.이라고 하면? :: 꽤 좋다는 칭찬일 가능성이 높아요.
?? '나는 자전거도 못 사는데, 차는 말할 것도 없다'를 let alone으로? :: I can't afford a bike, let alone a car.

## 요약
| 기법 | 예 | 실제 뜻 |
| 수사 의문문 | Who doesn't want …? | 누구나 원한다 |
| 완서법 | not bad at all | 꽤 좋다 |
| 과장 | a million times | 여러 번 |
| 점층 | a necessary one, an urgent one | 세기를 올림 |
| let alone | can't A, let alone B | A도 못 하는데 B는커녕 |
| not so much A as B | not so much shy as cautious | A라기보다 B |
| if anything | If anything, it's worse. | 오히려 |`,
items: `rhetorical question|수사 의문문|"Who doesn't want to be happy?" is a rhetorical question.|"행복을 원하지 않는 사람이 있나?"는 수사 의문문이다.
understatement|일부러 약하게 말하기|"A bit chilly" was an understatement.|'좀 쌀쌀하다'는 일부러 약하게 한 말이었다.
not bad at all|전혀 나쁘지 않다, 꽤 좋다|The food was not bad at all.|음식이 꽤 괜찮았다.
no small|결코 작지 않은|That's no small achievement.|그건 결코 작은 성과가 아니다.
hyperbole|과장법|"A million times" is hyperbole.|'백만 번'은 과장이다.
weigh a ton|엄청 무겁다|This bag weighs a ton.|이 가방 엄청 무거워.
let alone|~은커녕|I can't boil an egg, let alone cook dinner.|저녁은커녕 달걀도 못 삶아.
not so much A as B|A라기보다 B|She's not so much shy as cautious.|그녀는 수줍다기보다 신중하다.
if anything|오히려|If anything, it's gotten worse.|오히려 더 나빠졌다.
not to mention|~은 말할 것도 없고|She speaks French, not to mention English.|그녀는 영어는 말할 것도 없고 프랑스어도 한다.`,
ex: `Who doesn't want to live a longer, healthier life?|더 길고 건강한 삶을 원하지 않는 사람이 어디 있겠는가?|수사 의문문
Isn't it time we did something about it?|이제 뭔가 할 때가 되지 않았는가?|수사 의문문
What could be more important than our children's future?|우리 아이들의 미래보다 더 중요한 것이 뭐가 있겠는가?|수사 의문문
It's not bad at all.|전혀 나쁘지 않아. (꽤 좋아)|완서법
That's no small achievement.|그건 결코 작은 성과가 아니다.|완서법
I've told you a million times!|내가 백만 번은 말했잖아!|과장
This bag weighs a ton.|이 가방 엄청 무거워.|과장
This isn't just a good idea; it's a necessary one, an urgent one.|이건 단지 좋은 아이디어가 아니다. 필요하고, 시급한 아이디어다.|점층
He can't even boil an egg, let alone cook a full meal.|그는 제대로 된 식사는커녕 달걀도 못 삶는다.|let alone
I can't afford a bicycle, let alone a car.|나는 차는커녕 자전거도 살 형편이 안 된다.|let alone
She is not so much shy as cautious.|그녀는 수줍다기보다 신중한 것이다.|not so much A as B
The situation hasn't improved. If anything, it's gotten worse.|상황은 나아지지 않았다. 오히려 더 나빠졌다.|if anything
She speaks French and German, not to mention English.|그녀는 영어는 말할 것도 없고 프랑스어와 독일어도 한다.|not to mention (긍정)`,
quiz: `수사 의문문의 목적은?|답을 기대하지 않고 주장을 강조한다|정보를 묻는다|상대를 시험한다|대화를 끝낸다 >> 질문의 꼴로 하는 주장.
영국인이 "It's not bad at all"이라고 할 때의 실제 의미는?|꽤 좋다|별로다|아주 나쁘다|관심 없다 >> 완서법.
I can't afford a bicycle, ___ a car.|let alone|even though|in spite|not only >> 부정문 뒤 '~은커녕'.
"그녀는 수줍다기보다 신중하다"|She is not so much shy as cautious.|She is not so much shy than cautious.|She is not shy so much cautious.|She is so much not shy as cautious. >> not so much A as B.
긍정 문장 뒤에서 '~은 말할 것도 없고'를 뜻하는 것은?|not to mention|let alone|much less|if anything >> let alone, much less는 부정 문장 뒤에.` },

{ id: 'g55', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 113, title: `미국 영어와 영국 영어 ① 어휘와 철자: elevator와 lift, color와 colour`, sub: `같은 것 다른 이름 · 뜻이 달라 오해를 부르는 말(pants, first floor, chips) · 철자 패턴 · 한 글 안에서 일관되게`, body: `
## 이 과에서 할 수 있게 되는 말
- **Could we get the check, please? / Could we have the bill, please?** — 계산서 주시겠어요? (미국 / 영국)
- **Let's take the elevator to the sixth floor. / Let's take the lift to the fifth floor.** — 6층까지 엘리베이터를 타자. (미국 / 영국)
- **My favourite colour is grey.** — 내가 가장 좋아하는 색은 회색이야. (영국 철자)

지금까지 여러 과에서 a raise와 a pay rise, practice와 practise, as well처럼 미국 영어와 영국 영어의 차이를 조금씩 만났어요. 이번 두 과에서 그 차이를 체계적으로 정리해요. 이 과는 **어휘와 철자**, 다음 과는 문법·발음·말버릇이에요.

## 왜 차이가 생겼을까요
두 영어는 17세기 이후 대서양을 사이에 두고 따로 발전했어요. 미국에서는 노아 웹스터가 1828년 사전에서 color, center 같은 간단한 철자를 널리 퍼뜨렸어요. 그래도 두 영어는 서로 완벽히 통하고, 어느 쪽이 '맞다'는 없어요. 한국어에서도 지역에 따라 같은 것을 다른 말로 부르듯, 차이를 알고 **상대와 상황에 맞게** 쓰면 돼요. 한국의 영어 교육은 주로 미국식이지만, 영국·호주·뉴질랜드·홍콩·싱가포르의 영어는 영국식에 가까워요.

## 규칙 1: 같은 것, 다른 이름
- apartment / **flat** 아파트 · elevator / **lift** 엘리베이터 · subway / **underground** 지하철 (런던은 the Tube)
- truck / **lorry** 트럭 · gas / **petrol** 휘발유 · cell phone / **mobile** 휴대폰
- vacation / **holiday** 휴가 · fall / **autumn** 가을 · line / **queue** 줄
- check / **bill** 계산서 · trash, garbage / **rubbish** 쓰레기 · movie / **film** 영화
- 앞이 미국, 뒤가 영국이에요. 영국 쪽 단어도 미국인은 대부분 알아들어요.

## 규칙 2: 같은 단어, 다른 뜻 — 오해를 부르는 말
- **pants**: 미국 바지 / 영국 속옷 (영국에서 바지는 trousers)
- **first floor**: 미국 1층 / 영국 2층 (영국 1층은 ground floor)
- **chips**: 미국 감자칩 / 영국 감자튀김 (영국 감자칩은 crisps, 미국 감자튀김은 fries)
- **biscuit**: 미국 부드러운 빵의 한 종류 / 영국 쿠키
- **football**: 영국 축구 / 미국 미식축구 (미국에서 축구는 soccer)

## 규칙 3: 철자 패턴
- -or / **-our**: color, favor, honor / colour, favour, honour
- -er / **-re**: center, theater / centre, theatre
- -ize / **-ise**: organize, realize / organise, realise (영국에서도 -ize를 쓰는 출판사가 있어요)
- -l / **-ll**: traveled, canceled / travelled, cancelled
- 그 밖에: gray / grey, check / cheque(수표), tire / tyre, program / programme (영국에서도 컴퓨터 프로그램은 program)

## 비슷한 표현과의 차이: 여행에서 헷갈리는 말
| 단어 | 미국 | 영국 |
| pants | 바지 | 속옷 |
| first floor | 1층 | 2층 |
| chips | 감자칩 | 감자튀김 |
| biscuit | 부드러운 빵 | 쿠키 |
| football | 미식축구 | 축구 |
| purse | 핸드백 | (여성용) 지갑 |

## 문체와 격식
- 가장 중요한 원칙은 **한 글 안에서 일관되게** 쓰는 거예요. color와 colour를 한 보고서에 섞으면 부주의해 보여요.
- 날짜는 미국 May 3, 2026 (5/3/2026), 영국 3 May 2026 (3/5/2026)으로 써요. 숫자만 쓰면 오해가 생기니 국제 이메일에서는 달을 글자로 쓰세요.
- 국제기구 중에는 영국식 철자를 쓰는 곳이 많아요(EU 등). 회사·학교마다 정한 기준이 있으면 그것을 따라요.

## 자주 하는 실수
- 영국 호텔에서 first floor를 1층으로 알고 내리기 → 영국의 first floor는 우리식 2층이에요.
- 영국에서 I like your pants.라고 하면 '속옷이 멋지네'로 들려요. → ✓ I like your **trousers**.

## 확인 문제
?? 영국 영어 flat의 미국 영어는? :: apartment
?? 영국에서 chips를 시키면 무엇이 나오나요? :: 감자튀김
?? center의 영국식 철자는? :: centre

## 요약
| 미국 | 영국 | 뜻 |
| apartment | flat | 아파트 |
| elevator | lift | 엘리베이터 |
| fries / chips | chips / crisps | 감자튀김 / 감자칩 |
| check | bill | 계산서 |
| vacation | holiday | 휴가 |
| pants | trousers | 바지 |
| first floor | ground floor | 1층 |
| color, center, organize | colour, centre, organise | 철자 |`,
items: `flat|(영국) 아파트|I live in a small flat in London.|나는 런던의 작은 아파트에 산다.
lift|(영국) 엘리베이터|Let's take the lift.|엘리베이터 타자.
queue|(영국) 줄|There was a long queue at the bank.|은행에 줄이 길었다.
bill|(영국) 계산서|Could we have the bill, please?|계산서 주시겠어요?
check|(미국) 계산서|Could we get the check, please?|계산서 주시겠어요?
holiday|(영국) 휴가|We went on holiday to Spain.|우리는 스페인으로 휴가를 갔다.
trousers|(영국) 바지|These trousers are too long.|이 바지는 너무 길다.
ground floor|(영국) 1층|The café is on the ground floor.|카페는 1층에 있다.
crisps|(영국) 감자칩|a packet of crisps|감자칩 한 봉지
rubbish|(영국) 쓰레기|Take the rubbish out, please.|쓰레기 좀 내다 줘.
petrol|(영국) 휘발유|We need to stop for petrol.|휘발유를 넣으러 서야 해.`,
ex: `Let's take the elevator to the sixth floor.|6층까지 엘리베이터를 타자.|미국: first floor가 1층
Let's take the lift to the fifth floor.|6층(영국식 fifth floor)까지 엘리베이터를 타자.|영국: ground floor가 1층
I'd like fish and chips, please.|피시 앤드 칩스 주세요.|영국 chips = 감자튀김
Could we have the bill, please?|계산서 주시겠어요?|영국
Could we get the check, please?|계산서 주시겠어요?|미국
We went on holiday to Spain in the autumn.|우리는 가을에 스페인으로 휴가를 갔다.|영국
We went on vacation to Spain in the fall.|우리는 가을에 스페인으로 휴가를 갔다.|미국
My favourite colour is grey.|내가 가장 좋아하는 색은 회색이다.|영국 철자
My favorite color is gray.|내가 가장 좋아하는 색은 회색이다.|미국 철자
There was a long queue outside the theatre.|극장 밖에 줄이 길게 서 있었다.|영국 어휘·철자
I need a new pair of trousers.|새 바지가 하나 필요해.|영국: pants는 속옷
We watched a soccer game on TV.|우리는 텔레비전으로 축구 경기를 봤다.|미국: football은 미식축구`,
quiz: `영국 영어 "flat"의 미국 영어는?|apartment|floor|plate|house >> 아파트.
영국에서 "pants"의 뜻은?|속옷|바지|치마|양말 >> 영국에서 바지는 trousers.
영국식 철자는?|colour|color|colr|coller >> -our.
영국에서 "chips"는?|감자튀김|감자칩|쿠키|과자 >> 미국의 fries. 영국 감자칩은 crisps.
영국 건물에서 우리식 1층은?|ground floor|first floor|one floor|base floor >> 영국의 first floor는 우리식 2층.` },

{ id: 'g55b', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 114, title: `미국 영어와 영국 영어 ② 문법·발음·말버릇: The team are, Have you got, Cheers`, sub: `집합명사 · have got과 gotten · 현재완료 · 전치사 · r 발음과 t 발음 · cheers, fancy, awesome`, body: `
## 이 과에서 할 수 있게 되는 말
- **The team are playing really well this season.** — 팀이 이번 시즌 정말 잘하고 있어. (영국)
- **Have you got a minute? / Do you have a minute?** — 잠깐 시간 있어? (영국 / 미국)
- **Fancy a cup of tea?** — 차 한잔할래? (영국 구어)

앞 과에서 어휘와 철자의 차이를 정리했어요. 이번에는 문법, 발음, 그리고 일상의 말버릇이에요. 영국 드라마나 영국인 동료의 말이 낯설게 들리는 이유가 대부분 여기에 있어요.

## 왜 문법까지 다를까요
기본 문법은 같지만, 어떤 형태를 **더 자주** 쓰느냐가 달라요. 예를 들어 영국 영어는 현재완료를 더 꼼꼼히 쓰고, 미국 영어는 구어에서 과거형으로 대신하는 일이 많아요. 틀린 것이 아니라 선호의 차이예요. 발음도 마찬가지예요. 영국 안에도 수많은 억양이 있으니, 여기서 '영국 발음'은 교재에 흔히 나오는 표준 발음(RP)을 가리켜요.

## 규칙 1: 문법 차이
- 집합명사: The team **is** winning. (미국) / The team **are** winning. (영국, 구성원 한 명 한 명을 떠올릴 때)
- have got: Do you **have** a car? (미국) / **Have** you **got** a car? (영국에서 더 흔함)
- get의 과거분사: It has **gotten** worse. (미국) / It has **got** worse. (영국)
- 현재완료: **Did** you eat yet? (미국 구어에서 흔함) / **Have** you eaten yet? (영국)
- 전치사: **on** the weekend (미국) / **at** the weekend (영국)
- shall: **Shall** we go? 영국에서는 흔하고 미국에서는 드물어요.

## 규칙 2: 발음 차이
- 모음 뒤 r: car, hard에서 미국은 r을 발음하고, 영국 표준 발음은 하지 않아요.
- 모음 사이 t: water, better에서 미국은 부드러운 ㄹ에 가까운 소리(플랩 T), 영국은 또렷한 t예요.
- bath, ask, can't: 미국은 '애'에 가까운 /æ/, 영국 표준 발음은 긴 '아' /ɑː/예요.
- hot, stop: 미국은 입을 크게 벌린 '아', 영국은 '오'에 가까운 짧은 소리예요.
- schedule: 미국은 '스케줄', 영국은 전통적으로 '셰줄'에 가깝게 말해요.

## 규칙 3: 말버릇과 관용
- 영국: **Cheers** 고마워, 건배, 잘 가 / **brilliant** 아주 좋은 / **mate** 친구 / **Fancy** a coffee? 커피 할래? / **knackered** 녹초가 된 / **gutted** 몹시 실망한 / **sorted** 해결된
- 미국: **awesome** 끝내주는 / **buddy, dude** 친구 / **Sure.** 천만에요(고맙다는 말에) / **I'm beat.** 녹초야
- 영국인은 완서법(Not bad), 미국인은 열광적인 표현(Awesome!)을 더 좋아하는 경향이 있어요.

## 비슷한 표현과의 차이
| 항목 | 미국 | 영국 |
| 집합명사 | The team is | The team is / are |
| 소유 질문 | Do you have …? | Have you got …? |
| get의 과거분사 | gotten | got |
| 막 끝난 일 | Did you eat yet? | Have you eaten yet? |
| 주말 | on the weekend | at the weekend |
| 고맙다는 말에 | Sure. / You're welcome. | No worries. / Cheers. |

## 문체와 격식
- 시험·업무 글에서는 한쪽을 골라 일관되게 쓰세요. 다만 Have you eaten yet?처럼 영국식에 가까운 형태는 미국에서도 틀린 것이 아니에요.
- knackered, gutted, dude, I'm beat은 구어예요. 업무 이메일에는 쓰지 않아요.
- Cheers를 이메일 끝인사로 쓰는 것은 영국·호주에서 흔한 친근한 마무리예요. 처음 연락하는 공식 메일에는 Best regards가 무난해요.

## 자주 하는 실수
- 미국 영어로 쓰는 글에 It has got worse.와 gotten을 섞어 쓰기 → 한 글 안에서는 한쪽으로 맞춰요.
- 영국인의 Cheers를 늘 '건배'로만 알아듣기 → 가게에서 물건을 받으며 하는 Cheers는 '고마워요'예요.

## 확인 문제
?? 미국 영어에서 get의 과거분사는? :: gotten
?? 영국인이 Fancy a cup of tea?라고 하면? :: 차 한잔할래? (fancy = 원하다)
?? I'm absolutely knackered.의 뜻은? :: 완전히 녹초가 됐어.

## 요약
| 무엇 | 미국 | 영국 |
| 소유 | Do you have …? | Have you got …? |
| 과거분사 | gotten | got |
| 주말 | on the weekend | at the weekend |
| 모음 뒤 r | 발음함 | 발음 안 함 (RP) |
| water의 t | 부드러운 ㄹ 소리 | 또렷한 t |
| 친구 | buddy, dude | mate |
| 녹초 | I'm beat. | I'm knackered. |
| 고마워 | Thanks! | Cheers! |`,
items: `have got|가지고 있다 (영국에서 흔함)|Have you got a minute?|잠깐 시간 있어?
gotten|(미국) get의 과거분사|It has gotten much worse.|훨씬 나빠졌다.
at the weekend|(영국) 주말에|What are you doing at the weekend?|주말에 뭐 해?
Cheers|(영국) 고마워, 건배, 잘 가|Cheers, mate!|고마워, 친구!
mate|(영국) 친구|He's my best mate.|그는 내 제일 친한 친구야.
fancy|(영국) ~하고 싶다, 원하다|Fancy a cup of tea?|차 한잔할래?
knackered|(영국) 녹초가 된|I'm absolutely knackered.|완전히 녹초가 됐어.
gutted|(영국) 몹시 실망한|I was gutted when we lost.|우리가 졌을 때 정말 속상했어.
sorted|(영국) 해결된|Don't worry, it's sorted.|걱정 마, 해결됐어.
awesome|(미국) 끝내주는|That was awesome!|그거 끝내줬어!
I'm beat|(미국) 녹초야|I'm beat. I'm going to bed.|녹초야. 자러 갈래.`,
ex: `The team are playing really well this season.|팀이 이번 시즌 정말 잘하고 있다.|영국 집합명사 = 복수 동사
The team is playing really well this season.|팀이 이번 시즌 정말 잘하고 있다.|미국 집합명사 = 단수 동사
Have you got a minute?|잠깐 시간 있어?|영국
Do you have a minute?|잠깐 시간 있어?|미국
Traffic has gotten worse in this area.|이 지역 교통이 더 나빠졌다.|미국 gotten
Did you eat yet?|밥 먹었어?|미국 구어: 과거형
Have you eaten yet?|밥 먹었어?|영국: 현재완료
What are you doing at the weekend?|주말에 뭐 해?|영국 at the weekend
Shall we go?|갈까요?|영국에서 흔함
Fancy a cup of tea?|차 한잔할래?|영국 구어
I'm absolutely knackered.|완전히 녹초가 됐어.|영국 구어
Cheers, mate!|고마워, 친구!|영국
That concert was awesome!|그 콘서트 끝내줬어!|미국 구어`,
quiz: `미국 영어의 get 과거분사는?|gotten|got only|getten|gotted >> 미국은 gotten, 영국은 got.
"Fancy a cup of tea?"의 뜻은?|차 한잔할래?|차가 고급스럽네?|찻잔이 예쁘네?|차를 상상해 봐? >> 영국 구어 fancy = 원하다.
영국 영어에서 "주말에"는?|at the weekend|in the weekend|on weekend|by the weekend >> 미국은 on the weekend.
영국 가게에서 물건을 건네받으며 하는 "Cheers"의 뜻은?|고마워요|건배|미안해요|축하해요 >> cheers는 고마워, 건배, 잘 가 등 여러 뜻.
영국 표준 발음(RP)에서 car의 r은?|발음하지 않는다|미국보다 세게 굴린다|ㄷ처럼 발음한다|언제나 혀를 굴려 발음한다 >> 모음 뒤 r을 발음하지 않아요.` },
]);
