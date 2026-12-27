// en S1 — 새로 쓴 부분 (need + gate)
U.fill('en', 'S1-01', {
  read: { title: '온라인 수업의 자기소개 게시판', intro: '읽기 전에: 가상의 게시글이에요. 글쓴이의 출신, 사는 곳, 하는 일을 찾아보세요.', lines: `Hi, everyone!|여러분, 안녕하세요!
My name is Daniel Cruz, but please call me Danny.|제 이름은 대니얼 크루즈인데, 대니라고 불러 주세요.
I'm from Manila, in the Philippines.|저는 필리핀 마닐라 출신이에요.
I'm in Busan now.|지금은 부산에 있어요.
I'm a cook at a small restaurant.|작은 식당의 요리사예요.
I'm not a student, but I'm new to this class.|학생은 아니지만 이 수업은 처음이에요.
My mornings are free, and my evenings are busy.|아침은 한가하고 저녁은 바빠요.
I'm interested in Korean food and music.|한국 음식과 음악에 관심이 있어요.
My Korean is not very good yet.|제 한국어는 아직 서툴러요.
What about you?|여러분은요?
Where are you from?|어디 출신이세요?
It's nice to be here.|여기 오게 되어 반가워요.`, qs: `대니는 어디 출신인가요?|필리핀 마닐라|부산|서울|미국 >> I'm from Manila. 부산은 지금 있는 곳이에요.
대니의 직업은?|요리사|학생|음악가|선생님 >> I'm a cook at a small restaurant.
대니가 바쁜 때는?|저녁|아침|주말|온종일 >> my evenings are busy.` },
  gate: { qs: `온라인 수업 첫 시간이에요. 자기소개를 시작하는 가장 알맞은 말은?|Hi, everyone. I'm Sumin.|Bye, everyone. I'm Sumin.|You are Sumin.|I Sumin am. >> 인사 + I'm + 이름 순서예요.
대전 출신이라고 말하려면?|I'm from Daejeon.|I from Daejeon.|I'm Daejeon from.|I have from Daejeon. >> be동사 + from + 장소예요.
선생님이 "Where are you from?"이라고 물었어요. 알맞은 대답은?|I'm from Korea.|I'm a designer.|I'm fine, thanks.|It's Monday. >> Where ... from은 출신을 물어요.
내 소개 뒤에 상대에게 되묻는 말은?|What about you?|What time is it?|How much is it?|Who is it? >> What about you?는 '당신은요?'예요.
맞는 문장은?|I'm a nurse, and I'm busy today.|I am nurse, and I busy today.|I'm a nurse, and I busy today.|I a nurse am today. >> 직업에는 a, 상태 앞에도 am이 필요해요.` },
});

U.fill('en', 'S1-02', {
  meet: { scene: '업계 모임의 리셉션. 두 사람이 명함을 주고받으며 직업과 국적을 물어요.', lines: `A: Hi, I'm Laura Kim. Here's my card.|안녕하세요, 로라 김이에요. 제 명함이에요.
B: Thank you. Are you an engineer?|고맙습니다. 엔지니어세요?
A: Yes, I am. I'm a software engineer.|네. 소프트웨어 엔지니어예요.
B: Are you American?|미국 분이세요?
A: No, I'm not. I'm Canadian. And are you Mr. Han? What do you do?|아니요, 캐나다 사람이에요. 그리고 한 씨 맞으시죠? 무슨 일 하세요?
B: Yes, I am. I'm an architect.|네, 맞아요. 저는 건축가예요.
A: Are you from Japan?|일본에서 오셨어요?
B: No, I'm not. I'm Korean.|아니요. 한국 사람이에요.
A: An architect! That's an interesting job.|건축가라니! 흥미로운 직업이네요.` },
  read: { title: '행사 참가자 소개', intro: '읽기 전에: 가상의 국제 행사 안내지예요. 직업과 국적, a/an을 눈여겨보세요.', lines: `Meet two of our guests.|초대 손님 두 분을 소개합니다.
This is Ana Silva.|이분은 아나 실바예요.
She is Brazilian, and she is a doctor.|브라질 사람이고 의사예요.
Her hospital is in São Paulo.|병원은 상파울루에 있어요.
This is Kenji Mori.|이분은 켄지 모리예요.
He is Japanese, and he is an artist.|일본 사람이고 화가예요.
He is not a teacher, but he is at a school on Fridays.|선생님은 아니지만 금요일에는 학교에 있어요.
Are they new here?|두 분은 여기 처음일까요?
Ana is new, but Kenji is not.|아나는 처음이지만 켄지는 아니에요.
Their talk is at two o'clock.|두 분의 강연은 2시예요.`, qs: `아나의 직업은?|의사|화가|선생님|건축가 >> she is a doctor.
켄지의 국적을 나타내는 말은?|Japanese|Japan|Brazilian|English >> He is Japanese. 국적 형용사는 대문자로 써요.
이번 행사가 처음인 사람은?|아나|켄지|둘 다|아무도 없음 >> Ana is new, but Kenji is not.` },
  gate: { qs: `입국장에서 내 이름 팻말을 든 사람이 "Are you Ms. Yoon?"이라고 물었어요. 맞다면?|Yes, I am.|Yes, I do.|Yes, it is.|Yes, you are. >> Are you ...?에는 I am으로 답해요.
그 사람이 "Are you a student?"라고 물었어요. 나는 디자이너예요.|No, I'm not. I'm a designer.|No, I don't. I'm designer.|No, I'm not. I'm an designer.|No, not. I designer. >> designer는 자음 소리로 시작해 a를 써요.
"나는 엔지니어예요."는?|I'm an engineer.|I'm a engineer.|I'm engineer.|I'm the an engineer. >> engineer는 모음 소리로 시작해 an이에요.
국적을 바르게 말한 것은?|I'm Korean.|I'm Korea.|I'm a korean country.|I'm from Korean. >> 국적 형용사는 Korean, 나라 이름은 Korea예요.
상대의 직업을 자연스럽게 묻는 말은?|What do you do?|What are you doing job?|Who do you?|How is your work name? >> What do you do?는 '무슨 일 하세요?'예요.` },
});

U.fill('en', 'S1-03', {
  meet: { scene: '친구 집 거실. 벽에 걸린 가족사진을 보며 누가 누구인지 물어요.', lines: `A: Is this your family?|이게 네 가족이야?
B: Yes. This is my mom, and this is my dad.|응. 이분이 우리 엄마, 이분이 아빠야.
A: Who is this girl? Is she your sister?|이 여자아이는 누구야? 네 여동생이야?
B: No, she's my cousin. Her name is Yuna.|아니, 사촌이야. 이름은 유나야.
A: Do you have any brothers or sisters?|형제자매 있어?
B: I have one brother. His name is Minho.|남동생이 한 명 있어. 이름은 민호야.
A: Is that your brother's dog?|저건 동생의 개야?
B: No, it's our dog. My brother has a cat.|아니, 우리 집 개야. 동생은 고양이를 키워.` },
  read: { title: '우리 가족 소개 글', intro: '읽기 전에: 가상의 학생이 쓴 글이에요. 가족 수와 누가 무엇을 갖고 있는지 찾아보세요.', lines: `My name is Hana, and this is my family.|제 이름은 하나이고, 이게 우리 가족이에요.
I have a big family.|우리는 대가족이에요.
My father is a bus driver.|아버지는 버스 기사예요.
His bus is blue.|아버지 버스는 파란색이에요.
My mother has a small bakery.|어머니는 작은 빵집을 하세요.
Her bread is very good.|어머니 빵은 아주 맛있어요.
I have two sisters.|저는 여자 형제가 둘 있어요.
Their names are Sumi and Jiwon.|이름은 수미와 지원이에요.
Sumi is married, and she has a son.|수미 언니는 결혼했고 아들이 하나 있어요.
My grandmother lives with us, and she has a garden.|할머니는 우리와 함께 사시고 정원이 있어요.`, qs: `하나의 어머니는 무엇을 하나요?|빵집|버스 운전|정원 가게|학교 >> My mother has a small bakery.
하나의 여자 형제는 몇 명인가요?|2명|1명|3명|0명 >> I have two sisters.
아들이 있는 사람은?|수미|지원|하나|할머니 >> Sumi is married, and she has a son.` },
  gate: { qs: `친구 집 사진 속 남자가 누구인지 묻는 말은?|Who is this man?|What is this man?|Whose is this man?|Where this man? >> 사람은 Who로 물어요.
"그의 이름은 준이야."는?|His name is Jun.|He name is Jun.|Her name is Jun.|He's name Jun. >> '그의'는 his예요.
"우리 언니는 아이가 둘 있어."는?|My sister has two children.|My sister have two children.|My sister has two childs.|My sister is two children. >> 3인칭 단수는 has, child의 복수는 children이에요.
친구: "I have a younger brother." 나도 있을 때 맞는 말은?|I have a younger brother, too.|I am a younger brother, too.|I has a younger brother.|My have a brother. >> I에는 have, '나도'는 too예요.
"내 사촌의 고양이"는?|my cousin's cat|my cousin cat's|the cat's my cousin|cousin of my cat >> 사람 + 's + 물건 순서예요.` },
});

U.fill('en', 'S1-04', {
  meet: { scene: '새 방으로 이사한 날. 친구가 영상통화로 방을 보여 달라고 해요.', lines: `A: What's your new room like?|새 방은 어때?
B: It's small, but it's nice. There's a big window.|작지만 좋아. 큰 창문이 있어.
A: Is there a desk?|책상 있어?
B: Yes, there is. It's next to the window.|응, 있어. 창문 옆에 있어.
A: Are there any chairs?|의자는 있어?
B: There's only one chair. It's in front of the desk.|하나뿐이야. 책상 앞에 있어.
A: And what's on the wall?|벽에는 뭐가 있어?
B: There are two posters above the bed.|침대 위에 포스터가 두 장 있어.
A: Where's your guitar?|기타는 어디 있어?
B: It's under the bed!|침대 밑에 있어!` },
  read: { title: '셰어하우스 방 광고', intro: '읽기 전에: 가상의 방 광고예요. 방에 있는 것과 없는 것을 구별해 보세요.', lines: `There is a room for rent on Oak Street.|오크 거리에 세놓는 방이 있어요.
The room is on the second floor.|방은 2층에 있어요.
There is a bed by the window.|창가에 침대가 있어요.
There is a small desk next to the door.|문 옆에 작은 책상이 있어요.
There are two shelves above the desk.|책상 위에 선반이 두 개 있어요.
There is a closet behind the door.|문 뒤에 옷장이 있어요.
There isn't a TV in the room.|방에는 TV가 없어요.
There aren't any pets in the house.|집에 반려동물은 없어요.
The bathroom is across from the room.|욕실은 방 맞은편에 있어요.
There is a bus stop near the house.|집 근처에 버스 정류장이 있어요.`, qs: `책상은 어디에 있나요?|문 옆|창가|침대 밑|욕실 안 >> a small desk next to the door.
방에 없는 것은?|TV|침대|선반|옷장 >> There isn't a TV.
욕실은 어디에 있나요?|방 맞은편|방 안|1층 입구|정류장 옆 >> The bathroom is across from the room.` },
  gate: { qs: `전화로 가족에게 열쇠 위치를 알려 줘요. "탁자 밑에 있어."는?|It's under the table.|It's on the table.|There are under the table.|It's in front the table. >> under는 '밑에'예요.
"내 방에 열쇠가 두 개 있어."는?|There are two keys in my room.|There is two keys in my room.|There are two key in my room.|It is two keys in my room. >> 둘 이상은 There are + 복수형이에요.
가방 안에 지갑이 있는지 묻는 말은?|Is there a wallet in the bag?|Are there a wallet in the bag?|Is a wallet there in bag?|Have there a wallet in the bag? >> 단수는 Is there ...?예요.
"침대와 책상 사이"는?|between the bed and the desk|behind the bed and the desk|next the bed to the desk|among the bed with the desk >> between A and B예요.
가족: "Is it on the sofa?" 거기 없을 때는?|No, it isn't.|No, there aren't.|No, I'm not.|No, it doesn't. >> Is it ...?에는 it isn't로 답해요.` },
});

U.fill('en', 'S1-05', {
  meet: { scene: '셰어하우스 면담. 룸메이트 후보끼리 하루 일과를 맞춰 봐요.', lines: `A: What time do you usually get up?|보통 몇 시에 일어나요?
B: I get up at six thirty. Then I take a shower.|6시 30분에 일어나요. 그다음 샤워해요.
A: Do you have breakfast?|아침은 먹어요?
B: Yes, I always have toast. How about you?|네, 늘 토스트를 먹어요. 당신은요?
A: I get up late. I work at night.|저는 늦게 일어나요. 밤에 일하거든요.
B: What time do you get home?|집에 몇 시에 와요?
A: Around one. But my sister gets home at six.|1시쯤요. 그런데 제 여동생은 6시에 와요.
B: Does she cook?|동생분은 요리해요?
A: Yes, she cooks dinner, and I do the dishes.|네, 동생이 저녁을 하고 제가 설거지를 해요.` },
  gate: { qs: `룸메이트 후보에게 일어나는 시간을 묻는 말은?|What time do you get up?|What time are you get up?|What time you get up?|When does you get up? >> 일반동사 질문은 do를 써요.
그 사람이 7시에 일어난다고 다른 친구에게 전하면?|He gets up at seven.|He get up at seven.|He is get up at seven.|He gets up in seven. >> He는 gets, 시각 앞에는 at이에요.
"그녀는 밤에 공부해."는?|She studies at night.|She studys at night.|She study at night.|She is studies at night. >> study는 y를 i로 바꿔 studies예요.
"Does he smoke?"에 '아니요'라면?|No, he doesn't.|No, he isn't.|No, he don't.|No, he not. >> Does 질문에는 does로 답해요.
"나는 보통 걸어서 출근해."는?|I usually walk to work.|I walk usually to work.|I am usually walk to work.|Usually I walking to work. >> 빈도부사는 일반동사 앞에 와요.` },
});

U.fill('en', 'S1-06', {
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **I like swimming.** — 저는 수영하는 걸 좋아해요.
- **I sometimes go hiking.** — 가끔 등산을 가요.
- **How often do you cook?** — 요리는 얼마나 자주 해요?

앞에서 I like + 명사, 그리고 현재형을 배웠어요. 이번에는 '**~하는 것**'을 좋아한다고 말하고, 얼마나 자주 하는지까지 붙여 봐요.

## 한국어와 비교
한국어는 '수영하**는 것**을 좋아해'처럼 동사 뒤에 '~는 것'을 붙여요. 영어는 동사에 **-ing**를 붙여 명사처럼 만들어요. 빈도를 나타내는 '자주, 가끔'은 한국어에서는 자리가 자유롭지만, 영어에서는 자리가 정해져 있어요.

## 규칙 1: like / love / enjoy + -ing
- I **like reading**. 읽는 걸 좋아해요.
- She **loves dancing**. 춤추는 걸 아주 좋아해요.
- We **enjoy cooking**. 요리를 즐겨요.
- I **don't like running**. 달리기는 안 좋아해요.
- -ing 붙이기: play → playing, dance → dancing(끝 e 빼기), swim → swimming(자음 겹치기)

## 규칙 2: 빈도부사의 자리
**always(100%) > usually > often > sometimes > never(0%)**
- 일반동사 **앞**: I **often** watch movies.
- be동사 **뒤**: I'm **always** busy on Mondays.
- 횟수는 **문장 끝**: I go swimming **twice a week**.
- never에는 이미 '안'의 뜻이 있어요: I **never** play games.

## 규칙 3: 묻고 맞장구치기
- **Do you like camping?** — Yes, I love it. / Not really.
- **How often do you go?** — Once a month.
- 상대 말이 긍정일 때 '나도': **Me too.**
- 상대 말이 부정일 때 '나도 안 그래': **Me neither.**

## 자주 하는 실수
- ✗ I like swim. → ✓ I like **swimming**.
- ✗ I play often soccer. → ✓ I **often play** soccer.
- ✗ I don't never cook. → ✓ I **never** cook.
- ✗ I don't like it. — Me too. → ✓ **Me neither.**

## 확인 문제
?? "I ___ tired on Fridays."에 usually를 넣으면? :: I'm usually tired on Fridays. be동사 뒤예요.
?? "run"에 -ing를 붙이면? :: running. n을 겹쳐 써요.

## 요약
| 무엇 | 형태 | 예 |
| 좋아하는 활동 | like + -ing | I like drawing. |
| 빈도(일반동사) | 동사 앞 | I often walk. |
| 빈도(be동사) | be 뒤 | He is never late. |
| 횟수 | 문장 끝 | once a week |
| 맞장구 | 긍정 / 부정 | Me too. / Me neither. |`,
  read: { title: '언어 교환 상대의 메시지', intro: '읽기 전에: 가상의 메시지예요. 무엇을 얼마나 자주 하는지 표시해 보세요.', lines: `Hi, I'm Chris, your new language partner.|안녕하세요, 새 언어 교환 상대 크리스예요.
I live in Seattle, and I work at a library.|시애틀에 살고 도서관에서 일해요.
In my free time, I love taking pictures.|시간이 나면 사진 찍는 걸 아주 좋아해요.
I usually take pictures at the park.|주로 공원에서 찍어요.
I also like cooking.|요리도 좋아해요.
I cook three times a week.|일주일에 세 번 요리해요.
I often make soup because it's cold here.|여기는 추워서 수프를 자주 만들어요.
I don't like running.|달리기는 안 좋아해요.
I never get up early on weekends.|주말에는 절대 일찍 안 일어나요.
What do you do for fun?|취미로 뭐 해요?
How often do you study English?|영어 공부는 얼마나 자주 해요?`, qs: `크리스가 주로 사진을 찍는 곳은?|공원|도서관|부엌|바다 >> I usually take pictures at the park.
크리스는 일주일에 몇 번 요리하나요?|3번|1번|2번|매일 >> three times a week.
크리스가 좋아하지 않는 것은?|달리기|요리|사진 찍기|수프 만들기 >> I don't like running.` },
  gate: { qs: `동아리 뒤풀이에서 상대의 주말 취미를 묻는 말은?|What do you do on weekends?|What are you do weekends?|How often do you weekend?|What do you doing on weekend? >> What do you do + 때 순서예요.
"저는 노래하는 걸 좋아해요."는?|I like singing.|I like sing.|I am like singing.|I like to singing. >> like 뒤에 -ing를 써요.
상대: "I don't like horror movies." 나도 그래요.|Me neither.|Me too.|So do not I.|Yes, I don't, too. >> 부정문에 '나도'는 Me neither예요.
"얼마나 자주 가요?"는?|How often do you go?|How many do you go?|How long are you go?|How often you go? >> How often + do + 주어 + 동사예요.
"저는 절대 아침을 안 먹어요."는?|I never eat breakfast.|I don't never eat breakfast.|I eat never breakfast.|Never I am eat breakfast. >> never는 일반동사 앞에 두고 not을 겹쳐 쓰지 않아요. ` },
});

U.fill('en', 'S1-07', {
  meet: { scene: '저녁 준비 전 부엌. 룸메이트끼리 냉장고를 열어 보고 살 것을 정해요.', lines: `A: Do we have any milk?|우유 있어?
B: No, we don't. There isn't any milk.|아니, 없어. 우유가 하나도 없네.
A: How about eggs?|계란은?
B: We have some eggs, but only two.|계란은 좀 있는데 두 개뿐이야.
A: OK. We need some eggs and some bread.|좋아. 계란이랑 빵을 좀 사야겠다.
B: And some rice. How much rice do we have?|그리고 쌀도. 쌀이 얼마나 있지?
A: Not much. Are there any onions?|많지 않아. 양파는 있어?
B: Yes, there are some. But there aren't any tomatoes.|응, 좀 있어. 그런데 토마토는 하나도 없어.
A: Let's get a bottle of juice, too.|주스도 한 병 사자.` },
  read: { title: '파티 음식 메모', intro: '읽기 전에: 룸메이트에게 남긴 가상의 메모예요. 있는 것과 살 것을 나눠 보세요.', lines: `Hi Sam, our friends are coming on Saturday.|샘, 토요일에 친구들이 와.
We have some pasta and some cheese.|파스타랑 치즈는 좀 있어.
We don't have any vegetables.|채소는 하나도 없어.
Can you buy some onions and two peppers?|양파 좀이랑 피망 두 개 사 줄래?
We also need a bottle of olive oil.|올리브유도 한 병 필요해.
There is a little salt in the box.|상자에 소금이 조금 있어.
There are a few apples on the table.|식탁 위에 사과가 몇 개 있어.
Is there any ice?|얼음은 있나?
I don't think so, so please get some.|없는 것 같으니 좀 사 와.
Thank you!|고마워!`, qs: `집에 이미 있는 것은?|파스타와 치즈|양파와 피망|올리브유|얼음 >> We have some pasta and some cheese.
샘이 피망을 몇 개 사야 하나요?|2개|1개|3개|한 병 >> two peppers.
식탁 위에 있는 것은?|사과 몇 개|소금|치즈|얼음 >> There are a few apples on the table.` },
  gate: { qs: `손님 오기 전날, 설탕이 있는지 묻는 말은?|Do we have any sugar?|Do we have any sugars?|Do we have a sugar?|Are there any sugar? >> sugar는 셀 수 없어 복수형이 없어요.
"주스가 좀 필요해."는?|We need some juice.|We need a juice.|We need some juices.|We need any juice. >> 긍정문에는 some, 셀 수 없는 juice는 단수형이에요.
"달걀이 하나도 없어."는?|There aren't any eggs.|There isn't any eggs.|There aren't some eggs.|There are no any eggs. >> 부정문에는 any, eggs는 복수예요.
전화로 빵 한 덩이를 부탁하는 말은?|Can you get a loaf of bread?|Can you get a bread?|Can you get two breads?|Can you get bread of a loaf? >> bread는 a loaf of로 세요.
"물이 얼마나 있어?"는?|How much water do we have?|How many water do we have?|How much waters do we have?|How water much we have? >> 셀 수 없는 명사는 How much예요.` },
});

U.fill('en', 'S1-08', {
  read: { title: '카페 메뉴판과 안내', intro: '읽기 전에: 가상의 카페 메뉴판이에요. 크기, 가격, 추가 요금을 찾아보세요.', lines: `Welcome to Corner Cup.|코너 컵에 오신 것을 환영합니다.
Coffee comes in two sizes, small and large.|커피는 작은 것과 큰 것 두 크기예요.
A small coffee is $2.50, and a large one is $3.50.|작은 커피는 2.50달러, 큰 커피는 3.50달러예요.
A latte is $4.50.|라테는 4.50달러예요.
Oat milk is 50 cents extra.|귀리 우유는 50센트가 추가돼요.
Today's special is carrot cake with coffee for $6.|오늘의 특선은 당근 케이크와 커피 6달러 세트예요.
Would you like your drink for here or to go?|음료는 드시고 가세요, 가져가세요?
Please order at the counter.|주문은 계산대에서 해 주세요.
Water is free.|물은 무료예요.
Is something wrong with your order?|주문에 문제가 있나요?
Just tell us, and we can fix it.|말씀해 주시면 바로잡아 드려요.`, qs: `귀리 우유 라테는 얼마인가요?|5달러|4.50달러|6달러|3.50달러 >> 4.50달러에 50센트가 더해져요.
오늘의 특선에 들어 있는 것은?|당근 케이크와 커피|라테와 샌드위치|물과 케이크|커피 두 잔 >> carrot cake with coffee for $6.
주문은 어디에서 하나요?|계산대|자리|문 앞|전화 >> Please order at the counter.` },
  gate: { qs: `라테를 시켰는데 아메리카노가 나왔어요. 정중하게 바로잡는 말은?|Excuse me, I ordered a latte.|Hey, this is wrong!|I don't want. Latte!|You are bad. >> Excuse me로 시작해 주문한 것을 말하면 돼요.
점원이 "I'm so sorry. I'll make a new one."이라고 했어요. 알맞은 대답은?|Thank you. No problem.|Yes, I am.|For here or to go?|How much are you? >> No problem은 '괜찮아요'예요.
포장해 달라고 할 때는?|To go, please.|For here, please.|Go away, please.|Take me, please. >> to go는 '가져갈게요'예요.
"작은 아이스티 주세요."는?|Can I get a small iced tea?|Can I get small a iced tea?|I get can a small tea ice?|Do I like a small iced tea? >> Can I get + a + 크기 + 음료 순서예요.
"디저트로 치즈케이크를 먹고 싶어요."는?|I'd like a cheesecake for dessert.|I'd like eating cheesecake dessert.|I like would a cheesecake.|I'd like to a cheesecake. >> I'd like + 명사는 정중한 주문이에요.` },
});

U.fill('en', 'S1-09', {
  read: { title: '온라인 옷가게 질문 게시판', intro: '읽기 전에: 가상의 쇼핑몰 질문과 답변이에요. this와 these가 무엇을 가리키는지 살펴보세요.', lines: `Question: How much is this green sweater?|질문: 이 초록색 스웨터는 얼마인가요?
Answer: It is $28, and it is on sale this week.|답변: 28달러이고 이번 주에 할인해요.
Question: Do you have it in a medium?|질문: 중간 사이즈가 있나요?
Answer: Yes, we have small, medium and large.|답변: 네, 스몰, 미디엄, 라지가 있어요.
Question: And how much are these socks?|질문: 그리고 이 양말은 얼마예요?
Answer: Those socks are three pairs for $9.|답변: 그 양말은 세 켤레에 9달러예요.
Question: Can I try the clothes on?|질문: 옷을 입어 볼 수 있나요?
Answer: You can try them on at our store on Pine Street.|답변: 파인 거리 매장에서 입어 보실 수 있어요.
Question: This shirt is too small for me.|질문: 이 셔츠는 저한테 너무 작아요.
Answer: No problem, you can change it in ten days.|답변: 괜찮아요, 10일 안에 바꿀 수 있어요.`, qs: `초록색 스웨터의 가격은?|28달러|9달러|10달러|82달러 >> It is $28.
양말 9달러에 몇 켤레인가요?|3켤레|1켤레|9켤레|10켤레 >> three pairs for $9.
작은 셔츠는 어떻게 할 수 있나요?|10일 안에 바꿀 수 있어요|바꿀 수 없어요|공짜로 더 줘요|3일 안에 버려요 >> you can change it in ten days.` },
  gate: { qs: `벼룩시장에서 손에 든 가방 값을 묻는 말은?|How much is this bag?|How many is this bag?|How much are this bag?|How much is these bag? >> 손에 든 하나는 this + is예요.
조금 떨어진 곳의 신발을 가리켜 묻는 말은?|How much are those shoes?|How much is those shoes?|How much are this shoes?|How many cost that shoes? >> 멀리 있는 여럿은 those + are예요.
가방이 40달러인데 비싸요. 알맞은 말은?|That's a little expensive.|That's very cheap.|I'm expensive.|This is too short time. >> expensive는 비싸다는 뜻이에요.
사기로 정했을 때는?|OK, I'll take it.|OK, I'll bring me.|No, thank you.|I take off it. >> I'll take it은 '이걸로 할게요'예요.
사지 않고 정중히 물러날 때는?|No, thank you. I'm just looking.|No! Bad bag.|I'll take it.|Give me money. >> just looking은 '그냥 보는 중'이에요.` },
});

U.fill('en', 'S1-10', {
  read: { title: '파티에 오는 길', intro: '읽기 전에: 가상의 초대 안내 메시지예요. 도는 방향을 순서대로 따라가 보세요.', lines: `Hi, here are the directions to my apartment.|안녕, 우리 집에 오는 길이야.
Take the subway to Central Station.|지하철을 타고 센트럴역까지 와.
Use Exit 2.|2번 출구로 나와.
Go straight down Maple Avenue for two blocks.|메이플 애비뉴를 따라 두 블록 직진해.
Turn left at the bank.|은행에서 왼쪽으로 돌아.
Walk past the library.|도서관을 지나서 걸어.
Don't turn at the first corner.|첫 번째 모퉁이에서는 돌지 마.
Turn right at the second corner.|두 번째 모퉁이에서 오른쪽으로 돌아.
My building is on your left, next to a flower shop.|우리 건물은 왼편, 꽃집 옆에 있어.
Call me if you get lost.|길을 잃으면 전화해.`, qs: `몇 번 출구로 나와야 하나요?|2번|1번|3번|4번 >> Use Exit 2.
은행에서는 어느 쪽으로 도나요?|왼쪽|오른쪽|직진|돌아가기 >> Turn left at the bank.
건물 옆에 있는 것은?|꽃집|은행|도서관|지하철역 >> next to a flower shop.` },
  gate: { qs: `친구가 지금 우체국 앞이에요. "곧장 가."를 전화로 말하면?|Go straight.|You go straightly.|Going straight.|Goes straight. >> 길 안내는 동사원형으로 시작해요.
"은행에서 오른쪽으로 돌아."는?|Turn right at the bank.|Turn right of the bank at.|Right turning the bank.|Turn to right in bank. >> turn right at + 기준 건물이에요.
"왼쪽으로 돌지 마."는?|Don't turn left.|Not turn left.|No turns you left.|Doesn't turn left. >> 금지 명령은 Don't + 동사원형이에요.
약속 카페가 오른편에 있을 때는?|It's on your right.|It's in your right.|It's at you right.|You're right. >> on your right는 '오른편에'예요.
친구: "Sorry, I'm lost." 먼저 물을 말은?|What can you see?|What do you do?|How old are you?|Where are you from? >> 주위에 보이는 것을 물으면 위치를 알 수 있어요.` },
});

U.fill('en', 'S1-11', {
  meet: { scene: '기차역 매표창구. 승객이 왕복표를 사고 시간과 승강장을 확인해요.', lines: `A: Next, please. Where to?|다음 분, 어디까지 가세요?
B: A round-trip ticket to Boston, please.|보스턴 왕복표 한 장 주세요.
A: When do you want to come back?|언제 돌아오세요?
B: On Sunday evening.|일요일 저녁에요.
A: That's sixty-two dollars.|62달러입니다.
B: What time does the next train leave?|다음 기차는 몇 시에 출발해요?
A: At ten fifteen, from platform four.|10시 15분에 4번 승강장에서요.
B: How long does it take by train?|기차로 얼마나 걸려요?
A: About four hours. By bus, it takes five.|약 4시간이요. 버스로는 5시간 걸려요.
B: OK. I'll go by train.|좋아요. 기차로 갈게요.` },
  read: { title: '나의 통근길', intro: '읽기 전에: 가상의 직장인이 쓴 글이에요. by, on, in이 어디에 붙는지 눈여겨보세요.', lines: `I live outside the city, and my office is downtown.|저는 시 외곽에 살고 사무실은 도심에 있어요.
I usually go to work by train.|보통 기차로 출근해요.
First, I walk to the station. It takes ten minutes on foot.|먼저 역까지 걸어가요. 걸어서 10분 걸려요.
My train leaves at 7:40.|제 기차는 7시 40분에 출발해요.
On the train, I listen to music.|기차 안에서는 음악을 들어요.
I get off at Hill Station and take the number 12 bus.|힐역에서 내려 12번 버스를 타요.
On the bus, I check my messages.|버스에서는 메시지를 확인해요.
The whole trip takes about fifty minutes.|전체는 50분쯤 걸려요.
On rainy days, I sometimes go in my friend's car.|비 오는 날에는 가끔 친구 차를 타요.
On Saturdays, I don't take the train. I ride my bike.|토요일에는 기차를 안 타고 자전거를 타요.`, qs: `역까지는 어떻게 가나요?|걸어서|버스로|자전거로|친구 차로 >> on foot은 '걸어서'예요.
기차는 몇 시에 출발하나요?|7시 40분|7시 14분|10시 15분|12시 >> My train leaves at 7:40.
토요일에 타는 것은?|자전거|기차|버스|자동차 >> I ride my bike.` },
  gate: { qs: `터미널에서 버스가 취소됐어요. 다른 방법을 묻는 말은?|Can I go there by train?|Can I go there on train by?|Do I go there with train?|Am I a train there? >> by + 교통수단(관사 없이)이에요.
"버스를 타고 있어요(안에 있어요)."는?|I'm on the bus.|I'm by the bus.|I'm at bus.|I'm on bus by. >> 버스·기차 안은 on the를 써요.
"택시 안에서"는?|in a taxi|on a taxi|by a taxi|at taxi >> 자동차·택시 안은 in이에요.
표를 다음 시간으로 바꾸고 싶어요.|Can I change my ticket to the next one?|Can I exchange me to next?|I change you a ticket.|Do you change your clothes? >> change my ticket은 '표를 바꾸다'예요.
"어느 승강장이에요?"는?|Which platform is it?|How platform is it?|What time is it?|Who's the platform? >> 정해진 것 중 고를 때 Which를 써요.` },
});

U.fill('en', 'S1-12', {
  meet: { scene: '한국에 있는 가족과의 영상통화. 화면 속에서 벌어지는 일을 중계해요.', lines: `A: Hi! What are you doing right now?|안녕! 지금 뭐 하고 있어?
B: I'm making dinner. Can you see the kitchen?|저녁 만들고 있어. 부엌 보여?
A: Yes. Who's that? What's he doing?|응. 저 사람 누구야? 뭐 하는 거야?
B: That's my roommate. He's setting the table.|내 룸메이트야. 식탁 차리고 있어.
A: Is he cooking, too?|저 사람도 요리해?
B: No, he isn't. He usually cooks, but today he's helping me.|아니. 보통은 그가 요리하는데 오늘은 날 도와주고 있어.
A: What's that noise?|저 소리는 뭐야?
B: Our neighbors are having a party. They're laughing a lot.|이웃들이 파티 중이야. 많이 웃고 있어.
A: Sounds fun. Hold on, your dad is waving!|재밌겠다. 잠깐, 아빠가 손 흔드신다!` },
  vocab: `video call|영상통화|Let's have a video call.|영상통화 하자.
screen|화면|Look at the screen.|화면을 봐.
set the table|식탁을 차리다|He is setting the table.|그는 식탁을 차리고 있어요.
have a party|파티를 하다|They're having a party.|그들은 파티를 하고 있어요.
wave|손을 흔들다|The girl is waving.|그 여자아이가 손을 흔들고 있어요.
laugh|웃다|We are laughing.|우리는 웃고 있어요.
smile|미소 짓다|She's smiling at you.|그녀가 너를 보며 웃고 있어.
dance|춤추다|My dad is dancing.|아빠가 춤추고 있어요.
take a picture|사진을 찍다|I'm taking a picture.|사진을 찍고 있어요.
walk the dog|개를 산책시키다|He is walking the dog.|그는 개를 산책시키고 있어요.
water the plants|화분에 물을 주다|Mom is watering the plants.|엄마가 화분에 물을 주고 있어요.
chat|수다 떨다|They're chatting on the sofa.|그들은 소파에서 수다를 떨고 있어요.
noise|소음|What's that noise?|저 소음은 뭐야?
Hold on.|잠깐만.|Hold on. I can't hear you.|잠깐만. 안 들려.
You're breaking up.|목소리가 끊겨.|Sorry, you're breaking up.|미안, 목소리가 끊겨.
Can you hear me?|내 말 들려?|Hello? Can you hear me?|여보세요? 내 말 들려?
at the moment|지금은|I'm busy at the moment.|지금은 바빠요.`,
  read: { title: '공원에서 보내는 실시간 메시지', intro: '읽기 전에: 가상의 메시지예요. 지금 하는 일과 평소 습관을 구별해 보세요.', lines: `I'm at River Park now.|지금 리버 공원에 있어.
The sun is shining, and a lot of people are walking.|해가 비치고 많은 사람이 걷고 있어.
Two children are flying a kite.|아이 둘이 연을 날리고 있어.
An old man is reading a newspaper on a bench.|할아버지 한 분이 벤치에서 신문을 읽고 계셔.
A woman is walking three dogs.|한 여자가 개 세 마리를 산책시키고 있어.
I usually run here in the morning.|나는 보통 아침에 여기서 달리기를 해.
But today I'm not running.|그런데 오늘은 달리지 않아.
I'm sitting under a tree and drinking iced tea.|나무 밑에 앉아 아이스티를 마시고 있어.
My phone is dying, so talk to you later!|휴대전화가 꺼지려고 해. 나중에 얘기하자!`, qs: `연을 날리는 사람은?|아이 둘|할아버지|여자|글쓴이 >> Two children are flying a kite.
글쓴이가 평소 아침에 하는 것은?|달리기|신문 읽기|개 산책|연날리기 >> I usually run here in the morning.
글쓴이는 지금 무엇을 하나요?|나무 밑에서 아이스티를 마셔요|달리고 있어요|벤치에서 신문을 읽어요|개를 산책시켜요 >> I'm sitting under a tree and drinking iced tea.` },
  gate: { qs: `파티 영상통화에서 "내 친구가 춤추고 있어."는?|My friend is dancing.|My friend dances now is.|My friend dancing.|My friend is dance. >> be동사 + -ing가 모두 필요해요.
"그들은 지금 뭐 하고 있어?"는?|What are they doing?|What do they doing?|What they are doing?|What is they doing? >> be동사가 주어 앞으로 나와요.
평소와 지금을 바르게 대비한 것은?|He usually drinks coffee, but today he's drinking tea.|He is usually drinking coffee, but today he drinks tea now.|He usually drink coffee, but today he drinking tea.|He drinking coffee usually, but he drinks tea now. >> 습관은 현재형, 지금은 진행형이에요.
"run"의 -ing형은?|running|runing|runeing|runnying >> 짧은 모음 + 자음 하나로 끝나면 자음을 겹쳐요.
"나는 네 말을 이해하고 있어(알겠어)."는?|I understand you.|I'm understanding you.|I understanding you.|I am understand you. >> understand는 상태를 나타내 진행형을 쓰지 않아요.` },
});

U.fill('en', 'S1-13', {
  meet: { scene: '여행 올 친구와의 통화. 이쪽 날씨를 알려 주고 옷을 권해요.', lines: `A: I'm flying to Seoul on Friday. What's the weather like there?|금요일에 서울 가. 거기 날씨 어때?
B: It's cold and windy this week.|이번 주는 춥고 바람이 불어.
A: Is it snowing?|눈 와?
B: No, it isn't, but it's freezing at night.|아니, 그런데 밤에는 꽁꽁 얼 만큼 추워.
A: What do I need?|뭐가 필요해?
B: Wear a warm coat and bring gloves.|따뜻한 코트 입고 장갑 챙겨 와.
A: Do I need an umbrella?|우산도 필요해?
B: No. It's dry. A scarf is a good idea.|아니. 건조해. 목도리는 있으면 좋아.
A: OK. It's going to be a cold trip!|알았어. 추운 여행이 되겠네!` },
  listen: { scene: '아침 라디오의 일기예보. 요일별 날씨와 옷차림 조언을 들어 보세요.', lines: `Good morning. Here's your weekend weather.|좋은 아침입니다. 주말 날씨를 전해 드립니다.
Today is Friday, and it's cloudy.|오늘은 금요일이고 흐립니다.
On Saturday, it's going to be sunny and warm.|토요일은 화창하고 따뜻하겠습니다.
The high is twenty-three degrees.|최고 기온은 23도입니다.
A light jacket is enough.|가벼운 재킷이면 충분합니다.
Sunday is very different.|일요일은 아주 다릅니다.
It's going to rain in the afternoon.|오후에 비가 오겠습니다.
It's going to be windy and cool.|바람이 불고 선선하겠습니다.
Take an umbrella and wear a sweater.|우산을 챙기고 스웨터를 입으세요.
Have a great weekend!|즐거운 주말 보내세요!`, qs: `토요일 날씨는?|화창하고 따뜻함|흐림|비|눈 >> sunny and warm이에요.
토요일 최고 기온은?|23도|32도|13도|20도 >> twenty-three degrees.
일요일에 챙기라고 한 것은?|우산|선글라스|장갑|모자 >> Take an umbrella.
비는 언제 오나요?|일요일 오후|토요일 아침|금요일 밤|일요일 새벽 >> It's going to rain in the afternoon.` },
  read: { title: '도시 여행 날씨 안내', intro: '읽기 전에: 가상의 여행 안내 글이에요. 계절마다 날씨와 옷차림을 정리해 보세요. 기온은 섭씨예요.', lines: `Welcome to Hill City.|힐 시티에 오신 것을 환영합니다.
It has four seasons.|이곳은 사계절이 있어요.
In spring, it's mild, but the mornings are chilly.|봄은 온화하지만 아침은 쌀쌀해요.
Bring a light jacket.|얇은 재킷을 가져오세요.
In summer, it's hot and humid.|여름은 덥고 습해요.
It often rains hard in July.|7월에는 비가 자주 세차게 와요.
Fall is the best season.|가을이 가장 좋은 계절이에요.
It's cool and sunny, and the sky is very clear.|선선하고 화창하며 하늘이 아주 맑아요.
In winter, it's often below zero.|겨울에는 영하일 때가 많아요.
Wear a heavy coat and warm boots.|두꺼운 코트와 따뜻한 부츠를 신고 오세요.`, qs: `여름 날씨는?|덥고 습함|선선하고 맑음|온화함|영하 >> hot and humid.
가장 좋은 계절이라고 한 것은?|가을|봄|여름|겨울 >> Fall is the best season.
겨울에 필요한 것은?|두꺼운 코트와 부츠|얇은 재킷|우산만|반바지 >> Wear a heavy coat and warm boots.` },
  gate: { qs: `예보에서 "It's going to rain."을 들었어요. 일행에게 권할 말은?|Take an umbrella.|Wear sunglasses.|Don't bring a jacket.|Go swimming. >> 비가 오니 우산을 챙겨요.
"오늘은 바람이 불어."는?|It's windy today.|Today is wind.|It winds today is.|There is windy today. >> 날씨는 it + be + 형용사예요.
"밖은 아주 추워."는?|It's very cold outside.|Outside is very coldly.|It has very cold outside.|I'm very cold outside weather. >> 날씨 주어는 it이에요.
아주 더운 날 옷차림을 권하면?|Wear a T-shirt.|Wear a heavy coat.|Put on gloves.|Wear two sweaters. >> 덥다면 T-shirt가 알맞아요.
"거기 날씨 어때?"는?|What's the weather like there?|How weather is there like?|What weather do you like it?|How is like the weather? >> What's the weather like?가 정해진 표현이에요.` },
});

U.fill('en', 'S1-14', {
  meet: { scene: '대학 사진 동아리 가입 면접. 회장이 할 수 있는 일을 물어요.', lines: `A: So, what can you do?|그래서 뭘 할 줄 알아요?
B: I can take good pictures.|사진을 잘 찍을 수 있어요.
A: Great. Can you edit them, too?|좋아요. 편집도 할 수 있어요?
B: Yes, I can, but I can't edit videos very well.|네, 그런데 영상 편집은 잘 못해요.
A: That's OK. Can you come on Fridays?|괜찮아요. 금요일에 올 수 있어요?
B: I can come after six.|6시 이후에는 올 수 있어요.
A: Can you drive?|운전할 수 있어요?
B: No, I can't. But I can carry the equipment.|아니요. 하지만 장비는 들 수 있어요.
A: Perfect. Can you help us this weekend?|완벽해요. 이번 주말에 도와줄 수 있어요?
B: Sure! Can I bring my own camera?|물론이죠! 제 카메라 가져가도 돼요?` },
  read: { title: '자원봉사자 모집 안내', intro: '읽기 전에: 가상의 동물 보호소 안내문이에요. 필요한 능력과 조건을 찾아보세요.', lines: `Can you help animals?|동물을 도울 수 있나요?
Happy Paws Shelter needs volunteers.|해피 포즈 보호소에서 자원봉사자를 찾아요.
You can walk dogs or clean rooms.|개를 산책시키거나 방을 청소할 수 있어요.
Can you take good photos?|사진을 잘 찍나요?
You can help our website.|우리 웹사이트를 도울 수 있어요.
You don't need experience.|경험은 필요 없어요.
We can teach you.|저희가 가르쳐 드릴 수 있어요.
Children under fifteen can't come alone.|15세 미만 어린이는 혼자 올 수 없어요.
You can choose Saturday or Sunday.|토요일이나 일요일을 고를 수 있어요.
Can you lift twenty pounds? Then you can carry dog food.|20파운드를 들 수 있나요? 그럼 사료를 나를 수 있어요.`, qs: `자원봉사에 꼭 필요하지 않은 것은?|경험|보호자 없이 올 수 있는 나이|도우려는 마음|요일 선택 >> You don't need experience.
사진을 잘 찍는 사람은 무엇을 도울 수 있나요?|웹사이트|요리|운전|청소만 >> You can help our website.
혼자 올 수 없는 사람은?|15세 미만 어린이|20세 성인|학생 모두|주말 봉사자 >> Children under fifteen can't come alone.` },
  gate: { qs: `지원서 면접에서 "요리를 할 수 있어요."는?|I can cook.|I can to cook.|I can cooking.|I cans cook. >> can 뒤에는 동사원형이에요.
"저는 수영을 잘 못해요."는?|I can't swim very well.|I don't can swim well.|I can't swimming very good.|I'm not can swim. >> can의 부정은 can't, 잘은 well이에요.
맡을 수 있는 일을 묻는 말은?|What can I do to help?|What I can do help?|What do I can help?|What can I to help? >> What + can + 주어 + 동사원형이에요.
도움을 정중히 청하는 말은?|Can you help me, please?|You help me can.|Can you helping me?|Help can you to me? >> Can you ...?는 부탁이에요.
"금요일에 일찍 가도 될까요?"는?|Can I leave early on Friday?|Can I leaving early on Friday?|Do I can leave early Friday?|Am I leave early on Friday? >> Can I ...?로 허락을 구해요.` },
});

U.fill('en', 'S1-15', {
  meet: { scene: '월요일 아침 사무실. 동료가 지난 주말과 어제 일을 물어요.', lines: `A: Good morning! How was your day yesterday?|좋은 아침! 어제 어땠어요?
B: It was long. I was really tired.|길었어요. 정말 피곤했어요.
A: What happened?|무슨 일 있었어요?
B: My sister moved, so I helped her all day.|언니가 이사해서 온종일 도왔어요.
A: Did you finish?|다 끝냈어요?
B: No, we didn't. We carried boxes until nine.|아니요. 9시까지 상자를 날랐어요.
A: Wow. Did you eat anything?|와. 뭐 좀 먹었어요?
B: Yes, we ordered pizza. How about you?|네, 피자를 시켜 먹었어요. 당신은요?
A: I went to a museum and watched a movie.|저는 박물관에 갔다가 영화를 봤어요.` },
  vocab: `yesterday|어제|I was busy yesterday.|어제 바빴어요.
last weekend|지난 주말|Last weekend was fun.|지난 주말은 즐거웠어요.
ago|~ 전에|I came home an hour ago.|한 시간 전에 집에 왔어요.
all day|온종일|It rained all day.|온종일 비가 왔어요.
move|이사하다|We moved in May.|우리는 5월에 이사했어요.
order|주문하다|We ordered pizza.|우리는 피자를 주문했어요.
finish|끝내다|I finished my report.|보고서를 끝냈어요.
arrive|도착하다|He arrived at ten.|그는 10시에 도착했어요.
forget|잊다|I forgot my key.|열쇠를 잊었어요.
lose|잃어버리다|I lost my wallet.|지갑을 잃어버렸어요.
wake up late|늦게 일어나다|I woke up late.|늦게 일어났어요.
miss the bus|버스를 놓치다|She missed the bus.|그녀는 버스를 놓쳤어요.
have a good time|즐거운 시간을 보내다|We had a good time.|우리는 즐거운 시간을 보냈어요.
stay home|집에 있다|I stayed home last night.|어젯밤에는 집에 있었어요.
go to bed|잠자리에 들다|I went to bed early.|일찍 잠자리에 들었어요.
How was your day?|하루 어땠어요?|How was your day yesterday?|어제 하루 어땠어요?
What happened?|무슨 일 있었어요?|You look tired. What happened?|피곤해 보여요. 무슨 일 있었어요?`,
  read: { title: '유나의 일기', intro: '읽기 전에: 가상의 일기예요. 규칙 과거형과 불규칙 과거형을 표시하며 읽어 보세요.', lines: `Yesterday was not my day.|어제는 영 내 날이 아니었다.
I woke up late because my phone was off.|휴대전화가 꺼져 있어서 늦게 일어났다.
I didn't eat breakfast.|아침을 못 먹었다.
I ran to the station, but I missed the train.|역까지 뛰었지만 기차를 놓쳤다.
I arrived at work at ten.|10시에 직장에 도착했다.
My boss wasn't angry.|상사는 화내지 않았다.
At lunch, I lost my wallet.|점심때 지갑을 잃어버렸다.
A man at the cafe found it.|카페의 어떤 남자분이 찾아 주었다.
I said thank you and bought him a coffee.|고맙다고 하고 커피를 사 드렸다.
In the evening, I stayed home and went to bed early.|저녁에는 집에 있다가 일찍 잤다.`, qs: `유나가 늦게 일어난 까닭은?|휴대전화가 꺼져 있어서|기차가 늦어서|밤새 일해서|비가 와서 >> because my phone was off.
지갑을 찾아 준 사람은?|카페의 남자|상사|역무원|친구 >> A man at the cafe found it.
저녁에 유나는?|집에 있다가 일찍 잤어요|영화를 봤어요|커피를 마시러 갔어요|늦게까지 일했어요 >> stayed home and went to bed early.` },
  gate: { qs: `지각한 다음 날 "어제 늦게 일어났어요."는?|I woke up late yesterday.|I wake up late yesterday.|I waked up late yesterday.|I was woke up late yesterday. >> wake의 과거형은 woke예요.
"버스가 오지 않았어요."는?|The bus didn't come.|The bus didn't came.|The bus doesn't came.|The bus wasn't come. >> didn't 뒤에는 동사원형이에요.
"어젯밤에 잘 잤어요?"는?|Did you sleep well last night?|Did you slept well last night?|Were you sleep well last night?|Do you slept well last night? >> Did + 주어 + 동사원형이에요.
"저는 아팠어요."는?|I was sick.|I were sick.|I did sick.|I am sick yesterday. >> I의 be동사 과거는 was예요.
상사가 "What happened?"라고 물었어요. 알맞은 설명은?|I missed the train, so I was late.|I miss the train tomorrow.|I'm going to be late yesterday.|I did missing train. >> 과거의 일은 과거형으로, so로 결과를 이어요.` },
});

U.fill('en', 'S1-16', {
  read: { title: '주말 약속 메시지', intro: '읽기 전에: 두 친구가 주고받은 가상의 메시지예요. 약속이 어떻게 바뀌는지 따라가 보세요.', lines: `Jen: Are you doing anything on Saturday?|젠: 토요일에 뭐 해?
Paul: I'm going to clean my room in the morning, but I'm free after two.|폴: 아침에는 방 청소할 건데 2시 이후에는 한가해.
Jen: Let's go to the new art museum.|젠: 새 미술관에 가자.
Paul: Sounds great. How about three o'clock?|폴: 좋아. 3시 어때?
Jen: Perfect. Let's meet at the front door.|젠: 딱 좋아. 정문에서 만나자.
Paul: Sorry, Jen. I can't make it on Saturday.|폴: 미안해, 젠. 토요일에 못 갈 것 같아.
Paul: My parents are going to visit me.|폴: 부모님이 오실 거야.
Jen: No problem. How about Sunday?|젠: 괜찮아. 일요일은 어때?
Paul: Sunday works for me. Same time, same place?|폴: 일요일 좋아. 같은 시간, 같은 장소?
Jen: Yes. See you then!|젠: 응. 그때 봐!`, qs: `두 사람은 어디에 가기로 했나요?|미술관|영화관|공원|폴의 집 >> Let's go to the new art museum.
폴이 토요일에 못 가는 까닭은?|부모님이 오셔서|방 청소 때문에|일을 해야 해서|아파서 >> My parents are going to visit me.
최종 약속은?|일요일 3시, 정문|토요일 3시, 정문|일요일 2시, 방|토요일 2시, 미술관 >> Sunday, same time, same place예요.` },
  gate: { qs: `친구: "Let's meet on Friday." 그날 일이 있어요. 알맞은 말은?|Sorry, I can't make it on Friday. How about Saturday?|Yes, see you Friday.|No. Friday is bad day you.|I don't meet. >> 못 간다고 말하고 다른 날을 제안해요.
"영화 보러 가자."는?|Let's go to a movie.|Let's to go to a movie.|Let's going to a movie.|Let go we to a movie. >> Let's + 동사원형이에요.
"나는 내일 할머니를 뵐 거야."는?|I'm going to visit my grandmother tomorrow.|I'm going visit my grandmother tomorrow.|I go to visiting my grandmother tomorrow.|I'm going to visiting my grandmother tomorrow. >> be going to + 동사원형이에요.
"6시에 역에서 만나자."는?|Let's meet at the station at six.|Let's meet in six at station on.|Let's meet on six at the station.|Let's meet at the station on six. >> 시각과 지점에는 at을 써요.
친구: "Sunday works for me." 무슨 뜻일까요?|일요일 괜찮아|일요일에 일해|일요일은 안 돼|일요일에 걸어가 >> work for me는 '나에게 맞다'예요.` },
});
