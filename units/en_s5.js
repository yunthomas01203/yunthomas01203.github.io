// en S5 — 새로 쓴 부분 (need + gate)
U.fill('en', 'S5-01', {
  vocab: `panelist|패널, 토론자|Each panelist had two minutes to respond.|토론자마다 2분씩 답할 시간이 있었어요.
moderator|사회자|The moderator cut in to keep things on track.|사회자가 흐름을 잡으려고 끼어들었어요.
stance|입장|What's your stance on the proposal?|그 안에 대한 입장이 어떠세요?
rebuttal|반박|Her rebuttal was short and sharp.|그녀의 반박은 짧고 날카로웠어요.
premise|전제|I don't accept the premise of the question.|저는 그 질문의 전제를 받아들이지 않아요.
nuanced|섬세하게 결을 가린|The issue calls for a more nuanced view.|이 문제는 더 섬세한 시각이 필요해요.
trade-off|맞바꿈, 상충 관계|Every policy involves a trade-off.|모든 정책에는 얻는 것과 잃는 것이 있어요.
loaded question|함정이 깔린 질문|With respect, that's a loaded question.|실례지만 그건 함정 질문이에요.
take someone's point|~의 말에 일리가 있음을 인정하다|I take your point, but the numbers say otherwise.|말씀은 알겠지만 수치는 다른 말을 해요.
miss the point|요점을 놓치다|That misses the point entirely.|그건 요점을 완전히 벗어나요.
beg the question|문제의 답을 전제해 버리다|That argument begs the question.|그 논증은 증명할 것을 이미 전제해요.
cut both ways|양날로 작용하다|The free speech argument cuts both ways.|표현의 자유 논리는 양쪽으로 작용해요.
draw the line|선을 긋다|Where do we draw the line?|어디에 선을 그을까요?
come down on the side of|~쪽에 서다|On balance, I come down on the side of regulation.|종합하면 저는 규제 쪽이에요.
for the sake of argument|논의를 위해 가정하면|Let's say, for the sake of argument, that you're right.|논의를 위해 당신 말이 맞다고 해 보죠.
that said|그렇긴 해도|That said, enforcement would be difficult.|그렇긴 해도 집행은 어려울 거예요.
hold water|(논리가) 성립하다|That claim doesn't hold water.|그 주장은 성립하지 않아요.`,
  gate: { qs: `방송 토론에서 예상 못 한 반론이 나왔어요. 일부 인정하고 되받는 말은?|While I take your point about cost, the long-term savings are much larger.|While I take your point about cost, but the savings are larger.|Despite I take your point about cost, the savings are larger.|I take your point about cost while nothing, savings. >> While + 절로 양보하고, 주절에 but을 겹치지 않아요.
"아무리 좋은 의도라 해도 그 법은 역효과를 낼 거예요."는?|However good the intentions, that law would backfire.|However the intentions good, that law would backfire.|How good ever intentions are of, that law would backfire.|No matter good the intentions, that law would backfire. >> however + 형용사 + 주어 (+ be) 어순이에요. no matter 뒤에는 how가 필요해요.
"저도 그 점엔 동의하지만 결론은 달라요."를 격식 있게 말하면?|Much as I agree with that, I reach a different conclusion.|Much I agree as that, I reach a different conclusion.|As much that I am agreeing, so conclusion differs.|Much as I am agree, but I reach other conclusion. >> Much as + 절은 '~이긴 하지만'이에요.
질문의 전제를 문제 삼는 말은?|I'm not sure I accept the premise of that question.|I'm not sure I accept the promise of that question.|Your question is not existing.|I don't take question of that premise for. >> premise(전제)를 먼저 따지면 틀에 끌려가지 않아요.
양보한 뒤 논점을 되찾는 말로 알맞은 것은?|Be that as it may, the question is who pays.|Be it as that may, so who pays is.|That may as it be, pays who the question.|As may be it that, question pays. >> Be that as it may는 '그렇다 하더라도'라는 굳은 표현이에요.` },
});

U.fill('en', 'S5-02', {
  meet: { scene: '점심 뒤 휴게실. 둘이 주거 문제를 다룬 논설을 읽고 필자의 주장을 따져 봐요.', lines: `A: Did you get through that housing op-ed?|그 주거 논설 다 읽었어요?
B: Twice. It's dense. Almost every sentence is built around a noun.|두 번요. 빽빽해요. 거의 모든 문장이 명사를 중심으로 짜여 있어요.
A: So what's the writer actually arguing?|그래서 필자가 실제로 주장하는 게 뭐죠?
B: Basically, that the shortage is the result of decades of underbuilding, not of greedy landlords.|요컨대 부족 현상은 탐욕스러운 집주인이 아니라 수십 년의 공급 부족 때문이라는 거예요.
A: And the solution?|해법은요?
B: A relaxation of zoning rules, plus protection for current tenants in the meantime.|용도지역 규제 완화, 그리고 그동안 현 세입자 보호요.
A: Do you buy it?|설득됐어요?
B: Partly. The assumption that new supply quickly lowers rents needs more evidence.|일부는요. 새 공급이 임대료를 빨리 낮춘다는 가정은 근거가 더 필요해요.
A: That's a fair criticism. Put it in your summary.|타당한 비판이네요. 요약문에 넣어요.` },
  gate: { qs: `"The city failed to build enough homes, and this caused rents to rise."를 논설체로 압축하면?|The city's failure to build enough homes caused a rise in rents.|The city's failing build enough homes caused rents' rising up.|The failure of the city building enough homes was caused rise.|The city failure to built enough homes caused a rising of rent. >> fail → failure to + 동사원형, rise → a rise in이에요.
"Prices increased rapidly."의 명사화는?|a rapid increase in prices|a rapidly increase of prices|an increasing rapid of prices|a rapidity increase for prices >> 부사는 형용사로, 동사는 명사로, 대상은 in으로 이어요.
"앞서 말한 감소"를 한 덩어리로 받는 말은?|This decline|This declining of it|That was declined|Such a decline it >> this + 명사로 앞 문장을 받아 다음 논의를 이어요.
처음 보는 논설의 필자 주장을 요약하는 첫 문장으로 알맞은 것은?|The author's main contention is that supply, not greed, lies at the heart of the problem.|I liked the article very much because it was long.|The author is a person who writes things about houses.|Contention of main author is problem has heart. >> 요약은 주장부터, 평가 없이 자기 말로 써요.
명사화를 지나치게 써서 고쳐야 할 문장은?|The implementation of the utilization of the facility is under consideration.|We are considering how to use the facility.|The decision to close the school angered parents.|A sharp fall in demand followed. >> 명사가 연달아 of로 묶이면 뜻이 흐려져요. 동사로 풀어 주세요.` },
});

U.fill('en', 'S5-03', {
  vocab: `address the audience|청중에게 말하다|She stood to address the audience.|그녀는 청중에게 말하려고 일어섰어요.
tribute|헌사, 경의의 말|I'd like to pay tribute to our volunteers.|자원봉사자들께 경의를 표하고 싶습니다.
farewell speech|송별 연설|His farewell speech lasted three minutes.|그의 송별 연설은 3분이었어요.
toast|건배, 건배사|Please join me in a toast.|저와 함께 건배해 주세요.
rallying cry|결집을 이끄는 구호|"No child goes hungry" became our rallying cry.|"어떤 아이도 굶지 않게"가 우리의 구호가 됐어요.
resonate|마음에 울리다, 공감을 얻다|That line really resonated with the crowd.|그 대목이 청중의 마음에 크게 와닿았어요.
rise to the occasion|중요한 순간에 제 몫을 해내다|Time and again, you have risen to the occasion.|여러분은 번번이 중요한 순간에 해내셨습니다.
against all odds|온갖 어려움을 딛고|Against all odds, the shelter stayed open.|온갖 어려움 속에서도 쉼터는 문을 열었어요.
stand by|곁에서 지지하다|Never once did they stop standing by us.|그들은 한 번도 우리 곁을 떠나지 않았어요.
chip in|조금씩 보태다|If everyone chips in, we can do this.|모두가 조금씩 보태면 해낼 수 있어요.
on behalf of|~을 대표해|On behalf of the team, thank you.|팀을 대표해 감사드립니다.
heartfelt|진심 어린|Please accept my heartfelt thanks.|진심 어린 감사를 받아 주세요.
legacy|유산, 남긴 것|What she leaves behind is a legacy of kindness.|그분이 남긴 것은 친절이라는 유산이에요.
urge|강력히 권하다|I urge you to give what you can.|할 수 있는 만큼 나눠 주시길 간곡히 부탁드립니다.
pledge|약속(하다), 서약|Will you pledge one hour a month?|한 달에 한 시간을 약속해 주시겠어요?
pause for effect|효과를 위해 잠시 멈추다|Pause for effect before the last line.|마지막 문장 앞에서 잠깐 멈추세요.`,
  gate: { qs: `자선 행사 연설. "저는 이렇게 따뜻한 지역 사회를 본 적이 없습니다."를 강조하면?|Never have I seen such a generous community.|Never I have seen such a generous community.|Never have I saw such a generous community.|I have never seen such generous a community never. >> 부정어가 앞에 오면 have + 주어 + p.p. 어순이에요.
"변화를 만드는 것은 바로 여러분의 작은 기부입니다."는?|It is your small gifts that make a difference.|It is your small gifts what make a difference.|That is your small gifts it makes a difference.|It are your small gifts that makes a difference. >> It is ~ that 분열문으로 초점을 앞에 둬요.
"우리에게 필요한 것은 동정이 아니라 참여입니다."는?|What we need is not pity but action.|That we need is not pity but action.|What we need it is not pity, but to action of.|What do we need is not pity but action. >> What + 주어 + 동사 + is ...로 말해요.
"이 건물은 식사만 주는 게 아니라 희망도 줍니다."는?|Not only does this house offer meals, but it also offers hope.|Not only this house offers meals, but it also offers hope.|Not only does this house offers meals, but also hope it.|This house not only does offer meals, also but hope. >> 문두의 Not only 뒤는 does + 주어 + 원형이에요.
대구를 살린 마무리는?|Give an hour, and you give someone a week of hope.|Please kindly give, if you like, maybe, some of time or so.|Hope is a thing and an hour is also another thing.|You give. Or not. Whatever. >> 같은 동사를 되풀이해 짧게 맞세우면 기억에 남아요.` },
});

U.fill('en', 'S5-04', {
  vocab: `lease|임대차 계약|The lease is up for renewal in June.|임대차 계약은 6월에 갱신해야 해요.
landlord|집주인, 임대인|The landlord proposed a ten percent increase.|집주인이 10퍼센트 인상을 제안했어요.
tenant|세입자, 임차인|A reliable tenant is worth a lot to a landlord.|믿을 만한 세입자는 집주인에게 큰 가치예요.
clause|(계약의) 조항|Could we add a clause about repairs?|수리에 관한 조항을 넣을 수 있을까요?
deposit|보증금|The deposit will be returned in full.|보증금은 전액 돌려받아요.
counteroffer|수정 제안|We'd like to make a counteroffer.|수정 제안을 드리고 싶습니다.
concession|양보(한 것)|That was a major concession on our part.|그건 저희 쪽에서 크게 양보한 거예요.
leverage|협상력, 지렛대|Another offer would give you some leverage.|다른 제안이 있으면 협상력이 생겨요.
deal-breaker|결렬 요인|A six-month notice period is a deal-breaker for us.|6개월 사전 통보 조건은 저희로선 받아들일 수 없어요.
bottom line|최저 한계선|What's your bottom line on price?|가격의 마지노선이 어디예요?
meet halfway|절충하다|Could we meet halfway at five percent?|5퍼센트에서 절충할 수 있을까요?
on condition that|~라는 조건으로|We'll sign on condition that the roof is fixed.|지붕을 고친다는 조건으로 서명하겠습니다.
commit to|~을 약정하다|We could commit to two years.|2년 약정은 가능합니다.
waive|(권리·요금을) 면제하다|Would you be willing to waive the fee?|수수료를 면제해 주실 수 있을까요?
in writing|서면으로|Could we have that in writing?|그 내용을 서면으로 받을 수 있을까요?
binding|구속력 있는|Nothing is binding until both sides sign.|양쪽이 서명하기 전에는 구속력이 없어요.
walk away|협상을 접고 물러나다|We're prepared to walk away.|저희는 협상을 접을 각오도 돼 있어요.`,
  read: { title: '메일: 갱신 조건에 대한 수정 제안', intro: '읽기 전에: 가상의 세입자가 집주인에게 보낸 메일이에요. 무엇을 내주고 무엇을 요구하는지, 조건이 어떻게 걸려 있는지 보세요.', lines: `Dear Mr. Hale, thank you for sending the renewal terms.|헤일 씨께, 갱신 조건을 보내 주셔서 감사합니다.
We have enjoyed living here for three years and would very much like to stay.|저희는 3년간 이곳에서 잘 지냈고 꼭 계속 살고 싶습니다.
However, a twelve percent increase would be difficult for us to manage.|다만 12퍼센트 인상은 감당하기 어려울 것 같습니다.
We would be prepared to accept five percent, provided that the kitchen window is replaced before winter.|겨울 전에 부엌 창문을 교체해 주신다면 5퍼센트는 받아들일 수 있습니다.
Should you prefer a longer commitment, we could sign for two years instead of one.|더 긴 약정을 원하신다면 1년 대신 2년 계약도 가능합니다.
In that case, we would ask that the rent remain fixed for the whole period.|그 경우에는 전 기간 임대료를 고정해 주시기를 요청드립니다.
As you know, we have never missed a payment.|아시다시피 저희는 한 번도 납부를 미룬 적이 없습니다.
I was wondering if we might talk this over by phone later this week.|이번 주 안에 전화로 상의할 수 있을지 여쭙니다.
I look forward to hearing your thoughts.|의견 기다리겠습니다.`, qs: `5퍼센트 인상을 받아들이는 조건은?|겨울 전 부엌 창문 교체|2년 계약|보증금 반환|수리비 면제 >> provided that the kitchen window is replaced.
2년 계약을 할 경우 요청하는 것은?|기간 내내 임대료 고정|12퍼센트 인상|창문 두 개 교체|첫 달 무료 >> the rent remain fixed for the whole period.
세입자가 자기 쪽 강점으로 내세운 것은?|납부를 거른 적이 없음|다른 집 제안이 있음|집주인과 친척임|수리를 직접 함 >> we have never missed a payment.` },
  gate: { qs: `"2년 계약을 한다면 인상 폭을 낮춰 주실 수 있을까요?"를 정중히 말하면?|Should we agree to two years, would you be willing to lower the increase?|Should we will agree to two years, would you lower the increase?|If should we agreeing two years, do lower the increase.|Should we agreed to two years, will you to lower the increase? >> Should + 주어 + 동사원형은 if ... should의 도치예요.
"수리를 해 주신다는 조건이면 동의하겠습니다."는?|We'd agree, provided that the repairs are made.|We'd agree, providing to make the repairs are.|We'd agree, unless the repairs are made.|We'd agree, in case that the repairs made. >> provided that은 '~라는 조건이면'이에요. unless는 반대 뜻이에요.
"그 조항만 아니면 오늘 서명할 텐데요."는?|Were it not for that clause, we would sign today.|Were not it for that clause, we will sign today.|Was it not that clause for, we would signed today.|If it were not that clause, we sign today. >> Were it not for + 명사, would + 원형이에요.
부담 없이 양보를 떠보는 말은?|I was wondering whether there might be any flexibility on the price.|Lower it or we go.|You must flex the price, I wonder you.|I wonder that price is flexible, do it. >> was wondering, might, any flexibility로 거리를 둬요.
합의를 마무리하며 확인하는 말은?|So, to confirm: five percent, on condition that the window is replaced.|So, to confirm: five percent is maybe something or other.|Confirming of five percent if window replacing.|To be confirm, window five percent condition of. >> 숫자와 조건을 함께 되짚어요.` },
});

U.fill('en', 'S5-05', {
  meet: { scene: '팀 점심 세미나 전. 동료가 발표할 심리 연구를 미리 소개해 달라고 해요. 연구는 가상이에요.', lines: `A: You mentioned an interesting study. What was it about?|흥미로운 연구가 있다면서요. 무슨 내용이었어요?
B: It set out to test whether having a phone on the desk affects concentration.|책상 위의 휴대전화가 집중력에 영향을 주는지 알아보려는 연구였어요.
A: How did they go about it?|어떻게 진행했대요?
B: Eighty participants were randomly assigned to two groups and given the same memory task.|참가자 80명을 두 집단에 무작위로 배정하고 같은 기억 과제를 줬어요.
A: And the difference was just the phone?|차이는 휴대전화뿐이고요?
B: Right. One group kept it face down on the desk; the other left it in another room.|맞아요. 한 집단은 책상에 엎어 두고, 다른 집단은 다른 방에 뒀어요.
A: So what did they find?|그래서 결과는요?
B: The second group scored slightly higher. The effect was modest, though.|두 번째 집단 점수가 약간 높았어요. 다만 효과는 크지 않았고요.
A: So phones don't ruin our brains?|그럼 휴대전화가 뇌를 망치진 않는 거예요?
B: The study can't tell us that. It only looked at one short task.|그 연구로는 알 수 없어요. 짧은 과제 하나만 봤거든요.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **The study set out to examine whether...** — 그 연구는 …인지 알아보고자 했어요.
- **Participants were randomly assigned to two groups.** — 참가자는 두 집단에 무작위 배정됐어요.
- **The findings suggest, but do not prove, that...** — 결과는 …을 시사하지만 증명하지는 않아요.

## 한국어와 비교
한국어 연구 소개는 '연구해 봤더니 ~였대'처럼 전해 듣는 어미(-대)로 거리를 둬요. 영어에는 그런 어미가 없어서 **동사 선택**(suggest, indicate)과 **주어**(this study, the researchers)로 누가 어디까지 말하는지 드러내요. 또 'study'를 '공부'로만 알면 헷갈려요. a study는 '연구 한 편'이고 셀 수 있지만, research는 셀 수 없어요.

## 규칙 1: 소개의 뼈대 — 질문, 방법, 결과, 한계
| 단계 | 틀 | 시제 |
| 질문 | The study **set out to** / **investigated whether** ... | 과거 |
| 방법 | Participants **were asked to** ... | 과거 수동 |
| 결과 | They **found that** ... | 과거 |
| 해석 | This **suggests that** ... | 현재 |
| 한계 | It **remains unclear** whether ... | 현재 |
그 실험에서 있었던 일은 과거, 지금 우리가 읽어 내는 뜻은 현재예요.

## 규칙 2: 학술 어휘와 쉬운 말 짝
| 글·발표 | 말로 풀기 |
| examine, investigate | look at |
| conduct an experiment | run an experiment |
| participants, subjects | the people who took part |
| be assigned to | be put into |
| yield results | give results |
| significant | (통계) 우연이라 보기 어려운 |
**significant**는 '중요한, 큰'이 아닐 수 있어요. 통계에서는 작은 차이도 significant할 수 있어요. 크기는 **effect size**, **a modest / substantial effect**로 따로 말해요.

청중이 전공자가 아니면 **The idea is simple:**, **In other words**, **What this means in practice is** 같은 말로 한 번 풀어 주세요.

## 규칙 3: 과장하지 않기
- prove → **suggest, point to, be consistent with**
- causes → **is linked to / is associated with** (무작위 실험이 아니면)
- people → **the participants in this study**
- always → **tended to**

상관은 원인이 아니에요. **Correlation does not imply causation.** 설문처럼 관찰만 했으면 linked to를, 조건을 무작위로 나눈 실험이면 affect, lead to를 조심스럽게 쓸 수 있어요.

## 자주 하는 실수
- X: a research → O: **a study** / **some research**
- X: The results were significantly. → O: The results were **significant**.
- X: They researched about memory. → O: They **researched** memory. / did research **on** memory
- X: The participants were divided into two group. → O: two **groups**
- X: According to the study said... → O: **According to** the study, ... / The study **found**...

?? 왜 결과는 과거인데 suggests는 현재예요? :: 실험은 끝난 일이고, 그 뜻은 지금도 유효한 해석이기 때문이에요.
?? significant를 '엄청난'으로 옮기면? :: 과장이 될 수 있어요. 통계적으로 유의하다는 뜻과 효과가 크다는 뜻은 달라요.

## 요약표
| 할 일 | 표현 |
| 목적 | set out to, aim to |
| 방법 | were asked to, were assigned to |
| 결과 | found that, scored higher |
| 해석 | suggests, points to |
| 한계 | only, remains unclear |`,
  gate: { qs: `청중에게 연구 목적을 처음 소개하는 문장은?|The study set out to find out whether sleep affects memory.|The study set out finding whether sleep affects to memory.|A research was set to out if sleep is affect memory.|The study set up to whether sleeping affects the memory or. >> set out to + 동사원형 + whether 절이에요.
"참가자들은 단어 40개를 외우도록 요청받았어요."는?|Participants were asked to memorize forty words.|Participants asked to memorize forty words to them.|Participants were asked memorizing forty words.|It was asked participants to memorizing forty words. >> be asked to + 동사원형이에요.
설문 결과를 과장 없이 전한 것은?|Poor sleep was associated with lower scores.|Poor sleep proved to cause low intelligence.|This proves that everyone who sleeps badly fails.|Science has shown once and for all that sleep is everything. >> 설문은 관련성까지만 말할 수 있어요.
비전공자에게 풀어 주는 말로 알맞은 것은?|In other words, a short nap seemed to help people remember more.|In other word, the nap yielded a mnemonic consolidation coefficient.|Another word, sleeping is memory.|Other wordly, nap makes remembering of. >> In other words 뒤에는 쉬운 말이 와야 해요.
"이 효과가 노년층에도 나타날지는 분명하지 않아요."는?|It remains unclear whether the effect holds for older people.|It remains unclearly that the effect holds older people.|It is remained unclear if the effect is holding to.|Whether remains it unclear for older effect. >> It remains unclear whether ~, hold for는 '~에게도 적용되다'예요.` },
});

U.fill('en', 'S5-06', {
  meet: { scene: '병원 윤리 소모임. 직원 유전자 검사 의무화 제안을 두고, 단정적인 동료와 신중한 동료가 이야기해요.', lines: `A: The science is clear. Test everyone and prevent disease. Simple.|과학은 분명해요. 다 검사해서 병을 예방하면 돼요. 간단하죠.
B: I wouldn't call it simple. A gene variant may raise your risk without settling your fate.|간단하다고는 못 하겠어요. 유전자 변이는 위험을 높일 수는 있어도 운명을 정하진 않아요.
A: But surely knowing is better than not knowing.|그래도 모르는 것보다는 아는 게 확실히 낫죠.
B: In many cases, perhaps. But some people would arguably rather not know.|많은 경우엔 그럴지도요. 하지만 차라리 모르고 싶은 사람도 있다고 볼 수 있어요.
A: You're not saying testing is useless?|검사가 쓸모없다는 건 아니죠?
B: Not at all. The evidence suggests it can be very helpful for certain high-risk families.|전혀요. 근거를 보면 특정 고위험 가족에게는 큰 도움이 될 수 있어요.
A: So it's the "mandatory" part you object to.|그럼 반대하는 건 '의무화' 부분이군요.
B: Largely, yes. There's also the question of who gets to see the results.|대체로 그래요. 결과를 누가 볼 수 있느냐는 문제도 있고요.` },
  vocab: `genetic testing|유전자 검사|Genetic testing raises difficult questions.|유전자 검사는 어려운 질문을 낳아요.
screening|선별 검사|Screening can catch some cancers early.|선별 검사로 일부 암을 일찍 찾을 수 있어요.
mandatory|의무의|Should screening be mandatory?|선별 검사를 의무화해야 할까요?
informed consent|충분한 설명에 근거한 동의|No test should be run without informed consent.|충분한 설명과 동의 없이 검사해서는 안 돼요.
confidentiality|비밀 유지|Patient confidentiality must be protected.|환자의 비밀은 보호돼야 해요.
predisposition|(병에) 걸리기 쉬운 소인|A predisposition is not a diagnosis.|소인은 진단이 아니에요.
false positive|위양성(가짜 양성)|A false positive can cause months of anxiety.|위양성은 몇 달의 불안을 낳을 수 있어요.
discrimination|차별|There is a risk of discrimination by insurers.|보험사의 차별 위험이 있어요.
dilemma|딜레마|Doctors may face a real dilemma here.|의사는 여기서 진짜 딜레마에 놓일 수 있어요.
outweigh|~보다 더 크다|The benefits may not outweigh the harms.|이득이 해악보다 크지 않을 수 있어요.
opt out|빠지기를 선택하다|Employees should be free to opt out.|직원은 자유롭게 빠질 수 있어야 해요.
err on the side of caution|신중한 쪽을 택하다|I'd err on the side of caution.|저는 신중한 쪽을 택하겠어요.
as far as we know|우리가 아는 한|As far as we know, the risk is small.|아는 한 위험은 작아요.
by no means|결코 ~ 아닌|The data are by no means conclusive.|그 자료는 결코 결정적이지 않아요.
arguably|~라고 볼 수도 있는|This is arguably a matter of personal choice.|이건 개인의 선택 문제라고 볼 수도 있어요.
a case can be made|~라고 주장할 여지가 있다|A case can be made for voluntary testing.|자발적 검사를 옹호할 여지는 있어요.
jump to conclusions|성급히 결론 내리다|We shouldn't jump to conclusions.|성급하게 결론 내려선 안 돼요.`,
  gate: { qs: `유전자 검사 의무화 의견서. 가장 신중하게 쓴 문장은?|The evidence suggests that mandatory testing may do more harm than good in some settings.|Mandatory testing definitely destroys everyone's life.|It is absolutely certain that testing is always good.|Nobody with a brain could support this policy. >> suggests, may, in some settings로 범위와 확신을 조절해요.
"이 결과는 모든 인구 집단에 적용되지는 않을 수 있습니다."는?|These findings may not apply to all populations.|These findings may not be apply to all populations.|These findings not may applying to all populations.|These findings might not to apply all populations. >> may not + 동사원형 + to예요.
"흡연자일수록 검사를 덜 받는 경향이 있었어요."는?|Smokers tended to be less likely to get tested.|Smokers tended being less likely get tested.|Smokers were tend to less likely testing.|Smokers have a tend to not likely test. >> tend to + 원형, be likely to + 원형이에요.
상관을 인과로 말하지 않은 문장은?|Stress appears to be linked to the condition, though the cause is unknown.|Stress is the cause, because they appear together.|Since the two numbers rise together, one produces the other.|The link proves that stress creates the gene. >> be linked to는 함께 나타난다는 것까지만 말해요.
"제 생각이 틀릴 수도 있지만, 선택권을 남겨야 한다고 봅니다."는?|I may be wrong, but it seems to me that people should have a choice.|I may wrong, but to me it seems people should having a choice.|I am maybe wrong, however but choice should.|It seems me that I can be wrong of choice. >> I may be wrong, but it seems to me that ~으로 낮춰 말해요.` },
});

U.fill('en', 'S5-07', {
  meet: { scene: '아파트 분쟁조정위원회. 두 위원이 층간 소음 민원을 검토해요. 사례는 가상이에요.', lines: `A: So the downstairs neighbor requests that the Parks be fined.|그러니까 아래층 주민은 박 씨 가족에게 벌금을 부과해 달라고 요청하는 거죠.
B: And the Parks insist it's just normal family life.|박 씨 가족은 그저 평범한 가족 생활이라고 주장하고요.
A: What do the building rules say?|건물 규약에는 뭐라고 돼 있어요?
B: Residents must avoid "unreasonable noise" between 10 p.m. and 7 a.m.|주민은 밤 10시부터 아침 7시 사이에 "과도한 소음"을 피해야 한다고요.
A: The logs show running and jumping well after eleven, on twelve nights.|기록을 보면 11시가 한참 넘어 뛰고 구르는 소리가 열이틀 밤 있었어요.
B: That would seem to fall under the rule. But a fine right away strikes me as harsh.|규약 위반에 해당하는 것 같긴 해요. 그래도 바로 벌금은 가혹해 보여요.
A: Then I propose that they be given a written warning first.|그럼 먼저 서면 경고를 주자고 제안할게요.
B: And it's essential that the neighbor keep a record if it continues.|그리고 계속되면 이웃이 반드시 기록을 남겨야 해요.` },
  vocab: `dispute|분쟁|The committee hears disputes between residents.|위원회는 주민 간 분쟁을 심리해요.
complaint|민원, 불만 제기|A formal complaint was filed last week.|지난주에 정식 민원이 접수됐어요.
regulation|규정|The regulation applies to all residents.|그 규정은 모든 주민에게 적용돼요.
breach|위반|This is a clear breach of the lease.|이건 명백한 계약 위반이에요.
penalty|벌칙, 위약금|What's the penalty for a first offense?|첫 위반의 벌칙은 뭐예요?
mediation|조정, 중재|Both sides agreed to try mediation.|양측은 조정을 해 보기로 했어요.
liable|법적 책임이 있는|The owner may be liable for the damage.|소유자가 손해에 책임을 질 수도 있어요.
proportionate|(잘못에) 비례하는, 적정한|The response should be proportionate.|대응은 잘못에 걸맞아야 해요.
nuisance|(법) 생활 방해, 골칫거리|Constant barking can amount to a nuisance.|계속 짖는 소리는 생활 방해가 될 수 있어요.
burden of proof|입증 책임|The burden of proof lies with the person complaining.|입증 책임은 민원인에게 있어요.
fall under|~에 해당하다|Does this fall under the noise rule?|이게 소음 규정에 해당하나요?
comply with|~을 준수하다|It is vital that tenants comply with the rules.|세입자가 규칙을 지키는 것이 중요해요.
rule in favor of|~의 손을 들어 주다|The panel ruled in favor of the tenant.|위원회는 세입자의 손을 들어 줬어요.
be entitled to|~할 권리가 있다|Every resident is entitled to a quiet night.|모든 주민은 조용한 밤을 누릴 권리가 있어요.
take legal action|법적 조치를 취하다|He threatened to take legal action.|그는 법적 조치를 하겠다고 으름장을 놨어요.
give someone the benefit of the doubt|의심스러우면 좋게 봐 주다|Let's give them the benefit of the doubt this once.|이번 한 번은 선의로 봐 줍시다.
set a precedent|선례를 남기다|A fine now would set a precedent.|지금 벌금을 매기면 선례가 돼요.`,
  read: { title: '결정문: 발코니의 흡연', intro: '읽기 전에: 가상의 조정 결정 요지예요. 사실, 규정, 판단, 권고의 순서와 that + 동사원형을 살펴보세요.', lines: `Ms. Ortiz complained that smoke from the flat below regularly entered her child's bedroom.|오티스 씨는 아랫집의 담배 연기가 아이 방에 자주 들어온다고 민원을 제기했습니다.
Mr. Dunn replied that the balcony was part of his home and that no rule prohibited smoking there.|던 씨는 발코니는 자기 집의 일부이며 그곳에서의 흡연을 금지하는 규정은 없다고 답했습니다.
It is true that the building rules do not mention balconies.|건물 규약에 발코니 언급이 없는 것은 사실입니다.
They do, however, require that no resident cause a continuing nuisance to others.|다만 규약은 어떤 주민도 타인에게 지속적인 생활 방해를 끼치지 말 것을 요구합니다.
The committee finds that smoke entering a bedroom most evenings falls under this rule.|위원회는 거의 매일 저녁 침실에 들어오는 연기가 이 규정에 해당한다고 판단합니다.
It does not follow that Mr. Dunn may never smoke at home.|그렇다고 던 씨가 집에서 절대 흡연할 수 없다는 뜻은 아닙니다.
We recommend that he refrain from smoking on the balcony between 7 p.m. and 7 a.m.|저녁 7시부터 아침 7시까지 발코니 흡연을 삼갈 것을 권고합니다.
We further recommend that both parties meet again in one month.|아울러 양측이 한 달 뒤 다시 만날 것을 권고합니다.
Should the problem persist, the matter will be referred to the owners' association.|문제가 계속되면 이 사안은 소유주 협회에 넘겨집니다.`, qs: `던 씨의 주장은?|발코니 흡연을 금지하는 규정이 없다|연기가 나는 것은 다른 집이다|담배를 피운 적이 없다|민원인이 먼저 소음을 냈다 >> no rule prohibited smoking there.
위원회가 적용한 규정은?|지속적인 생활 방해 금지|발코니 사용 금지|실내 흡연 전면 금지|야간 소음 금지 >> require that no resident cause a continuing nuisance.
권고 내용에 맞는 것은?|저녁 7시~아침 7시에 발코니 흡연 삼가기|집 안에서도 금연하기|즉시 벌금 내기|바로 이사하기 >> refrain from smoking on the balcony between 7 p.m. and 7 a.m.` },
  gate: { qs: `소음 사례 발표. "위원회는 그 가족이 밤에 매트를 깔 것을 권고합니다."는?|The committee recommends that the family put down mats at night.|The committee recommends that the family puts to down mats at night.|The committee recommends the family to putting down mats at night.|The committee recommends that the family would be putting down mats. >> recommend that + 주어 + 동사원형이에요.
"기록이 제출되는 것이 필수적입니다."는?|It is essential that a record be submitted.|It is essential that a record is submit.|It is essential that a record to be submitted.|It is essentially that a record been submitted. >> that절의 수동은 be + p.p.예요.
"판단의 근거가 되는 규칙"은?|the rule under which the case was decided|the rule under that the case was decided|the rule which the case was decided under of|the rule under what the case was decided >> 전치사 바로 뒤에는 which만 와요.
사실과 판단을 구별한 문장은?|The log shows noise on twelve nights; in our view, this is excessive.|In our view, the log was written; it is a fact that they are bad people.|Everyone knows they are noisy, so no evidence is needed.|The fact is that I feel they are probably guilty. >> 기록(사실)과 in our view(판단)를 나눠요.
"그가 벌금을 물지 않아야 한다고 주장합니다."는?|I propose that he not be fined.|I propose that he doesn't be fined.|I propose that he be not fine.|I propose him not being fine. >> 부정은 that + 주어 + not + 동사원형이에요.` },
});

U.fill('en', 'S5-08', {
  meet: { scene: '아침 임원 브리핑. 환율이 급등한 날, 임원이 짧게 상황을 물어요.', lines: `A: Give me the short version. Where do we stand?|짧게 말해 줘요. 상황이 어때요?
B: The currency took a hit overnight. It's down nearly four percent against the dollar.|밤사이 원화 가치가 타격을 받았습니다. 달러 대비 4퍼센트 가까이 떨어졌습니다.
A: What's driving it?|원인이 뭐죠?
B: Mainly expectations that US rates will stay higher for longer.|주로 미국 금리가 더 오래 높게 유지될 거라는 예상입니다.
A: And our exposure?|우리 노출은요?
B: Imported parts will cost us more, which will squeeze margins next quarter.|수입 부품 비용이 늘어 다음 분기 마진이 압박받을 겁니다.
A: Any upside?|좋은 점은 없어요?
B: Our overseas sales are worth more in won, so that offsets part of the damage.|해외 매출은 원화로 환산하면 늘어나서 피해를 일부 상쇄합니다.
A: And the outlook?|전망은?
B: It remains uncertain. I'd hedge part of our orders rather than bet on a rebound.|여전히 불확실합니다. 반등에 걸기보다 주문의 일부를 환헤지하겠습니다.` },
  read: { title: '1쪽 브리핑: 커피 원두 가격 급등', intro: '읽기 전에: 가상의 카페 체인 내부 브리핑이에요. 결론, 원인, 영향, 전망, 권고의 순서를 따라가 보세요.', lines: `Bottom line: higher bean prices will squeeze our margins unless we act this quarter.|결론: 이번 분기에 대응하지 않으면 원두 가격 상승이 마진을 압박합니다.
Our average purchase price has climbed by 18 percent since January.|평균 매입가는 1월 이후 18퍼센트 올랐습니다.
The main driver is a poor harvest in a key growing region, which has tightened supply.|주원인은 핵심 산지의 작황 부진으로, 공급이 빠듯해졌습니다.
Demand, meanwhile, shows no sign of cooling.|한편 수요는 식을 기미가 없습니다.
A weaker currency has added to the pressure.|환율 약세도 부담을 키웠습니다.
We have so far absorbed the increase rather than passing it on to customers.|지금까지는 인상분을 고객에게 넘기지 않고 흡수해 왔습니다.
That position is not sustainable beyond the summer.|이 방식은 여름을 넘겨 지속하기 어렵습니다.
The outlook remains uncertain, although prices may ease if the next harvest recovers.|전망은 여전히 불확실하지만 다음 작황이 회복되면 가격이 누그러질 수 있습니다.
We recommend a modest price rise on large drinks and a six-month supply contract.|큰 사이즈 음료의 소폭 인상과 6개월 공급 계약을 권고합니다.
The main risk is that customers cut back if rivals hold their prices.|가장 큰 위험은 경쟁사가 가격을 유지할 경우 고객이 소비를 줄이는 것입니다.`, qs: `가격 급등의 주원인은?|핵심 산지의 작황 부진|수요 감소|인건비 상승|새 관세 >> The main driver is a poor harvest.
회사가 지금까지 해 온 일은?|인상분을 스스로 부담함|고객 가격을 올림|원두 구매를 중단함|6개월 계약을 맺음 >> absorbed the increase rather than passing it on.
권고에 따른 위험은?|경쟁사가 가격을 유지하면 고객이 줄일 수 있음|원두가 남아돌 수 있음|환율이 강해질 수 있음|큰 컵이 부족할 수 있음 >> customers cut back if rivals hold their prices.` },
  gate: { qs: `환율 급등 뉴스를 듣고 팀에 브리핑해요. "수입업체가 큰 타격을 입었어요."는?|Importers have taken a heavy hit.|Importers have been taken a big hit to.|Importers have got a strong strike.|Importers have received a heavy beating of hit. >> take a hit이 '타격을 입다'라는 연어예요.
"유가 상승이 운송비를 끌어올리고 있어요."는?|Rising oil prices are driving up transport costs.|Rising oil prices are driving transport costs to up.|Raising oil prices are rising up transport costs.|Oil prices rise are driven up of transport costs. >> drive up + 명사, rise는 자동사·raise는 타동사예요.
"비용을 소비자에게 전가하다"는?|pass the cost on to consumers|hand the cost over the consumers out|move the fee at consumers|send the price into consumers >> pass A on to B예요.
"전망은 여전히 불투명합니다."는?|The outlook remains uncertain.|The outlook is remained uncertainly.|The lookout stays unsure.|The overlook remains uncertain. >> outlook remains + 형용사예요. overlook은 '간과하다'예요.
"수요가 둔화될 조짐이 있어요."는?|There are signs that demand is cooling.|There are signals of demand is being cold.|It has signs that demand cools down of.|Demand is showing cold signs to slow. >> signs that + 절, cool은 '식다'예요.` },
});

U.fill('en', 'S5-09', {
  meet: { scene: '친구들 모임. 누군가 여행 가서 겪은 황당한 일을 현재형으로 생생하게 풀어놓아요.', lines: `A: Come on, tell them about the hotel!|자, 그 호텔 얘기 해 줘!
B: Okay. So it's two in the morning, and I wake up because someone's knocking.|알았어. 새벽 두 시인데 누가 문을 두드려서 깨.
C: Oh no.|어머.
B: I'm half asleep, I'm wearing one sock, and I step out into the hallway to look.|비몽사몽에 양말은 한 짝만 신고 내다보려고 복도로 나가.
C: And?|그런데?
B: And I hear this little click behind me.|뒤에서 딸깍하는 소리가 작게 들려.
C: No. You didn't.|설마. 아니지.
B: Oh, I did. No key, no phone. So I walk down to the front desk like it's perfectly normal.|맞아. 열쇠도 전화도 없어. 그래서 아무렇지 않은 척 프런트로 내려가.
A: Tell them who's there.|거기 누가 있었는지 말해.
B: My new boss. Checking in.|새로 오신 상사. 체크인 중이었어.` },
  vocab: `anecdote|일화|She opened with a funny anecdote.|그녀는 재미있는 일화로 말을 열었어요.
build-up|(절정까지의) 고조|The build-up is better than the ending.|결말보다 고조 과정이 더 좋아요.
twist|반전|I didn't see that twist coming.|그 반전은 예상 못 했어요.
suspense|긴장감, 궁금증|A short pause creates suspense.|짧은 멈춤이 긴장감을 만들어요.
timing|타이밍|Good jokes are all about timing.|좋은 농담은 타이밍이 전부예요.
deliver|(대사·농담을) 전달하다|He delivered the last line perfectly.|그는 마지막 대사를 완벽하게 살렸어요.
cut a long story short|간단히 말하면|To cut a long story short, we missed the ferry.|간단히 말해 배를 놓쳤어.
out of nowhere|난데없이|Out of nowhere, a goat walks in.|난데없이 염소가 걸어 들어와.
for some reason|무슨 까닭인지|For some reason, I'm still holding the spoon.|무슨 까닭인지 나는 아직 숟가락을 들고 있어.
freeze|(놀라) 얼어붙다|I just freeze.|나는 그대로 얼어붙어.
blurt out|불쑥 내뱉다|I blurt out, "I live here!"|"저 여기 살아요!"라고 불쑥 말해.
keep a straight face|웃음을 참고 태연한 얼굴을 하다|The clerk can barely keep a straight face.|직원은 웃음을 겨우 참아.
of all people|하필이면 그 많은 사람 중에|And there's my boss, of all people.|거기 있는 게 하필 우리 상사야.
it dawns on me|문득 깨닫다|Then it dawns on me: I'm locked out.|그때 문득 깨달아. 문이 잠겼다는 걸.
next thing I know|정신 차려 보니|Next thing I know, I'm on the floor.|정신 차려 보니 바닥에 있어.
you won't believe|믿기 힘들겠지만|You won't believe what happens next.|다음에 무슨 일이 생기는지 못 믿을걸.
mortified|창피해 죽을 것 같은|I was absolutely mortified.|정말 창피해 죽는 줄 알았어.`,
  gate: { qs: `처음 만난 사람들에게 일화를 생생하게 시작하는 말은?|So I'm standing at the station, and this woman hands me a baby.|So I am stand at the station, and this woman is hand me a baby.|So I have stood at the station tomorrow, and a woman hands.|The station is an place where standing was done by me. >> 배경은 I'm -ing, 사건은 단순 현재(hands)예요.
반전 직전에 청중을 붙잡는 말은?|And you'll never guess who opens the door.|The door opener was my uncle, which I now say first.|Anyway, that's not important, never mind.|In conclusion, a door was opened. >> 답을 미루는 말이 긴장을 만들어요.
반전이 가장 살아나는 마지막 문장 순서는?|I turn around, and standing right there is... my dentist.|My dentist was behind me, which is why I turned around.|The surprise, which is my dentist, happens when I turn.|Dentist. That was the person. Then I turned. >> 핵심 낱말을 맨 끝에 두고 그 앞에서 잠깐 멈춰요.
"긴 얘기를 줄이면"은?|To cut a long story short,|To make short the story long,|For a long story of shortness,|Cutting story, long is short, >> to cut a long story short가 굳은 꼴이에요.
"그 순간 문득 깨달아요. 여권이 없다는 걸."은?|And then it dawns on me: no passport.|And then it is dawned to me: no passport.|And then I dawn on it: no passport.|And then it mornings on me: no passport. >> it dawns on me는 '문득 깨닫다'예요.` },
});

U.fill('en', 'S5-10', {
  meet: { scene: '스탠드업 공연을 보고 나오는 길. 왜 다들 웃었는지 친구에게 물어요. 농담은 가상의 공연 속 것이에요.', lines: `A: Everyone lost it at the gym joke, but I didn't get it.|헬스장 농담에서 다들 뒤집어졌는데 난 이해를 못 했어.
B: "I've been going to the gym religiously: twice a year, at Christmas and Easter."|"난 헬스장에 '종교적으로' 다녀. 1년에 두 번, 성탄절과 부활절에."
A: Right. Isn't "religiously" a good thing?|응. religiously는 좋은 말 아니야?
B: It usually means "very regularly." Then he flips it to "like someone who only goes to church on holidays."|보통은 '아주 꼬박꼬박'이지. 그런데 '명절에만 교회 가는 사람처럼'으로 뒤집은 거야.
A: Oh! So it's a play on two meanings.|아! 두 뜻을 가지고 논 거구나.
B: Exactly. And the pause before "twice a year" does half the work.|바로 그거야. "1년에 두 번" 앞의 멈춤이 절반은 해.
A: What about when he called the delayed train "a real treat"?|연착한 기차를 "아주 큰 선물"이라고 한 건?
B: Pure sarcasm. He means the exact opposite.|완전한 비꼬기야. 정반대 뜻이지.` },
  vocab: `wordplay|말장난|The show is full of clever wordplay.|그 공연은 재치 있는 말장난으로 가득해요.
irony|반어, 아이러니|The irony was lost on him.|그는 그 아이러니를 못 알아챘어요.
sarcasm|비꼼|I detect a note of sarcasm.|비꼬는 기색이 느껴지네요.
satire|풍자|It's a satire of office culture.|직장 문화를 풍자한 거예요.
parody|패러디|The sketch is a parody of cooking shows.|그 촌극은 요리 방송 패러디예요.
self-deprecating|자기를 낮춰 웃기는|British humor is often said to be self-deprecating.|영국식 유머는 자기 비하형이라고들 해요.
double meaning|이중 의미|The word "bank" carries a double meaning here.|여기서 bank는 두 가지 뜻을 담아요.
setup|(농담의) 밑밥, 전제부|The setup leads you in one direction.|밑밥이 한쪽 방향으로 끌고 가요.
heckler|야유꾼|She handled the heckler brilliantly.|그녀는 야유꾼을 멋지게 받아쳤어요.
tongue-in-cheek|반 농담조의|It was a tongue-in-cheek remark.|그건 반 농담으로 한 말이었어요.
take ... literally|~을 곧이곧대로 받아들이다|Don't take him literally.|그의 말을 곧이곧대로 듣지 마요.
go over someone's head|이해를 못 하고 지나치다|The joke went right over my head.|그 농담은 전혀 못 알아들었어요.
fall flat|(농담이) 썰렁하다|His opening joke fell flat.|첫 농담이 썰렁했어요.
crack up|빵 터지다|The whole room cracked up.|방 전체가 빵 터졌어요.
poke fun at|~을 놀려 대다|He pokes fun at his own accent.|그는 자기 억양을 놀려요.
have someone in stitches|배꼽 잡게 하다|She had us in stitches.|그녀 때문에 배꼽 잡았어요.
in-joke|아는 사람만 아는 농담|It's an in-joke from the first season.|첫 시즌부터 아는 사람만 아는 농담이에요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **It's a play on "light."** — light의 두 뜻을 가지고 논 거예요.
- **He's being ironic. He means the opposite.** — 반어예요. 반대 뜻이에요.
- **The punchline works because you expect something else.** — 다른 걸 예상하게 해서 먹혀요.

## 한국어와 비교
한국어 농담도 '아재 개그'처럼 동음이의어를 써요. 영어는 **철자가 달라도 소리가 같은 말**(flour / flower)과 **한 낱말의 여러 뜻**이 많아 말장난이 흔해요. 반어는 한국어의 '참 잘한다'와 같지만, 영어는 표정 없이 태연하게(**deadpan**) 말하는 경우가 많아 신호가 더 약해요.

## 규칙 1: 말장난의 세 가지 재료
| 재료 | 예 | 두 뜻 |
| 동음이의 | A bicycle can't stand on its own because it's **two-tired**. | two tires / too tired |
| 다의어 | I used to be a banker, but I lost **interest**. | 이자 / 흥미 |
| 숙어를 글자대로 | I'm reading a book about anti-gravity. It's impossible to **put down**. | 손에서 놓다 / 내려놓다 |
풀이 순서는 **① 어느 말이 겹치는지 ② 보통 뜻 ③ 뒤집힌 뜻**이에요.

## 규칙 2: 반어, 비꼼, 절제
| 종류 | 말 | 속뜻 |
| 반어(irony) | Lovely weather. (폭우 속) | 날씨가 엉망 |
| 비꼼(sarcasm) | Oh, brilliant idea. | 사람을 겨냥한 반어 |
| 절제(understatement) | It's a bit chilly. (영하 20도) | 엄청 춥다 |
| 과장(hyperbole) | I've told you a million times. | 여러 번 말했다 |
반어를 알아채는 단서는 **상황과 말의 어긋남**, 과한 칭찬말(just great, exactly what I needed), 길게 늘이거나 밋밋한 억양이에요.

## 규칙 3: 타이밍의 구조
영어 농담은 흔히 **setup(기대 만들기) → 멈춤 → punchline(기대 깨기)** 이에요. 셋을 나열할 때 마지막만 엉뚱한 **rule of three**도 자주 써요.
"I need three things to work: coffee, silence, and a different job."

## 반응하는 법
| 상황 | 말 |
| 재미있을 때 | That's a good one. |
| 썰렁한 말장난 | (groan) Oh, that's terrible! — 칭찬에 가까워요 |
| 못 알아들었을 때 | Sorry, that went over my head. |
| 진담인지 모를 때 | Are you serious, or are you pulling my leg? |

## 자주 하는 실수
- X: It's so humor. → O: It's so **funny** / **humorous**. (humor는 명사)
- X: funny experience (즐거웠다는 뜻으로) → O: a **fun** experience. funny는 '웃긴, 이상한'
- 반어는 친하지 않은 사이, 문자, 다국적 회의에서는 오해를 사기 쉬워요. 비꼼은 상대를 다치게 할 수 있으니 알아듣기 위주로 익히세요.

?? irony와 sarcasm의 차이는? :: irony는 말이나 상황이 기대와 어긋나는 것이고, sarcasm은 그걸 써서 누군가를 콕 집어 비꼬는 거예요.
?? 말장난에 앓는 소리를 내면 실례인가요? :: 아니에요. 말장난에는 흔한 호응이에요.

## 요약표
| 알아챌 것 | 열쇠 |
| pun | 겹치는 소리·뜻 |
| irony | 상황과 반대 |
| deadpan | 무표정한 진지함 |
| punchline | 기대를 깨는 끝 |`,
  listen: { scene: '라디오 풍자 코너. 진행자가 진지한 뉴스 말투로 말해요(가상).', lines: `Good evening, and welcome to the only news show that reads the small print.|안녕하십니까, 작은 글씨까지 읽는 유일한 뉴스입니다.
Great news for commuters today: your train has been improved.|오늘 통근객 여러분께 희소식입니다. 기차가 개선됐습니다.
It now arrives twenty minutes later, giving you more quality time on the platform.|이제 20분 늦게 도착하므로 승강장에서 보내는 알찬 시간이 늘었습니다.
A company spokesman said passengers had "asked for a more relaxing schedule."|회사 대변인은 승객들이 "더 여유로운 시간표를 요청했다"고 말했습니다.
We checked. One passenger did say "relax," but he was shouting it at the ticket machine.|확인해 봤습니다. 승객 한 명이 "진정해"라고 하긴 했는데, 발매기에 대고 소리친 것이었습니다.
To celebrate, ticket prices will rise by a modest thirty percent.|이를 기념해 요금은 '소박하게' 30퍼센트 오릅니다.
Customers who are unhappy are invited to write in.|불만 있는 고객은 의견을 보내 주시기 바랍니다.
Their letters will be answered promptly, sometime next decade.|편지에는 '신속히', 다음 10년 안 어느 때쯤 답해 드립니다.
In fairness, the new seats are very comfortable.|공정하게 말하면 새 좌석은 아주 편안합니다.
Both of them.|두 개 다요.`, qs: `"Great news ... your train has been improved."의 속뜻은?|오히려 나빠졌다는 반어|정말 좋아졌다는 소식|새 노선이 생겼다|기차가 빨라졌다 >> 뒤에 20분 늦게 온다고 해요.
"a modest thirty percent"가 웃긴 이유는?|큰 인상을 소박하다고 해서|30퍼센트가 아주 작아서|요금이 실제로 내려서|modest가 비싸다는 뜻이라서 >> 말과 크기가 어긋나요.
마지막 "Both of them."의 뜻은?|편한 새 좌석이 두 개뿐이다|두 사람이 편지를 썼다|기차가 두 대다|두 번 방송한다 >> 칭찬하는 척하다가 마지막에 뒤집는 punchline이에요.` },
  gate: { qs: `처음 듣는 풍자 코너. "The mayor, a man famous for his punctuality, arrived only two hours late." 알맞은 해석은?|시장이 늘 늦는 것을 비꼬고 있다|시장이 시간을 잘 지킨다고 칭찬한다|시장이 두 시간 일찍 왔다|시장이 오지 않았다 >> famous for punctuality와 two hours late가 어긋나요.
"Parallel lines have so much in common. It's a shame they'll never meet."의 웃음은?|평행선을 사람처럼 다루며 meet를 두 뜻으로 씀|수학 공식이 틀려서|common이 사람 이름이라서|shame이 그림자라는 뜻이라서 >> in common(공통점)과 meet(만나다)를 사람 이야기처럼 겹쳐요.
진담일 가능성이 가장 높은 말은?|Thanks for staying late. I really appreciate it.|Oh, wonderful, the printer's on fire. My favorite.|Sure, take all the time you need. It's only the third week.|Yes, because what I need is another meeting. >> 상황과 어긋나는 과한 표현이 없어요.
"그 말은 반 농담이었어요."는?|It was a tongue-in-cheek comment.|It was a tongue-in-mouth comment.|It was a cheeky tongue of comment.|It was comment by tongue and cheeks. >> tongue-in-cheek이에요.
농담을 못 알아들었을 때 알맞은 말은?|Sorry, that one went over my head.|Sorry, that one went under my foot.|Your joke is wrong.|I refuse your punchline. >> go over one's head는 '이해 못 하고 지나치다'예요.` },
});

U.fill('en', 'S5-11', {
  meet: { scene: '다국적 팀의 화상회의. 싱가포르, 인도, 호주 동료가 일정을 맞춰요.', lines: `Priya: Can we prepone the review to Thursday?|검토를 목요일로 당길 수 있을까요?
Alex: Sorry, "prepone"? Do you mean move it earlier?|죄송한데 prepone이요? 앞당기자는 뜻인가요?
Priya: Yes, exactly. Friday is a holiday here.|네, 맞아요. 여기는 금요일이 휴일이에요.
Wei: Thursday morning can, afternoon cannot.|목요일 오전은 되고 오후는 안 돼요.
Alex: So the morning works for you, but not the afternoon?|그러니까 오전은 괜찮고 오후는 안 된다는 거죠?
Wei: Correct.|맞아요.
Jack: No worries. I reckon I can send the draft Wednesday arvo.|문제없어요. 수요일 오후에 초안을 보낼 수 있을 것 같아요.
Alex: "Arvo" is afternoon, right? And whose Wednesday, yours or ours?|arvo가 오후죠? 그리고 어느 쪽 수요일이에요, 거기 기준이에요, 우리 기준이에요?
Jack: Fair call. Mine. Call it 3 p.m. Sydney time.|좋은 지적이에요. 제 쪽이요. 시드니 시간 오후 3시로 하죠.` },
  vocab: `accent|억양, 말씨|I'm still getting used to her accent.|그녀의 억양에 아직 적응 중이에요.
variety|(언어의) 변종|Indian English is a variety with millions of speakers.|인도 영어는 화자가 아주 많은 영어의 한 갈래예요.
prepone|(인도) 앞당기다|They preponed the meeting by a day.|회의를 하루 앞당겼어요.
out of station|(인도) 출장 중, 자리를 비운|My manager is out of station this week.|제 상사는 이번 주에 다른 지역에 가 있어요.
arvo|(호주) 오후|See you this arvo.|오늘 오후에 봐요.
reckon|(호주·영국) ~라고 생각하다|I reckon it'll take a week.|일주일 걸릴 것 같아요.
grand|(아일랜드) 괜찮은|Don't worry, you're grand.|걱정 마요, 괜찮아요.
can or not|(싱가포르 구어) 돼요, 안 돼요?|I send tomorrow, can or not?|내일 보내도 돼요?
time difference|시차|There's a three-hour time difference.|시차가 세 시간 있어요.
time zone|시간대|Please state the time zone.|시간대를 밝혀 주세요.
rephrase|바꿔 말하다|Could you rephrase that?|바꿔서 말씀해 주시겠어요?
clarify|분명히 하다|Just to clarify, you mean next week?|확인하자면, 다음 주 말씀이시죠?
get something right|제대로 이해하다|Have I got that right?|제가 제대로 이해한 거예요?
lose someone|~이 따라가지 못하게 하다|Sorry, you lost me at "the second phase."|죄송해요, "2단계"부터 못 따라갔어요.
breaking up|(통화가) 끊겨 들리는|You're breaking up a bit.|소리가 조금 끊겨요.
on the same page|이해가 일치하는|Let's make sure we're on the same page.|서로 같게 이해했는지 확인해요.
spell out|풀어서 분명히 말하다|Could you spell out the date?|날짜를 풀어서 말해 주시겠어요?`,
  sound: { note: `## 여러 억양을 듣는 귀
영어에는 '표준 하나'가 없어요. 억양은 틀림이 아니라 그 사람이 속한 곳의 소리예요. 흉내 내기보다 **알아듣기**를 목표로 하세요.

| 갈래 | 귀에 띄는 특징 |
| 미국 | 모음 뒤 r을 발음해요. water의 t가 [r]처럼 들려요 |
| 영국(남부 표준) | car의 r이 거의 안 들려요. bath의 a가 길어요 |
| 호주 | r이 약하고, day의 모음이 [다이] 쪽으로, 문장 끝이 올라가기도 해요 |
| 인도 | t, d를 혀끝을 말아 내요. 음절 길이가 비교적 고르게 들려요 |
| 싱가포르 | 음절 박자가 고르고 어말 자음이 약해요. lah 같은 끝말이 붙어요 |
| 아일랜드 | r을 발음하고, think의 th가 t에 가까워요 |

같은 나라 안에서도 지역과 사람에 따라 크게 달라요. 표의 특징은 처음 들을 때 짚어 볼 실마리일 뿐, 모든 화자에게 맞는 규칙은 아니에요.

## 한국어 화자를 위한 요령
- 모음이 낯설면 **자음 뼈대와 문맥**으로 복원하세요.
- 숫자, 날짜, 이름은 꼭 되말해 확인하세요. fifteen/fifty는 어느 억양에서든 위험해요.
- 내 발음은 흉내보다 **또렷함**이 먼저예요. 어말 자음을 살리고, 핵심어에 강세를 두고, 조금 천천히 말해요.`, lines: `Sorry, I didn't quite catch that.|죄송해요, 잘 못 들었어요.
Was that fifteen, one-five, or fifty, five-zero?|15예요, 1과 5? 아니면 50, 5와 0?
Could you say the last part again?|마지막 부분을 다시 말해 주시겠어요?
Just to make sure I've got this right.|제대로 이해했는지 확인할게요.
Do you mean earlier or later?|앞당긴다는 뜻이에요, 미룬다는 뜻이에요?
Could you type that in the chat?|채팅창에 적어 주시겠어요?
That's Thursday the third, your time.|그쪽 시간으로 3일 목요일이에요.
Let me say that another way.|다르게 말해 볼게요.` },
  listen: { scene: '전화 회의의 마무리. 진행자가 결정 사항을 정리하고 참석자들이 확인해요(글로 옮긴 연습용 대화).', lines: `Alex: Right, let me run through what we've agreed.|자, 합의한 내용을 훑어볼게요.
Alex: The review moves to Thursday the eighth, ten a.m. Singapore time.|검토는 8일 목요일 싱가포르 시간 오전 10시로 옮깁니다.
Priya: That's seven thirty for us in India. It's a bit early, but I'll manage.|인도는 7시 30분이네요. 좀 이르지만 맞출게요.
Alex: And Jack sends the draft the day before.|그리고 잭은 그 전날 초안을 보내요.
Jack: By three, Sydney time. I might need till five, to be honest.|시드니 시간 3시까지요. 솔직히 5시까지 걸릴지도 몰라요.
Alex: Five is fine. So the draft by five on Wednesday.|5시 괜찮아요. 그럼 초안은 수요일 5시까지.
Wei: Who sends the slides? Me or Priya?|슬라이드는 누가 보내요? 저예요, 프리야예요?
Priya: I'll do the slides. You handle the budget sheet, can?|슬라이드는 제가 할게요. 예산표는 맡아 줄 수 있죠?
Wei: Can.|돼요.
Alex: Great. I'll email a summary today so we're all on the same page.|좋아요. 모두 같게 이해하도록 오늘 요약 메일을 보낼게요.`, qs: `검토 일정은?|8일 목요일 싱가포르 시간 오전 10시|8일 목요일 인도 시간 오전 10시|7일 수요일 시드니 시간 3시|9일 금요일 오전 10시 >> Thursday the eighth, ten a.m. Singapore time.
초안의 최종 마감은?|수요일 시드니 시간 5시|수요일 시드니 시간 3시|목요일 싱가포르 시간 10시|오늘 자정 >> Five is fine.
예산표를 맡은 사람은?|Wei|Priya|Jack|Alex >> You handle the budget sheet, can? Can.` },
  gate: { qs: `세 나라 회의에서 날짜를 가장 오해 없이 적은 것은?|Thursday, 13 May, 10:00 Singapore time (UTC+8)|8/5 at 10|05/08, morning|Next Thursday-ish >> 월 이름, 요일, 시간대를 함께 써요. 8/5는 나라마다 달리 읽혀요.
"I'm after sending the file."(아일랜드 영어)의 뜻에 가장 가까운 것은?|I've just sent the file.|I want to send the file.|I'm looking for the file.|I'll send the file later. >> be after -ing는 아일랜드에서 '막 ~했다'예요. 낯설면 되물어 확인하세요.
낯선 표현을 정중히 확인하는 말은?|Just to make sure I've got this right, do you mean earlier?|That's not a real word.|Speak normal English, please.|I will pretend I understood. >> 상대의 영어를 평가하지 않고 뜻을 확인해요.
다국적 팀 메일에 가장 알맞은 문장은?|Please send your comments by Friday, 14 May.|Let's touch base and knock it out of the park ASAP.|Give me a bell this arvo, yeah?|We'll play it by ear and circle back down the road. >> 지역 관용구를 빼고 날짜를 분명히 써요.
통화에서 "You're breaking up."이라고 하면?|소리가 끊겨 들린다는 말|헤어지자는 말|회의를 끝내자는 말|끼어들지 말라는 말 >> 연결 상태를 알리는 표현이에요.` },
});

U.fill('en', 'S5-12', {
  meet: { scene: '강의실 밖. 졸았던 학우가 필기를 빌리며 강의 내용을 물어요.', lines: `A: I completely zoned out. What was the lecture about?|나 완전히 멍해졌어. 강의 무슨 내용이었어?
B: Memory. She started by asking why we forget things so quickly.|기억. 우리가 왜 그렇게 빨리 잊는지 물으면서 시작하셨어.
A: And her main point?|핵심 주장은?
B: That spreading study over time beats cramming.|공부를 시간을 두고 나눠 하는 게 벼락치기보다 낫다는 거.
A: Did she give any evidence?|근거는 주셨어?
B: She began with Ebbinghaus and then moved on to classroom studies.|에빙하우스부터 시작해서 교실 연구로 넘어가셨어.
A: What's this arrow in your notes?|네 필기의 이 화살표는 뭐야?
B: That's where she went off on a tangent about her own student days.|교수님이 학생 시절 얘기로 잠깐 샌 부분이야.
A: And the takeaway?|그래서 결론은?
B: Test yourself instead of just rereading. She said it at least three times.|다시 읽기만 하지 말고 스스로 시험해 보라는 거. 적어도 세 번은 말씀하셨어.` },
  vocab: `lecture|강의|The lecture was divided into three parts.|강의는 세 부분으로 나뉘었어요.
note-taking|필기|Good note-taking means selecting, not copying.|좋은 필기는 베끼기가 아니라 골라내기예요.
outline|개요(를 말하다)|Let me begin by outlining the argument.|먼저 논지의 개요를 말할게요.
digression|곁길, 여담|After a brief digression, she returned to the data.|잠깐의 여담 뒤 그녀는 자료로 돌아왔어요.
retention|기억의 유지|Sleep seems to improve retention.|수면은 기억 유지를 돕는 것 같아요.
recall|떠올리기, 회상하다|Try to recall the points without looking.|보지 말고 요점을 떠올려 보세요.
cramming|벼락치기|Cramming works only in the short term.|벼락치기는 단기간에만 통해요.
spaced practice|간격을 둔 연습|Spaced practice leads to better long-term memory.|간격을 둔 연습은 장기 기억에 더 좋아요.
paraphrase|바꿔 말하다|Paraphrase the idea in your own words.|그 생각을 자기 말로 바꿔 보세요.
abbreviation|약어|Use abbreviations to keep up.|따라가려면 약어를 쓰세요.
jot down|급히 적다|I jotted down the key dates.|핵심 연도를 급히 적었어요.
zone out|멍해지다|I zoned out halfway through.|중간에 멍해졌어요.
go off on a tangent|옆길로 새다|He tends to go off on a tangent.|그분은 곧잘 옆길로 새요.
turn to|(다음 화제로) 넘어가다|Let's now turn to the second question.|이제 두 번째 질문으로 넘어가죠.
boil down to|요컨대 ~이다|It all boils down to practice.|결국 연습의 문제예요.
takeaway|핵심 교훈|The main takeaway is simple.|핵심 교훈은 간단해요.
in a nutshell|한마디로|In a nutshell, forgetting is normal.|한마디로 잊는 건 정상이에요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **The lecturer started by asking...** — 강연자는 …을 물으며 시작했어요.
- **She then moved on to...** — 그다음 …로 넘어갔어요.
- **Her key point was that...** — 핵심은 …이었어요.

## 한국어와 비교
한국어 강의는 '그래서요, 자, 이제'처럼 가벼운 말로 넘어가요. 영어 강의에는 **담화 표지**(signpost)가 비교적 분명해요. 모든 단어를 받아 적으려 하지 말고, 표지가 나오면 그 뒤가 무엇인지 미리 예상하세요.

## 규칙 1: 구조를 알리는 표지
| 기능 | 표지 | 필기 기호 |
| 예고 | I'd like to look at three things. | 1 2 3 |
| 순서 | To begin with / Secondly / Finally | 번호 |
| 전환 | Now, turning to... / Which brings me to... | 새 칸 |
| 예시 | Take ... for instance. / Say... | e.g. |
| 바꿔 말함 | In other words / Put simply | = |
| 대조 | By contrast / Having said that | vs |
| 원인·결과 | As a result / This is why | → |
| 강조 | The crucial point is / What I want you to remember | ★ |
| 여담 | By the way / As an aside | ( ) |
| 복귀 | Anyway / Getting back to... | 다시 본줄기 |
| 마무리 | To sum up / So, where does this leave us? | 결론 |

말하는 이가 속도를 늦추거나, 되풀이하거나, 수사 의문(So why does this matter?)을 던지면 중요하다는 신호예요.

## 규칙 2: 필기 요령
- 문장이 아니라 **핵심어와 관계**를 적어요. less sleep → worse recall
- 흔한 약어: **e.g.**(예), **i.e.**(즉), **cf.**(비교), **w/**(with), **b/c**(because), **∴**(그러므로)
- 주장, 근거, 예시를 들여쓰기로 층을 나눠요.

## 규칙 3: 요약해 전하기
1) 주제: The lecture was about...
2) 주장: Her main argument was that...
3) 흐름: She **started by** -ing, **then moved on to** -ing, and **ended by** -ing.
4) 질문: One thing I wasn't clear on is...
전하는 동사를 골라 써요: argued(주장), explained(설명), pointed out(지적), illustrated(예로 보임), warned(경고), concluded(결론). 시제는 강의에서 있었던 일이니 과거형이 기본이에요. 지금도 참인 사실은 현재형으로 둘 수 있어요.

## 자주 하는 실수
- X: She explained us the theory. → O: She explained the theory **to** us.
- X: She started to ask at first, then... → O: She **started by asking**...
- X: He mentioned about sleep. → O: He **mentioned** sleep.
- 원문 문장을 그대로 옮기지 말고 자기 말로 바꿔요. 그대로 쓸 때는 따옴표와 출처를 달아요.

?? started to와 started by의 차이는? :: started to ask는 '묻기 시작했다', started by asking은 '물으면서 강의를 열었다'예요.
?? 여담은 어떻게 알아봐요? :: As an aside, by the way로 들어가고 anyway, getting back to로 돌아와요.

## 요약표
| 들리면 | 할 일 |
| three reasons | 번호 셋을 비워 두기 |
| for instance | 들여 써서 예시 |
| in other words | 쉬운 쪽을 적기 |
| anyway | 본줄기로 복귀 |`,
  listen: { scene: '심리학 입문 강의의 한 부분.', lines: `Today I'd like to look at a simple question: why do we forget what we study?|오늘은 간단한 질문을 살펴보겠습니다. 공부한 것을 왜 잊을까요?
I'll cover two things: how fast forgetting happens, and what we can do about it.|두 가지를 다루겠습니다. 망각이 얼마나 빨리 일어나는지, 그리고 무엇을 할 수 있는지입니다.
To begin with, the German psychologist Hermann Ebbinghaus tested his own memory in the 1880s.|먼저, 독일 심리학자 헤르만 에빙하우스는 1880년대에 자기 기억을 시험했습니다.
He memorized lists of meaningless syllables and checked later how much he had kept.|뜻 없는 음절 목록을 외운 뒤 나중에 얼마나 남았는지 확인했지요.
What he found was that forgetting is steep at first and then slows down.|그가 발견한 것은 망각이 처음에는 가파르다가 점차 느려진다는 점이었습니다.
As an aside, I wouldn't recommend memorizing nonsense as a hobby.|여담이지만, 취미로 뜻 없는 말 외우기는 권하지 않습니다.
Anyway, this brings me to my second point.|아무튼, 여기서 두 번째 요점으로 넘어갑니다.
If you review material at intervals, you tend to remember it far longer than if you cram.|자료를 간격을 두고 복습하면 벼락치기할 때보다 훨씬 오래 기억하는 경향이 있습니다.
Put simply, three short sessions usually beat one long one.|쉽게 말해, 짧게 세 번이 대개 길게 한 번보다 낫습니다.
And testing yourself works better than just reading the page again.|그리고 스스로 시험해 보는 것이 그저 다시 읽는 것보다 효과적입니다.
So here's what I want you to remember: forgetting is normal, and timing matters.|그러니 꼭 기억할 것은 이겁니다. 망각은 정상이고, 시점이 중요합니다.`, qs: `강의에서 다루겠다고 한 두 가지는?|망각의 속도와 대처법|수면과 식사|에빙하우스의 생애와 저서|시험 제도와 점수 >> I'll cover two things.
에빙하우스가 발견한 것은?|망각은 처음에 가파르고 점차 느려짐|망각은 일정한 속도로 일어남|뜻 없는 말은 잊히지 않음|나이가 들면 못 외움 >> forgetting is steep at first and then slows down.
강의의 조언에 맞는 학습법은?|짧게 나눠 복습하고 스스로 시험하기|시험 전날 길게 몰아서 하기|같은 쪽을 계속 다시 읽기|뜻 없는 음절 외우기 >> three short sessions usually beat one long one.` },
  read: { title: '안내 글: 필기를 두 번 쓰는 법', intro: '읽기 전에: 학습 센터의 안내문 형식으로 새로 쓴 글이에요. 코넬식 노트의 구조와 복습 순서를 파악해 보세요.', lines: `Many students leave a lecture with pages of notes that they never open again.|많은 학생이 다시는 펴 보지 않을 필기를 여러 쪽 들고 강의실을 나섭니다.
One well-known remedy is the Cornell method, developed at Cornell University in the 1950s.|잘 알려진 처방 하나가 1950년대 코넬 대학교에서 만든 코넬식 노트법입니다.
The page is divided into a wide notes column, a narrow cue column and a summary space at the bottom.|지면을 넓은 필기 칸, 좁은 단서 칸, 아래의 요약 칸으로 나눕니다.
During the lecture, you write only in the wide column, using short phrases rather than full sentences.|강의 중에는 넓은 칸에만, 완전한 문장 대신 짧은 구로 씁니다.
Soon afterwards, you add questions or key words in the narrow column.|강의가 끝나고 곧 좁은 칸에 질문이나 핵심어를 덧붙입니다.
Then you cover your notes and try to answer those questions from memory.|그런 다음 필기를 가리고 기억만으로 그 질문에 답해 봅니다.
Finally, you sum up the whole page in two or three sentences of your own.|마지막으로 그 쪽 전체를 자기 말 두세 문장으로 요약합니다.
No layout will do the thinking for you.|어떤 양식도 생각을 대신해 주지는 않습니다.
What makes the difference is that you return to the material and work with it.|차이를 만드는 것은 자료로 돌아와 다뤄 본다는 점입니다.`, qs: `강의 중에 쓰는 곳은?|넓은 필기 칸|좁은 단서 칸|아래 요약 칸|모든 칸 >> you write only in the wide column.
단서 칸의 질문은 어디에 써요?|필기를 가리고 기억으로 답해 보는 데|교수에게 제출하는 데|다음 강의를 건너뛰는 데|문장을 그대로 베끼는 데 >> cover your notes and try to answer.
글쓴이가 가장 중요하다고 보는 것은?|자료로 돌아와 직접 다뤄 보기|예쁜 양식|많은 분량|완전한 문장 >> you return to the material and work with it.` },
  gate: { qs: `처음 듣는 강의에서 "Which brings me to my next point."가 들리면?|새 요점으로 넘어가니 새 칸을 만든다|강의가 끝났으니 덮는다|예시가 시작되니 건너뛴다|여담이니 적지 않는다 >> 다음 요점을 알리는 전환 표지예요.
"Put simply" 뒤에 오는 것은?|앞 내용을 쉽게 바꾼 말|반대 의견|관계없는 여담|새로운 주제 예고 >> 쉽게 풀어 말한다는 신호라 핵심을 적기 좋아요.
요약에서 "그녀는 질문을 던지며 시작했어요."는?|She started by asking a question.|She started with ask a question.|She was starting that ask question.|She started from asking to a question. >> start by -ing예요.
"교수님은 상관과 인과를 혼동하지 말라고 경고하셨어요."는?|She warned us not to confuse correlation with cause.|She warned to us don't confuse correlation and cause.|She warned that not confusing correlation to cause.|She warned us not confusing correlation from cause. >> warn + 사람 + not to ~, confuse A with B예요.
강의 뒤에 던질 좋은 질문은?|You said timing matters. How long should the gaps be?|Can you say the whole lecture again?|Is it over now?|Why are you a professor? >> 강의의 주장을 짚고 구체적으로 물어요.` },
});

U.fill('en', 'S5-13', {
  meet: { scene: '상사의 자리. 원격근무 검토 보고서 초안을 두고 피드백을 주고받아요.', lines: `A: I skimmed your draft. What's your main recommendation?|초안 훑어봤어요. 핵심 권고가 뭐죠?
B: We should adopt two remote days a week, starting with a six-month pilot.|주 2일 원격근무를 6개월 시범으로 시작해 도입해야 합니다.
A: Good. So why is that on page four?|좋아요. 그런데 왜 그게 4쪽에 있죠?
B: I wanted to walk the reader through the background first.|독자에게 배경부터 차근차근 보여 주고 싶었습니다.
A: Busy people may never get to page four. Lead with the bottom line.|바쁜 사람은 4쪽까지 못 갈 수도 있어요. 결론부터 앞에 두세요.
B: Understood. I'll move it into an executive summary.|알겠습니다. 요약문으로 옮기겠습니다.
A: Also, this section covers cost, morale and security all at once.|그리고 이 절은 비용, 사기, 보안을 한꺼번에 다뤄요.
B: I'll split it, one idea per paragraph, with a topic sentence up front.|나눠서 단락마다 한 가지만 담고 주제문을 맨 앞에 두겠습니다.
A: Great. And flag the risks honestly. Don't bury them.|좋아요. 위험도 솔직하게 표시하세요. 묻어 두지 말고요.` },
  vocab: `executive summary|(보고서 앞의) 핵심 요약|The executive summary should fit on one page.|핵심 요약은 한 쪽에 들어가야 해요.
findings|조사 결과|The findings are set out in Section 2.|조사 결과는 2절에 정리했습니다.
recommendation|권고 사항|We make three recommendations.|세 가지를 권고합니다.
scope|범위|Salary issues fall outside the scope of this report.|급여 문제는 이 보고서의 범위 밖입니다.
pilot|시범 운영|We propose a six-month pilot.|6개월 시범 운영을 제안합니다.
productivity|생산성|Productivity held steady during the trial.|시범 기간에 생산성은 유지됐습니다.
retention rate|(직원) 잔류율|Flexible hours may improve the retention rate.|유연 근무는 잔류율을 높일 수 있어요.
feasibility|실현 가능성|This report assesses the feasibility of remote work.|이 보고서는 원격근무의 실현 가능성을 평가합니다.
set out|(체계적으로) 제시하다|This section sets out the costs.|이 절에서는 비용을 제시합니다.
draw on|~을 근거로 활용하다|The report draws on a staff survey.|이 보고서는 직원 설문을 근거로 합니다.
in light of|~을 고려해|In light of these results, we advise a pilot.|이 결과를 고려해 시범 운영을 권합니다.
with regard to|~에 관해|With regard to security, two issues remain.|보안에 관해서는 두 가지 문제가 남아 있습니다.
on balance|종합하면|On balance, the benefits are greater than the costs.|종합하면 이득이 비용보다 큽니다.
flesh out|살을 붙이다|Can you flesh out this section?|이 절에 내용을 더 채워 줄래요?
tighten up|(글을) 다듬어 조이다|The introduction needs tightening up.|서론을 더 다듬어야 해요.
bury|(중요한 것을) 묻어 버리다|Don't bury the main point.|핵심을 파묻지 마세요.
circulate|돌려 보게 하다|I'll circulate the draft on Monday.|월요일에 초안을 돌릴게요.`,
  read: { title: '보고서 발췌: 원격근무 시범 도입 검토', intro: '읽기 전에: 가상의 회사 보고서 발췌예요. 결론이 어디에 있는지, 각 단락의 첫 문장이 무엇을 알려 주는지 보세요.', lines: `Summary: We recommend two remote days per week, to be tested in a six-month pilot.|요약: 주 2일 원격근무를 6개월 시범으로 시험할 것을 권고합니다.
This report draws on a staff survey and interviews with team leaders.|이 보고서는 직원 설문과 팀장 면담을 근거로 합니다.
Staff are strongly in favor of the change.|직원들은 이 변화를 크게 지지합니다.
Of the 120 employees who responded, 82 percent wanted at least one remote day.|응답한 직원 120명 중 82퍼센트가 최소 하루의 원격근무를 원했습니다.
Managers, however, are more cautious.|다만 관리자들은 더 신중합니다.
Their main concern is that new hires will find it harder to learn from colleagues.|주된 우려는 신입이 동료에게서 배우기 어려워진다는 점입니다.
We propose to address this by setting two shared office days for every team.|이에 대해서는 팀마다 공동 출근일 이틀을 정하는 방안을 제안합니다.
Costs would be limited, consisting mainly of laptops and security software.|비용은 주로 노트북과 보안 소프트웨어로, 제한적일 것입니다.
The pilot should be reviewed after six months against agreed measures of output and retention.|시범 운영은 6개월 뒤 합의한 성과·잔류 지표에 비추어 검토해야 합니다.`, qs: `이 보고서의 핵심 권고는?|주 2일 원격근무를 6개월 시범 운영|전면 원격근무|원격근무 도입 보류|사무실 이전 >> 첫 문장에 결론이 있어요.
관리자의 주된 걱정은?|신입이 배우기 어려워지는 것|노트북 비용|설문 응답률|직원의 반대 >> new hires will find it harder to learn.
그 걱정에 대한 대책은?|팀별 공동 출근일 이틀|신입 채용 중단|보안 소프트웨어 추가|원격근무를 관리자만 하기 >> setting two shared office days.` },
  gate: { qs: `보고서의 첫 문장으로 가장 알맞은 것은?|This report recommends adopting a hybrid schedule from March.|Since ancient times, humans have worked in many places.|There are a lot of things to say about work.|I will try to write something about remote work, maybe. >> 결론과 권고를 먼저 밝혀요.
보안 단락의 주제문으로 알맞은 것은?|Remote work raises two security risks that need attention.|Also, many things.|The cafeteria was renovated last year.|Laptops come in several colors. >> 주제문은 그 단락의 한 가지 생각을 예고해요.
"각 절은 한 가지 쟁점을 다룹니다."는?|Each section covers one issue.|Each sections cover one issue.|Every of section covers about one issue.|Each section is covering about of an issue. >> each + 단수명사 + 단수동사이고 cover는 about 없이 써요.
"이 결과를 고려해"에 해당하는 말은?|In light of these results|In the light up these results|On behalf of these results|In spite of these results >> in light of는 '~을 고려해', in spite of는 '~에도 불구하고'예요.
상사의 수정 의견을 받아들이는 말은?|Point taken. I'll move the recommendation to the top.|No, the reader must suffer to page four.|I will revising it, maybe, if the mood.|Your opinion was received by me being wrong. >> Point taken은 '알겠습니다, 일리 있어요'예요.` },
});

U.fill('en', 'S5-14', {
  vocab: `discrepancy|불일치, 차이|There's a discrepancy between the order and the invoice.|주문서와 청구서가 서로 안 맞아요.
shipment|선적분, 배송 물품|The shipment arrived two days late.|물품이 이틀 늦게 도착했어요.
purchase order|발주서|Could you give me the purchase order number?|발주서 번호를 알려 주시겠어요?
invoice|청구서|We'll issue a corrected invoice.|수정한 청구서를 발행하겠습니다.
replacement|대체품|A replacement will go out tomorrow.|대체품을 내일 보내겠습니다.
refund|환불|Would you prefer a refund or a replacement?|환불과 교환 중 어느 쪽이 좋으세요?
inconvenience|불편|I'm sorry for the inconvenience.|불편을 드려 죄송합니다.
misunderstanding|오해|I think there's been a misunderstanding.|오해가 있었던 것 같아요.
at cross purposes|서로 다른 얘기를 하는|We seem to be talking at cross purposes.|서로 다른 얘기를 하고 있는 것 같아요.
get to the bottom of|진상을 파악하다|Let me get to the bottom of this.|이 일을 끝까지 알아보겠습니다.
sort out|해결하다|We'll sort it out today.|오늘 해결하겠습니다.
follow up|후속 연락을 하다|I'll follow up with an email.|메일로 이어서 정리해 드릴게요.
bear with me|잠시만 기다려 주세요|Bear with me while I check.|확인하는 동안 잠시만 기다려 주세요.
cut out|(소리가) 뚝 끊기다|Sorry, your audio cut out.|죄송해요, 소리가 끊겼어요.
on mute|음소거 상태인|I think you're on mute.|음소거 상태이신 것 같아요.
share one's screen|화면을 공유하다|Let me share my screen.|제 화면을 공유할게요.
goodwill gesture|성의 표시|As a goodwill gesture, we'll waive the delivery charge.|성의 표시로 배송비를 받지 않겠습니다.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **I think we may be talking at cross purposes.** — 서로 다른 얘기를 하는 것 같아요.
- **When you say "Friday", do you mean this week?** — 금요일이라 하시면 이번 주인가요?
- **Let me just recap what we've agreed.** — 합의한 것을 정리할게요.

## 한국어와 비교
한국어 통화에서는 '아, 네네' 하고 넘긴 뒤 나중에 맞추기도 해요. 영어 업무 통화에서 Yes, yes는 **동의로 받아들여지기 쉬워요**. 못 알아들었으면 그 자리에서 말하는 것이 예의예요. 또 '그게 아니라'를 바로 No로 옮기면 날카로워요. **I'm afraid**, **I may not have been clear**처럼 책임을 내 쪽에 살짝 두면 부드러워요.

## 규칙 1: 복구의 다섯 단계
| 단계 | 하는 일 | 표현 |
| 1 감지 | 어긋남을 알림 | I think there may be some confusion here. |
| 2 확인 | 상대 뜻 묻기 | So, if I understand you correctly, ... |
| 3 정정 | 내 뜻 다시 말하기 | What I meant was... / Let me rephrase that. |
| 4 해결 | 선택지 주기 | What we can do is... / Would that work for you? |
| 5 못 박기 | 정리와 후속 | So, to recap: ... I'll confirm by email. |

## 규칙 2: 문제가 어디 있는지 좁히기
"못 알아들었어요"만으로는 상대가 전부 되풀이해야 해요.
- 낱말: Sorry, what was that **after** "delivery"?
- 뜻: **When you say** "partial", do you mean half?
- 숫자: Was that **one-five or five-zero**?
- 소리: You cut out **just after** the price.

## 규칙 3: 화난 상대 대하기
| 피할 말 | 바꿀 말 |
| You're wrong. | I can see why it looks that way. Our record shows... |
| That's not my job. | Let me find out who can help. |
| Calm down. | I understand this is frustrating. |
| You should have read it. | I should have made that clearer. |
| I can't. | What I can do is... |
사과는 구체적으로 해요. I'm sorry you've had to chase this.처럼 겪은 일을 짚으면 형식적으로 들리지 않아요. 다만 책임이 확인되기 전에는 This was entirely our fault. 같은 단정은 피하고 I'm sorry for the trouble.이라고 해요.

## 규칙 4: 화상회의의 기계 문제
- You're on mute. / Can you hear me now?
- You're breaking up. Shall we switch off video?
- Sorry, go ahead. (말이 겹쳤을 때 양보)
- I'll drop it in the chat. (채팅에 적을게요)

## 자주 하는 실수
- X: Please explain me. → O: Could you explain **that to me**?
- X: What did you say? (날카롭게 들릴 수 있음) → O: Sorry, could you say that again?
- X: I will confirm you. → O: I'll confirm **it with** you. / I'll send you a confirmation.
- X: discuss about → O: **discuss** the order

?? Let me rephrase that는 언제 써요? :: 상대가 내 말을 다르게 받아들였을 때, 내 표현을 바꿔 다시 말하겠다는 뜻이에요.
?? 끊기 전에 꼭 할 일은? :: 누가 무엇을 언제까지 하는지 되짚고 메일로 남기겠다고 말해요.

## 요약표
| 상황 | 첫마디 |
| 오해 | We may be at cross purposes. |
| 확인 | So you're saying... |
| 정정 | What I meant was... |
| 해결 | What I can do is... |
| 마무리 | To recap, ... |`,
  read: { title: '후속 메일: 통화 내용 정리', intro: '읽기 전에: 가상의 납품 착오를 통화한 뒤 보낸 메일이에요. 오해 지점, 합의한 조치, 다음 일정을 찾아보세요.', lines: `Dear Ms. Fischer, thank you for taking the time to speak with me this morning.|피셔 님께, 오늘 아침 통화에 시간 내 주셔서 감사합니다.
I'm writing to confirm what we agreed, as the video connection dropped twice.|영상 연결이 두 번 끊겼기에 합의 내용을 확인하고자 메일을 드립니다.
It appears that we read the order differently.|저희와 귀사가 주문서를 다르게 읽은 것으로 보입니다.
We understood "two dozen sets" to mean 24 items, whereas you expected 24 sets of six.|저희는 "two dozen sets"를 낱개 24개로 이해했고, 귀사는 6개들이 24세트를 기대하셨습니다.
We should have checked the quantity with you before shipping, and I'm sorry we did not.|발송 전에 수량을 확인했어야 했는데 그러지 못해 죄송합니다.
The remaining 120 items will leave our warehouse on Wednesday.|남은 120개는 수요일에 창고에서 출고됩니다.
As a goodwill gesture, there will be no delivery charge.|성의 표시로 배송비는 받지 않겠습니다.
I will send you the tracking number as soon as I have it.|송장 번호를 받는 대로 보내 드리겠습니다.
Please let me know by tomorrow if any of this does not match your notes.|기록하신 내용과 다른 점이 있으면 내일까지 알려 주십시오.`, qs: `오해의 원인은?|주문서의 수량 표현을 다르게 읽음|주소가 틀림|색상이 바뀜|가격이 다름 >> we read the order differently.
수요일에 일어날 일은?|남은 120개 출고|송장 번호 확정|두 번째 화상회의|환불 처리 >> The remaining 120 items will leave our warehouse.
상대에게 요청한 것은?|내용이 다르면 내일까지 알려 달라|배송비를 보내 달라|주문서를 새로 써 달라|창고를 방문해 달라 >> Please let me know by tomorrow.` },
  gate: { qs: `화상회의에서 소리가 끊겼어요. 놓친 부분을 좁혀 묻는 말은?|Sorry, you cut out just after "delivery date." Could you repeat that?|What? What? What?|Say all again from the beginning of the meeting.|Your internet is bad, fix it and then talk. >> 어디부터 놓쳤는지 알려 주면 상대가 편해요.
납품 착오에서 오해를 알리는 말은?|I think we may have had different quantities in mind.|You have misread it, obviously.|I think we are talking in cross purposes of you.|The misunderstanding is yours side. >> 상대를 탓하지 않고 서로의 이해가 달랐다고 해요.
"제 말을 바꿔서 다시 말씀드릴게요."는?|Let me rephrase that.|Let me rephrasing to that.|Let me to reword again that.|Let me repaint that phrase of. >> let me + 동사원형이에요.
화난 고객에게 알맞은 말은?|I understand why you're frustrated. Here's what I can do today.|Calm down. It's not a big deal.|That's our policy, so there's nothing to say.|You should have checked more carefully. >> 감정을 인정하고 할 수 있는 조치를 말해요.
통화를 마무리하며 조치를 확정하는 말은?|To recap, we'll ship the rest on Wednesday, and I'll email you the details.|So, something will be shipped sometime, bye.|To recap of, shipping is Wednesday maybe by someone.|We recap that you do it all yourself. >> 누가, 무엇을, 언제까지를 되짚고 서면 확인을 약속해요.` },
});
