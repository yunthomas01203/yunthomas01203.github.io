// en S3 — 새로 쓴 부분 (need + gate)
U.fill('en', 'S3-01', {
  read: { title: '인터뷰 기사: 빵을 굽게 된 회계사', intro: '읽기 전에: 가상의 인물을 다룬 새 글이에요. 끝난 과거(과거형)와 지금까지 이어지는 일(현재완료)을 구별해 보세요.', lines: `Nora Quinn has run a small bakery for six years.|노라 퀸은 6년째 작은 빵집을 운영하고 있습니다.
Before that, she worked as an accountant in a large company.|그 전에는 큰 회사에서 회계사로 일했습니다.
"I didn't hate my job," she says, "but I never felt excited about it."|"일이 싫지는 않았어요." 그녀는 말합니다. "하지만 설렌 적은 한 번도 없었죠."
In 2018, she took a weekend baking class for fun.|2018년에 그녀는 재미 삼아 주말 제빵 수업을 들었습니다.
That was the turning point.|그것이 전환점이었습니다.
For a year, she practiced every night after work.|1년 동안 퇴근 후 매일 밤 연습했습니다.
Then she quit her job and opened the shop.|그러고는 직장을 그만두고 가게를 열었습니다.
The first winter was hard, and she almost gave up.|첫 겨울은 힘들었고 거의 포기할 뻔했습니다.
Since then, things have slowly become better.|그 뒤로 형편은 조금씩 나아졌습니다.
She has hired three people, and she has been teaching a class since last spring.|직원 세 명을 뽑았고, 지난봄부터는 수업도 하고 있습니다.
"I've been tired many times," she says, "but I haven't been bored once."|"지친 적은 많았지만 지루했던 적은 한 번도 없어요." 그녀의 말입니다.`, qs: `노라의 전환점은 무엇이었나요?|주말 제빵 수업|회사의 승진|첫 겨울|직원 채용 >> That was the turning point.은 앞 문장의 수업을 가리켜요.
노라가 지금도 계속하고 있는 일은?|수업 가르치기|회계 일|퇴근 후 연습|주말 수업 듣기 >> has been teaching a class since last spring.
가게를 연 뒤 첫 겨울은 어땠나요?|힘들어서 거의 포기할 뻔함|손님이 많아 바빴음|직원을 세 명 뽑음|지루했음 >> she almost gave up.` },
  gate: { qs: `장학금 면접에서 "3년째 이 분야를 공부하고 있습니다."는?|I've been studying this field for three years.|I'm studying this field since three years.|I studied this field since three years.|I've been study this field during three years. >> 지금까지 이어지면 have been -ing + for + 기간이에요.
"2022년에 처음 이 문제에 관심을 갖게 됐습니다."는?|I first became interested in this issue in 2022.|I have first become interested in this issue in 2022.|I first have been interested this issue since in 2022.|I was first interesting in this issue in 2022. >> in 2022처럼 끝난 때는 과거형이에요.
전환점을 소개하는 말로 알맞은 것은?|That's when everything changed for me.|That's how long I'm changing.|It's when I have changed yesterday since.|That time is changed me all. >> That's when ...은 '바로 그때 ~했어요'예요.
since를 바르게 쓴 문장은?|I've volunteered at a clinic since I was twenty.|I've volunteered at a clinic since five years.|I volunteered at a clinic since last year only once ago.|I've volunteered at a clinic since two months. >> since 뒤에는 시작 시점, for 뒤에는 기간이에요.
면접관: "What have you learned so far?" 알맞게 시작하는 답은?|I've learned that small steps matter.|I learn that since small steps.|I've been learned that small steps matter.|I was learning tomorrow that steps matter. >> 지금까지 배운 것은 현재완료예요.` },
});

U.fill('en', 'S3-02', {
  meet: { scene: '경찰서 분실물 창구. 가방을 잃어버린 사람이 경위를 설명해요.', lines: `A: Can you tell me exactly what happened?|무슨 일이 있었는지 정확히 말씀해 주시겠어요?
B: I think I left my backpack on the number 7 bus.|7번 버스에 배낭을 두고 내린 것 같아요.
A: When did you notice it was missing?|없어진 걸 언제 알았어요?
B: By the time I noticed, the bus had already left.|알았을 때는 버스가 이미 떠난 뒤였어요.
A: Where had you been before you got on?|타기 전에는 어디에 계셨죠?
B: I'd been at the library, so it was full of books.|도서관에 있었어요. 그래서 책이 가득 들어 있었고요.
A: Can you describe it?|어떻게 생겼는지 설명해 주시겠어요?
B: It's dark green, with a small white tag on the front.|짙은 녹색이고 앞에 작은 흰 태그가 달려 있어요.
A: Was there anything valuable inside?|귀중품이 들어 있었나요?
B: My wallet. I'd just taken out some cash, unfortunately.|지갑이요. 하필 현금을 막 찾은 참이었어요.` },
  vocab: `report|신고하다|I'd like to report a lost bag.|분실한 가방을 신고하고 싶어요.
missing|없어진|My phone is missing.|휴대전화가 없어졌어요.
lost property office|유실물 센터|I called the lost property office.|유실물 센터에 전화했어요.
describe|묘사하다|Can you describe the bag?|가방을 설명해 주시겠어요?
contents|내용물|What were the contents?|안에 무엇이 들어 있었나요?
valuables|귀중품|I'd put my valuables in it.|귀중품을 거기에 넣어 두었어요.
wallet|지갑|My wallet had already disappeared.|지갑은 이미 사라진 뒤였어요.
theft|절도|He reported the theft that night.|그는 그날 밤 절도를 신고했어요.
pickpocket|소매치기|A pickpocket had taken my phone.|소매치기가 휴대전화를 가져간 뒤였어요.
file a report|신고서를 접수하다|I had to file a report.|신고서를 접수해야 했어요.
fill in a form|서식을 작성하다|Please fill in this form.|이 서식을 작성해 주세요.
hand in|(주운 물건을) 맡기다|Someone had handed it in.|누군가 이미 맡겨 놓았었어요.
turn up|(잃어버린 것이) 나타나다|It might turn up later.|나중에 나올 수도 있어요.
keep an eye out for|~을 눈여겨 찾아보다|We'll keep an eye out for it.|눈여겨 찾아보겠습니다.
get in touch|연락하다|We'll get in touch if we find it.|찾으면 연락드릴게요.
retrace one's steps|왔던 길을 되짚다|I retraced my steps to the station.|역까지 왔던 길을 되짚어 갔어요.
serial number|일련번호|Do you have the serial number?|일련번호가 있나요?
identify|확인하다, 식별하다|How can we identify it?|어떻게 알아볼 수 있을까요?`,
  gate: { qs: `지하철에 노트북을 두고 내렸어요. 전화로 먼저 할 말은?|I'd like to report a laptop I left on the subway.|I'd like reporting a laptop I had leaving on subway.|I want report that subway lost my laptop to me.|I'd like to report a laptop I have been left subway. >> I'd like to + 동사원형, 두고 내린 것은 과거형 left예요.
"알아차렸을 때는 문이 이미 닫혀 있었어요."는?|By the time I realized, the doors had already closed.|By the time I had realized, the doors already close.|By the time I realize, the doors had already closing.|Until I realized, the doors have already closed. >> 더 먼저 일어난 일이 had p.p.예요.
"두고 내리기 전에 선반 위에 올려 두었어요."는?|I had put it on the rack before I got off.|I have put it on the rack before I had get off.|I put it on the rack before I was got off.|I had putting it on the rack before I got off. >> had + 과거분사(put)예요.
"사건이 일어날 때 저는 통화하고 있었어요."는?|I was talking on the phone when I got off.|I had talk on the phone when I got off.|I was talk on the phone when I was get off.|I have been talking on the phone when I got off. >> 그 순간의 배경은 was -ing예요.
물건의 특징을 알려 주는 말은?|It's silver, and there's a blue sticker on the lid.|It's color of silver and has sticker blue at lid on.|It has silver and there are a blue sticker lid.|It's silvering with a sticking blue of the lid. >> 색 + There's a ... on ~ 순서로 말해요.` },
});

U.fill('en', 'S3-03', {
  meet: { scene: '이사 온 지 두 달 된 외국인 동료와 점심을 먹으며 적응 이야기를 해요.', lines: `A: How are you settling in? Is the commute still bothering you?|적응은 잘 돼 가요? 출퇴근이 아직 힘들어요?
B: A bit. I'm getting used to taking a crowded subway.|조금요. 붐비는 지하철 타는 데 익숙해지는 중이에요.
A: Didn't you use to drive to work back home?|고향에서는 차로 출근하지 않았어요?
B: I did. I used to sing in the car every morning.|맞아요. 아침마다 차에서 노래를 부르곤 했죠.
A: You can't do that here!|여기서는 그럴 수 없겠네요!
B: No. And I'm still not used to eating lunch so fast.|그러게요. 그리고 점심을 이렇게 빨리 먹는 건 아직 안 익숙해요.
A: You'll get used to it. What about the food?|곧 익숙해질 거예요. 음식은요?
B: Oh, I'm completely used to spicy food now.|아, 매운 음식은 이제 완전히 익숙해요.
A: Already? It took my last neighbor a year.|벌써요? 예전 이웃은 1년 걸렸는데.
B: I used to avoid it, but now I put chili on everything.|전에는 피했는데 지금은 뭐든 고춧가루를 뿌려요.` },
  gate: { qs: `야간 근무로 바뀐 뒤를 의사에게 말해요. "낮에 자는 게 아직 익숙하지 않아요."는?|I'm still not used to sleeping during the day.|I'm still not used to sleep during the day.|I still didn't use to sleeping during the day.|I'm still not use to sleeping during the day. >> be used to 뒤에는 -ing나 명사예요.
"전에는 11시에 자곤 했어요."는?|I used to go to bed at eleven.|I'm used to go to bed at eleven.|I use to going to bed at eleven.|I was used to go to bed at eleven. >> 과거의 습관은 used to + 동사원형이에요.
"밤에 일하는 데 점점 익숙해지고 있어요."는?|I'm getting used to working at night.|I'm getting used to work at night.|I get used to be working at night now.|I'm becoming use to working at night. >> get used to + -ing는 적응하는 과정이에요.
의사: "How long did it take to adjust?" 알맞은 대답은?|It took me about a month.|I took about a month to me.|It was taken a month by me.|It takes me since a month. >> It took me + 기간이에요.
달라진 습관을 바르게 말한 것은?|I never used to drink coffee, but now I need it.|I never used to drinking coffee, but now I need it.|I'm never used to drink coffee, so I needed it now.|I never use to drank coffee, but now I needs it. >> never used to + 원형, 지금은 현재형이에요.` },
});

U.fill('en', 'S3-04', {
  meet: { scene: '퇴근길 편의점 앞. 복권을 산 동료가 당첨 상상을 꺼내요.', lines: `A: If you won the lottery, what would you do?|복권에 당첨되면 뭐 할 거야?
B: I'd quit my job the next day.|다음 날 바로 회사를 그만두지.
A: Really? If I were you, I wouldn't tell anyone at first.|정말? 내가 너라면 처음엔 아무한테도 말 안 할 거야.
B: Not even my family?|가족한테도?
A: Well, I might tell them, but I'd wait a few weeks.|글쎄, 말할 수도 있지만 몇 주는 기다릴 거야.
B: What would you buy first?|너는 제일 먼저 뭘 살 거야?
A: I wouldn't buy anything big. I'd pay off my loan.|큰 건 안 살 거야. 대출부터 갚을래.
B: That's so sensible. I'd travel for a year.|정말 현실적이다. 난 1년 동안 여행할 거야.
A: Wouldn't you get bored if you didn't work at all?|일을 아예 안 하면 지루하지 않을까?
B: Maybe. If I got bored, I could open a little cafe.|그럴지도. 지루해지면 작은 카페를 열 수도 있지.` },
  vocab: `jackpot|거액의 당첨금|What if you hit the jackpot?|대박이 터지면 어떻게 할래?
prize money|상금|I would save the prize money.|나라면 상금을 저축할 거야.
invest|투자하다|If I were you, I'd invest some of it.|내가 너라면 일부는 투자할 거야.
donate|기부하다|She would donate half of it.|그녀라면 절반을 기부할 거야.
savings|저축해 둔 돈|I wouldn't touch my savings.|저축에는 손대지 않을 거야.
pay off a loan|대출을 다 갚다|I'd pay off my loan first.|먼저 대출을 갚을 거야.
quit one's job|직장을 그만두다|Would you quit your job?|직장을 그만둘 거야?
take a year off|1년 쉬다|I'd take a year off.|1년 쉴 거야.
treat oneself to|큰맘 먹고 자신에게 ~을 해 주다|I'd treat myself to a new bike.|새 자전거를 장만할 거야.
make a difference|변화를 만들다|That money could make a difference.|그 돈이면 달라지는 게 있을 거야.
in that case|그렇다면|In that case, I'd move.|그렇다면 난 이사할 거야.
it depends|상황에 따라 달라|It depends on the amount.|금액에 따라 달라.
suppose|~라고 가정하다|Suppose you had a month off.|한 달 휴가가 있다고 해 봐.
imagine|상상하다|Imagine you lived by the sea.|바닷가에 산다고 상상해 봐.
dream of|~을 꿈꾸다|I dream of owning a garden.|정원을 갖는 것이 꿈이야.
realistic|현실적인|That isn't very realistic.|그건 별로 현실적이지 않아.
waste money on|~에 돈을 낭비하다|I wouldn't waste money on cars.|차에 돈을 낭비하지 않을 거야.
think twice|다시 한번 생각하다|I'd think twice before lending it.|빌려주기 전에 다시 생각할 거야.`,
  read: { title: '칼럼: 하루가 25시간이라면', intro: '읽기 전에: 가상의 칼럼이에요. 사실이 아닌 상상(2형 조건문)과 실제 현재를 구별해 보세요.', lines: `What would you do if every day had one extra hour?|하루에 한 시간이 더 있다면 무엇을 하겠습니까?
I asked this question to people in my office.|나는 사무실 사람들에게 이 질문을 했습니다.
Most of them said they would sleep.|대부분은 잠을 자겠다고 했습니다.
One man said, "If I had another hour, I would call my parents."|한 남자는 "한 시간이 더 있으면 부모님께 전화하겠다"고 했습니다.
A young woman said she would learn the piano.|한 젊은 여성은 피아노를 배우겠다고 했습니다.
Their answers are interesting because none of these things needs a 25-hour day.|그 대답이 흥미로운 것은 어느 것도 25시간짜리 하루가 필요하지 않기 때문입니다.
A phone call takes ten minutes.|전화 한 통은 10분이면 됩니다.
If we really wanted to make it, we could probably find the time today.|정말 하고 싶다면 아마 오늘도 시간을 낼 수 있을 것입니다.
If I were you, I wouldn't wait for an extra hour.|내가 여러분이라면 덤으로 생기는 한 시간을 기다리지 않겠습니다.
I would pick one small thing and do it tonight.|작은 일 하나를 골라 오늘 밤에 하겠습니다.`, qs: `사무실 사람 대부분의 대답은?|잠자기|부모님께 전화|피아노 배우기|일하기 >> Most of them said they would sleep.
글쓴이가 대답이 흥미롭다고 한 이유는?|25시간이 없어도 할 수 있는 일이라서|모두 같은 대답이라서|돈이 많이 드는 일이라서|불가능한 일이라서 >> none of these things needs a 25-hour day.
글쓴이의 조언은?|작은 일 하나를 오늘 밤에 하기|한 시간 일찍 일어나기|전화를 줄이기|내년까지 기다리기 >> do it tonight.` },
  gate: { qs: `안식년이 생긴다면? "저는 외국에서 살아 볼 거예요."는?|If I had a year off, I would live abroad.|If I would have a year off, I would live abroad.|If I had a year off, I will live abroad.|If I have had a year off, I would lived abroad. >> If + 과거형, would + 원형이에요.
동료에게 조언해요. "내가 너라면 계획부터 세울 거야."는?|If I were you, I'd make a plan first.|If I am you, I'd make a plan first.|If I were you, I will made a plan first.|If I would be you, I made a plan first. >> 조언의 틀은 If I were you, I'd ~예요.
"시간이 있으면 책을 쓸 수도 있을 텐데."는?|If I had more time, I could write a book.|If I had more time, I can wrote a book.|If I will have more time, I could write a book.|If I had more time, I could to write a book. >> 가능성은 could + 원형이에요.
상대: "Would you go back to school?" 조건을 붙여 답하면?|I would if I didn't have to pay for it.|I would if I won't have to pay for it.|I will if I didn't had to pay for it.|I would if I don't had to paid for it. >> would와 짝이 되는 if절은 과거형이에요.
상상이 아니라 실제로 일어날 법한 일을 말한 문장은?|If it rains this afternoon, I'll take an umbrella.|If I were a bird, I would fly home.|If I had wings, I could go anywhere.|If I were the mayor, I would plant more trees. >> 일어날 법한 일은 1형(if + 현재형, will)이에요.` },
});

U.fill('en', 'S3-05', {
  meet: { scene: '회의가 끝난 뒤 휴게실. 회의에 못 온 동료가 내용을 물어요.', lines: `A: I missed the meeting. What did I miss?|회의를 못 갔어. 뭐 놓쳤어?
B: Well, Ms. Grant said the launch was moving to May.|그랜트 씨가 출시가 5월로 옮겨진다고 했어.
A: May? Did she say why?|5월? 이유도 말했어?
B: She told us the design wasn't ready.|디자인이 준비가 안 됐다고 했어.
A: Did anyone ask about the budget?|예산에 대해 물어본 사람 있어?
B: Raj asked if we could hire another designer.|라지가 디자이너를 한 명 더 뽑을 수 있는지 물었어.
A: And what did she say?|그랬더니 뭐래?
B: She said she would think about it.|생각해 보겠다고 했어.
A: Is there anything I need to do?|내가 해야 할 일은?
B: Yes. She asked me to tell you to send the sales figures by Friday.|응. 금요일까지 판매 수치를 보내라고 너한테 전해 달래.` },
  vocab: `agenda item|안건|The first agenda item was the budget.|첫 번째 안건은 예산이었어요.
minutes|회의록|She asked me to take the minutes.|그녀가 회의록을 맡아 달라고 했어요.
deadline|마감일|He said the deadline had changed.|그는 마감일이 바뀌었다고 했어요.
launch|출시|They said the launch would be in May.|출시는 5월이 될 거라고 했어요.
budget|예산|She asked if the budget was enough.|그녀는 예산이 충분한지 물었어요.
postpone|연기하다|He told us they had postponed it.|그는 그것이 연기됐다고 알려 줬어요.
approve|승인하다|She said the director had approved it.|이사가 승인했다고 그녀가 말했어요.
mention|언급하다|Did he mention the new client?|그가 새 고객 얘기를 했어요?
announce|발표하다|She announced that Tom was leaving.|그녀는 톰이 떠난다고 발표했어요.
remind|상기시키다|He reminded us to reply by noon.|그는 정오까지 답하라고 다시 알려 줬어요.
decide on|~을 결정하다|They couldn't decide on a date.|날짜를 정하지 못했어요.
bring up|(화제를) 꺼내다|Mina brought up the schedule.|미나가 일정 얘기를 꺼냈어요.
follow up on|~을 후속 처리하다|He asked me to follow up on it.|그는 그 건을 챙겨 달라고 했어요.
fill someone in|~에게 사정을 알려 주다|Can you fill me in?|어떻게 된 건지 알려 줄래?
pass on|전해 주다|I'll pass on your message.|메시지를 전해 줄게요.
keep someone posted|계속 소식을 알려 주다|She asked me to keep her posted.|그녀가 계속 알려 달라고 했어요.
action item|실행 과제|My action item was to call the client.|내 과제는 고객에게 전화하는 것이었어요.`,
  read: { title: '회의 내용 전달 메일', intro: '읽기 전에: 가상의 업무 메일이에요. 누가 말했고 누가 무엇을 부탁받았는지 표시해 보세요.', lines: `Hi Leo, here is what you missed at this morning's meeting.|레오, 오늘 아침 회의에서 놓친 내용이에요.
Dana told us that the office would move in September.|다나가 9월에 사무실이 이전한다고 알려 줬어요.
She said the new building was closer to the station.|새 건물이 역에서 더 가깝다고 했어요.
Omar asked whether we could work from home during the move.|오마르가 이전 기간에 재택근무를 할 수 있는지 물었어요.
Dana said she thought it was possible, but she had to check.|다나는 가능할 것 같지만 확인해야 한다고 했어요.
She asked everyone to pack their own desks.|각자 자기 책상 짐은 직접 싸 달라고 했어요.
She also told us not to throw away any client files.|고객 서류는 절대 버리지 말라고도 했어요.
Finally, she wanted to know if anyone could help with the floor plan.|마지막으로 좌석 배치도를 도울 사람이 있는지 물었어요.
I said you might be interested.|당신이 관심 있을지도 모른다고 말해 뒀어요.
Could you let her know by Wednesday?|수요일까지 다나에게 알려 주겠어요?`, qs: `사무실은 언제 옮기나요?|9월|5월|수요일|오늘 >> the office would move in September.
오마르가 물은 것은?|재택근무 가능 여부|새 건물 위치|짐 싸는 날|배치도 담당 >> whether we could work from home.
다나가 하지 말라고 한 것은?|고객 서류 버리기|책상 짐 싸기|재택근무|질문하기 >> told us not to throw away any client files.
레오가 수요일까지 할 일은?|배치도를 도울지 알려 주기|고객 서류 보내기|이사하기|회의록 쓰기 >> let her know by Wednesday.` },
  gate: { qs: `집주인이 "I'll come on Monday."라고 했어요. 며칠 뒤 룸메이트에게 전하면?|She said she would come on Monday.|She said I will come on Monday.|She told she would come on Monday.|She said me she would come on Monday. >> said 뒤에 주어와 시제를 바꿔 옮겨요.
집주인: "Can you pay by the first?" 전하면?|She asked if we could pay by the first.|She asked if could we pay by the first.|She said if we can to pay by the first.|She asked that can we pay by the first. >> 질문은 asked if + 주어 + 동사 순서예요.
집주인: "Please don't park there." 전하면?|She asked us not to park there.|She asked us to not parking there.|She said us don't park there.|She asked that not park there us. >> 하지 말라는 부탁은 ask + 사람 + not to예요.
집주인: "When do you want to move out?" 전하면?|She wanted to know when we wanted to move out.|She wanted to know when did we want to move out.|She wanted to know when do we want to move out.|She wanted to know we wanted when to move out. >> 간접 의문문은 의문사 + 주어 + 동사예요.
"그녀가 나한테 월세가 오른다고 했어."는?|She told me the rent was going up.|She said me the rent was going up.|She told to me the rent going up.|She told that me the rent was going up. >> told + 사람, said는 사람을 바로 받지 않아요.` },
});

U.fill('en', 'S3-06', {
  meet: { scene: '저녁 식탁. 뉴스를 못 본 가족에게 지역 소식을 요약해 줘요.', lines: `A: Did anything interesting happen today?|오늘 뭐 재미있는 일 있었어?
B: Yes. It's been announced that the old market is going to be rebuilt.|응. 옛 시장을 다시 짓는다고 발표됐어.
A: The one that was built in the 1960s?|1960년대에 지은 그 시장?
B: That's the one. It was damaged in the fire last winter.|바로 거기. 지난겨울 불에 망가졌잖아.
A: Who's paying for it?|비용은 누가 내?
B: According to the news, most of it will be paid by the city.|뉴스에 따르면 대부분 시에서 낸대.
A: What happens to the shop owners?|가게 주인들은 어떻게 돼?
B: They'll be moved to a temporary site near the station.|역 근처 임시 장소로 옮겨진대.
A: When will it be finished?|언제 완공돼?
B: It's expected to be finished in two years.|2년 뒤 완공이 예상된대.` },
  listen: { scene: '저녁 라디오의 지역 뉴스. 무엇이, 언제, 왜, 누구에 의해 바뀌는지 들어 보세요. 가상의 뉴스예요.', lines: `Here is the local news at six.|6시 지역 뉴스입니다.
The Green Street Bridge will be closed for repairs from next Monday.|그린가 다리가 다음 주 월요일부터 보수 공사로 폐쇄됩니다.
Several cracks were found during a safety check last month.|지난달 안전 점검에서 균열 여러 개가 발견됐습니다.
No one was hurt.|다친 사람은 없었습니다.
According to the city, the work will take about six weeks.|시에 따르면 공사는 6주쯤 걸립니다.
During this time, cars will be sent to the North Bridge.|이 기간에 차량은 북교로 우회하게 됩니다.
Buses 12 and 30 will also be rerouted.|12번과 30번 버스의 노선도 바뀝니다.
People on foot can still cross, because one side of the bridge will be kept open.|다리 한쪽은 열어 두므로 걸어서는 계속 건널 수 있습니다.
Free parking is being offered near the station.|역 근처에서는 무료 주차가 제공되고 있습니다.
More information can be found on the city website.|자세한 내용은 시 누리집에서 볼 수 있습니다.`, qs: `다리를 닫는 이유는?|점검에서 균열이 발견되어서|사고로 사람이 다쳐서|홍수가 나서|새 다리를 지어서 >> Several cracks were found.
공사 기간은?|약 6주|약 6개월|1주|12일 >> about six weeks.
공사 중에도 다리를 건널 수 있는 것은?|걸어가는 사람|자가용|12번 버스|30번 버스 >> People on foot can still cross.
역 근처에서 제공되는 것은?|무료 주차|무료 버스|안내 책자|자전거 >> Free parking is being offered.` },
  gate: { qs: `방송: "A new library will be opened in Eastside next spring." 핵심을 바르게 전한 것은?|A new library is going to be opened in Eastside next spring.|A new library will open by Eastside to spring.|Eastside was opened by a new library last spring.|A new library has been closed in Eastside. >> 수동태 will be opened를 be going to be opened로 바꿔 전해요.
"지난밤 화재로 창고가 파괴됐대."는?|A warehouse was destroyed in a fire last night.|A warehouse destroyed by a fire last night.|A warehouse was destroy in a fire last night.|A warehouse has been destroyed last night by fire was. >> was + 과거분사, last night은 과거형이에요.
출처를 밝히는 말은?|According to the police, the road is closed.|According the police, the road is closed.|According to say the police, road closed.|Police according, the road is closed. >> according to + 출처예요.
"용의자가 체포됐다고 발표됐어요."는?|It has been announced that a suspect has been arrested.|It has announced that a suspect has arrested.|It is announcing that a suspect was arrest.|There has been announced a suspect arresting. >> It has been announced that + 수동태예요.
요약에 내 의견을 섞지 않은 문장은?|The park will be closed for two weeks.|The park will be closed, which is a stupid idea.|Sadly, our lovely park will be closed.|The city should never close the park. >> 요약은 일어난 사실만 전해요.` },
});

U.fill('en', 'S3-07', {
  meet: { scene: '아파트 분리수거장. 일회용 컵 규제를 두고 이웃끼리 이야기해요.', lines: `A: Do you really think banning plastic cups will help?|플라스틱 컵을 금지하면 정말 도움이 될까요?
B: I do, mainly because we throw away so many of them.|그렇게 봐요. 무엇보다 버리는 양이 너무 많으니까요.
A: But paper cups need trees and water.|하지만 종이컵도 나무와 물이 들잖아요.
B: That's true. Although paper isn't perfect, reusable cups are much better.|맞아요. 종이가 완벽하진 않지만 다회용 컵이 훨씬 낫죠.
A: People will forget to bring them.|사람들이 챙겨 오는 걸 잊을 거예요.
B: At first, yes. But the cafes near my office give a discount, so people remember.|처음엔 그렇겠죠. 그런데 회사 근처 카페들은 할인을 해 줘서 다들 챙겨요.
A: Even so, one city can't stop climate change.|그래도 도시 하나가 기후 변화를 막을 순 없어요.
B: No, but small changes add up. Less trash means less pollution.|그렇죠. 하지만 작은 변화가 쌓여요. 쓰레기가 줄면 오염도 줄고요.
A: Hmm. As a result, the river might get cleaner, I suppose.|음. 그 결과 강이 깨끗해질 수는 있겠네요.
B: Exactly. Isn't that worth trying?|바로 그거예요. 해 볼 만하지 않아요?` },
  gate: { qs: `주민 회의에서 "주차장이 생기면 나무가 사라지기 때문에 반대합니다."는?|I'm against it because we would lose the trees.|I'm against it because of we would lose the trees.|I'm against it so we would lose the trees.|I'm against it although we would lose the trees. >> because + 주어 + 동사, because of + 명사예요.
"공원이 줄어드는 것 때문에 아이들이 놀 곳이 없어질 거예요."는?|Because of the smaller park, children will have nowhere to play.|Because the smaller park, children will have nowhere to play.|Because of the park is smaller, children will have nowhere to play.|So the smaller park, children will have nowhere play. >> because of 뒤에는 명사구예요.
양보를 바르게 쓴 문장은?|Although the plan would bring jobs, it would damage the area.|Despite the plan would bring jobs, it would damage the area.|Although the plan would bring jobs, but it would damage the area.|The plan would bring jobs, although of damage. >> although + 절, but을 겹쳐 쓰지 않아요.
"그 결과 여름에 더 더워질 수 있어요."는?|As a result, summers could get even hotter.|As the result of, summers could get even hotter.|Result as, summers could get even hotter.|As a result, summers could to get even more hot. >> As a result, + 문장이에요.
의견을 마무리하는 말로 알맞은 것은?|For these reasons, I think we should keep the park.|For this reasons I think keeping should the park.|Because of these, so we keep should park.|In conclusion of, the park is keep. >> For these reasons, + 주장으로 맺어요.` },
});

U.fill('en', 'S3-08', {
  meet: { scene: '주말 계획을 이야기하다 친구에게 볼 만한 작품을 물어요. 작품은 가상이에요.', lines: `A: Seen anything good lately?|최근에 괜찮은 거 봤어?
B: Yes, I watched The Last Ferry, which came out last month.|응, 지난달에 나온 「마지막 연락선」을 봤어.
A: What's it about?|무슨 내용이야?
B: It's about an old captain who refuses to stop working.|일을 그만두지 않으려는 늙은 선장 이야기야.
A: Is it sad?|슬퍼?
B: In places. His daughter, who lives in the city, wants him to retire.|군데군데. 도시에 사는 딸이 은퇴하길 바라거든.
A: How's the acting?|연기는 어때?
B: Great. The lead actor, whose face I didn't know, is amazing.|훌륭해. 주연은 처음 보는 얼굴인데 정말 대단해.
A: Should I watch it?|볼 만할까?
B: I'd recommend it if you like quiet films. The ending is worth waiting for.|잔잔한 영화를 좋아하면 추천해. 결말이 기다릴 만해.` },
  vocab: `plot|줄거리|The plot is simple but strong.|줄거리는 단순하지만 힘이 있어요.
character|등장인물|The main character, who is a nurse, never gives up.|주인공은 간호사인데 결코 포기하지 않아요.
setting|배경|The setting is a fishing village.|배경은 어촌이에요.
director|감독|The director, who also wrote it, is new.|감독은 각본도 썼는데 신인이에요.
author|작가|The author, whose first book I loved, is Korean.|첫 책이 정말 좋았던 그 작가는 한국인이에요.
cast|출연진|The cast is excellent.|출연진이 훌륭해요.
performance|연기|Her performance, which won a prize, is moving.|상을 받은 그녀의 연기는 감동적이에요.
scene|장면|The last scene made me cry.|마지막 장면에서 울었어요.
ending|결말|I didn't see the ending coming.|결말은 예상하지 못했어요.
genre|장르|What genre is it?|무슨 장르야?
sequel|속편|The sequel isn't as good.|속편은 그만큼 좋지 않아요.
be set in|~을 배경으로 하다|The story is set in Busan.|이야기의 배경은 부산이에요.
be based on|~을 바탕으로 하다|It's based on a true story.|실화를 바탕으로 했어요.
come out|개봉하다, 출간되다|It came out last week.|지난주에 나왔어요.
give away|(결말을) 누설하다|I won't give away the ending.|결말은 말하지 않을게.
can't put it down|손에서 놓을 수 없다|The book is so good that I can't put it down.|책이 너무 좋아서 손을 놓을 수 없어.
worth watching|볼 만한|It's definitely worth watching.|확실히 볼 만해요.
drag|(전개가) 늘어지다|The middle part drags a little.|중간 부분이 좀 늘어져요.`,
  gate: { qs: `독서 모임에서 작가 정보를 덧붙여 소개하려면?|The author, who used to be a doctor, writes very clearly.|The author, that used to be a doctor, writes very clearly.|The author, which used to be a doctor, writes very clearly.|The author who, used to be a doctor, writes very clearly. >> 쉼표 관계절에서 사람은 who, that은 쓰지 않아요.
"이 책은 2019년에 나왔는데 여러 언어로 번역됐어요."는?|The book, which came out in 2019, has been translated into many languages.|The book, what came out in 2019, has been translated into many languages.|The book, that came out in 2019, has translated into many languages.|The book, which it came out in 2019, has been translated into many languages. >> 사물은 , which이고 주어를 다시 쓰지 않아요.
결말을 말하지 않고 넘어가는 말은?|I won't give away the ending.|I won't give up the ending to you all.|I don't put off the ending.|I'll give out who dies at the end. >> give away는 '누설하다'예요.
"어머니를 잃은 소년에 대한 이야기예요."는?|It's about a boy whose mother has died.|It's about a boy who's mother has died.|It's about a boy which mother has died.|It's about a boy that his mother has died. >> '그의'를 뜻하는 관계사는 whose예요.
추천 대상을 밝히는 말은?|I'd recommend it to anyone who likes family stories.|I'd recommend it anyone which likes family stories.|I'd recommend to it anyone who like family stories.|I'd recommend it for who likes family story is. >> recommend + 작품 + to + 사람이에요.` },
});

U.fill('en', 'S3-09', {
  meet: { scene: '사무실. 신입이 거래처에 보낼 메일 초안을 선배에게 보여 줘요.', lines: `A: Could you take a look at this email before I send it?|보내기 전에 이 메일 좀 봐 주시겠어요?
B: Sure. Hmm, "Send me the file today." That sounds a bit direct.|그럼요. 음, "오늘 파일 보내세요"는 좀 직설적이네요.
A: How should I put it?|어떻게 쓰면 좋을까요?
B: Try "Would you be able to send us the file by Friday?"|"금요일까지 파일을 보내 주실 수 있을까요?"라고 해 보세요.
A: And should I start with "Hi there"?|첫인사는 "Hi there"로 해도 될까요?
B: Not for a new client. "Dear Mr. Lewis" is safer.|새 거래처에는 안 돼요. "Dear Mr. Lewis"가 무난해요.
A: I see. What about the subject line?|알겠습니다. 제목은요?
B: "Question" is too vague. Write what you need and by when.|"문의"는 너무 막연해요. 무엇이 언제까지 필요한지 쓰세요.
A: "Request for sales data by Friday, May 9"?|"5월 9일 금요일까지 판매 자료 요청"이요?
B: Perfect. And don't forget to thank him at the end.|완벽해요. 끝에 감사 인사 잊지 말고요.` },
  read: { title: '업무 메일: 자료 요청과 답장', intro: '읽기 전에: 가상의 업무 메일이에요. 요청, 이유, 기한, 맺음말이 어디에 있는지 찾아보세요.', lines: `Subject: Request for product photos by Thursday, June 12|제목: 6월 12일 목요일까지 제품 사진 요청
Dear Ms. Alvarez,|알바레스 님께,
I'm writing to ask for your help with our summer catalog.|여름 카탈로그와 관련해 도움을 부탁드리고자 메일을 씁니다.
Would you be able to send us high-quality photos of the three new chairs?|새 의자 세 종의 고화질 사진을 보내 주실 수 있을까요?
We need them by Thursday, June 12, as the catalog goes to print the following week.|카탈로그가 그다음 주에 인쇄에 들어가므로 6월 12일 목요일까지 필요합니다.
If this is difficult, please let me know what date would work for you.|어려우시면 가능한 날짜를 알려 주시기 바랍니다.
Thank you in advance for your time.|시간 내 주셔서 미리 감사드립니다.
I look forward to hearing from you.|답장 기다리겠습니다.
Best regards, Jisoo Park|지수 박 드림
Dear Ms. Park, thank you for your email.|박 님, 메일 감사합니다.
I'm happy to help, but the photos of one chair won't be ready until Friday.|기꺼이 돕겠습니다만 의자 한 종의 사진은 금요일에야 준비됩니다.
I've attached the other two sets to this message.|나머지 두 종은 이 메일에 첨부했습니다.`, qs: `지수가 요청한 것은?|새 의자 세 종의 사진|카탈로그 인쇄본|가격표|의자 견본 >> photos of the three new chairs.
기한이 6월 12일인 이유는?|그다음 주에 카탈로그를 인쇄해서|담당자가 휴가를 가서|전시회가 있어서|의자가 그때 나와서 >> the catalog goes to print the following week.
답장에 따르면 지금 첨부한 것은?|두 종의 사진|세 종 전부|한 종의 사진|새 기한 안내문만 >> I've attached the other two sets.` },
  gate: { qs: `교수에게 추천서를 부탁하는 메일의 가장 알맞은 제목은?|Request for a recommendation letter (due May 20)|Hello Professor!!|A question|Please write now >> 용건과 기한이 제목에 보여야 해요.
첫 문장으로 알맞은 것은?|I'm writing to ask if you would write a recommendation letter for me.|I write for you give me a letter.|Hey, can you do my letter?|I'm writing you must recommend me. >> I'm writing to + 동사원형으로 용건을 밝혀요.
가장 정중하게 부탁한 것은?|I was wondering if you would be able to write it by May 20.|Write it by May 20, please.|Can you write it until May 20?|I want you write it by May 20. >> I was wondering if you would ...이 가장 완곡해요. 기한은 by예요.
거절할 여지를 주는 말은?|I completely understand if you are too busy.|You must not be busy.|I don't care if you are busy.|Please don't say no. >> 상대의 사정을 헤아리면 공손해요.
맺음말로 알맞은 것은?|Thank you for considering my request. Sincerely, Mina Seo|OK, bye! Mina|Waiting. Do it soon.|Love you, see ya. >> 격식 메일은 감사 + Sincerely예요.` },
});

U.fill('en', 'S3-10', {
  vocab: `interview|면접|I have an interview on Monday.|월요일에 면접이 있어요.
applicant|지원자|There were many applicants.|지원자가 많았어요.
position|직책, 자리|I'm interested in this position.|이 자리에 관심이 있습니다.
strength|강점|My main strength is patience.|저의 가장 큰 강점은 인내심입니다.
weakness|약점|I'm working on my weakness.|약점을 고치려고 노력 중입니다.
skill|기술, 역량|I'd like to improve my communication skills.|소통 능력을 키우고 싶습니다.
qualification|자격|I don't have any formal qualifications yet.|아직 정식 자격은 없습니다.
motivated|의욕 있는|I'm motivated to learn.|배우려는 의욕이 있습니다.
detail-oriented|꼼꼼한|I'm detail-oriented and enjoy checking things.|꼼꼼해서 확인하는 일을 즐깁니다.
team player|협업을 잘하는 사람|I consider myself a team player.|저는 협업을 잘하는 편입니다.
part-time job|아르바이트|I started looking for a part-time job.|아르바이트를 찾기 시작했어요.
shift|교대 근무|I don't mind working night shifts.|야간 근무도 괜찮습니다.
deal with|~을 다루다|I learned to deal with busy hours.|바쁜 시간대를 다루는 법을 배웠습니다.
be keen to|~하고 싶어 하다|I'm keen to gain experience.|경험을 꼭 쌓고 싶습니다.
look forward to -ing|~하기를 고대하다|I look forward to hearing from you.|연락 기다리겠습니다.
make a contribution|기여하다|I hope to make a contribution to the team.|팀에 기여하고 싶습니다.
That's a good question.|좋은 질문이네요.|That's a good question. Let me think.|좋은 질문이네요. 생각해 보겠습니다.
Do you mean ...?|~라는 말씀이신가요?|Do you mean my last job?|지난 직장을 말씀하시는 건가요?`,
  read: { title: '지원 동기서', intro: '읽기 전에: 가상의 서점 아르바이트 지원 글이에요. 동사 뒤의 -ing와 to에 표시하며 읽어 보세요.', lines: `Dear Hiring Manager,|채용 담당자께,
I am writing to apply for the part-time position at your bookstore.|귀 서점의 시간제 직원 자리에 지원하고자 씁니다.
I have enjoyed reading since I was a child, and I love recommending books to others.|어릴 때부터 독서를 즐겼고, 남에게 책을 권하는 것을 아주 좋아합니다.
Last year, I decided to volunteer at our local library.|작년에 동네 도서관에서 봉사하기로 마음먹었습니다.
There, I learned to help visitors patiently.|그곳에서 방문객을 참을성 있게 돕는 법을 배웠습니다.
For example, I once spent thirty minutes helping an elderly man find a book from his childhood.|예를 들어 한번은 어르신이 어린 시절의 책을 찾도록 30분 동안 도와드렸습니다.
I remember seeing his face when we finally found it.|마침내 찾았을 때의 표정을 본 기억이 납니다.
I don't mind working on weekends or lifting heavy boxes.|주말 근무나 무거운 상자를 드는 일도 괜찮습니다.
I hope to learn more about how a bookstore works.|서점이 어떻게 돌아가는지도 더 배우고 싶습니다.
Thank you for considering my application.|지원서를 검토해 주셔서 감사합니다.
I look forward to hearing from you.|연락 기다리겠습니다.`, qs: `지원한 자리는?|서점 시간제 직원|도서관 사서|출판사 인턴|카페 직원 >> the part-time position at your bookstore.
글쓴이가 도서관에서 배운 것은?|방문객을 참을성 있게 돕기|책 만들기|계산기 쓰기|상자 포장 >> I learned to help visitors patiently.
글쓴이가 괜찮다고 한 것은?|주말 근무|야간 운전|해외 근무|무급 근무 >> I don't mind working on weekends.` },
  gate: { qs: `면접관: "Why do you want to work here?" 알맞은 대답은?|I enjoy talking with customers, and I hope to learn about coffee.|I enjoy to talk with customers and hope learning coffee.|I'm enjoy talk customers, so I hope learn.|I enjoy talk with customers and I hope to learning coffee. >> enjoy + -ing, hope to + 원형이에요.
예상 못 한 질문이에요. 시간을 벌며 되묻는 말은?|That's a good question. Do you mean a problem at school or at work?|What? I don't know. Next.|You question is difficult to me say no.|Why do you asking me that? >> 시간을 벌고 범위를 확인해요.
"바쁜 시간에 일하는 것도 괜찮습니다."는?|I don't mind working during busy hours.|I don't mind to work during busy hours.|I'm not mind working during busy hours.|I don't mind work while busy hours. >> mind + -ing예요.
"작년에 요리를 배우기로 결심했습니다."는?|Last year, I decided to learn cooking.|Last year, I decided learning cooking.|Last year, I've decided to learning cook.|Last year, I was decide to learn cooking. >> decide + to + 원형이에요.
마지막에 "근무 시간을 여쭤봐도 될까요?"는?|Could I ask what the working hours are?|Could I ask what are the working hours?|Could I ask you what hours is the working?|May I to ask what the working hours are? >> 간접 의문문은 what + 주어 + 동사 순서예요.` },
});

U.fill('en', 'S3-11', {
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **I'm afraid there seems to be a problem with my bill.** — 죄송하지만 청구서에 문제가 있는 것 같아요.
- **I was wondering if you could look into it.** — 확인해 주실 수 있을까 해서요.
- **I'd appreciate it if you could refund the difference.** — 차액을 환불해 주시면 감사하겠습니다.

불만은 **세게 말할수록 잘 통하는 것이 아니에요**. 사실은 분명하게, 말투는 부드럽게 가져가요. 이것이 완곡 표현이에요.

## 한국어와 비교
한국어는 "문제가 좀 있는 것 같은데요…"처럼 '좀, 같다, -는데요'로 부드럽게 해요. 영어에는 이런 어미가 없어서, **앞에 완충어를 놓거나, 동사를 seem으로 바꾸거나, 시제를 과거로 물려서** 같은 효과를 내요.

## 규칙 1: 앞에 완충어 놓기
- **I'm afraid** there's a mistake.
- **Sorry to bother you, but** my order hasn't arrived.
- **I hate to complain, but** the room is very noisy.

## 규칙 2: 단정하지 않기
- There **is** a mistake. → There **seems to be** a mistake.
- You charged me twice. → **It looks like** I've been charged twice.
- This is wrong. → This is**n't quite** right.
- "당신이"를 주어로 쓰지 않으면 덜 공격적이에요.

## 규칙 3: 요청을 한 걸음 물리기
| 직접 | 완곡 |
| I want a refund. | **I'd like** a refund. |
| Send a new one. | **Could you** send a new one? |
| Fix it today. | **I was wondering if you could** fix it today. |
| Give me money back. | **I'd appreciate it if you could** return the money. |
- I was wondering의 과거형은 지난 일이 아니라 **조심스러움**이에요.

## 규칙 4: 안 될 때 단계 올리기
- **I understand, but** this is the second time.
- **I'm not very happy with** that solution.
- **Is there anything else you can do?**
- **Could I speak to a manager, please?**

## 자주 하는 실수
- ✗ I want to refund. → ✓ I'd like **a refund**.
- ✗ I'd appreciate if you could… → ✓ I'd appreciate **it** if you could…
- ✗ I was wondering if could you… → ✓ I was wondering if **you could**…
- 완곡어를 쓰느라 원하는 것을 안 말하기 → 마지막에는 **환불, 교환, 재방문**을 분명히 말해요.

## 확인 문제
?? "You are wrong."을 부드럽게 바꾸면? :: I'm afraid that isn't quite right.
?? "다시 와 주실 수 있을까 해서요."는? :: I was wondering if you could come again.

## 요약
| 방법 | 예 |
| 완충어 | I'm afraid, Sorry to bother you, but |
| 추정 | seems to, It looks like |
| 약화 | not quite, a bit |
| 과거로 물리기 | I was wondering if |
| 단계 올리기 | Could I speak to a manager? |`,
  read: { title: '항의 메일: 두 번 청구된 헬스장 회비', intro: '읽기 전에: 가상의 메일이에요. 사실, 날짜, 원하는 조치, 완곡 표현을 찾아보세요.', lines: `Dear Customer Service,|고객 서비스 담당자께,
I'm writing about a problem with my membership fee for October.|10월 회비 문제로 메일을 씁니다.
It looks like I was charged twice, on October 1 and again on October 3.|10월 1일과 3일에 두 번 청구된 것 같습니다.
Each payment was 45 dollars.|각 결제액은 45달러였습니다.
I called your front desk on October 5, and I was told that the money would be returned within a week.|10월 5일에 안내 데스크에 전화했더니 일주일 안에 돌려주겠다고 했습니다.
It has now been three weeks, and I'm afraid I haven't received anything.|이제 3주가 지났는데 유감스럽게도 아무것도 받지 못했습니다.
I've attached a copy of my bank statement.|은행 거래 내역 사본을 첨부합니다.
I'd appreciate it if you could refund the 45 dollars by November 3.|11월 3일까지 45달러를 환불해 주시면 감사하겠습니다.
Could you also confirm that this won't happen again next month?|다음 달에는 이런 일이 없다는 것도 확인해 주시겠어요?
I've been happy with your gym so far, and I hope we can solve this quickly.|지금까지 헬스장에는 만족해 왔으니 빨리 해결되기를 바랍니다.`, qs: `문제는 무엇인가요?|회비가 두 번 청구됨|회비가 올랐음|헬스장이 문을 닫음|예약이 취소됨 >> I was charged twice.
10월 5일에 들은 답은?|일주일 안에 돌려주겠다|환불은 안 된다|다음 달 회비에서 빼겠다|3주 걸린다 >> the money would be returned within a week.
글쓴이가 원하는 조치는?|11월 3일까지 45달러 환불|회원 탈퇴|90달러 환불|책임자 방문 >> refund the 45 dollars by November 3.` },
  gate: { qs: `인터넷 기사가 두 번 오지 않았어요. 전화의 첫마디로 알맞은 것은?|I'm afraid there's a problem. The technician didn't show up twice.|You people are useless. Fix it.|I want to complain you because not coming.|There is afraid a problem of technician twice not. >> 완충어 뒤에 사실을 분명히 말해요.
"그때마다 하루 휴가를 냈어요."는?|I took a day off each time.|I have taken a day rest every times.|I was taken off a day each time.|I took off a holiday from each times of. >> take a day off는 '하루 쉬다'예요.
보상을 완곡하게 요청하는 말은?|I'd appreciate it if you could take something off my first bill.|Give me a discount or else.|I'd appreciate if you take off my first bill all.|I'm wanting that you discount me. >> I'd appreciate it if you could ~예요.
상담원이 "그냥 다시 예약하세요."라고 해요. 단계를 올리는 말은?|I understand, but this is the second time. Could I speak to a manager?|OK, whatever you say.|I don't understand English. Bye.|I understand, but can I to speak manager? >> 이해를 표한 뒤 반복된 사실과 요청을 말해요.
"오전 시간대로 확실히 잡아 주실 수 있을까 해서요."는?|I was wondering if you could guarantee a morning visit.|I was wondering if could you guarantee a morning visit.|I wondered you guarantee morning to visit.|I was wonder if you could to guarantee a morning visit. >> if 뒤는 주어 + 동사 순서예요.` },
});

U.fill('en', 'S3-12', {
  meet: { scene: '친구가 보여 준 사진 한 장을 두고 둘이 추리해요.', lines: `A: Look at this photo. What do you think is going on?|이 사진 봐. 무슨 상황 같아?
B: Well, everyone's holding flowers, so it must be some kind of celebration.|음, 다들 꽃을 들고 있으니 무슨 축하 자리가 틀림없어.
A: A wedding?|결혼식?
B: It can't be a wedding. Look, she's wearing a black gown.|결혼식일 리는 없어. 봐, 검은 가운을 입었잖아.
A: Oh, then it might be a graduation.|아, 그럼 졸업식일 수도 있겠다.
B: I think so. The older couple must be her parents.|그런 것 같아. 나이 든 두 분은 부모님이겠지.
A: The man on the left looks a bit sad.|왼쪽 남자는 좀 슬퍼 보여.
B: He may be tired, or he might have something in his eye.|피곤한 걸 수도 있고, 눈에 뭐가 들어갔을지도 몰라.
A: You can see snow falling behind them.|뒤에 눈 내리는 것도 보여.
B: So it was probably taken in February.|그럼 아마 2월에 찍었겠네.` },
  vocab: `guess|추측하다|Can you guess where this is?|여기가 어딘지 맞혀 볼래?
clue|단서|The sign gives us a clue.|간판이 단서가 돼.
evidence|증거|There isn't much evidence.|증거가 별로 없어.
obviously|분명히|She is obviously happy.|그녀는 분명히 기뻐.
probably|아마|It's probably a birthday.|아마 생일일 거야.
likely|~일 것 같은|They're likely to be family.|가족일 가능성이 높아.
impression|인상|I get the impression that he's nervous.|그는 긴장한 것 같은 인상이야.
expression|표정|Look at her expression.|저 표정 좀 봐.
background|배경|There are mountains in the background.|배경에 산이 있어.
foreground|앞쪽, 전경|A dog is sleeping in the foreground.|앞쪽에 개가 자고 있어.
costume|의상|He might be wearing a costume.|무대 의상을 입은 건지도 몰라.
ceremony|의식, 식|This must be a ceremony.|이건 무슨 식이 틀림없어.
rehearsal|예행연습|It could be a rehearsal.|예행연습일 수도 있어.
work something out|추리해 알아내다|Let's work it out.|같이 알아내 보자.
judging by|~로 판단하건대|Judging by their clothes, it's winter.|옷차림으로 보면 겨울이야.
there's no way|절대 ~일 리 없다|There's no way it's summer.|여름일 리가 없어.
be about to|막 ~하려는 참이다|He looks like he's about to speak.|그는 막 말하려는 것 같아.
I bet|틀림없이 ~일걸|I bet they've just won.|방금 이긴 게 틀림없어.`,
  read: { title: '추리 놀이: 빈 식탁의 사진', intro: '읽기 전에: 가상의 사진을 설명한 새 글이에요. 단서와 추측의 확신 정도를 짝지어 보세요.', lines: `In this photo, there is a kitchen table with four chairs.|이 사진에는 의자 네 개가 딸린 식탁이 있다.
One chair has fallen over.|의자 하나가 넘어져 있다.
There are candles on a cake, and they are still smoking.|케이크 위에 초가 있고 아직 연기가 난다.
So someone must have blown them out a moment ago.|그러니 누군가 조금 전에 불어 끈 것이 틀림없다.
Four glasses are full.|잔 네 개는 가득 차 있다.
The people can't have finished their meal.|사람들이 식사를 마쳤을 리는 없다.
The back door is wide open.|뒷문이 활짝 열려 있다.
They might have run outside to see something.|무언가를 보러 밖으로 뛰어나갔을 수도 있다.
It can't be anything scary, because a camera was left on the table with a smiling face on its screen.|무서운 일일 리는 없다. 식탁에 놓인 카메라 화면에 웃는 얼굴이 있기 때문이다.
My guess is that the first snow has just started.|내 추측은 첫눈이 막 내리기 시작했다는 것이다.`, qs: `초를 방금 껐다고 보는 단서는?|아직 연기가 남|케이크가 큼|잔이 가득 참|문이 열림 >> they are still smoking.
식사를 마치지 않았다고 보는 근거는?|잔이 가득 차 있음|의자가 네 개임|카메라가 있음|초가 케이크에 있음 >> Four glasses are full.
글쓴이의 마지막 추측은?|첫눈이 막 내리기 시작함|불이 남|손님이 화가 남|개가 도망감 >> My guess is that the first snow has just started.` },
  gate: { qs: `옆집에서 생일 노래가 들려요. 가장 알맞은 추측은?|Someone must be having a birthday party.|Someone can't be having a birthday party.|Someone must to have a birthday party.|Someone must being have a birthday party. >> 강한 근거가 있으면 must be -ing예요.
망치 소리가 들리지만 확실하지 않아요.|They might be putting up a shelf.|They might putting up a shelf.|They might be put up a shelf.|They must not to put up a shelf. >> 약한 추측은 might be -ing예요.
옆집 사람이 휴가 중이에요. "그 사람일 리 없어."는?|It can't be him. He's on vacation.|It mustn't be him. He's on vacation.|It might not to be him. He's on vacation.|It can't him be. He's on vacation. >> '~일 리 없다'는 can't be예요.
"누가 계단을 뛰어 올라가는 소리가 들려."는?|I can hear someone running up the stairs.|I can hear someone to run up the stairs.|I can hear someone ran up the stairs.|I can hear that someone to running up stairs. >> hear + 사람 + -ing예요.
어젯밤 큰 소리에 대해 "뭔가 떨어뜨린 게 분명해."는?|They must have dropped something.|They must dropped something.|They must have drop something.|They must had dropped something. >> 과거의 추측은 must have p.p.예요.` },
});

U.fill('en', 'S3-13', {
  meet: { scene: '오랜만에 만난 친구 둘이 편한 말투로 근황을 나눠요.', lines: `A: Hey, what have you been up to?|야, 요즘 뭐 하고 지냈어?
B: Not much. Oh, I ran into Kevin the other day.|별거 없어. 아, 얼마 전에 케빈이랑 마주쳤어.
A: No way! Is he still working out every morning?|정말? 걔 아직도 아침마다 운동해?
B: He gave that up. He's taken up cooking instead.|그건 그만뒀대. 대신 요리를 시작했더라.
A: Ha! And how did your move go?|하! 이사는 어떻게 됐어?
B: We had to put it off. The landlord let us down.|미뤄야 했어. 집주인이 약속을 어겼거든.
A: That's rough. Did you sort it out?|힘들었겠다. 해결은 했어?
B: Yeah, we ended up finding a better place.|응, 결국 더 좋은 데를 찾았어.
A: Nice. Let me know if you need help. I'll drop by.|잘됐다. 도움 필요하면 말해. 들를게.
B: Thanks. I might take you up on that.|고마워. 그 말 진짜로 받아들일 수도 있어.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **I ran into an old friend.** — 옛 친구랑 마주쳤어.
- **We had to put it off.** — 그거 미뤄야 했어.
- **Can you drop me off?** — 나 좀 내려 줄래?

구동사는 동사에 up, off 같은 작은 말이 붙은 덩어리예요. 편한 대화에서는 한 단어 동사보다 구동사를 훨씬 자주 써요. 이번에는 **뜻 짐작하기와 목적어 자리**를 확실히 해요.

## 한국어와 비교
한국어는 '미루다, 그만두다'처럼 한 낱말이에요. 영어의 put off를 put(놓다) + off로 나눠 해석하면 뜻이 안 나와요. **두 단어를 한 낱말로** 외우세요. 또 한국어는 목적어가 늘 동사 앞이지만, 영어 구동사는 목적어가 **가운데**에 오기도 해요.

## 규칙 1: 나뉘는 구동사
- 명사는 가운데도, 뒤도 돼요: **turn the music down / turn down the music**
- 대명사는 **반드시 가운데**: **turn it down** (✗ turn down it)
- put off, pick up, figure out, call off, drop off, give up

## 규칙 2: 안 나뉘는 구동사
- 목적어가 늘 뒤: **look after him**, **run into her**, **get over it**
- 세 단어 덩어리: **put up with it**, **get along with them**, **look forward to it**

## 규칙 3: 목적어가 없는 구동사
- **show up** 나타나다, **hang out** 어울려 놀다, **break down** 고장 나다
- We hung out all night. Kevin didn't show up.

## 규칙 4: 작은 말로 뜻 짐작하기
| 작은 말 | 느낌 | 예 |
| up | 끝까지, 늘어남 | use up, speed up |
| off | 떨어짐, 중단 | take off, call off |
| out | 밖으로, 드러남 | find out, hand out |
| on | 계속 | carry on, keep on |
- 짐작은 도움일 뿐이에요. 예문으로 확인하세요.

## 자주 하는 실수
- ✗ I'll pick up you. → ✓ I'll **pick you up**.
- ✗ I ran him into. → ✓ I **ran into him**.
- ✗ We put off to go. → ✓ We put off **going**.
- ✗ 격식 메일에 What have you been up to? → 친한 사이의 말투예요.

## 확인 문제
?? "그거 취소했어."를 call off로 하면? :: We called it off.
?? "개를 돌보다"는 look after it일까요, look it after일까요? :: look after it. 안 나뉘는 동사예요.

## 요약
| 종류 | 대명사 자리 | 예 |
| 나뉨 | 가운데 | put it off |
| 안 나뉨 | 뒤 | run into him |
| 세 단어 | 뒤 | put up with it |
| 목적어 없음 | — | show up |`,
  read: { title: '친구에게 보낸 근황 메시지', intro: '읽기 전에: 가상의 편한 메시지예요. 구동사에 밑줄을 긋고 목적어의 자리를 확인해 보세요.', lines: `Hey Sam, sorry I haven't got back to you.|샘, 답장 못 해서 미안.
Things have been crazy.|정신이 하나도 없었어.
My car broke down on the highway last Monday.|지난 월요일에 고속도로에서 차가 퍼졌어.
I had to call my brother to pick me up.|형한테 데리러 오라고 전화해야 했어.
Then I came down with a cold, so I called off my trip.|그러고는 감기에 걸려서 여행을 취소했어.
I was pretty bummed, but it turned out to be a good thing.|꽤 속상했는데, 알고 보니 잘된 일이었어.
A huge storm showed up that weekend.|그 주말에 엄청난 폭풍이 왔거든.
Anyway, I've finally caught up on my sleep.|아무튼 드디어 밀린 잠을 다 잤어.
I've also taken up the guitar, if you can believe it.|그리고 믿기 어렵겠지만 기타도 시작했어.
Let's hang out soon. I'll fill you in on everything.|곧 놀자. 다 얘기해 줄게.`, qs: `지난 월요일에 생긴 일은?|차가 고장 남|감기에 걸림|여행을 감|기타를 삼 >> My car broke down.
여행은 어떻게 됐나요?|취소함|미룸|다녀옴|형이 대신 감 >> I called off my trip.
최근에 새로 시작한 것은?|기타|요리|운동|그림 >> I've also taken up the guitar.` },
  gate: { qs: `친구: "Can you help me out with my move on Sunday?" 무슨 부탁인가요?|일요일 이사를 도와 달라|일요일에 이사 나가 달라|일요일 약속을 미뤄 달라|일요일에 밖에서 놀자 >> help someone out은 '거들어 주다'예요.
흔쾌히 수락하는 편한 대답은?|Sure, count me in.|Sure, count me out.|Sure, I'll put you off.|Sure, I gave up. >> count me in은 '나도 끼워 줘'예요.
친구가 "Can you pick up the boxes?"라고 해요. it 대신 them으로 답하면?|Sure, I'll pick them up on the way.|Sure, I'll pick up them on the way.|Sure, I'll them pick up on the way.|Sure, I'll pick on them up the way. >> 대명사는 동사와 up 사이예요.
"9시쯤 잠깐 들를게."는?|I'll drop by around nine.|I'll drop off by nine around.|I'll drop out around nine.|I'll drop down nine. >> drop by는 '잠깐 들르다'예요.
"비 때문에 이사를 미뤄야 할 수도 있어."는?|We might have to put it off because of the rain.|We might have to put off it because of the rain.|We might have to put it out because of the rain.|We might must put it off because the rain. >> put off는 '미루다', 대명사는 가운데예요.` },
});

U.fill('en', 'S3-14', {
  gate: { qs: `룸메이트에게 설거지 문제를 부드럽게 꺼내는 말은?|Can we talk about the dishes? I've been a bit stressed about them.|You never wash anything. You're so lazy.|I wish you don't live here.|Dishes! Now! >> 사람을 탓하지 않고 내 느낌을 말해요.
"네가 음악을 좀 줄여 주면 좋겠어."는?|I wish you would turn your music down.|I wish you turn your music down.|I wish you will turn down your music.|I wish you to turn down your music. >> 상대의 행동이 바뀌길 바랄 때는 wish + would예요.
"그렇게 말하지 말걸."은?|I wish I hadn't said that.|I wish I didn't have say that.|I wish I haven't said that.|I wish I wouldn't say that yesterday. >> 지난 일의 후회는 wish + had p.p.예요.
진심 어린 사과는?|I'm sorry I snapped at you. It wasn't fair.|I'm sorry you got angry for nothing.|Sorry, but it was your fault.|I'm sorry if you are too sensitive. >> 내 행동을 인정하고 탓을 붙이지 않아요.
화해하며 규칙을 제안하는 말은?|Why don't we take turns from now on?|Why don't we to take turns from now?|Why you don't taking turns?|Why not we taking turns since now on? >> Why don't we + 동사원형이에요.` },
});

U.fill('en', 'S3-15', {
  gate: { qs: `동아리 소개를 시작하는 말은?|Today I'm going to talk about what our club does.|Today I'm going to talking about our club.|I will talk about of our club today.|Today is talking about our club by me. >> talk about + 명사, about을 한 번만 써요.
구조를 미리 알려 주는 말은?|First, I'll explain what we do, and then I'll show some photos.|First, I explaining what we do, then photos showing will.|At first, I'll explain about that we do.|Firstly of all, what we do is explain by me. >> First, ... and then ...으로 순서를 보여요.
다음 부분으로 넘어가는 말은?|Moving on, let's look at our weekly schedule.|Move to on, let's looking our schedule.|To sum up, let's begin our schedule.|By the way off, schedule is looked. >> Moving on은 '다음으로'예요.
마무리하며 질문을 받는 말은?|To sum up, we meet, learn and have fun. Any questions?|To begin with, that's all. No questions.|In sum of, do you question?|Finally up, ask me anything did? >> To sum up으로 정리한 뒤 질문을 받아요.
신입: "How much is the fee?" 답을 모를 때는?|That's a good question. Let me check and get back to you.|I don't know. Next.|You shouldn't ask that.|I will checking and back you. >> 확인해서 알려 주겠다고 하면 돼요.` },
});

U.fill('en', 'S3-16', {
  meet: { scene: '드라마풍의 가상 장면. 늦은 밤 사무실에 남은 두 동료가 빠르게 말해요. 적힌 모양 그대로 들리는 연습이에요.', lines: `A: Hey. You still here? Whatcha doin'?|야. 아직 있었어? 뭐 해?
B: Tryna finish this report. I gotta send it tonight.|이 보고서 끝내려고. 오늘 밤에 보내야 해.
A: C'mon, it's almost ten. Wanna grab a bite?|에이, 거의 10시야. 뭐 좀 먹을래?
B: I dunno. I've got a lotta stuff left.|몰라. 남은 게 많아.
A: You're gonna pass out if you don't eat.|안 먹으면 너 쓰러져.
B: Yeah, I'm kinda starving.|하긴, 좀 배고파 죽겠어.
A: Lemme help. Whaddaya need?|내가 도와줄게. 뭐가 필요해?
B: Could ya check the numbers on page four?|4쪽 숫자 좀 확인해 줄래?
A: Sure. Then we're outta here.|그럼. 그러고 나가자.
B: Deal. But you're buyin'.|좋아. 대신 네가 사.` },
  vocab: `gonna|going to의 구어 발음 표기|I'm gonna call her.|그녀에게 전화할 거야.
wanna|want to의 구어 발음 표기|Do you wanna come?|같이 갈래?
gotta|(have) got to, ~해야 해|I gotta go.|가 봐야 해.
hafta|have to의 구어 발음 표기|I hafta work tomorrow.|내일 일해야 해.
lemme|let me의 구어 발음 표기|Lemme see.|어디 봐.
gimme|give me의 구어 발음 표기|Gimme a second.|잠깐만.
kinda|kind of, 좀|It's kinda cold.|좀 춥네.
sorta|sort of, 어느 정도|I sorta like it.|약간 마음에 들어.
dunno|don't know의 구어 발음 표기|I dunno why.|왜인지 몰라.
a lotta|a lot of의 구어 발음 표기|That's a lotta food.|음식이 엄청 많네.
outta|out of의 구어 발음 표기|Get outta here!|에이, 말도 안 돼!
whatcha|what are you / what have you의 구어 발음|Whatcha doing?|뭐 해?
grab a bite|간단히 뭘 먹다|Let's grab a bite.|뭐 좀 먹자.
hang on|잠깐 기다리다|Hang on a sec.|잠깐만.
no biggie|별일 아니야|It's no biggie.|별거 아니야.
my bad|내 잘못이야|Oh, my bad.|아, 내 실수야.
for real|진짜로|Are you for real?|진심이야?
call it a day|그날 일을 마치다|Let's call it a day.|오늘은 여기까지 하자.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **What do you wanna do?** [워르야 워너 두] — 뭐 하고 싶어?
- **I'm gonna head out.** — 나 이제 나갈게.
- **Lemme think about it.** — 생각 좀 해 볼게.

앞에서 연음과 미국식 T를 배웠어요. 이번에는 빠른 대화에서 **단어가 줄어드는 방식**을 익혀요. 목표는 흉내보다 **알아듣고 원래 형태로 되돌리기**예요.

## 한국어와 비교
한국어도 '뭐 하는 거야'가 "뭐 하는 겨, 머해"처럼 줄어요. 영어는 **약한 단어(to, of, you, have, do)**가 특히 심하게 줄어요. 뜻의 중심 낱말은 또렷하게 남으니, 그 낱말을 붙잡고 사이를 채우면 돼요.

## 규칙 1: to가 붙어 버려요
| 원래 | 들리는 모양 |
| going to + 동사 | gonna |
| want to | wanna |
| got to | gotta |
| have to | hafta |
| trying to | tryna |
- going to + **장소**는 gonna가 되지 않아요: I'm going to Seoul. (✗ gonna Seoul)

## 규칙 2: of, me가 붙어 버려요
- kind of → **kinda**, a lot of → **a lotta**, out of → **outta**
- let me → **lemme**, give me → **gimme**

## 규칙 3: you가 섞여요
- did you → **didja**, would you → **wouldja**, could you → **couldja** / could ya
- what do you → **whaddaya**, what are you → **whatcha**
- don't you → **doncha**, got you → **gotcha**

## 규칙 4: 약형과 빠지는 소리
- 약형: to [터], for [퍼], of [어], and [언], him [임], them [음]
- should have → **shoulda**, could have → **coulda** (✗ should of)
- h 빠짐: tell **him** → [텔임]
- ing의 g: doing → **doin'**

## 언제 쓰나
gonna, wanna 같은 표기는 대사, 노랫말, 친한 사이 문자에서만 써요. **시험, 업무 메일에는 원래 형태**로 쓰세요. 말할 때 억지로 줄이지 않아도 충분히 자연스러워요.

## 자주 하는 실수
- ✗ He wanna go. → ✓ He **wants to** go. (wants to는 wanna로 쓰지 않아요)
- ✗ I'm wanna eat. → ✓ I **wanna** eat.
- ✗ I gonna go. → ✓ I**'m** gonna go.

## 확인 문제
?? "Lemme ask him."을 원래대로 쓰면? :: Let me ask him.
?? "Whatcha got?"은 무슨 뜻일까요? :: What have you got? (뭐 있어?)

## 요약
| 무리 | 예 |
| to | gonna, wanna, gotta, hafta |
| of·me | kinda, outta, lemme, gimme |
| you | didja, whaddaya, gotcha |
| have | shoulda, coulda |`,
  listen: { scene: '주말 아침, 친구가 남긴 빠른 음성 메시지. 뭉개진 부분을 원래 형태로 되돌려 보세요.', lines: `Hey, it's me. Whatcha up to today?|야, 나야. 오늘 뭐 해?
We're gonna head down to the river around noon.|우리 정오쯤 강가에 내려갈 거야.
Jenny's bringin' a lotta food, so don't worry about lunch.|제니가 음식을 잔뜩 가져오니까 점심은 걱정 마.
But we kinda need another chair.|그런데 의자가 하나 더 필요할 것 같아.
Couldja bring that green one?|그 초록색 의자 가져올 수 있어?
Oh, and you gotta wear sunscreen. It's gonna be hot.|아, 선크림 꼭 발라. 더울 거야.
I dunno if Mark's comin'.|마크가 올지는 모르겠어.
He said he hasta work till three.|3시까지 일해야 한대.
Anyway, gimme a call when you wake up.|아무튼 일어나면 전화 줘.`, qs: `모이는 곳과 시간은?|정오쯤 강가|3시에 공원|아침에 집|저녁에 식당 >> head down to the river around noon.
듣는 사람이 가져와야 하는 것은?|초록색 의자|점심|선크림 여러 개|음료 >> Couldja bring that green one?
마크는 왜 확실하지 않나요?|3시까지 일해야 해서|아파서|의자가 없어서|길을 몰라서 >> he hasta work till three.
Couldja의 원래 형태는?|Could you|Could he|Could I have|Couldn't you >> could + you가 섞인 소리예요.` },
  read: { title: '언어 학습 블로그: 왜 드라마는 안 들릴까', intro: '읽기 전에: 가상의 학습자가 쓴 블로그 글이에요. 듣기가 어려운 이유와 연습법을 찾아보세요.', lines: `When I started watching American dramas, I could read the subtitles, but I couldn't hear the words.|미국 드라마를 보기 시작했을 때 자막은 읽혔지만 말은 들리지 않았다.
I knew "What do you want to do?" perfectly well on paper.|"What do you want to do?"는 글로는 완벽히 알고 있었다.
On screen, it sounded like one long strange word: "Whaddaya wanna do?"|화면에서는 이상하고 긴 한 단어처럼 들렸다. "Whaddaya wanna do?"
The problem wasn't my vocabulary.|문제는 어휘가 아니었다.
It was that I expected every word to be pronounced clearly.|모든 단어가 또렷이 발음될 거라고 기대한 것이 문제였다.
So I chose one short scene and listened to it ten times.|그래서 짧은 장면 하나를 골라 열 번 들었다.
First, I wrote down what I heard.|먼저 들리는 대로 받아 적었다.
Then I compared it with the script and changed it into full forms.|그다음 대본과 비교하고 원래 형태로 바꿨다.
Finally, I spoke along with the actors.|마지막으로 배우를 따라 함께 말했다.
After a month, I still missed things, but the sounds had stopped being noise.|한 달 뒤에도 놓치는 것은 있었지만, 소리가 더는 소음이 아니었다.`, qs: `글쓴이가 처음에 겪은 문제는?|글은 알지만 말이 안 들림|단어를 전혀 모름|자막이 없었음|배우가 너무 작게 말함 >> I could read the subtitles, but I couldn't hear the words.
글쓴이가 말한 원인은?|모든 단어가 또렷할 거라 기대함|어휘 부족|문법을 모름|영상의 음질 >> I expected every word to be pronounced clearly.
연습의 마지막 단계는?|배우를 따라 말하기|받아 적기|대본과 비교하기|장면 고르기 >> Finally, I spoke along with the actors.` },
  gate: { qs: `처음 만난 빠른 대화: "Whaddaya say we get outta here?"의 뜻은?|우리 여기서 나가는 게 어때?|너 여기서 뭐라고 했어?|우리 여기 왜 들어왔어?|너 나 내보낼 거야? >> What do you say we ...?는 '~하는 게 어때?'예요.
"Didja eat yet?"을 원래 형태로 쓰면?|Did you eat yet?|Did I eat yet?|Do you eat yet?|Did he ate yet? >> did + you가 섞인 소리예요.
"I shoulda called."의 원래 형태는?|I should have called.|I should of called.|I should had called.|I shall call. >> shoulda는 should have예요.
gonna로 줄일 수 없는 것은?|I'm going to the bank.|I'm going to study.|It's going to rain.|We're going to be late. >> 뒤가 장소(명사)면 gonna가 되지 않아요.
친구: "Wanna grab a bite?" 바빠서 거절하면?|I'd love to, but I gotta finish this.|Yeah, I'm biting it.|No, I don't wanna bite you.|I'd love, but I gotta to finishing. >> 뭘 좀 먹자는 말이에요. gotta + 동사원형이에요.` },
});
