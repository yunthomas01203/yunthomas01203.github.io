// es S1 — 새로 쓴 부분 (need + gate)
U.fill('es', 'S1-01', {
  read: { title: '언어 교환 모임의 자기소개 게시판', intro: '읽기 전에: 가상의 게시글이에요. 글쓴이의 이름, 출신, 사는 곳을 찾아보세요.', lines: `¡Hola a todos!|여러분, 안녕하세요!
Me llamo Daniel Cruz, pero me dicen Dani.|제 이름은 다니엘 크루스인데, 다들 다니라고 불러요.
Soy de Guadalajara, en México.|저는 멕시코 과달라하라 출신이에요.
Ahora vivo en Busan.|지금은 부산에 살아요.
Soy cocinero en un restaurante pequeño.|작은 식당의 요리사예요.
Hablo español y un poco de inglés.|스페인어와 영어 조금을 해요.
Mi coreano no es muy bueno todavía.|제 한국어는 아직 서툴러요.
Los lunes estoy libre.|월요일에는 시간이 있어요.
¿Y tú?|너는?
¿Cómo te llamas?|이름이 뭐야?
¿Dónde vives?|어디 살아?
Mucho gusto.|반가워요.`, qs: `다니는 어디 출신인가요?|멕시코 과달라하라|부산|멕시코시티|마드리드 >> Soy de Guadalajara. 부산은 지금 사는 곳이에요.
다니의 직업은?|요리사|선생님|학생|점원 >> Soy cocinero.
다니가 시간이 있는 날은?|월요일|토요일|일요일|금요일 >> Los lunes estoy libre.` },
  gate: { qs: `기숙사 첫날 룸메이트에게 이름을 묻는 말은?|¿Cómo te llamas?|¿Cómo te llamo?|¿Dónde te llamas?|¿Cómo me llamas tú nombre? >> tú에게는 te llamas예요.
"나는 서울 출신이야."는?|Soy de Seúl.|Estoy de Seúl.|Soy en Seúl.|Vivo de Seúl. >> 출신은 ser de예요.
"지금은 대전에 살아."는?|Ahora vivo en Daejeon.|Ahora soy en Daejeon.|Ahora vivo de Daejeon.|Ahora vives en Daejeon. >> 사는 곳은 vivir en, 내 이야기는 vivo예요.
룸메이트가 "¿De dónde eres?"라고 물었어요. 알맞은 대답은?|Soy de Corea.|Me llamo Sumin.|Estoy bien.|Vivo aquí desde hoy. >> de dónde는 출신을 물어요.
내 소개 뒤에 되묻는 말은?|¿Y tú?|¿Y yo?|¿Qué hora es?|¿Cuánto es? >> ¿Y tú?는 '너는?'이에요.` },
});

U.fill('es', 'S1-02', {
  meet: { scene: '국제 행사 접수대. 직원이 명단을 보며 국적과 직업을 확인하는데, 정보가 조금 틀렸어요.', lines: `A: Buenos días. ¿Usted es la señora Han?|안녕하세요. 한 선생님이신가요?
B: Sí, soy yo.|네, 저예요.
A: Usted es japonesa, ¿verdad?|일본 분이시죠?
B: No, no soy japonesa. Soy coreana.|아니요, 일본 사람이 아니에요. 한국 사람이에요.
A: Perdón. ¿Es periodista?|죄송해요. 기자이신가요?
B: No, soy ingeniera.|아니요, 엔지니어예요.
A: ¿Y el señor? ¿Es su colega?|그럼 이 남자분은요? 동료이신가요?
B: Sí. Él es argentino y es arquitecto.|네. 그는 아르헨티나 사람이고 건축가예요.
A: Muy bien. Bienvenidos.|좋아요. 환영합니다.` },
  vocab: `el ingeniero / la ingeniera|엔지니어|Mi padre es ingeniero.|우리 아버지는 엔지니어예요.
el enfermero / la enfermera|간호사|Ana es enfermera.|아나는 간호사예요.
el cocinero / la cocinera|요리사|Soy cocinera.|저는 요리사예요.
el/la periodista|기자|Él es periodista.|그는 기자예요.
el arquitecto / la arquitecta|건축가|Lucía es arquitecta.|루시아는 건축가예요.
el diseñador / la diseñadora|디자이너|Soy diseñador.|저는 디자이너예요.
el vendedor / la vendedora|판매원|Es vendedora en una tienda.|그녀는 가게 판매원이에요.
el funcionario / la funcionaria|공무원|Mi madre es funcionaria.|우리 어머니는 공무원이에요.
japonés / japonesa|일본의, 일본 사람|Kenji es japonés.|켄지는 일본 사람이에요.
argentino / argentina|아르헨티나의|Ella es argentina.|그녀는 아르헨티나 사람이에요.
francés / francesa|프랑스의|Marie es francesa.|마리는 프랑스 사람이에요.
estadounidense|미국의|Soy estadounidense.|저는 미국 사람이에요.
¿A qué se dedica?|무슨 일을 하세요?|Señor Kim, ¿a qué se dedica?|김 선생님, 무슨 일 하세요?
trabajar de …|…로 일하다|Trabajo de camarero.|웨이터로 일해요.
¿verdad?|그렇죠?|Eres coreano, ¿verdad?|너 한국 사람이지?
Soy yo.|저예요.|¿La señora Park? — Soy yo.|박 선생님이요? — 저예요.
la tarjeta de presentación|명함|Aquí tiene mi tarjeta de presentación.|여기 제 명함이에요.`,
  read: { title: '행사 참가자 프로필', intro: '읽기 전에: 가상의 국제 행사 안내지예요. 국적과 직업이 남성형인지 여성형인지 살펴보세요.', lines: `Les presentamos a tres invitados.|초대 손님 세 분을 소개합니다.
Laura Gómez es colombiana.|라우라 고메스는 콜롬비아 사람이에요.
Es médica en Bogotá.|보고타의 의사예요.
Pierre Martin es francés.|피에르 마르탱은 프랑스 사람이에요.
Es cocinero y también profesor.|요리사이자 선생님이에요.
Yui Sato es japonesa.|사토 유이는 일본 사람이에요.
No es ingeniera: es diseñadora.|엔지니어가 아니라 디자이너예요.
Los tres hablan inglés.|세 사람 모두 영어를 해요.
La charla es a las diez.|강연은 10시예요.`, qs: `라우라의 직업은?|의사|간호사|디자이너|요리사 >> Es médica.
유이의 직업은?|디자이너|엔지니어|기자|선생님 >> No es ingeniera: es diseñadora.
피에르에 대해 맞는 것은?|프랑스 사람이고 요리사예요|콜롬비아 사람이에요|영어를 못 해요|여성이에요 >> francés, cocinero.` },
  gate: { qs: `명찰에 "Marta — Perú — periodista"라고 써 있어요. 다른 사람에게 바르게 소개한 말은?|Ella es Marta. Es peruana y es periodista.|Ella es Marta. Es peruano y es un periodista.|Ella es Marta. Está peruana y está periodista.|Ella es Marta. Es Perú y es periodisto. >> 여성은 peruana, 직업 앞에는 관사를 쓰지 않아요.
남성 "Kevin — Estados Unidos — enfermero"를 소개하면?|Él es estadounidense y es enfermero.|Él es estadounidenso y es enfermero.|Él es estadounidense y es enfermera.|Él es un Estados Unidos enfermero. >> -ense는 남녀 모양이 같아요.
참가자가 "¿Usted es china?"라고 물었어요. 나는 한국 여성이에요.|No, no soy china. Soy coreana.|No, soy no china. Soy coreano.|Sí, no soy china.|No, no es china. Es coreana. >> 첫 no는 '아니요', 둘째 no는 동사 앞이에요.
국적의 표기로 맞는 것은?|Soy mexicano.|Soy Mexicano.|Soy de mexicano.|Soy México. >> 국적은 소문자로 쓰고 de를 붙이지 않아요.
"안나는 건축가예요."는?|Anna es arquitecta.|Anna es una arquitecto.|Anna está arquitecta.|Anna es arquitecto y ella. >> 여성형 arquitecta를 관사 없이 써요.` },
});

U.fill('es', 'S1-03', {
  meet: { scene: '홈스테이 첫 주. 호스트 가정의 어머니가 거실의 가족사진을 보여 줘요.', lines: `A: Mira, esta es mi familia.|봐, 이게 우리 가족이야.
B: ¡Qué bonita! ¿Quién es él?|정말 보기 좋아요! 이분은 누구예요?
A: Es mi marido, Carlos. Y estos son mis hijos.|내 남편 카를로스야. 그리고 얘들은 내 아이들이고.
B: ¿Cuántos hijos tiene?|자녀가 몇 명이에요?
A: Tengo dos: Lucas y Sara.|둘이야: 루카스와 사라.
B: ¿Cuántos años tienen?|몇 살이에요?
A: Lucas tiene veinte años y Sara tiene quince.|루카스는 스무 살, 사라는 열다섯 살이야.
A: ¿Y tú? ¿Tienes hermanos?|너는? 형제자매 있니?
B: Sí, tengo un hermano mayor. Su nombre es Jun.|네, 형이 하나 있어요. 이름은 준이에요.` },
  read: { title: '우리 가족 가계도', intro: '읽기 전에: 가상의 학생이 쓴 가족 소개예요. 누가 누구의 가족인지 선으로 이어 보세요.', lines: `Me llamo Elena y esta es mi familia.|제 이름은 엘레나이고 이게 우리 가족이에요.
Mis abuelos se llaman Pedro y Rosa.|조부모님 성함은 페드로와 로사예요.
Mi abuelo tiene setenta y dos años.|할아버지는 일흔두 살이에요.
Mi padre se llama Jorge.|아버지 성함은 호르헤예요.
Mi madre, Carmen, es enfermera.|어머니 카르멘은 간호사예요.
Tengo un hermano, Pablo.|남동생 파블로가 있어요.
Pablo tiene doce años.|파블로는 열두 살이에요.
Mi tía Luisa tiene dos hijas.|루이사 고모는 딸이 둘이에요.
Sus hijas son mis primas.|고모의 딸들은 제 사촌이에요.
Nuestro perro se llama Coco.|우리 개의 이름은 코코예요.`, qs: `할아버지의 나이는?|72세|62세|27세|12세 >> setenta y dos.
엘레나의 어머니 직업은?|간호사|의사|선생님|요리사 >> Mi madre, Carmen, es enfermera.
엘레나의 사촌은 누구인가요?|루이사의 딸들|파블로|카르멘|코코 >> Sus hijas son mis primas.` },
  gate: { qs: `친구의 가족사진 속 여자가 누구인지 묻는 말은?|¿Quién es ella?|¿Qué es ella?|¿Quién son ella?|¿Dónde es ella? >> 사람은 quién, 한 명은 es예요.
친구에게 형제자매가 있는지 묻는 말은?|¿Tienes hermanos?|¿Eres hermanos?|¿Tiene tú hermanos?|¿Hay tienes hermanos? >> '있다'는 tener로 말해요.
"우리 부모님은 부산에 계셔."는?|Mis padres están en Busan.|Mi padres están en Busan.|Mis padres está en Busan.|Mis padres son tienen Busan. >> 여럿이면 mis, están이에요.
친구: "Mi hermana tiene ocho años." 뜻은?|여동생(누나)이 여덟 살이에요|여동생이 여덟 명이에요|여동생이 8년째 살아요|여동생이 8시에 와요 >> 나이는 tener + 숫자 + años예요.
"그녀의 아들들"을 바르게 말한 것은?|sus hijos|su hijos|sus hijo|ella hijos >> 가진 대상이 여럿이면 sus예요.` },
});

U.fill('es', 'S1-04', {
  meet: { scene: '친구가 내 선생님을 역에서 마중하러 가요. 처음 보는 사람이라 생김새와 성격을 물어요.', lines: `A: ¿Cómo es tu profesora?|너희 선생님은 어떤 분이야?
B: Es alta y delgada.|키가 크고 날씬하셔.
A: ¿Cómo tiene el pelo?|머리는 어때?
B: Tiene el pelo corto y negro.|짧은 검은 머리야.
A: ¿Lleva gafas?|안경을 쓰셔?
B: Sí, lleva gafas rojas.|응, 빨간 안경을 쓰셔.
A: ¿Y cómo es? ¿Es seria?|성격은? 진지하신 편이야?
B: No, es muy simpática y divertida.|아니, 아주 상냥하고 재미있으셔.
A: Perfecto. Gracias.|완벽해. 고마워.` },
  read: { title: '내 친구 마리오', intro: '읽기 전에: 가상의 학생이 친구를 소개한 글이에요. 외모 말과 성격 말을 나눠 보세요.', lines: `Mi mejor amigo se llama Mario.|내 가장 친한 친구는 마리오예요.
Es bajo y un poco gordito.|키가 작고 조금 통통해요.
Tiene el pelo rizado y castaño.|갈색 곱슬머리예요.
Sus ojos son grandes y verdes.|눈은 크고 초록색이에요.
Lleva barba.|수염을 길러요.
Mario es muy alegre.|마리오는 아주 쾌활해요.
También es generoso con sus amigos.|친구들에게 인심도 좋아요.
Es un poco tímido con la gente nueva.|낯선 사람에게는 좀 수줍어해요.
Su novia, Julia, es alta y muy habladora.|여자 친구 훌리아는 키가 크고 말이 아주 많아요.`, qs: `마리오의 머리는?|갈색 곱슬머리|검은 직모|금발 곱슬머리|짧은 흰머리 >> pelo rizado y castaño.
마리오가 낯선 사람에게 보이는 모습은?|조금 수줍다|아주 말이 많다|화를 잘 낸다|거만하다 >> un poco tímido.
말이 많은 사람은?|훌리아|마리오|둘 다|글쓴이 >> Julia es muy habladora.` },
  gate: { qs: `안내 데스크에서 잃어버린 일행(남성)을 설명해요. "키가 크고 마른 편이에요."는?|Es alto y delgado.|Es alta y delgada.|Está alto y delgada.|Tiene alto y delgado. >> 남성은 alto, delgado이고 생김새는 ser예요.
"머리가 길고 검어요."는?|Tiene el pelo largo y negro.|Tiene el pelo larga y negra.|Es el pelo largo y negro.|Tiene la pelo largo y negro. >> pelo는 남성 명사이고 tener로 말해요.
"파란 셔츠를 입고 있어요."는?|Lleva una camisa azul.|Lleva un camisa azul.|Lleva una azul camisa.|Es una camisa azul. >> 입고 걸친 것은 llevar, 색은 명사 뒤에 와요.
여자 일행 둘을 묘사해요. "둘 다 금발이에요."는?|Las dos son rubias.|Las dos son rubio.|Las dos es rubias.|Los dos son rubias. >> 여성 복수는 las, son, rubias로 맞춰요.
직원이 "¿Cómo es su amigo?"라고 물었어요. 묻는 것은?|생김새나 성격|지금 기분|사는 곳|나이 >> cómo es는 어떤 사람인지 물어요. cómo está는 안부예요.` },
});

U.fill('es', 'S1-05', {
  meet: { scene: '이사 온 첫날. 새 이웃에게 동네 시설이 어디 있는지 물어요.', lines: `A: Perdona, ¿hay una farmacia por aquí?|실례지만 이 근처에 약국 있어요?
B: Sí, hay una en la calle Sol.|네, 솔 거리에 하나 있어요.
A: ¿Está lejos?|멀어요?
B: No, está muy cerca. Está al lado del banco.|아니요, 아주 가까워요. 은행 옆이에요.
A: ¿Y hay un supermercado?|슈퍼마켓도 있어요?
B: Hay dos. El grande está enfrente del parque.|두 곳 있어요. 큰 곳은 공원 맞은편이에요.
A: ¿Hay una estación de metro?|지하철역은 있어요?
B: No, no hay metro, pero hay una parada de autobús en la esquina.|아니요, 지하철은 없는데 모퉁이에 버스 정류장이 있어요.
A: Muchas gracias, vecino.|정말 고마워요, 이웃님.` },
  read: { title: '숙소 안내문: 우리 동네', intro: '읽기 전에: 가상의 숙소에서 손님에게 주는 안내문이에요. 지도를 그려 가며 읽어 보세요.', lines: `Bienvenidos a la Casa Verde.|카사 베르데에 오신 것을 환영합니다.
Nuestro barrio es tranquilo y bonito.|우리 동네는 조용하고 예뻐요.
Hay una panadería al lado de la casa.|집 옆에 빵집이 있어요.
La farmacia está enfrente de la panadería.|약국은 빵집 맞은편에 있어요.
Hay un parque grande cerca de aquí.|이 근처에 큰 공원이 있어요.
El parque está detrás de la iglesia.|공원은 성당 뒤에 있어요.
La parada del autobús está delante del banco.|버스 정류장은 은행 앞에 있어요.
El museo está lejos del centro del barrio.|박물관은 동네 중심에서 멀어요.
No hay cajero en esta calle.|이 거리에는 현금 인출기가 없어요.`, qs: `집 옆에 있는 것은?|빵집|약국|은행|박물관 >> Hay una panadería al lado de la casa.
공원은 어디에 있나요?|성당 뒤|은행 앞|빵집 맞은편|박물관 옆 >> detrás de la iglesia.
이 거리에 없는 것은?|현금 인출기|빵집|정류장|약국 >> No hay cajero en esta calle.` },
  gate: { qs: `손님이 "¿Hay un cajero cerca?"라고 물었어요. 지도에 하나 있을 때 알맞은 대답은?|Sí, hay uno. Está al lado del hotel.|Sí, está uno. Hay al lado del hotel.|Sí, hay el cajero. Es al lado de el hotel.|Sí, es uno. Está al lado el hotel. >> 있다는 hay, 위치는 estar, de + el = del이에요.
"약국은 어디 있어요?"는?|¿Dónde está la farmacia?|¿Dónde hay la farmacia?|¿Dónde es la farmacia?|¿Dónde está una farmacia? >> 정해진 것의 위치는 estar예요.
"슈퍼마켓은 은행과 공원 사이에 있어요."는?|El supermercado está entre el banco y el parque.|El supermercado hay entre el banco y el parque.|El supermercado está entre del banco a parque.|El supermercado es entre el banco y el parque. >> entre A y B예요.
"병원은 여기서 멀어요."는?|El hospital está lejos de aquí.|El hospital es lejos de aquí.|El hospital hay lejos aquí.|El hospital está lejos a aquí. >> estar lejos de예요.
"동네에 영화관이 두 개 있어요."는?|Hay dos cines en el barrio.|Están dos cines en el barrio.|Hay los dos cines en el barrio.|Son dos cines del hay barrio. >> 처음 알려 주는 것은 hay이고 el·los를 붙이지 않아요.` },
});

U.fill('es', 'S1-06', {
  meet: { scene: '학교 복도에서 오랜만에 만난 친구끼리 안부를 물어요.', lines: `A: ¡Hola, Sofía! ¿Cómo estás?|안녕, 소피아! 잘 지내?
B: Más o menos. Estoy muy cansada.|그럭저럭. 너무 피곤해.
A: ¿Qué te pasa?|무슨 일 있어?
B: Tengo exámenes y tengo mucho sueño.|시험이 있어서 너무 졸려.
A: ¿Estás nerviosa?|긴장돼?
B: Un poco. Y tengo hambre.|조금. 그리고 배고파.
A: Entonces, vamos a la cafetería. El café allí está muy rico.|그럼 카페테리아에 가자. 거기 커피 아주 맛있어.
B: ¡Qué bien! Eres muy amable.|좋다! 너 정말 친절하다.
A: Y hoy estoy contento, así que invito yo.|그리고 오늘 나 기분 좋으니까 내가 살게.` },
  read: { title: '친구에게 온 메시지', intro: '읽기 전에: 가상의 메시지예요. estar와 ser, tener가 각각 무엇을 말하는지 표시해 보세요.', lines: `Hola, Marcos:|마르코스, 안녕.
Hoy no estoy en la oficina.|나 오늘 사무실에 없어.
Estoy en casa porque estoy enfermo.|아파서 집에 있어.
Tengo fiebre y tengo frío.|열이 나고 추워.
No es grave, pero estoy muy cansado.|심각하진 않은데 너무 피곤해.
Mi hermana está aquí conmigo.|누나가 여기 나랑 있어.
Ella es enfermera y es muy buena.|누나는 간호사이고 아주 좋은 사람이야.
La reunión es a las tres, ¿verdad?|회의는 3시지?
¿Cómo estás tú?|너는 어때?`, qs: `마르코스에게 쓴 사람이 집에 있는 이유는?|아파서|휴가라서|누나 생일이라서|회의가 집에서 있어서 >> porque estoy enfermo.
글쓴이의 증상이 아닌 것은?|배고픔|열|추위|피로 >> fiebre, frío, cansado만 말했어요.
누나의 직업은?|간호사|의사|선생님|회사원 >> Ella es enfermera.` },
  gate: { qs: `결근한 동료에게 전화해 상태를 묻는 말은?|¿Cómo estás?|¿Cómo eres?|¿Qué eres hoy?|¿Dónde eres? >> 지금 상태는 estar예요.
"나 목말라."는?|Tengo sed.|Estoy sed.|Soy sed.|Tengo sediento. >> 몸의 느낌은 tener + 명사예요.
동료(여성)가 "Estoy enferma."라고 했어요. 알맞은 말은?|¡Qué pena! ¿Tienes fiebre?|¡Qué bien! Enhorabuena.|¿Eres enferma desde niña?|Mucho gusto. >> 아프다는 말에는 안타까움을 전하고 증상을 물어요.
"오늘은 내가 바빠(남성)."는?|Hoy estoy ocupado.|Hoy soy ocupado.|Hoy estoy ocupada.|Hoy tengo ocupado. >> 지금 상태는 estar, 남성은 -o예요.
"회의는 2층에서 해요."는? (행사가 열리는 곳)|La reunión es en el segundo piso.|La reunión hay en el segundo piso.|La reunión tiene en el segundo piso.|La reunión eres en el segundo piso. >> 행사가 열리는 장소는 ser로 말해요.` },
});

U.fill('es', 'S1-07', {
  meet: { scene: '동아리 신문 인터뷰. 대학생 기자가 직장인 선배의 평일을 물어요.', lines: `A: ¿Qué haces en un día normal?|평소 하루에 뭘 해요?
B: Trabajo en una oficina de nueve a seis.|9시부터 6시까지 사무실에서 일해요.
A: ¿A qué hora sales de casa?|집에서 몇 시에 나가요?
B: Salgo a las ocho y voy en metro.|8시에 나가서 지하철로 가요.
A: ¿Dónde comes?|점심은 어디서 먹어요?
B: Como con mis compañeros cerca de la oficina.|사무실 근처에서 동료들과 먹어요.
A: ¿Y por la tarde?|저녁에는요?
B: Hago ejercicio y después leo un poco.|운동하고 그다음에 책을 좀 읽어요.
A: ¿Y tú qué haces?|당신은 뭐 해요?
B: Yo estudio, pero también trabajo los sábados.|저는 공부하는데 토요일에는 일도 해요.` },
  read: { title: '교환 학생의 하루', intro: '읽기 전에: 가상의 교환 학생이 쓴 블로그예요. 시간 순서대로 동사에 표시해 보세요.', lines: `Soy estudiante de intercambio en Sevilla.|저는 세비야의 교환 학생이에요.
Por la mañana, tomo un café con leche.|아침에는 카페라테를 마셔요.
Salgo de casa a las ocho y media.|8시 반에 집을 나서요.
Voy a la universidad a pie.|대학까지 걸어가요.
Las clases empiezan a las nueve.|수업은 9시에 시작해요.
A las dos, como en casa con mi familia española.|2시에는 스페인 가족과 집에서 점심을 먹어요.
Por la tarde, estudio en la biblioteca.|오후에는 도서관에서 공부해요.
A veces corro por el parque.|가끔 공원에서 달려요.
Ceno a las nueve y media.|9시 반에 저녁을 먹어요.
Antes de dormir, escribo a mis padres.|자기 전에 부모님께 글을 써요.`, qs: `학교에는 어떻게 가나요?|걸어서|버스로|지하철로|자전거로 >> a pie.
점심은 누구와 먹나요?|스페인 가족|반 친구|혼자|부모님 >> con mi familia española.
자기 전에 하는 일은?|부모님께 글 쓰기|공원 달리기|도서관 공부|커피 마시기 >> Antes de dormir, escribo a mis padres.` },
  gate: { qs: `교환 학생에게 평일에 무엇을 하는지 묻는 말은?|¿Qué haces entre semana?|¿Qué hago entre semana tú?|¿Qué eres entre semana?|¿Qué hacer tú semana? >> tú에게는 haces예요.
"나는 7시에 집에서 나가."는?|Salgo de casa a las siete.|Salo de casa a las siete.|Salgo de casa en las siete.|Sale de casa a las siete yo. >> salir의 yo는 salgo, 시각 앞에는 a예요.
"그는 은행에서 일해."는?|Trabaja en un banco.|Trabajo en un banco él.|Trabajas en un banco.|Trabaja a un banco. >> él은 trabaja, 있는 곳은 en이에요.
"우리는 9시에 저녁을 먹고 11시에 자."의 동사로 맞는 것은?|cenamos, dormimos|cenemos, duermimos|cenan, duermen|cenamos, duermemos >> 우리 모양은 어간이 바뀌지 않아요.
친구: "Yo como a las doce." 나는 1시에 먹어요.|Pues yo como a la una.|Pues yo come a las una.|Pues yo comes a la una.|Pues yo como a las uno. >> 1시는 a la una, yo는 como예요.` },
});

U.fill('es', 'S1-08', {
  meet: { scene: '건강 상담실. 상담사가 아침 생활 습관을 물어요.', lines: `A: ¿A qué hora te levantas?|몇 시에 일어나요?
B: Me despierto a las seis, pero me levanto a las siete.|6시에 깨는데 7시에 일어나요.
A: ¿Una hora en la cama?|침대에서 한 시간이요?
B: Sí, miro el móvil. Después me ducho.|네, 휴대폰을 봐요. 그다음에 샤워해요.
A: ¿Desayunas?|아침은 먹어요?
B: A veces. Antes de desayunar, me visto.|가끔요. 아침 먹기 전에 옷을 입어요.
A: ¿Cuándo te cepillas los dientes?|이는 언제 닦아요?
B: Me cepillo los dientes después de desayunar.|아침 먹은 뒤에 닦아요.
A: ¿Y a qué hora te acuestas?|그럼 몇 시에 자요?
B: Me acuesto muy tarde, a la una.|아주 늦게, 1시에 자요.` },
  vocab: `cepillarse los dientes|이를 닦다|Me cepillo los dientes.|이를 닦아요.
peinarse|머리를 빗다|Me peino en el baño.|욕실에서 머리를 빗어요.
afeitarse|면도하다|Mi padre se afeita.|아버지는 면도해요.
maquillarse|화장하다|Ana se maquilla rápido.|아나는 빨리 화장해요.
secarse el pelo|머리를 말리다|Me seco el pelo.|머리를 말려요.
desayunar|아침을 먹다|Desayuno a las ocho.|8시에 아침을 먹어요.
el despertador|자명종|El despertador suena a las seis.|자명종이 6시에 울려요.
sonar|울리다|Suena el teléfono.|전화가 울려요.
la toalla|수건|¿Dónde está mi toalla?|내 수건 어디 있어?
el cepillo de dientes|칫솔|Es mi cepillo de dientes.|내 칫솔이에요.
el champú|샴푸|No hay champú.|샴푸가 없어요.
el espejo|거울|Me miro en el espejo.|거울을 봐요.
darse prisa|서두르다|Me doy prisa.|서둘러요.
poner la alarma|알람을 맞추다|Pongo la alarma a las siete.|7시에 알람을 맞춰요.
hacer la cama|잠자리를 정리하다|Hago la cama antes de salir.|나가기 전에 침대를 정리해요.
tener turno de noche|야간 근무다|Hoy tengo turno de noche.|오늘은 야간 근무예요.
primero … luego …|먼저 … 그다음 …|Primero me ducho, luego desayuno.|먼저 샤워하고 그다음 아침을 먹어요.`,
  read: { title: '야간 근무 간호사의 하루', intro: '읽기 전에: 가상의 인터뷰를 정리한 글이에요. 보통 사람과 무엇이 거꾸로인지 찾아보세요.', lines: `Marta es enfermera y tiene turno de noche.|마르타는 간호사이고 야간 근무를 해요.
Se despierta a las cuatro de la tarde.|오후 4시에 깨요.
Primero se ducha y luego se viste.|먼저 샤워하고 그다음 옷을 입어요.
Desayuna a las cinco, cuando otros meriendan.|남들이 간식을 먹는 5시에 아침을 먹어요.
Sale de casa a las ocho de la noche.|밤 8시에 집을 나서요.
Trabaja hasta las seis de la mañana.|새벽 6시까지 일해요.
Después de trabajar, vuelve a casa en autobús.|일이 끝나면 버스로 집에 돌아와요.
Cena a las siete de la mañana.|아침 7시에 저녁을 먹어요.
Se acuesta a las ocho y duerme ocho horas.|8시에 누워 여덟 시간 자요.`, qs: `마르타가 깨는 시각은?|오후 4시|오전 4시|오후 5시|밤 8시 >> a las cuatro de la tarde.
몇 시까지 일하나요?|새벽 6시|아침 7시|아침 8시|밤 8시 >> hasta las seis de la mañana.
집에 돌아올 때 타는 것은?|버스|지하철|택시|자전거 >> en autobús.` },
  gate: { qs: `야간 근무를 하는 사람에게 몇 시에 일어나는지 묻는 말은?|¿A qué hora te levantas?|¿A qué hora levantas te?|¿Qué hora te levanta?|¿A qué hora se levantas? >> tú는 te levantas예요.
"그는 오후 2시에 잠자리에 들어요."는?|Se acuesta a las dos de la tarde.|Se acosta a las dos de la tarde.|Me acuesta a las dos de la tarde.|Acuesta se a las dos de la tarde. >> acostarse는 o → ue, él은 se예요.
"일하러 가기 전에 샤워해."는?|Me ducho antes de ir al trabajo.|Me ducho antes ir al trabajo.|Me ducho antes de voy al trabajo.|Ducho me antes de ir el trabajo. >> antes de + 원형이에요.
요약해서 "그는 먼저 옷을 입고 그다음 아침을 먹어요."는?|Primero se viste y luego desayuna.|Primero se veste y luego desayuna.|Primero viste se y luego se desayuna.|Primero me viste y luego desayuno. >> vestirse는 e → i, desayunar는 재귀동사가 아니에요.
"나는 6시 반에 깨."는?|Me despierto a las seis y media.|Me desperto a las seis y media.|Despierto me en las seis y media.|Me despierto a la seis y medio. >> despertarse는 e → ie, 시각은 a las … y media예요.` },
});

U.fill('es', 'S1-09', {
  meet: { scene: '동아리 모임. 선배가 신입에게 취미를 묻고 함께할 활동을 찾아요.', lines: `A: ¿Qué te gusta hacer los fines de semana?|주말에 뭐 하는 걸 좋아해?
B: Me gusta mucho sacar fotos.|사진 찍는 걸 아주 좋아해요.
A: ¡A mí también! ¿Te gustan las montañas?|나도! 산 좋아해?
B: Sí, me gustan, pero no me gusta correr.|네, 좋아하는데 달리기는 안 좋아해요.
A: A mí tampoco. Prefiero caminar.|나도 안 좋아해. 걷는 게 더 좋아.
B: ¿Sabes nadar?|수영할 줄 아세요?
A: No, no sé. ¿Y tú?|아니, 몰라. 너는?
B: Yo sí. Pero me gusta más bailar.|저는 알아요. 그래도 춤추는 게 더 좋아요.
A: Entonces, el sábado vamos a la montaña y sacamos fotos.|그럼 토요일에 산에 가서 사진 찍자.` },
  read: { title: '취미 친구를 찾는 게시글', intro: '읽기 전에: 가상의 게시판 글이에요. 좋아하는 것과 싫어하는 것을 두 줄로 나눠 적어 보세요.', lines: `Hola, me llamo Nuria y busco compañeros.|안녕하세요, 누리아이고 함께할 사람을 찾아요.
Me encanta el cine, sobre todo las comedias.|영화를 아주 좋아해요. 특히 코미디를요.
También me gustan los juegos de mesa.|보드게임도 좋아해요.
No me gusta nada el fútbol.|축구는 전혀 안 좋아해요.
Sé tocar la guitarra un poco.|기타를 조금 칠 줄 알아요.
Quiero aprender a cocinar platos coreanos.|한국 요리를 배우고 싶어요.
Los viernes por la tarde tengo tiempo libre.|금요일 오후에 시간이 있어요.
¿Te gusta alguna de estas cosas?|이 중에 좋아하는 게 있나요?
¡Escríbeme!|연락 주세요!`, qs: `누리아가 특히 좋아하는 영화는?|코미디|공포|액션|만화 >> sobre todo las comedias.
누리아가 전혀 좋아하지 않는 것은?|축구|보드게임|영화|요리 >> No me gusta nada el fútbol.
누리아가 시간이 있는 때는?|금요일 오후|토요일 오전|일요일 저녁|월요일 오후 >> Los viernes por la tarde.` },
  gate: { qs: `여행 동행에게 박물관을 좋아하는지 묻는 말은?|¿Te gustan los museos?|¿Te gusta los museos?|¿Tú gustas los museos?|¿Te gustan museos los tú? >> 대상이 여럿이면 gustan이에요.
동행: "Me gusta la playa." 나도 좋아해요.|A mí también.|A mí tampoco.|Yo también gusto.|Me también. >> gustar의 맞장구는 a mí로 해요.
동행: "No me gusta madrugar." 나도 싫어해요.|A mí tampoco.|A mí también no.|Yo tampoco gusta.|A mí sí. >> 부정문에 '나도'는 tampoco예요.
"나는 운전할 줄 알아."는?|Sé conducir.|Sabo conducir.|Sé a conducir.|Me sé de conducir. >> saber + 원형, yo는 sé예요.
"우리는 걷고 먹는 걸 좋아해."는?|Nos gusta caminar y comer.|Nos gustan caminar y comer.|Nosotros gustamos caminar y comer.|Nos gusta caminamos y comemos. >> 원형은 여러 개여도 gusta예요.` },
});

U.fill('es', 'S1-10', {
  read: { title: '식당 메뉴판과 안내', intro: '읽기 전에: 가상의 식당 메뉴판이에요. 값과 품절 안내를 찾아보세요.', lines: `Restaurante La Plaza: menú del día, diez euros.|라 플라사 식당: 오늘의 메뉴 10유로.
De primero, puede pedir sopa o ensalada.|첫 번째 요리로 수프나 샐러드를 고를 수 있어요.
De segundo, hay pollo asado o pescado.|두 번째 요리는 구운 닭고기나 생선이에요.
De postre, fruta o helado.|후식은 과일이나 아이스크림이에요.
El menú incluye pan y una bebida.|메뉴에는 빵과 음료 한 잔이 포함돼요.
El café cuesta un euro más.|커피는 1유로가 추가돼요.
Hoy no hay pescado.|오늘은 생선이 없어요.
Si tiene alguna alergia, por favor, avise al camarero.|알레르기가 있으면 종업원에게 알려 주세요.
Puede pagar con tarjeta.|카드로 계산할 수 있어요.`, qs: `오늘 두 번째 요리로 먹을 수 있는 것은?|구운 닭고기|생선|샐러드|수프 >> Hoy no hay pescado.
메뉴에 커피까지 마시면 모두 얼마인가요?|11유로|10유로|1유로|12유로 >> 10유로에 1유로가 더해져요.
메뉴 값에 포함된 것은?|빵과 음료|커피와 후식 두 개|포장 용기|팁 >> incluye pan y una bebida.` },
  gate: { qs: `주문하려던 생선이 품절이에요. 다른 것을 묻는 말은?|¿Qué otro plato me recomienda?|¿Qué otro plato me recomiendo?|¿Cuál es su nombre?|¿Dónde está el pescado de usted? >> usted에게는 recomienda예요.
"그럼 닭고기로 할게요."는?|Entonces, quiero el pollo.|Entonces, quero el pollo.|Entonces, quiere el pollo yo.|Entonces, queremos el pollo yo. >> querer의 yo는 quiero예요.
"양파는 빼 주세요."는?|Sin cebolla, por favor.|Con cebolla, por favor.|No cebolla tengo.|Cebolla más, por favor. >> sin은 '~ 없이'예요.
종업원이 "¿Qué van a beber?"라고 물었어요. 알맞은 대답은?|Para mí, agua sin gas.|Somos de Corea.|Son las dos.|Me llamo Agua. >> Para mí + 음료로 주문해요.
계산을 요청하는 말은?|La cuenta, por favor.|La carta, por favor.|El cuento, por favor.|La cuesta, por favor. >> la cuenta가 계산서, la carta는 메뉴판이에요.` },
});

U.fill('es', 'S1-11', {
  read: { title: '온라인 옷 가게의 문의와 답변', intro: '읽기 전에: 가상의 쇼핑몰 문의 게시판이에요. lo, la, los가 무엇을 대신하는지 화살표로 이어 보세요.', lines: `Pregunta: ¿Cuánto cuesta esta chaqueta verde?|질문: 이 초록색 재킷은 얼마예요?
Respuesta: Cuesta cuarenta euros.|답변: 40유로예요.
Pregunta: ¿La tienen en talla M?|질문: M 사이즈 있나요?
Respuesta: Sí, la tenemos en S, M y L.|답변: 네, S, M, L이 있어요.
Pregunta: ¿Y esos zapatos negros?|질문: 그럼 그 검은 구두는요?
Respuesta: Los vendemos a treinta euros.|답변: 30유로에 팔아요.
Pregunta: ¿Puedo probarme la ropa?|질문: 옷을 입어 볼 수 있나요?
Respuesta: Puede probársela en nuestra tienda del centro.|답변: 시내 매장에서 입어 보실 수 있어요.
Pregunta: Esta camisa me queda grande. ¿La puedo cambiar?|질문: 이 셔츠가 저한테 커요. 바꿀 수 있나요?
Respuesta: Sí, la puede cambiar en quince días.|답변: 네, 15일 안에 바꾸실 수 있어요.`, qs: `재킷의 값은?|40유로|30유로|15유로|14유로 >> cuarenta euros.
"Los vendemos"의 los가 가리키는 것은?|검은 구두|초록 재킷|셔츠|M 사이즈 >> esos zapatos negros.
셔츠는 언제까지 바꿀 수 있나요?|15일 안|5일 안|30일 안|바꿀 수 없어요 >> en quince días.` },
  gate: { qs: `기념품 가게에서 손에 든 컵을 가리키며 값을 묻는 말은?|¿Cuánto cuesta esta taza?|¿Cuánto cuesta este taza?|¿Cuánto cuestan esta taza?|¿Cuánto cuesta esto taza? >> taza는 여성 단수라 esta, cuesta예요.
조금 떨어진 곳의 모자 여러 개를 가리키면?|esos sombreros|esas sombreros|estos sombrero|eso sombreros >> 남성 복수 '그'는 esos예요.
부채(el abanico)를 가리키며 "그걸 살게요."라고 하면?|Lo compro.|La compro.|Compro lo.|Le compro. >> 남성 단수는 lo이고 동사 앞에 와요.
점원: "¿Quiere las postales?" 사겠다고 답하면?|Sí, las quiero.|Sí, los quiero.|Sí, quiero las ellas.|Sí, la quiero. >> las postales는 여성 복수라 las예요.
"이걸로(la camiseta) 할게요."는?|Me la llevo.|Me lo llevo.|La me llevo.|Me llevo la ella. >> camiseta는 여성이고 me la 순서예요.` },
});

U.fill('es', 'S1-12', {
  read: { title: '우리 집에 오는 길', intro: '읽기 전에: 가상의 친구가 보낸 길 안내예요. 도는 방향을 순서대로 따라가 보세요.', lines: `¡Hola! Te explico cómo llegar a mi casa.|안녕! 우리 집에 오는 길 알려 줄게.
Primero, toma el metro hasta la estación Central.|먼저 지하철을 타고 센트랄역까지 와.
Sal por la salida dos.|2번 출구로 나와.
Sigue derecho por la avenida Libertad.|리베르타드 대로를 따라 곧장 가.
En el banco, dobla a la izquierda.|은행에서 왼쪽으로 돌아.
Camina dos cuadras.|두 블록 걸어. (스페인: dos manzanas)
Luego, gira a la derecha en la farmacia.|그다음 약국에서 오른쪽으로 돌아.
Mi edificio está al lado de una florería.|우리 건물은 꽃집 옆에 있어. (스페인: floristería)
Desde la estación, son diez minutos a pie.|역에서 걸어서 10분이야.
Si te pierdes, ¡llámame!|길을 잃으면 전화해!`, qs: `몇 번 출구로 나와야 하나요?|2번|1번|10번|3번 >> la salida dos.
은행에서는 어느 쪽으로 도나요?|왼쪽|오른쪽|직진|되돌아가기 >> dobla a la izquierda.
건물 옆에 있는 것은?|꽃집|약국|은행|지하철역 >> al lado de una florería.` },
  gate: { qs: `지하철이 멈췄어요. 버스로 공항에 가는 법을 묻는 말은?|¿Cómo llego al aeropuerto en autobús?|¿Cómo llego a el aeropuerto en autobús?|¿Dónde llego el aeropuerto con autobús?|¿Cómo llega yo al aeropuerto por el autobús a pie? >> a + el = al, 교통수단은 en이에요.
"실례합니다, 박물관에 어떻게 가요?" (usted)|Disculpe, ¿cómo se va al museo?|Disculpe, ¿cómo se va del museo a?|Disculpa usted, ¿cómo vas el museo?|Disculpe, ¿qué va el museo? >> ¿Cómo se va a …?는 가는 법을 묻는 말이에요.
행인: "Siga derecho y doble a la derecha." 뜻은?|곧장 가다가 오른쪽으로 도세요|오른쪽으로 가다가 곧장 가세요|곧장 가다가 왼쪽으로 도세요|뒤로 돌아가세요 >> derecho는 '곧장', derecha는 '오른쪽'이에요.
"나는 시청에 가요."는?|Voy al ayuntamiento.|Voy en el ayuntamiento.|Voy a el ayuntamiento.|Va al ayuntamiento yo. >> ir a이고 a + el은 al로 줄어요.
들은 길을 확인하는 말은?|¿Entonces doblo a la izquierda en el banco?|¿Entonces dobla yo izquierda del banco?|¿Entonces el banco es la izquierda mía?|¿Entonces cuánto cuesta el banco? >> 내가 도는 것이니 doblo예요.` },
});

U.fill('es', 'S1-13', {
  meet: { scene: '금요일 오후, 수업이 끝난 뒤. 친한 친구끼리 주말 약속을 잡아요.', lines: `A: ¿Qué vas a hacer este fin de semana?|이번 주말에 뭐 할 거야?
B: El sábado por la mañana voy a limpiar mi cuarto.|토요일 오전에는 방 청소를 할 거야.
A: ¿Y por la tarde? Vamos a ir al mercado nocturno. ¿Quieres venir?|오후에는? 우리 야시장에 갈 건데, 올래?
B: ¡Sí, quiero! ¿A qué hora van a ir?|응, 갈래! 몇 시에 갈 거야?
A: A las siete. ¿Y el domingo?|7시에. 일요일은?
B: El domingo no puedo, tengo que estudiar.|일요일은 안 돼, 공부해야 해.
A: ¿Vas a estudiar todo el día?|하루 종일 공부할 거야?
B: Sí, el lunes tengo un examen.|응, 월요일에 시험이 있어.
A: Vale. Entonces, nos vemos el sábado.|알았어. 그럼 토요일에 보자.` },
  gate: { qs: `동료에게 연휴 계획을 말해요. "바다에 갈 거야."는?|Voy a ir a la playa.|Voy ir a la playa.|Voy a voy a la playa.|Voy a ir en la playa. >> ir a + 원형, 가는 곳은 a예요.
"우리는 호텔에서 사흘 묵을 거야."는?|Vamos a estar tres días en un hotel.|Vamos estar tres días en un hotel.|Vamos a estamos tres días en un hotel.|Van a estar tres días en un hotel nosotros. >> 우리는 vamos a + 원형이에요.
함께 가자고 권하는 말은?|¿Quieres venir con nosotros?|¿Quieres venir con nos?|¿Quiere vienes con nosotros?|¿Quieres a venir de nosotros? >> querer + 원형, con nosotros예요.
동료: "No puedo, tengo que trabajar." 뜻은?|일해야 해서 못 간다|일이 없어서 갈 수 있다|일하고 싶어서 간다|일을 그만둘 것이다 >> tener que + 원형은 '~해야 한다'예요.
"일요일에 무엇을 할 거니?"는?|¿Qué vas a hacer el domingo?|¿Qué vas hacer en el domingo?|¿Qué va a haces el domingo?|¿Qué haces a ir el domingo? >> 요일 앞에는 el, ir a + 원형이에요.` },
});

U.fill('es', 'S1-14', {
  meet: { scene: '7월에 놀러 올 친구와 영상통화. 친구가 날씨와 옷차림을 물어요.', lines: `A: Voy a visitarte en julio. ¿Qué tiempo hace allí?|7월에 놀러 갈게. 거기 날씨가 어때?
B: En julio hace mucho calor y llueve mucho.|7월에는 아주 덥고 비가 많이 와.
A: ¿Y ahora? ¿Está lloviendo?|지금은? 비 오고 있어?
B: No, hoy está nublado, pero no llueve.|아니, 오늘은 흐리지만 비는 안 와.
A: ¿Cuál es la mejor estación para viajar?|여행하기 가장 좋은 계절은 뭐야?
B: El otoño. Hace fresco y el cielo está azul.|가을이야. 선선하고 하늘이 파래.
A: ¿Y en invierno?|겨울에는?
B: Hace mucho frío y a veces nieva.|아주 춥고 가끔 눈이 와.
A: Entonces, en julio, ¿qué ropa llevo?|그럼 7월에는 어떤 옷을 가져갈까?
B: Lleva ropa ligera y un paraguas.|가벼운 옷이랑 우산을 가져와.` },
  listen: { scene: '라디오의 주말 일기 예보.', lines: `Buenas noches. Este es el pronóstico del tiempo.|안녕하세요. 일기 예보입니다.
Hoy es viernes, dos de mayo.|오늘은 5월 2일 금요일입니다.
Mañana, sábado, va a llover por la mañana.|내일 토요일은 오전에 비가 오겠습니다.
Por la tarde, va a estar nublado.|오후에는 흐리겠습니다.
La temperatura máxima va a ser de quince grados.|최고 기온은 15도입니다.
El domingo va a hacer sol todo el día.|일요일은 하루 종일 해가 나겠습니다.
La máxima va a ser de veintidós grados.|최고 기온은 22도입니다.
Por la noche, va a hacer un poco de fresco.|밤에는 조금 선선하겠습니다.
Si salen de noche, lleven una chaqueta.|밤에 외출하시면 겉옷을 챙기세요.`, qs: `야외 모임을 열기에 더 좋은 날은?|일요일|토요일|금요일|월요일 >> El domingo va a hacer sol todo el día.
토요일 최고 기온은?|15도|22도|5도|25도 >> quince grados.
밤에 외출할 때 챙기라는 것은?|겉옷|우산|모자|선글라스 >> lleven una chaqueta.` },
  read: { title: '동호회 소풍 공지', intro: '읽기 전에: 가상의 소풍 공지예요. 날짜, 날씨, 준비물을 찾아보세요.', lines: `Queridos amigos:|친애하는 여러분.
El picnic es el domingo cuatro de mayo.|소풍은 5월 4일 일요일이에요.
Vamos a quedar a las once en el parque Central.|11시에 센트랄 공원에서 만나요.
En primavera hace buen tiempo, pero hay mucho sol.|봄이라 날씨는 좋지만 햇볕이 강해요.
Traigan una gorra y agua.|챙 있는 모자와 물을 가져오세요.
Por la tarde puede hacer viento.|오후에는 바람이 불 수 있어요.
Es buena idea llevar un suéter.|스웨터를 챙기면 좋아요.
Si llueve, vamos a ir a una cafetería.|비가 오면 카페로 갈 거예요.`, qs: `소풍 날짜는?|5월 4일|4월 5일|5월 11일|5월 14일 >> el domingo cuatro de mayo.
꼭 가져오라고 한 것은?|모자와 물|우산과 장갑|도시락과 돗자리|선글라스 >> Traigan una gorra y agua.
비가 오면 어떻게 하나요?|카페로 가요|취소해요|다음 주로 미뤄요|공원에서 그대로 해요 >> vamos a ir a una cafetería.` },
  gate: { qs: `예보가 "Mañana va a llover todo el día"예요. 야외 모임을 알리는 알맞은 말은?|Mañana no hay picnic porque va a llover.|Mañana hay picnic porque hace sol.|Mañana no hay picnic porque va a nevar.|Mañana hay picnic porque no llueve. >> va a llover는 '비가 올 거예요'예요.
"오늘은 덥다."는?|Hoy hace calor.|Hoy es calor.|Hoy está calor.|Hoy tiene calor el tiempo. >> 날씨의 더위·추위는 hace예요.
"오늘은 흐려요."는?|Hoy está nublado.|Hoy hace nublado.|Hoy es nublada.|Hoy hay nublado. >> nublado는 estar와 써요.
날짜 "6월 3일"은?|el tres de junio|el junio tres|en tres junio|el tres de julio >> el + 일 + de + 달, junio가 6월이에요.
바람 부는 날 친구에게 하는 조언은?|Hace viento. Lleva una chaqueta.|Hace calor. Lleva un abrigo grande.|Es viento. Lleva helado.|Está viento. No lleves ropa. >> 바람은 hace viento예요.` },
});

U.fill('es', 'S1-15', {
  meet: { scene: '오후에 걸려 온 전화. 친구가 지금 뭐 하는지 물어요.', lines: `A: ¿Bueno?|여보세요?
B: Hola, soy Diego. ¿Qué estás haciendo?|안녕, 나 디에고야. 뭐 하고 있어?
A: Estoy comiendo con mi familia.|가족이랑 밥 먹고 있어.
B: Ah, perdón. ¿Y tu hermano? ¿Está ahí?|아, 미안. 네 형은? 거기 있어?
A: No, está trabajando.|아니, 일하고 있어.
B: Yo estoy esperando el autobús y me estoy aburriendo.|난 버스를 기다리는 중인데 심심해.
A: Pobrecito. ¿Te llamo luego?|가엾어라. 이따 내가 전화할까?
B: Sí, vale. ¿A qué hora?|응, 좋아. 몇 시에?
A: En media hora.|30분 뒤에.
B: Perfecto. Hasta luego.|좋아. 이따 봐.` },
  listen: { scene: '음성 메시지. 파티 현장에서 친구가 상황을 중계해요.', lines: `Hola, Ana. Soy Lucía.|아나, 안녕. 나 루시아야.
Estoy en la fiesta de Pedro.|페드로의 파티에 와 있어.
Pedro está cocinando en la cocina.|페드로는 부엌에서 요리하고 있어.
Carmen y Luis están bailando.|카르멘과 루이스는 춤추고 있어.
Mario está tocando la guitarra.|마리오는 기타를 치고 있어.
Los niños están durmiendo.|아이들은 자고 있어.
Yo estoy bebiendo un jugo.|나는 주스를 마시고 있어.
¿Dónde estás? Te estamos esperando.|너 어디야? 다들 널 기다리고 있어.
Llámame luego.|이따 전화해.`, qs: `부엌에서 요리하는 사람은?|페드로|마리오|루이스|루시아 >> Pedro está cocinando.
춤추고 있는 사람은?|카르멘과 루이스|마리오와 루시아|아이들|페드로와 아나 >> están bailando.
마리오는 무엇을 하고 있나요?|기타 연주|요리|잠|주스 마시기 >> está tocando la guitarra.` },
  read: { title: '단체 대화방', intro: '읽기 전에: 가상의 팀 대화방이에요. 각자 어디서 무엇을 하는지, 언제 오는지 정리해 보세요.', lines: `Sara: ¿Dónde están todos?|사라: 다들 어디야?
Juan: Yo estoy saliendo de casa.|후안: 난 지금 집에서 나가는 중이야.
Pilar: Estoy en el metro. Llego en diez minutos.|필라르: 지하철 안이야. 10분 뒤에 도착해.
Hugo: Estoy buscando un taxi.|우고: 택시 잡는 중이야.
Sara: Yo estoy leyendo el menú en el restaurante.|사라: 난 식당에서 메뉴 읽고 있어.
Juan: ¿Está lloviendo allí?|후안: 거기 비 와?
Sara: Sí, mucho.|사라: 응, 많이.
Hugo: Entonces, voy a llegar tarde.|우고: 그럼 나 늦게 도착할 거야.
Pilar: Te esperamos, no hay problema.|필라르: 기다릴게, 괜찮아.`, qs: `10분 뒤에 도착하는 사람은?|필라르|후안|우고|사라 >> Llego en diez minutos.
사라는 어디에 있나요?|식당|지하철|집|택시 >> en el restaurante.
우고가 늦는 것과 관계있는 것은?|비가 많이 와서|지하철이 멈춰서|늦잠을 자서|일이 남아서 >> 비가 온다는 말에 Entonces, voy a llegar tarde라고 했어요.` },
  gate: { qs: `영상 통화에서 "언니는 지금 케이크를 먹고 있어."는?|Mi hermana está comiendo pastel.|Mi hermana es comiendo pastel.|Mi hermana está comer pastel.|Mi hermana está comido pastel. >> estar + -ando·-iendo예요.
"아이들이 놀고 있어."는?|Los niños están jugando.|Los niños está jugando.|Los niños están jugiendo.|Los niños son jugando. >> 여럿은 están, -ar 동사는 -ando예요.
"그는 자고 있어."는?|Está durmiendo.|Está dormiendo.|Está duermiendo.|Es durmiendo. >> dormir의 현재분사는 durmiendo예요.
전화를 받을 때 쓰는 말은? (스페인)|¿Diga?|¿Adiós?|¿Quién come?|De nada. >> 스페인은 ¿Diga?·¿Sí?, 멕시코는 ¿Bueno?를 써요.
바빠서 나중에 걸겠다고 할 때는?|Ahora no puedo. Te llamo luego.|Ahora no puedo. Me llamas yo.|Ahora puedo. Adiós para siempre.|No te llamo nunca. >> Te llamo luego는 '이따 전화할게'예요.` },
});

U.fill('es', 'S1-16', {
  meet: { scene: '월요일 아침 부엌. 룸메이트가 어제 하루를 궁금해해요.', lines: `A: ¿Qué tal ayer? ¿Qué hiciste?|어제 어땠어? 뭐 했어?
B: Fui al centro con Marta.|마르타랑 시내에 갔어.
A: ¿Y qué hicieron allí?|거기서 뭐 했어?
B: Primero visitamos un museo.|먼저 박물관에 갔어.
A: ¿Te gustó?|마음에 들었어?
B: Sí, me gustó mucho. Después comí unos tacos.|응, 아주 좋았어. 그다음에 타코를 먹었어.
A: ¿Volviste tarde?|늦게 돌아왔어?
B: Sí, volví a las once de la noche.|응, 밤 11시에 돌아왔어.
B: ¿Y tú? ¿Saliste?|너는? 나갔었어?
A: No, me quedé en casa y limpié la cocina.|아니, 집에 있으면서 부엌을 청소했어.` },
  vocab: `ayer|어제|Ayer trabajé mucho.|어제 일을 많이 했어요.
¿Qué hiciste?|뭐 했어?|¿Qué hiciste el sábado?|토요일에 뭐 했어?
fui / fuiste|(나는 / 너는) 갔다 (ir)|Fui al cine.|영화관에 갔어요.
hice / hiciste|(나는 / 너는) 했다 (hacer)|Hice la compra.|장을 봤어요.
visitar|방문하다|Visité a mis abuelos.|조부모님을 찾아뵈었어요.
comprar|사다|Compré un libro.|책을 한 권 샀어요.
cocinar|요리하다|Cociné una sopa.|수프를 만들었어요.
descansar|쉬다|Descansé toda la tarde.|오후 내내 쉬었어요.
salir|나가다, 외출하다|Salí con mis amigos.|친구들과 나갔어요.
volver|돌아오다|Volví a casa a las diez.|10시에 집에 돌아왔어요.
quedarse en casa|집에 머물다|Me quedé en casa.|집에 있었어요.
primero|먼저|Primero desayuné.|먼저 아침을 먹었어요.
después|그다음에, 나중에|Después estudié.|그다음에 공부했어요.
al final|마지막에, 결국|Al final, vimos una película.|마지막에 영화를 봤어요.
pasarlo bien|즐겁게 보내다|Lo pasé muy bien.|아주 즐겁게 보냈어요.
¿Qué tal ayer?|어제 어땠어?|Hola, ¿qué tal ayer?|안녕, 어제 어땠어?
el fin de semana pasado|지난 주말|El fin de semana pasado corrí.|지난 주말에 달리기를 했어요.
por la tarde|오후에|Por la tarde llamé a mi madre.|오후에 어머니께 전화했어요.`,
  gate: { qs: `친구가 "¿Qué hiciste el sábado?"라고 물었어요. 첫 대답으로 알맞은 것은?|Primero limpié mi cuarto.|Primero limpio mi cuarto mañana.|Primero vas a limpiar tu cuarto.|Primero estoy limpiando ayer. >> 지난 토요일 일은 단순과거로 말해요.
"그다음에 시장에 갔어."는?|Después fui al mercado.|Después fue al mercado yo.|Después voy al mercado ayer.|Después fui en el mercado. >> ir의 '나' 과거는 fui, 가는 곳은 al이에요.
"점심은 친구랑 먹었어."는?|Comí con un amigo.|Como con un amigo ayer.|Comé con un amigo.|Comió con un amigo yo. >> comer의 '나' 과거는 comí예요.
"밤 10시에 집에 돌아왔어."는?|Volví a casa a las diez de la noche.|Vuelví a casa a las diez de la noche.|Volvé a casa a las diez de la noche.|Volvió a casa yo a las diez. >> volver의 '나' 과거는 volví예요. 과거에는 어간이 바뀌지 않아요.
친구: "¿Lo pasaste bien?" 즐거웠다고 답하면?|Sí, lo pasé muy bien.|Sí, lo pasaste muy bien.|Sí, lo paso bien mañana.|Sí, lo pasó muy bien yo. >> 내 일은 pasé예요.` },
});
