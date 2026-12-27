// en S9 — 원어민 완성 (프로젝트형: meet·vocab·rule·listen·read·gate)
U.fill('en', 'S9-01', {
  meet: { scene: '국제 학회의 발표가 끝난 뒤 커피 시간. 의료 정보 시스템을 만드는 한국인 발표자에게 캐나다인 병원 약사가 말을 걸어요. 사례와 수치는 모두 학습용 가상이에요.', lines: `A: I enjoyed your talk. Can I push back on one of your numbers, though?|발표 잘 들었어요. 그런데 수치 하나에는 이의를 제기해도 될까요?
B: Please do. Which one?|그럼요. 어느 것인가요?
A: You said the alert cut prescribing errors by a third. Was that errors reaching patients, or errors at order entry?|경고창이 처방 오류를 3분의 1 줄였다고 하셨죠. 환자에게 도달한 오류인가요, 입력 단계의 오류인가요?
B: Order entry. To put it more precisely, orders that were changed after the alert fired.|입력 단계예요. 더 정확히 말하면 경고가 뜬 뒤에 수정된 처방이에요.
A: That's a process measure, then, not an outcome measure.|그럼 그건 과정 지표지 결과 지표는 아니네요.
B: Agreed. We weren't powered to detect a difference in patient harm.|맞습니다. 환자 피해의 차이를 잡아낼 만한 검정력은 없었어요.
A: And how do you handle alert fatigue? On our ward, people click straight through.|경고 피로는 어떻게 다루세요? 저희 병동에서는 다들 그냥 눌러 넘겨요.
B: In our field, the standard practice is to tier alerts so that only the severe ones interrupt.|저희 분야에서는 경고에 등급을 매겨 심각한 것만 작업을 멈추게 하는 게 표준 관행이에요.
A: Tiering helps, but who decides what counts as severe?|등급화는 도움이 되죠. 그런데 무엇이 심각한지는 누가 정하나요?
B: A pharmacy committee, reviewed quarterly. I'd be curious how that compares with your setup.|약제 위원회가 정하고 분기마다 검토해요. 그쪽 방식과 어떻게 다른지 궁금하네요.
A: Ours is far less tidy. Shall I send you our override data?|저희는 훨씬 어수선해요. 저희의 경고 무시 데이터를 보내 드릴까요?
B: I'd welcome that, provided it's been de-identified.|비식별 처리가 되어 있다면 기꺼이 받을게요.` },
  vocab: `push back on|~에 이의를 제기하다|May I push back on that assumption?|그 가정에 이의를 제기해도 될까요?
to put it more precisely|더 정확히 말하면|To put it more precisely, the delay was in billing.|더 정확히 말하면 지연은 청구 단계에 있었어요.
standard practice|표준 관행|It's standard practice to get a second signature.|서명을 한 번 더 받는 게 표준 관행이에요.
standard of care|(의료·법) 요구되는 주의·진료 수준|The court asked whether the standard of care was met.|법원은 주의 의무 수준을 지켰는지 물었어요.
outcome measure|결과 지표|Mortality is a hard outcome measure.|사망률은 확실한 결과 지표예요.
confounder|교란 변수|Age is an obvious confounder here.|여기서 나이는 뻔한 교란 변수예요.
statistically significant|통계적으로 유의한|The gap wasn't statistically significant.|그 차이는 통계적으로 유의하지 않았어요.
underpowered|검정력이 부족한|The trial was badly underpowered.|그 시험은 검정력이 크게 부족했어요.
material risk|중대한 위험|The filing must disclose any material risk.|공시에는 중대한 위험을 모두 밝혀야 해요.
exposure|(금융·법) 위험에 노출된 규모|What's our exposure if rates rise?|금리가 오르면 우리 위험 노출은 얼마죠?
liability|법적 책임, 부채|The clause limits our liability.|그 조항은 우리 책임을 제한해요.
without prejudice|권리를 해치지 않는 조건으로|The offer was made without prejudice.|그 제안은 권리에 영향을 주지 않는 조건이었어요.
on the face of it|겉으로 보기에는|On the face of it, the claim is strong.|겉으로 보면 그 청구는 강해요.
due diligence|실사, 마땅한 확인|We did our due diligence before buying.|사기 전에 실사를 했어요.
peer review|동료 심사|The paper is still under peer review.|그 논문은 아직 동료 심사 중이에요.
methodology|방법론|I have a question about your methodology.|방법론에 질문이 있어요.
generalise|일반화하다|You can't generalise from one site.|한 곳의 결과로 일반화할 수 없어요.
caveat|단서, 유의 사항|That comes with one important caveat.|거기에는 중요한 단서가 하나 있어요.
de-identified|개인 식별 정보를 지운|Only de-identified records were shared.|비식별 기록만 공유했어요.
scope|다루는 범위|That's outside the scope of this study.|그건 이 연구 범위 밖이에요.
trade-off|상충 관계|There's a trade-off between speed and safety.|속도와 안전은 상충해요.
stakeholder|이해관계자|We consulted every stakeholder.|모든 이해관계자와 협의했어요.
state of the art|현재 최고 수준|The review summarises the state of the art.|그 리뷰는 현재 최고 수준을 정리해요.
defer to|(더 잘 아는 사람의) 판단에 따르다|I'll defer to the clinicians on that.|그 부분은 임상의 판단에 따르겠어요.
rule out|배제하다|We can't rule out chance.|우연을 배제할 수 없어요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **In our field, the standard practice is …** — 저희 분야의 표준 관행은 …이에요.
- **To put it more precisely, …** — 더 정확히 말하면 …
- **That's outside what our data can show.** — 그건 저희 자료로 말할 수 있는 범위를 넘어요.

## 전문가 담론의 핵심은 '확신의 눈금'
원어민 전문가는 어려운 낱말을 많이 써서가 아니라 **아는 만큼만 주장해서** 전문가로 보여요. 같은 사실도 근거의 세기에 따라 동사를 바꿔 말해요.
| 근거 | 표현 |
| 아주 강함 | The data show that … |
| 꽤 강함 | The evidence strongly suggests … |
| 보통 | This is consistent with … |
| 약함 | It is possible that …, but we can't rule out chance. |
| 없음 | We don't know yet. |
**be consistent with**는 '어긋나지 않는다'일 뿐 '증명한다'가 아니에요.

## 분야마다 조심하는 곳이 달라요 (예문은 가상 사례)
| 분야 | 버릇 | 예 |
| 의료 | 지표와 대상을 한정 | in patients over 65 |
| 법 | 결론에 조건을 달고 단정을 피함 | On the facts as stated, it is arguable that … |
| 금융 | 앞날은 가정과 함께 | Assuming rates hold, we expect … |
| 학술 | 한계를 스스로 먼저 밝힘 | A limitation of this study is … |
법률의 **arguable**은 '논란이 있다'보다 '다퉈 볼 만하다'는 뜻이에요. 금융의 **material**은 '물질의'가 아니라 '판단에 영향을 줄 만큼 중대한'이에요. 일상어와 뜻이 갈리는 말을 따로 모으세요.

## 정확하게 좁히는 세 가지 방법
1. **명사 바꾸기**: errors → prescribing errors at order entry
2. **범위 달기**: in our sample, at a single site, over six months
3. **아닌 것 말하기**: not an outcome measure but a process measure

## 질문을 받았을 때
- 되짚기: **If I understand you, you're asking whether …**
- 인정: **That's a fair criticism.**
- 선 긋기: **That's outside the scope of this study.**
- 넘기기: **I'd defer to my colleague on the statistics.**
- 후속: **Let me check and get back to you.**

## 문서를 쓸 때
제안서와 기술 검토는 **결론 → 근거 → 위험 → 요청** 순서가 읽기 쉬워요. 첫 단락에 결정권자가 해야 할 일을 적으세요. 의료·법률·금융 글에는 **학습용 가상 사례인지, 실제 조언이 아닌지**를 분명히 밝혀요.

## 앱 밖 프로젝트
1. 내 분야의 영어 원전(논문, 보고서, 판결 해설 등) 2만 단어를 읽고 3시간 분량의 강연을 들으세요.
2. 확신 표현·연어·뜻이 갈리는 말 150항목을 직접 모아 어휘 탭에 넣으세요.
3. 2,000단어 문서를 쓰고, 그 내용으로 10분 발표를 해요.
4. 같은 분야의 원어민 한 사람과 30분 토론하고 평가를 부탁하세요. 회사 기밀과 환자·고객 정보는 절대 넣지 마세요.

## 한국어와 비교
한국어 발표의 '~인 것 같습니다'는 겸손의 표시일 때가 많지만, 영어에서 문장마다 **I think maybe**를 붙이면 근거가 없는 것처럼 들려요. 겸손은 말끝이 아니라 **범위를 한정하는 말**로 드러내세요.

## 자주 하는 실수
- X: The result proves the system is safe. → O: The result is consistent with the system being safe.
- X: We did not find, so there is no effect. → O: **No difference was detected**, which is not the same as no effect.
- X: researches, evidences → O: **research, evidence**(셀 수 없어요)

?? 모르는 질문을 받으면 전문성이 깎이지 않나요? :: 아니에요. "I don't have the data to answer that, but here's what I'd look at."처럼 확인할 길을 함께 말하면 오히려 믿음이 가요.
?? 전문 용어는 많이 쓸수록 좋나요? :: 상대가 같은 분야면 그대로, 옆 분야면 한 번 풀어 주세요. "alert fatigue, that is, people ignoring warnings because there are too many"처럼요.`,
  listen: { scene: '학회의 신진 연구자 워크숍에서 한 선배 연구자가 질의응답 요령을 말해요. 사례는 가상이에요.', lines: `I've chaired a lot of sessions, and I can tell you where talks fall apart.|저는 세션 좌장을 많이 맡아 봐서 발표가 어디서 무너지는지 말할 수 있어요.
It's rarely the slides.|슬라이드인 경우는 드물어요.
It's the first hard question.|첫 번째 어려운 질문에서예요.
A speaker who said "may" for twenty minutes suddenly says "definitely".|20분 내내 "~일 수 있다"던 발표자가 갑자기 "확실히"라고 말해요.
Someone asks whether the finding holds in children, and the answer is "I'm sure it does."|누군가 그 결과가 아이들에게도 성립하느냐고 물으면 "분명 그럴 거예요"라고 답하죠.
You're not sure. You studied adults.|확실하지 않잖아요. 연구 대상은 어른이었어요.
The better answer is short.|더 나은 답은 짧아요.
"We didn't include children, so I can't say. I'd expect dosing to matter, but that's speculation."|"아이는 포함하지 않아서 말할 수 없습니다. 용량이 중요할 것 같지만 추측입니다."
Notice the three moves: the limit, the honest answer, and a clearly labelled guess.|세 동작을 보세요. 한계, 솔직한 답, 그리고 추측이라고 분명히 표시한 추측이에요.
The second trap is defending every criticism.|두 번째 함정은 모든 비판에 방어하는 거예요.
If the point is right, say so.|지적이 맞으면 맞다고 하세요.
"That's a fair point, and it's probably our biggest weakness."|"타당한 지적이고 아마 저희의 가장 큰 약점일 겁니다."
I have never seen a room turn against someone for saying that.|그렇게 말했다고 청중이 등을 돌리는 것은 한 번도 못 봤어요.
I have seen it turn many times against someone who wouldn't.|그 말을 하지 않으려는 사람에게 등을 돌리는 것은 여러 번 봤어요.`, qs: `화자가 말하는, 발표가 주로 무너지는 지점은?|첫 번째 어려운 질문|슬라이드가 복잡할 때|시간을 넘겼을 때|전문 용어를 풀어 줄 때 >> It's the first hard question.
"I'm sure it does."가 문제인 까닭은?|어른만 연구해 놓고 아이에게도 그렇다고 단정해서|아이를 연구한 결과가 있는데도 짧게만 말해서|질문자의 전공을 무시하는 것처럼 들리는 말투라서|어른을 연구한 결과마저 확실하지 않다고 물러서서 >> You studied adults.
좋은 답의 세 동작이 아닌 것은?|질문자의 연구를 지적하기|한계 밝히기|솔직하게 말할 수 없다고 하기|추측임을 표시하고 추측하기 >> limit, honest answer, labelled guess.
타당한 비판을 받았을 때 화자의 조언은?|타당하다고 인정한다|모두 반박한다|못 들은 척 넘어간다|좌장에게 답을 맡긴다 >> If the point is right, say so.` },
  read: { title: 'How Sure Are You? Four Professions, One Habit', intro: '읽기 전에: 새로 쓴 해설이에요. 등장하는 환자·의뢰인·수치는 모두 학습용 가상이며 의료·법률·금융 조언이 아니에요.', lines: `Ask a good doctor whether a treatment works and you may be irritated by the answer.|좋은 의사에게 어떤 치료가 듣느냐고 물으면 그 답이 답답할 수도 있다.
"It helps most people with your condition," she says, "though we don't know how well it works beyond two years."|"같은 질환을 가진 분들 대부분에게 도움이 됩니다. 다만 2년 이후에 얼마나 듣는지는 모릅니다."라고 의사는 말한다.
A lawyer asked whether a client will win does something similar.|의뢰인이 이길지 질문받은 변호사도 비슷하게 한다.
"On what you've told me, you have a reasonable case," he replies, and the first five words carry much of the weight.|"말씀해 주신 바에 따르면 다퉈 볼 만합니다."라고 답하는데, 앞의 조건절이 큰 무게를 진다.
If the facts turn out to be different, so may the advice.|사실이 다르게 드러나면 조언도 달라질 수 있다.
The financial analyst attaches her forecast to assumptions about interest rates.|금융 분석가는 전망을 금리에 대한 가정에 묶어 둔다.
The historian writes that a letter "suggests" a motive rather than "reveals" it.|역사학자는 편지가 동기를 "드러낸다"가 아니라 "시사한다"고 쓴다.
To an impatient listener, all of this can sound like hiding.|성급한 청자에게는 이 모두가 숨는 것처럼 들릴 수 있다.
Sometimes it is.|실제로 그럴 때도 있다.
A sentence with four hedges in it commits its author to nothing.|유보 표현이 네 개 들어간 문장은 글쓴이를 아무것에도 책임지게 하지 않는다.
The test is whether the hedge tells you something.|판별법은 그 유보가 무언가를 알려 주는가이다.
"Beyond two years" names a gap in the evidence, and a patient can act on it.|"2년 이후"는 근거의 빈틈을 정확히 짚어 주며, 환자는 그에 맞춰 행동할 수 있다.
"This may possibly perhaps help" names nothing at all.|"아마 어쩌면 도움이 될 수도 있다"는 아무것도 짚지 않는다.
Expertise, then, is not the absence of doubt.|그러므로 전문성은 의심이 없는 상태가 아니다.
It is the ability to say exactly where the doubt lies.|의심이 정확히 어디에 있는지 말할 수 있는 능력이다.`, qs: `변호사의 답에서 큰 무게를 지는 부분은?|의뢰인이 말한 내용에 근거한다는 조건|과거 사건에서 나온 승소 확률의 숫자|담당 재판부의 성향에 대한 평가|비슷한 판례가 반드시 있다는 약속 >> "On what you've told me"가 조건이에요.
글쓴이가 "숨는 것"이라고 보는 경우는?|유보를 겹겹이 달아 아무것도 책임지지 않을 때|모르는 기간을 밝힐 때|가정을 함께 말할 때|"시사한다"고 쓸 때 >> four hedges commits its author to nothing.
좋은 유보의 판별법은?|무언가를 구체적으로 알려 주는가|문장이 짧은가|전문 용어가 있는가|듣는 사람이 만족하는가 >> whether the hedge tells you something.
글의 결론은?|전문성은 의심이 어디 있는지 정확히 말하는 능력이다|전문가는 의심을 드러내지 말아야 한다|모든 유보 표현은 없애야 한다|네 직업의 말하기는 서로 정반대다 >> 마지막 두 문장이 결론이에요.` },
  gate: { qs: `학회에서 "Does this apply to outpatient clinics?"라는 질문을 받았는데 입원 환자만 연구했어요. 알맞은 답은?|We only looked at inpatients, so I can't say. I'd expect differences, but that's a guess.|Our results were very strong, so I'm confident they would apply to any clinic.|The alerts are the same software everywhere, so the effect will certainly be the same.|We looked at inpatients, and as you know, outpatients are included in that group. >> 한계를 밝히고 추측은 추측이라고 표시해요.
근거가 '어긋나지 않는 정도'일 때 알맞은 문장은?|The findings are consistent with our hypothesis.|The findings demonstrate that our hypothesis is true.|The findings leave no room for another explanation.|The findings establish our hypothesis beyond doubt. >> be consistent with는 증명이 아니에요.
"We detected no difference"를 옳게 풀이한 것은?|차이를 찾지 못했을 뿐 차이가 없다고 증명한 것은 아니다|두 방법의 효과가 똑같다는 것이 통계로 증명되었다|차이는 있지만 중요하지 않아서 보고하지 않았다|비교를 하지 않아 차이를 살펴볼 수 없었다 >> 검정력이 부족하면 있는 차이도 놓쳐요.
옆 분야 청중에게 alert fatigue를 처음 말할 때 가장 좋은 것은?|alert fatigue, that is, people ignoring warnings because there are too many|alert fatigue, which I'm sure needs no explanation for an audience like this one|alert fatigue, a phenomenon of considerable salience in the clinical informatics literature|alert fatigue, meaning that the staff are simply tired after a long night shift >> 한 번 풀어 주면 용어를 계속 쓸 수 있어요.
제안서 첫 단락으로 가장 알맞은 것은?|We recommend piloting tiered alerts on two wards and ask the committee to approve a three-month trial.|Alerting systems have a long history, which this document reviews in detail before reaching any view.|Alert fatigue is a complex issue, and there are many perspectives that deserve careful consideration.|We would first like to thank everyone who has ever contributed to the safety of our hospital. >> 결론과 요청을 먼저 써요.` },
});

U.fill('en', 'S9-02', {
  meet: { scene: '원어민 토론 모임. 당일 뽑은 논제 "경제 성장은 여전히 추구할 목표인가"로 원고 없이 토론하는 중이에요. 10분이 지난 시점이에요.', lines: `A: So you're saying growth should stop. Tell that to someone without clean water.|그러니까 성장을 멈춰야 한다는 거군요. 깨끗한 물이 없는 사람에게 그렇게 말해 보세요.
B: That's not quite my position. I said growth shouldn't be the goal, not that nothing should grow.|제 입장은 꼭 그게 아니에요. 성장이 목표여서는 안 된다고 했지, 아무것도 커지면 안 된다고 하지 않았어요.
A: Is there a practical difference?|실질적인 차이가 있나요?
B: A big one. If clean water is the goal, growth is a means, and we can ask whether it's working.|큰 차이가 있어요. 깨끗한 물이 목표라면 성장은 수단이고, 그게 효과가 있는지 물을 수 있죠.
A: I concede that, however no poor country has solved the water problem by shrinking.|그건 인정해요. 하지만 경제를 줄여서 물 문제를 푼 가난한 나라는 없어요.
B: Granted. So let me narrow my claim to rich economies.|맞아요. 그럼 제 주장을 부유한 경제로 좁힐게요.
A: That's a significant retreat.|꽤 큰 후퇴네요.
B: A refinement, I'd call it. You've persuaded me the original version was too broad.|저는 다듬기라고 하겠어요. 처음 주장이 너무 넓었다는 건 설득됐어요.
A: All right. Let's take a step back. What have we actually agreed on?|좋아요. 한 발 물러나 보죠. 우리가 실제로 합의한 게 뭐죠?
B: That growth is a means. Where we actually differ is whether it's still a reliable one for rich countries.|성장은 수단이라는 것. 실제로 갈리는 지점은 부유한 나라에게 그게 아직 믿을 만한 수단인가예요.
A: Then let's spend the last ten minutes on exactly that.|그럼 남은 10분은 바로 그 문제에 쓰죠.` },
  vocab: `take a step back|한 발 물러나 전체를 보다|Let's take a step back for a moment.|잠깐 한 발 물러나 봐요.
concede|(일부를) 인정하다|I concede that the cost is real.|비용이 실재한다는 건 인정해요.
granted|그건 그렇다 치고|Granted, it's expensive. Is it wasteful?|비싼 건 맞아요. 그런데 낭비인가요?
narrow a claim|주장의 범위를 좁히다|Let me narrow my claim.|제 주장을 좁힐게요.
refine|다듬다|I'd like to refine what I said earlier.|아까 한 말을 다듬고 싶어요.
retract|철회하다|I retract that last remark.|마지막 말은 철회할게요.
hold my ground|입장을 지키다|On the evidence, I'll hold my ground.|증거상 저는 입장을 지키겠어요.
crux|핵심 쟁점|The crux of it is who pays.|핵심은 누가 내느냐예요.
common ground|공통된 합의점|We've found some common ground.|공통점을 좀 찾았네요.
burden of proof|입증 책임|The burden of proof is on the reformer.|입증 책임은 바꾸자는 쪽에 있어요.
premise|전제|I don't accept the premise.|그 전제는 받아들이지 않아요.
counterexample|반례|Can you think of a counterexample?|반례가 떠오르나요?
move the goalposts|기준을 슬쩍 바꾸다|You're moving the goalposts.|기준을 바꾸고 계시네요.
talk past each other|서로 딴 얘기를 하다|We've been talking past each other.|우리는 서로 딴 얘기를 해 왔어요.
a means to an end|목적을 위한 수단|Money is only a means to an end.|돈은 수단일 뿐이에요.
follow through|끝까지 밀고 가다|Follow that logic through.|그 논리를 끝까지 밀어 보세요.
beside the point|논점에서 벗어난|That's true but beside the point.|맞지만 논점 밖이에요.
on balance|이것저것 따져 보면|On balance, I still support it.|따져 보면 여전히 지지해요.
signpost|말의 이정표를 세우다|Signpost where you're going.|어디로 가는지 알려 주세요.
recap|다시 요약하다|To recap where we are …|지금까지를 요약하면 …
open question|아직 안 풀린 문제|That remains an open question.|그건 아직 열린 문제예요.
play out|(일이) 전개되다|How would that play out in practice?|실제로는 어떻게 전개될까요?
in principle|원칙적으로는|I agree in principle.|원칙적으로는 동의해요.
I stand corrected|제가 틀렸네요(바로잡아 줘서)|I stand corrected on the date.|날짜는 제가 틀렸네요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Let's take a step back.** — 한 발 물러나 봐요.
- **I concede that, however …** — 그건 인정해요. 하지만 …
- **Where we actually differ is …** — 실제로 갈리는 지점은 …이에요.

## 20분은 '네 구간'으로 버텨요
즉석 토론이 무너지는 까닭은 말이 모자라서가 아니라 **지금 어디 있는지 잃어버려서**예요. 머릿속에 지도를 두세요.
| 시간 | 할 일 | 말 |
| 0~3분 | 입장과 낱말 정의 | By "growth" I mean … |
| 3~10분 | 근거 두세 개 주고받기 | My first reason is … |
| 10~15분 | 중간 정리, 양보, 좁히기 | Let's take a step back. |
| 15~20분 | 남은 쟁점과 마무리 | Where we actually differ is … |

## 양보는 지는 것이 아니에요
양보에는 세 단계가 있어요.
1. **사실 양보**: You're right about the figure.
2. **범위 좁히기**: Let me narrow my claim to …
3. **입장 수정**: I've changed my mind about …
양보한 뒤에는 반드시 **그래도 남는 것**을 말해요. **Granted X, but Y still stands.** 이 구조가 없으면 그냥 항복처럼 들려요.

## 중간 정리의 틀
**So far we seem to agree that …; we disagree about …; and we haven't touched …** 합의, 불일치, 미처 안 다룬 것 셋을 나누면 토론이 다시 살아요.

## 말이 막힐 때
- 생각 벌기: **Let me think aloud for a second.**
- 다시 시작: **I've tied myself in a knot. Let me start that again.**
- 되돌아가기: **Coming back to your point about water …**
- 오해 바로잡기: **That's not quite my position.**
상대가 내 말을 부풀리면 **화내지 말고 원래 문장을 다시 말하세요.** 비난 대신 "I said X, not Y."면 충분해요.

## 끼어들기와 지키기
끼어들 때는 **Sorry, can I just jump in on that?**, 끼어드는 것을 막을 때는 **Let me just finish this thought.**예요. 영어 토론에서 1~2초의 겹침은 흔하지만, 상대 문장 한가운데를 자르는 일이 반복되면 무례해 보여요.

## 토론 뒤 정리문
800단어를 **논제와 정의 → 찬성 측의 가장 강한 근거 → 반대 측의 가장 강한 근거 → 바뀐 것 → 남은 쟁점 → 자기 평가**로 써요. 상대 주장은 상대가 읽고 "맞아, 그게 내 말이야" 할 만큼 공정하게 적어요.

## 앱 밖 프로젝트
1. 논제 하나에 대해 양쪽 입장의 원전 글을 합쳐 2만 단어 읽고, 토론 녹음 3시간을 들으세요.
2. 원어민 상대와 30분 토론을 하고 녹음해요(상대의 동의를 받으세요).
3. 녹음에서 내가 반복한 말버릇과 막힌 곳을 표시하고, 모은 표현 150항목을 어휘 탭에 넣어요.
4. 1,500단어 이상의 정리문을 쓰고 상대에게 공정한지 평가를 받으세요.

## 한국어와 비교
한국어에서는 윗사람 앞에서 '말씀하신 것도 맞지만'이 긴 완곡이 되기도 해요. 영어 토론에서는 **I see that, but** 정도로 짧게 받고 곧장 근거를 말하는 편이 또렷해요. 거꾸로 **You are wrong.**은 직역하면 논쟁이 싸움이 돼요.

## 자주 하는 실수
- X: I concede your opinion, however. → O: I concede **that**, however …
- X: however를 쉼표로만 이어 쓰기 → 글에서는 **; however,** 또는 마침표 뒤 **However,**
- X: In the other hand → O: **On the other hand**

?? 입장을 중간에 바꿔도 감점인가요? :: 근거를 듣고 바꿨다고 밝히면 오히려 좋은 토론이에요. 말없이 바꾸는 것이 문제예요.
?? 모르는 통계를 상대가 꺼내면요? :: "I don't know that figure. Assuming it's right, I'd still say …"처럼 가정하고 이어 가세요.`,
  listen: { scene: '토론 코치가 자신의 방송에서 무원고 토론의 버릇을 이야기해요.', lines: `People ask me how to debate for twenty minutes without notes.|원고 없이 20분을 어떻게 토론하느냐고들 물어요.
They expect a trick for remembering more.|더 많이 외우는 비법을 기대하죠.
My answer is to carry less.|제 답은 덜 들고 가라는 거예요.
Take in one claim and two reasons, and nothing else.|주장 하나와 근거 둘만 가지고 들어가세요. 그게 전부예요.
Everything after that should come from listening.|그 뒤의 모든 것은 듣기에서 나와야 해요.
When your opponent speaks, don't rehearse your reply.|상대가 말할 때 답변을 연습하지 마세요.
Write down one word, the word their argument hangs on.|낱말 하나를 적으세요. 상대 논증이 걸려 있는 낱말이요.
Often it's something like "fair", "natural" or "need".|흔히 "공정한", "자연스러운", "필요" 같은 말이에요.
Then ask what they mean by it.|그런 다음 그게 무슨 뜻이냐고 물으세요.
That single question can buy you a minute and open the whole case.|그 질문 하나로 1분을 벌고 논증 전체가 열릴 수 있어요.
Around halfway, stop and draw the map out loud.|절반쯤에서 멈추고 소리 내어 지도를 그리세요.
Here's what we share, here's where we split.|우리가 공유하는 것은 이것, 갈라지는 곳은 저것.
It sounds generous, and it is.|너그럽게 들리고 실제로 그래요.
It also lets you decide what the last ten minutes are about.|그리고 남은 10분의 주제를 당신이 정하게 해 줘요.`, qs: `화자가 말하는 비결은?|적게 들고 들어가서 듣기로 이어 가기|원고를 통째로 외우기|상대 말할 때 답을 연습하기|통계를 많이 준비하기 >> My answer is to carry less.
상대가 말할 때 적으라는 것은?|논증이 걸려 있는 낱말 하나|상대 말 전체|남은 시간|내가 할 반박 문장 >> the word their argument hangs on.
그 낱말을 가지고 할 일은?|무슨 뜻으로 썼는지 묻는다|틀렸다고 지적한다|내 주장에 그대로 넣는다|청중에게 투표를 청한다 >> ask what they mean by it.
중간 정리의 이점으로 말한 것은?|남은 시간의 주제를 정할 수 있다|상대가 말을 못 하게 된다|토론이 일찍 끝난다|원고를 다시 볼 수 있다 >> decide what the last ten minutes are about.` },
  read: { title: 'Knowing Only One Side', intro: '읽기 전에: 앞의 네 문장은 John Stuart Mill의 "On Liberty"(1859) 2장에서 인용한 퍼블릭 도메인 원문이고, 나머지는 새로 쓴 해설이에요.', lines: `"He who knows only his own side of the case, knows little of that."|"어떤 문제에서 자기 편만 아는 사람은 그조차 거의 모른다."
"His reasons may be good, and no one may have been able to refute them."|"그의 근거는 훌륭할 수 있고, 아무도 반박하지 못했을 수도 있다."
"But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion."|"그러나 그가 반대편 근거 역시 반박하지 못하고, 그것이 무엇인지조차 모른다면, 어느 의견을 택할 근거도 없다."
Mill's point is harsher than it first appears.|Mill의 지적은 처음 보기보다 매섭다.
He is not asking us to be polite to opponents.|그는 상대에게 예의를 지키라고 하는 것이 아니다.
He is saying that without them we do not understand our own view.|상대가 없으면 우리는 자기 견해조차 이해하지 못한다고 말하는 것이다.
A belief that has never met its best challenger is held rather like a password.|가장 강한 도전자를 만난 적 없는 믿음은 암호처럼 지니는 것에 가깝다.
One can repeat it without knowing why it is true.|왜 참인지 모르면서 되뇔 수 있다.
This has a practical consequence for debate.|이것은 토론에 실제적인 결과를 낳는다.
The speaker who can state the other case well has not surrendered anything.|상대의 논증을 잘 진술하는 사람은 아무것도 내준 것이 아니다.
On the contrary, she is the only one in a position to answer it.|오히려 그것에 답할 수 있는 유일한 위치에 있다.
Mill adds, in the same chapter, that it is not enough to hear opposing arguments from one's own teachers.|Mill은 같은 장에서 반대 논증을 자기 스승에게서 전해 듣는 것으로는 부족하다고 덧붙인다.
One should hear them from people who actually believe them.|실제로 그것을 믿는 사람에게서 들어야 한다.
That is a good reason to find a partner who disagrees with you.|그것이 당신과 생각이 다른 상대를 찾아야 할 좋은 이유다.`, qs: `Mill의 지적으로 맞는 것은?|반대편을 모르면 자기 견해를 택할 근거도 없다|자기 근거가 좋으면 반대편은 몰라도 된다|상대에게 친절한 것이 가장 중요하다|토론은 반박이 불가능할 때 끝난다 >> he has no ground for preferring either opinion.
글에서 "암호처럼 지니는 믿음"이란?|왜 참인지 모르고 되뇌는 믿음|남에게 숨겨야 하는 믿음|아주 안전한 믿음|전문가만 아는 믿음 >> repeat it without knowing why it is true.
상대 논증을 잘 말하는 사람에 대한 평가는?|거기에 답할 수 있는 위치에 있다|이미 토론에서 졌다|자기 입장이 없다|시간을 낭비한다 >> the only one in a position to answer it.
반대 논증은 누구에게서 들어야 한다고 하나요?|그것을 실제로 믿는 사람|내 편의 스승|토론을 안 해 본 사람|아무에게서도 듣지 않아야 한다 >> from people who actually believe them.` },
  gate: { qs: `상대가 "So you want to ban all cars."라고 내 말을 부풀렸어요. 알맞은 대답은?|That's not quite my position. I said cars should be limited in the centre, not banned.|Well, if that's how you want to put it, then perhaps all cars should go.|You always twist what I say, so there's little point in my answering that.|Cars cause a lot of problems, as I'm sure you'd agree if you thought about it. >> 원래 주장을 침착하게 다시 말해요.
상대의 수치를 인정하면서 내 결론은 지키는 말은?|Granted, the cost is high, but the benefit still outweighs it.|Granted, the cost is high, so I withdraw my whole proposal.|I concede your opinion, however the cost is not existing.|The cost may be high for you, but I simply don't accept any figure. >> Granted X, but Y 구조예요.
토론 12분째, 둘이 서로 딴 얘기를 하는 것 같아요. 알맞은 말은?|Let's take a step back. I think we're talking past each other on what "fair" means.|Let's move on. I've explained "fair" enough times for anyone to follow it.|Let me repeat my opening argument from the beginning, a little more slowly.|You're moving the goalposts, so I'd rather we ended the discussion here. >> 낱말 정의에서 갈리는 경우가 많아요.
마무리 문장으로 가장 알맞은 것은?|We agree on the aim; where we actually differ is whether this policy will achieve it.|I think we can both see that my arguments were the stronger ones tonight.|There are lots of views on this, and I suppose they are all equally right.|We agree on everything really, so there was nothing much to discuss. >> 합의와 남은 쟁점을 나눠 말해요.
상대 말에 끼어들어야 할 때 가장 알맞은 것은?|Sorry, can I just jump in on that?|Let me just finish this thought.|I've heard enough of that point now.|You can continue after I've made my case. >> 두 번째는 남의 끼어들기를 막을 때 쓰는 말이에요.` },
});

U.fill('en', 'S9-03', {
  meet: { scene: '국제 교류 행사장 무대 뒤. 사회자를 맡은 한국인과 원어민 무대 감독이 생중계 10분 전에 순서를 맞춰 봐요.', lines: `A: Ten minutes to air. Where are we with the keynote speaker?|방송 10분 전이에요. 기조 연사는 어디쯤이에요?
B: Still in a taxi. She thinks twenty minutes.|아직 택시 안이에요. 본인 말로는 20분 걸린대요.
A: Then we flip the order. Can the panel go on first?|그럼 순서를 바꿔요. 패널을 먼저 올릴 수 있어요?
B: They're miked up. Just don't promise the audience a time for her.|마이크는 다 채웠어요. 청중에게 연사 도착 시각만 약속하지 마세요.
A: Right. "We've had a slight change to the running order." No excuses, no details.|알겠어요. "순서에 약간의 변경이 있습니다." 변명도 자세한 설명도 없이.
B: Good. And if the handheld dies again?|좋아요. 손 마이크가 또 나가면요?
A: I keep talking at the lectern mic while you swap it.|바꿔 주시는 동안 연설대 마이크로 계속 말할게요.
B: And if the lectern one goes too?|연설대 마이크까지 나가면요?
A: Then I step forward, project, and ask the back row to wave if they can't hear.|그럼 앞으로 나가서 목소리를 키우고, 안 들리면 맨 뒷줄에 손을 흔들어 달라고 할게요.
B: One more thing. The mayor runs long. Always.|하나 더요. 시장님은 길어져요. 항상.
A: I'll stand up at four minutes and move into his eye line.|4분에 일어나서 시장님 시선 안으로 들어갈게요.
B: Perfect. Smile while you do it.|완벽해요. 웃으면서 하세요.` },
  vocab: `host|사회를 보다, 진행자|I'll be hosting this evening.|오늘 저녁 사회를 맡았어요.
MC (emcee)|행사 사회자|Our emcee kept things moving.|사회자가 진행을 매끄럽게 이끌었어요.
running order|진행 순서|There's a change to the running order.|진행 순서에 변경이 있어요.
keynote speaker|기조 연사|Our keynote speaker needs no introduction.|기조 연사는 따로 소개가 필요 없어요.
please join me in welcoming|함께 환영해 주시기 바랍니다|Please join me in welcoming Dr. Okafor.|Okafor 박사를 함께 환영해 주세요.
without further ado|긴말 없이 바로|So without further ado, let's begin.|그럼 긴말 없이 시작하죠.
a round of applause|박수|Let's have a round of applause.|박수 부탁드려요.
housekeeping|(시작 전) 안내 사항|A bit of housekeeping before we start.|시작 전에 안내 말씀 드릴게요.
over to you|이제 넘깁니다|Priya, over to you.|Priya, 넘길게요.
segue|자연스럽게 넘어가다, 연결|That's a neat segue into our next talk.|다음 발표로 넘어가기 딱 좋네요.
wrap up|마무리하다|Could you wrap up in one minute?|1분 안에 마무리해 주시겠어요?
run over|시간을 넘기다|We're running over by five minutes.|5분 넘기고 있어요.
open the floor|청중 질문을 받다|Let's open the floor to questions.|질문을 받겠습니다.
bear with us|잠시만 기다려 주세요|Please bear with us for a moment.|잠시만 기다려 주세요.
technical hitch|기술적인 작은 문제|We've had a small technical hitch.|작은 기술 문제가 생겼어요.
while we sort out|~을 해결하는 동안|While we sort out the sound, a quick question.|음향을 고치는 동안 짧은 질문 하나 드릴게요.
fill time|시간을 메우다|I had to fill time for ten minutes.|10분 동안 시간을 메워야 했어요.
cut someone off|말을 끊다|I hate to cut you off, but we're short of time.|말씀 끊어 죄송하지만 시간이 부족해요.
read the room|분위기를 읽다|A good host reads the room.|좋은 사회자는 분위기를 읽어요.
break the ice|어색함을 깨다|A show of hands broke the ice.|손들기로 분위기가 풀렸어요.
on air|방송 중|We're on air in thirty seconds.|30초 뒤 방송이에요.
cue|신호, 신호를 주다|Wait for my cue.|제 신호를 기다려 주세요.
ad-lib|즉석에서 말하다|She ad-libbed the whole introduction.|그는 소개를 통째로 즉석에서 했어요.
on that note|그 말이 나온 김에, 그럼 이쯤에서|On that note, let's break for coffee.|그럼 이쯤에서 커피 시간을 가질게요.
round off|끝맺다|To round off the evening, a short song.|저녁을 마무리하며 짧은 노래를 들을게요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Please join me in welcoming …** — 함께 …를 환영해 주세요.
- **I'm afraid that's all we have time for.** — 아쉽지만 시간이 다 됐어요.
- **While we sort out the technical issue, …** — 기술 문제를 해결하는 동안 …

## 사회자의 말은 '다음에 무슨 일이 일어나는지' 알려 주는 말
청중은 내용보다 먼저 **지금 안심해도 되는지**를 느껴요. 문장은 짧게, 주어는 we로, 다음 행동을 분명히 말해요.

## 소개의 4박자
**주제 → 왜 이 사람인가 → 이름 → 환영 요청** 순서예요. 이름을 끝에 두면 그 자리에서 박수가 터져요.
| 박자 | 예 |
| 주제 | We all complain about city noise. |
| 자격 | Our next speaker has spent ten years measuring it. |
| 이름 | Please welcome Dr. Lena Ortiz. |
이름을 문장 첫머리에 말해 버리면 청중은 언제 손뼉을 쳐야 할지 몰라요. 직함과 이름 발음은 **반드시 본인에게 미리** 확인하세요.

## 연결(segue)
앞 발표에서 낱말 하나를 집어 다음으로 넘겨요. **Lena mentioned sleep. Our next guest studies what happens without it.** 억지로 잇기 어려우면 **On a completely different note, …**라고 솔직하게 말해요.

## 말 끊기의 세 단계
| 단계 | 행동·표현 |
| 1 | 일어서서 눈 맞추기, 손에 든 시계 보기 |
| 2 | That's a great point to end on. |
| 3 | I'm so sorry to cut in, but we have to move on. |
칭찬으로 착지시키면 상대 체면이 살아요.

## 돌발 상황의 공식
**알림 → 할 일 → 청중이 할 일 → 복귀** 네 마디예요.
- We've lost the sound for a moment.
- Our team is on it.
- While we wait, turn to your neighbour and tell them what brought you here.
- And we're back. Thank you for bearing with us.
원인을 추측하거나 누구 탓인지 말하지 마세요. 사과는 **한 번**이면 돼요. 건강·안전 문제는 농담하지 말고 **Could the first-aid team come to row C, please?**처럼 곧장 요청해요.

## 목소리
생중계에서는 평소보다 조금 느리게, 문장 끝을 내려 말해요. 숫자와 이름 앞에서 반 박자 쉬면 잘 들려요.

## 앱 밖 프로젝트
1. 진행이 뛰어난 행사·라디오 영상 3시간을 듣고, 연결 멘트를 150개 모으세요.
2. 사회자 대본과 행사 해설 2만 단어를 읽으세요(공개된 회의록·진행 대본).
3. 동호회, 사내 행사, 온라인 모임 중 하나에서 **실제로 10분 이상 진행**을 맡으세요.
4. 800단어 대본과 비상 문구를 준비하고, 행사 뒤 1,500단어 분량의 돌아보기를 써 원어민 참석자에게 평가를 받으세요.

## 한국어와 비교
한국 행사의 '바쁘신 와중에 자리를 빛내 주신 내외 귀빈 여러분'을 그대로 옮기면 영어로는 길고 딱딱해요. **Good evening, and thank you for being here.**면 충분해요. 직함을 줄줄이 부르는 대신 감사해야 할 몇 사람만 짚어요.

## 자주 하는 실수
- X: Please welcome to Dr. Ortiz. → O: **Please welcome Dr. Ortiz.**
- X: Let's give a big clap. → O: **Let's give her a big round of applause.**
- X: I'm sorry, I'm sorry, we are so sorry … → 한 번만 말하고 다음 할 일을 알려요.

?? 할 말이 떨어지면 어떻게 하나요? :: 청중에게 넘기세요. 손들기, 옆 사람과 30초 대화, 미리 준비한 질문 세 개가 안전망이에요.
?? 농담을 꼭 해야 하나요? :: 아니에요. 외국어 농담은 실패하면 수습이 어려워요. 따뜻하고 구체적인 한 문장이 더 안전해요.`,
  listen: { scene: '행사 생중계 중 음향이 끊긴 뒤 사회자가 혼자 이어 가는 말이에요. 새로 쓴 가상 상황이에요.', lines: `Can you hear me at the back? Wave if you can't.|뒤에서 들리세요? 안 들리면 손 흔들어 주세요.
Lovely, no waving. Or you can't hear that either.|좋아요, 손 흔드는 분이 없네요. 아니면 이 말도 안 들리는 거겠죠.
We've had a small hitch with the sound, and our team is on it.|음향에 작은 문제가 생겼고 담당 팀이 처리하고 있어요.
For those watching online, you're not missing anything except me shouting.|온라인으로 보시는 분들, 제가 소리치는 것 말고는 놓치신 게 없어요.
We've also had a change to the running order.|진행 순서에도 변경이 있어요.
Dr. Amara Bello will join us a little later than planned.|Amara Bello 박사는 예정보다 조금 늦게 함께합니다.
So we'll start with our panel, which I think works rather well.|그래서 패널 토론부터 시작할 텐데, 이게 꽤 잘 맞는 것 같아요.
They're going to argue about what a neighbourhood library is for.|동네 도서관이 무엇을 위한 곳인지 논쟁해 주실 거예요.
While they take their seats, here's a question for you.|패널이 자리에 앉는 동안 여러분께 질문 하나 드려요.
What's the last thing you borrowed, from anyone?|누구에게서든 마지막으로 빌린 것이 뭔가요?
Tell the person next to you. You've got thirty seconds.|옆 사람에게 말해 보세요. 30초예요.
I'm told a ladder is winning in row two.|둘째 줄에서는 사다리가 1등이라는군요.
And that sounds like a working microphone. Thank you for bearing with us.|마이크가 살아난 소리네요. 기다려 주셔서 감사합니다.
Please welcome our panel.|패널을 환영해 주세요.`, qs: `사회자가 음향 문제에 대해 한 말은?|작은 문제가 있고 담당 팀이 처리 중이다|담당 팀의 실수라 대신 사과한다|고칠 때까지 행사를 멈추겠다|원인은 낡은 마이크인 것 같다 >> 원인 추측 없이 처리 중이라고만 해요.
바뀐 순서는?|패널 토론을 먼저 한다|기조 연설을 두 번 한다|질의응답을 없앤다|휴식을 먼저 갖는다 >> we'll start with our panel.
청중에게 30초 동안 시킨 일은?|마지막으로 빌린 것을 옆 사람에게 말하기|음향이 잘 들리는 자리로 옮겨 앉기|패널에게 묻고 싶은 질문 적어 내기|도서관이 왜 필요한지 토론해 보기 >> What's the last thing you borrowed?
Amara Bello 박사에 대해 알 수 있는 것은?|예정보다 조금 늦게 온다|오지 않는다|패널의 사회를 본다|둘째 줄에 앉아 있다 >> a little later than planned.` },
  read: { title: 'The Host Nobody Remembers', intro: '읽기 전에: 행사 사회를 처음 맡는 사람을 위해 새로 쓴 글이에요.', lines: `The best hosts are often the ones you cannot describe afterwards.|가장 좋은 사회자는 나중에 어땠는지 설명하기 어려운 사람일 때가 많다.
You remember that the evening moved, and that nobody looked lost.|저녁이 잘 흘러갔고 누구도 헤매지 않았다는 것만 기억난다.
Beginners tend to think the job is to be entertaining.|초보자는 그 일이 재미있게 하는 것이라고 생각하기 쉽다.
In fact the job is closer to that of a good waiter.|사실은 좋은 웨이터의 일에 더 가깝다.
You notice an empty glass before anyone asks, and you do not tell the table about your own day.|누가 청하기 전에 빈 잔을 알아차리고, 손님에게 자기 하루를 늘어놓지 않는다.
Preparation matters, but not in the way people expect.|준비는 중요하지만 사람들이 생각하는 방식은 아니다.
A script learned by heart breaks at the first surprise.|통째로 외운 대본은 첫 돌발에서 부서진다.
What holds up is a short card with the names, the times and three sentences for emergencies.|버티는 것은 이름, 시간, 비상 문장 세 개를 적은 작은 카드다.
Write those three sentences in full.|그 세 문장은 온전히 적어 두라.
When the projector dies, your mind will not compose well.|영사기가 꺼지면 머리는 문장을 잘 짓지 못한다.
Then there is silence, which frightens new hosts more than anything.|그리고 침묵이 있는데, 새내기 사회자는 무엇보다 이것을 두려워한다.
Three seconds feel like a minute from the stage.|무대에서는 3초가 1분처럼 느껴진다.
From the seats they feel like three seconds.|객석에서는 그냥 3초다.
Breathe, say what happens next, and let someone else be the star.|숨을 쉬고, 다음에 무슨 일이 있는지 말하고, 다른 사람이 주인공이 되게 하라.`, qs: `글쓴이가 사회자의 일을 빗댄 것은?|좋은 웨이터|코미디언|심판|선생님 >> closer to that of a good waiter.
외운 대본의 약점은?|첫 돌발에서 무너진다|너무 짧다|이름이 빠진다|청중이 싫어한다 >> breaks at the first surprise.
작은 카드에 적으라는 것이 아닌 것은?|준비한 긴 농담|이름|시간|비상 문장 세 개 >> names, the times, three sentences.
침묵에 대한 설명은?|무대에서는 길게 느껴지지만 객석에서는 짧다|객석에서 더 길게 느껴진다|침묵은 절대 생기면 안 된다|3초를 넘기면 행사가 끝난다 >> From the seats they feel like three seconds.` },
  gate: { qs: `연사가 도착하지 않았어요. 알맞은 안내는?|We've had a slight change to the running order, so we'll begin with the panel.|Our speaker is stuck in traffic and should certainly be here in ten minutes.|I'm terribly, terribly sorry, this has never happened before and I feel awful.|The speaker has let us down, so we'll have to make do with the panel. >> 탓하거나 시각을 약속하지 않고 다음 행동을 말해요.
연설이 8분 넘게 길어져요. 가장 알맞은 끼어들기는?|That's a great point to end on. Thank you so much.|You've gone well over your time, so please stop now.|Please carry on, we have all evening if you need it.|I'm afraid nobody is listening any more, but thank you. >> 칭찬으로 착지시켜요.
소개 순서로 가장 좋은 것은?|Our next guest has built bridges on three continents. Please welcome Ana Ruiz.|Please welcome Ana Ruiz. Before she starts, let me tell you that she builds bridges.|Ana Ruiz is our next guest, and I'm sure she needs no introduction, so, yes.|Please welcome to Ana Ruiz, who has built the bridges in three continents. >> 이름을 끝에 두면 박수 신호가 돼요.
마이크가 꺼지고 영사기도 멈췄어요. 알맞은 말은?|Please bear with us. While we sort this out, tell your neighbour why you came.|I think somebody at the venue forgot to check the cables this morning.|We're so sorry, we're really very sorry, please forgive us, we are sorry.|Let's all just wait quietly until it starts working again, however long it takes. >> 알림, 할 일, 청중의 할 일 순서예요.
객석에서 사람이 쓰러졌어요. 가장 알맞은 말은?|Could the first-aid team come to row C, please? Everyone else, please stay seated.|On that note, let's all take a short coffee break and see how things go.|While we sort out this small technical hitch, here's a question for you.|If anyone happens to feel like helping in row C, that would be lovely. >> 안전 문제는 곧장, 분명하게 요청해요.` },
});

U.fill('en', 'S9-04', {
  meet: { scene: '동네 상가 건물의 회의실. 아래층 빵집 주인과 위층 주민이 새벽 소음 문제로 마주 앉았고, 한국인 중재자가 진행해요. 가상 사례예요.', lines: `A: I won't sit at this table until he apologises.|저분이 사과하기 전에는 이 자리에 앉지 않겠어요.
B: Apologise? For baking bread? I've been here nineteen years.|사과요? 빵 구운 걸로요? 저는 여기서 19년을 했어요.
C: I can see this has been hard on both of you. Could I ask each of you to speak without interruption, for three minutes?|두 분 모두 힘드셨겠어요. 각자 3분씩 끊기지 않고 말씀해 주시겠어요?
A: Fine. The mixer starts at half past three. I haven't slept through a night since spring.|좋아요. 반죽기가 3시 반에 돌아요. 봄부터 밤새 잔 적이 없어요.
C: What I'm hearing is that the main thing is sleep, more than an apology. Have I got that right?|제가 듣기로는 사과보다 잠이 핵심이군요. 맞나요?
A: I'd still like him to admit it's loud.|그래도 시끄럽다는 건 인정했으면 해요.
C: Understood. Sam, what's it like from your side?|알겠습니다. Sam, 선생님 쪽에서는 어떤가요?
B: If the dough isn't mixed by four, there's no bread at seven. No bread, no shop.|4시까지 반죽이 안 되면 7시에 빵이 없어요. 빵이 없으면 가게도 없죠.
C: What would it take for you to start the mixer later, say at five?|반죽기를 더 늦게, 예를 들어 5시에 돌리려면 무엇이 필요할까요?
B: A second fridge, so I could prove the dough overnight. I can't afford one right now.|냉장고가 하나 더 있으면 밤새 발효시킬 수 있어요. 지금은 살 형편이 안 돼요.
A: What about rubber mounts under the machine? My brother fits them.|기계 밑에 방진 고무를 대면요? 제 동생이 설치해요.
C: That's worth exploring. Can we park the apology for now and come back to it?|검토해 볼 만하네요. 사과 문제는 잠시 두고 나중에 돌아올까요?` },
  vocab: `mediate|중재하다|She agreed to mediate between the neighbours.|그는 이웃 사이를 중재하기로 했어요.
party|당사자|Both parties have signed.|양 당사자가 서명했어요.
position|(겉으로 내세우는) 요구·입장|His position is no noise before six.|그의 요구는 6시 전 소음 금지예요.
interest|(요구 뒤의) 실제 필요·이해|Her real interest is a night's sleep.|그가 진짜 원하는 것은 밤잠이에요.
what I'm hearing is|제가 듣기로는 ~라는 말씀이군요|What I'm hearing is that timing matters most.|시간대가 가장 중요하다는 말씀이군요.
what would it take|무엇이 있어야 ~하겠어요?|What would it take for you to agree?|동의하시려면 무엇이 필요할까요?
park|잠시 미뤄 두다|Can we park that for now?|그건 잠시 미뤄 둘까요?
ground rules|기본 규칙|Let's agree some ground rules.|기본 규칙부터 정하죠.
caucus|(한쪽만 따로 만나는) 개별 면담|Shall we take a short caucus?|잠깐 따로 이야기할까요?
impasse|교착|The talks reached an impasse.|대화가 교착에 빠졌어요.
concession|양보|Each side made one concession.|양쪽이 하나씩 양보했어요.
meet halfway|절충하다|He was willing to meet her halfway.|그는 절충할 뜻이 있었어요.
deal-breaker|이것 때문에 결렬되는 조건|Is a later start a deal-breaker?|늦게 시작하는 건 절대 안 되나요?
BATNA|합의 실패 때의 최선 대안|Know your BATNA before you negotiate.|협상 전에 차선책을 알아 두세요.
reframe|다르게 틀 잡아 말하다|I reframed the complaint as a need.|불만을 필요로 바꿔 말했어요.
undertake to|(문서) ~하기로 약속하다|The tenant undertakes to report faults.|임차인은 고장을 알리기로 해요.
shall|(계약) ~하여야 한다|The baker shall install the mounts.|제빵사는 방진재를 설치해야 한다.
no later than|늦어도 ~까지|Work shall be done no later than 1 May.|작업은 늦어도 5월 1일까지 끝내야 한다.
in good faith|성실하게, 선의로|Both sides negotiated in good faith.|양측은 성실히 협상했어요.
without admission of fault|잘못을 인정하는 것은 아니며|This is agreed without admission of fault.|이는 잘못 인정 없이 합의한 것이다.
review date|재검토 날짜|We set a review date in June.|6월에 재검토하기로 날짜를 잡았어요.
breach|위반|A breach would reopen the talks.|위반이 있으면 협의를 다시 열어요.
reasonable efforts|합리적인 노력|He will use reasonable efforts to reduce noise.|그는 소음을 줄이려 합리적인 노력을 해요.
sign off on|승인하다|Both of you need to sign off on it.|두 분 모두 승인해야 해요.
save face|체면을 지키다|The wording lets both sides save face.|그 문구는 양쪽 체면을 지켜 줘요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **What I'm hearing is …** — 제가 듣기로는 …라는 말씀이군요.
- **What would it take for you to …?** — …하려면 무엇이 필요할까요?
- **Can we park that for now?** — 그건 잠시 미뤄 둘까요?

## 요구와 필요를 갈라내요
"사과해라"는 **position**(요구), "잠을 자고 싶다"는 **interest**(필요)예요. 요구끼리는 부딪치지만 필요는 여러 방법으로 채울 수 있어요. 묻는 말은 **Why is that important to you?** 보다 **Help me understand what that would give you.**가 덜 따져 묻는 느낌이에요.

## 중립적으로 옮기기
감정은 살리고 비난은 덜어요.
| 당사자의 말 | 중재자가 옮긴 말 |
| He's selfish. | You feel your needs haven't been considered. |
| She just wants to shut me down. | You're worried about the future of your shop. |
| That noise is torture. | The noise is seriously affecting your sleep. |
옮긴 뒤 **Have I got that right?**로 꼭 확인해요. 동의한다는 뜻이 아니라 **들었다는 뜻**이에요.

## 선택지를 여는 말
- **What if …?** 가정해 보기
- **Would it help if …?** 조심스러운 제안
- **On what conditions could you accept …?** 조건 묻기
- **Let's list options before we judge them.** 평가는 나중에

## 막혔을 때
1. 합의된 것부터 다시 말하기 2. 쟁점을 작게 쪼개기 3. 따로 만나기(caucus) 4. 합의 못 하면 어떻게 되는지(BATNA) 각자 생각하게 하기. 위협처럼 말하지는 마세요.

## 합의문의 문장
말로는 부드럽게, **글로는 누가·무엇을·언제까지**를 못 박아요.
| 흐린 문장 | 분명한 문장 |
| The noise will be reduced soon. | Mr. Lee shall fit anti-vibration mounts no later than 1 May. |
| They will try to be nice. | Either party may request a review meeting on seven days' notice. |
의무는 **shall** 또는 **will**로 일관되게, 허용은 **may**로 써요. **should**는 의무인지 권고인지 흐려요. 주어를 빼는 수동태도 피하세요. 요즘 쉬운 영어 문서는 shall 대신 **must**를 권하기도 해요.

여기 예문은 **학습용 가상 사례**예요. 실제 분쟁 문서는 그 나라 전문가의 검토를 받아야 해요. 폭력·위협이 있는 사안은 당사자끼리 중재하지 말고 전문 기관에 맡겨요.

## 앱 밖 프로젝트
1. 협상·중재 원전 2만 단어와 모의 조정 영상 3시간을 접하세요.
2. 중립 재진술과 합의문 표현 150항목을 직접 모으세요.
3. 원어민이 낀 모임에서 역할을 나눠 30분 모의 중재를 해요. 실제 남의 분쟁에 끼어들지는 마세요.
4. 800단어 합의문과 700단어 이상의 과정 해설을 써(합쳐 1,500단어) 원어민 전문가의 평가를 받으세요.

## 한국어와 비교
'좋은 게 좋은 거죠'처럼 흐리게 덮는 마무리는 영어 합의문에서 다음 싸움의 씨앗이에요. 말의 완곡은 살리되 문장은 날짜와 주어를 세우세요.

## 자주 하는 실수
- X: I understand you, so you're right. → 이해와 판정은 달라요.
- X: Why don't you just …? → 핀잔처럼 들려요. **Would it help if …?**
- X: by 1 May와 until 1 May 혼동 → 기한은 **by**, 그때까지 계속은 **until**

?? 한쪽이 자리에 앉지 않겠다고 하면요? :: "You don't have to agree to anything today. Would you be willing to tell me what happened?"처럼 문턱을 낮추세요.
?? 중립을 지키며 의견을 말해도 되나요? :: 해결책을 정해 주지 말고 선택지를 묻는 데서 멈추세요. 결정은 당사자의 것이에요.`,
  listen: { scene: '지역 조정 센터의 중재자가 새 자원봉사자들에게 자기 경험을 들려줘요. 사례는 가상이에요.', lines: `The first case I ever handled was about a fence.|제가 처음 맡은 사건은 울타리 문제였어요.
At least, that's what the form said.|적어도 신청서에는 그렇게 적혀 있었죠.
Two neighbours, one wooden fence, thirty centimetres of disputed ground.|이웃 둘, 나무 울타리 하나, 다툼이 있는 땅 30센티미터.
I came in with a ruler in my head.|저는 머릿속에 자를 들고 들어갔어요.
I thought we'd measure, split the difference and go home.|재고, 반씩 나누고, 집에 가면 되겠다고 생각했죠.
We got nowhere for an hour.|한 시간 동안 아무 진전이 없었어요.
Then I asked the older man what he grew along that side.|그러다 어르신께 그쪽에 뭘 기르시느냐고 물었어요.
Roses. His late wife had planted them.|장미였어요. 돌아가신 부인이 심은 것이었죠.
His neighbour didn't know that.|이웃은 그걸 몰랐어요.
You could watch her whole face change.|그분 얼굴 전체가 달라지는 게 보였어요.
She said she had no intention of touching the roses, and she offered to move the new posts.|장미를 건드릴 생각은 전혀 없다며 새 기둥을 옮기겠다고 하셨어요.
The agreement took ten minutes to write.|합의문 쓰는 데 10분 걸렸어요.
It didn't say anything about who was right.|누가 옳은지는 한마디도 없었어요.
It said where the posts would go, who would pay, and by what date.|기둥이 어디에 서고, 누가 비용을 내고, 언제까지인지가 적혔어요.`, qs: `겉으로 드러난 다툼은?|울타리와 30센티미터의 땅|장미 값|나무가 드리우는 그늘|새벽 소음 >> one wooden fence, thirty centimetres.
진전이 생긴 계기는?|그쪽에 무엇을 기르는지 물은 것|땅을 다시 잰 것|반씩 나누자고 한 것|변호사를 부른 것 >> what he grew along that side.
장미가 어르신에게 중요한 까닭은?|돌아가신 부인이 심었기 때문|비싼 품종이라서|대회에 나갈 것이라서|이웃이 선물해서 >> His late wife had planted them.
합의문에 담기지 않은 것은?|누가 옳았는지|기둥의 위치|비용 부담자|날짜 >> didn't say anything about who was right.` },
  read: { title: 'Draft Agreement: Early-Morning Noise', intro: '읽기 전에: 학습용으로 새로 쓴 가상의 합의문이에요. 실제 법률 문서의 견본이 아니에요.', lines: `This agreement is made between Sam Lee ("the Baker") and Dana Cole ("the Resident").|본 합의는 Sam Lee(이하 "제빵사")와 Dana Cole(이하 "주민") 사이에 체결한다.
Both parties wish to remain good neighbours and have negotiated in good faith.|양 당사자는 좋은 이웃으로 지내기를 바라며 성실히 협의하였다.
It is agreed without any admission of fault by either side.|본 합의는 어느 쪽의 잘못도 인정하는 것이 아니다.
1. The Baker shall fit anti-vibration mounts to the mixer no later than 1 May.|1. 제빵사는 늦어도 5월 1일까지 반죽기에 방진 받침을 설치한다.
2. From that date, the mixer shall not be operated before 4:30 a.m.|2. 그날부터 반죽기는 오전 4시 30분 전에 가동하지 않는다.
3. The Resident shall allow the installer access to the shared stairwell on reasonable notice.|3. 주민은 합리적인 사전 통지를 받으면 설치자의 공용 계단 출입을 허용한다.
4. The Baker will bear the cost of the mounts.|4. 방진 받침 비용은 제빵사가 부담한다.
5. If noise remains a concern, either party may request a sound measurement, the cost to be shared equally.|5. 소음 우려가 남으면 어느 쪽이든 측정을 요청할 수 있고 비용은 반씩 나눈다.
6. The parties shall meet on 15 June to review how these arrangements are working.|6. 당사자는 6월 15일에 만나 이행 상황을 재검토한다.
7. Until that meeting, any concern shall be raised by written note rather than at the shop counter.|7. 그 회의 전까지 불만은 가게 계산대가 아니라 서면 쪽지로 전한다.
8. A failure to meet any date above shall be discussed with the mediator before any other step is taken.|8. 위 날짜를 지키지 못하면 다른 조치에 앞서 중재자와 상의한다.
Signed by both parties on 3 April.|4월 3일 양 당사자가 서명한다.`, qs: `반죽기를 4시 30분 전에 돌릴 수 없게 되는 시점은?|5월 1일부터|서명 즉시|6월 15일부터|소음 측정 뒤 >> From that date는 5월 1일이에요.
소음 측정 비용은?|양쪽이 반씩|제빵사 전액|주민 전액|중재자 >> the cost to be shared equally.
주민의 의무는?|통지를 받으면 설치자의 출입을 허용한다|받침 값을 낸다|사과문을 쓴다|새벽에 집을 비운다 >> 3항이에요.
7항의 목적으로 알맞은 것은?|손님 앞에서 다투는 일을 막는다|모든 대화를 금지한다|소송을 준비한다|영업시간을 정한다 >> 계산대 대신 쪽지로 전하게 해요.` },
  gate: { qs: `"They never care about anyone but themselves!"를 중립적으로 옮긴 것은?|You feel your concerns haven't been taken into account.|You're saying they are selfish people who don't care.|I'm sure they didn't mean it, so let's not worry.|You think you're the only one who has suffered here. >> 비난은 덜고 감정과 필요를 살려요.
교착 상태에서 조건을 여는 질문은?|What would it take for you to accept a later start?|Why can't you simply accept a later start?|You do accept a later start, don't you?|Would you rather lose your case than start later? >> 조건을 묻는 열린 질문이에요.
합의문 문장으로 가장 분명한 것은?|The landlord shall repair the gate no later than 30 June.|The gate should ideally be repaired around the end of June.|Reasonable thought will be given to repairing the gate soon.|The gate will be repaired in due course, funds permitting. >> 주어, 의무, 기한이 있어요.
감정이 걸린 사과 문제를 잠시 뒤로 미루는 말은?|Can we park that for now and come back to it?|Can we agree that an apology isn't really needed?|Shall we decide now who should apologise first?|Let's drop that for good and talk about money. >> 버리지 않고 미뤄 둔다고 말해요.
"Payment is due by 5 May."의 뜻은?|늦어도 5월 5일까지 지급해야 한다|5월 5일까지 날마다 나누어 지급한다|5월 5일이 지난 뒤에 지급하면 된다|5월 5일 당일에만 지급할 수 있다 >> by는 기한이에요.` },
});

U.fill('en', 'S9-05', {
  meet: { scene: '동네 서점의 작가 모임. 한국인 회원이 쓴 단편 초고를 원어민 회원들이 읽고 합평해요.', lines: `A: I loved the opening, the rice cooker clicking off in an empty kitchen.|첫 장면이 정말 좋았어요. 빈 부엌에서 밥솥이 딸깍 꺼지는 장면이요.
B: Thank you. I was going for a house that's still keeping his hours.|고마워요. 아직도 그의 시간표대로 돌아가는 집을 노렸어요.
A: It works. But would a sixteen-year-old really say "I find this situation distressing"?|잘 먹혔어요. 그런데 열여섯 살이 정말 "나는 이 상황이 괴롭게 느껴져"라고 말할까요?
B: Probably not. Her voice is meant to be guarded, though, not formal.|아마 아니겠죠. 하지만 그 애 목소리는 격식이 아니라 경계심이 있게 하려던 거예요.
A: Guarded kids don't use more words. They use fewer.|경계하는 아이는 말을 더 하지 않아요. 덜 하죠.
B: So something like "It's fine." and then she leaves the room?|그럼 "괜찮아."라고만 하고 방을 나가는 식으로요?
C: Yes, and let us see her take his mug with her. We'll do the rest.|네, 그리고 그 애가 아빠 머그잔을 들고 가는 걸 보여 주세요. 나머지는 독자가 할게요.
B: What about page two, where the aunt explains the divorce?|2쪽에서 고모가 이혼을 설명하는 부분은요?
C: That's where I drifted. She's telling her niece things the girl already knows.|거기서 집중이 흐려졌어요. 조카가 이미 아는 걸 말해 주고 있거든요.
B: Fair. I'll cut the exposition and keep the line about the spare key.|맞아요. 설명은 잘라 내고 여분 열쇠 대사는 남길게요.
A: Don't cut too much. I still need to know why the key matters.|너무 많이 자르진 마세요. 열쇠가 왜 중요한지는 알아야 해요.` },
  vocab: `draft|초고|This is only a second draft.|이건 두 번째 원고일 뿐이에요.
workshop|합평하다, 합평 모임|We workshopped her story on Tuesday.|화요일에 그의 단편을 합평했어요.
I was going for|~을 노렸어요|I was going for something quieter.|좀 더 조용한 느낌을 노렸어요.
voice|(인물·작가의) 목소리|Each narrator has a distinct voice.|화자마다 목소리가 뚜렷해요.
point of view (POV)|시점|The POV slips in this paragraph.|이 단락에서 시점이 흔들려요.
close third person|밀착 3인칭|It's written in close third person.|밀착 3인칭으로 쓰였어요.
exposition|배경 설명|There's too much exposition up front.|앞부분에 설명이 너무 많아요.
subtext|말 밑에 깔린 뜻|The subtext does the work here.|여기서는 속뜻이 일을 해요.
beat|(대본) 잠깐의 사이, 한 박자|Add a beat before her answer.|그의 대답 앞에 한 박자 두세요.
stage direction|지문|The stage directions are very spare.|지문이 아주 간결해요.
dialogue tag|말한 이 표시(he said 등)|You don't need a tag on every line.|줄마다 표시할 필요는 없어요.
stakes|걸려 있는 것|What are the stakes for her?|그에게 무엇이 걸려 있나요?
inciting incident|사건의 발단|The phone call is the inciting incident.|전화가 사건의 발단이에요.
arc|(인물의) 변화 곡선|His arc feels rushed.|그의 변화가 급하게 느껴져요.
pacing|전개 속도|The pacing drags in the middle.|중간에서 속도가 늘어져요.
payoff|앞의 복선이 거두는 결과|The key gets a lovely payoff.|열쇠 복선이 멋지게 돌아와요.
plant|복선을 심다|Plant the mug earlier.|머그잔을 더 일찍 심어 두세요.
on the nose|속뜻을 너무 대놓고 말하는|"I miss Dad" is a bit on the nose.|"아빠 보고 싶어"는 너무 직설적이에요.
show, don't tell|말하지 말고 보여 줘라|It's the old rule: show, don't tell.|오래된 원칙이죠. 보여 주라.
kill your darlings|아끼는 문장도 필요 없으면 지워라|I had to kill my darlings.|아끼던 문장을 지워야 했어요.
it works for me|제겐 잘 먹혀요|The ending works for me.|결말이 저는 좋아요.
I drifted|집중이 흐려졌어요|I drifted around page three.|3쪽쯤에서 집중이 흐려졌어요.
open-ended|열린|The ending is open-ended but not vague.|결말은 열려 있지만 흐릿하지 않아요.
flash fiction|초단편|She writes flash fiction.|그는 초단편을 써요.
revision|퇴고, 수정|The second revision was the real one.|두 번째 퇴고가 진짜였어요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **I was going for …** — …을 노렸어요.
- **Her voice is meant to be …** — 그 인물의 목소리는 …하게 하려던 거예요.
- **I'll cut the exposition.** — 설명은 잘라 낼게요.

## 장면은 '원하는 것 + 막는 것'
인물이 지금 **무엇을 원하고** 무엇이 막는지 한 문장으로 말할 수 없으면 장면이 늘어져요. 장면이 끝날 때 무언가(관계, 정보, 결심)가 처음과 달라져야 해요.

## 목소리를 가르는 네 가지 손잡이
| 손잡이 | 예: 동생 | 예: 고모 |
| 문장 길이 | It's fine. | Well, I was only saying, because someone has to. |
| 낱말 | whatever, stuff | frankly, at your age |
| 피하는 것 | 감정 이름 | 돈 이야기 |
| 버릇 | 질문으로 받기 | 말끝에 love 붙이기 |
이름표를 가려도 누가 말하는지 알 수 있어야 해요. 방언이나 속어는 **소수의 낱말과 어순**으로 살짝 보여 주고, 철자를 잔뜩 비틀지 마세요.

## 영어 대화문 표기
- 말은 따옴표 안에, 화자가 바뀌면 줄을 바꿔요.
- **"It's fine," she said.** 따옴표 안 마침표가 쉼표가 되고 she는 소문자예요(미국식).
- **"It's fine." She took the mug.** 행동 문장은 따로 끝맺어요.
- 말 표시는 **said**가 가장 눈에 안 띄어요. exclaimed, opined를 늘어놓지 마세요.
- 끊김은 줄표(—), 흐려짐은 말줄임표(…)예요.

## 대본의 형식
**MINA**처럼 인물 이름을 세우고, 지문은 현재 시제로 **보이고 들리는 것만** 적어요. ✗ She remembers her childhood. → ○ She picks up the old photo and doesn't put it down.

## 시점 지키기
밀착 3인칭에서는 시점 인물이 모르는 남의 속마음을 쓰지 않아요. **He was angry.** 대신 **He set the cup down hard.**

## 합평의 말
- 받을 때: 먼저 듣고, **What did you take the ending to mean?**로 묻기
- 줄 때: **What works for me is …** / **I got lost when …** / **Have you thought about …?**
작품과 작가를 나눠요. **The narrator seems cold**는 되지만 **You seem cold**는 안 돼요.

## 앱 밖 프로젝트
1. 퍼블릭 도메인 단편(Kate Chopin, O. Henry, Katherine Mansfield 등)과 현대 작품을 합쳐 2만 단어를 읽고, 낭독·라디오 드라마 3시간을 들으세요.
2. 인물의 말투 표현 150항목을 모으세요.
3. 3,000단어 단편이나 단막 대본을 쓰고, 원어민이 있는 모임에서 낭독과 30분 합평을 해요.
4. 고친 곳과 이유를 적어 원어민 작가·편집자의 평가를 받으세요. 남의 문장은 베끼지 말고, 실존 인물은 알아볼 수 없게 하세요.

## 한국어와 비교
한국어 소설은 주어를 자주 생략해 누가 생각하는지 흐리게 둘 수 있지만, 영어는 **she, he를 세워야** 해요. 대신 대명사가 겹치면 이름을 다시 불러 주세요. 호칭(언니, 고모)은 영어 대화에서 자주 안 나오니, 관계는 행동으로 보여 주세요.

## 자주 하는 실수
- X: "I'm sad," she said sadly. → 같은 말을 두 번 해요.
- X: 과거 서술 중 갑자기 현재형 → 시제를 고정하세요.
- X: "As you know, your father left in May." → 둘 다 아는 말은 빼요.

?? 외국어로 창작하면 어색하지 않을까요? :: 짧고 구체적인 문장은 강점이에요. 낯선 관용구를 꾸며 넣기보다 잘 아는 장면을 정확히 쓰세요.
?? 모든 합평 의견을 반영해야 하나요? :: 아니에요. "집중이 흐려졌다"는 증상은 믿되, 처방은 작가가 골라요.`,
  listen: { scene: '단편 작가가 라디오에서 자기 퇴고 과정을 이야기해요. 새로 쓴 가상의 인터뷰 답변이에요.', lines: `People assume the first line comes first.|사람들은 첫 문장이 먼저 나온다고 생각해요.
For me it's nearly always the last thing I write.|제게는 거의 언제나 마지막에 쓰는 거예요.
My early drafts open with about a page of clearing my throat.|초고의 첫 한 쪽쯤은 헛기침이에요.
Weather, family history, what the character had for breakfast.|날씨, 가족사, 인물이 아침에 뭘 먹었는지요.
I need to write it, and you don't need to read it.|저는 써야 하지만 여러분은 읽을 필요가 없죠.
So I look for the first moment when somebody wants something.|그래서 누군가 무언가를 처음 원하는 순간을 찾아요.
That's usually where the story starts.|대개 거기가 이야기의 시작이에요.
Then I read the dialogue aloud, badly, to my dog.|그다음 대화를 개에게 소리 내어 읽어 줘요. 서툴게요.
The dog has no opinion, but my mouth does.|개는 의견이 없지만 제 입은 있어요.
Wherever I stumble, a person wouldn't have said it that way.|제가 더듬는 곳이면 사람은 그렇게 말하지 않았을 거예요.
The last pass is for the sentences I'm proud of.|마지막 손질은 제가 자랑스러워하는 문장들 차례예요.
I ask each one what it's doing there.|하나하나에게 거기서 뭘 하느냐고 물어요.
If the answer is "showing off", out it goes.|답이 "뽐내기"면 빼 버려요.`, qs: `화자가 첫 문장을 쓰는 때는?|거의 언제나 마지막|맨 처음|중간쯤|편집자가 정해 줄 때 >> nearly always the last thing I write.
이야기가 대개 시작되는 곳은?|누군가 처음 무언가를 원하는 순간|날씨를 묘사한 곳|가족사를 설명한 곳|아침 식사 장면 >> the first moment when somebody wants something.
소리 내어 읽는 까닭은?|더듬는 곳에서 부자연스러운 말을 찾으려고|개의 의견을 들으려고|외우려고|녹음해서 팔려고 >> Wherever I stumble.
자랑스러운 문장을 빼는 경우는?|뽐내는 것 말고는 하는 일이 없을 때|너무 짧을 때|남이 좋아할 때|대화문일 때 >> showing off.` },
  read: { title: 'The Spare Key', intro: '읽기 전에: 새로 쓴 단편의 한 장면이에요. 인물이 감정을 말하지 않는 곳에서 무엇이 느껴지는지 보세요.', lines: `The rice cooker clicked off at six, as it had every evening for nine years.|밥솥은 9년 동안 저녁마다 그랬듯 6시에 딸깍 꺼졌다.
Mina looked at it and did not get up.|미나는 그것을 보고도 일어나지 않았다.
Her aunt was at the sink, washing things that were already clean.|고모는 싱크대에서 이미 깨끗한 것들을 씻고 있었다.
"He'll want his key back, I suppose," her aunt said.|"열쇠는 돌려 달라고 하겠지." 고모가 말했다.
"It's his spare."|"아빠 여분 열쇠잖아."
"It was his spare."|"아빠 여분 열쇠였지."
Mina turned the key over on the table, the one with the blue tag he had labelled HOME in capitals.|미나는 식탁 위의 열쇠를 뒤집었다. 그가 대문자로 HOME이라 적은 파란 꼬리표가 달린 것이었다.
"I could post it," her aunt said.|"우편으로 부쳐도 되고." 고모가 말했다.
"To where? Does he even have a door yet?"|"어디로? 아빠한테 문은 생겼대?"
The tap ran for a long moment.|수도꼭지에서 한참 동안 물이 흘렀다.
"He has a door," said her aunt, more quietly.|"문은 있어." 고모가 더 낮은 목소리로 말했다.
Mina put the key in her own pocket, scooped two bowls of rice and set one at the empty place.|미나는 열쇠를 자기 주머니에 넣고, 밥 두 공기를 퍼서 하나를 빈자리에 놓았다.
Neither of them moved it.|둘 다 그것을 치우지 않았다.`, qs: `밥솥 문장이 보여 주는 것은?|집이 아직 예전 시간표대로 돌아간다|밥솥이 낡아서 곧 바꿔야 한다|미나가 저녁 준비를 새로 맡았다|고모가 오늘 처음 이 집에 왔다 >> as it had every evening for nine years.
"It was his spare."의 속뜻은?|이제 그는 이 집 사람이 아니다|열쇠를 잃어버렸다|열쇠가 원래 고모 것이다|문을 새로 달았다 >> is를 was로 고쳐 말해요.
"Does he even have a door yet?"에 담긴 감정은?|아빠의 새 생활에 대한 날 선 궁금함|목공에 대한 관심|우편 요금 걱정|기쁜 기대 >> 대놓고 말하지 않는 속뜻이에요.
마지막에 미나가 한 일이 아닌 것은?|열쇠를 부쳤다|열쇠를 주머니에 넣었다|밥 두 공기를 펐다|한 공기를 빈자리에 놓았다 >> 열쇠는 부치지 않았어요.` },
  gate: { qs: `합평에서 "Would a teenager really talk like that?"를 받았어요. 알맞은 대답은?|Good catch. I was going for guarded, so I'll make her say less.|She's unusually well read, so I think readers will just have to accept it.|You may not know teenagers like the ones I know, to be honest.|You're right, I'll delete the whole character and start a different story. >> 의도를 밝히고 고칠 방향을 말해요.
"show, don't tell"에 가장 맞는 문장은?|He folded the letter into smaller and smaller squares.|He was extremely nervous about what the letter said.|The letter filled him with a deep sense of anxiety.|He nervously felt that the letter was making him nervous. >> 행동으로 보여 줘요.
대화문 표기가 옳은 것은?(미국식)|"I'm not hungry," she said.|"I'm not hungry." She said.|"I'm not hungry", She said.|"I'm not hungry" she said, >> 쉼표가 따옴표 안에, she는 소문자예요.
대본 지문으로 알맞은 것은?|MINA turns the key over and does not answer.|MINA remembers the summer her father taught her to ride.|MINA has been feeling conflicted for several weeks now.|MINA secretly hopes that someone will ask about him. >> 보이는 것만 현재 시제로 써요.
"That line is a bit on the nose."의 뜻은?|속마음을 너무 대놓고 말한다|냄새 묘사가 조금 지나치다|정곡을 찌르는 훌륭한 대사다|말투가 인물보다 어려 보인다 >> 속뜻이 남지 않는다는 지적이에요.` },
});

U.fill('en', 'S9-06', {
  meet: { scene: '잡지 편집부의 화상 회의. 장문 기획을 낸 한국인 필자가 원어민 편집자와 구성을 의논해요. 잡지와 취재 내용은 가상이에요.', lines: `A: Five thousand words is a lot. Why should a reader finish it?|5천 단어는 긴데, 독자가 왜 끝까지 읽어야 하죠?
B: Because they'll want to know whether the night bus survives the spring vote.|야간 버스가 봄 표결에서 살아남는지 알고 싶어질 테니까요.
A: That's a hook. What's the story underneath it?|그건 낚싯바늘이고요. 그 밑의 이야기는 뭐죠?
B: The through-line is that a city's timetable decides who counts as a commuter.|중심 흐름은, 도시의 시간표가 누구를 통근자로 칠지 정한다는 거예요.
A: Better. Whose eyes are we seeing it through?|낫네요. 누구의 눈으로 보게 되죠?
B: A hospital cleaner who rides the 3 a.m. service. I've been out with her four times.|새벽 3시 버스를 타는 병원 청소 노동자요. 네 번 동행했어요.
A: Does she know how much of her life goes in?|그분은 자기 삶이 얼마나 실리는지 아나요?
B: Yes. She's agreed to a changed name, and I've read her own quotes back to her.|네. 가명에 동의했고, 본인 발언은 다시 읽어 드렸어요.
A: And the ridership figure in your pitch?|그리고 기획서의 이용객 수치는요?
B: I can verify that. It's from the transit agency's monthly report, and I have the file.|확인할 수 있어요. 교통국 월간 보고서에서 나왔고 파일이 있어요.
A: Good. I'd restructure section two, though. It reads like a report.|좋아요. 다만 저라면 2부를 다시 짜겠어요. 보고서처럼 읽혀요.
B: What if the budget arrives while she's waiting at the stop?|그분이 정류장에서 기다리는 동안 예산 이야기가 들어오면 어떨까요?` },
  vocab: `pitch|기획 제안(을 하다)|I pitched the story to two editors.|두 편집자에게 그 기획을 제안했어요.
through-line|글 전체를 꿰는 흐름|I can't find the through-line.|중심 흐름이 안 보여요.
nut graf|왜 이 이야기인지 밝히는 핵심 단락|The nut graf comes too late.|핵심 단락이 너무 늦게 나와요.
lede|기사의 첫머리|That's a strong lede.|첫머리가 강렬해요.
kicker|마지막을 맺는 한 방|Save that quote for the kicker.|그 인용은 마지막에 쓰세요.
long-form|장문 심층의|She writes long-form features.|그는 장문 특집을 써요.
feature|특집 기사|The feature ran to six pages.|특집이 6쪽에 달했어요.
source|취재원, 출처|I have two independent sources.|독립된 출처가 둘 있어요.
primary source|1차 자료|The council minutes are a primary source.|시의회 회의록은 1차 자료예요.
on the record|실명 인용을 전제로|He spoke on the record.|그는 실명 인용을 전제로 말했어요.
off the record|보도하지 않는 조건으로|That was off the record.|그건 비보도를 전제로 한 말이었어요.
on background|신원을 밝히지 않는 조건으로|An official spoke on background.|한 관계자가 익명 조건으로 말했어요.
attribute|출처를 밝히다|Attribute the figure to the agency.|그 수치는 기관이 출처라고 밝히세요.
corroborate|다른 근거로 뒷받침하다|Can anyone corroborate that?|그걸 뒷받침할 사람이 있나요?
fact-check|사실 확인(하다)|The piece was fact-checked twice.|그 글은 사실 확인을 두 번 했어요.
paraphrase|풀어 옮기다|Paraphrase it unless the wording matters.|표현이 중요하지 않으면 풀어 쓰세요.
verbatim|말 그대로|I copied it down verbatim.|그대로 받아 적었어요.
informed consent|설명을 듣고 한 동의|We got informed consent first.|먼저 설명 후 동의를 받았어요.
pseudonym|가명|"Rosa" is a pseudonym.|Rosa는 가명이에요.
right of reply|반론권|The agency was offered a right of reply.|기관에 반론 기회를 주었어요.
bury the lede|핵심을 뒤에 묻다|You've buried the lede.|핵심을 묻어 버렸어요.
scene and summary|장면과 요약|Alternate scene and summary.|장면과 요약을 번갈아 쓰세요.
tighten|군살을 빼다|Can you tighten section three?|3부를 조여 줄래요?
restructure|구성을 다시 짜다|I'd restructure section two.|2부는 다시 짜겠어요.
paper trail|문서로 남은 근거|There's a clear paper trail.|문서 근거가 뚜렷해요.
filler|채우기용 내용|Cut anything that's just filler.|채우기용은 다 빼세요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **The through-line is …** — 중심 흐름은 …예요.
- **I can verify that.** — 그건 확인할 수 있어요.
- **I'd restructure section two.** — 저라면 2부를 다시 짜겠어요.

## 주제가 아니라 '질문'을 잡아요
"야간 버스"는 소재고, **"시간표는 누구를 통근자로 치는가"**가 질문이에요. 한 문장 중심 흐름을 모니터 위에 붙이고, 거기에 안 걸리는 좋은 자료는 버려요.

## 5,000단어의 지도 (예시)
| 부 | 분량 | 하는 일 |
| 첫 장면 | 600 | 사람과 긴장을 보여 주기 |
| 핵심 단락 | 300 | 왜 지금, 왜 중요한가 |
| 배경 | 1,000 | 어떻게 여기까지 왔나 |
| 갈등 | 1,500 | 서로 다른 입장과 근거 |
| 복잡하게 하기 | 1,000 | 내 가설에 맞지 않는 사실 |
| 맺음 | 600 | 첫 장면으로 돌아오되 달라진 채 |
장면은 느리게, 요약은 빠르게 가요. 설명이 두 쪽 이어지면 사람을 다시 불러내세요.

## 장면의 문법
장면은 **단순 과거**, 지금도 참인 사실은 **현재**, 장면 이전의 일은 **과거완료**로 써요. **The bus runs every hour. That night it was late. She had already missed one shift.**

## 핵심 단락과 복잡하게 하기
핵심 단락(nut graf)은 첫 장면에서 한 발 물러나 **누가, 무엇이, 왜 지금** 걸려 있는지를 서너 문장으로 말해요. **Rosa is one of …; this spring …; what is at stake is …** 같은 흐름이에요. 복잡하게 하는 부분은 반대편을 약하게 세우는 곳이 아니에요. **The case for it is not foolish.**처럼 먼저 인정하고, 그 근거가 어디까지 설명하고 어디서 멈추는지 보여 주세요. 부를 넘길 때는 **That was the plan, at least.**처럼 짧은 문장 하나가 긴 접속어보다 힘이 있어요.

## 편집자와 말하기
고집 대신 이유와 대안을 말해요. **I'd like to keep that scene, because it's where the reader meets the problem. Could we shorten it instead?** 받아들일 때는 **Good call. I'll move it up.**이면 돼요. 마감을 못 맞출 것 같으면 닥치기 전에 **I can have section two to you by Friday, and the rest on Monday.**처럼 말하세요.

## 인용과 출처
- **"…," she says.** 잡지 특집은 현재 시제 says도 흔해요. 글 안에서는 통일해요.
- **according to** 는 자료에, 사람 말에는 **said**가 자연스러워요.
- 따옴표 안은 **바꾸지 않아요**. 다듬고 싶으면 따옴표를 빼고 풀어 쓰세요.
- 통계는 **누가, 언제, 무엇을** 셌는지까지 적어요.

## 취재 윤리
녹음 전에 동의를 구하고, off the record의 범위를 **말하기 전에** 합의해요. 비판받는 쪽에는 반론 기회를 주세요. 취약한 사람은 가명을 쓰되, **가명이라고 글에 밝히고** 장소·직장 등으로 알아볼 수 없게 해요. 여러 사람을 섞어 만든 인물은 논픽션에 쓰지 않아요.

## 퇴고는 네 번
1. 구조: 단락마다 한 줄 요약을 뽑아 순서 보기
2. 사실: 이름·숫자·날짜에 모두 표시하고 원자료와 대조
3. 문장: 명사화와 수동태를 동사로
4. 소리: 낭독

## 앱 밖 프로젝트
1. 장문 논픽션과 원자료 2만 단어를 읽고 관련 인터뷰·다큐 3시간을 들으세요.
2. 주제 어휘와 연어 150항목을 모으세요.
3. 최소 두 사람 취재 + 1차 자료 두 건으로 5,000단어를 쓰고, 출처 표를 따로 만들어요.
4. 원어민 편집자 역할에게 30분 면담과 평가를 부탁하고, 공개는 취재원 동의를 확인한 뒤에 하세요.

## 한국어와 비교
한국어 글은 결론을 뒤에 두는 흐름도 자연스럽지만, 영어 특집은 첫 500~900단어 안에 **왜 읽어야 하는지**를 말해 줘야 해요.

## 자주 하는 실수
- X: A research says … → O: **A study says** / **Research suggests**
- X: He said that "I was tired." → O: He said, "I was tired." 또는 He said that he was tired.
- X: 확인 못 한 말에 reportedly를 붙이면 괜찮다고 여기기 → 책임은 남아요.

?? 취재원이 원고를 보여 달라고 하면요? :: 본인 발언과 사실은 확인할 수 있지만, 원고 승인권은 보통 주지 않아요. 약속은 미리 분명히 하세요.
?? 가설이 틀렸다는 자료가 나오면요? :: 그게 좋은 부분이에요. 숨기지 말고 글의 질문을 고치세요.`,
  listen: { scene: '잡지의 사실 확인 담당자가 신입 필자 교육에서 말해요. 가상의 사례예요.', lines: `Writers sometimes think fact-checking means we don't trust them.|필자들은 때때로 사실 확인이 자기를 못 믿는다는 뜻이라고 생각해요.
It means we don't trust memory, anyone's.|우리가 못 믿는 건 누구의 것이든 기억이에요.
When a draft comes in, I underline everything that could be wrong.|원고가 오면 저는 틀릴 수 있는 모든 것에 밑줄을 쳐요.
Names, ages, dates, distances, the colour of a door.|이름, 나이, 날짜, 거리, 문 색깔까지요.
Then I ask the writer where each one came from.|그다음 필자에게 하나하나 어디서 왔느냐고 묻죠.
"I remember it" is a start, not a source.|"제 기억이에요"는 출발점이지 출처가 아니에요.
Superlatives worry me most: first, only, largest, never.|가장 걱정되는 건 최상급이에요. 최초, 유일, 최대, 한 번도.
Each of those is a claim about everything else in the world.|그 하나하나가 세상의 다른 모든 것에 대한 주장이거든요.
Last year a writer called a bridge the oldest in the county.|작년에 한 필자가 어떤 다리를 군에서 가장 오래됐다고 썼어요.
It was the oldest one still open to cars.|실은 아직 차가 다니는 것 중 가장 오래된 다리였죠.
Four extra words saved us a correction.|영어로 네 낱말을 더해서 정정 기사를 면했어요.
So keep a file as you go, with a note beside every fact.|그러니 쓰면서 사실마다 메모를 단 파일을 두세요.
You will thank yourself at midnight before the deadline.|마감 전날 자정에 자신에게 고마워할 거예요.`, qs: `화자가 사실 확인을 하는 까닭은?|누구의 기억이든 믿을 수 없어서|필자를 벌주려고|분량을 늘리려고|법으로 모든 색깔을 적어야 해서 >> we don't trust memory, anyone's.
가장 걱정하는 표현은?|최상급과 '유일, 한 번도' 같은 말|접속사|대명사|인용 부호 >> first, only, largest, never.
다리 사례의 문제는?|차가 다니는 것 중에서만 가장 오래됐다|다리가 이미 무너졌다|다리가 다른 군에 있다|다리를 본 적이 없다 >> the oldest one still open to cars.
화자의 마지막 조언은?|쓰면서 사실마다 메모를 남기기|마감 뒤에 확인하기|기억에 의존하기|숫자를 모두 빼기 >> keep a file as you go.` },
  read: { title: 'The 3:10', intro: '읽기 전에: 학습용으로 새로 쓴 가상의 특집 첫머리예요. 도시, 인물, 수치는 모두 지어낸 것이에요. 장면이 질문으로 넘어가는 곳을 찾아보세요.', lines: `At 3:02 in the morning, the only lit thing on Carver Road is the bus shelter.|새벽 3시 2분, Carver 길에서 불이 켜진 것은 버스 정류장뿐이다.
Rosa, which is not her name, stands just outside it, where she can see further up the hill.|Rosa는, 본명은 아니지만, 언덕 위가 더 잘 보이는 정류장 바로 바깥에 서 있다.
Her shift at the hospital starts at four.|병원 근무는 4시에 시작한다.
The number 7 is due at 3:10, and if it does not come there is no other.|7번 버스는 3시 10분 예정이고, 오지 않으면 다른 것은 없다.
"I don't look at my phone," she says.|"전화기는 안 봐요." 그가 말한다.
"I look at the hill."|"언덕을 봐요."
She has been looking at it for six years.|그는 6년째 그 언덕을 봐 왔다.
This spring the city council will decide whether she keeps the view.|올봄 시의회는 그가 그 풍경을 계속 보게 될지 정한다.
A proposed budget would end bus service between one and five a.m.|예산안대로라면 새벽 1시부터 5시까지 버스 운행이 끝난다.
The case for it is not foolish.|그 주장이 어리석은 것은 아니다.
By the transit agency's own count, the average night bus carries four people.|교통국 자체 집계로 야간 버스의 평균 탑승객은 네 명이다.
An average, however, cannot tell you who the four are, or what stops working if they do not arrive.|그러나 평균은 그 네 명이 누구인지, 그들이 도착하지 못하면 무엇이 멈추는지 말해 주지 않는다.
At 3:13 a pair of headlights tops the hill, and Rosa steps off the kerb to be seen.|3시 13분, 전조등 한 쌍이 언덕을 넘어오고, Rosa는 눈에 띄려고 연석 아래로 내려선다.`, qs: `글에서 Rosa라는 이름에 대해 알 수 있는 것은?|가명이다|본명이다|버스 이름이다|병원 이름이다 >> which is not her name.
예산안의 내용은?|새벽 1~5시 버스 운행 중단|야간 요금 인상|병원 근처 정류장 이전|7번 버스 증편 >> would end bus service between one and five a.m.
글쓴이가 반대편 주장을 대하는 태도는?|어리석지 않다고 인정한다|비웃는다|아예 언급하지 않는다|무조건 옳다고 한다 >> The case for it is not foolish.
"평균 네 명"에 대해 글쓴이가 지적하는 것은?|누가 타는지와 그 영향은 알려 주지 않는다|수치가 조작되었다|네 명은 아주 많다|교통국이 세지 않았다 >> An average cannot tell you who the four are.` },
  gate: { qs: `편집자가 "Why should a reader finish it?"라고 물어요. 가장 알맞은 답은?|The through-line is one question: who does the timetable count? Every section tests it.|Because night buses are an interesting topic that many people have opinions about.|Because I've done a great deal of research and I'd like to include all of it.|Because the final section explains, at last, what the whole piece has been about. >> 끝까지 끌고 갈 중심 질문을 말해요.
"She spoke on background."가 뜻하는 것은?|신원을 밝히지 않는 조건으로 말했다|어떤 말도 보도하지 않기로 하고 말했다|실명과 직함을 모두 써도 된다고 말했다|사건이 벌어진 배경만 차례로 설명했다 >> on background는 익명 조건이에요. 비보도(off the record)와 달라요.
직접 인용을 다루는 방법으로 옳은 것은?|따옴표 안의 말은 바꾸지 않고, 다듬으려면 풀어 쓴다|뜻이 같다면 따옴표 안의 표현은 매끄럽게 고쳐도 된다|같은 의견을 가진 두 사람의 말은 한 인용으로 합친다|기억나는 요지를 따옴표로 묶고 reportedly를 붙인다 >> 따옴표는 말 그대로라는 약속이에요.
"the only hospital in the region"을 쓰기 전에 할 일은?|지역의 범위를 정하고 다른 병원이 없는지 확인한다|취재원 한 사람이 그렇게 말했으면 그대로 쓴다|only가 강하니 글씨를 굵게 해서 강조한다|확인이 어려우면 reportedly를 붙이고 넘어간다 >> '유일'은 반드시 확인해요.
"You've buried the lede."를 들었다면?|핵심을 앞쪽으로 끌어올린다|첫머리를 더 천천히 쌓아 올린다|민감한 내용을 뒤로 옮긴다|마지막 인용을 더 강하게 바꾼다 >> 핵심이 뒤에 묻혔다는 지적이에요.` },
});

U.fill('en', 'S9-07', {
  meet: { scene: '동네 주민센터에서 열린 음식 나눔 모임의 첫 방문. 한국인 학습자가 원어민 운영자에게 참여하고 싶다고 말해요.', lines: `A: Hey, new face! What brings you to our group?|새 얼굴이네요! 어떻게 오셨어요?
B: I moved here in September, and I'd like to get involved.|9월에 이사 왔는데 참여하고 싶어서요.
A: Brilliant. Have you volunteered anywhere before?|좋아요. 전에 자원봉사해 본 적 있어요?
B: A bit, back in Korea, but never in English. What do you need help with?|한국에서 조금요. 영어로는 처음이에요. 어떤 일에 도움이 필요하세요?
A: Saturdays we're short on the sorting table and at the front desk.|토요일에는 분류대랑 접수대에 사람이 모자라요.
B: I could take on the sorting. I'd like to build up to the desk, if that's all right.|분류는 맡을 수 있어요. 괜찮다면 접수는 차차 해 보고 싶어요.
A: Course it is. Can you commit to two Saturdays a month?|당연히 괜찮죠. 한 달에 토요일 두 번 나올 수 있어요?
B: The first and third, yes. Is there any training I should do first?|첫째, 셋째 주는 돼요. 먼저 받아야 할 교육이 있나요?
A: A food hygiene briefing, about half an hour. And a volunteer form.|식품 위생 안내가 30분쯤 있어요. 그리고 자원봉사 신청서요.
B: Would it be all right if I wrote about my experience here for a language course?|여기서 겪은 일을 어학 과정 과제로 써도 괜찮을까요?
A: As long as nobody who comes for food can be identified. No photos of them, ever.|음식을 받으러 오는 분이 누군지 알 수 없게만 하면요. 그분들 사진은 절대 안 돼요.
B: Understood. I'll show you the draft before anyone else reads it.|알겠습니다. 다른 사람이 읽기 전에 초안을 먼저 보여 드릴게요.` },
  vocab: `get involved|참여하다|I'd like to get involved.|참여하고 싶어요.
volunteer|자원봉사하다, 자원봉사자|She volunteers on weekends.|그는 주말에 봉사해요.
take on|(일·역할을) 맡다|I could take that on.|그건 제가 맡을 수 있어요.
pitch in|거들다|Everyone pitched in to clear up.|모두가 거들어 치웠어요.
muck in|(영, 일상) 가리지 않고 거들다|We all muck in here.|여기선 다 같이 손 보태요.
rota|(영) 당번표|Put your name on the rota.|당번표에 이름을 올리세요.
sign up for|~에 신청하다|I signed up for the late shift.|늦은 시간 조를 신청했어요.
drop in|(예고 없이) 들르다|Feel free to drop in any Tuesday.|화요일 아무 때나 들러요.
drop-in session|예약 없이 오는 모임|It's a drop-in session, no booking.|예약 없이 오는 모임이에요.
commit to|~하기로 약속하다|I can commit to one evening a week.|일주일에 하루 저녁은 약속할 수 있어요.
short-handed|일손이 모자란|We're short-handed today.|오늘 일손이 모자라요.
show someone the ropes|일을 가르쳐 주다|Dev will show you the ropes.|Dev가 일을 알려 줄 거예요.
find my feet|적응하다|I'm still finding my feet.|아직 적응 중이에요.
briefing|사전 안내 교육|There's a safety briefing at nine.|9시에 안전 교육이 있어요.
safeguarding|(영) 아동·취약인 보호|All volunteers do safeguarding training.|모든 봉사자가 보호 교육을 받아요.
committee|위원회|The committee meets monthly.|위원회는 매달 모여요.
minutes|회의록|Who's taking the minutes?|회의록은 누가 적나요?
AGM (annual general meeting)|연례 총회|The AGM is in March.|총회는 3월이에요.
fundraiser|모금 행사|We're holding a fundraiser.|모금 행사를 열어요.
bring-and-share|(영) 각자 음식 가져오는 모임|It's a bring-and-share supper.|음식을 하나씩 가져오는 저녁이에요.
potluck|(미) 포틀럭 파티|We're having a potluck on Friday.|금요일에 포틀럭을 해요.
newcomer|새로 온 사람|We try to welcome newcomers.|새로 온 사람을 반기려 해요.
regular|단골, 늘 오는 사람|The regulars have their own jokes.|단골끼리 통하는 농담이 있어요.
in-joke|우리끼리 농담|I'm starting to get the in-jokes.|우리끼리 농담이 들리기 시작해요.
step back|(역할에서) 물러나다|I need to step back for a month.|한 달 쉬어야 해요.
reflective report|성찰 보고서|The course asks for a reflective report.|과정에서 성찰 보고서를 요구해요.
anonymise|익명 처리하다|I've anonymised all the names.|이름을 모두 익명 처리했어요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **I'd like to get involved.** — 참여하고 싶어요.
- **What do you need help with?** — 어떤 일에 도움이 필요해요?
- **I could take that on.** — 그건 제가 맡을 수 있어요.

## 공동체에 들어가는 영어는 '작게 약속하고 지키기'
원어민 모임에서 신뢰는 유창함보다 **나타나는 것**에서 생겨요. 첫날에는 크게 약속하지 말고 정확히 말하세요.
| 상황 | 표현 |
| 참여 의사 | I'd love to help out. |
| 능력의 범위 | I'm happy to sort, but I'm not confident on the phone yet. |
| 약속 | I can do the first and third Saturday. |
| 못 갈 때 | I'm afraid I can't make it this week. Shall I find cover? |
| 그만둘 때 | I'll need to step back after June. |
못 갈 때는 **미리, 이유는 짧게, 대안과 함께** 말해요.

## 못 알아들었을 때
여럿이 빠르게 말하는 자리가 가장 어려워요.
- **Sorry, which shelf did you mean?** (무엇을 놓쳤는지 콕 집기)
- **So I put the tins here and check the dates. Is that right?** (되말해 확인)
- **What does "BBE" stand for?** (줄임말 묻기. best before end예요)
알아들은 척 고개를 끄덕이는 것이 위생·안전 일에서는 가장 위험해요.

## 잡담이 일의 절반
분류대에서는 **How was your week?**, 날씨, 동네 가게 이야기로 관계가 쌓여요. 영국식 모임의 **"You all right?"**는 대개 인사라서 **Yeah, good, you?**면 돼요. 놀림 섞인 농담에는 못 알아들었으면 **You've lost me. Is that an in-joke?**라고 물어도 괜찮아요.

## 성찰 보고서의 뼈대
1. **사실**: 언제, 무엇을 맡았나
2. **장면**: 어려웠던 순간 하나를 구체적으로
3. **언어 분석**: 무엇을 못 알아들었고 무엇을 잘못 말했나
4. **바꾼 것**: 다음에 시도한 방법과 결과
5. **배운 점과 한계**
**Before I started, I assumed … What I found was …** 틀이 좋아요. 자기 칭찬보다 구체적인 실패가 설득력 있어요.

## 사람을 지키는 기록
이름을 바꾸는 것만으로는 부족해요. 날짜, 나이, 사연이 합쳐지면 누군지 알 수 있어요. 도움을 받는 사람의 사정은 **아예 쓰지 않는 것**이 기본이에요. 녹음·사진은 동의 없이 하지 않아요. 아동이나 취약한 사람과 관련된 활동은 모임이 정한 확인 절차와 교육을 먼저 따르세요.

## 앱 밖 프로젝트
1. 실제 원어민 모임(자원봉사, 합창, 달리기, 독서 모임 등. 가까이 없으면 온라인 공동체)을 골라 4주 이상 역할을 맡으세요.
2. 모임의 공지·회의록·안내문을 포함해 2만 단어를 읽고, 관련 듣기와 참여 시간을 합쳐 3시간 이상 채우세요.
3. 들은 표현 150항목을 수첩에 모으세요.
4. 30분 이상 대화에 참여하고, 1,500단어 보고서나 10분 발표를 한 뒤 모임 사람에게 평가를 받으세요.
처음 만나는 곳은 공개된 장소의 공식 모임으로 고르고, 돈이나 신분증을 요구하는 곳은 확인부터 하세요.

## 한국어와 비교
'뭐든 시켜만 주세요'를 **I'll do anything.**으로 옮기면 지키기 어려운 약속이 돼요. **Tell me where you're short.**가 더 믿음직해요.

## 자주 하는 실수
- X: I want to participate to your club. → O: I'd like to **join** your club.
- X: a volunteer work → O: **volunteer work**
- X: I will try to come maybe. → O: **I can't promise, but I'll let you know by Thursday.**

?? 영어가 서툴러서 폐가 되지 않을까요? :: 말이 적게 드는 일부터 맡고 그렇다고 밝히세요. 일손이 필요한 곳은 대개 반겨요.
?? 내 영어를 고쳐 달라고 해도 되나요? :: "Feel free to correct me if I say something odd."라고 한 번 말해 두되, 모임의 목적이 수업은 아니라는 걸 기억하세요.`,
  listen: { scene: '음식 나눔 모임의 운영자가 새 자원봉사자들에게 안내해요. 가상의 모임이에요.', lines: `Right, thanks for coming in early, all of you.|자, 다들 일찍 와 줘서 고마워요.
Doors open at ten, and people start queuing about twenty to.|문은 10시에 열고, 사람들은 9시 40분쯤부터 줄을 서요.
Before that, everything on the sorting table gets checked.|그 전에 분류대의 모든 것을 확인해요.
Look for dents, broken seals and dates.|찌그러짐, 뜯긴 봉인, 날짜를 보세요.
"Use by" is about safety, so anything past it goes in the bin.|"Use by"는 안전에 관한 것이라 지난 건 버려요.
"Best before" is about quality, and we have a chart on the wall for that.|"Best before"는 품질에 관한 것이고, 벽에 기준표가 있어요.
If you're not sure, don't guess. Put it in the blue crate and ask.|확실하지 않으면 짐작하지 말고 파란 상자에 넣고 물어요.
Second thing. Nobody has to explain to us why they're here.|둘째. 누구도 왜 왔는지 우리에게 설명할 필요가 없어요.
So no "What happened?", however kindly you mean it.|그러니 아무리 친절한 뜻이어도 "무슨 일이 있었어요?"는 묻지 마세요.
Offer a cup of tea and talk about anything else.|차 한 잔 권하고 다른 이야기를 하세요.
If someone seems upset or unsafe, come and find me or Jo.|누군가 힘들어 보이거나 위험해 보이면 저나 Jo를 찾아오세요.
You're not expected to fix it yourself.|직접 해결하라고 기대하지 않아요.
And we stop for biscuits at half past eight. That part is compulsory.|그리고 8시 반에는 비스킷 먹고 쉬어요. 이건 의무예요.`, qs: `줄이 생기기 시작하는 시각은?|9시 40분쯤|10시 20분|8시 30분|9시 정각 >> about twenty to (ten).
"Use by"가 지난 식품은?|버린다|기준표를 보고 나눠 준다|파란 상자에 모아 판다|봉사자가 가져간다 >> safety에 관한 날짜예요.
하지 말라고 한 질문은?|무슨 일이 있었는지|차를 마실지|날씨가 어떤지|도움이 필요한 물건이 있는지 >> no "What happened?"
누군가 위험해 보일 때 해야 할 일은?|운영자나 Jo를 부른다|혼자 해결한다|모른 척한다|사진을 찍어 둔다 >> come and find me or Jo.` },
  read: { title: 'Six Saturdays at the Sorting Table', intro: '읽기 전에: 학습용으로 새로 쓴 가상의 성찰 보고서 발췌예요. 사실, 어려움, 바꾼 방법, 배운 점을 구분해 읽어 보세요.', lines: `Between October and December I volunteered for six Saturday shifts at a neighbourhood food share.|10월부터 12월까지 동네 음식 나눔에서 토요일 근무를 여섯 번 했다.
My role was sorting donations, and from the fourth week I also spent an hour at the front desk.|내 역할은 기부품 분류였고, 넷째 주부터는 접수대에서도 한 시간씩 일했다.
I had expected vocabulary to be my main problem.|나는 어휘가 가장 큰 문제일 거라고 예상했다.
It was not.|아니었다.
I could name nearly everything on the table.|분류대의 거의 모든 것의 이름을 댈 수 있었다.
What I could not follow was an instruction thrown over someone's shoulder while three other people were talking.|내가 따라가지 못한 것은 세 사람이 떠드는 가운데 어깨 너머로 던지는 지시였다.
On my first day I nodded, and then put a full crate in the wrong place.|첫날 나는 고개를 끄덕이고는 가득 찬 상자를 엉뚱한 곳에 놓았다.
After that I began repeating instructions back in my own words.|그 뒤로는 지시를 내 말로 되풀이하기 시작했다.
It felt childish for about a week, until I noticed that the regulars did it too.|일주일쯤은 어린애 같았는데, 단골 봉사자들도 그렇게 한다는 걸 알게 되었다.
The front desk was harder, because there the other person might be embarrassed, and a clumsy phrase mattered.|접수대는 더 어려웠다. 상대가 민망해할 수 있어 서툰 표현 하나가 중요했기 때문이다.
I learned to say "Help yourself to a tea" before saying anything about forms.|나는 서류 이야기를 꺼내기 전에 "차 한 잔 드세요"부터 말하는 법을 배웠다.
I have left out every story about visitors, including the one that affected me most, because it is not mine to tell.|방문객 이야기는 가장 마음에 남은 것까지 모두 뺐다. 내가 할 이야기가 아니기 때문이다.
I still miss about one joke in three.|농담은 아직도 셋 중 하나쯤 놓친다.`, qs: `글쓴이의 예상과 달랐던 점은?|어휘보다 여럿이 말할 때 지시 듣기가 문제였다|어휘를 하나도 몰랐다|접수대가 더 쉬웠다|농담을 모두 알아들었다 >> It was not.
글쓴이가 바꾼 방법은?|지시를 자기 말로 되풀이했다|고개를 더 자주 끄덕였다|접수대를 그만뒀다|지시를 녹음했다 >> repeating instructions back.
서류보다 먼저 꺼낸 말은?|차를 권하는 말|방문 이유를 묻는 말|이름 철자를 묻는 말|사과의 말 >> Help yourself to a tea.
방문객 이야기를 뺀 까닭은?|자기가 할 이야기가 아니라서|기억이 나지 않아서|분량이 넘쳐서|재미가 없어서 >> it is not mine to tell.` },
  gate: { qs: `모임 첫날 참여 의사를 밝히는 가장 알맞은 말은?|I'd like to get involved. What do you need help with?|I'd like to participate to your group. Give me some works.|I can do anything, any day, so just tell me what to do.|I'm mainly here to practise my English, so who can I talk to? >> 의사를 밝히고 필요한 일을 물어요.
지시를 반만 알아들었어요. 알맞은 말은?|So the tins go here and I check the dates. Is that right?|Yes, got it, no problem at all. (모르는 채로)|Sorry, my English is bad, so please ask someone else.|Can you say everything again, from the very beginning, slowly? >> 이해한 만큼 되말해 확인해요.
이번 주 근무에 못 가게 됐어요. 가장 알맞은 연락은?|I'm afraid I can't make it on Saturday. I've asked Sam to cover.|I will try to come maybe, but please don't count on me too much.|I couldn't make it on Saturday. Sorry I didn't say anything before.|I'm not coming on Saturday, for reasons I'll explain at great length. >> 미리, 짧게, 대안과 함께 알려요.
"Could you take on the front desk?"에 아직 자신이 없어요. 알맞은 대답은?|I'm not confident there yet. Could I shadow someone first?|Sure, no problem, I've done that sort of thing lots of times.|No, I'm only here for the sorting, so please don't ask again.|Maybe. I don't know. Whatever you think is probably fine. >> 범위를 솔직히 말하고 방법을 제안해요.
보고서에 방문객을 다루는 방식으로 옳은 것은?|누구인지 알 수 있는 사정은 아예 쓰지 않는다|이름만 가명으로 바꾸면 사연은 자세히 써도 된다|얼굴을 가린 사진이면 동의 없이 실어도 된다|과제용이라 공개하지 않으니 실명을 써도 된다 >> 이름만 바꿔서는 부족해요.` },
});

U.fill('en', 'S9-08', {
  meet: { scene: '최종 평가장. 원어민 패널 세 사람 앞에서 발표를 마치고 질의응답이 시작됐어요.', lines: `A: Thank you. Tell us what this journey has changed in the way you think.|고마워요. 이 여정이 당신의 생각하는 방식을 어떻게 바꿨는지 말해 주세요.
B: If I may, I'd start with something small. I used to translate my opinions. Now I sometimes find them in English first.|괜찮으시다면 작은 것부터 말씀드릴게요. 예전에는 제 의견을 번역했는데, 이제는 가끔 영어로 먼저 떠올라요.
C: Isn't that a loss? Some would say your Korean thinking is being crowded out.|그건 손실 아닌가요? 한국어로 하는 사고가 밀려난다고 말할 사람도 있을 텐데요.
B: I understand the worry. Let me put it another way. It's less a replacement than a second window.|그 걱정은 이해해요. 다르게 말해 볼게요. 대체라기보다 창이 하나 더 생긴 거예요.
C: A pretty image. Can you give me something concrete?|예쁜 비유네요. 구체적인 걸 하나 줄 수 있나요?
B: When I mediated at our residents' group, I noticed I was asking "who" far earlier than I would in Korean.|주민 모임에서 중재할 때, 한국어였다면 물었을 때보다 훨씬 일찍 "누가"를 묻고 있더라고요.
A: Here's an unprepared one. A town wants to close its library to fund a sports centre. You have two minutes.|준비 없는 과제예요. 한 마을이 체육 센터 예산을 대려고 도서관을 닫으려 해요. 2분 드릴게요.
B: May I take a moment? … Right. I'd want to know first who uses the library and has nowhere else to go.|잠깐 생각해도 될까요? … 좋아요. 저는 먼저 누가 도서관을 쓰며 달리 갈 곳이 없는지 알고 싶어요.
C: And if the numbers favour the sports centre?|수치가 체육 센터 편이라면요?
B: To return to your question, numbers would move me on the building, but not necessarily on the service.|질문으로 돌아가면, 수치는 건물에 대해서는 저를 움직일 수 있지만 서비스까지 꼭 그렇지는 않아요.
A: Is there anything you'd like to take back from your presentation?|발표에서 거둬들이고 싶은 것이 있나요?
B: One word. I said the project "proved" something. It suggested it.|낱말 하나요. 프로젝트가 무언가를 "증명했다"고 했는데, 시사했을 뿐이에요.` },
  vocab: `panel|심사단, 토론자단|The panel has four questions.|심사단의 질문이 네 개 있어요.
if I may|괜찮으시다면|If I may, I'd like to add a point.|괜찮으시다면 한 가지 덧붙일게요.
let me put it another way|다르게 말해 볼게요|Let me put it another way.|다르게 말해 볼게요.
to return to your question|질문으로 돌아가면|To return to your question, I'd say no.|질문으로 돌아가면 아니라고 하겠어요.
may I take a moment?|잠깐 생각해도 될까요?|That's a big one. May I take a moment?|큰 질문이네요. 잠깐 생각해도 될까요?
portfolio|작품·성과 모음|My portfolio has five pieces.|제 포트폴리오에는 다섯 편이 있어요.
self-assessment|자기 평가|Be candid in your self-assessment.|자기 평가는 솔직하게 하세요.
rubric|채점 기준표|The rubric weighs four things equally.|기준표는 네 가지를 똑같이 봐요.
register|말의 격식·결|She shifts register with ease.|그는 격식을 자유롭게 바꿔요.
fluency|유창성|Fluency isn't the same as speed.|유창함은 속도와 달라요.
accuracy|정확성|Accuracy slipped under pressure.|압박 속에서 정확성이 흔들렸어요.
appropriacy|상황 적절성|The panel noted good appropriacy.|심사단은 적절성이 좋다고 적었어요.
command of|~의 구사력|He has a fine command of irony.|그는 반어를 잘 구사해요.
milestone|이정표|The talk was a real milestone.|그 발표는 진짜 이정표였어요.
shortcoming|부족한 점|I'm aware of my shortcomings.|제 부족한 점을 알고 있어요.
plateau|정체기|I hit a plateau in my second year.|2년 차에 정체기를 겪었어요.
breakthrough|돌파구|The breakthrough came from listening.|돌파구는 듣기에서 왔어요.
with hindsight|지나고 보니|With hindsight, I'd start writing sooner.|지나고 보니 글쓰기를 더 일찍 시작했을 거예요.
take back|(한 말을) 거둬들이다|I'd like to take back one word.|낱말 하나를 거두고 싶어요.
stand by|(한 말을) 지키다|I stand by my conclusion.|그 결론은 유지해요.
candid|솔직한|Thank you for the candid feedback.|솔직한 평에 감사드려요.
nuance|미묘한 차이|I still miss some nuances.|아직 놓치는 뉘앙스가 있어요.
composure|침착함|She kept her composure.|그는 침착함을 잃지 않았어요.
on the spot|즉석에서|I was asked to write on the spot.|즉석에서 쓰라고 했어요.
going forward|앞으로|Going forward, I plan to translate.|앞으로는 번역을 해 볼 생각이에요.
come a long way|많이 발전하다|You've come a long way.|정말 많이 왔네요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **If I may, …** — 괜찮으시다면 …
- **Let me put it another way.** — 다르게 말해 볼게요.
- **To return to your question, …** — 질문으로 돌아가면 …

## 최종 평가가 보는 것
이 앱의 S7 이상은 **내용, 정확성, 적절성, 유창성**을 봐요. 통과선은 각각 5점 중 4점이에요. 하나가 높아도 다른 것을 메우지 못한다고 생각하고 준비하세요. 앱의 인증은 외국어 학습 과정 안의 확인이지 공인 자격이 아니에요.
| 항목 | 평가자가 듣는 것 |
| 내용 | 질문에 답했는가, 근거가 구체적인가 |
| 정확성 | 관사·시제·연어, 사실의 정확함 |
| 적절성 | 격식, 상대와 자리에 맞는 말 |
| 유창성 | 끊겨도 다시 이어 가는가 |

## 질문에 답하는 3단 구조
**답 → 근거나 장면 → 되돌아오기**예요. **Yes, up to a point. When I …, …. So to your question, …** 답을 먼저 말하면 도중에 길을 잃어도 요점은 남아요.

## 까다로운 질문
| 질문 모양 | 대응 |
| 잘못된 전제 | I'm not sure I'd accept the premise. |
| 둘 중 하나 | I'd resist the either-or. |
| 너무 넓음 | Let me take one slice of that. |
| 압박 | I see why you'd ask. Here's where I stand. |
압박 질문은 공격이 아니라 **버티는 힘을 보는 것**이에요. 속도를 늦추세요.

## 즉석 과제 2분
30초 동안 낱말 세 개(결론, 이유, 반론)를 적고, **Here's my view → Because → Someone might say → Even so** 순서로 말해요.

## 격식은 올리되 사람으로 남기
If I may, With respect, I would argue는 좋지만 문장마다 쓰면 연극 같아요. 짧고 평이한 문장 사이에 한 번씩 넣으세요. 틀렸을 때는 **Sorry, let me correct that.** 한 번이면 충분해요.

## 발표 10분의 뼈대
| 시간 | 내용 | 말 |
| 1분 | 결론과 지도 | I'll make one claim and give you three moments that support it. |
| 7분 | 장면 세 개 | The first is from … |
| 1분 | 못하는 것 | What I still can't do is … |
| 1분 | 되돌아와 맺기 | So, to come back to where I began, … |
원고를 외우지 말고 첫 문장과 마지막 문장만 정확히 준비해요. 시간이 모자라면 둘째 장면을 통째로 빼고 **I'll skip to the last one.**이라고 말하면 돼요.

## 총평 에세이
2,000단어를 **시작점 → 결정적 장면 세 개 → 지금 할 수 있는 것과 증거 → 아직 못하는 것 → 다음 계획**으로 써요. **My English improved a lot** 대신 **In May I could not interrupt politely; in November I chaired a meeting**처럼 비교할 수 있게 쓰세요.

## 앱 밖 프로젝트
1. 포트폴리오를 다시 읽고, 관심 분야 글 2만 단어와 토론·강연 3시간으로 마지막 입력을 채우세요.
2. 그동안 모은 표현 가운데 150항목을 골라 소리 내어 써 봐요.
3. 원어민 2~3명에게 패널을 부탁해 발표 10분, 토론 30분, 현장 작문을 한 번에 해요.
4. 루브릭과 서면 평을 받고, 4점이 안 된 항목은 한 달 뒤 다시 도전해요.

## 한국어와 비교
'부족하지만 잘 봐 주십시오'로 시작하면 영어 평가에서는 준비가 덜 됐다는 신호로 들릴 수 있어요. 첫마디는 **Thank you for having me.**로 하고, 한계는 묻거나 총평할 때 구체적으로 말해요.

## 자주 하는 실수
- X: According to my opinion → O: **In my view**
- X: To return your question → O: To return **to** your question
- X: 모르는 것을 긴 일반론으로 덮기 → **I haven't thought about that. My first instinct is …**

?? 원어민처럼 들려야 통과하나요? :: 아니에요. 억양보다 알아듣기 쉽고, 상황에 맞고, 생각이 분명한지가 중요해요.
?? 과정이 끝나면 무엇을 하나요? :: 읽는 책, 나가는 모임, 쓰는 글을 정해 두세요. 언어는 쓰는 자리가 있어야 남아요.`,
  listen: { scene: '평가 패널의 위원장이 응시자들에게 평가 전에 하는 말이에요. 새로 쓴 가상의 안내예요.', lines: `Before we begin, let me tell you what we're not looking for.|시작하기 전에 저희가 보지 않는 것부터 말씀드릴게요.
We're not looking for someone who sounds as if they grew up next door.|옆집에서 자란 것처럼 말하는 사람을 찾는 게 아니에요.
Nobody on this panel speaks the same way as anyone else on it.|이 패널의 누구도 다른 위원과 똑같이 말하지 않아요.
One of us is from Glasgow, one from Mumbai, and I'm from Ohio.|한 분은 Glasgow, 한 분은 Mumbai 출신이고 저는 Ohio에서 왔어요.
What we are listening for is whether you can think with us.|저희가 듣는 것은 우리와 함께 생각할 수 있느냐예요.
So we will interrupt you.|그래서 말을 끊을 거예요.
We may disagree with you, and we may not mean it.|반대할 수도 있고, 진심이 아닐 수도 있어요.
If you don't understand a question, ask.|질문을 이해하지 못하면 물으세요.
Asking well counts in your favour.|잘 묻는 것은 점수가 됩니다.
If you make a mistake and fix it, so much the better.|실수하고 고치면 더 좋아요.
The presentation is ten minutes, the discussion thirty.|발표는 10분, 토론은 30분이에요.
After a short break you'll write on a topic you haven't seen.|짧은 휴식 뒤 처음 보는 주제로 글을 씁니다.
Do get some water. You've done the hard part already.|물 좀 드세요. 어려운 부분은 이미 해내신 거예요.`, qs: `패널이 찾지 않는다고 한 것은?|그 동네에서 자란 것처럼 말하는 사람|함께 생각할 수 있는 사람|질문을 잘하는 사람|실수를 고치는 사람 >> sounds as if they grew up next door.
패널이 말을 끊거나 반대하는 것에 대한 설명은?|평가의 일부이며 반대는 진심이 아닐 수도 있다|응시자가 탈락했다는 신호다|위원끼리 사이가 나빠서다|시간이 끝났다는 뜻이다 >> we may not mean it.
질문을 이해하지 못했을 때는?|물으면 되고 잘 묻는 것은 유리하다|아는 척하고 답한다|평가를 그만둔다|다음 질문을 기다린다 >> Asking well counts in your favour.
평가 순서로 맞는 것은?|발표와 토론 뒤 휴식하고 작문|작문 뒤 발표|토론 없이 발표만|휴식 뒤 발표 >> After a short break you'll write.` },
  read: { title: 'What I Can and Cannot Yet Do', intro: '읽기 전에: 학습용으로 새로 쓴 가상의 총평 에세이 발췌예요. 주장마다 어떤 증거를 붙였는지 보세요.', lines: `When I began, I described my goal as speaking English "perfectly".|처음 시작할 때 나는 목표를 영어를 "완벽하게" 말하는 것이라고 적었다.
I no longer know what I meant.|이제는 그게 무슨 뜻이었는지 모르겠다.
The people whose English I most admire hesitate, restart sentences and ask one another what a word means.|내가 가장 감탄하는 영어를 쓰는 사람들도 머뭇거리고, 문장을 다시 시작하고, 서로 낱말 뜻을 묻는다.
What they have is not the absence of trouble but a large number of ways out of it.|그들이 가진 것은 곤란이 없는 상태가 아니라 거기서 빠져나오는 수많은 길이다.
I can point to some ways out that I now have.|이제 내게 생긴 길 몇 가지는 짚을 수 있다.
In April I abandoned a sentence halfway through a debate and sat in silence.|4월에 나는 토론 중에 문장을 반쯤에서 버리고 말없이 앉아 있었다.
In October, in the same club, I said I had tied myself in a knot, started again, and was not interrupted.|10월 같은 모임에서는 말이 꼬였다고 말하고 다시 시작했고, 아무도 끼어들지 않았다.
I can chair a meeting of eight people and close it on time.|나는 여덟 명의 회의를 진행해 제시간에 끝낼 수 있다.
I can write five thousand words that a stranger finished reading, although she told me the middle dragged.|낯선 사람이 끝까지 읽은 5천 단어를 쓸 수 있다. 다만 중간이 늘어졌다는 말을 들었다.
There are also things I cannot do.|못하는 것도 있다.
When four friends tease one another at speed, I am still a beat behind.|친구 넷이 빠르게 서로 놀릴 때 나는 아직 한 박자 늦다.
My articles go wrong when I am tired.|피곤하면 관사가 틀린다.
I used to read such a list as the distance left to travel.|예전에는 이런 목록을 남은 거리로 읽었다.
I now read it as a description of where I will be spending next year, and I find that I am looking forward to it.|이제는 내년을 보낼 곳의 설명으로 읽으며, 그것이 기다려진다.`, qs: `글쓴이가 감탄하는 사람들이 가진 것은?|곤란에서 빠져나오는 여러 방법|실수가 전혀 없는 말|가장 빠른 말 속도|어려운 낱말만 쓰는 습관 >> a large number of ways out of it.
4월과 10월의 비교가 보여 주는 것은?|말이 꼬여도 다시 시작할 수 있게 되었다|더 쉬운 토론 모임으로 옮기게 되었다|문장을 미리 외워 막히지 않게 되었다|남이 끼어들어 대신 끝내 주게 되었다 >> started again.
아직 어려운 것은?|친구들이 빠르게 주고받는 놀림|회의를 제시간에 끝내기|긴 글 끝까지 쓰기|다시 시작하기 >> still a beat behind.
마지막에 글쓴이의 태도는?|남은 과제를 기대하며 받아들인다|포기한다|완벽해졌다고 선언한다|평가를 원망한다 >> looking forward to it.` },
  gate: { qs: `"Which matters more, accuracy or fluency?"라는 둘 중 하나 질문에 가장 알맞은 답은?|I'd resist the either-or. In a contract, accuracy; at a party, keeping going.|Accuracy, definitely, in every situation and for every speaker.|Both are very important things, and each of them matters a lot.|That's an interesting question which people have long discussed. >> 틀을 다시 잡고 구체적인 예를 들어요.
앞 답이 오해를 산 것 같아요. 알맞은 말은?|Let me put it another way.|As I have already explained.|You seem to have missed my point.|Let me say exactly the same thing again. >> 같은 뜻을 다른 말로 바꿔요.
다른 이야기를 하다가 원래 질문으로 돌아올 때는?|To return to your question, I'd say the service matters most.|To return your question, I'd say the service matters most.|Returning you the question, what do you say matters most?|By the way of your question, the service is mattering most. >> return to를 써요.
즉석 과제를 받았을 때 첫 행동으로 알맞은 것은?|잠깐 시간을 청하고 결론·이유·반론을 낱말로 적는다|침묵을 피하려고 일반론부터 길게 말하기 시작한다|답을 완전한 문장으로 모두 써 놓고 그대로 읽는다|준비할 수 없는 주제라고 설명하고 사과부터 한다 >> 30초의 설계가 2분을 살려요.
총평 에세이에서 가장 설득력 있는 문장은?|In May I couldn't interrupt politely; in November I chaired a meeting.|Over the course of this year my English has improved enormously in every way.|I studied extremely hard, and I believe my efforts speak for themselves.|English is a global language, so improving it has been very meaningful to me. >> 비교할 수 있는 증거를 보여요.` },
});
