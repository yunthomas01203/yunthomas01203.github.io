/* 영어 709 — 고급(lv5) 문법 재설계 ③: g52(에세이 쓰기)와 g53(법률·공문 영어와 Plain English)을 각각 둘로 나눔 */
LL.terms('en', `
논지문|에세이 전체의 주장을 한 문장으로 밝힌 문장(thesis statement). 영어 논설문에서는 보통 서론의 마지막에 둔다.
주제문|단락의 첫머리에서 그 단락의 요점을 밝히는 문장(topic sentence).
재반박|예상되는 반론을 소개한 뒤 그 반론의 약점을 짚어 내 주장을 지키는 것. Critics argue … However, …
병렬 구조|나란히 놓인 말들을 같은 문법 모양으로 맞추는 것. to learn, to grow, and to connect.
Plain English|공문서·계약서를 일반인이 이해할 수 있게 짧은 단어, 짧은 문장, 능동태로 쓰자는 원칙.
`);

LL.replace('en', [
{ id: 'g52', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 107, title: `에세이 쓰기 ① 논지문과 단락: 결론부터, 한 단락에 한 생각`, sub: `서론의 hook·배경·논지문 · 좋은 논지문의 조건 · 본론 단락의 PEEL · 단락을 잇는 표현`, body: `
## 이 과에서 할 수 있게 되는 말
- **While remote work has some drawbacks, it ultimately benefits both employees and employers.** — 원격 근무에는 몇 가지 단점이 있지만, 궁극적으로 직원과 고용주 모두에게 이롭다. (논지문)
- **One major advantage of remote work is the flexibility it offers.** — 원격 근무의 주요 장점 중 하나는 그것이 주는 유연성이다. (주제문)
- **This demonstrates that flexibility can improve both well-being and productivity.** — 이는 유연성이 행복감과 생산성을 모두 높일 수 있음을 보여 준다. (분석)

앞에서 레지스터와 학술 문체로 **문장**을 다듬었어요. 이번에는 문장을 모아 **글**을 짜는 법이에요. 영어 논설 에세이(argumentative essay)는 구조가 정해져 있어서, 그 틀을 알면 시험·유학·업무 보고서 어디에서나 쓸 수 있어요.

## 왜 결론부터 쓸까요
한국어 글은 배경을 충분히 깔고 핵심 주장을 뒤에 두는 경우가 많아요. 영어 논설문은 독자가 첫 단락에서 글쓴이의 주장을 알 수 있어야 한다는 관례가 있어요. 그래서 서론 끝에 **논지문**을 두고, 본론의 각 단락은 그 단락의 요점인 **주제문**으로 시작해요. 독자는 각 단락의 첫 문장만 읽어도 글 전체의 뼈대를 알 수 있어요.

## 규칙 1: 서론 — hook, 배경, 논지문
- **Hook**(관심 끌기): **Imagine a world in which** no one ever had to commute to an office.
- **배경**: 왜 이 주제가 지금 중요한지 두세 문장으로 설명해요.
- **논지문**: 글 전체의 주장을 한 문장으로. While remote work has some drawbacks, it ultimately benefits both employees and employers **by** increasing flexibility, reducing costs, and improving productivity.
- 좋은 논지문은 논쟁의 여지가 있고, 구체적이며, 본론의 순서를 미리 보여 줘요.

## 규칙 2: 본론 단락 — PEEL
- **Point** 주제문: **One major advantage of** remote work is the flexibility it offers.
- **Evidence** 근거: **For instance**, parents can adjust their schedules around their children's needs.
- **Explanation** 분석: **This demonstrates that** flexibility can improve both well-being and productivity.
- **Link** 연결: **In addition to** flexibility, remote work also reduces costs.
- 한 단락에는 하나의 생각만 담아요. 근거를 나열만 하고 분석을 빠뜨리는 것이 가장 흔한 약점이에요.

## 규칙 3: 단락 안팎을 잇는 표현
- 더하기: **In addition**, … / **Furthermore**, … / **Moreover**, …
- 예시: **For instance**, … / **To illustrate**, …
- 분석: **This suggests that** … / **This is significant because** …
- 결과: **Therefore**, … / **As a result**, … / **Consequently**, …

## 비슷한 표현과의 차이: 약한 논지문과 강한 논지문
| 약한 논지문 | 문제 |
| Remote work has advantages and disadvantages. | 주장이 없음 (누구나 동의) |
| This essay is about remote work. | 주제만 말함 |
| Remote work is good. | 막연함, 근거 예고 없음 |
| While remote work has drawbacks, it benefits both sides by increasing flexibility and reducing costs. | 입장, 구체성, 구조 예고를 모두 갖춤 |

## 문체와 격식
- 에세이는 중립~격식체로 써요. 축약형(don't), gonna, 지나친 you를 피해요.
- In my opinion, I think는 짧은 시험 에세이에서는 허용되지만, 주장을 바로 말하는 편이 더 힘 있어요.
- 연결어를 문장마다 붙이면 기계적으로 보여요. 단락이 바뀔 때와 논리가 꺾일 때 주로 써요.

## 자주 하는 실수
- 서론에 논지문이 없거나, 두세 개의 주장이 섞여 있어요. → 한 문장으로 하나의 입장을 밝혀요.
- 근거(For instance …) 뒤에 바로 다음 근거로 넘어가요. → This shows that …으로 그 근거가 주장을 어떻게 뒷받침하는지 설명해요.

## 확인 문제
?? 영어 논설 에세이에서 논지문은 보통 어디에 있나요? :: 서론의 마지막
?? PEEL에서 가장 자주 빠지는 요소는? :: Explanation (분석)
?? Remote work has pros and cons.가 약한 논지문인 이유는? :: 입장이 없어서 논쟁의 여지가 없고 구조를 예고하지 않아요.

## 요약
| 부분 | 역할 | 대표 표현 |
| hook | 관심 끌기 | Imagine a world in which … |
| 논지문 | 전체 주장 한 문장 | While …, it ultimately … by … |
| 주제문 | 단락의 요점 | One major advantage of … is … |
| 근거 | 자료·사례 | For instance, … |
| 분석 | 근거의 의미 | This demonstrates that … |
| 연결 | 다음 단락으로 | In addition to …, … |`,
items: `thesis statement|논지문|Put your thesis statement at the end of the introduction.|논지문은 서론 끝에 두세요.
topic sentence|주제문|Each paragraph begins with a topic sentence.|각 단락은 주제문으로 시작한다.
Imagine a world in which|~한 세상을 상상해 보라|Imagine a world in which no one commuted.|아무도 출퇴근하지 않는 세상을 상상해 보라.
drawback|단점, 결점|Remote work has some drawbacks.|원격 근무에는 몇 가지 단점이 있다.
ultimately|궁극적으로|It ultimately benefits everyone.|그것은 궁극적으로 모두에게 이롭다.
One major advantage of|~의 주요 장점 하나는|One major advantage of it is flexibility.|그것의 주요 장점 하나는 유연성이다.
This demonstrates that|이는 ~임을 보여 준다|This demonstrates that the plan works.|이는 그 계획이 효과가 있음을 보여 준다.
To illustrate|예를 들어 설명하면|To illustrate, consider this case.|예를 들어 이 사례를 보자.
furthermore|게다가, 더욱이|Furthermore, it reduces costs.|게다가 비용도 줄여 준다.
consequently|그 결과|Consequently, sales fell.|그 결과 판매가 줄었다.`,
ex: `Imagine a world in which no one ever had to commute to an office.|아무도 사무실로 출근할 필요가 없는 세상을 상상해 보라.|hook
While remote work has some drawbacks, it ultimately benefits both employees and employers.|원격 근무에는 몇 가지 단점이 있지만, 궁극적으로 직원과 고용주 모두에게 이롭다.|논지문
It benefits both sides by increasing flexibility, reducing costs, and improving productivity.|그것은 유연성을 높이고, 비용을 줄이고, 생산성을 높임으로써 양쪽 모두에게 이롭다.|구조 예고
One major advantage of remote work is the flexibility it offers.|원격 근무의 주요 장점 중 하나는 그것이 제공하는 유연성이다.|주제문
For instance, parents can adjust their schedules around their children's needs.|예를 들어 부모는 아이들의 필요에 맞춰 일정을 조정할 수 있다.|근거
This demonstrates that flexibility can improve both well-being and productivity.|이는 유연성이 행복감과 생산성을 모두 높일 수 있음을 보여 준다.|분석
In addition to flexibility, remote work also reduces costs.|유연성 외에도 원격 근무는 비용을 줄여 준다.|연결
This is significant because commuting costs have risen sharply.|이것이 중요한 이유는 통근 비용이 급격히 올랐기 때문이다.|분석
To illustrate, consider a typical office worker in Seoul.|예를 들어 서울의 평범한 직장인을 생각해 보자.|예시 도입
Consequently, many companies have reduced their office space.|그 결과 많은 회사가 사무실 공간을 줄였다.|결과`,
quiz: `영어 논설 에세이에서 논지문의 위치는?|서론의 마지막|결론의 마지막|본론 중간|제목 바로 아래 >> 독자가 첫 단락에서 주장을 알 수 있게 서론 끝에 둬요.
본론 단락의 PEEL에서 가장 자주 빠지는 요소는?|Explanation (분석)|Point|Evidence|Link >> 근거가 주장을 어떻게 뒷받침하는지 설명해야 해요.
가장 좋은 논지문은?|While remote work has drawbacks, it benefits both sides by increasing flexibility and reducing costs.|Remote work has advantages and disadvantages.|This essay is about remote work.|Remote work is good. >> 입장, 구체성, 구조 예고.
근거 바로 뒤에 오기 알맞은 문장은?|This demonstrates that flexibility improves productivity.|In conclusion, remote work is good.|First of all, let me introduce myself.|Imagine a world without offices. >> 근거 다음에는 분석.
본론 단락의 첫 문장이 하는 일은?|그 단락의 요점을 밝힌다|글 전체를 요약한다|반론을 소개한다|독자의 관심을 끈다 >> 주제문.` },

{ id: 'g52b', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 108, title: `에세이 쓰기 ② 반론, 결론, 그리고 문장 다듬기`, sub: `반론 소개와 재반박 · 결론의 세 가지 일 · 병렬 구조 · 문장 길이의 리듬 · 군더더기 빼기`, body: `
## 이 과에서 할 수 있게 되는 말
- **Critics argue that remote work weakens team communication. However, this view overlooks the wide range of digital tools now available.** — 비판자들은 원격 근무가 팀 소통을 약화시킨다고 주장한다. 그러나 이 관점은 오늘날 쓸 수 있는 다양한 디지털 도구를 간과한다.
- **Ultimately, the question is not whether remote work will continue, but how we can make it work for everyone.** — 결국 문제는 원격 근무가 계속될지가 아니라, 어떻게 모두에게 효과적으로 만들 것인가이다.
- **Remote work saves time, reduces costs, and improves well-being.** — 원격 근무는 시간을 아끼고, 비용을 줄이고, 행복감을 높인다.

앞 과에서 서론의 논지문과 본론의 PEEL 단락을 배웠어요. 이번에는 글을 설득력 있게 만드는 **반론과 재반박**, 글을 닫는 **결론**, 그리고 마지막 퇴고에서 문장을 다듬는 법이에요.

## 왜 반대 의견을 일부러 소개할까요
내 주장만 늘어놓으면 독자는 '반대쪽 사정은 모르나?' 하고 의심해요. 예상되는 반론을 먼저 꺼내 공정하게 인정한 뒤, 그 약점을 짚어 내면 오히려 주장이 단단해 보여요. 이것을 **재반박**이라고 해요. 한국어 글의 '물론 ~라는 지적도 있다. 그러나 ~'와 같은 흐름이에요.

## 규칙 1: 반론 → 인정 → 재반박
- 반론 소개: **Critics argue that** … / **Some may object that** … / **It is true that** …
- 인정: **While this concern is valid**, … / **Admittedly**, …
- 재반박: **However, this view overlooks** … / **This argument fails to consider** … / **Nevertheless**, …
- While this concern is valid, it can be addressed through regular in-person meetings. 이 우려는 타당하지만, 정기적인 대면 회의로 해결할 수 있다.

## 규칙 2: 결론 — 다시 말하기, 묶기, 넓히기
- 논지문을 **다른 말로** 다시 말해요: In conclusion, the benefits of remote work clearly outweigh its costs.
- 본론의 핵심을 한두 문장으로 묶어요.
- 더 넓은 시사점이나 제언으로 끝내요: **Ultimately, the question is not whether** …, **but how** …
- 결론에서 새 논거를 꺼내지 않아요. In conclusion이 기계적으로 느껴지면 빼고 바로 시작해도 돼요.

## 규칙 3: 문장 다듬기
- **병렬 구조**: 나열하는 말의 모양을 맞춰요. ✗ saves time, reducing costs, and to improve well-being → ✓ saves time, reduces costs, and improves well-being.
- **길이의 리듬**: 긴 문장 사이의 짧은 문장은 강조가 돼요. The plan looked perfect on paper. **It failed.**
- **정확한 동사**: The study says … → The study **reveals / indicates / demonstrates** …
- **군더더기 빼기**: In my personal opinion, I think that … → I believe … / due to the fact that → because

## 비슷한 표현과의 차이: 반론을 다루는 세기
| 표현 | 반론을 얼마나 인정하나 |
| It is true that …, but … | 사실은 인정, 결론은 다름 |
| While this concern is valid, … | 우려가 타당함을 인정 |
| Admittedly, … | 약점을 솔직히 인정 |
| This view overlooks … | 반론이 놓친 점을 지적 |
| This argument is flawed because … | 반론 자체가 틀렸다고 반박 (가장 강함) |

## 문체와 격식
- 논설 에세이의 결론에서 '사람마다 생각이 다르다'로 끝내면 입장을 피한 것으로 보여요. 논지문의 입장을 지켜요.
- 수사 의문문이나 과장(everyone knows, always)은 연설에서는 효과적이지만, 학술 에세이에서는 근거 없는 단정으로 읽혀요.
- 퇴고 순서: 논지문 → 각 단락의 주제문 → 근거마다 분석 → 반론 처리 → 결론에 새 논거 없음 → 문장 수준(병렬, 군더더기, 축약형).

## 자주 하는 실수
- 반론을 소개만 하고 반박하지 않아요. → 소개 다음에는 반드시 However, … 로 답해요.
- 결론에 For example, …로 새 근거를 넣어요. → 결론은 묶고 넓히는 자리예요.

## 확인 문제
?? 반론을 소개할 때 쓰는 표현 하나는? :: Critics argue that … (또는 Some may object that …)
?? I like swimming, to run, and biking.을 병렬 구조로 고치면? :: I like swimming, running, and biking.
?? 결론에서 하지 말아야 할 것은? :: 새 논거를 추가하는 것

## 요약
| 단계 | 표현 |
| 반론 소개 | Critics argue that … |
| 인정 | While this concern is valid, … |
| 재반박 | However, this view overlooks … |
| 결론 다시 말하기 | In conclusion, … clearly outweigh … |
| 시사점 | The question is not whether …, but how … |
| 병렬 구조 | saves time, reduces costs, and improves … |
| 군더더기 빼기 | due to the fact that → because |`,
items: `Critics argue that|비판자들은 ~라고 주장한다|Critics argue that it is too expensive.|비판자들은 그것이 너무 비싸다고 주장한다.
Some may object that|~라고 반대할 사람도 있을 것이다|Some may object that it is risky.|위험하다고 반대할 사람도 있을 것이다.
overlook|간과하다|This view overlooks the costs.|이 관점은 비용을 간과한다.
valid|타당한|This concern is valid.|이 우려는 타당하다.
address|(문제를) 다루다, 해결하다|It can be addressed through meetings.|그것은 회의로 해결할 수 있다.
outweigh|~보다 크다, 능가하다|The benefits outweigh the costs.|이점이 비용보다 크다.
fail to consider|~을 고려하지 못하다|This argument fails to consider the risks.|이 주장은 위험을 고려하지 못한다.
flawed|결함이 있는|The argument is flawed.|그 주장에는 결함이 있다.
In conclusion|결론적으로|In conclusion, the plan should go ahead.|결론적으로 그 계획은 추진되어야 한다.`,
ex: `Critics argue that remote work weakens team communication.|비판자들은 원격 근무가 팀 소통을 약화시킨다고 주장한다.|반론 소개
However, this view overlooks the wide range of digital tools now available.|그러나 이 관점은 오늘날 사용할 수 있는 다양한 디지털 도구를 간과한다.|재반박
While this concern is valid, it can be addressed through regular in-person meetings.|이 우려는 타당하지만, 정기적인 대면 회의로 해결할 수 있다.|인정 + 재반박
Admittedly, not every job can be done from home.|인정하건대 모든 일을 집에서 할 수 있는 것은 아니다.|admittedly
This argument fails to consider the cost of commuting.|이 주장은 통근 비용을 고려하지 못한다.|재반박
In conclusion, the benefits of remote work clearly outweigh its costs.|결론적으로 원격 근무의 이점은 비용을 분명히 능가한다.|결론
Ultimately, the question is not whether remote work will continue, but how we can make it work for everyone.|궁극적으로 문제는 원격 근무가 계속될지가 아니라, 어떻게 모두에게 효과적으로 만들 것인가이다.|시사점
Remote work saves time, reduces costs, and improves well-being.|원격 근무는 시간을 아끼고, 비용을 줄이고, 행복감을 높인다.|병렬 구조
The plan looked perfect on paper. It failed.|그 계획은 서류상으로는 완벽해 보였다. 그리고 실패했다.|짧은 문장의 강조
The study reveals a clear link between sleep and memory.|그 연구는 수면과 기억 사이의 뚜렷한 연관성을 밝힌다.|정확한 동사
I believe that schools should start later.|나는 학교가 더 늦게 시작해야 한다고 생각한다.|군더더기 없이`,
quiz: `반론을 다룰 때 쓰는 흐름은?|Critics argue that…, However…|First of all…|In conclusion…|For example… >> 반론 소개 뒤 However로 재반박.
결론에서 하지 말아야 할 것은?|새로운 논거를 추가하는 것|논지문을 다시 말하는 것|핵심을 요약하는 것|시사점을 제시하는 것 >> 결론은 묶고 넓히는 자리.
"In my personal opinion, I think that"의 문제는?|불필요한 중복|문법 오류|너무 격식적|너무 짧다 >> 군더더기를 빼요.
병렬 구조가 올바른 문장은?|It saves time, reduces costs, and improves well-being.|It saves time, reducing costs, and to improve well-being.|It saves time, reduces costs, and improving well-being.|It saving time, reduces costs, and improve well-being. >> 나열하는 말의 모양을 맞춰요.
반론을 가장 강하게 부정하는 표현은?|This argument is flawed because…|It is true that…|While this concern is valid…|Admittedly… >> flawed = 결함이 있다.` },

{ id: 'g53', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 109, title: `법률 영어 읽기: shall, hereby, null and void`, sub: `계약서의 shall·may·shall not · here-·there- 복합어 · 겹쳐 쓰는 말과 라틴어 · 긴 조항 풀어 읽기`, body: `
## 이 과에서 할 수 있게 되는 말
- **The Tenant shall pay rent on the first day of each month.** — 임차인은 매월 1일에 임대료를 지급하여야 한다.
- **Any such clause shall be null and void.** — 그러한 조항은 무효로 한다.
- **Neither Party shall be liable for delays caused by force majeure.** — 어느 당사자도 불가항력으로 인한 지연에 대해 책임지지 않는다.

앞에서 레지스터를 배우면서 격식어와 수동태가 거리를 만든다는 것을 봤어요. 계약서·약관·법령은 그 격식의 끝에 있는 문체예요. 이 과의 목표는 법률 영어를 **쓰는** 것이 아니라 정확히 **읽는** 것이에요. 임대 계약, 서비스 약관, 근로 계약서를 영어로 받았을 때 핵심을 놓치지 않기 위해서예요.

## 왜 이렇게 쓸까요
법률 문서의 목표는 해석의 여지를 없애는 거예요. 그래서 수백 년 동안 법원에서 뜻이 굳어진 표현을 그대로 쓰고, 같은 뜻의 단어를 겹쳐 빈틈을 막고, 문서 안에서 쓸 용어를 미리 정의해요. 한국 법률문의 '~하여야 한다, ~할 수 있다, ~하여서는 아니 된다'가 고정된 틀인 것과 같아요. 영어에서는 조동사가 이 틀을 맡아요.

## 규칙 1: 조동사의 뜻이 일상과 달라요
- **shall** = 의무 '~하여야 한다': The Tenant **shall** pay rent monthly.
- **may** = 권리·재량 '~할 수 있다': The Landlord **may** terminate this Agreement. 임대인은 본 계약을 해지할 수 있다.
- **shall not** = 금지 '~하여서는 아니 된다': The Tenant **shall not** keep pets without written permission.
- 일상 영어에서 shall은 Shall we …? 정도로만 남았지만, 계약서에서는 미래가 아니라 **의무**예요. 최근의 쉬운 계약서는 shall 대신 must를 쓰기도 해요.

## 규칙 2: here-·there- 복합어, 겹쳐 쓰는 말, 라틴어
- **hereby** 이로써, **herein** 본 문서에서, **hereunder** 본 계약에 따라, **hereinafter** 이하, **thereof** 그것의, **whereas** ~인 바(계약서 앞부분의 배경 설명)
- 겹쳐 쓰는 말: **null and void** 무효, **terms and conditions** 약관, **cease and desist** 중지하다
- 라틴어·프랑스어: **bona fide** 진정한, 선의의 / **pro rata** 비례하여 / **force majeure** 불가항력 / **inter alia** 무엇보다도, 그 밖의 것들과 함께
- 대문자로 시작하는 the "Company", the "Services"는 계약서 안에서 **정의된 용어**예요. 그 정의대로만 읽어요.

## 규칙 3: 긴 조항 풀어 읽기
Notwithstanding the foregoing, in the event that either Party fails to perform its obligations hereunder, the other Party shall be entitled to terminate this Agreement upon thirty (30) days' written notice.
- notwithstanding the foregoing → despite what was said above 위 내용에도 불구하고
- in the event that → if 만약 ~하면
- hereunder → under this agreement 이 계약상의
- shall be entitled to → has the right to ~할 권리가 있다
- upon thirty (30) days' written notice → by giving notice in writing thirty days ahead 30일 전 서면 통지로
- 해석: 위 내용에도 불구하고, 어느 한쪽이 이 계약상 의무를 이행하지 않으면, 상대방은 30일 전 서면 통지로 계약을 해지할 수 있다.
- thirty (30)처럼 숫자를 글자와 괄호 숫자로 함께 쓰는 것은 오독을 막기 위한 관행이에요.

## 비슷한 표현과의 차이: 계약서 vs 일상
| 계약서 | 일상 영어 |
| The Tenant shall pay … | The tenant must pay … |
| The Landlord may … | The landlord can … |
| shall not | must not, cannot |
| in the event that | if |
| prior to | before |
| null and void | not valid |

## 문체와 격식
- 법률 영어는 읽을 수 있어야 하지만, 일반 이메일에서 흉내 내면 우스워요. I hereby send you the file.은 '본인은 이로써 파일을 송부함'처럼 들려요.
- 중요한 계약은 영어 실력만으로 판단하지 말고 전문가의 검토를 받는 것이 안전해요.

## 자주 하는 실수
- The Tenant shall pay …를 '임차인은 지급할 것이다'(미래)로 읽기 → ✓ '지급하여야 한다'(의무)
- 계약서의 may를 '~일지도 모른다'(추측)로 읽기 → ✓ '~할 수 있다'(권리)

## 확인 문제
?? 계약서에서 shall이 나타내는 것은? :: 의무
?? null and void의 뜻은? :: 무효
?? in the event that을 쉬운 말 한 단어로? :: if

## 요약
| 표현 | 뜻 |
| shall | ~하여야 한다 (의무) |
| may | ~할 수 있다 (권리) |
| shall not | ~하여서는 아니 된다 (금지) |
| hereby / herein / hereunder | 이로써 / 본 문서에서 / 본 계약에 따라 |
| null and void | 무효 |
| force majeure | 불가항력 |
| notwithstanding | ~에도 불구하고 |
| shall be entitled to | ~할 권리가 있다 |`,
items: `shall|(계약서) ~하여야 한다|The Tenant shall pay rent monthly.|임차인은 매월 임대료를 지급하여야 한다.
shall not|(계약서) ~하여서는 아니 된다|The Tenant shall not sublet the property.|임차인은 부동산을 전대하여서는 아니 된다.
hereby|이로써|The parties hereby agree as follows.|당사자들은 이로써 다음과 같이 합의한다.
hereunder|본 계약에 따라|its obligations hereunder|본 계약상의 의무
null and void|무효인|Any such clause shall be null and void.|그러한 조항은 무효로 한다.
terms and conditions|약관|Please read the terms and conditions.|약관을 읽어 주십시오.
force majeure|불가항력|delays caused by force majeure|불가항력으로 인한 지연
liable|법적 책임이 있는|Neither party shall be liable.|어느 당사자도 책임지지 않는다.
notwithstanding|~에도 불구하고|Notwithstanding the foregoing, …|위 내용에도 불구하고 …
be entitled to|~할 권리가 있다|The tenant is entitled to a refund.|임차인은 환불받을 권리가 있다.
terminate|(계약을) 해지하다|Either party may terminate this agreement.|어느 당사자든 본 계약을 해지할 수 있다.`,
ex: `The Tenant shall pay rent on the first day of each month.|임차인은 매월 1일에 임대료를 지급하여야 한다.|shall = 의무
The Landlord may enter the property with 24 hours' notice.|임대인은 24시간 전 통지로 해당 부동산에 출입할 수 있다.|may = 권리
The Tenant shall not keep pets without written permission.|임차인은 서면 허가 없이 반려동물을 키워서는 아니 된다.|shall not = 금지
Any such clause shall be null and void.|그러한 조항은 무효로 한다.|겹쳐 쓰는 말
Neither Party shall be liable for delays caused by force majeure.|어느 당사자도 불가항력으로 인한 지연에 대해 책임지지 않는다.|force majeure
The parties hereby agree as follows.|당사자들은 이로써 다음과 같이 합의한다.|hereby
Either Party may terminate this Agreement upon thirty (30) days' written notice.|어느 당사자든 30일 전 서면 통지로 본 계약을 해지할 수 있다.|숫자 이중 표기
The other Party shall be entitled to a full refund.|상대방은 전액 환불을 받을 권리가 있다.|be entitled to
Notwithstanding the foregoing, the Company may change these terms.|위 내용에도 불구하고 회사는 본 약관을 변경할 수 있다.|notwithstanding
By using the Services, you agree to these terms and conditions.|본 서비스를 이용함으로써 귀하는 본 약관에 동의합니다.|정의된 용어 Services
In the event that the payment is late, a fee of fifty dollars will apply.|결제가 지연될 경우 50달러의 수수료가 부과된다.|in the event that = if`,
quiz: `계약서에서 "shall"이 나타내는 것은?|의무|미래의 추측|제안|허가 >> 법률 영어의 shall은 '~하여야 한다'.
계약서의 "The Landlord may terminate this Agreement."에서 may의 뜻은?|해지할 권리가 있다|해지할지도 모른다|해지해야 한다|해지할 수 없다 >> 계약서의 may는 권리·재량.
"null and void"의 뜻은?|무효|무료|공백|부재 >> 같은 뜻의 말을 겹쳐 쓰는 법률 표현.
"force majeure"의 뜻은?|불가항력|강제 집행|군사력|주요 세력 >> 프랑스어에서 온 법률 용어.
"shall be entitled to"와 가장 가까운 말은?|has the right to|has to|is going to|is unable to >> 권리가 있다.` },

{ id: 'g53b', lv: 5, t: 'grammar', u: '① 문체와 고급 문법', o: 110, title: `공문 정형 표현과 Plain English: prior to → before`, sub: `pursuant to, in accordance with, please be advised · 짧은 단어로 바꾸기 · 능동태와 you · 명사화 풀기`, body: `
## 이 과에서 할 수 있게 되는 말
- **Prior to commencing work, please utilize the safety equipment. → Before you start work, please use the safety equipment.** — 작업 개시 전 안전 장비를 활용하시기 바랍니다. → 일을 시작하기 전에 안전 장비를 쓰세요.
- **Failure to comply will result in a fine. → If you don't follow these rules, you will have to pay a fine.** — 불이행 시 벌금이 부과됩니다. → 이 규칙을 지키지 않으면 벌금을 내야 합니다.
- **Please be advised that the office will be closed on Monday.** — 월요일에는 사무실이 휴무임을 알려 드립니다.

앞 과에서 계약서의 법률 영어를 읽었어요. 공문서, 회사 공지, 관공서 안내문도 비슷한 정형 표현을 많이 써요. 이 과에서는 그런 표현을 **읽고**, 반대로 내가 쓸 때는 **쉽게 바꾸는** 법을 배워요. 그 원칙을 **Plain English**라고 해요.

## 왜 쉽게 써야 할까요
공문 문체는 정확해 보이지만 일반 독자는 잘 읽지 못해요. 읽히지 않는 안내문은 아무리 격식이 있어도 실패한 글이에요. 그래서 영미권에서는 공문서를 쉽게 쓰자는 운동이 오래 이어졌어요. 영국에서는 1979년에 Plain English Campaign이 시작됐고, 미국은 2010년 Plain Writing Act로 연방 기관이 대중에게 쉬운 글을 쓰도록 했어요. 한국 공공기관이 어려운 한자어 행정 용어를 쉬운 말로 바꾸는 것과 같은 흐름이에요.

## 규칙 1: 공문 정형 표현 — 읽을 수 있어야 해요
- **pursuant to** Section 5 제5조에 따라 / **in accordance with** the rules 규칙에 따라
- **with respect to, regarding** ~에 관하여 / **in lieu of** ~ 대신에
- **prior to** ~ 이전에 / **subsequent to** ~ 이후에
- **at the discretion of** the manager 관리자의 재량으로
- **Please be advised that** … ~임을 알려 드립니다 / **Failure to comply will result in** … 불이행 시 ~하게 됩니다

## 규칙 2: 짧은 단어로 바꾸기
| 공문체 | Plain English |
| prior to | before |
| in the event that | if |
| in order to | to |
| at this point in time | now |
| with regard to | about |
| utilize | use |
| commence | start |
| due to the fact that | because |
| in the near future | soon |

## 규칙 3: 능동태, you, 짧은 문장, 명사화 풀기
- It is requested that you submit the form. → **Please submit** the form.
- Applications must be submitted by applicants by May 1. → **You must apply** by May 1.
- Failure to comply will result in a fine. → **If you don't follow** these rules, you will have to pay a fine.
- make a payment → **pay** / give consideration to → **consider** / conduct an investigation → **investigate**
- 한 문장에는 생각 하나. 20단어가 넘으면 나눌 수 있는지 살펴봐요.

## 비슷한 표현과의 차이: 같은 공지, 두 문체
| 공문체 | Plain English |
| Prior to commencing work, please utilize the safety equipment. | Before you start work, please use the safety equipment. |
| In the event that the payment is late, a fee will apply. | If you pay late, we will charge a fee. |
| Please be advised that the office will be closed. | The office will be closed. |
| Pursuant to Section 5, the agreement may be renewed. | Under Section 5, you can renew the agreement. |

## 문체와 격식
- Plain English는 **쉬운** 글이지 **허술한** 글이 아니에요. 법적 정의나 숫자는 그대로 정확하게 둬요.
- Please be advised that …은 정중하지만 관료적이고 차갑게 들릴 수 있어요. 동료에게는 Just a reminder that …, Please note that …이 부드러워요.
- 업무 이메일에서 utilize, prior to, in order to를 줄이기만 해도 글이 훨씬 읽기 쉬워져요.

## 자주 하는 실수
- 동료에게 ✗ Please utilize the attached template prior to submission. → ✓ Please use the attached template before you submit.
- ✗ Due to the fact that the train was late, … → ✓ **Because** the train was late, …

## 확인 문제
?? prior to의 Plain English는? :: before
?? It is requested that you reply by Friday.를 쉽게 쓰면? :: Please reply by Friday.
?? make a decision about을 동사 하나로? :: decide

## 요약
| 원칙 | 공문체 | Plain English |
| 짧은 단어 | utilize, commence | use, start |
| 짧은 연결어 | in the event that, due to the fact that | if, because |
| 능동태 | Applications must be submitted | You must apply |
| 독자에게 직접 | It is requested that you … | Please … |
| 명사화 풀기 | make a payment | pay |
| 결과를 분명히 | Failure to comply will result in … | If you don't …, you will … |`,
items: `pursuant to|~에 따라 (공문)|Pursuant to Section 5, the agreement may be renewed.|제5조에 따라 본 계약은 갱신될 수 있다.
in accordance with|~에 따라|in accordance with the rules|규칙에 따라
in lieu of|~ 대신에|a gift card in lieu of cash|현금 대신 상품권
prior to|~ 이전에 (공문)|Prior to the meeting, read the report.|회의 전에 보고서를 읽으세요.
at the discretion of|~의 재량으로|at the discretion of the manager|관리자의 재량으로
Please be advised that|~임을 알려 드립니다|Please be advised that the office is closed.|사무실이 휴무임을 알려 드립니다.
Failure to comply|불이행 시|Failure to comply will result in a fine.|불이행 시 벌금이 부과됩니다.
utilize|활용하다 (딱딱한 말)|Please utilize the equipment.|장비를 활용하시기 바랍니다.
Please note that|~에 유의해 주세요|Please note that prices may change.|가격이 바뀔 수 있음에 유의해 주세요.
Just a reminder that|~ 다시 알려 드려요|Just a reminder that the meeting is at 3.|회의는 3시라는 것 다시 알려 드려요.`,
ex: `Prior to commencing work, please utilize the safety equipment.|작업을 개시하기 전에 안전 장비를 활용하시기 바랍니다.|공문체
Before you start work, please use the safety equipment.|일을 시작하기 전에 안전 장비를 사용하세요.|Plain English
In the event that the payment is late, a fee will apply.|결제가 지연될 경우 수수료가 부과됩니다.|공문체
If you pay late, we will charge a fifty-dollar fee.|늦게 내시면 50달러 수수료를 부과합니다.|Plain English
Pursuant to Section 5, the agreement may be renewed annually.|제5조에 따라 본 계약은 매년 갱신될 수 있다.|pursuant to
Please be advised that the office will be closed on Monday.|월요일에는 사무실이 휴무임을 알려 드립니다.|공지 정형구
Failure to comply will result in a fine.|불이행 시 벌금이 부과됩니다.|공문체
If you don't follow these rules, you will have to pay a fine.|이 규칙을 지키지 않으면 벌금을 내야 합니다.|Plain English
It is requested that you submit the form by Friday.|금요일까지 양식을 제출해 주시기 바랍니다.|비인칭 공문체
Please submit the form by Friday.|금요일까지 양식을 제출해 주세요.|독자에게 직접
Refunds are given at the discretion of the manager.|환불은 관리자의 재량으로 이루어집니다.|at the discretion of
Just a reminder that the meeting starts at three.|회의가 3시에 시작한다는 것 다시 알려 드려요.|부드러운 사내 공지`,
quiz: `"in the event that"의 쉬운 말은?|if|because|before|although >> Plain English.
"prior to"의 Plain English는?|before|after|instead of|because of >> 쉽게 쓰기.
Plain English의 원칙이 아닌 것은?|긴 라틴계 단어를 쓴다|짧은 문장|능동태|독자에게 you로 말하기 >> 짧고 익숙한 단어를 써요.
"It is requested that you reply by Friday."를 Plain English로?|Please reply by Friday.|A reply is requested by Friday.|Replying by Friday is requested of you.|It is requested that a reply be made by Friday. >> 독자에게 직접, 능동으로.
"pursuant to Section 5"의 뜻은?|제5조에 따라|제5조 이전에|제5조 대신에|제5조에 반하여 >> pursuant to = ~에 따라.` },
]);
