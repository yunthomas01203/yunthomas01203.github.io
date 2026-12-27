// en S0 — 새로 쓴 부분 (need + gate)
U.fill('en', 'S0-01', {
  meet: { scene: '치과 접수대. 직원이 처음 온 환자의 이름을 물어보고 한 글자씩 받아 적어요.', lines: `A: Hi. What's your name, please?|안녕하세요. 성함이 어떻게 되세요?
B: My name is Jiho Kwon.|제 이름은 권지호예요.
A: Sorry, how do you spell your last name?|죄송한데, 성은 철자가 어떻게 되나요?
B: K-W-O-N. Kwon.|케이-더블유-오-엔. 권이에요.
A: K-W-O-N. And your first name?|케이-더블유-오-엔. 그럼 이름은요?
B: J-I-H-O. Capital J.|제이-아이-에이치-오. 대문자 J예요.
A: Is that G or J?|G인가요, J인가요?
B: J, as in "Japan."|Japan 할 때의 J예요.
A: Great. Thank you, Jiho.|좋아요. 고맙습니다, 지호 씨.` },
  read: { title: '수업 명단과 이름표', intro: '읽기 전에: 가상의 영어 수업 안내예요. 각 사람의 이름 철자와 대문자를 살펴보세요.', lines: `Hello! This is our class list.|안녕하세요! 우리 반 명단이에요.
My name is Sara Lee.|제 이름은 세라 리예요.
My first name is S-A-R-A.|제 이름의 철자는 S-A-R-A예요.
There is no H in my name.|제 이름에는 H가 없어요.
His name is Ben Park.|그의 이름은 벤 박이에요.
You spell it B-E-N.|철자는 B-E-N이에요.
Her name is Anna Cho.|그녀의 이름은 애나 조예요.
Anna has two N's.|Anna에는 N이 두 개 있어요.
Please write your name on your name tag.|이름표에 자기 이름을 써 주세요.
Start your name with a capital letter.|이름은 대문자로 시작하세요.`, qs: `Sara의 이름 철자로 맞는 것은?|S-A-R-A|S-A-R-A-H|S-E-R-A|C-A-R-A >> There is no H in my name. 이라고 했어요.
N이 두 번 들어가는 이름은?|Anna|Ben|Sara|Park >> Anna has two N's. 라고 했어요.
이름표에 이름을 바르게 쓴 것은?|Ben Park|ben park|ben Park|Ben park >> 이름과 성은 모두 대문자로 시작해요.` },
  gate: { qs: `식당에 전화로 예약해요. 직원이 "Can you spell your name, please?"라고 물었어요. 무슨 뜻일까요?|이름 철자를 불러 주세요|이름을 더 크게 말해 주세요|전화번호를 알려 주세요|몇 명인지 알려 주세요 >> spell은 철자를 한 글자씩 말한다는 뜻이에요.
직원이 자기 이름을 "G-I-A-N-N-A"라고 불러 줬어요. 받아 적으면?|Gianna|Jianna|Gienna|Gina >> G는 [지], J는 [제이]로 이름이 달라요. I는 [아이], A는 [에이]예요.
내 이름 '유리(Yuri)'를 불러 줄 때 첫 글자의 이름은?|[와이]|[유]|[이]|[아이] >> Y의 이름은 [와이]예요. [유]는 U의 이름이에요.
직원이 "Is that B as in boy, or V as in Victor?"라고 물었어요. 내 이름이 Bora라면?|B, as in boy.|V, as in Victor.|No, thank you.|My name is Victor. >> 헷갈리는 글자는 as in + 낱말로 확인해요.
"That's double L."은 무슨 뜻일까요?|L이 두 번 들어가요|L이 대문자예요|L이 없어요|L이 두 번째 글자예요 >> double L = LL이에요.` },
});

U.fill('en', 'S0-02', {
  meet: { scene: '처음 가 본 동네 거리. 친구 민아가 간판을 가리키며 읽어 보라고 해요.', lines: `A: Look at that sign. What does it say?|저 간판 좀 봐. 뭐라고 써 있어?
B: B-U-S. Is it "bus"?|비-유-에스. "bus"야?
A: Yes, it is. It's a bus stop.|응, 맞아. 버스 정류장이야.
B: And that red one? "P-E-T."|그럼 저 빨간 건? "P-E-T."
A: "Pet." It's a pet shop.|"pet"이야. 반려동물 가게야.
B: Is that a "hot dog" sign?|저건 "hot dog" 간판이야?
A: Yes! Hot dogs, ten dollars a box.|응! 핫도그 한 상자에 10달러래.
B: Ten? That's not bad.|10달러? 나쁘지 않네.
A: Let's sit and get one.|앉아서 하나 먹자.` },
  read: { title: '우리 동네 간판', intro: '읽기 전에: 가상의 거리 안내예요. a, e, i, o, u가 짧게 나는 단어를 소리 내어 읽어 보세요.', lines: `This is Jam Street.|여기는 잼 거리예요.
The bus stop is at the top.|버스 정류장은 위쪽에 있어요.
The red sign says "PET."|빨간 간판에는 "PET"이라고 써 있어요.
It is a pet shop.|반려동물 가게예요.
A big cat sits in the window.|큰 고양이가 창가에 앉아 있어요.
The sign next to it says "HAT."|그 옆 간판에는 "HAT"이라고 써 있어요.
You can get a hat or a bag there.|거기서는 모자나 가방을 살 수 있어요.
The last sign says "PUB."|마지막 간판에는 "PUB"이라고 써 있어요.
A pub is a kind of bar.|pub은 술집의 한 종류예요.
The pub has a big red pot by the door.|그 펍 문 옆에는 큰 빨간 화분이 있어요.`, qs: `모자를 사려면 어느 간판을 찾아야 하나요?|HAT|PET|PUB|BUS >> You can get a hat or a bag there. 앞의 간판이 HAT이에요.
창가에 있는 동물은?|고양이|개|돼지|닭 >> A big cat sits in the window.
"PET" 간판의 가게는 무엇을 하는 곳인가요?|반려동물 가게|술집|모자 가게|버스 정류장 >> It is a pet shop.` },
  gate: { qs: `처음 보는 거리에서 "MAP" 안내판을 봤어요. 무엇을 찾을 수 있을까요?|지도|모자|컵|펜 >> map은 지도예요. a는 [애]에 가깝게 나요.
짐을 넣을 상자를 파는 곳을 찾아요. 어느 간판일까요?|BOX|BUS|BED|BIG >> box는 상자예요.
"BED"를 바르게 읽은 것은?|[베드]|[비드]|[배드]|[버드] >> 짧은 e는 [에]예요. bad(나쁜)와 구별해요.
친구가 "It's a cup."이라고 했어요. 철자는?|c-u-p|c-a-p|c-o-p|c-u-b >> cup의 u는 [어]에 가까운 소리예요. cap은 모자예요.
"FISH AND CHIPS"처럼 i가 짧게 나는 단어는?|sit|kite|rice|time >> sit은 끝에 e가 없어 i가 짧게 나요.` },
});

U.fill('en', 'S0-03', {
  meet: { scene: '기념품 가게. 손님이 상품 이름을 잘못 들어 점원과 한 번 더 확인해요.', lines: `A: Can I see that kit?|저 세트 좀 볼 수 있을까요?
B: A kit, or a kite?|kit이요, kite요?
A: Sorry, a kite. The blue one.|아, kite요. 파란 거요.
B: Here you are. It's five dollars.|여기 있어요. 5달러예요.
A: And is this a cap or a cape?|그리고 이건 cap이에요, cape예요?
B: That's a cape. It goes on your back.|그건 cape(망토)예요. 등에 걸치는 거요.
A: Cute! I like the green one.|귀엽네요! 초록색이 좋아요.
B: Great. Take a seat. I'll wrap it.|좋아요. 잠깐 앉아 계세요. 포장해 드릴게요.` },
  listen: { scene: '캠핑 용품 가게의 안내 방송. 상품 이름의 모음 길이에 귀를 기울여 보세요.', lines: `Good morning, everyone.|여러분, 안녕하세요.
Today we have a big sale.|오늘은 큰 세일이 있어요.
Kites are five dollars.|연은 5달러예요.
Rain coats are on the left.|비옷은 왼쪽에 있어요.
Boats are at the back.|보트는 뒤쪽에 있어요.
Tape is free with every box.|상자를 하나 사면 테이프가 무료예요.
Please do not leave your bags.|가방을 두고 가지 마세요.
The sale ends at nine.|세일은 9시에 끝나요.
Have a nice day.|좋은 하루 보내세요.`, qs: `연(kite)은 얼마인가요?|5달러|9달러|1달러|15달러 >> Kites are five dollars.
비옷은 어디에 있나요?|왼쪽|뒤쪽|오른쪽|입구 >> Rain coats are on the left.
세일은 몇 시에 끝나나요?|9시|5시|1시|11시 >> The sale ends at nine.
무료로 주는 것은?|테이프|연|비옷|가방 >> Tape is free with every box. a가 [에이]로 길게 나요.` },
  read: { title: '호수 나들이 안내문', intro: '읽기 전에: 가상의 나들이 안내문이에요. 끝의 e와 모음 두 개가 긴 소리를 만드는 단어를 찾아보세요.', lines: `Come to Green Lake on Saturday.|토요일에 그린 호수로 오세요.
We can ride a boat or fly a kite.|보트를 타거나 연을 날릴 수 있어요.
The boat ride takes five minutes.|보트 타기는 5분 걸려요.
Please wear a warm coat.|따뜻한 외투를 입으세요.
It may rain in the afternoon.|오후에 비가 올 수도 있어요.
We will have cake and tea.|케이크와 차가 있을 거예요.
You can sit on the beach and read.|모래밭에 앉아 책을 읽을 수 있어요.
Leave your bikes by the gate.|자전거는 문 옆에 두세요.
See you at nine!|9시에 만나요!`, qs: `호수에서 할 수 있는 것이 아닌 것은?|수영|보트 타기|연 날리기|책 읽기 >> 수영 이야기는 없어요.
무엇을 입으라고 했나요?|따뜻한 외투|비옷|모자|수영복 >> Please wear a warm coat.
자전거는 어디에 두나요?|문 옆|호숫가|보트 안|나무 밑 >> Leave your bikes by the gate.` },
  gate: { qs: `상품표에 "PINE SOAP"이라고 써 있어요. pine의 i는 어떻게 읽을까요?|[아이]|[이]|[에]|[어] >> 모음 + 자음 + e라서 i가 이름 [아이]대로 나요.
직원이 "cape"라고 했어요. 맞는 철자는?|cape|cap|cop|cup >> 끝의 e가 a를 [에이]로 만들어요. cap은 모자예요.
"SHEEP"과 "SHIP" 중 배를 뜻하는 것은?|ship (짧게)|sheep (길게)|둘 다|둘 다 아니다 >> ship은 짧게, sheep(양)은 입술을 옆으로 당겨 길게 말해요.
모음 두 개가 만나 [오우] 소리가 나는 단어는?|soap|stop|son|sock >> oa는 첫 글자 o의 이름대로 [오우]로 나요.
"I said 'hat', not 'hate'."의 뜻은?|hate가 아니라 hat이라고 했어요|hat이 싫어요|모자를 미워해요|hat을 다시 말해 주세요 >> not으로 잘못 들은 말을 바로잡아요.` },
});

U.fill('en', 'S0-04', {
  meet: { scene: '작은 잡화점. 손님이 선풍기(fan)를 달라고 했는데 점원이 프라이팬(pan)을 가져와요.', lines: `A: Hi. Can I get a fan, please?|안녕하세요. 선풍기 하나 주세요.
B: A pan? Sure. Here you are.|프라이팬이요? 네. 여기 있어요.
A: Sorry, a fan, not a pan.|죄송해요, pan 말고 fan이요.
B: Oh, a fan! F as in "fish"?|아, fan이요! fish의 F죠?
A: Yes. And a vest, size small.|네. 그리고 조끼도요, 작은 사이즈로요.
B: V as in "van"? Not "best"?|van의 V죠? best가 아니라요?
A: V. A vest.|V요. 조끼(vest)요.
B: Got it. A fan and a vest.|알겠어요. 선풍기랑 조끼 하나씩이요.` },
  vocab: `pack|묶음, 팩|A pack of gum, please.|껌 한 통 주세요.
peel|(껍질을) 벗기다|Peel the orange.|오렌지 껍질을 벗기세요.
price|가격|What's the price?|가격이 얼마예요?
pill|알약|Take one pill.|알약 하나를 드세요.
fill|채우다|Fill the cup.|컵을 채우세요.
fine|괜찮은; 벌금|I'm fine, thanks.|괜찮아요, 고마워요.
coupon|할인권|I have a coupon.|할인권이 있어요.
boat|배, 보트|The boat is blue.|그 배는 파란색이에요.
vote|투표하다|Please vote today.|오늘 투표해 주세요.
ban|금지하다|They ban phones here.|여기서는 휴대전화를 금지해요.
van|승합차|The van is big.|그 승합차는 커요.
vest|조끼|This vest is warm.|이 조끼는 따뜻해요.
best|가장 좋은|This is the best one.|이게 가장 좋은 거예요.
a pair of|한 켤레, 한 벌|A pair of boots, please.|부츠 한 켤레 주세요.
F as in fish|fish의 F(철자 확인)|It's F as in fish.|fish의 F예요.
Here you are.|여기 있어요.|Here you are. Your bag.|여기 있어요. 손님 가방이에요.
Got it.|알겠어요.|Got it. Two fans.|알겠어요. 선풍기 두 대요.
for free|공짜로|The cup is for free.|그 컵은 공짜예요.`,
  listen: { scene: '벼룩시장 상인의 외침. p와 f, b와 v를 귀 기울여 들어 보세요.', lines: `Come and see!|와서 보세요!
We have fans for five dollars.|선풍기가 5달러예요.
We have pans for four dollars.|프라이팬은 4달러예요.
The vests are very warm.|조끼는 아주 따뜻해요.
The best bags are over here.|가장 좋은 가방은 이쪽에 있어요.
Buy a pair of boots and get a cap for free.|부츠 한 켤레를 사면 모자를 공짜로 드려요.
The van leaves at five.|승합차는 5시에 떠나요.
Please pay at the front.|계산은 앞에서 해 주세요.`, qs: `5달러짜리 물건은?|선풍기|프라이팬|조끼|부츠 >> fans for five dollars. pans는 4달러예요.
부츠를 사면 공짜로 주는 것은?|모자|가방|조끼|선풍기 >> get a cap for free.
"very warm"하다고 한 것은?|조끼|모자|부츠|가방 >> The vests are very warm.
계산은 어디에서 하나요?|앞쪽|승합차|뒤쪽|문 밖 >> Please pay at the front.` },
  read: { title: '온라인 가게 안내', intro: '읽기 전에: 가상의 가게 공지예요. 가격과 할인 조건을 찾아보세요.', lines: `Welcome to Fran's Shop.|프랜의 가게에 오신 것을 환영합니다.
We sell pens, pans and fans.|펜, 프라이팬, 선풍기를 팔아요.
The best fan is twenty dollars.|가장 좋은 선풍기는 20달러예요.
A pan is ten dollars.|프라이팬은 10달러예요.
We have blue vests and brown boots.|파란 조끼와 갈색 부츠가 있어요.
Each vest is very light.|조끼는 모두 아주 가벼워요.
Use the word "FIVE" as your coupon.|할인 코드로 "FIVE"를 쓰세요.
You get five dollars off.|5달러를 깎아 드려요.
Pay by phone or at the shop.|휴대전화나 가게에서 결제하세요.`, qs: `가장 좋은 선풍기의 원래 가격은?|20달러|10달러|5달러|15달러 >> The best fan is twenty dollars.
"FIVE"를 쓰면 어떻게 되나요?|5달러를 깎아 줘요|5개를 더 줘요|5일 안에 와요|5달러를 더 내요 >> You get five dollars off.
조끼는 어떻다고 했나요?|아주 가벼워요|아주 따뜻해요|아주 커요|아주 싸요 >> Each vest is very light.` },
  gate: { qs: `시끄러운 가게에서 조끼를 주문했는데 점원이 "Best?"라고 되물어요. 바로잡는 말은?|A vest, V as in "van."|A best, B as in "boy."|I am the best.|A vest is not good. >> V로 시작함을 as in으로 알려 주면 확실해요.
F와 V 소리를 낼 때 윗니는 어디에 두나요?|아랫입술에 살짝|혀끝에|윗입술에|입천장에 >> 윗니를 아랫입술에 얹고 바람을 내보내요. P, B는 두 입술을 붙였다 떼요.
"pill"과 "fill" 중 "컵을 채우다"에 쓰는 말은?|fill|pill|bill|vill >> fill은 채우다, pill은 알약이에요.
점원이 "A pan?"이라고 했어요. 선풍기를 원한다면?|Sorry, a fan, not a pan.|Yes, a pan.|Sorry, a pan, not a fan.|No, a van. >> 원하는 것 + not + 잘못 들은 것 순서예요.
"a pair of boots"는?|부츠 한 켤레|부츠 두 켤레|부츠 반 켤레|배 한 척 >> a pair of는 짝을 이루는 것 하나예요.` },
});

U.fill('en', 'S0-05', {
  meet: { scene: '발음 수업. 선생님이 l과 r, th와 s를 번갈아 들려주고 학생이 따라 해요.', lines: `A: Say "right" and "light" for me.|right와 light를 말해 보세요.
B: Right. Light.|right. light.
A: Good. Now, "sink" and "think."|좋아요. 이번엔 sink와 think예요.
B: Sink. Sink?|sink. sink?
A: Put your tongue between your teeth. Think.|혀를 이 사이에 살짝 내밀어요. think.
B: Think. I think so.|think. 그런 것 같아요.
A: Much better! Now "sip" and "ship."|훨씬 나아요! 이제 sip과 ship이에요.
B: Sip. Ship. Let me try again.|sip. ship. 다시 해 볼게요.` },
  vocab: `lake|호수|The lake is big.|그 호수는 커요.
all right|좋아요, 괜찮아요|All right, let's start.|좋아요, 시작합시다.
road|길, 도로|Walk on this road.|이 길로 걸으세요.
load|짐; 싣다|It's a big load.|짐이 많아요.
collect|모으다|I collect maps.|저는 지도를 모아요.
correct|맞는, 올바른|That's correct.|맞아요.
mouth|입|Open your mouth.|입을 벌리세요.
mouse|쥐; 마우스|The mouse is small.|그 쥐는 작아요.
thick|두꺼운|This book is thick.|이 책은 두꺼워요.
sick|아픈|I feel sick.|속이 안 좋아요.
sip|한 모금 마시다|Take a sip.|한 모금 마셔 보세요.
ship|(큰) 배|The ship is long.|그 배는 길어요.
zip|지퍼를 잠그다|Zip your bag.|가방 지퍼를 잠그세요.
Thank you very much.|정말 고맙습니다.|Thank you very much for your help.|도와주셔서 정말 고맙습니다.
I think so.|그런 것 같아요.|Is this right? I think so.|이게 맞아요? 그런 것 같아요.
Let me try again.|다시 해 볼게요.|Sorry, let me try again.|죄송해요, 다시 해 볼게요.
turn right|오른쪽으로 돌다|Turn right here.|여기서 오른쪽으로 도세요.
Much better!|훨씬 나아요!|Much better! Good job.|훨씬 나아요! 잘했어요.`,
  listen: { scene: '택시 기사와 손님의 통화. 길 이름의 r과 l을 구별해 들어 보세요.', lines: `Hello, this is your driver.|여보세요, 기사입니다.
Where are you now?|지금 어디 계세요?
I'm on Lake Road.|레이크 로드에 있어요.
L-A-K-E. Lake Road.|L-A-K-E요. 레이크 로드예요.
Is it near the bank?|은행 근처인가요?
Yes. Turn right at the bank.|네. 은행에서 오른쪽으로 도세요.
Then go to the third house.|그다음 세 번째 집으로 오세요.
It has a red door and a thick old tree.|빨간 문이 있고 굵고 오래된 나무가 있어요.
OK. I think I see it.|알겠어요. 보이는 것 같네요.`, qs: `손님이 있는 길은?|Lake Road|Rake Road|Lake Load|Late Road >> L-A-K-E라고 철자를 불러 줬어요.
은행에서 어느 쪽으로 도나요?|오른쪽|왼쪽|뒤쪽|그냥 직진 >> Turn right at the bank. light가 아니라 right예요.
몇 번째 집인가요?|세 번째|첫 번째|두 번째|네 번째 >> the third house. th 소리예요.
문 색깔은?|빨간색|초록색|흰색|파란색 >> It has a red door.` },
  read: { title: '발음 연습 일기', intro: '읽기 전에: 가상의 학습 일기예요. l/r, th/s, sh/z가 든 단어를 소리 내어 읽어 보세요.', lines: `This week I practice hard sounds.|이번 주에 저는 어려운 소리를 연습해요.
On Monday, I say "right" and "light."|월요일에는 right와 light를 말해요.
My teacher listens to my voice.|선생님이 제 목소리를 들어요.
On Tuesday, I say "think" and "sink."|화요일에는 think와 sink를 말해요.
I put my tongue between my teeth.|혀를 이 사이에 둬요.
On Wednesday, I say "she" and "see."|수요일에는 she와 see를 말해요.
I record my voice on my phone.|휴대전화에 제 목소리를 녹음해요.
Then I listen and try again.|그리고 듣고 다시 해 봐요.
It is not easy, but it is fun.|쉽지는 않지만 재미있어요.`, qs: `월요일에 연습한 짝은?|right와 light|think와 sink|she와 see|sip과 zip >> On Monday, I say "right" and "light."
th 소리를 낼 때 어떻게 하나요?|혀를 이 사이에 둬요|입술을 붙여요|혀를 목 뒤로 넘겨요|입을 다물어요 >> I put my tongue between my teeth.
무엇으로 녹음하나요?|휴대전화|노트북|라디오|카메라 >> I record my voice on my phone.` },
  gate: { qs: `택시 기사에게 "Rose Lane"을 말해야 해요. R을 낼 때 혀는?|입천장 어디에도 닿지 않게|윗니 뒤에 붙이기|이 사이에 내밀기|아랫입술에 대기 >> R은 혀끝이 닿지 않고, L은 윗니 뒤 잇몸에 닿아요.
"Lane"의 L을 낼 때 혀끝은?|윗니 뒤 잇몸에 닿는다|아무 데도 안 닿는다|이 사이로 나온다|아랫니 밑으로 내린다 >> L은 혀끝을 분명히 붙였다 떼요.
기사가 "Turn light?"라고 되물었어요. 오른쪽으로 가자면?|Turn right, not light.|Turn light, not right.|Turn left, please.|Light, please. >> 맞는 말 + not + 틀린 말로 바로잡아요.
"sick"과 "thick" 중 "몸이 안 좋다"는?|sick|thick|둘 다|둘 다 아니다 >> I feel sick. th는 혀를 내미는 소리, s는 안 내미는 소리예요.
"ship"의 첫소리에 가까운 것은?|[쉬]|[씨]|[찌]|[지] >> sh는 입술을 둥글게 내밀고 [쉬] 하고 바람을 내요.` },
});

U.fill('en', 'S0-06', {
  meet: { scene: '카페 앞. 친구가 길 안내를 하면서 street, desk 같은 말을 또박또박 연습시켜요.', lines: `A: The shop is on the next street.|가게는 다음 길에 있어.
B: The next su-teu-ree-teu?|다음 스-트-리-트?
A: No, "street." Just one beat.|아니, "street." 한 박자야.
B: Street. Next street.|street. next street.
A: Nice. Do you want a glass of milk?|좋아. 우유 한 잔 마실래?
B: Yes, please. And a plate of fries.|응, 부탁해. 감자튀김 한 접시도.
A: Sit at the desk by the window.|창가 책상에 앉아.
B: Desk. No "eu" at the end, right?|desk. 끝에 "으"는 안 붙이는 거지?
A: Right. That's great.|맞아. 아주 좋아.` },
  vocab: `spring|봄|Spring is here.|봄이 왔어요.
strong|힘센, 진한|This coffee is strong.|이 커피는 진해요.
glass|유리, 유리잔|A glass, please.|잔 하나 주세요.
plate|접시|The plate is hot.|접시가 뜨거워요.
brand|상표|I like this brand.|저는 이 상표를 좋아해요.
spoon|숟가락|I need a spoon.|숟가락이 필요해요.
next|다음의|The next bus is here.|다음 버스가 왔어요.
first|첫 번째의|This is my first class.|이게 제 첫 수업이에요.
left|왼쪽|Turn left.|왼쪽으로 도세요.
gift|선물|This is a gift.|이건 선물이에요.
milk shake|밀크셰이크|A milk shake, please.|밀크셰이크 하나 주세요.
ice cream|아이스크림|I like ice cream.|저는 아이스크림을 좋아해요.
a glass of milk|우유 한 잔|Can I have a glass of milk?|우유 한 잔 주시겠어요?
the next street|다음 길|Go to the next street.|다음 길로 가세요.
one more time|한 번 더|Say it one more time.|한 번 더 말해 보세요.
just a moment|잠깐만요|Just a moment, please.|잠깐만 기다려 주세요.`,
  sound: { note: `## 으를 끼워 넣지 않기
한국어는 자음 뒤에 모음이 있어야 말이 편해요. 그래서 street를 [스트리트] 다섯 박자로 말하기 쉽지만, 영어 street는 모음이 하나라서 **한 박자**예요.

## 첫소리 묶음: 자음을 이어서 미끄러지듯
- **str**eet: s를 길게 낸 채로 바로 t와 r로 넘어가요. 중간에 '으'가 끼면 안 돼요.
- **pl**ate, **gl**ass: p, g를 준비하면서 혀끝은 이미 L 자리에 둬요.
- **spr**ing: s, p, r를 한 번의 숨으로.

## 끝소리: 터뜨리지 말고 멈추기
- de**sk**, ne**xt**, mi**lk**: 마지막 자음은 입 모양만 만들고 살짝 끊어요. '데스크'가 아니라 [데스ㅋ]에 가까워요.
- next street처럼 t 뒤에 s가 오면 t는 거의 들리지 않아요: [넥스 스트릿].

## 한국어식 '으'가 뜻을 바꾸기도 해요
영어는 박자 수로 단어를 알아들어요. sport를 [스포-츠]처럼 세 박자로 말하면 듣는 사람은 더 긴 다른 단어를 찾게 돼요. 끝의 ch, sh, ge 뒤에도 [이]를 덧붙이지 않도록 조심하세요: lunch, fish, page는 모두 한 박자예요.

## 확인하는 법
손바닥으로 책상을 치며 박자를 세어 보세요. desk 1번, glass 1번, milk shake 2번, ice cream 2번이에요.`, lines: `Street.|거리.
Desk.|책상.
The next street.|다음 길.
A glass of milk.|우유 한 잔.
Spring is strong.|봄기운이 세요.
A plate of fries.|감자튀김 한 접시.
First desk, please.|첫 번째 책상으로 부탁해요.
I like milk shakes.|저는 밀크셰이크를 좋아해요.` },
  read: { title: '가게 안내판', intro: '읽기 전에: 가상의 작은 카페 안내판이에요. 자음이 두세 개 모인 단어를 한 박자로 읽어 보세요.', lines: `Welcome to Spring Street Cafe.|스프링 스트리트 카페에 오신 것을 환영합니다.
Please wait to be seated.|자리 안내를 기다려 주세요.
We have fresh bread and cold drinks.|갓 구운 빵과 시원한 음료가 있어요.
A glass of milk is two dollars.|우유 한 잔은 2달러예요.
Try our strawberry cake!|딸기 케이크를 드셔 보세요!
A plate of fries is six dollars.|감자튀김 한 접시는 6달러예요.
The desk at the front has free maps.|앞쪽 책상에 무료 지도가 있어요.
We close at ten.|10시에 문을 닫아요.
Thank you and see you next week.|감사합니다. 다음 주에 봬요.`, qs: `우유 한 잔은 얼마인가요?|2달러|6달러|10달러|4달러 >> A glass of milk is two dollars.
무료 지도는 어디에 있나요?|앞쪽 책상|창가|접시 위|문밖 >> The desk at the front has free maps.
카페는 몇 시에 닫나요?|10시|2시|6시|9시 >> We close at ten.` },
  gate: { qs: `"street"는 몇 박자(음절)일까요?|1|2|3|5 >> 모음 소리가 하나라서 한 박자예요.
"next desk"를 말할 때 가장 좋은 방법은?|끝 자음에 '으'를 붙이지 않고 짧게 멈춘다|[넥스트 데스크]처럼 네 글자를 또박또박 말한다|t와 k를 강하게 터뜨린다|모음을 길게 늘인다 >> '으'를 넣으면 박자가 늘어 알아듣기 어려워요.
처음 듣는 상표 "Glint"는 몇 박자일까요?|1|2|3|4 >> gl과 nt는 자음 묶음이고 모음은 i 하나예요.
"ice cream"은 몇 박자일까요?|2|3|4|5 >> ice 1박자, cream 1박자예요.
"a glass of milk"에서 잘못 말하기 쉬운 것은?|글라스 오브 밀크처럼 '으'를 넣는 것|a를 짧게 말하는 것|milk를 작게 말하는 것|of를 약하게 말하는 것 >> of는 원래 약하게 [어v]로 말해요.` },
});

U.fill('en', 'S0-07', {
  meet: { scene: '단어 연습 시간. 친구가 어디를 세게 말해야 하는지 알려 줘요.', lines: `A: How do you say this word?|이 단어 어떻게 말해?
B: "PHO-to-graph." The first part is strong.|"PHOtograph"야. 첫 부분이 세.
A: PHOtograph. And "photography"?|PHOtograph. 그럼 "photography"는?
B: "pho-TOG-ra-phy." The strong part moves.|"phoTOGraphy"야. 센 곳이 옮겨 가.
A: Really? That's hard.|진짜? 어렵다.
B: The weak parts sound like "uh."|약한 부분은 "어"처럼 들려.
A: So "banana" is "buh-NAN-uh"?|그럼 "banana"는 "버-낸-어"야?
B: Yes! Now try "I want a cup of tea."|맞아! 이제 "I want a cup of tea."를 해 봐.
A: I want a CUP of TEA.|I want a CUP of TEA.` },
  vocab: `photograph|사진|This is an old photograph.|이건 오래된 사진이에요.
photography|사진 촬영|I like photography.|저는 사진 찍기를 좋아해요.
photographer|사진작가|He is a photographer.|그는 사진작가예요.
Japan|일본|I'm from Japan.|저는 일본에서 왔어요.
Japanese|일본의, 일본어|This is Japanese food.|이건 일본 음식이에요.
camera|카메라|My camera is new.|제 카메라는 새 거예요.
computer|컴퓨터|The computer is on.|컴퓨터가 켜져 있어요.
police|경찰|Call the police.|경찰을 부르세요.
open|열다, 열린|The door is open.|문이 열려 있어요.
tomorrow|내일|See you tomorrow.|내일 봐요.
dictionary|사전|I need a dictionary.|사전이 필요해요.
a cup of tea|차 한 잔|A cup of tea, please.|차 한 잔 주세요.
How do you say ...?|...는 어떻게 말해요?|How do you say this in English?|이건 영어로 어떻게 말해요?
the first part|첫 부분|Say the first part loudly.|첫 부분을 크게 말하세요.
sound like|...처럼 들리다|It sounds like "uh."|"어"처럼 들려요.
That's hard.|어렵네요.|That's hard, but I can try.|어렵지만 해 볼게요.`,
  read: { title: '사진 수업 안내', intro: '읽기 전에: 가상의 동아리 안내예요. 긴 단어에서 어디가 세게 들릴지 생각하며 읽어 보세요.', lines: `Do you like photography?|사진 찍기 좋아하세요?
Join our camera club.|카메라 동아리에 들어오세요.
We meet on Monday afternoon.|월요일 오후에 모여요.
Our teacher is a photographer.|선생님은 사진작가예요.
Bring a camera or a phone.|카메라나 휴대전화를 가져오세요.
We look at photographs together.|함께 사진을 봐요.
You can open your photos on our computer.|우리 컴퓨터로 사진을 열어 볼 수 있어요.
Then we talk about color and light.|그다음 색과 빛에 대해 이야기해요.
The first class is free.|첫 수업은 무료예요.`, qs: `동아리는 언제 모이나요?|월요일 오후|화요일 아침|토요일 저녁|일요일 낮 >> We meet on Monday afternoon.
선생님의 직업은?|사진작가|컴퓨터 기술자|경찰|요리사 >> Our teacher is a photographer.
무료인 것은?|첫 수업|카메라|모든 수업|사진 인화 >> The first class is free.` },
  gate: { qs: `"photograph"에서 센 곳은?|PHO-to-graph|pho-TO-graph|pho-to-GRAPH|모두 똑같이 >> photograph는 첫 음절이 세요.
"photography"에서 센 곳은?|pho-TOG-ra-phy|PHO-tog-ra-phy|pho-tog-RA-phy|pho-tog-ra-PHY >> 뒤에 -y가 붙으면서 강세가 옮겨 가요.
"banana"에서 첫 a는 어떻게 들릴까요?|약한 [어]|센 [애]|긴 [에이]|[아이] >> 약한 음절의 모음은 schwa [어]가 돼요.
처음 보는 긴 단어 "Ja-pa-NESE"에서 가장 센 곳은?|NESE|Ja|pa|모두 같다 >> -ese로 끝나는 말은 그 부분이 세요.
"I want a cup of tea."에서 세게 말할 단어는?|cup, tea|a, of|I, a|of만 >> 뜻을 담은 낱말을 세게, a와 of는 약하게 말해요.` },
});

U.fill('en', 'S0-08', {
  read: { title: '새 이웃에게 남긴 쪽지', intro: '읽기 전에: 가상의 인사 쪽지예요. 누가, 누구에게, 왜 썼는지 살펴보세요.', lines: `Hello!|안녕하세요!
I'm Mina.|저는 미나예요.
I am your new neighbor.|저는 새 이웃이에요.
I'm in room 3.|저는 3호에 있어요.
How are you?|잘 지내시죠?
This is a small cake for you.|당신께 드리는 작은 케이크예요.
I am a student.|저는 학생이에요.
I am busy in the morning, but I am free at night.|아침에는 바쁘지만 밤에는 한가해요.
Please say hi.|인사 건네 주세요.
Nice to meet you!|만나서 반가워요!
See you, Mina|또 봐요, 미나 드림`, qs: `미나는 누구인가요?|새 이웃|새 선생님|식당 직원|택시 기사 >> I am your new neighbor.
미나가 주는 것은?|작은 케이크|꽃|편지만|우유 >> This is a small cake for you.
미나가 한가한 때는?|밤|아침|항상|점심 >> I am free at night.` },
  gate: { qs: `아침에 직장 로비에서 처음 보는 사람을 만났어요. 먼저 할 말은?|Good morning! I'm Jiho.|Good night!|Bye, see you.|You're welcome. >> Good night은 밤에 헤어질 때 써요.
상대가 "How are you?"라고 했어요. 알맞은 대답은?|I'm good, thanks. How are you?|I'm a student.|Nice to meet you too, bye.|Yes, please. >> 짧게 답하고 되물으면 자연스러워요.
상대가 "Nice to meet you."라고 했어요. 알맞은 대답은?|Nice to meet you, too.|You're welcome.|No, thank you.|Good night. >> too는 '저도'예요.
대화를 마치고 일하러 갈 때 알맞은 말은?|See you!|Hello!|How are you?|Excuse me, I'm sorry to meet you. >> 헤어질 때는 Bye, See you를 써요.
상대가 "Thank you."라고 했어요. 알맞은 대답은?|You're welcome.|I'm good.|Nice to meet you.|Good morning. >> 고맙다는 말에는 You're welcome.` },
});

U.fill('en', 'S0-09', {
  meet: { scene: '병원 예약 창구. 직원이 전화번호, 예약 시간, 요금을 차례로 확인해요.', lines: `A: What's your phone number?|전화번호가 어떻게 되세요?
B: It's 555-0130.|555-0130이에요.
A: Five five five, oh one thirteen?|555-01-13이요?
B: No, thirty. Three oh.|아니요, 30이요. 3, 0.
A: Got it. Your visit is at seven thirty.|알겠습니다. 방문은 7시 30분이에요.
B: Seven thirty. How much is it?|7시 30분이요. 얼마예요?
A: It's fifteen dollars.|15달러입니다.
B: Fifteen or fifty?|15예요, 50이에요?
A: Fifteen. One five.|15요. 1, 5요.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **It's 555-0130.** — 번호는 555-0130이에요.
- **It's seven thirty.** — 7시 30분이에요.
- **It's fifteen dollars.** — 15달러예요.

숫자 낱말은 앞 과에서 배웠어요. 이번에는 그 숫자를 **전화번호·시간·가격**으로 읽고, 13과 30처럼 비슷한 수를 구별하는 법을 익혀요.

## 한국어와 비교
한국어는 '삼십 분', '삼만 원'처럼 단위를 붙여 읽어요. 영어는 시간에는 '시'와 '분'에 해당하는 말 없이 숫자만 나란히 말하고, 전화번호는 한 자리씩 읽어요.

## 규칙 1: 전화번호는 한 자리씩
- 0은 **oh** [오우] 또는 **zero**예요: 0130 → oh one three oh
- 같은 숫자가 둘이면 **double**: 55 → double five
- 3자리, 4자리로 끊어 말하면 상대가 받아 적기 쉬워요.

## 규칙 2: -teen과 -ty 구별
- **thir TEEN**(13)은 뒤가 세고, 끝의 n 소리가 들려요.
- **THIR ty**(30)는 앞이 세고, 미국식에서는 t가 [r]처럼 부드러워요: [써r디].
- 헷갈리면 되물으세요: **Thirteen or thirty?** 또는 한 자리씩 **One three.**

## 규칙 3: 시간은 시 + 분
- 7:00 → **seven o'clock** (정각)
- 7:30 → **seven thirty**
- 7:05 → **seven oh five** (10분 미만은 oh를 넣어요)
- 7:15 → **seven fifteen**

## 규칙 4: 가격
- $15 → **fifteen dollars**
- $1 → **one dollar** (하나는 -s 없음)
- $3.50 → **three fifty** 또는 **three dollars and fifty cents**
- 값을 물을 때는 **How much is it?**

## 받아 적을 때 되묻는 법
숫자는 한 번에 다 알아듣지 않아도 괜찮아요. 들은 것을 **그대로 따라 말해서** 확인하면 가장 안전해요.
- A: It's five five five, oh one three oh. — B: **Oh one three oh?** (끝을 올려요)
- 상대가 맞다고 하면 **Yes, that's right.**, 틀리면 **No, ...** 하고 바른 수를 다시 말해 줘요.
- 시간도 같아요: **Six fifteen or six fifty?**

## 자주 하는 실수
- ✗ seven thirty minute → ✓ **seven thirty**
- ✗ fifteen dollar → ✓ fifteen **dollars**
- 13과 30을 같은 세기로 말하기: 센 곳을 분명히 하세요.

## 확인 문제
?? 4:05를 영어로? :: four oh five
?? 앞을 세게 말하는 것은 14일까요, 40일까요? :: 40(FORty)이에요. 14는 fourTEEN으로 뒤가 세요.

## 요약
| 무엇 | 읽는 법 | 예 |
| 전화번호 | 한 자리씩, 0은 oh | oh one three oh |
| -teen | 뒤가 세다 | fifTEEN |
| -ty | 앞이 세다 | FIFty |
| 시간 | 시 + 분 | seven thirty |
| 가격 | 숫자 + dollars | fifteen dollars |`,
  listen: { scene: '식당의 자동 안내 음성. 예약 시간, 요금, 연락처를 받아 적어 보세요.', lines: `Thank you for calling Blue Table.|블루 테이블에 전화해 주셔서 감사합니다.
We are open from eleven to nine.|11시부터 9시까지 영업해요.
Lunch is thirteen dollars.|점심은 13달러예요.
Dinner is thirty dollars.|저녁은 30달러예요.
Your table is ready at six fifteen.|예약하신 자리는 6시 15분에 준비돼요.
For help, please call 555-0147.|도움이 필요하면 555-0147로 전화해 주세요.
Again, that's 555-0147.|다시 한번, 555-0147입니다.
Goodbye.|안녕히 계세요.`, qs: `점심 값은?|13달러|30달러|11달러|15달러 >> Lunch is thirteen dollars. 30달러는 저녁이에요.
자리가 준비되는 시간은?|6시 15분|6시 50분|5시 15분|9시 >> six fifteen이에요.
연락처는?|555-0147|555-0140|555-0417|555-0174 >> oh one four seven이에요.` },
  read: { title: '수영장 안내문', intro: '읽기 전에: 가상의 수영장 안내문이에요. 시간, 요금, 전화번호를 찾아 표시해 보세요.', lines: `City Pool is open every day.|시립 수영장은 매일 문을 열어요.
It opens at seven o'clock in the morning.|아침 7시에 열어요.
It closes at eight thirty at night.|밤 8시 30분에 닫아요.
A ticket is four dollars.|입장권은 4달러예요.
A ticket for a child is two dollars.|어린이 입장권은 2달러예요.
Ten tickets are thirty dollars.|10장은 30달러예요.
Classes start at nine fifteen.|수업은 9시 15분에 시작해요.
There are thirteen people in a class.|한 반은 13명이에요.
Our phone number is 555-0119.|전화번호는 555-0119예요.`, qs: `수영장은 몇 시에 닫나요?|8시 30분|7시|9시 15분|8시 13분 >> eight thirty at night.
10장 묶음의 가격은?|30달러|13달러|40달러|20달러 >> thirty dollars예요.
한 반 인원은?|13명|30명|10명|19명 >> thirteen people.` },
  gate: { qs: `자동 음성이 "Your room is ninety dollars."라고 했어요. 요금은?|90달러|19달러|9달러|99달러 >> ninety는 앞이 세요. nineteen은 뒤가 세요.
"Your visit is at two oh five."는 몇 시예요?|2시 5분|2시 50분|5시 2분|2시 15분 >> oh five는 05분이에요.
전화번호 0-1-4를 바르게 읽은 것은?|oh one four|zero ten four|oh fourteen ten|one oh four >> 전화번호는 한 자리씩 읽어요.
16달러인지 60달러인지 헷갈려요. 알맞은 되묻기는?|Sixteen or sixty?|What time is it?|How are you?|Six dollars, please. >> 두 수를 나란히 놓고 물어봐요.
"$2.50"을 바르게 읽은 것은?|two fifty|two five zero dollar|twenty-five|two and five >> 달러와 센트를 이어서 two fifty라고 해요.` },
});

U.fill('en', 'S0-10', {
  meet: { scene: '영어 수업 첫날. 선생님 말이 빨라서 학생이 되묻고 뜻을 물어봐요.', lines: `A: Open your textbooks to page fifteen.|교과서 15쪽을 펴세요.
B: Sorry, could you say that again?|죄송한데, 다시 말씀해 주시겠어요?
A: Open your textbooks to page fifteen.|교과서 15쪽을 펴세요.
B: Page fifty? More slowly, please.|50쪽이요? 좀 더 천천히 부탁드려요.
A: Page fif-teen. One five.|15쪽이요. 1, 5.
B: Thank you. What does "textbook" mean?|감사합니다. "textbook"이 무슨 뜻이에요?
A: It's a book for class.|수업용 책이에요.
B: How do you spell it?|철자가 어떻게 돼요?
A: T-E-X-T-B-O-O-K.|T-E-X-T-B-O-O-K예요.` },
  vocab: `textbook|교과서|Where is my textbook?|제 교과서가 어디 있지?
page|쪽, 페이지|Look at page ten.|10쪽을 보세요.
board|칠판|Look at the board.|칠판을 보세요.
homework|숙제|Is this the homework?|이게 숙제예요?
repeat|따라 하다, 반복하다|Please repeat after me.|저를 따라 하세요.
mean|뜻하다|What does it mean?|그게 무슨 뜻이에요?
slowly|천천히|Please speak slowly.|천천히 말씀해 주세요.
again|다시|Say it again.|다시 말해 보세요.
understand|이해하다|I don't understand.|이해가 안 돼요.
word|단어|What is this word?|이 단어는 뭐예요?
Could you say that again?|다시 말씀해 주시겠어요?|Sorry, could you say that again?|죄송한데, 다시 말씀해 주시겠어요?
More slowly, please.|좀 더 천천히요.|More slowly, please. I'm new.|좀 더 천천히요. 처음이에요.
What does ... mean?|...는 무슨 뜻이에요?|What does "quiet" mean?|"quiet"이 무슨 뜻이에요?
I don't know.|모르겠어요.|I don't know this word.|이 단어는 몰라요.
Can you write it down?|적어 주시겠어요?|Can you write it down, please?|적어 주시겠어요?
in English|영어로|How do you say it in English?|영어로 어떻게 말해요?`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Could you say that again?** — 다시 말씀해 주시겠어요?
- **More slowly, please.** — 좀 더 천천히 부탁해요.
- **What does "quiet" mean?** — "quiet"은 무슨 뜻이에요?

영어를 배울 때 가장 먼저 필요한 것은 '못 알아들었어요'를 말하는 힘이에요. 이 표현들은 문법을 따지지 말고 **통째로** 외워 두세요.

## 한국어와 비교
한국어로는 '네?' 한마디면 다시 말해 달라는 뜻이 돼요. 영어에서 **What?** 하고 되물으면 퉁명스럽게 들릴 수 있어요. 처음 보는 사람에게는 **Sorry?** 나 긴 표현을 써요.

## 규칙 1: 다시 말해 달라고 하기
- **Sorry?** (끝을 올려요) — 네?
- **Could you say that again?** — 더 정중해요.
- **One more time, please.** — 한 번 더 부탁해요.

## 규칙 2: 속도와 방식 부탁하기
- **More slowly, please.** — 천천히요.
- **Can you write it down, please?** — 적어 주세요.
- 부탁에는 끝에 **please**를 붙여요.

## 규칙 3: 뜻과 철자 묻기
- **What does this word mean?** — 이 단어는 무슨 뜻이에요?
- **How do you spell it?** — 철자가 어떻게 돼요?
- **How do you say "숙제" in English?** — '숙제'는 영어로 뭐예요?

## 규칙 4: 모를 때, 알았을 때
- **I don't understand.** — 이해가 안 돼요.
- **I don't know.** — 몰라요.
- **Oh, I see.** — 아, 알겠어요.

## 대화에서 이어 쓰기
표현 하나로 끝나지 않을 때는 두 개를 이어 말해요.
- **Sorry, I don't understand.** More slowly, please. — 죄송해요, 이해를 못 했어요. 천천히 부탁해요.
- **Could you say that again?** What does "board" mean? — 다시 말해 주시겠어요? "board"가 무슨 뜻이에요?
- 도움을 받은 뒤에는 **Oh, I see. Thank you.** 로 마무리하면 상대가 알아들은 것을 알 수 있어요.

알아듣지 못했는데 **Yes** 하고 넘어가지 않는 것이 가장 중요해요. 되묻는 것은 실례가 아니에요.

## 자주 하는 실수
- ✗ What means "quiet"? → ✓ **What does "quiet" mean?**
- ✗ Again. (명령처럼 들려요) → ✓ **Again, please.**
- ✗ Please slowly. → ✓ **More slowly, please.**

## 확인 문제
?? "hotel"의 뜻을 묻는 말은? :: What does "hotel" mean?
?? 상대가 너무 빨라요. 뭐라고 할까요? :: More slowly, please.

## 요약
| 상황 | 표현 |
| 못 들었다 | Sorry? / Could you say that again? |
| 빠르다 | More slowly, please. |
| 뜻을 모른다 | What does ... mean? |
| 철자 | How do you spell it? |
| 영어로 | How do you say ... in English? |`,
  read: { title: '수업 규칙 안내', intro: '읽기 전에: 가상의 영어 교실 안내문이에요. 학생이 할 수 있는 말을 찾아보세요.', lines: `Welcome to our English class.|우리 영어 수업에 오신 것을 환영합니다.
Please bring your textbook every day.|교과서를 매일 가져오세요.
Do you have a question?|질문이 있나요?
Please ask me.|저에게 물어보세요.
You can say, "Could you say that again?"|"다시 말씀해 주시겠어요?"라고 말해도 돼요.
You can say, "More slowly, please."|"좀 더 천천히요."라고 말해도 돼요.
I can write new words on the board.|새 단어는 칠판에 써 드릴게요.
It is OK to make mistakes.|틀려도 괜찮아요.
The homework is on page fifteen.|숙제는 15쪽에 있어요.
See you in class!|수업에서 봐요!`, qs: `매일 가져와야 하는 것은?|교과서|사전|휴대전화|공책 >> Please bring your textbook every day.
새 단어는 어디에 써 주나요?|칠판|교과서|숙제장|이름표 >> on the board.
숙제는 몇 쪽에 있나요?|15쪽|50쪽|5쪽|14쪽 >> page fifteen.` },
  gate: { qs: `호텔 직원이 아주 빠르게 말해서 못 알아들었어요. 가장 정중한 말은?|Sorry, could you say that again?|What?|Again!|No. >> Sorry와 Could you를 쓰면 정중해요.
다시 들었는데도 빨라요. 뭐라고 할까요?|More slowly, please.|More quickly, please.|Please slowly.|Say slow. >> 천천히는 more slowly예요.
직원이 "Your room has a balcony."라고 했어요. balcony의 뜻을 묻는 말은?|What does "balcony" mean?|What means "balcony"?|How do you spell mean?|Where is mean? >> What does ... mean? 순서예요.
직원의 이름 철자를 묻는 말은?|How do you spell your name?|What does your name?|How are you spell?|Can I spell? >> How do you spell ...?예요.
"Can you write it down?"은 무슨 부탁일까요?|적어 주세요|앉아 주세요|천천히 말해 주세요|내려가 주세요 >> write down은 적다예요.` },
});
