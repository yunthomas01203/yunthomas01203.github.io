/* 영어 711 — 고급(lv5) 혼동 과 재설계: c5(뉘앙스 유의어)를 평가 · 말하다와 보다 · 정도와 범위 세 과로 나눔 */
LL.terms('en', `
함축 의미|사전의 뜻 말고 단어가 풍기는 긍정·부정의 느낌. slim(날씬한, 칭찬)과 skinny(비쩍 마른)는 함축 의미가 다르다.
연어|자연스럽게 함께 쓰이는 단어의 짝. make a mistake, heavy rain, a vast area.
`);

LL.replace('en', [
{ id: 'c5', lv: 5, t: 'confuse', u: '② 어휘와 표현', o: 205, title: `뉘앙스 유의어 ① 같은 성질, 다른 평가: slim과 skinny, famous와 notorious`, sub: `몸과 외모 · 성격 (frugal과 stingy, confident와 arrogant) · 평판 (famous와 notorious) · 칭찬이 모욕이 되는 순간`, body: `
## 이 과에서 할 수 있게 되는 말
- **She's tall and slim. / He's so skinny. Is he eating enough?** — 그녀는 키가 크고 날씬하다. / 그는 너무 비쩍 말랐어. 밥은 제대로 먹어?
- **The town is famous for its hot springs. / The area is notorious for traffic jams.** — 그 마을은 온천으로 유명하다. / 그 지역은 교통 체증으로 악명 높다.
- **My grandmother is very frugal.** — 우리 할머니는 아주 알뜰하시다.

중급과 중상급의 헷갈리는 단어 과에서 뜻이 다른 짝과 꼬리가 다른 형용사를 구별했어요. 고급의 마지막 관문은 **사전 뜻은 같아 보이는데 평가가 다른** 말이에요. 단어가 풍기는 이런 긍정·부정의 느낌을 **함축 의미**라고 해요.

## 왜 평가가 다른 단어가 따로 있을까요
한국어에도 '날씬하다/말라깽이다', '알뜰하다/인색하다', '자신감 있다/거만하다'가 있어요. 가리키는 성질은 같은데, 말하는 사람이 그것을 좋게 보느냐 나쁘게 보느냐가 단어에 들어 있어요. 영어도 같아요. 그래서 사전에서 '마른'을 찾아 skinny를 고르면 칭찬하려던 말이 걱정이나 놀림으로 들릴 수 있어요. 단어를 고를 때 '무슨 뜻인가'와 함께 '좋은 말인가'를 확인해야 해요.

## 규칙 1: 몸과 외모
- **slim, slender** 날씬한 (긍정): She's tall and slim.
- **thin** 마른 (중립, 때로 걱정): You look a bit thin. Are you OK?
- **skinny** 비쩍 마른 (구어, 부정 쪽): He's so skinny.
- **overweight** 과체중인 (중립, 완곡) / **fat** 뚱뚱한 (직접적이라 무례할 수 있음)

## 규칙 2: 성격
- **frugal, thrifty** 알뜰한 / **stingy, tight-fisted** 인색한: He's too stingy to buy anyone a coffee.
- **confident** 자신감 있는 / **arrogant, cocky** 거만한, 건방진
- **determined, persistent** 끈기 있는 / **stubborn, obstinate** 고집 센
- **curious** 호기심 많은 / **nosy** 참견하기 좋아하는
- **childlike** 아이처럼 순수한 / **childish** 유치한

## 규칙 3: 평판
- **famous, well-known** 유명한 / **renowned, celebrated** 명성이 높은 (격식, 칭찬)
- **notorious, infamous** 악명 높은: a notorious criminal, a notorious traffic jam
- infamous는 '유명하지 않은'이 아니라 '악명 높은'이에요. 강세도 첫음절에 와요(IN-fuh-mus).

## 비슷한 표현과의 차이: 긍정, 중립, 부정
| 긍정 | 중립 | 부정 |
| slim, slender | thin | skinny, scrawny |
| famous, renowned | well-known | notorious, infamous |
| confident | self-assured | arrogant, cocky |
| frugal, thrifty | economical | stingy, cheap |
| determined | persistent | stubborn |
| curious | inquisitive | nosy |
| childlike, youthful | young | childish, immature |

## 문체와 격식
- 영어권에서는 남의 몸에 대한 말 자체를 조심하는 편이에요. You've lost weight!도 칭찬으로 받아들이지 않는 사람이 있어요.
- cheap은 물건에 쓰면 '값싼, 싸구려', 사람에게 쓰면 '인색한'이에요. 저렴함을 좋게 말하려면 affordable, inexpensive를 써요.
- renowned, celebrated는 글과 소개말에 어울려요: a renowned architect 저명한 건축가.

## 자주 하는 실수
- ✗ She's a notorious singer.(칭찬 의도) → ✓ She's a **famous / renowned** singer.
- ✗ You look so skinny!(칭찬 의도) → ✓ You look great! / You look so **slim**!
- ✗ He's childish.(순수하다는 뜻으로) → ✓ He's **childlike**.

## 확인 문제
?? notorious의 뜻은? :: 악명 높은
?? 돈을 아껴 쓰는 사람을 칭찬할 때 frugal과 stingy 중? :: frugal
?? childlike와 childish의 차이는? :: childlike는 순수한(긍정), childish는 유치한(부정)

## 요약
| 성질 | 칭찬할 때 | 흉볼 때 |
| 마른 | slim | skinny |
| 돈을 아낌 | frugal | stingy |
| 자신을 믿음 | confident | arrogant |
| 뜻을 굽히지 않음 | determined | stubborn |
| 궁금해함 | curious | nosy |
| 아이 같음 | childlike | childish |
| 잘 알려짐 | famous, renowned | notorious |`,
items: `slim|날씬한 (칭찬)|She's tall and slim.|그녀는 키가 크고 날씬하다.
skinny|비쩍 마른|He's so skinny.|그는 너무 비쩍 말랐다.
frugal|알뜰한|My grandmother is very frugal.|우리 할머니는 아주 알뜰하시다.
stingy|인색한|He's too stingy to buy anyone a coffee.|그는 너무 인색해서 누구에게도 커피 한 잔 안 산다.
arrogant|거만한|He's talented but arrogant.|그는 재능은 있지만 거만하다.
stubborn|고집 센|She's as stubborn as a mule.|그녀는 황소고집이다.
nosy|참견하기 좋아하는|Our neighbor is very nosy.|우리 이웃은 참견을 아주 좋아한다.
childlike|아이처럼 순수한|She has a childlike curiosity.|그녀는 아이 같은 호기심을 지녔다.
childish|유치한|Stop being so childish.|그렇게 유치하게 굴지 마.
renowned|명성이 높은|a renowned architect|저명한 건축가
notorious|악명 높은|The area is notorious for traffic jams.|그 지역은 교통 체증으로 악명 높다.`,
ex: `She's tall and slim.|그녀는 키가 크고 날씬하다.|긍정
He's so skinny. Is he eating enough?|그는 너무 비쩍 말랐어. 밥은 제대로 먹어?|부정 쪽
You look a bit thin. Are you OK?|좀 말라 보이네. 괜찮아?|중립, 걱정
The town is famous for its hot springs.|그 마을은 온천으로 유명하다.|긍정
The area is notorious for traffic jams.|그 지역은 교통 체증으로 악명 높다.|부정
My grandmother is very frugal.|우리 할머니는 아주 알뜰하시다.|긍정
He's too stingy to buy anyone a coffee.|그는 너무 인색해서 누구에게도 커피 한 잔 안 산다.|부정
She's confident but never arrogant.|그녀는 자신감이 있지만 결코 거만하지 않다.|긍정과 부정의 대비
He's determined to finish the marathon.|그는 마라톤을 끝까지 뛰겠다고 굳게 마음먹었다.|긍정
Don't be so stubborn. Just listen for a minute.|그렇게 고집부리지 말고 잠깐만 들어 봐.|부정
Kids are naturally curious.|아이들은 원래 호기심이 많다.|긍정
I don't want to be nosy, but are you two dating?|참견하려는 건 아닌데, 너희 둘 사귀어?|nosy를 자기에게 써서 미리 양해 구하기
She was a renowned architect.|그녀는 저명한 건축가였다.|격식 칭찬`,
quiz: `"notorious"의 뜻은?|악명 높은|유명한 (칭찬)|무명의|새로운 >> 부정적 평가가 담긴 '유명한'.
칭찬으로 쓰기 알맞은 것은?|frugal|stingy|cheap|tight-fisted >> 알뜰함을 좋게 말하는 단어.
"childlike"와 "childish"의 차이는?|순수한 / 유치한|유치한 / 순수한|같은 뜻|아이의 / 어른의 >> 긍정과 부정.
친구에게 칭찬으로 "날씬해 보인다"고 할 때 가장 알맞은 것은?|You look so slim!|You look so skinny!|You look so scrawny!|You look so thin and weak! >> slim이 칭찬.
자신감을 부정적으로 평가하는 단어는?|arrogant|confident|self-assured|determined >> arrogant = 거만한.` },

{ id: 'c5b', lv: 5, t: 'confuse', u: '② 어휘와 표현', o: 205.2, title: `뉘앙스 유의어 ② 태도가 담긴 동사: claim과 admit, glance와 stare`, sub: `say 대신 쓰는 전달 동사 · 뉴스 동사가 드러내는 판단 · 시선의 길이와 감정 · 짝이 되는 전치사`, body: `
## 이 과에서 할 수 있게 되는 말
- **The company claims its product is completely safe.** — 그 회사는 자사 제품이 완전히 안전하다고 주장한다.
- **She finally admitted that she had made a mistake.** — 그녀는 마침내 실수를 인정했다.
- **She gazed out the window, lost in thought.** — 그녀는 생각에 잠겨 창밖을 바라보았다.

초급 헷갈리는 동사 과에서 say, tell, speak, talk와 see, look, watch를 구별했고, 중급 화법 과에서 explain, promise 같은 **전달 동사**를 배웠어요. 이번에는 말하는 사람의 **태도**와 보는 사람의 **감정**까지 동사 하나에 담는 말이에요.

## 왜 동사 하나에 태도가 들어갈까요
한국어는 '주장하다, 우기다, 마지못해 인정하다', '흘끗 보다, 빤히 보다, 노려보다'처럼 부사나 다른 동사로 태도를 더해요. 영어는 동사 자체가 그 태도를 품고 있는 경우가 많아요. 그래서 동사 선택이 곧 판단이 돼요. 뉴스에서 He said …와 He claimed …는 같은 말을 전하지만, claimed에는 '사실인지는 모르겠지만'이라는 기자의 거리 두기가 들어 있어요.

## 규칙 1: say 대신 쓰는 전달 동사
- **claim** 주장하다 (사실인지 의심의 여지): The company **claims** its product is completely safe.
- **insist** 강하게 우기다: He **insisted** that he was innocent. 그는 결백하다고 우겼다.
- **admit** (마지못해) 인정하다: She finally **admitted** that she had made a mistake.
- **imply** 넌지시 암시하다: Are you **implying** that I lied? 내가 거짓말했다는 거야?
- **point out** (사실을) 지적하다: He **pointed out** that the deadline was unrealistic.
- **boast, brag** 자랑하다 (부정): He's always **bragging** about his car.

## 규칙 2: 보는 방식 — 시선의 길이와 감정
- **glance** 흘끗 보다 (짧게, 일부러): He **glanced** at his watch.
- **catch a glimpse of** 언뜻 보다 (우연히, 잠깐): I **caught a glimpse of** the singer as she got into the car.
- **stare** 빤히 쳐다보다 (오래, 무례할 수 있음): Don't **stare** at people. It's rude.
- **gaze** 넋을 잃고 바라보다 (감탄·생각): She **gazed** out the window, lost in thought.
- **glare** 노려보다 (분노): He **glared** at me when I laughed.
- **peer** (잘 안 보여서) 자세히 들여다보다: She **peered** through the fog.

## 규칙 3: 짝이 되는 전치사와 틀
- glance **at**, stare **at**, glare **at**, gaze **at / out of / into**, peer **at / through / into**
- **claim that** … (✗ claim me that), **admit -ing** 또는 **admit to -ing**: He admitted taking the money.
- **insist that** … / **insist on -ing** (중상급 동사 패턴 ③ 과)

## 비슷한 표현과의 차이: 뉴스 동사가 드러내는 판단
| 동사 | 기자의 판단 |
| said, stated | 중립 (가장 기본) |
| claimed | 사실인지 확인되지 않음, 거리 두기 |
| alleged | (범죄 혐의를) 주장했다, 아직 입증되지 않음 |
| admitted | 불리한 사실을 인정함 |
| revealed | 숨겨져 있던 것이 새로 드러남 |
| insisted | 반박 속에서도 굽히지 않음 |

## 문체와 격식
- 기사와 보고서에서는 said가 가장 안전해요. claimed를 쓰면 의심을 내비치는 것이 되니 의도할 때만 써요.
- 학술 글에서는 argues, suggests, notes, observes가 자주 쓰여요: Smith (2020) argues that …
- stare는 무례하게 들릴 수 있지만 stare at the screen(화면을 멍하니 보다)처럼 사물에는 중립적으로 써요.

## 자주 하는 실수
- ✗ He claimed me that he was busy. → ✓ He **claimed that** he was busy. / He **told me** he was busy.
- ✗ Don't stare to me. → ✓ Don't **stare at** me.
- ✗ He admitted to steal the money. → ✓ He admitted **stealing** (또는 to stealing) the money.

## 확인 문제
?? 뉴스의 He claims that …이 주는 느낌은? :: 사실인지 확인되지 않은 주장이라는 거리 두기
?? '그는 시계를 흘끗 보았다'를 영어로? :: He glanced at his watch.
?? 화가 나서 노려보는 것은 gaze와 glare 중? :: glare

## 요약
| 동사 | 뉘앙스 |
| claim | 주장하다 (의심의 여지) |
| insist | 우기다 |
| admit | 마지못해 인정하다 |
| imply | 암시하다 |
| point out | 지적하다 |
| glance at | 흘끗 보다 |
| stare at | 빤히 보다 |
| gaze at | 넋을 잃고 보다 |
| glare at | 노려보다 |`,
items: `claim|주장하다 (의심의 여지)|The company claims its product is safe.|그 회사는 제품이 안전하다고 주장한다.
insist|우기다, 고집하다|He insisted that he was innocent.|그는 결백하다고 우겼다.
admit|(마지못해) 인정하다|She admitted that she was wrong.|그녀는 자기가 틀렸다고 인정했다.
imply|암시하다|Are you implying that I lied?|내가 거짓말했다는 거야?
point out|지적하다|He pointed out a mistake.|그는 실수 하나를 지적했다.
brag|자랑하다 (부정)|He's always bragging about his car.|그는 맨날 차 자랑이다.
allege|(혐의를) 주장하다|Police allege that he stole the money.|경찰은 그가 돈을 훔쳤다고 주장한다.
glance|흘끗 보다|He glanced at his watch.|그는 시계를 흘끗 보았다.
catch a glimpse of|언뜻 보다|I caught a glimpse of the singer.|그 가수를 언뜻 보았다.
stare|빤히 쳐다보다|Don't stare at people.|사람을 빤히 쳐다보지 마.
gaze|넋을 잃고 바라보다|She gazed at the stars.|그녀는 넋을 잃고 별을 바라보았다.
glare|노려보다|He glared at me.|그는 나를 노려보았다.
peer|자세히 들여다보다|She peered through the fog.|그녀는 안개 속을 자세히 들여다보았다.`,
ex: `The company claims its product is completely safe.|그 회사는 자사 제품이 완전히 안전하다고 주장한다.|거리 두기
She finally admitted that she had made a mistake.|그녀는 마침내 실수를 인정했다.|마지못해
He insisted that he was innocent.|그는 결백하다고 우겼다.|강하게 우김
Are you implying that I lied?|내가 거짓말했다는 거야?|암시
He pointed out that the deadline was unrealistic.|그는 마감이 비현실적이라고 지적했다.|사실 지적
He's always bragging about his new car.|그는 맨날 새 차 자랑이다.|부정적 자랑
He admitted taking the money.|그는 돈을 가져간 것을 인정했다.|admit + -ing
He glanced at his watch.|그는 시계를 흘끗 보았다.|짧게
I caught a glimpse of the singer as she got into the car.|그 가수가 차에 타는 모습을 언뜻 보았다.|우연히, 잠깐
Don't stare at people. It's rude.|사람을 빤히 쳐다보지 마. 무례해.|오래
She gazed out the window, lost in thought.|그녀는 생각에 잠겨 창밖을 바라보았다.|감탄·생각
He glared at me when I laughed.|내가 웃자 그는 나를 노려보았다.|분노
She peered through the fog, looking for the road.|그녀는 길을 찾으며 안개 속을 자세히 들여다보았다.|잘 안 보여서`,
quiz: `"그는 시계를 흘끗 보았다"|He glanced at his watch.|He stared at his watch.|He gazed his watch.|He glared to his watch. >> 짧게 보는 것은 glance at.
뉴스에서 "He claims that…"이 주는 느낌은?|사실인지 확인되지 않은 주장|확인된 사실|그가 사과한다|그가 농담한다 >> 거리 두기.
화가 나서 노려보는 것은?|glare|gaze|glance|peer >> glare = 분노의 시선.
"그는 돈을 훔친 것을 인정했다"|He admitted stealing the money.|He admitted to steal the money.|He admitted steal the money.|He admitted me that he stole the money. >> admit + -ing (또는 admit to -ing).
"그는 나에게 바쁘다고 했다"를 바르게 쓴 것은?|He told me he was busy.|He claimed me that he was busy.|He said me he was busy.|He insisted me that he was busy. >> claim, say, insist는 사람 목적어를 바로 받지 않아요.` },

{ id: 'c5c', lv: 5, t: 'confuse', u: '② 어휘와 표현', o: 205.4, title: `뉘앙스 유의어 ③ 정도와 범위: change와 transform, important와 crucial, large와 vast`, sub: `얼마나 바꾸나 · 얼마나 중요한가 · 무엇의 크기인가 · 유의어를 고르는 네 가지 기준`, body: `
## 이 과에서 할 수 있게 되는 말
- **The new law will transform the industry.** — 새 법은 업계를 완전히 바꿀 것이다.
- **It's crucial that we finish on time.** — 우리가 제시간에 끝내는 것이 매우 중요하다.
- **The project cost a substantial amount of money.** — 그 프로젝트에는 상당한 돈이 들었다.

앞의 두 과에서 평가(칭찬인가 흉인가)와 태도(어떤 마음으로 말하고 보나)가 다른 유의어를 구별했어요. 마지막 과는 **정도와 범위**가 다른 유의어예요. 얼마나 바꾸는지, 얼마나 중요한지, 무엇의 크기를 말하는지에 따라 단어가 갈려요. 그리고 어떤 명사와 짝을 이루는지, 곧 **연어**도 함께 봐야 해요.

## 왜 정도에 따라 단어가 갈릴까요
한국어는 '조금 바꾸다, 완전히 바꾸다'처럼 부사로 정도를 조절하는 일이 많아요. 영어도 그렇게 할 수 있지만, modify(조금 바꾸다), transform(완전히 바꾸다)처럼 정도가 동사 안에 든 단어를 즐겨 써요. 그래서 한 단어로 정확히 말할 수 있고, 글이 간결해져요. 대신 잘못 고르면 '살짝 고쳤다'를 '완전히 뜯어고쳤다'로 말하게 돼요.

## 규칙 1: 바꾸다 — 얼마나, 어떻게
- **change** 바꾸다 (중립)
- **alter** 일부를 고치다: alter a dress 옷을 수선하다 / alter the plan
- **modify** 조금 수정하다: modify the design slightly
- **adjust** 상황에 맞게 조정하다: adjust the volume / adjust to a new job
- **adapt** 적응하다, 각색하다: adapt to a new culture / adapt a novel for film
- **transform** 완전히 변모시키다: The new law will transform the industry.
- **convert** 다른 형태·용도로 바꾸다: convert the garage into an office

## 규칙 2: 중요한 — 얼마나 없어서는 안 되나
- **important** 중요한 (중립) / **major** 주요한 / **key** 핵심의: a key factor
- **significant** 의미 있는, 상당한 (통계에서는 '유의미한')
- **crucial, vital, essential** 없어서는 안 되는, 결정적인: It's crucial that we finish on time.
- **paramount** 무엇보다 중요한 (격식): Safety is paramount. 안전이 최우선이다.

## 규칙 3: 크기와 양 — 무엇의 크기인가
- **tiny, minute** 아주 작은 (minute이 '아주 작은'이면 '마이뉴트'에 가깝게 발음해요)
- **slight** 약간의: a slight increase / **minor** 사소한: a minor injury 가벼운 부상
- **huge, enormous, massive** 거대한 (말과 글 모두)
- **vast** 광대한: a vast area, the vast majority 대다수. 넓이·범위·양을 나타내는 명사와 어울려요. ✗ vast money (a vast amount of money는 가능)
- **substantial, considerable** 상당한 (양·정도, 격식): a substantial amount of money, considerable effort

## 비슷한 표현과의 차이: 유의어를 고르는 네 가지 기준
| 기준 | 질문 | 예 |
| 평가 | 칭찬인가 흉인가? | slim / skinny |
| 강도 | 중립인가 강조인가? | change / transform, look / stare |
| 문체 | 구어인가 격식인가? | big / substantial |
| 연어 | 어떤 명사와 짝인가? | a vast area / considerable effort |

## 문체와 격식
- paramount, substantial, considerable은 보고서·논문·공식 발표에 어울려요. 대화에서는 huge, really important가 자연스러워요.
- crucial, vital은 이미 강한 말이라 very보다 absolutely와 잘 어울려요: absolutely crucial.
- 학술 글의 significant는 '통계적으로 유의미한'으로 읽힐 수 있어요. 그냥 '중요한'이면 important, considerable이 오해가 없어요.

## 자주 하는 실수
- ✗ I altered my whole life.(완전히 바뀐 경우) → ✓ It **transformed** my life.
- ✗ a big injury → ✓ a **serious** injury / a **minor** injury
- ✗ They spent vast money. → ✓ They spent a **vast amount of** money. / a **considerable** amount of money

## 확인 문제
?? 옷 길이를 줄이는 '수선하다'에 알맞은 동사는? :: alter
?? '대다수'를 vast로? :: the vast majority
?? Safety is paramount.의 뜻은? :: 안전이 무엇보다 중요하다(최우선이다).

## 요약
| 뜻 | 약하게 | 중간 | 강하게 |
| 바꾸다 | modify, adjust | change, alter | transform |
| 중요한 | important | major, key, significant | crucial, vital, paramount |
| 작은 | slight, minor | small | tiny, minute |
| 큰 | considerable | large, substantial | huge, enormous, vast |`,
items: `alter|일부를 고치다, 수선하다|I need to alter this dress.|이 드레스를 수선해야 해요.
modify|조금 수정하다|We modified the design slightly.|우리는 디자인을 조금 수정했다.
adjust|조정하다, 적응하다|It took time to adjust to the new job.|새 일에 적응하는 데 시간이 걸렸다.
adapt|각색하다, 적응하다|The novel was adapted for film.|그 소설은 영화로 각색되었다.
transform|완전히 바꾸다|The new law will transform the industry.|새 법은 업계를 완전히 바꿀 것이다.
convert|다른 용도로 바꾸다|They converted the garage into an office.|그들은 차고를 사무실로 개조했다.
crucial|결정적인, 매우 중요한|It's crucial that we finish on time.|제시간에 끝내는 것이 매우 중요하다.
paramount|무엇보다 중요한|Safety is paramount.|안전이 최우선이다.
slight|약간의|There was a slight increase in sales.|판매가 약간 늘었다.
minor|사소한, 가벼운|He had a minor injury.|그는 가벼운 부상을 입었다.
vast|광대한, 막대한|the vast majority of people|대다수의 사람들
substantial|상당한|a substantial amount of money|상당한 액수의 돈`,
ex: `The new law will transform the industry.|새 법은 업계를 완전히 바꿀 것이다.|transform = 완전히
I need to alter this dress before the wedding.|결혼식 전에 이 드레스를 수선해야 해요.|alter = 일부 고치기
We modified the design slightly.|우리는 디자인을 조금 수정했다.|modify = 약간
It took me a few weeks to adjust to the new job.|새 일에 적응하는 데 몇 주가 걸렸다.|adjust to
The novel was adapted for film in 2005.|그 소설은 2005년에 영화로 각색되었다.|adapt = 각색
They converted the garage into a home office.|그들은 차고를 홈 오피스로 개조했다.|convert A into B
It's crucial that we finish on time.|우리가 제시간에 끝내는 것이 매우 중요하다.|crucial + that + 동사원형
Safety is paramount.|안전이 무엇보다 중요하다.|paramount (격식)
Sleep is a key factor in learning.|수면은 학습의 핵심 요인이다.|key
There was a slight increase in sales last month.|지난달 판매가 약간 늘었다.|slight
He suffered only a minor injury.|그는 가벼운 부상만 입었다.|minor
The vast majority of students passed the exam.|대다수의 학생이 시험에 합격했다.|vast의 연어
The project cost a substantial amount of money.|그 프로젝트에는 상당한 돈이 들었다.|substantial`,
quiz: `"광대한 지역"|a vast area|a vast money|a heavy area|a substantial area wide >> vast는 넓이·범위와 어울리는 연어.
"새 법은 업계를 완전히 바꿀 것이다"에 가장 알맞은 동사는?|transform|modify|adjust|alter >> 완전한 변모는 transform.
옷을 '수선하다'에 가장 알맞은 동사는?|alter|transform|convert|adapt >> 일부를 고치는 alter.
"가벼운 부상"|a minor injury|a slight injured|a small injure|a vast injury >> 사소한 = minor.
"안전이 무엇보다 중요하다"(격식)|Safety is paramount.|Safety is tiny.|Safety is slight.|Safety is minor. >> paramount = 최우선의.` },
]);
