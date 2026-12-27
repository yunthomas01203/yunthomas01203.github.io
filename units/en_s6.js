// en S6 — 새로 쓴 부분 (need + gate)
U.fill('en', 'S6-01', {
  meet: { scene: '대학원 세미나가 끝난 뒤. 두 사람이 원격 근무와 생산성을 다룬 논문의 논증을 뜯어봐요. 논문은 가상이에요.', lines: `A: I have to say, I found the paper pretty persuasive at first.|솔직히 처음엔 그 논문이 꽤 설득력 있다고 봤어요.
B: So did I, until I tried to map out the argument.|저도요, 논증을 도식으로 그려 보기 전까지는요.
A: Meaning what? The main claim is clear enough.|무슨 뜻이에요? 핵심 주장은 분명하잖아요.
B: The claim is. The warrant isn't. The whole argument hinges on the idea that lines of code measure productivity.|주장은 분명해요. 연결 고리가 아니에요. 논증 전체가 코드 줄 수로 생산성을 잴 수 있다는 생각에 달려 있어요.
A: And if it doesn't, the data may be sound but the conclusion doesn't follow.|그게 아니라면 자료는 멀쩡해도 결론은 따라 나오지 않겠네요.
B: Exactly. The author also fails to address self-selection. People chose whether to work from home.|바로 그거예요. 저자는 자기 선택 문제도 다루지 않아요. 재택 여부를 본인이 골랐거든요.
A: She does mention it in a footnote, to be fair.|공정하게 말하면 각주에서 언급은 해요.
B: Mentioning it is not the same as ruling it out. That said, the interview section is genuinely valuable.|언급하는 것과 배제하는 것은 달라요. 그렇긴 해도 면담 부분은 정말 값져요.
A: So your summary would separate what she shows from what she merely asserts.|그럼 요약문에서는 저자가 보여 준 것과 주장만 한 것을 나누겠군요.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **The author's central claim is that ...** — 저자의 핵심 주장은 …예요.
- **The argument hinges on the assumption that ...** — 그 논증은 …라는 가정에 달려 있어요.
- **The author fails to address ...** — 저자는 …를 다루지 않아요.
- **That said, ...** — 그렇긴 해도 …

## 논증의 부품
영어 학술 글은 대개 주장을 앞에 내놓고 근거를 대요. 부품 이름을 알면 어디가 약한지 짚을 수 있어요. 철학자 Stephen Toulmin의 모형을 간단히 쓰면 이래요.
| 부품 | 뜻 | 글 속 신호 |
| claim | 받아들여 달라는 주장 | I argue that, this suggests that |
| grounds / evidence | 근거 자료 | the data show, in a survey of |
| warrant | 근거에서 주장으로 건너가는 다리(가정) | since, given that, 흔히 생략 |
| qualifier | 확신의 범위 | largely, in most cases, may |
| rebuttal | 예상 반론과 예외 | admittedly, one might object |
| concession | 인정하는 부분 | granted, while it is true that |

약점은 대부분 **warrant**에 숨어 있어요. 글에 쓰여 있지 않기 때문이에요. "점수가 올랐다, 따라서 학생들이 더 많이 배웠다"에는 "점수는 배움을 잰다"는 다리가 빠져 있어요.

## 한국어와 비교
한국어 글은 배경을 충분히 깔고 끝에서 결론을 내는 흐름이 익숙해요. 영어 논문은 서론 끝의 **thesis statement**가 지도 노릇을 해요. 먼저 그 문장을 찾고, 단락마다 첫 문장(topic sentence)을 이으면 뼈대가 보여요.

## 흐름을 알려 주는 말
| 기능 | 표현 |
| 근거를 더함 | moreover, what is more |
| 방향을 바꿈 | yet, however, that said |
| 양보 | admittedly, to be sure |
| 결론 | it follows that, hence |
**To be sure**와 **admittedly**가 보이면 곧 **but**이 와요. 그 뒤가 필자의 진짜 입장이에요.

## 비판의 네 가지 질문
- 가정: **The argument rests on the assumption that** A measures B.
- 누락: **The author fails to address** alternative explanations.
- 근거: **The evidence does not warrant such a sweeping conclusion.**
- 비약: **It does not follow that** ... / This is a **non sequitur**.

## 비판적 요약의 짜임
1. 요약: 주장과 근거를 내 말로, 평가어 없이. **Kim argues that ...**
2. 전환: **While the study is valuable in that ..., it ...**
3. 평가: 약점 하나에 이유 하나. 강점도 구체적으로.
argue, contend는 저자의 주장이고 show, demonstrate는 내가 그 입증을 인정한다는 뜻이에요. 동의하지 않는 내용에 show를 쓰면 편을 든 셈이 돼요.

## 자주 하는 실수
- X: The author insists that ... → 논문의 주장에는 보통 **argues**. insist는 우긴다는 어감이 있어요.
- X: The argument hinges to → O: **hinges on**
- X: He fails addressing → O: **fails to address**
- X: That said와 however를 한 문장에 겹침 → 하나만 써요.

?? 요약 단락에 내 평가를 섞으면 왜 안 돼요? :: 독자가 저자의 말과 내 판단을 가를 수 없어져요. 요약과 평가는 문장이나 단락으로 나눠요.
?? The evidence is sound, but the conclusion doesn't follow는 무슨 뜻이에요? :: 자료에는 문제가 없지만 그 자료에서 그 결론이 나오지는 않는다는 뜻이에요.

## 요약표
| 할 일 | 표현 |
| 주장 소개 | The central claim is that |
| 의존 관계 | hinges on, rests on |
| 누락 지적 | fails to address, overlooks |
| 비약 지적 | it does not follow that |
| 균형 | that said, to its credit |`,
  read: { title: '서평 논문 발췌: Does Reading on Screens Weaken Comprehension?', intro: '읽기 전에: 가상의 학술 서평이에요. 소개된 연구의 주장, 근거, 숨은 가정, 그리고 평자의 최종 판단을 구분해 보세요.', lines: `In a recent monograph, Harlow contends that screen reading is eroding our capacity for sustained comprehension.|최근의 단행본에서 Harlow는 화면 읽기가 깊이 있는 이해를 지속하는 능력을 갉아먹고 있다고 주장한다.
Her evidence is a series of experiments in which students who read on tablets scored lower than those who read on paper.|그 근거는 태블릿으로 읽은 학생이 종이로 읽은 학생보다 낮은 점수를 받은 일련의 실험이다.
The differences, though modest, are consistent across three of the four studies.|차이는 크지 않지만 네 연구 중 셋에서 일관되게 나타난다.
To be sure, this is a more careful body of work than the alarmist essays that dominate public debate.|분명 이것은 대중 논쟁을 지배하는 호들갑스러운 글들보다 훨씬 신중한 작업이다.
Yet the leap from these results to a claim about our "capacity" is a long one.|그러나 이 결과에서 우리의 '능력'에 관한 주장으로 건너뛰는 것은 큰 도약이다.
The experiments measure performance on a single afternoon, not any lasting change in the reader.|실험이 재는 것은 어느 하루 오후의 수행이지, 읽는 사람에게 일어난 지속적 변화가 아니다.
The argument thus hinges on an unstated assumption: that habits formed on screens carry over to all reading.|따라서 이 논증은 말하지 않은 가정, 곧 화면에서 생긴 습관이 모든 읽기로 옮겨 간다는 가정에 기대고 있다.
Harlow offers no direct evidence for it.|Harlow는 이에 대한 직접 증거를 내놓지 않는다.
Nor does she consider that students may simply be less practiced at studying on tablets.|학생들이 단지 태블릿으로 공부하는 데 덜 익숙할 수 있다는 점도 고려하지 않는다.
That said, her call for long-term studies is timely and well argued.|그렇긴 해도 장기 연구가 필요하다는 그의 요청은 시의적절하고 논거도 탄탄하다.
The book is best read not as a verdict but as an agenda for research.|이 책은 판결문이 아니라 연구 과제 목록으로 읽는 것이 가장 좋다.`, qs: `평자가 지적한 숨은 가정은?|화면에서 생긴 습관이 모든 읽기로 옮겨 간다|종이는 화면보다 비싸다|학생은 태블릿을 싫어한다|네 연구의 결과가 모두 같다 >> an unstated assumption: that habits formed on screens carry over to all reading.
To be sure로 시작하는 문장의 역할은?|비판하기 전에 강점을 인정함|최종 결론을 내림|새로운 실험 결과를 소개함|저자의 주장을 그대로 반복함 >> 양보한 뒤 Yet에서 비판으로 돌아서요.
평자의 최종 판단에 가장 가까운 것은?|결론은 섣부르지만 연구 과제를 제시한 점은 값지다|실험 자료가 조작됐으니 읽을 가치가 없다|주장이 완전히 입증됐다|대중 에세이보다 못하다 >> not as a verdict but as an agenda for research.
대안 설명으로 제시된 것은?|학생들이 태블릿 공부에 덜 익숙했을 수 있다|종이책의 글자가 더 컸다|태블릿 학생이 더 어렸다|시험 시간이 달랐다 >> less practiced at studying on tablets.` },
  gate: { qs: `처음 읽은 글: "Cities with more libraries have less crime, so building libraries will cut crime." 숨은 가정을 짚은 말은?|The argument assumes that the libraries, not some third factor such as wealth, account for the difference.|The argument assumes that libraries are buildings with books in them.|The author fails to address how many books each library holds.|It does not follow that any city has both libraries and crime. >> 상관에서 인과로 건너뛰는 다리가 warrant예요. 제3의 요인을 배제하지 않았어요.
"그 논증은 설문 응답이 정직하다는 데 전적으로 달려 있어요."는?|The argument hinges entirely on the honesty of the survey responses.|The argument is hinged entirely to the survey responses are honest.|The argument entirely depends the honesty of the responses.|The argument hinges entirely that responses honest. >> hinge on + 명사(구)예요.
비판적 요약에서 요약 부분에 알맞은 문장은?|Ortiz argues that later school start times improve attendance, drawing on data from twelve districts.|Ortiz rightly proves that later start times are obviously a wonderful idea.|Ortiz wrongly insists on some nonsense about school start times.|I have always thought that school starts too early, and so does Ortiz. >> 요약은 평가어와 내 경험을 빼고 주장과 근거만 옮겨요.
"자료는 탄탄하지만 그런 포괄적 결론까지 뒷받침하지는 않아요."는?|The data are sound, but they do not warrant so sweeping a conclusion.|The data are sound, so they warrant such a sweeping conclusion.|The data are sound, but they do not warrant a so sweeping conclusion.|The data is sounding, but not warranting of sweeping conclude. >> warrant는 '정당화하다'이고, so + 형용사 + a + 명사 어순이에요.
약점을 말한 뒤 강점을 인정하며 균형을 잡는 말은?|That said, the case studies in chapter three are a real contribution.|Therefore, the case studies in chapter three are also flawed.|In other words, the whole book should be ignored.|What is more, the sampling is even weaker than I said. >> That said는 앞의 평가와 방향이 다른 말을 이어요.` },
});

U.fill('en', 'S6-02', {
  meet: { scene: '글쓰기 센터. 상담자가 문헌 검토 초고를 보며 학생과 이야기해요. 학자 이름과 연구는 가상이에요.', lines: `A: Right now your review reads like a list: Park says this, Ruiz says that, Chen says something else.|지금 검토문은 목록처럼 읽혀요. Park은 이렇게, Ruiz는 저렇게, Chen은 또 다르게 말했다는 식이죠.
B: I wanted to be fair to each of them.|각자를 공정하게 다루고 싶었어요.
A: Fair is good, but a review is a conversation you're moderating. Where do they agree?|공정한 건 좋지만, 문헌 검토는 당신이 사회를 보는 대화예요. 어디서 의견이 같죠?
B: Park and Ruiz both argue that feedback helps only when students act on it.|Park과 Ruiz는 둘 다 학생이 피드백을 실행에 옮길 때만 도움이 된다고 봐요.
A: Then lead with that. "Several studies argue that ..." and cite both.|그럼 그걸 앞세우세요. "여러 연구는 …라고 주장한다" 하고 둘 다 인용해요.
B: In contrast, Chen found benefits even when nothing was revised.|반면에 Chen은 아무것도 고치지 않아도 효과가 있었다고 했어요.
A: Good. Now, this sentence here sounds very unlike you.|좋아요. 그런데 여기 이 문장은 당신 말투가 전혀 아니네요.
B: I paraphrased it. I changed a few of the words.|바꿔 쓴 거예요. 단어 몇 개를 바꿨어요.
A: Swapping synonyms isn't paraphrasing. Close the book, say the idea aloud, then write it and cite it.|동의어로 갈아 끼우는 건 바꿔 쓰기가 아니에요. 책을 덮고 내용을 소리 내 말한 다음, 그걸 쓰고 출처를 다세요.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Several studies argue that ...** — 여러 연구가 …라고 주장해요.
- **In contrast, Chen (2021) found that ...** — 반면 Chen은 …를 발견했어요.
- **I paraphrased this part.** — 이 부분은 바꿔 썼어요.

## 인용, 바꿔 쓰기, 요약
| 방법 | 무엇을 옮기나 | 따옴표 | 출처 |
| quotation 직접 인용 | 원문 그대로 | 필요 | 필요(보통 쪽수까지) |
| paraphrase 바꿔 쓰기 | 한 대목의 생각을 내 문장으로 | 없음 | 필요 |
| summary 요약 | 글 전체의 요지를 짧게 | 없음 | 필요 |
어느 쪽이든 **출처는 반드시** 달아요. 내 문장으로 바꿔도 생각의 주인은 바뀌지 않아요.

## 한국어와 비교
한국어는 '~에 따르면, ~라고 한다'처럼 어미로 남의 말임을 표시해요. 영어는 **전달 동사**가 그 일을 하면서 내 평가까지 실어요.
| 동사 | 어감 |
| states, reports, notes | 중립 |
| argues, contends, maintains | 다툼이 있는 주장 |
| claims | 거리 두기(의심) |
| demonstrates, establishes | 입증을 인정 |
| acknowledges, concedes | 불리한 점을 인정 |

## 바꿔 쓰기의 방법
원문: "Feedback is effective only when learners are given time to apply it."
- 나쁜 예: Feedback is **useful** only when **students are provided** time to **use** it. (단어만 바꾼 patchwriting)
- 좋은 예: Lee (2019) argues that comments make little difference unless students have a chance to act on them.
뼈대를 바꿔요. only when → unless, 수동 → 능동, 주어 교체. 전문 용어는 억지로 바꾸지 않고, 원문의 인상적인 표현을 살리려면 따옴표를 써요.

## 종합: 저자가 아니라 주제로 묶기
| 관계 | 틀 |
| 일치 | Both A and B suggest that; Several studies argue that |
| 대조 | In contrast; Whereas A ..., B ... |
| 확장 | Building on this work, C shows |
| 공백 | What remains unclear is; Little is known about |
문헌 검토는 **공백(research gap)**으로 끝나야 내 연구가 들어설 자리가 생겨요.

## 인용 부호를 다듬는 법
- 생략은 말줄임표(...), 내가 끼운 말은 대괄호 [ ]
- 긴 인용은 따옴표 없이 들여 쓴 block quotation
- 형식(APA, MLA, Chicago)은 분야마다 달라요. 지정된 것을 따르세요.

## 자주 하는 실수
- X: According to Kim argues that → O: **According to** Kim, ... / Kim **argues** that ...
- X: discuss about feedback → O: **discuss** feedback
- X: Researches show → O: **Research shows** / Studies show
- X: 따옴표 없이 원문 구절을 그대로 둠 → 출처를 달아도 표절로 볼 수 있어요.

?? 내가 예전에 낸 과제 글을 다시 써도 괜찮아요? :: 허락 없이 재사용하면 self-plagiarism으로 볼 수 있어요. 학교 규정을 확인하고 밝히세요.
?? claims와 argues 중 무엇을 고를까요? :: 학술적 주장을 공정하게 옮길 때는 argues가 안전해요. claims는 믿기 어렵다는 뜻이 비칠 수 있어요.

## 요약표
| 할 일 | 표현 |
| 여럿 묶기 | Several studies argue that |
| 대조 | In contrast, whereas |
| 이어받기 | building on |
| 공백 | little is known about |
| 바꿔 썼음 | I paraphrased this |`,
  read: { title: '문헌 검토 예시: Feedback and Revision', intro: '읽기 전에: 학자 이름과 연구를 지어낸 가상의 문헌 검토 단락이에요. 자료가 저자 순이 아니라 어떤 관계로 묶였는지 보세요.', lines: `Research on written feedback has grown rapidly, yet its findings remain divided.|서면 피드백 연구는 빠르게 늘었지만 결과는 여전히 갈린다.
Several studies suggest that comments improve writing chiefly when students are required to revise (Park, 2018; Ruiz, 2020).|여러 연구는 학생이 고쳐 써야 할 때 주로 논평이 글쓰기를 향상시킨다고 시사한다(Park, 2018; Ruiz, 2020).
Ruiz, for instance, describes unrevised drafts as places where advice "goes to die" (p. 44).|예컨대 Ruiz는 고치지 않은 초고를 조언이 "죽으러 가는 곳"이라고 묘사한다(44쪽).
In contrast, Chen (2021) reports gains on later assignments even when no revision took place.|반면 Chen(2021)은 고쳐 쓰기가 없었는데도 이후 과제에서 향상이 있었다고 보고한다.
This discrepancy may stem from how improvement was measured.|이 불일치는 향상을 잰 방식에서 비롯됐을 수 있다.
Whereas Park and Ruiz compared drafts of the same essay, Chen compared different essays written weeks apart.|Park과 Ruiz는 같은 글의 초고들을 비교한 반면, Chen은 몇 주 간격으로 쓴 서로 다른 글을 비교했다.
The two lines of work, in other words, may be answering different questions.|다시 말해 두 갈래의 연구는 서로 다른 질문에 답하고 있는지도 모른다.
Building on Chen's design, Okafor (2022) found that the benefit was largest for feedback focused on organization.|Chen의 설계를 이어받아 Okafor(2022)는 글의 구성에 초점을 둔 피드백에서 효과가 가장 컸음을 발견했다.
Almost all of this work, however, involves first-year university students.|그러나 이 연구들은 거의 모두 대학 1학년생을 대상으로 한다.
Little is known about adult learners who write in a second language.|제2언어로 글을 쓰는 성인 학습자에 대해서는 알려진 바가 거의 없다.`, qs: `두 갈래 연구의 결과가 다른 이유로 추정한 것은?|향상을 잰 방식이 다름|Chen이 자료를 잘못 옮김|학생의 나이가 크게 다름|피드백을 말로 주었음 >> 같은 글의 초고와, 다른 글을 비교했어요.
직접 인용한 부분은?|goes to die|improvement was measured|different questions|adult learners >> 따옴표와 쪽수(p. 44)가 붙은 곳이에요.
이 글이 가리키는 연구 공백은?|제2언어로 쓰는 성인 학습자|대학 1학년생|글 구성에 관한 피드백|고쳐 쓰기의 정의 >> Little is known about adult learners who write in a second language.` },
  gate: { qs: `원문 "Sleep loss impairs judgment long before people feel tired."의 바꿔 쓰기로 가장 좋은 것은? (Moss, 2020)|According to Moss (2020), our decisions can deteriorate well before we notice any sense of fatigue.|Sleep loss damages judgment long before persons feel sleepy (Moss, 2020).|Sleep loss impairs judgment long before people feel tired.|Our decisions can deteriorate well before we notice any sense of fatigue. >> 뼈대를 바꾸고 출처를 달아야 해요. 단어만 갈거나 출처를 빼면 표절이 될 수 있어요.
세 자료 중 둘은 효과를, 하나는 무효를 말해요. 종합 문장으로 알맞은 것은?|While two studies report clear gains, a third finds no effect, possibly because it followed participants for only a week.|Study one says yes. Study two says yes. Study three says no.|All three studies demonstrate that the effect is beyond dispute.|The third study is wrong, since two is more than one. >> 관계를 드러내고 차이의 까닭을 신중히 짚어요.
저자의 주장에 거리를 두지 않고 중립적으로 옮기는 동사는?|The author reports that response rates fell.|The author pretends that response rates fell.|The author would have us believe that response rates fell.|The author alleges that response rates fell. >> alleges, would have us believe, pretends에는 의심이나 비난이 실려요.
"이 분야에서는 장기적 영향에 대해 알려진 것이 거의 없다."는?|Little is known about the long-term effects.|A little is known about the long-term effects.|Few is known about the long-term effects.|Little are known about the long-term effects. >> little(거의 없음)은 단수 동사와 써요. a little은 '조금은 있다'예요.
직접 인용에 내 설명을 끼워 넣은 올바른 표기는?|"They [the participants] reported feeling rushed."|"They (my note: the participants) reported feeling rushed."|"They the participants reported feeling rushed."|They "the participants" reported feeling rushed. >> 인용문 안에 더한 말은 대괄호로 표시해요.` },
});

U.fill('en', 'S6-03', {
  meet: { scene: '금요일 오후의 사무실. 워크숍 날짜가 바뀌어 두 사람이 누구에게 어떤 말투로 알릴지 상의해요.', lines: `A: The workshop's been moved to the nineteenth. Can you let people know?|워크숍이 19일로 옮겨졌어. 사람들한테 알려 줄래?
B: Sure. One message for everyone?|응. 모두에게 한 통으로?
A: I wouldn't. The team chat can be casual, but the client needs something more careful.|나라면 안 그래. 팀 채팅은 편해도 되지만 고객에게는 더 조심스러워야 해.
B: So for the team: "Heads-up, workshop's now on the 19th. Shout if that's a problem."|그럼 팀에는 "참고로 워크숍 19일로 바뀜. 곤란하면 말해 줘."
A: Perfect. And the client?|딱 좋아. 고객은?
B: "Just to let you know the date has changed. Sorry for the hassle!"|"날짜가 바뀐 걸 알려 드려요. 번거롭게 해서 미안!"
A: "Hassle" is a bit chatty. Try "We apologize for any inconvenience this may cause."|"hassle"은 좀 수다스러워. "불편을 드려 사과드립니다"로 해 봐.
B: And for the board? "We would be grateful if members could note the revised date."|이사회에는? "위원들께서 변경된 날짜를 유념해 주시면 감사하겠습니다."
A: That works. Just don't let it turn into a legal notice. Stiff isn't the same as polite.|좋아. 법률 통지문처럼만 만들지 마. 딱딱한 것과 공손한 것은 다르니까.` },
  vocab: `heads-up|미리 알림|Just a heads-up: the room has changed.|미리 알려 두는데, 방이 바뀌었어.
reschedule|일정을 다시 잡다|We've had to reschedule the review.|검토 회의 일정을 다시 잡아야 했어요.
bring forward|(일정을) 앞당기다|Can we bring the call forward to nine?|통화를 9시로 앞당길 수 있을까요?
push back|(일정을) 미루다|The launch has been pushed back a week.|출시가 일주일 미뤄졌어요.
at your earliest convenience|가능한 한 빨리(격식)|Please reply at your earliest convenience.|가급적 빨리 회신해 주시기 바랍니다.
regrettably|유감스럽게도|Regrettably, the session cannot go ahead.|유감스럽게도 그 회차는 진행할 수 없습니다.
inconvenience|불편|We apologize for any inconvenience.|불편을 드려 사과드립니다.
chatty|수다스러운, 편한 말투의|The email was a bit too chatty.|그 메일은 말투가 좀 너무 편했어요.
stilted|부자연스럽게 딱딱한|His formal English sounds stilted.|그의 격식 영어는 뻣뻣하게 들려요.
curt|퉁명스러운|A one-word reply can seem curt.|한 단어 답장은 퉁명스러워 보일 수 있어요.
deferential|깍듯이 떠받드는|The tone was polite without being deferential.|말투는 공손하되 굽실대지는 않았어요.
wording|표현, 문구|Could you check the wording of the notice?|공지의 문구를 확인해 줄래요?
tone down|수위를 낮추다|You might tone down the exclamation marks.|느낌표는 좀 줄이는 게 좋겠어요.
come across as|~한 인상을 주다|It may come across as rude.|무례하게 비칠 수 있어요.
strike the right note|알맞은 어조를 잡다|The apology struck just the right note.|그 사과문은 어조가 딱 맞았어요.
loop someone in|~도 함께 알게 하다|Can you loop in the finance team?|재무팀도 함께 알려 줄래요?
get back to someone|~에게 다시 연락하다|I'll get back to you by Monday.|월요일까지 다시 연락드릴게요.
for your information|참고로 알려 드리면|For your information, the venue is unchanged.|참고로 장소는 그대로입니다.`,
  read: { title: '하나의 소식, 세 가지 목소리', intro: '읽기 전에: 사무실 이전을 알리는 가상의 글 셋이에요. 첫째는 메신저, 둘째는 동료 메일, 셋째는 공식 공지예요. 어휘, 축약, 주어가 어떻게 달라지는지 보세요.', lines: `Guys, we're moving! New office from 3 March, two floors up. Grab your stuff Friday.|얘들아, 우리 이사해! 3월 3일부터 새 사무실, 두 층 위야. 금요일에 짐 챙겨.
Boxes are by the kitchen, so help yourselves.|상자는 부엌 옆에 있으니 가져다 써.
Hi all, just a quick note to say that our team will be moving to the fifth floor on 3 March.|모두 안녕하세요, 우리 팀이 3월 3일에 5층으로 옮긴다는 점 간단히 알려 드려요.
Could you pack up your desks by Friday afternoon?|금요일 오후까지 책상을 정리해 주실래요?
If anything's going to be a problem, just let me know.|곤란한 점이 있으면 말씀만 해 주세요.
Please be advised that the Research Department will relocate to Level 5 with effect from 3 March.|연구부가 3월 3일부로 5층으로 이전함을 알려 드립니다.
All personal items must be packed and labelled no later than 17:00 on Friday, 28 February.|개인 물품은 2월 28일 금요일 17시까지 포장하고 이름표를 붙여야 합니다.
Packing materials will be made available in the staff kitchen.|포장 자재는 직원 주방에 비치할 예정입니다.
Staff who anticipate any difficulty are invited to contact the Facilities Office.|어려움이 예상되는 직원은 시설 관리실로 연락해 주시기 바랍니다.
We apologize in advance for any disruption and thank you for your cooperation.|불편에 미리 사과드리며 협조에 감사드립니다.`, qs: `공식 공지에서 "grab your stuff"에 해당하는 내용은?|All personal items must be packed and labelled|Packing materials will be made available|Staff are invited to contact the Facilities Office|We apologize in advance >> 사람 대신 물건이 주어인 수동문이 됐어요.
동료 메일의 말투를 가장 잘 설명한 것은?|친근하지만 온전한 문장으로 부탁함|법령처럼 의무를 부과함|친구끼리의 속어만 씀|감정 없이 조항만 나열함 >> just a quick note, Could you ~? let me know.
세 글에서 공통으로 전하는 정보는?|3월 3일 이전|오후 5시 마감|시설 관리실 연락처|새 사무실의 면적 >> 날짜는 같고 말투만 달라요.` },
  gate: { qs: `메신저 "server's down again lol, no email till like 3"를 공식 공지로 바꾸면?|Email services are currently unavailable and are expected to be restored by 3 p.m.|The server is down again, which is funny, so no email until like 3.|Hey all, email's kaput till three-ish, sorry!|Be it known that electronic correspondence hath ceased until the third hour. >> 웃음 표시, like, 구어 축약을 빼되 옛 문투로 과장하지 않아요.
친구, 동료, 임원 순으로 알맞게 부탁한 것은?|Can you send it? / Could you send it over when you get a chance? / We would be grateful if you could forward the document.|We would be grateful if you could forward it. / Can you send it? / Send it.|Send it. / Send it, please. / Send it, please, sir.|Could you possibly be so kind? / Gimme it. / Can you send it? >> 상대와의 거리가 멀수록 간접적으로 말해요.
"회의가 취소됐음을 알려 드리게 되어 유감입니다."의 가장 알맞은 공지 문장은?|We regret to inform you that the meeting has been cancelled.|We are regret to inform you the meeting was cancel.|Sorry, meeting's off!|We regret informing you about to cancel the meeting. >> regret to inform you that + 절이 정형이에요.
격식 글의 어조가 섞여 어색한 문장은?|We would be grateful if you could chuck us the figures ASAP.|We would be grateful if you could send us the figures by Friday.|Please forward the figures at your earliest convenience.|Could you send the figures over by Friday? >> chuck, ASAP는 would be grateful의 격식과 부딪혀요.
윗사람에게 보낸 메일이 퉁명스럽게 비치지 않게 고친 것은?|Thank you for this. Unfortunately, I won't be able to join, but I'd be happy to send notes beforehand.|No. Can't.|I shall not attend.|Nah, gonna skip that one. >> 감사, 거절, 대안의 순서가 거리를 알맞게 잡아 줘요.` },
});

U.fill('en', 'S6-04', {
  meet: { scene: '칼럼 독서 모임. 이번 주 글은 온라인 토론 문화를 다룬 칼럼이에요. 글은 가상이에요.', lines: `A: Did anyone else notice how often she talks about debate as if it were a battle?|그 사람이 토론을 전투처럼 말하는 게 얼마나 잦은지 눈치챈 분 있어요?
B: Now that you mention it: "under fire", "defend your position", "shoot down".|듣고 보니 그러네요. "집중 포화", "입장을 방어하다", "격추하다".
C: But that's just how people talk. Those aren't really metaphors, are they?|그런데 그건 그냥 다들 쓰는 말이잖아요. 진짜 은유는 아니지 않아요?
A: That's what makes them powerful. We stop noticing them, and they keep steering us.|그래서 힘이 센 거예요. 우리가 알아차리지 못해도 계속 생각을 몰고 가거든요.
B: If argument is war, then changing your mind means losing.|토론이 전쟁이라면 생각을 바꾸는 건 패배가 되죠.
C: All right. Suppose she'd framed it as building something together. What changes?|좋아요. 함께 무언가를 짓는 것으로 그렸다면 뭐가 달라지죠?
B: Then an objection isn't an attack. It's finding a weak beam before the roof falls.|그럼 반론은 공격이 아니에요. 지붕이 무너지기 전에 약한 들보를 찾는 일이죠.
A: Though that frame has its limits too. Some views shouldn't be built on at all.|다만 그 틀에도 한계는 있어요. 애초에 그 위에 지으면 안 되는 견해도 있으니까요.` },
  vocab: `conceptual metaphor|개념 은유|"Time is money" is a conceptual metaphor.|"시간은 돈"은 개념 은유예요.
source domain|빗대는 쪽 영역|War is the source domain here.|여기서 빗대는 영역은 전쟁이에요.
target domain|설명되는 쪽 영역|The target domain is argument.|설명되는 영역은 토론이에요.
entailment|(은유에 딸려 오는) 함의|One entailment is that someone must lose.|딸려 오는 함의 하나는 누군가 져야 한다는 거예요.
connotation|함축, 말에 묻은 느낌|"Swarm" has a threatening connotation.|"swarm"에는 위협적인 느낌이 있어요.
dead metaphor|굳어 버린 은유|The "leg" of a table is a dead metaphor.|탁자의 "다리"는 굳어 버린 은유예요.
mixed metaphor|뒤섞인 비유|Avoid mixed metaphors in formal writing.|격식 글에서는 비유를 뒤섞지 마세요.
vivid|생생한|The image is vivid but misleading.|그 이미지는 생생하지만 오해를 불러요.
headwinds|맞바람, 역풍(악재)|The economy faces strong headwinds.|경제가 거센 역풍을 맞고 있어요.
soft landing|연착륙|The central bank is hoping for a soft landing.|중앙은행은 연착륙을 바라고 있어요.
overheat|과열되다|The housing market began to overheat.|주택 시장이 과열되기 시작했어요.
frame A as B|A를 B로 틀 짓다|The writer frames migration as a flood.|필자는 이주를 홍수로 틀 지어요.
draw on|~에서 끌어오다|The column draws on the language of medicine.|그 칼럼은 의학의 언어를 끌어와요.
shore up|떠받치다|The measures are meant to shore up confidence.|그 조치는 신뢰를 떠받치려는 거예요.
stem the tide|거센 흐름을 막다|Can anything stem the tide of closures?|폐업의 물결을 막을 방법이 있을까요?
lose steam|동력을 잃다|The recovery is losing steam.|회복세가 동력을 잃고 있어요.
on life support|연명 중인|The project is on life support.|그 사업은 간신히 연명 중이에요.
take something at face value|곧이곧대로 받아들이다|Don't take the image at face value.|그 비유를 곧이곧대로 받지 마세요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **The writer frames inflation as a disease.** — 필자는 물가 상승을 병으로 그려요.
- **This metaphor implies that someone must administer a cure.** — 이 은유는 누군가 치료해야 한다는 뜻을 품어요.
- **It draws on the language of medicine.** — 의학의 언어를 끌어와요.

## 개념 은유란
George Lakoff와 Mark Johnson은 Metaphors We Live By(1980)에서 은유가 시의 장식이 아니라 생각하는 방식이라고 보았어요. 낯설고 추상적인 것(**target domain**)을 몸으로 아는 것(**source domain**)에 빗대 이해한다는 거예요. 대문자로 적는 것이 관례예요.
| 개념 은유 | 일상 표현 |
| ARGUMENT IS WAR | attack a point, defend a claim, shoot down |
| TIME IS MONEY | spend time, save an hour, waste a day |
| MORE IS UP | prices rose, a high number, output fell |
| LIFE IS A JOURNEY | at a crossroads, go nowhere, a long way to go |
| IDEAS ARE FOOD | half-baked, digest the report, food for thought |

## 한국어와 비교
한국어에도 '시간을 쓰다', '논리를 공격하다'처럼 같은 그림이 많아요. 그래서 알아보기 쉬운 만큼 지나치기도 쉬워요. 다른 점은 낱말의 짝이에요. 영어는 **spend** time, **raise** a question, **weather** a crisis처럼 동사에 그림이 숨어 있어요.

## 분석의 네 단계
1. 표현을 인용해요: The author writes of a "tsunami" of claims.
2. 바탕 개념을 이름 붙여요: It casts claims as a natural disaster.
3. 함의를 펼쳐요: **highlighting**(무엇을 부각하나)과 **hiding**(무엇을 가리나)
4. 평가해요: It conveys urgency, but it obscures the fact that each claim is filed by a person.

## 문체와 수사의 층위
| 장치 | 꼴 | 효과 |
| metaphor | The city is a furnace. | 둘을 곧장 겹침 |
| simile | The city is like a furnace. | 비교임을 드러내 한발 물러섬 |
| personification | The market is nervous. | 사물에 마음을 줌 |
| metonymy | The White House said ... | 가까운 것으로 대신 가리킴 |
| dead metaphor | the foot of the hill | 비유로 느끼지 않음 |
신문 경제면은 **overheat, cool, engine, headwinds**처럼 기계와 날씨 그림을 즐겨 써요. 학술 글은 생생한 비유를 아끼지만 **framework, shed light on** 같은 굳은 비유는 가득해요.

## 자주 하는 실수
- X: She compares debate with a war(은유 분석에서) → O: She **frames** debate **as** war.
- X: draws from the language on war → O: **draws on** the language **of** war
- X: imply를 infer로 → 은유가 **implies**, 독자가 **infers**
- X: 한 문장에 비유를 겹침(We must grasp the nettle and steer the ship.) → 우스워져요.

?? 은유를 바꾸면 주장도 달라지나요? :: 사실은 그대로여도 자연스러워 보이는 해법이 달라져요. 범죄를 '짐승'으로 부르면 잡아 가두기가, '바이러스'로 부르면 원인 치료가 떠오르기 쉬워요.
?? 굳은 은유도 분석할 가치가 있나요? :: 있어요. 눈에 띄지 않는 만큼 전제를 조용히 심어요. 다만 모든 것을 의도로 읽지는 마세요.

## 요약표
| 할 일 | 표현 |
| 지목 | frames A as B, casts A as B |
| 출처 | draws on the language of |
| 함의 | implies that, carries the sense that |
| 가림 | obscures, plays down |
| 대안 | had she framed it as ... |`,
  gate: { qs: `처음 읽는 경제 칼럼: "The central bank must break inflation's fever." 바탕 그림은?|Inflation is framed as an illness that needs treatment.|Inflation is framed as an enemy army.|Inflation is framed as a journey toward a goal.|Inflation is framed as a building under construction. >> fever는 병의 말이에요.
위 문장을 "rein in inflation"으로 바꾸면 달라지는 점은?|Inflation now resembles a horse to be controlled rather than a sickness to be cured.|Inflation now resembles a disease that is getting worse.|The bank is now presented as a patient.|Nothing changes, because neither phrase carries any image. >> rein은 말의 고삐예요. 치료가 아니라 제어의 그림이 돼요.
은유의 가리는 효과를 짚은 평은?|Calling job losses a "storm" suggests that no one is responsible for them.|Calling job losses a "storm" uses five letters.|The word "storm" proves that the weather caused the job losses.|A "storm" is a metaphor, so the job losses are not real. >> 자연재해 그림은 누가 결정했는지를 흐려요.
뒤섞인 비유를 고쳐야 하는 문장은?|The new policy will plant the seeds that steer the ship out of the woods.|The new policy may help the economy weather the storm.|The talks have reached a crossroads.|The report sheds light on the problem. >> 씨앗, 배, 숲이 한 문장에서 부딪혀요.
"필자는 다른 그림으로 그렸어야 했다. 그랬다면 협력이 자연스러워 보였을 것이다."는?|Had she framed it as a shared garden, cooperation would have seemed natural.|If she frames it as a shared garden, cooperation would have seemed natural.|Had she frame it as a shared garden, cooperation will seem natural.|Would she have framed it as a garden, cooperation had seemed natural. >> Had + 주어 + p.p., 주어 + would have p.p.는 if를 뺀 가정법이에요.` },
});

U.fill('en', 'S6-05', {
  vocab: `one-on-one|일대일 면담|We have a one-on-one every other week.|우리는 격주로 일대일 면담을 해요.
performance|성과, 업무 수행|Her performance has dipped this quarter.|이번 분기에 그녀의 성과가 떨어졌어요.
constructive|건설적인|I'll try to keep this constructive.|건설적인 이야기가 되도록 할게요.
defensive|방어적인|He got defensive as soon as I raised it.|말을 꺼내자마자 그는 방어적이 됐어요.
workload|업무량|How manageable is your workload?|업무량은 감당할 만한가요?
burnout|소진, 번아웃|I'm worried you may be heading for burnout.|번아웃으로 가는 건 아닌지 걱정돼요.
follow-through|끝까지 해내기|Your ideas are great; the follow-through needs work.|아이디어는 훌륭한데 마무리는 손볼 필요가 있어요.
accountability|책임 있게 해내기|We agreed on dates to build in accountability.|책임 있게 하려고 날짜를 정했어요.
touch on|(화제를) 가볍게 꺼내다|I wanted to touch on the last release.|지난 출시 얘기를 잠깐 꺼내고 싶었어요.
hear someone out|끝까지 들어 주다|Let me hear you out first.|먼저 끝까지 들어 볼게요.
slip through the cracks|놓치고 빠지다|A few requests slipped through the cracks.|요청 몇 건이 빠졌어요.
fall short of|~에 못 미치다|The draft fell short of what we'd agreed.|초안이 합의한 수준에 못 미쳤어요.
step up|더 나서다, 분발하다|You really stepped up during the outage.|장애 때 정말 큰 역할을 했어요.
take on board|(의견을) 받아들이다|I've taken your point on board.|말씀하신 점은 새겨들었어요.
on the same page|같은 이해를 가진|Let's make sure we're on the same page.|서로 같게 이해했는지 확인해요.
moving forward|앞으로는|Moving forward, could you flag delays early?|앞으로는 지연을 일찍 알려 줄래요?
check in|중간에 확인하다|Shall we check in again on Friday?|금요일에 다시 점검할까요?
give someone the benefit of the doubt|선의로 봐 주다|I gave him the benefit of the doubt.|저는 그를 선의로 봐 줬어요.`,
  read: { title: '사내 안내서: Feedback That Can Be Heard', intro: '읽기 전에: 관리자용으로 지어낸 가상의 안내서예요. 완곡하게 말하는 것과 흐리게 말하는 것을 어떻게 구별하는지 보세요.', lines: `Most managers do not fail at feedback because they are too harsh.|대부분의 관리자가 피드백에 실패하는 것은 너무 가혹해서가 아니다.
More often, they soften the message until there is no message left.|그보다는 말을 누그러뜨리다가 전할 말이 아예 사라지는 경우가 더 많다.
"You might possibly want to think about timing at some point" sounds kind, but what is the listener supposed to do?|"언젠가 혹시 시간 관리를 생각해 보는 것도 좋을지 모르겠어요"는 친절하게 들리지만, 듣는 사람은 뭘 해야 하는가?
Tact concerns how you say something; it is no excuse for leaving it unsaid.|요령은 어떻게 말하느냐의 문제이지, 말하지 않을 핑계가 아니다.
Begin with what happened, not with what kind of person you think someone is.|그 사람이 어떤 사람이라고 생각하는지가 아니라 무슨 일이 있었는지로 시작하라.
"The report arrived two days after the deadline" can be discussed; "You're careless" can only be disputed.|"보고서가 마감 이틀 뒤에 왔어요"는 논의할 수 있지만, "당신은 덜렁대요"는 다툴 수밖에 없다.
Next, explain the effect, and then stop talking.|다음으로 그 영향을 설명하고, 그러고는 말을 멈춰라.
The silence that follows is uncomfortable, and it is also where the real conversation starts.|뒤따르는 침묵은 불편하지만, 진짜 대화가 시작되는 곳이기도 하다.
You may learn that the report was late because another team changed the figures twice.|다른 팀이 수치를 두 번 바꿔서 늦었다는 것을 알게 될 수도 있다.
That does not erase the problem, but it changes what a sensible solution looks like.|그렇다고 문제가 없어지지는 않지만, 합리적인 해법의 모양은 달라진다.
End by asking what support would help, and agree on one concrete step with a date.|어떤 지원이 도움이 될지 묻고, 날짜를 정한 구체적 행동 하나에 합의하며 끝내라.`, qs: `글에서 더 흔한 실패로 꼽은 것은?|너무 누그러뜨려 전할 말이 없어짐|너무 가혹하게 말함|면담을 너무 자주 함|날짜를 너무 빨리 정함 >> they soften the message until there is no message left.
"You're careless"가 좋지 않은 까닭은?|사실이 아니라 사람에 대한 판단이라 다툼이 됨|문법이 틀림|너무 완곡함|영향을 너무 자세히 설명함 >> can only be disputed.
침묵 뒤에 알게 될 수 있는 것은?|지연에 다른 원인이 있었다는 점|직원이 퇴사한다는 점|마감이 없었다는 점|보고서가 필요 없었다는 점 >> another team changed the figures twice.` },
  gate: { qs: `성과가 떨어진 동료와의 면담을 여는 말로 가장 알맞은 것은?|I wanted to touch on the last two sprints and hear how things have been for you.|We need to talk about why you've become so lazy.|I don't suppose there's anything, really, but never mind if not.|Your numbers are bad, so explain yourself. >> 화제를 분명히 밝히되 상대의 사정을 들을 자리를 열어요.
"그건 제 잘못이 아니었어요."라고 방어할 때의 좋은 대답은?|I hear you, and I'm not looking to assign blame. Can you walk me through what happened?|Well, it obviously was your fault.|Fine, let's forget I mentioned it.|Whose fault it is, I already decided. >> 받아 주되 화제를 접지 않고 사실로 돌아가요.
완곡하면서도 요청이 분명한 말은?|One thing you might consider is sending a short update every Thursday.|You might possibly want to perhaps think about things at some point.|Send updates or else.|Some people, not naming anyone, could maybe communicate. >> 완곡 표현은 하나면 충분하고, 행동과 때를 분명히 해요.
지원책을 묻는 말은?|What would make this easier, and how can I support you?|Why can't you just manage it like everyone else?|You'll support me in this, won't you?|Is it supported that you are how? >> 면담은 해법을 함께 정하며 끝나요.
면담 뒤 요약 메일에 알맞은 문장은?|We agreed that you'll flag any risk to a deadline at least three days ahead.|You promised to stop being a problem.|It was felt that things should perhaps be better somehow.|As discussed, you admitted everything. >> 합의한 구체적 행동을 평가 없이 적어요.` },
});

U.fill('en', 'S6-06', {
  meet: { scene: '기자회견 30분 전. 식품 회사의 홍보 담당자와 대표가 답변을 맞춰 봐요. 회사는 가상이에요.', lines: `A: Let's run through the hardest one. Did you know about the contamination before last Friday?|가장 어려운 것부터 해 보죠. 지난 금요일 전에 오염 사실을 알았습니까?
B: Mistakes were made, and we regret that some customers were affected.|실수가 있었고, 일부 고객께서 피해를 보신 것을 유감스럽게 생각합니다.
A: Stop there. Who made the mistakes? They'll pounce on that.|거기서 멈추세요. 누가 실수했는데요? 기자들이 바로 물고 늘어질 거예요.
B: All right. "A warning reached us on Monday, and we failed to act on it until Friday."|알겠어요. "월요일에 경고가 들어왔는데 금요일까지 조치하지 못했습니다."
A: Much stronger. It hurts, but it's true, and they'd find out anyway.|훨씬 나아요. 아프지만 사실이고, 어차피 밝혀질 거예요.
B: "We take full responsibility." Should I add "if anyone was harmed"?|"전적으로 책임을 지겠습니다." "피해를 본 분이 있다면"을 붙일까요?
A: Absolutely not. Twelve people are in hospital. There's no "if".|절대 안 돼요. 열두 명이 입원해 있어요. "만약"은 없어요.
B: And if they ask about the cause?|원인을 물으면요?
A: Say what you know, what you don't, and when you'll report back. Don't speculate.|아는 것, 모르는 것, 언제 다시 알릴지를 말하세요. 추측은 하지 말고요.` },
  vocab: `recall|(제품을) 회수하다|The company has recalled all affected batches.|회사는 해당 생산분을 모두 회수했어요.
contamination|오염|The source of the contamination is still unknown.|오염의 원인은 아직 모릅니다.
defect|결함|The defect was reported in March.|그 결함은 3월에 보고됐어요.
liability|(법적) 책임|An apology is not necessarily an admission of liability.|사과가 꼭 법적 책임의 인정은 아니에요.
negligence|과실, 태만|The firm denies negligence.|회사는 과실을 부인합니다.
oversight|감독, 또는 실수로 빠뜨림|There was a serious failure of oversight.|감독에 심각한 허점이 있었습니다.
compensation|보상|Affected families will be offered compensation.|피해 가족에게 보상을 제공하겠습니다.
inquiry|조사|An independent inquiry will be set up.|독립 조사 기구를 꾸리겠습니다.
allegation|(입증 전의) 혐의 제기|We are aware of the allegations.|제기된 의혹을 알고 있습니다.
speculate|추측해 말하다|I'm not going to speculate on the cause.|원인은 추측해 말하지 않겠습니다.
take responsibility for|~에 책임을 지다|We take full responsibility for this failure.|이번 실패에 전적으로 책임을 지겠습니다.
look into|조사하다|We are looking into how the warning was handled.|경고가 어떻게 처리됐는지 조사하고 있습니다.
fall short|기대에 못 미치다|Our checks fell short.|저희 점검이 부족했습니다.
come forward|(나서서) 알리다|A member of staff came forward in April.|한 직원이 4월에 알려 왔습니다.
cover up|은폐하다|No one is trying to cover anything up.|아무것도 숨기려는 사람은 없습니다.
in the public domain|공개돼 있는|That figure is already in the public domain.|그 수치는 이미 공개돼 있습니다.
to the best of our knowledge|저희가 아는 한|To the best of our knowledge, no other products are affected.|저희가 아는 한 다른 제품은 영향이 없습니다.
not in a position to|~할 처지가 아닌|We are not in a position to comment yet.|아직은 말씀드릴 수 있는 단계가 아닙니다.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **We take full responsibility for this.** — 이 일은 전적으로 저희 책임입니다.
- **We failed to act on the warning.** — 저희가 경고에 대응하지 못했습니다.
- **At this stage, we do not know the cause.** — 현 단계에서는 원인을 모릅니다.

## 책임은 주어에서 갈려요
같은 사건도 주어와 태에 따라 책임의 거리가 달라져요.
| 문장 | 책임의 거리 |
| We deleted the records. | 행위자가 맨 앞, 가장 직접적 |
| The records were deleted by our staff. | 행위자를 뒤로 |
| The records were deleted. | 행위자가 사라짐 |
| The records were lost. | 고의성도 흐려짐 |
| There was a loss of records. | 사건만 남음 |

**Mistakes were made.**는 누가 했는지 빼는 대표적인 회피 표현으로 자주 비판받아요. 과학 보고서의 수동태처럼 행위자가 중요하지 않을 때는 괜찮지만, 사과문에서는 숨김으로 들려요.

## 한국어와 비교
한국어는 주어를 생략해도 자연스러워 '심려를 끼쳐 드려 죄송합니다'처럼 말해요. 영어는 주어를 세워야 해서 누가 했는지가 문법에 드러나요. '유감입니다'와 '죄송합니다'의 차이도 커요. **We regret that ...**은 책임 인정 없이 안타까움만 말할 수 있고, **We apologize for ...ing**은 내 행동을 사과해요.

## 가짜 사과를 알아보는 법
| 유형 | 예 | 문제 |
| 조건부 | We're sorry if anyone was offended. | 피해를 가정으로 만듦 |
| 방향 바꾸기 | We're sorry you feel that way. | 상대의 감정 탓 |
| 축소 | A small number of users may have been impacted. | small, may로 줄임 |
| 변명 덧붙이기 | We're sorry, but ... | but 뒤가 앞을 지움 |

## 제대로 된 사과의 뼈대
1. 사실: **On 3 May, customer data was exposed because we failed to secure a server.**
2. 책임: **This was our fault.** / **We are responsible.**
3. 사과: **We are sorry.**
4. 대책과 일정: **We have shut the server down and will report by Friday.**

## 정당하게 한정하기
모르는 것은 한정해야 정직해요.
- **to the best of our knowledge**, **at this stage**, **based on what we know so far**
- **We cannot yet confirm ...** / **I'm not going to speculate.**
- **We are looking into it, and we will update you by 6 p.m.**
한정 뒤에는 **언제 알릴지**를 붙여야 회피로 들리지 않아요. No comment는 숨기는 것처럼 들리기 쉬워요.

## 자주 하는 실수
- X: We are sorry for make you worry. → O: sorry for **causing** you concern
- X: We take a full responsibility. → O: **take full responsibility**
- X: apologize the delay → O: **apologize for** the delay
- X: We are responsible of it. → O: responsible **for**

?? 수동태는 위기 대응에서 무조건 피해야 하나요? :: 아니에요. 피해자를 앞세울 때(Twelve people were hospitalized)는 알맞아요. 책임 주체를 숨길 때가 문제예요.
?? sorry라고 하면 법적 책임이 되나요? :: 나라와 법에 따라 달라요. 그래서 실제 상황에서는 법률 자문을 받고 문구를 정해요.

## 요약표
| 할 일 | 표현 |
| 인정 | We failed to ..., This was our fault |
| 책임 | take full responsibility for |
| 한정 | at this stage, so far |
| 조사 | are looking into |
| 약속 | will report back by |`,
  read: { title: '두 성명서: 같은 사고, 다른 문장', intro: '읽기 전에: 가상의 온라인 서점이 고객 정보 유출 뒤 낸 첫 성명과 고쳐 낸 성명이에요. 주어와 한정어가 어떻게 바뀌는지 비교하세요.', lines: `Statement 1: We are aware of reports that certain information may have been accessed.|성명 1: 저희는 특정 정보가 열람되었을 수 있다는 보도를 알고 있습니다.
The security of our customers has always been our highest priority.|고객의 보안은 언제나 저희의 최우선 과제였습니다.
We regret any concern this situation may have caused.|이 상황이 끼쳤을 수 있는 우려를 유감스럽게 생각합니다.
Statement 2: Last Tuesday, someone downloaded the names and email addresses of 40,000 of our customers.|성명 2: 지난 화요일, 누군가가 저희 고객 4만 명의 이름과 이메일 주소를 내려받았습니다.
They were able to do so because we had left a test server open to the internet.|저희가 시험용 서버를 인터넷에 열어 둔 탓에 가능했습니다.
This should not have happened, and the responsibility is ours.|일어나서는 안 될 일이었고, 책임은 저희에게 있습니다.
To the best of our knowledge, no passwords or card numbers were taken.|저희가 아는 한 비밀번호나 카드 번호는 유출되지 않았습니다.
We are still looking into whether the data has been shared.|자료가 퍼졌는지는 아직 조사 중입니다.
We have closed the server, informed the regulator and emailed every affected customer.|서버를 닫았고, 감독 기관에 알렸으며, 해당 고객 모두에게 메일을 보냈습니다.
We will publish what we have learned by 30 June.|6월 30일까지 파악한 내용을 공개하겠습니다.
We are sorry.|죄송합니다.`, qs: `첫 성명의 문제로 알맞은 것은?|누가 무엇을 잘못했는지 드러나지 않음|날짜가 너무 많음|책임을 지나치게 인정함|기술 용어가 너무 많음 >> may have been accessed, any concern this may have caused.
둘째 성명에서 정당한 한정 표현은?|To the best of our knowledge|highest priority|should not have happened|We are sorry >> 아직 다 알 수 없는 범위를 밝혀요.
유출이 가능했던 원인은?|시험용 서버를 열어 둠|고객이 비밀번호를 알려 줌|감독 기관의 실수|카드 회사의 결함 >> we had left a test server open to the internet.` },
  gate: { qs: `개인정보 유출 회견. "사고 전에 결함을 알았습니까?" 알았다면 가장 정직하고 책임 있는 답은?|Yes. An engineer raised it in March, and we did not act quickly enough.|Mistakes were made somewhere along the way.|We are sorry you feel that we knew.|Security has always been our top priority. >> 질문에 곧장 답하고 누가 무엇을 못 했는지 밝혀요.
예상 못 한 질문 "피해자가 몇 명입니까?" 아직 확정하지 못했을 때의 답은?|I can't give you a final figure yet. So far it is about 2,000, and we'll update you at six.|No comment.|Probably not many, I'd imagine.|It is a figure that numbers were affected by. >> 아는 범위와 모르는 범위, 다음 발표 시점을 말해요.
조건부 가짜 사과는?|We apologize if anyone was inconvenienced.|We apologize for exposing your data.|We are sorry that we failed to protect you.|This was our fault, and we are sorry. >> if가 붙으면 피해 자체를 가정으로 만들어요.
행위자를 분명히 밝힌 문장은?|Our team disabled the alarm system during maintenance.|The alarm system was disabled.|There was a disabling of the alarm system.|The alarm system went off line. >> 능동문의 주어가 책임 주체를 보여 줘요.
"추측은 하지 않겠습니다. 조사 결과가 나오면 알려 드리겠습니다."는?|I'm not going to speculate. We'll share the findings as soon as we have them.|I don't speculate, so there is nothing to find.|I'm not going to speculating. We share findings if we will have.|No speculation is being. Findings are when. >> 시간 접속사 as soon as 절에는 현재형을 써요.` },
});

U.fill('en', 'S6-07', {
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Think of it like a recipe.** — 조리법 같은 거라고 생각해 보세요.
- **Imagine that you could shrink yourself to the size of a molecule.** — 분자만큼 작아졌다고 상상해 보세요.
- **In plain terms, ...** — 쉽게 말해 …

## 전문가의 저주
아는 사람은 모르는 상태를 떠올리기 어려워요. 그래서 설명은 **청중이 이미 아는 것**에서 출발해야 해요. 한 번에 새 개념 하나, 새 용어 하나가 원칙이에요.

## 설명의 다섯 도구
| 도구 | 틀 | 쓰임 |
| 비유 | Think of it like ...; It works a bit like ... | 낯선 것을 익숙한 것에 |
| 상상 | Imagine that ...; Picture ... | 장면으로 끌어들임 |
| 풀이 | In plain terms; that is; what we call | 용어 설명 |
| 크기 | If an atom were the size of a marble, ... | 수를 감각으로 |
| 질문 | So why does this matter? | 길 안내 |

## 용어는 뜻을 먼저, 이름을 나중에
- 어려움: **Apoptosis, or programmed cell death, is essential.**
- 쉬움: **Cells can switch themselves off when they are damaged. Biologists call this apoptosis.**

## 비유에는 울타리를
비유는 어딘가에서 깨져요. 그 지점을 말하면 오히려 믿음을 얻어요.
- **The analogy isn't perfect: unlike a real recipe, ...**
- **Up to a point.** / **This is where the comparison breaks down.**

## 가정법으로 상상 끌어내기
지금 사실과 다른 상상은 과거형을 써요. **If your body were a city, white blood cells would be its police.** 실제로 일어날 수 있는 조건은 현재형이에요. **If you cut your finger, these cells rush to the wound.**

## TED식 강연의 뼈대
1. 이야기나 질문으로 열기: **Last winter, my daughter asked me something I couldn't answer.**
2. 큰 질문 제시
3. 비유 두 개로 풀기
4. 왜 중요한지
5. 첫 이야기로 돌아와 한 문장으로 닫기 (callback)

## 문체의 층위
| 논문 | 강연 |
| It has been demonstrated that | Scientists have shown that |
| facilitate | help |
| a substantial proportion of | a lot of, nearly half of |
| individuals | people, you and me |
강연에서는 **you**와 **we**, 짧은 문장, 되풀이를 써요. 다만 쉽게 말한다고 틀리게 말하면 안 돼요. **proves**, **always** 같은 과장을 피하고 **helps**, **tends to**로 범위를 지켜요.

## 자주 하는 실수
- X: Think it like a map. → O: Think **of** it **as/like** a map.
- X: Imagine that you are being able to → O: Imagine **you can / could**
- X: In plain term → O: In plain **terms**
- X: It likes a key. → O: It **is like** a key. / It **works like** a key.

?? like와 as는 어떻게 달라요? :: think of A as B는 A를 B로 본다는 뜻이고, it's like B는 B와 비슷하다는 비교예요. 구어에서는 think of it like도 흔해요.
?? 청중이 아이들이면 뭘 바꿔야 해요? :: 용어를 더 줄이고, 몸으로 겪은 것에 빗대고, 중간중간 질문을 던져요.

## 요약표
| 할 일 | 표현 |
| 비유 | Think of it like |
| 상상 | Imagine that, Picture this |
| 쉬운 말 | In plain terms, Put simply |
| 울타리 | The analogy breaks down here |
| 마무리 | So the next time you ... |`,
  read: { title: '강연 원고: How Your Headphones Make Silence', intro: '읽기 전에: 소음 제거 헤드폰의 원리를 설명하는, 새로 쓴 대중 강연 원고예요. 도입 이야기, 비유, 비유의 한계, 마무리를 찾아보세요.', lines: `The first time I switched them on during a long flight, I thought my ears had stopped working.|긴 비행 중에 처음 그걸 켰을 때, 저는 귀가 고장 난 줄 알았습니다.
The roar of the engines simply fell away.|엔진의 굉음이 그냥 사라져 버렸거든요.
How can a machine remove noise by playing more sound?|소리를 더 내서 어떻게 소음을 없앨 수 있을까요?
Think of sound as ripples on a pond, with crests going up and troughs going down.|소리를 연못의 물결이라고 생각해 보세요. 마루는 솟고 골은 내려가죠.
Now imagine sending in a second set of ripples, so that every crest meets a trough.|이제 두 번째 물결을 보내서 모든 마루가 골과 만나게 한다고 상상해 보세요.
They cancel each other out, and the water goes nearly flat.|둘은 서로를 지우고, 물은 거의 잔잔해집니다.
In plain terms, a tiny microphone listens to the noise, and the headphone plays its mirror image.|쉽게 말해, 작은 마이크가 소음을 듣고 헤드폰이 그 거울상을 틀어 주는 겁니다.
Physicists call this destructive interference.|물리학자들은 이것을 상쇄 간섭이라고 부릅니다.
The trick is not magic: it works best on steady, low sounds such as engines.|마술은 아닙니다. 엔진처럼 일정하고 낮은 소리에 가장 잘 듣습니다.
A sudden shout changes too quickly to be fully matched.|갑작스러운 외침은 너무 빨리 변해서 완전히 맞받기가 어렵습니다.
So the next time the world goes quiet at the press of a button, remember that you are hearing two noises agree to disappear.|그러니 다음에 버튼 하나로 세상이 조용해지면, 두 소음이 함께 사라지기로 한 것을 듣고 있다고 기억하세요.`, qs: `강연자가 소리를 빗댄 것은?|연못의 물결|도시의 교통|조리법|자물쇠와 열쇠 >> Think of sound as ripples on a pond.
destructive interference를 쉬운 말로 하면?|마이크가 들은 소음의 거울상을 틀어 서로 지움|귀를 두꺼운 솜으로 막음|엔진을 더 조용하게 만듦|모든 소리를 녹음해 저장함 >> the headphone plays its mirror image.
이 기술이 가장 잘 듣는 소리는?|일정하고 낮은 엔진 소리|갑작스러운 외침|높은 초인종 소리|모든 소리에 똑같이 >> steady, low sounds such as engines.` },
  gate: { qs: `중학생에게 "면역 기억"을 처음 설명하는 말로 가장 좋은 것은?|Think of your immune system as a guard that remembers a burglar's face.|Immunological memory is mediated by long-lived lymphocyte populations.|It is memory, which is immune, so it is immunological.|Your body never gets sick twice from anything. >> 아는 것에 빗대되 과장하지 않아요.
비유의 한계를 밝히는 말은?|The comparison only goes so far: unlike a guard, these cells don't decide anything.|The comparison is perfect in every way.|Compare is broken, so never mind the cells.|This is where the comparison breaks up with you. >> only goes so far, breaks down으로 한계를 말해요.
"지구가 사과만 하다면 대기는 그 껍질보다 얇을 거예요."는?|If the Earth were the size of an apple, the atmosphere would be thinner than its skin.|If the Earth is the size of an apple, the atmosphere will have been thinner than its skin.|If the Earth were size as apple, the atmosphere was thin than skin.|Would the Earth be an apple, the atmosphere is thinner skin. >> 사실과 다른 상상은 If + 과거(were), would + 원형이에요.
뜻을 먼저 주고 용어를 붙인 설명은?|Some metals let electricity flow with no resistance when very cold. We call this superconductivity.|Superconductivity is a superconducting phenomenon of superconductors.|Superconductivity. Zero resistance. Cryogenic. Cooper pairs. Questions?|As everyone knows, superconductivity needs no introduction. >> 현상을 먼저 그려 주면 용어가 붙을 자리가 생겨요.
강연 마무리로 첫 이야기를 불러오는 말은?|So, to go back to my daughter's question: now we can tell her why the sky is blue.|That's all. I have no more slides.|In conclusion, further research is needed, as stated in section four.|Anyway, whatever, thanks. >> 처음의 이야기로 돌아와 닫으면 청중이 길을 되짚어요.` },
});

U.fill('en', 'S6-08', {
  meet: { scene: '법률 상담 센터. 세입자가 임대차 계약서를 들고 와 해지 조항을 물어요. 계약 내용은 가상이에요.', lines: `A: I've got a job offer in another city. Can I just leave?|다른 도시에서 일자리 제안을 받았어요. 그냥 나가도 되나요?
B: Let's look at clause 14. "The Tenant may terminate this Lease early upon sixty days' written notice."|14조를 봅시다. "임차인은 60일 전 서면 통지로 이 계약을 조기 해지할 수 있다."
A: Great. So I send a text today and I'm gone in two months?|잘됐네요. 그럼 오늘 문자 보내고 두 달 뒤에 나가면 되죠?
B: Not quite. "Written notice" is defined earlier, and a text message doesn't count.|그렇진 않아요. "서면 통지"가 앞에 정의돼 있는데, 문자 메시지는 해당하지 않아요.
A: Oh. Is there anything else hiding in there?|아. 그 안에 숨은 게 또 있나요?
B: "Provided that the Tenant is not then in breach, and subject to payment of a fee equal to one month's rent."|"단, 그 시점에 임차인이 계약을 위반하고 있지 않아야 하며, 한 달 치 임대료에 해당하는 수수료를 납부해야 한다."
A: So if I'm late with next month's rent, I lose the right?|그럼 다음 달 임대료를 늦게 내면 그 권리를 잃나요?
B: If you're in breach when you give notice, yes, arguably. So pay on time and send it by registered post.|통지할 때 위반 상태라면 그렇게 해석될 수 있어요. 그러니 제때 내고 등기 우편으로 보내세요.` },
  vocab: `severability|(일부 무효 시) 나머지 존속|The severability provision keeps the rest in force.|분리 조항 덕에 나머지는 효력이 남아요.
lapse|(기한이 지나) 효력을 잃다|The option will lapse on 1 June.|그 선택권은 6월 1일에 효력을 잃어요.
breach|위반|A material breach gives the right to terminate.|중대한 위반은 해지권을 낳아요.
remedy|구제 수단, (위반을) 바로잡다|The Tenant has ten days to remedy the breach.|임차인은 10일 안에 위반을 바로잡아야 해요.
liability|(법적) 책임|The Landlord's liability is limited.|임대인의 책임은 제한돼요.
indemnify|손해를 보전해 주다|The Tenant shall indemnify the Landlord against claims.|임차인은 청구로 인한 임대인의 손해를 보전해야 한다.
forfeit|몰수당하다, 잃다|You may forfeit your deposit.|보증금을 잃을 수 있어요.
sublet|전대하다|The Tenant shall not sublet without consent.|임차인은 동의 없이 전대해서는 안 된다.
assign|(권리를) 양도하다|This lease may not be assigned.|이 임차권은 양도할 수 없어요.
consent|동의|Consent shall not be unreasonably withheld.|동의는 부당하게 거절해서는 안 된다.
waiver|권리 포기|A delay is not a waiver of any right.|지체가 권리 포기를 뜻하지는 않아요.
time is of the essence|기한 엄수가 핵심 조건임|Time is of the essence in this agreement.|이 계약에서는 기한이 본질적인 조건이에요.
subject to|~을 조건으로 하여|The offer is subject to references.|이 제안은 추천서 확인이 조건이에요.
without prejudice to|~에 영향을 주지 않고|This is without prejudice to any other right.|이는 다른 권리에 영향을 주지 않아요.
at its sole discretion|전적인 재량으로|The Landlord may, at its sole discretion, refuse.|임대인은 재량으로 거절할 수 있어요.
cure period|위반을 바로잡을 유예 기간|The lease allows a ten-day cure period.|계약은 10일의 시정 기간을 줘요.
liquidated damages|미리 정한 손해배상액|The contract sets liquidated damages for delay.|계약은 지연에 대한 배상액을 미리 정해요.
save as otherwise provided|달리 정한 경우를 빼고|Save as otherwise provided, fees are non-refundable.|달리 정한 바가 없으면 수수료는 환불되지 않아요.`,
  read: { title: '조항과 해설: Termination and Deposit', intro: '읽기 전에: 연습용으로 지어낸 임대차 조항과 쉬운 영어 해설이에요. 누가 의무를 지는지, 조건과 예외가 무엇인지 표시해 보세요.', lines: `14.1 The Tenant may terminate this Lease upon not less than sixty days' written notice to the Landlord.|14.1 임차인은 임대인에게 60일 이상 전에 서면 통지하여 이 계약을 해지할 수 있다.
14.2 Such right shall be exercisable only if the Tenant has paid all sums due at the date of the notice.|14.2 위 권리는 임차인이 통지일 현재 지급 기일이 된 모든 금액을 납부한 경우에만 행사할 수 있다.
14.3 Upon termination, the Landlord shall return the deposit within thirty days, less any reasonable cost of repairing damage, fair wear and tear excepted.|14.3 해지 시 임대인은 파손 수리의 합리적 비용을 공제한 보증금을 30일 안에 반환하여야 하며, 통상적인 마모는 제외한다.
14.4 The Landlord may, at its sole discretion, waive the notice period.|14.4 임대인은 전적인 재량으로 통지 기간을 면제할 수 있다.
In plain English: you can end the lease early if you tell the landlord in writing at least sixty days ahead.|쉬운 영어로: 최소 60일 전에 서면으로 알리면 계약을 일찍 끝낼 수 있습니다.
But you only have this right if you owe nothing on the day you give notice.|다만 통지하는 날에 밀린 돈이 없어야 이 권리가 있습니다.
The landlord must give back your deposit within thirty days.|임대인은 30일 안에 보증금을 돌려줘야 합니다.
They can take money out for damage, but not for the ordinary ageing that comes from normal use.|파손 비용은 뺄 수 있지만, 정상 사용에 따른 자연스러운 낡음에 대해서는 뺄 수 없습니다.
The landlord may let you leave sooner, but does not have to.|임대인은 더 빨리 나가게 해 줄 수 있지만, 그럴 의무는 없습니다.`, qs: `조기 해지권을 행사하기 위한 조건은?|통지일에 밀린 돈이 없어야 함|임대인의 동의를 받아야 함|보증금을 포기해야 함|새 임차인을 구해야 함 >> only if the Tenant has paid all sums due.
보증금에서 공제할 수 없는 것은?|통상적인 마모|임차인이 낸 파손의 수리비|합리적인 수리 비용|깨진 유리 교체비 >> fair wear and tear excepted.
14.4의 may가 뜻하는 것은?|면제해 줄 수 있으나 의무는 아님|반드시 면제해야 함|면제해서는 안 됨|임차인이 면제를 정함 >> may는 권한, shall은 의무예요. at its sole discretion이 재량을 더해요.` },
  gate: { qs: `처음 보는 조항: "The Landlord may terminate this Lease at any time upon seven days' notice." 짚어 줄 위험은?|The landlord can end the lease for any reason with only a week's warning.|You can end the lease with a week's warning.|The landlord must keep the lease for at least seven years.|The landlord has to give a good reason before ending it. >> 주어가 Landlord이고 사유 요건 없이 7일 통지만 있어요.
"The Tenant shall not sublet without the Landlord's prior written consent."의 쉬운 해설은?|You can't rent the place to someone else unless the landlord agrees in writing first.|You can rent it to anyone and tell the landlord afterwards.|The landlord will sublet it for you in writing.|You must not ever sublet, even if the landlord agrees. >> without prior consent는 '먼저 동의를 받지 않으면 안 된다'예요.
"The deposit shall be forfeited in the event that the Tenant vacates before the end of the term."의 뜻은?|If you move out early, you lose the deposit.|If you move out early, the deposit is doubled.|You get the deposit back before the end of the term.|The deposit is paid only if you stay past the term. >> forfeit는 잃다, in the event that은 if예요.
"Consent shall not be unreasonably withheld."의 해설은?|The landlord can say no, but only for a sensible reason.|The landlord can never say no.|The landlord can say no for any reason at all.|The tenant may not ask for consent without reason. >> 거절은 가능하되 부당해서는 안 돼요.
의뢰인에게 의무와 예외를 함께 풀어 주는 말은?|This means you must pay the fee, unless the landlord has broken the agreement first.|This means you may pay the fee, if ever you like.|This means the fee is null, so unless you pay.|This mean you must to pay fee unless of the breach. >> must로 의무를, unless로 예외를 분명히 해요.` },
});

U.fill('en', 'S6-09', {
  meet: { scene: '정치 토론 모임. 시의 새 요금 정책을 두고 두 후보가 쓴 말을 비교해요. 후보와 정책은 가상이에요.', lines: `A: One candidate calls it a "congestion charge". The other calls it a "driving tax".|한 후보는 "혼잡 통행료"라고 하고, 다른 후보는 "운전세"라고 해요.
B: Same policy, surely. Does the wording really matter?|같은 정책이잖아요. 말이 정말 중요할까요?
A: Think about what each one brings to mind. A charge is something you pay for using a service.|각각 뭘 떠올리게 하는지 생각해 봐요. charge는 서비스를 쓴 값으로 내는 거예요.
B: And a tax is something the government takes from you.|그리고 tax는 정부가 가져가는 거고요.
A: Right. "Congestion" points at a problem to be solved. "Driving" points at ordinary people doing ordinary things.|맞아요. "혼잡"은 풀어야 할 문제를 가리키고, "운전"은 평범한 일을 하는 평범한 사람들을 가리켜요.
B: So neither term is neutral?|그럼 어느 말도 중립이 아닌 건가요?
A: I'd say "road-use fee" comes closer, though even that is a choice.|"도로 이용 요금"이 그나마 가깝겠지만, 그것도 하나의 선택이죠.
B: Fine, but don't pretend only the other side does it.|좋아요, 그래도 상대 쪽만 그런다는 식으로 말하진 마세요.
A: Fair point. Let's go through both speeches and mark the frames, ours included.|맞는 말이에요. 두 연설을 다 훑으며 틀을 표시해 봐요, 우리 것까지 포함해서.` },
  vocab: `framing|프레이밍, 틀 짓기|The framing shapes how voters see the issue.|틀 짓기가 유권자의 시각을 좌우해요.
loaded term|치우친 뜻이 실린 말|"Regime" is often a loaded term.|"regime"은 흔히 치우친 말이에요.
euphemism|완곡어|"Downsizing" is a euphemism for layoffs.|"downsizing"은 해고의 완곡어예요.
spin|유리하게 돌려 말하기|Both campaigns put their own spin on the figures.|양쪽 캠프가 수치를 입맛대로 풀었어요.
soundbite|짧게 잘라 쓰기 좋은 말|The line was written to be a soundbite.|그 문장은 인용되라고 쓴 거예요.
rhetoric|수사, 말솜씨|The rhetoric was stronger than the policy.|정책보다 수사가 더 강했어요.
doublespeak|본뜻을 흐리는 겉치레 말|Calling cuts "efficiencies" sounds like doublespeak.|삭감을 "효율화"라 부르는 건 말장난처럼 들려요.
constituent|지역구 주민|He claims to speak for his constituents.|그는 지역 주민을 대변한다고 해요.
pledge|공약|The pledge was quietly dropped.|그 공약은 슬그머니 빠졌어요.
levy|부과금, 부과하다|The city may levy a fee on heavy vehicles.|시는 대형 차량에 요금을 부과할 수 있어요.
partisan|당파적인|The analysis tries not to be partisan.|그 분석은 당파적이지 않으려 해요.
appeal to|~에 호소하다|The speech appeals to fear of change.|그 연설은 변화에 대한 두려움에 호소해요.
dog whistle|특정 집단만 알아듣는 암시|Critics called the phrase a dog whistle.|비판자들은 그 표현이 은근한 신호라고 했어요.
talking point|미리 맞춘 논점|Every spokesperson repeated the same talking point.|대변인마다 같은 논점을 되풀이했어요.
play up|부각하다|She played up the cost to families.|그녀는 가계 부담을 부각했어요.
play down|축소해 말하다|He played down the health benefits.|그는 건강상의 이점을 축소해 말했어요.
cast as|~로 그리다|The plan was cast as an attack on workers.|그 계획은 노동자에 대한 공격으로 그려졌어요.
stay on message|정해진 말에서 벗어나지 않다|The candidate stayed on message all night.|그 후보는 밤새 정해진 말만 했어요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **They frame it as a matter of fairness.** — 그들은 이것을 공정성의 문제로 틀 지어요.
- **The choice of words suggests that ...** — 낱말 선택은 …를 시사해요.
- **Compare that with the second speech.** — 둘째 연설과 비교해 보세요.

## 프레이밍이란
같은 사실을 어떤 틀에 넣느냐에 따라 문제, 책임자, 해법이 달라 보이게 만드는 일이에요. "90% 생존"과 "10% 사망"은 같은 수치지만 느낌이 달라요. 거짓말 없이도 강조와 생략으로 방향이 생겨요.

## 어디에 틀이 숨나
| 자리 | 예 | 효과 |
| 이름 | estate tax / death tax | 상속 재산세 / 죽음에 매기는 세금 |
| 동사 | workers lose jobs / firms cut jobs | 행위자를 숨기거나 드러냄 |
| 은유 | a wave of arrivals | 사람을 자연재해로 |
| 수치 | 2 cents a day / 7 dollars a year | 작게, 크게 |
| 대명사 | we, they, our children | 편을 가르거나 묶음 |
| 전제 | When will they stop wasting money? | 낭비를 이미 사실로 |

## 연설의 수사 장치
| 장치 | 꼴 |
| anaphora 문두 반복 | We will build. We will teach. We will heal. |
| antithesis 대조 | not a handout, but a hand up |
| tricolon 셋 나열 | safer, cleaner and fairer |
| rhetorical question | Can we really afford to wait? |
| false dilemma 거짓 양자택일 | Either we act now or we lose everything. |
고전 수사학은 설득을 **ethos**(말하는 이의 믿음직함), **pathos**(감정), **logos**(논리)로 나눠 봐요.

## 한국어와 비교
한국어 정치에서도 '세금 폭탄', '복지 혜택'처럼 이름이 싸움터예요. 영어는 **tax relief**처럼 명사 두 개를 붙여 틀을 압축하는 일이 잦아요. relief(고통을 덜어 줌)를 붙이면 세금이 고통이라는 전제가 따라와요.

## 중립적으로 서술하기
- 따옴표로 남의 말임을 표시: The first speaker calls it a "driving tax".
- 평가어를 빼기: **deceptive, shameless** 대신 **emphasizes, omits, presents A as B**
- 양쪽에 같은 잣대: **Both speeches rely on fear, though of different things.**
- 의도 단정 피하기: He is trying to fool voters. → **The wording invites listeners to ...**

## 자주 하는 실수
- X: They frame it like to be a war. → O: **frame it as** a war
- X: compare A than B → O: **compare A with B**
- X: appeal the voters → O: **appeal to** voters
- X: politic speech → O: **political** speech (politic은 '약삭빠른')

?? 중립적인 낱말이 늘 있나요? :: 덜 치우친 말은 있어도 완전한 중립은 드물어요. 그래서 어떤 말을 왜 골랐는지 밝히는 것이 좋아요.
?? 프레이밍은 곧 조작인가요? :: 아니에요. 누구나 틀 없이는 말할 수 없어요. 중요한 사실을 가리거나 거짓 전제를 심는지를 따져요.

## 요약표
| 할 일 | 표현 |
| 틀 식별 | frames it as, casts it as |
| 낱말 | the term implies |
| 강조와 생략 | plays up, plays down, omits |
| 비교 | Whereas the first ..., the second ... |
| 신중 | invites listeners to |`,
  listen: { scene: '시장 후보 토론을 정리하는 라디오 해설. 후보와 도시는 가상이에요.', lines: `Good evening. Last night's debate gave us two pictures of the same bus plan.|안녕하십니까. 어젯밤 토론은 같은 버스 계획에 대한 두 가지 그림을 보여 주었습니다.
Ms. Dunn, the incumbent, spoke of an "investment" in the city's future.|현직인 Dunn 후보는 도시의 미래에 대한 "투자"라고 말했습니다.
Mr. Vale, her challenger, called it a "spending spree".|도전자인 Vale 후보는 "흥청망청 지출"이라고 불렀습니다.
Notice what each word assumes.|각 단어가 무엇을 전제하는지 보십시오.
An investment pays something back; a spree is money thrown away on impulse.|투자는 무언가를 돌려주지만, spree는 충동적으로 버리는 돈입니다.
The numbers they used were also revealing.|그들이 쓴 수치도 많은 것을 보여 주었습니다.
Ms. Dunn put the cost at about a dollar a week per household.|Dunn 후보는 비용이 가구당 주 1달러 남짓이라고 했습니다.
Mr. Vale preferred the total: three hundred million dollars over ten years.|Vale 후보는 총액을 택했습니다. 10년에 3억 달러라는 것이죠.
As far as we can tell, both figures are consistent with the city's estimate.|저희가 확인한 바로는 두 수치 모두 시의 추산과 어긋나지 않습니다.
What neither candidate mentioned is what happens to fares after the tenth year.|두 후보 모두 언급하지 않은 것은 10년 뒤 요금이 어떻게 되느냐입니다.
So before you pick a side, ask what each frame leaves out.|그러니 편을 정하기 전에 각 틀이 무엇을 빼놓는지 물어보십시오.`, qs: `도전자가 버스 계획을 부른 말은?|spending spree|investment|driving tax|relief >> Mr. Vale called it a spending spree.
두 후보의 수치에 대한 해설자의 평가는?|둘 다 시의 추산과 어긋나지 않음|현직자의 수치만 거짓임|도전자의 수치만 거짓임|둘 다 근거가 없음 >> both figures are consistent with the city's estimate.
두 후보 모두 빠뜨린 것은?|10년 뒤의 요금|총비용|가구당 비용|버스 노선의 이름 >> what happens to fares after the tenth year.
해설자가 청취자에게 권한 것은?|각 틀이 무엇을 빼놓는지 묻기|현직자에게 투표하기|총액만 보기|토론을 다시 듣지 않기 >> ask what each frame leaves out.` },
  gate: { qs: `처음 듣는 연설: "We will not hand our streets to chaos." 틀을 중립적으로 설명한 것은?|The speaker presents the issue as a choice between order and disorder.|The speaker is shamelessly frightening gullible voters.|The speaker proves that chaos is coming.|The speaker is giving directions to a street. >> 평가어 없이 어떤 대립으로 그리는지 말해요.
한 후보는 "death tax", 다른 후보는 "estate tax"라고 해요. 비교 문장으로 알맞은 것은?|Whereas one term ties the tax to death itself, the other ties it to the property left behind.|Whereas one term is true, the other is a lie.|One says death and one says estate, so they are different taxes.|Both terms are identical in every connotation. >> 같은 세금을 가리키는 두 이름이 무엇을 떠올리게 하는지 비교해요.
행위자를 감추는 틀은?|Two hundred jobs were lost at the plant.|The company cut two hundred jobs at the plant.|The board voted to dismiss two hundred workers.|Managers laid off two hundred people. >> 수동문과 lose는 누가 결정했는지를 흐려요.
거짓 양자택일인 문장은?|Either we pass this bill tonight or we abandon our children.|We can pass this bill, amend it, or wait for more data.|This bill has costs as well as benefits.|If the bill passes, fees will rise by two percent. >> 다른 선택지를 지워 버려요.
"두 연설 모두 두려움에 호소하지만, 그 대상은 서로 달라요."는?|Both speeches appeal to fear, though they fear different things.|Both speeches appeal fear, although different things are fearing.|Either speeches appeals to fear, so different.|Both speech appeal for the fear of differently. >> appeal to + 명사, both + 복수예요.` },
});

U.fill('en', 'S6-10', {
  meet: { scene: '문학 모임. 외딴 집에 홀로 사는 노인이 화자인, 새로 쓴 단편을 읽고 왔어요.', lines: `A: So, do you trust the narrator?|자, 화자를 믿으세요?
B: Not entirely. He keeps insisting that he doesn't mind being alone.|다는 못 믿겠어요. 혼자여도 괜찮다고 자꾸 우기잖아요.
C: He does protest a bit much. And yet he sets the table for two.|지나치게 부정하긴 해요. 그러면서 식탁은 두 사람 몫을 차리고요.
B: Exactly. The story lets us see something he either can't or won't.|바로 그거예요. 그가 못 보거나 안 보려는 것을 이야기는 우리에게 보여 줘요.
A: Where does the tone shift, for you?|어디서 어조가 바뀐다고 느꼈어요?
C: When the phone rings. The sentences suddenly get short, almost breathless.|전화가 울릴 때요. 문장이 갑자기 짧아지고 거의 숨이 차요.
B: And he stops joking. Up to that point he's wry; after it he's merely polite.|농담도 멈춰요. 그 전까지는 비틀어 말하다가, 그 뒤로는 그저 예의만 차려요.
C: I read the last line as hope. He leaves the porch light on.|저는 마지막 줄을 희망으로 읽었어요. 현관 불을 켜 두잖아요.
A: Or as habit. The text allows both, and that may be the point.|습관일 수도 있죠. 글은 둘 다 허용하고, 그게 핵심일지도 몰라요.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **The narrator seems unreliable.** — 화자는 믿기 어려워 보여요.
- **The tone shifts when the phone rings.** — 전화가 울릴 때 어조가 바뀌어요.
- **I read this as a sign of regret.** — 저는 이것을 후회의 표시로 읽어요.

## 작가, 화자, 인물은 달라요
글쓴 사람(author), 이야기를 전하는 목소리(narrator), 이야기 속 사람(character)을 나눠요. 감상문에서 화자의 생각을 곧바로 작가의 생각이라고 쓰면 안 돼요.

## 시점
| 시점 | 특징 | 예 |
| first person | I가 겪은 만큼만 앎 | I never liked him. |
| second person | you를 주인공으로 | You open the door. |
| third person omniscient | 여러 사람의 속을 다 앎 | She hoped; he doubted. |
| third person limited | 한 인물의 눈에 붙음 | He wondered why she smiled. |

## 자유간접화법
3인칭 문장 안에 인물의 속말이 따옴표 없이 스며드는 방식이에요. 제인 오스틴이 즐겨 쓴 것으로 유명해요.
- 직접: She thought, "What a fool I have been!"
- 간접: She thought that she had been a fool.
- 자유간접: **What a fool she had been!**
시제와 인칭은 서술에 맞추되 감탄과 말투는 인물의 것이에요. 누구의 판단인지 흔들리는 데서 아이러니가 생겨요.

## 믿을 수 없는 화자
말과 행동이 어긋나거나, 지나치게 변명하거나, 다른 인물의 반응과 맞지 않으면 의심해요. **The narrator says one thing, but the details suggest another.**

## 어조를 읽는 낱말
| 어조 | 뜻 |
| wry | 비틀어 웃는 |
| nostalgic | 지난날을 그리워하는 |
| detached | 거리를 둔, 담담한 |
| sardonic | 냉소적인 |
| elegiac | 애도하는 |
| earnest | 진지하고 솔직한 |
**tone**은 목소리의 태도이고 **mood**는 읽는 사람에게 번지는 분위기예요.

## 문장이 어조를 만들어요
- 짧은 문장의 연속: 긴장, 충격
- and로 길게 잇기(polysyndeton): 쌓이는 느낌, 아이 같은 말투
- 감정 대신 사물(show, don't tell): He folded the second napkin and put it away.
- 낮춰 말하기(understatement): It was not the best of days.

## 감상문의 틀
주장 → 인용 → 풀이 순서예요. **The narrator's calm is deceptive. "I hardly noticed," he says, yet he records the exact minute. This suggests that ...** 작품 속 일은 **현재형**으로 써요(literary present). 인용만 늘어놓지 말고 그 낱말이 왜 중요한지 밝혀요.

## 자주 하는 실수
- X: The writer of the story feels lonely. → O: The **narrator** seems lonely.
- X: I read this like hope. → O: I read this **as** hope.
- X: The narrator seems to be lie. → O: seems to be **lying**
- X: In the end, he left(작품 요약에서) → O: he **leaves**

?? 1인칭 화자는 다 못 믿을 화자인가요? :: 아니에요. 아는 것이 제한될 뿐이에요. 어긋남의 증거가 있을 때 unreliable이라고 해요.
?? 해석이 둘이면 하나를 골라야 하나요? :: 둘 다 근거가 있으면 모호함 자체를 논할 수 있어요. 다만 왜 둘 다 가능한지 본문으로 보여요.

## 요약표
| 할 일 | 표현 |
| 화자 평가 | The narrator seems |
| 어조 변화 | The tone shifts from A to B when |
| 해석 | I read this as |
| 근거 | The detail of ... suggests |
| 여지 | The text allows both |`,
  gate: { qs: `처음 읽는 단편: "I was not in the least upset. I only washed the same cup four times." 알맞은 해석은?|The action undercuts the claim, so the narrator may be more upset than she admits.|The narrator is proud of how clean her cups are.|The narrator is truthful, since she says she is not upset.|The author is complaining about washing dishes. >> 말과 행동이 어긋나면 화자를 그대로 믿기 어려워요.
"Tomorrow he would tell her everything. How simple it all was!"의 둘째 문장은?|Free indirect discourse: the narration voices his thought without quotation marks.|Direct speech addressed to the reader.|The author's own scientific opinion.|A second-person narration. >> 3인칭 서술에 인물의 감탄이 그대로 스며 있어요.
마지막 장면: "She turned the photograph to face the wall, and then she turned it back." 발표에 알맞은 말은?|I read this as hesitation: she cannot quite let go.|This proves beyond doubt that she hates the person.|She is checking whether the wall is clean.|I read this like she lets go fully and forever. >> 행동의 왕복에 근거해 해석하고, 단정하지 않아요.
어조를 "wry"라고 할 만한 문장은?|My retirement party was a triumph: nearly four people came.|At last the sun rose, and all the world rejoiced.|The deceased is survived by two sons.|Help! The house is on fire! >> 실망을 비틀어 웃어넘겨요.
"어조는 편지가 도착하면서 담담함에서 다급함으로 바뀝니다."는?|The tone shifts from detached to urgent when the letter arrives.|The tone shifts detached into urgency when the letter will arrive.|The tone is shifted of detached by urgent at the letter arrive.|The tone shifts between detached than urgent as the letter. >> shift from A to B, 작품 속 일은 현재형이에요.` },
});

U.fill('en', 'S6-11', {
  vocab: `banter|주거니받거니 하는 농담|I love the banter at these dinners.|이런 저녁 자리의 농담 주고받기가 좋아.
tangent|옆길로 샌 이야기|Sorry, I went off on a tangent.|미안, 얘기가 옆길로 샜어.
punchline|웃음이 터지는 대목|You've stepped on my punchline!|내 결정타를 가로챘잖아!
wait for it|자, 들어 봐(뜸 들이기)|And the winner was, wait for it, his dog.|우승자는, 자 들어 봐, 걔네 개였어.
hold that thought|그 생각 잠깐 붙들어 둬|Hold that thought, I'll get the drinks.|그 얘기 잠깐만, 음료 가져올게.
speaking of which|말이 나온 김에|Speaking of which, who's driving?|말 나온 김에, 누가 운전해?
where was I|내가 어디까지 했지|Where was I? Right, the taxi.|어디까지 했더라? 맞다, 택시.
as I was saying|아까 말하던 대로|Anyway, as I was saying, he'd lost the keys.|아무튼 아까 말했듯이, 걔가 열쇠를 잃어버렸어.
cut someone off|말을 끊다|I didn't mean to cut you off.|말 끊으려던 건 아니야.
talk over someone|남의 말 위로 말하다|Stop talking over her.|걔 말하는데 덮어 말하지 마.
get a word in|한마디 끼어들다|I couldn't get a word in.|한마디도 못 끼었어.
chime in|거들다, 끼어들어 말하다|Feel free to chime in.|언제든 끼어들어.
spill the beans|비밀을 털어놓다|Come on, spill the beans.|어서, 다 털어놔.
you had to be there|직접 봤어야 알아|It's not funny now. You had to be there.|지금은 안 웃겨. 그 자리에 있었어야 해.
shut up|(친한 사이) 말도 안 돼|Shut up! You met her?|말도 안 돼! 그 사람을 만났다고?
get this|이거 들어 봐|And get this: the boss was there.|게다가 있잖아, 사장님이 있었어.
long story short|짧게 말하면|Long story short, we missed the train.|짧게 말하면 기차를 놓쳤어.
go ahead|먼저 말해|Sorry, you go ahead.|미안, 먼저 말해.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Hang on, let me just finish.** — 잠깐, 이것만 마저 할게.
- **Oh, that reminds me ...** — 아, 그러고 보니 …
- **Anyway, as I was saying ...** — 아무튼 아까 하던 말인데 …

## 겹침이 다 무례는 아니에요
친한 사이의 빠른 대화에서는 맞장구와 웃음이 말 위에 겹쳐요. 문제는 **말차례를 뺏는 끼어들기**예요. 둘을 가려야 해요.
| 종류 | 예 | 뜻 |
| backchannel 맞장구 | mm-hm, yeah, right, no! | 계속해 |
| cooperative overlap 거들기 | A: it was so... B: ...awkward! | 같이 만들기 |
| interruption 끼어들기 | No, but listen, ... | 차례 가져오기 |

## 말차례의 신호
- 아직 안 끝남: 억양이 올라가 있거나 평평함, **and, but, so** 뒤에서 멈춤, **um**
- 넘겨줌: 억양이 뚝 내려감, **... you know?**, 눈길, **What about you?**
영어는 문장 앞에 주어와 동사가 나와서 뜻이 일찍 드러나요. 그래서 원어민은 끝을 예상하고 겹쳐 들어와요. 한국어는 서술어가 끝에 와서 끝까지 듣는 습관이 있어, 틈만 기다리면 영영 못 낄 수 있어요.

## 끼어들기의 강도
| 부드러움 | 표현 |
| 가장 조심 | Sorry, can I just jump in? |
| 보통 | Hang on, ... / Wait, wait, ... |
| 화제 연결 | Speaking of which, ... / That reminds me, ... |
| 친한 사이 | No way, shut up! (진짜로 조용히 하라는 뜻이 아님) |
**Shut up!**의 감탄 용법은 아주 친한 사이에서만 써요.

## 차례 지키고 되찾기
- 지키기: **Hang on, I'm getting to it.** / **Wait, it gets better.**
- 내주기: **No, you go.** / **Go on.**
- 되찾기: **Anyway, ...** / **As I was saying, ...** / **So, back to the taxi.**
되찾을 때는 마지막에 하던 낱말을 다시 말해 주면 모두가 따라와요.

## 자리에 따른 층위
같은 끼어들기도 자리에 따라 옷을 갈아입어요.
| 자리 | 끼어들기 | 되찾기 |
| 친구 | Wait, wait, what? | Anyway, so ... |
| 동료 | Sorry, can I just add something? | As I was saying, ... |
| 회의 | If I could just come in here, ... | To return to my earlier point, ... |
친구 사이의 이야기에는 듣는 사람을 붙드는 장치도 있어요. **get this**, **wait for it**으로 뜸을 들이고, 지난 일을 현재형으로 말해(**So I walk in, and there he is.**) 눈앞의 장면처럼 만들어요. 셋을 나열한 뒤 마지막에 뜻밖의 것을 두면 웃음이 터지기 쉬워요.

## 빠른 말의 생략
- 주어·조동사 생략: **You coming? / Been there. / Sounds like him.**
- 말끊김: **I was going to— no, never mind.**
- 따옴표 대신: **She was like, "Seriously?"** / **He goes, "Not me."**
이런 꼴은 친한 대화의 말이에요. 업무 글에는 쓰지 않아요.

## 자주 하는 실수
- X: As I was say → O: As I was **saying**
- X: That reminds me about of Tom → O: That reminds me **of** Tom
- X: 맞장구 없이 조용히 듣기 → 관심 없다고 읽힐 수 있어요.
- X: Where was I?를 '내가 어디 있었지'로 옮김 → '어디까지 말했지'예요.

?? 언제 들어가면 좋아요? :: 상대가 숨을 쉬거나 웃음이 터진 직후가 좋아요. 짧은 반응(Oh no!)을 먼저 던지고 이어 말하면 자연스러워요.
?? 누가 내 말을 자꾸 끊으면요? :: 목소리를 조금 높이고 Hang on, let me finish라고 웃으며 말해요. 정색하지 않아도 뜻이 전해져요.

## 요약표
| 할 일 | 표현 |
| 끼어들기 | Hang on, Can I jump in? |
| 연결 | That reminds me, Speaking of which |
| 지키기 | Let me finish, It gets better |
| 되찾기 | Anyway, As I was saying |
| 넘기기 | You go, What about you? |`,
  listen: { scene: '금요일 저녁 식탁. 친구 네 명이 캠핑 이야기를 하며 서로 말을 끊고 들어와요.', lines: `Mia: So we get to the campsite, it's pitch dark, and get this—|그래서 캠핑장에 도착했는데 칠흑같이 어둡고, 있잖아—
Theo: She forgot the tent.|얘가 텐트를 안 가져왔어.
Mia: Hang on! I did not forget the tent. I forgot the poles.|잠깐! 텐트를 안 가져온 게 아니야. 기둥을 안 가져온 거지.
Priya: No way. That's worse!|말도 안 돼. 그게 더 나빠!
Sam: Oh, that reminds me, remember when Theo brought one shoe to the wedding?|아, 그러고 보니 테오가 결혼식에 신발 한 짝만 가져왔던 거 기억나?
Theo: We're not doing the shoe. Let her finish.|신발 얘기는 안 해. 얘 말 끝내게 해 줘.
Mia: Thank you. So, as I was saying, no poles, and it's starting to rain.|고마워. 그래서 아까 말했듯이 기둥은 없고 비가 오기 시작해.
Priya: Tell me you slept in the car.|차에서 잤다고 말해 줘.
Mia: We tried. Theo had locked the keys inside it.|그러려고 했지. 테오가 열쇠를 차 안에 두고 잠갔어.
Theo: In my defence, it was very dark.|변명하자면 진짜 어두웠어.
Sam: Long story short?|짧게 말하면?
Mia: Long story short, a very kind couple lent us their spare tent, and we've never been camping since.|짧게 말하면 아주 친절한 부부가 여분 텐트를 빌려줬고, 그 뒤로 캠핑은 한 번도 안 갔어.`, qs: `Mia가 실제로 가져오지 않은 것은?|텐트 기둥|텐트 전체|차 열쇠|신발 한 짝 >> I forgot the poles.
차에서 자지 못한 이유는?|열쇠가 차 안에 잠김|차가 고장 남|비가 차에 샘|부부가 차를 빌려 감 >> Theo had locked the keys inside it.
Sam이 신발 이야기를 꺼낼 때 쓴 연결 표현은?|that reminds me|as I was saying|long story short|in my defence >> 지금 화제에서 다른 일을 떠올릴 때 써요.
마지막에 도움을 준 사람은?|친절한 부부|Priya|캠핑장 직원|Sam >> a very kind couple lent us their spare tent.` },
  read: { title: '단체 대화방: 늦게 온 친구를 위한 정리', intro: '읽기 전에: 가상의 단체 대화방에서 밀린 메시지를 못 본 친구에게 한 사람이 흐름을 정리해 줘요. 누가 무슨 말을 했는지, 무엇이 정해졌는지 보세요.', lines: `OK Jo, you've got 200 unread messages, so here's the short version.|자 조, 안 읽은 메시지가 200개니까 짧게 정리해 줄게.
It started with Ravi asking who was free on the 14th for his birthday.|라비가 14일 생일에 누가 시간 되냐고 물은 데서 시작했어.
Lena said she was in, but only if it wasn't karaoke again.|레나는 가겠다면서, 대신 또 노래방만 아니면 된다고 했어.
Cue a solid half hour of people defending karaoke.|그러자 30분 내내 다들 노래방을 옹호했지.
Somewhere in there Marcus went off on a tangent about his neighbour's parrot, which I will not be summarising.|그 와중에 마커스가 이웃집 앵무새 얘기로 새 버렸는데, 그건 요약 안 할게.
Ravi eventually chimed in to say he'd actually prefer a quiet dinner.|결국 라비가 끼어들어 사실은 조용한 저녁이 좋다고 했어.
Total silence, followed by about twelve shocked emojis.|완전한 침묵, 그리고 충격받은 이모지 열두 개쯤.
Long story short: dinner at the Thai place, 7.30, and Lena's booking it.|짧게 말하면 태국 음식점에서 7시 반, 예약은 레나가 해.
We're splitting the bill, birthday boy excluded.|계산은 나눠 내고, 생일 주인공은 빼.
All you need to do is say yes or no by Wednesday.|넌 수요일까지 되는지만 말하면 돼.`, qs: `Lena가 참석하면서 내건 조건은?|노래방이 아닐 것|태국 음식일 것|7시 반 이후일 것|앵무새가 올 것 >> only if it wasn't karaoke again.
정해진 내용으로 맞는 것은?|7시 반 태국 음식점, 예약은 Lena|14일 노래방, 예약은 Ravi|비용은 Ravi가 모두 냄|Marcus의 집에서 저녁 >> Long story short 뒤에 결론이 있어요.
Jo가 해야 할 일은?|수요일까지 참석 여부 알리기|식당 예약하기|200개를 모두 읽기|생일 선물 정하기 >> say yes or no by Wednesday.` },
  gate: { qs: `네 명이 동시에 떠드는데 내 이야기가 끊겼어요. 부드럽게 지키는 말은?|Hang on, I'm nearly there. It gets better.|I demand that you cease speaking.|Fine. I will never tell you anything again.|Excuse me, may I please be permitted to conclude my remarks? >> 친한 자리에서는 짧고 가벼운 말이 자연스러워요.
다른 화제가 끼어든 뒤 내 이야기로 돌아오는 말은?|Anyway, as I was saying, the lift stopped between floors.|Speaking of which, completely unrelated, goodbye.|As I was say, the lift is stop.|Where am I? Please call someone. >> Anyway, as I was saying으로 되찾아요.
친구의 말에 겹쳐도 "계속해"라는 뜻으로 들리는 것은?|No way! And then?|Let me stop you right there.|Actually, that's not interesting.|My turn now. >> 짧은 놀람과 And then?은 말차례를 뺏지 않아요.
둘이 동시에 말을 꺼냈어요. 양보하는 말은?|Sorry, you go.|Sorry, I go.|You must go now.|Go out, please. >> You go, Go ahead는 '먼저 말해'예요.
화제에서 떠오른 내 경험으로 자연스럽게 넘어가는 말은?|Oh, that reminds me, something similar happened at my cousin's.|Oh, that remembers me of my cousin's.|Changing subject is now commencing.|That is reminding to me for a cousin. >> That reminds me + 절/of + 명사예요.` },
});

U.fill('en', 'S6-12', {
  meet: { scene: '금요일 점심, 런던 지사 휴게실. 영국인 동료 둘이 새로 온 사람에게 주말 약속을 제안해요.', lines: `A: You alright?|잘 지내?
B: Yeah, not bad. A bit knackered, to be honest. You?|응, 괜찮아. 솔직히 좀 녹초야. 넌?
A: Can't complain. Fancy popping down the pub after work?|나쁘지 않아. 퇴근하고 펍에 잠깐 갈래?
C: Sorry, by "popping down" you mean just for a bit?|저기, popping down이면 잠깐만 간다는 거예요?
A: That's it. A quick one, though with this lot it never is.|맞아. 딱 한 잔만인데, 이 사람들하고는 그렇게 끝난 적이 없지.
B: I'm up for it, but I'm a bit skint till payday.|난 좋은데 월급날까지는 좀 빈털터리야.
A: Don't worry, first round's on me. You can sort me out next week.|걱정 마, 첫 잔은 내가 살게. 다음 주에 갚아.
C: Cheers. Is it far? It looks like it's going to chuck it down.|고마워요. 멀어요? 비가 퍼부을 것 같은데.
B: Two minutes. Nick a brolly from reception and you'll be sorted.|2분 거리야. 안내 데스크에서 우산 하나 슬쩍하면 돼.` },
  vocab: `flat out|몹시 바쁜, 전속력으로(영·호)|We've been flat out all week.|이번 주 내내 정신없이 바빴어.
sanger|샌드위치(호)|I'll just have a sanger at my desk.|그냥 자리에서 샌드위치 먹을게.
pop|잠깐 들르다(영)|I'm just popping to the shop.|가게에 잠깐 다녀올게.
skint|돈이 바닥난(영)|I'm skint until Friday.|금요일까지 돈이 없어.
ta|고마워(영·호 구어)|Ta for the lift.|태워 줘서 고마워.
chuffed|아주 기쁜(영)|He was chuffed with his new job.|그는 새 직장에 아주 신이 났어.
dodgy|수상한, 시원찮은(영·호)|The wiring looks a bit dodgy.|배선이 좀 불안해 보여.
quid|파운드(돈, 구어)|It only cost five quid.|5파운드밖에 안 했어.
cuppa|차 한 잔(영·호)|Shall I make you a cuppa?|차 한 잔 타 줄까?
chuck it down|비가 퍼붓다(영)|It's chucking it down out there.|밖에 비가 퍼부어.
take the mick|놀리다(영)|Are you taking the mick?|나 놀리는 거야?
can't be bothered|귀찮아서 안 하다|I can't be bothered to cook.|요리하기 귀찮아.
arvo|오후(호)|See you this arvo.|오늘 오후에 봐.
brekkie|아침 식사(호·영)|We had a big brekkie.|아침을 든든히 먹었어.
servo|주유소(호)|I'll grab some ice at the servo.|주유소에서 얼음 좀 살게.
heaps|아주 많이(호·뉴)|Thanks heaps for your help.|도와줘서 정말 고마워.
reckon|~라고 생각하다|I reckon we'll be fine.|우리 괜찮을 것 같아.
chuck a sickie|꾀병으로 결근하다(호)|He chucked a sickie to go surfing.|그는 서핑하러 꾀병을 냈어.
bring a plate|음식을 한 접시 가져오다(호)|It's a barbecue, so bring a plate.|바비큐니까 음식 하나 가져와.
she'll be right|괜찮을 거야(호)|Don't stress, she'll be right.|너무 신경 쓰지 마, 괜찮을 거야.`,
  listen: { scene: '멜버른 사무실의 점심시간. 호주인 동료가 주말 계획을 이야기해요.', lines: `How ya going? Good weekend coming up?|잘 지내? 이번 주말 좋은 계획 있어?
Mine's flat out, to be honest.|난 솔직히 엄청 바빠.
Saturday brekkie with the in-laws, then the footy in the arvo.|토요일엔 처가 식구들이랑 아침 먹고, 오후엔 풋볼 경기야.
Sunday we're having a barbie at ours, if you're keen.|일요일엔 우리 집에서 바비큐 하는데, 생각 있으면 와.
Nothing flash, just a few snags and a salad.|거창한 건 아니고 소시지 몇 개에 샐러드야.
No need to bring anything, but if you insist, bring a plate.|아무것도 안 가져와도 되는데, 꼭 그러겠다면 음식 하나 가져와.
And I don't mean an empty one. My cousin from London did that once.|빈 접시 말고. 런던에서 온 사촌이 한 번 그랬거든.
We're a bit out of town, so fill up at the servo on the way.|좀 외곽이라 오는 길에 주유소에서 기름 채워.
It might rain, but she'll be right. We've got a big veranda.|비가 올 수도 있는데 괜찮을 거야. 베란다가 넓거든.
Anyway, I'm going on smoko. Text me if you're coming, no worries if not.|아무튼 난 잠깐 쉬러 갈게. 올 거면 문자 줘, 안 돼도 괜찮고.`, qs: `토요일 오후의 계획은?|풋볼 경기 보기|바비큐 열기|처가에서 아침 먹기|주유소에 가기 >> the footy in the arvo.
bring a plate의 뜻은?|나눠 먹을 음식을 담아 오기|빈 접시를 가져오기|그릇을 빌려 가기|설거지를 돕기 >> 빈 접시가 아니라고 덧붙였어요.
비가 올 수 있다는 말에 대한 화자의 태도는?|걱정할 것 없다|바비큐를 취소하자|실내를 빌리자|주유소에서 만나자 >> she'll be right, 넓은 베란다가 있어요.
going on smoko는?|잠깐의 휴식을 가진다|담배를 사러 간다|퇴근한다|요리를 시작한다 >> smoko는 일하다 갖는 휴식이에요. 담배를 안 피워도 써요.` },
  gate: { qs: `호주인 동료: "I was flat out all arvo, so I reckon I'll grab a sanger at the servo." 뜻을 풀면?|I was very busy all afternoon, so I think I'll get a sandwich at the petrol station.|I lay down all afternoon, so I'll buy a sausage at the bank.|I was bored all morning, so I'll cook at home.|I was off sick all afternoon, so I'll skip lunch. >> flat out 몹시 바쁜, arvo 오후, sanger 샌드위치, servo 주유소예요.
영국인 동료가 "I was gutted."라고 했어요. 알맞은 반응은?|Oh no, sorry to hear that.|Brilliant, congratulations!|Where did you have the operation?|Great, so you're not hungry. >> gutted는 몹시 실망했다는 뜻이에요.
"Fancy a cuppa?"에 자연스럽게 거절하는 말은?|I'm alright, thanks.|No, I do not fancy you.|I am not a fancy cup.|Cheers, I refuse the object. >> I'm alright, thanks는 '괜찮아, 됐어'예요.
미국식 대응어가 바르게 짝지어진 것은?|knackered - exhausted / brolly - umbrella|knackered - hungry / brolly - raincoat|skint - thin / quid - coin purse|chuffed - annoyed / dodgy - fast >> chuffed는 기쁜, skint는 돈이 없는 상태예요.
지역 표현을 확인하는 말은?|By "she'll be right" you mean it'll all work out?|What is wrong with your English?|Who is she, and why is she right?|Repeat only in American, please. >> By ~ you mean ...?으로 뜻을 정중히 확인해요.` },
});

U.fill('en', 'S6-13', {
  vocab: `off the cuff|준비 없이, 즉석에서|She spoke off the cuff for five minutes.|그녀는 즉석에서 5분을 말했어요.
off the top of my head|당장 떠오르는 대로|Off the top of my head, I can think of two.|당장 떠오르는 건 두 가지예요.
put someone on the spot|갑자기 곤란한 자리에 세우다|You've really put me on the spot.|정말 갑자기 시키시네요.
buy time|시간을 벌다|Repeating the question buys you time.|질문을 되풀이하면 시간을 벌어요.
draw a blank|머리가 하얘지다|I drew a blank halfway through.|중간에 머리가 하얘졌어요.
bear with me|잠깐만 기다려 주세요|Bear with me while I find the word.|단어를 찾는 동안 잠깐만 기다려 주세요.
come to think of it|그러고 보니|Come to think of it, silence can be rude.|그러고 보니 침묵은 무례할 수도 있어요.
or rather|아니, 더 정확히는|It was a success, or rather, a relief.|성공이었어요, 아니 더 정확히는 안도였죠.
let me put it this way|이렇게 말해 볼게요|Let me put it this way: we got lucky.|이렇게 말해 볼게요. 우리는 운이 좋았어요.
for starters|우선|For starters, it costs nothing.|우선 돈이 들지 않아요.
on top of that|게다가|On top of that, anyone can try it.|게다가 누구나 해 볼 수 있어요.
anecdote|일화|Open with a short anecdote.|짧은 일화로 시작하세요.
ramble|두서없이 말하다|Sorry, I'm rambling.|죄송해요, 말이 두서가 없네요.
digress|옆길로 새다|But I digress.|그런데 얘기가 샜네요.
wrap up|마무리하다|Let me wrap up with one thought.|생각 하나로 마무리할게요.
raise a glass|잔을 들다|Please raise a glass to the team.|팀을 위해 잔을 들어 주세요.
there are two sides to this|양면이 있다|There are two sides to this.|여기에는 양면이 있어요.
leave you with|끝으로 ~을 남기다|I'll leave you with a question.|끝으로 질문 하나를 남길게요.`,
  read: { title: '칼럼: Thirty Seconds and a Microphone', intro: '읽기 전에: 즉석 발표를 다룬, 새로 쓴 칼럼이에요. 소개하는 구조 틀과 말을 고치는 요령을 찾아보세요.', lines: `Few invitations are as unwelcome as "Would you like to say a few words?"|"한 말씀 해 주시겠어요?"만큼 달갑지 않은 초대도 드물다.
The instinct is to search for something brilliant, and the search is precisely what empties the mind.|본능은 뭔가 근사한 말을 찾으려 하는데, 바로 그 찾기가 머릿속을 비운다.
Experienced speakers do not look for brilliance; they reach for a shape.|노련한 화자는 번뜩임을 찾지 않고 틀을 집어 든다.
The simplest has three parts: a point, a reason with an example, and the point again.|가장 단순한 틀은 셋이다. 요점, 예를 곁들인 이유, 그리고 다시 요점.
Another moves through time: what it was like, what changed, and what we hope for.|또 하나는 시간을 따라간다. 예전엔 어땠고, 무엇이 달라졌고, 무엇을 바라는가.
With a shape in hand, you need only fill one box at a time.|틀을 쥐면 한 번에 한 칸만 채우면 된다.
Buying a few seconds is no crime.|몇 초를 버는 것은 죄가 아니다.
"That's an interesting one" does the job, provided you do not say it three times.|"흥미로운 주제네요"면 충분하다. 세 번 말하지만 않는다면.
If a sentence goes wrong, resist the urge to apologize.|문장이 꼬여도 사과하고 싶은 충동을 참아라.
Say "or rather", repair it, and carry on; listeners forgive a correction far more readily than a collapse.|"아니 더 정확히는"이라고 하고 고친 뒤 계속하라. 청중은 무너지는 것보다 고쳐 말하는 것을 훨씬 쉽게 용서한다.
Above all, stop while they still wish you had said a little more.|무엇보다, 청중이 조금 더 들었으면 할 때 멈춰라.`, qs: `필자가 말하는 노련한 화자의 방법은?|틀을 먼저 집음|근사한 문장을 오래 찾음|원고를 모두 외움|청중에게 주제를 되돌림 >> they reach for a shape.
소개된 시간 순 틀은?|과거, 변화, 바람|문제, 비용, 투표|인사, 농담, 광고|주장, 반론, 사과 >> what it was like, what changed, and what we hope for.
문장이 꼬였을 때의 권고는?|or rather로 고치고 계속함|길게 사과함|처음부터 다시 시작함|바로 앉음 >> Say or rather, repair it, and carry on.` },
  gate: { qs: `송년회에서 갑자기 마이크를 받았어요. 시간을 벌며 여는 말은?|Well, you've put me on the spot. A few words about this year... let me think.|No. I have prepared nothing and shall say nothing.|Um. Um. Um. Sorry. Um.|As I wrote in my prepared remarks, which do not exist. >> 상황을 가볍게 인정하고 주제를 되뇌면 시간이 생겨요.
주장 먼저의 틀로 시작한 것은?|For me, this was the year we learned to ask for help. Let me give you an example.|So, many things happened, some of which, anyway, the printer.|I will now list all twelve months in order.|Before the point, here is a long story about my commute. >> 요점을 먼저 말하면 청중이 길을 알아요.
말을 고치는 가장 자연스러운 방법은?|We hit our target, or rather, we very nearly did.|We hit our target, delete that, sorry, sorry, terribly sorry.|We hit our target, or else we very nearly did.|We hit our target, rather or we nearly did. >> or rather는 더 정확한 말로 바로잡을 때 써요.
이야기가 옆길로 샜다가 돌아오는 말은?|But I digress. The point is that nobody did this alone.|But I dialogue. The point is nobody alone.|I will continue to digress until someone stops me.|Where is the point? You tell me. >> digress 뒤에 요점을 다시 세워요.
잔을 들며 마무리하는 말은?|So please raise a glass: to the people who stayed late, and to fewer late nights next year.|So that is that and I am finished talking now maybe.|Please rise a glass for the peoples.|In conclusion, further research on this year is needed. >> raise a glass to + 대상이에요. rise는 자동사예요.` },
});

U.fill('en', 'S6-14', {
  meet: { scene: '학회 발표 뒤의 질의응답. 발표자가 점심 걷기와 오후 집중도를 다룬 연구를 발표했어요. 연구는 가상이에요.', lines: `A: Thank you for a clear talk. How can you be sure your sample isn't biased?|명료한 발표 감사합니다. 표본이 편향되지 않았다고 어떻게 확신하시죠?
B: That's a fair question. We can't be entirely sure. All our participants were volunteers.|타당한 질문입니다. 완전히 확신할 수는 없습니다. 참가자가 모두 자원자였습니다.
A: So they may already have liked walking.|그럼 원래 걷기를 좋아했을 수도 있겠네요.
B: Quite possibly. Random assignment protects the comparison between groups, but not how far the results generalize.|충분히 그럴 수 있습니다. 무작위 배정은 집단 간 비교는 지켜 주지만, 결과를 어디까지 일반화할지는 보장하지 못합니다.
C: Could I follow up? Did you measure how long the effect lasted?|이어서 여쭤도 될까요? 효과가 얼마나 지속됐는지 재셨나요?
B: Only until four in the afternoon. Anything beyond that falls outside the scope of this study.|오후 4시까지만입니다. 그 이후는 이 연구의 범위를 벗어납니다.
C: Then isn't "boosts concentration" rather strong?|그렇다면 "집중력을 높인다"는 표현은 좀 강하지 않나요?
B: I take the point. "Was followed by higher scores that afternoon" would be more accurate.|지적을 받아들이겠습니다. "그날 오후 더 높은 점수가 뒤따랐다"가 더 정확하겠습니다.
A: Thank you. I'd be interested to see a longer follow-up.|감사합니다. 더 긴 추적 연구를 보고 싶네요.` },
  vocab: `abstract|초록|The abstract should stand on its own.|초록은 그것만으로 읽혀야 해요.
keynote|기조 강연|The keynote opened the conference.|기조 강연으로 학회가 열렸어요.
research question|연구 질문|State your research question early.|연구 질문을 일찍 밝히세요.
methodology|방법론|The methodology is open to criticism.|방법론에는 비판의 여지가 있어요.
limitation|한계|Every study has its limitations.|모든 연구에는 한계가 있어요.
confound|혼란 변수, 뒤섞다|Sleep is a possible confound.|수면이 혼란 변수일 수 있어요.
generalize|일반화하다|We cannot generalize to older workers.|나이 든 직장인에게까지 일반화할 수는 없어요.
implication|시사점|What are the practical implications?|실용적 시사점은 무엇인가요?
preliminary|예비의, 잠정적인|These are preliminary findings.|이것은 잠정 결과예요.
rule out|배제하다|We can't rule out a placebo effect.|위약 효과를 배제할 수 없어요.
account for|설명하다, 고려에 넣다|Our model accounts for age and sleep.|우리 모형은 나이와 수면을 고려해요.
shed light on|~을 밝혀 주다|The data shed light on daily habits.|그 자료는 일상 습관을 밝혀 줘요.
fall outside the scope of|범위를 벗어나다|That falls outside the scope of this talk.|그건 이 발표의 범위를 벗어나요.
follow up|이어 묻다, 후속 조사하다|May I follow up on that?|거기에 이어서 여쭤도 될까요?
field questions|질문을 받아 처리하다|She fielded questions for twenty minutes.|그녀는 20분 동안 질문을 받아 답했어요.
open the floor|질문을 받기 시작하다|I'll now open the floor to questions.|이제 질문을 받겠습니다.
get back to someone on|~에 대해 나중에 답하다|Let me get back to you on the exact figure.|정확한 수치는 확인해서 알려 드릴게요.
in light of|~에 비추어|In light of your comment, I'd rephrase that.|말씀에 비추어 그 부분은 고쳐 말하겠습니다.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Our data suggest, rather than prove, that ...** — 저희 자료는 …를 증명한다기보다 시사합니다.
- **That's a fair question.** — 타당한 질문입니다.
- **That falls outside the scope of this study.** — 그건 이 연구의 범위를 벗어납니다.

## 발표의 뼈대와 길 안내
| 단계 | 하는 일 | 표현 |
| 열기 | 왜 중요한가 | Most of us have felt ... |
| 질문 | 무엇을 물었나 | We set out to ask whether ... |
| 방법 | 어떻게 | We randomly assigned ... |
| 결과 | 무엇이 나왔나 | As this slide shows, ... |
| 한계 | 무엇을 말할 수 없나 | A word of caution: ... |
| 뜻 | 그래서 | What this means is ... |
| 닫기 | 한 문장과 질문 | If you take away one thing, ... |
초록은 **배경, 목적, 방법, 결과, 결론**을 한 단락에 담아요. 발표는 같은 순서지만 **되풀이**와 **예고**가 더 필요해요. 듣는 사람은 되돌아가 읽을 수 없으니까요.

## 글과 말의 층위
| 논문 | 발표 |
| This study investigated ... | We wanted to find out ... |
| Participants (N = 80) were ... | We had eighty volunteers, who ... |
| The results are presented in Table 2. | Have a look at this. |
| It may be concluded that ... | So our best reading is ... |

## 확신의 눈금
| 강함 | 중간 | 약함 |
| shows, demonstrates | suggests, indicates | may, might, is consistent with |
"**It may possibly perhaps suggest**"처럼 헤지를 겹치면 아무 말도 아니에요. 한 번이면 돼요. 상관 자료에 cause를 쓰지 않아요.

## 질문에 답하는 네 걸음
1. 받기: **Thank you. That's a fair question.**
2. 확인: **If I understand you correctly, you're asking whether ...**
3. 답: 아는 만큼 먼저, 근거와 함께
4. 되넘기기: **Does that answer your question?**

| 상황 | 표현 |
| 모를 때 | I don't know offhand. Let me get back to you. |
| 한계일 때 | We didn't test that, so I'd be speculating. |
| 범위 밖 | That falls outside the scope of this study. |
| 지적이 맞을 때 | I take the point. / You're right to press me on that. |
| 동의 안 할 때 | I see it slightly differently, and here's why. |
| 말이 길어질 때 | Perhaps we could take this up afterwards. |

## 인용과 출처
말로 할 때는 **As Park and Ruiz have shown**, **Building on earlier work by ...**처럼 짧게 밝히고 슬라이드에 출처를 적어요. 남의 그림과 수치에도 출처가 필요해요.

## 자주 하는 실수
- X: Our data suggests us that → O: Our data **suggest that** (data는 학술 글에서 흔히 복수)
- X: Thank you for listening to my presentation, any question? → O: **Any questions?** / I'd be happy to take questions.
- X: out of the scope from → O: **outside the scope of**
- X: Let me get back you. → O: get back **to** you

?? 공격적인 질문을 받으면 어떻게 해요? :: 말투는 받지 말고 내용만 받아요. 질문을 중립적인 말로 바꿔 되말한 뒤 답해요.
?? 한계를 먼저 말하면 약해 보이지 않나요? :: 범위를 정확히 아는 연구자로 보여요. 한계와 함께 그래도 말할 수 있는 것을 붙이세요.

## 요약표
| 할 일 | 표현 |
| 목적 | We set out to |
| 전환 | Let me turn to |
| 헤지 | suggest, is consistent with |
| 받기 | That's a fair question |
| 범위 | outside the scope of |`,
  read: { title: '초록: A Short Walk at Lunch and Afternoon Attention', intro: '읽기 전에: 지어낸 연구의 초록이에요. 질문, 방법, 결과, 한계를 나눠 보고 결론의 확신 정도를 살펴보세요.', lines: `Office workers often report that their concentration fades after lunch.|사무직 노동자는 점심 뒤에 집중력이 떨어진다고 자주 말한다.
This study examined whether a short walk during the lunch break is associated with better attention in the afternoon.|이 연구는 점심시간의 짧은 걷기가 오후의 더 나은 주의력과 관련이 있는지 살폈다.
Eighty volunteers from two companies were randomly assigned either to walk for twenty minutes or to remain at their desks.|두 회사의 자원자 80명을 20분 걷기와 자리에 남기 중 하나에 무작위로 배정했다.
The procedure was repeated on five consecutive working days.|이 절차를 연속 5 근무일 동안 반복했다.
At four o'clock each day, participants completed a ten-minute attention task.|매일 4시에 참가자는 10분짜리 주의력 과제를 했다.
The walking group responded slightly faster and made fewer errors on average.|걷기 집단은 평균적으로 약간 더 빨리 반응하고 실수가 적었다.
The difference was modest but consistent across both companies.|차이는 크지 않았지만 두 회사에서 일관됐다.
Several limitations should be noted.|몇 가지 한계를 밝혀 두어야 한다.
Participants knew which group they were in, so expectations may account for part of the effect.|참가자가 자기 집단을 알았으므로 기대가 효과의 일부를 설명할 수 있다.
Moreover, the sample consisted of volunteers, and the results may not generalize to other workers.|또한 표본이 자원자여서 결과가 다른 노동자에게 일반화되지 않을 수 있다.
These preliminary findings suggest that a lunchtime walk is a low-cost habit worth testing further.|이 잠정 결과는 점심 걷기가 더 검증해 볼 만한 저비용 습관임을 시사한다.`, qs: `참가자를 두 조건에 나눈 방법은?|무작위 배정|본인이 선택|회사별로 지정|나이순 >> randomly assigned either to walk or to remain.
연구자가 말한 한계는?|참가자가 자기 집단을 알았음|과제를 한 번도 안 함|두 회사 결과가 정반대였음|참가자가 8명뿐이었음 >> expectations may account for part of the effect.
결론의 태도로 알맞은 것은?|잠정적이며 더 검증할 가치가 있음|모든 노동자에게 효과가 입증됨|효과가 전혀 없음|회사가 의무화해야 함 >> preliminary findings suggest ... worth testing further.` },
  gate: { qs: `심사자: "Isn't it possible that the walkers simply slept better?" 알맞은 답은?|That's a fair point. We didn't record sleep, so we can't rule that out.|No. That is impossible because our conclusion is correct.|Sleep is a different topic which I refuse.|Yes, so everything we found is certainly false. >> 잰 것과 재지 않은 것을 밝히고 과하게 부정하거나 무너지지 않아요.
범위 밖 질문을 정중히 뒤로 미루는 말은?|That falls outside the scope of this study, but I'd be happy to discuss it afterwards.|That falls out from scope, so next.|Your question is not in my slides, therefore it does not exist.|I am scoping outside, please wait forever. >> fall outside the scope of + 대화의 문을 열어 둬요.
자료에 맞는 확신으로 말한 결론은?|Our data suggest that short breaks may help, at least in settings like these.|Our data prove that breaks cure poor attention everywhere.|Our data maybe might possibly perhaps hint at something or nothing.|Everybody knows breaks work, so we hardly needed data. >> suggest, may 한두 개와 범위 한정이면 충분해요.
질문이 길고 모호할 때 먼저 할 말은?|If I understand you correctly, you're asking whether the effect would last beyond a week. Is that right?|I didn't listen, but my answer is yes.|Please ask a better question.|What you are asked is what I am answer. >> 되짚어 확인하면 오해를 막고 생각할 시간도 벌어요.
발표를 닫고 질문을 받는 말은?|If you take away one thing, let it be that small breaks are worth testing. I'll now open the floor to questions.|That's the end. Don't ask anything.|I now close the floor for opening questions.|Finally finished, any question have you got me? >> 핵심 한 문장 뒤에 질문을 청해요.` },
});
