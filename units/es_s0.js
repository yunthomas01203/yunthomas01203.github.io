// es S0 — 새로 쓴 부분 (need + gate)
U.fill('es', 'S0-01', {
  meet: { scene: '어학원 접수대. 직원이 처음 온 학생의 이름을 묻고 철자를 한 글자씩 받아 적어요.', lines: `A: Buenos días. ¿Cómo se llama usted?|안녕하세요. 성함이 어떻게 되세요?
B: Me llamo Jiho Kwon.|제 이름은 권지호예요.
A: ¿Cómo se escribe su apellido?|성은 철자가 어떻게 되나요?
B: Se escribe ka, uve doble, o, ene.|까, 우베 도블레, 오, 에네라고 써요.
A: ¿Ka, uve doble, o, ene?|K, W, O, N이요?
B: Sí. Y mi nombre: jota, i, hache, o.|네. 그리고 이름은 J, I, H, O예요.
A: ¿Jota o ge?|J인가요, G인가요?
B: Jota, con jota.|J요, J로 써요.
A: Muy bien. Gracias, Jiho.|좋아요. 고마워요, 지호 씨.` },
  read: { title: '수업 명단과 이름표', intro: '읽기 전에: 가상의 스페인어 수업 안내예요. 이름의 철자를 눈으로 따라가며 글자 이름을 소리 내어 말해 보세요. 중남미에서는 W를 doble u라고도 불러요.', lines: `Hola. Esta es la lista de la clase.|안녕하세요. 이것은 우리 반 명단이에요.
Me llamo Ana Soto.|제 이름은 아나 소토예요.
Ana se escribe a, ene, a.|Ana는 A, N, A라고 써요.
Él se llama Hugo Díaz.|그의 이름은 우고 디아스예요.
Hugo se escribe con hache.|Hugo는 H로 시작해요.
La hache no suena.|H는 소리가 나지 않아요.
Ella se llama Elena Peña.|그녀의 이름은 엘레나 페냐예요.
Peña se escribe con eñe.|Peña는 Ñ로 써요.
El nombre empieza con mayúscula.|이름은 대문자로 시작해요.
Por favor, escriba su nombre.|이름을 써 주세요.`, qs: `H로 시작하는 이름은?|Hugo|Ana|Elena|Soto >> Hugo se escribe con hache.
Peña에 들어 있는 특별한 글자는?|ñ|h|w|ll >> Peña se escribe con eñe.
Ana의 철자를 글자 이름으로 바르게 부른 것은?|a, ene, a|a, eme, a|a, eñe, a|e, ene, a >> n의 이름은 ene, m은 eme, ñ는 eñe예요.` },
  gate: { qs: `도서관에서 직원이 "¿Cómo se escribe su apellido?"라고 물었어요. 무엇을 해야 하나요?|성의 철자를 한 글자씩 불러 준다|나이를 말한다|작별 인사를 한다|전화번호를 말한다 >> escribirse는 '(어떻게) 써지다', apellido는 성이에요.
직원이 "uve, e, ge, a"라고 불렀어요. 받아 적으면?|Vega|Bega|Veja|Vena >> uve는 v, ge는 g예요. be는 b, jota는 j, ene는 n이에요.
직원이 "hache, i, de, a, ele, ge, o"라고 불렀어요. 받아 적으면?|Hidalgo|Idalgo|Hidalco|Hibalgo >> h는 소리가 없어도 철자에는 꼭 써요.
내 성 Park의 철자를 불러 주는 말은?|pe, a, erre, ka|be, a, erre, ka|pe, a, ele, ka|pe, e, erre, ca >> p는 pe, r은 erre(ere), k는 ka예요.
ñ의 이름은?|eñe|ene|eme|elle >> ñ(eñe)는 n과 다른 독립된 글자예요.` },
});

U.fill('es', 'S0-02', {
  meet: { scene: '시내 골목. 여행자가 간판을 소리 내어 읽고 현지인 친구에게 확인받아요.', lines: `A: Mira el letrero. ¿Cómo se lee esto?|저 간판 봐. 이건 어떻게 읽어?
B: Aquí dice "Pollo y huevos".|'닭고기와 달걀'이라고 써 있어.
A: ¿Po-lo?|뽈로?
B: No. Po-llo. La doble ele suena como la ye.|아니. 뽀요야. ll은 y처럼 소리 나.
A: ¿Y aquí? "Helados".|여기는? 'Helados'.
B: Se dice "e-la-dos". La hache no suena.|'엘라도스'라고 해. h는 소리가 안 나.
A: "Jugo de naranja y piña".|'오렌지와 파인애플 주스'.
B: ¡Muy bien! La jota y la eñe, perfectas.|아주 잘했어! j와 ñ가 완벽해.` },
  vocab: `el letrero|간판, 안내판|El letrero es grande.|간판이 커요.
el niño / la niña|남자아이 / 여자아이|El niño come.|남자아이가 먹어요.
la piña|파인애플|Una piña, por favor.|파인애플 하나 주세요.
el baño|화장실, 욕실|¿Dónde está el baño?|화장실이 어디예요?
la llave|열쇠|Es mi llave.|제 열쇠예요.
la silla|의자|La silla es nueva.|의자는 새것이에요.
el pollo|닭고기|Quiero pollo.|닭고기 주세요.
el huevo|달걀|Hay huevos.|달걀이 있어요.
el helado|아이스크림|El helado está rico.|아이스크림이 맛있어요.
la hoja|잎, 종이 한 장|Una hoja, por favor.|종이 한 장 주세요.
el jugo|주스 (스페인: el zumo)|Un jugo de piña.|파인애플 주스 한 잔.
la naranja|오렌지|La naranja es dulce.|오렌지는 달아요.
el ajo|마늘|Sin ajo, por favor.|마늘은 빼 주세요.
¿Cómo se lee esto?|이건 어떻게 읽어요?|Perdón, ¿cómo se lee esto?|실례지만 이건 어떻게 읽어요?
Aquí dice …|여기 …라고 써 있어요|Aquí dice "salida".|여기 '출구'라고 써 있어요.
La hache no suena.|h는 소리 나지 않아요.|En "hola", la hache no suena.|hola에서 h는 소리가 안 나요.
la doble ele|글자 ll|"Calle" se escribe con doble ele.|calle는 ll로 써요.
de naranja|오렌지 맛의, 오렌지로 만든|Un helado de naranja.|오렌지 아이스크림 하나.`,
  read: { title: '시장의 간판과 가격표', intro: '읽기 전에: 가상의 시장 안내문이에요. ñ, ll, h, j가 든 단어를 찾아 소리 내어 읽어 보세요.', lines: `Mercado La Villa.|라 비야 시장.
Hoy hay ofertas.|오늘은 할인이 있어요.
Pollo: cinco pesos.|닭고기: 5페소.
Huevos: tres pesos.|달걀: 3페소.
Piña: dos pesos.|파인애플: 2페소.
Ajo: un peso.|마늘: 1페소.
Jugo de naranja: cuatro pesos.|오렌지 주스: 4페소.
No hay helados hoy.|오늘은 아이스크림이 없어요.
El baño está al fondo.|화장실은 안쪽에 있어요.`, qs: `닭고기는 얼마인가요?|5페소|3페소|4페소|1페소 >> Pollo: cinco pesos.
오늘 없는 것은?|아이스크림|달걀|마늘|파인애플 >> No hay helados hoy.
huevos를 바르게 읽은 것은?|[우에보스]|[후에보스]|[휴보스]|[에우보스] >> h는 소리 나지 않아요.` },
  gate: { qs: `시장에서 점원이 [뽀요]를 권해요. 가격표에서 골라야 할 단어는?|pollo|polo|poco|puño >> ll은 y처럼 소리 나요.
처음 보는 간판 "Churros y chocolate"의 ch 소리는?|[ㅊ]|[ㅋ]|[ㅅ]|소리 없음 >> ch는 [ㅊ]예요.
"Hielo"를 바르게 읽은 것은? (얼음)|[이엘로]|[히엘로]|[질로]|[키엘로] >> h는 묵음이라 i부터 읽어요.
친구가 [까냐]라고 말했어요. 맞는 철자는? (생맥주 작은 잔)|caña|cana|calla|caja >> [냐]는 ñ로 써요.
"Naranja"의 j는 어떻게 읽나요?|목 안쪽에서 내는 ㅎ|영어의 j처럼 ㅈ|y처럼 '이'|소리 없음 >> j는 [ㅎ] 계열이라 [나랑하]예요.` },
});

U.fill('es', 'S0-03', {
  meet: { scene: '언어 교환 카페. 멕시코 친구와 스페인 친구의 발음이 다른 것을 듣고 물어봐요.', lines: `A: Diego, ¿cómo dices "gracias"?|디에고, gracias를 어떻게 발음해?
B: Digo "gra-sias", con s.|난 '그라시아스'라고 해, s 소리로.
A: Lucía, ¿en España suena diferente?|루시아, 스페인에서는 다르게 들려?
C: Sí. En el centro de España, la ce suena con la lengua entre los dientes.|응. 스페인 중부에서는 c를 혀를 이 사이에 두고 소리 내.
A: ¿Y "zapato"?|그럼 zapato는?
C: Igual: la zeta suena como la ce de "cine".|똑같아. z는 cine의 c처럼 소리 나.
B: Pero "gato" y "guitarra" suenan igual en los dos países.|하지만 gato와 guitarra는 두 나라에서 똑같이 들려.
A: ¿Y "pingüino"?|pingüino는?
C: Ahí la u sí suena, por los dos puntos.|거기서는 u가 소리 나. 점 두 개 때문이야.` },
  vocab: `el cielo|하늘|El cielo está azul.|하늘이 파래요.
el cine|영화관|Vamos al cine.|영화 보러 가요.
la cocina|부엌|La cocina es pequeña.|부엌이 작아요.
el centro|중심, 시내|Vivo en el centro.|저는 시내에 살아요.
la plaza|광장|La plaza es bonita.|광장이 예뻐요.
el azúcar|설탕|Sin azúcar, por favor.|설탕은 빼 주세요.
el gimnasio|헬스장|El gimnasio está cerca.|헬스장이 가까워요.
el girasol|해바라기|Es un girasol.|해바라기예요.
el gorila|고릴라|El gorila es grande.|고릴라는 커요.
la guía|안내서, 가이드|Tengo una guía.|안내서가 있어요.
el paraguas|우산|Es mi paraguas.|제 우산이에요.
la vergüenza|부끄러움|¡Qué vergüenza!|아이, 창피해!
bilingüe|두 언어를 쓰는|Ana es bilingüe.|아나는 두 언어를 써요.
Se dice …|…라고 말해요|Se dice "Cusco".|'쿠스코'라고 말해요.
¿Se pronuncia con s?|s 소리로 발음해요?|¿"Cena" se pronuncia con s?|cena는 s 소리로 발음해요?
¿Suena diferente?|다르게 들려요?|¿En México suena diferente?|멕시코에서는 다르게 들려요?
con la lengua entre los dientes|혀를 이 사이에 두고|Se dice con la lengua entre los dientes.|혀를 이 사이에 두고 말해요.`,
  listen: { scene: '팟캐스트. 멕시코 출신 진행자와 스페인 출신 손님이 지명 발음을 비교해요.', lines: `A: Hoy hablamos de pronunciación.|오늘은 발음 이야기를 해요.
A: Yo soy de México y Elena es de España.|저는 멕시코 출신이고 엘레나는 스페인 출신이에요.
A: Elena, ¿cómo dices "Zaragoza"?|엘레나, Zaragoza를 어떻게 말해요?
B: Digo la zeta con la lengua entre los dientes.|저는 z를 혀를 이 사이에 두고 말해요.
A: Yo la digo con s.|저는 s 소리로 말해요.
B: ¿Y "Guadalajara"?|그럼 Guadalajara는요?
A: Ahí la u suena. Y la jota es suave.|거기서는 u가 소리 나요. 그리고 j는 부드러워요.
B: En "Guernica", la u no suena.|Guernica에서는 u가 소리 나지 않아요.
A: Y en "Camagüey", sí suena, por los dos puntos.|Camagüey에서는 점 두 개 때문에 소리 나요.`, qs: `진행자는 어느 나라 출신인가요?|멕시코|스페인|쿠바|아르헨티나 >> Yo soy de México.
진행자는 Zaragoza의 z를 어떻게 발음하나요?|s 소리로|혀를 이 사이에 두고|k 소리로|소리 내지 않고 >> Yo la digo con s.
u가 소리 나지 않는 지명은?|Guernica|Guadalajara|Camagüey|없어요 >> En "Guernica", la u no suena.` },
  read: { title: '발음 노트', intro: '읽기 전에: 가상의 학생이 적은 발음 노트예요. c, z, g가 든 단어를 소리 내어 읽어 보세요.', lines: `Mi nota de hoy.|오늘의 노트.
"Ca, co, cu" suenan como en "casa".|ca, co, cu는 casa에서처럼 소리 나요.
"Ce, ci" suenan suaves: "cena", "cine".|ce, ci는 부드럽게 소리 나요: cena, cine.
En América Latina, suenan con s.|중남미에서는 s 소리로 나요.
En gran parte de España, no.|스페인의 많은 지역에서는 그렇지 않아요.
"Ga, go, gu" suenan como en "gato".|ga, go, gu는 gato에서처럼 소리 나요.
"Ge, gi" suenan como la jota.|ge, gi는 j처럼 소리 나요.
En "guitarra", la u no suena.|guitarra에서는 u가 소리 나지 않아요.
En "pingüino", la u sí suena.|pingüino에서는 u가 소리 나요.`, qs: `중남미에서 ce, ci의 c는 어떤 소리인가요?|s|k|j|소리 없음 >> En América Latina, suenan con s.
ge, gi와 같은 소리를 내는 글자는?|j|c|z|h >> suenan como la jota.
u가 소리 나는 단어는?|pingüino|guitarra|guía|Guernica >> ü는 u를 소리 내라는 표시예요.` },
  gate: { qs: `처음 보는 지명 "Cáceres"의 두 c 소리를 바르게 짝지은 것은? (중남미식)|앞 c는 [ㄲ], 뒤 c는 [ㅅ]|둘 다 [ㄲ]|둘 다 [ㅅ]|앞 c는 [ㅅ], 뒤 c는 [ㄲ] >> a 앞의 c는 k 소리, e 앞의 c는 s 소리예요.
어떤 사람이 "Zamora"의 z를 혀를 이 사이에 두고 말했어요. 어느 지역 발음에 가까울까요?|스페인 중·북부|멕시코|콜롬비아|페루 >> 그 소리는 스페인의 많은 지역에서 써요. 중남미는 s 소리예요.
[헤로나]로 들리는 스페인 도시의 철자는?|Gerona|Guerona|Gueroña|Cerona >> ge는 [헤], gue는 [게]예요.
[시구엔사]처럼 u가 소리 나는 지명 철자는?|Sigüenza|Siguenza|Sijenza|Sigenza >> güe는 u를 소리 내요.
"이 단어는 스페인에서 다르게 들려요?"는?|¿En España suena diferente?|¿En España come diferente?|¿España es diferente nombre?|¿Cómo te llamas en España? >> suena는 '(소리가) 나요, 들려요'예요.` },
});

U.fill('es', 'S0-04', {
  meet: { scene: '발음 수업. 선생님이 r과 rr로 뜻이 갈리는 단어를 말하게 해요.', lines: `A: Di "pero" y "perro", por favor.|pero와 perro를 말해 보세요.
B: Pero… pero.|pero… pero.
A: El segundo es el animal. La erre es fuerte.|두 번째는 동물이에요. rr은 세게 떨어요.
B: ¿Pe-rrro?|뻬ㄹㄹ로?
A: ¡Eso es! Ahora, "caro" y "carro".|바로 그거예요! 이제 caro와 carro.
B: "Caro" es mucho dinero, y "carro" es un auto.|caro는 비싸다는 뜻이고 carro는 자동차예요.
A: Muy bien. Ahora, "rosa".|아주 좋아요. 이제 rosa.
B: ¿Una erre al principio suena fuerte?|맨 앞의 r은 세게 소리 나요?
A: Sí, siempre. Otra vez, por favor.|네, 항상요. 한 번 더 해 보세요.` },
  vocab: `el toro|황소|El toro es negro.|황소는 검어요.
la torre|탑|La torre es alta.|탑이 높아요.
el cero|0, 영|Cero, uno, dos.|영, 일, 이.
el cerro|언덕|El cerro está lejos.|언덕은 멀어요.
el coro|합창단|Ana está en el coro.|아나는 합창단에 있어요.
la sierra|산맥, 톱|La sierra es bonita.|산맥이 아름다워요.
la tierra|땅, 흙|La tierra es roja.|흙이 붉어요.
el correo|우편, 메일|Es mi correo.|제 메일 주소예요.
el reloj|시계|El reloj es caro.|시계가 비싸요.
la ropa|옷|La ropa está aquí.|옷은 여기 있어요.
la pera|배(과일)|Una pera, por favor.|배 하나 주세요.
la radio|라디오|Es una radio vieja.|오래된 라디오예요.
con erre fuerte|rr 소리로, 세게 떨어서|"Parra" se dice con erre fuerte.|Parra는 r을 세게 떨어 말해요.
con una sola erre|r 하나로|"Para" se escribe con una sola erre.|para는 r 하나로 써요.
Otra vez, por favor.|한 번 더 부탁해요.|No oigo bien. Otra vez, por favor.|잘 안 들려요. 한 번 더 부탁해요.
¡Eso es!|바로 그거예요!|"Perro". ¡Eso es!|perro. 바로 그거예요!
al principio|맨 앞에, 처음에|La erre al principio es fuerte.|맨 앞의 r은 센 소리예요.`,
  listen: { scene: '전화 통화. 배달 기사가 거리 이름을 확인해요.', lines: `A: Bueno, soy el repartidor.|여보세요, 배달 기사예요.
A: ¿Cuál es su calle?|거리 이름이 뭐예요?
B: Calle Parra, número cinco.|파라 거리 5번지예요.
A: ¿Para? ¿Con una erre?|Para요? r 하나요?
B: No, Parra. Con dos erres.|아니요, Parra예요. r 두 개요.
A: Ah, Parra. ¿Cerca de la torre?|아, Parra. 탑 근처인가요?
B: No, cerca del cerro.|아니요, 언덕 근처예요.
A: Muy bien. Y su nombre, ¿es Caro?|좋아요. 성함은 Caro인가요?
B: No, Carro. Con erre fuerte.|아니요, Carro예요. 센 r이에요.`, qs: `손님이 사는 거리는?|Parra|Para|Pera|Pala >> Con dos erres.
번지수는?|5|2|15|50 >> número cinco.
집은 무엇 근처인가요?|언덕|탑|황소 목장|라디오 방송국 >> cerca del cerro.` },
  read: { title: '혀 떨기 연습장', intro: '읽기 전에: 가상의 발음 연습 자료예요. 굵게 떨어야 할 r을 찾아 가며 읽어 보세요.', lines: `Hoy practicamos la erre.|오늘은 r을 연습해요.
"Pero" tiene una erre suave.|pero에는 부드러운 r이 하나 있어요.
"Perro" tiene una erre fuerte.|perro에는 센 r이 있어요.
La erre al principio es fuerte: "Rosa", "ropa".|맨 앞의 r은 세요: Rosa, ropa.
El toro está en la tierra.|황소는 땅 위에 있어요.
La torre está en el cerro.|탑은 언덕 위에 있어요.
El perro de Rosa es rápido.|로사의 개는 빨라요.
Repita cada frase dos veces.|각 문장을 두 번씩 따라 하세요.`, qs: `탑은 어디에 있나요?|언덕 위|땅속|로사의 집|라디오 옆 >> La torre está en el cerro.
r이 세게 떨리는 단어는?|ropa|pero|toro|pera >> 단어 맨 앞의 r은 센 소리예요.
빠른 것은?|로사의 개|황소|탑|자동차 >> El perro de Rosa es rápido.` },
  gate: { qs: `전화로 "Calle Morro"를 불러 줄 때 상대가 "Moro"로 받아 적었어요. 바로잡는 말은?|No, Morro, con dos erres.|No, Moro, con una erre.|Sí, Moro, con erre.|No, Mollo, con doble ele. >> rr은 '두 개의 erre(dos erres)'라고 알려 줘요.
"Calle Toro"를 말할 때 r은 어떻게 내야 하나요?|혀끝을 한 번 가볍게 튕긴다|여러 번 세게 떤다|영어 r처럼 혀를 만다|소리 내지 않는다 >> 모음 사이의 r 하나는 한 번만 튕겨요. 떨면 Torro처럼 들려요.
거리 이름 "Ramos"의 첫 r은?|여러 번 떤다|한 번만 튕긴다|영어 r처럼 낸다|l처럼 낸다 >> 단어 첫 r은 센 소리예요.
'탑 거리'를 말하려면?|Calle de la Torre|Calle de la Tore|Calle del Toro|Calle de la Tole >> torre는 탑, toro는 황소예요.
못 알아들었을 때 한 번 더 말해 달라고 하면?|Otra vez, por favor.|Hasta luego.|De nada.|Con una erre. >> Otra vez는 '한 번 더'예요.` },
});

U.fill('es', 'S0-05', {
  meet: { scene: '붐비는 카페. 점원이 컵에 적을 이름과 주문을 확인해요.', lines: `A: Hola, ¿qué quiere?|안녕하세요, 뭐 드릴까요?
B: Un té, por favor.|차 한 잔 주세요.
A: ¿Su nombre? ¿Paco o Baco?|성함이요? Paco인가요, Baco인가요?
B: Paco, con pe.|Paco예요, p로요.
A: Perdón. ¿Un té o un café?|죄송해요. 차예요, 커피예요?
B: Un té. Y un vaso de agua.|차요. 그리고 물 한 잔이요.
A: ¿Algo de comer?|드실 것은요?
B: Sí, un pan de queso.|네, 치즈빵 하나요.
A: Muy bien, Paco. Dos minutos.|좋아요, Paco 씨. 2분이면 돼요.` },
  vocab: `el peso|페소, 무게|Son dos pesos.|2페소예요.
el beso|입맞춤|Un beso para mamá.|엄마에게 뽀뽀.
el pato|오리|El pato es blanco.|오리는 하얘요.
la bata|가운|La bata es blanca.|가운이 하얘요.
la boca|입|Abra la boca.|입을 벌리세요.
el vaso|컵, 잔|Un vaso de agua.|물 한 잔.
el paso|걸음|Un paso más.|한 걸음 더.
la tía|이모, 고모|Mi tía está aquí.|우리 이모가 여기 있어요.
el codo|팔꿈치|Es el codo.|팔꿈치예요.
la coma|쉼표|Aquí va una coma.|여기 쉼표가 들어가요.
la goma|고무, 지우개|¿Tiene una goma?|지우개 있어요?
el gorro|모자(챙 없는)|El gorro es rojo.|모자가 빨개요.
el queso de cabra|염소 치즈|Quiero queso de cabra.|염소 치즈 주세요.
¿Con be o con pe?|b인가요, p인가요?|¿Beso o peso? ¿Con be o con pe?|beso예요, peso예요? b인가요, p인가요?
No, con pe.|아니요, p예요.|No, con pe: Paco.|아니요, p로 시작해요. Paco요.
algo de comer|먹을 것|¿Quiere algo de comer?|드실 것 원하세요?
un vaso de agua|물 한 잔|Un vaso de agua, por favor.|물 한 잔 주세요.`,
  listen: { scene: '시장의 주문 창구. 점원이 번호표의 이름과 주문을 불러요.', lines: `A: ¡Atención, por favor!|주목해 주세요!
A: Pedido para Beto: un queso.|Beto 님 주문: 치즈 하나.
A: Pedido para Pepe: dos panes.|Pepe 님 주문: 빵 두 개.
B: Perdón, ¿Pepe o Bebé?|죄송한데 Pepe예요, Bebé예요?
A: Pepe, con pe.|Pepe요, p예요.
A: Pedido para Tina: un té y un pato asado.|Tina 님 주문: 차 한 잔과 오리구이.
A: Pedido para Dina: dos tomates.|Dina 님 주문: 토마토 두 개.
B: Soy Dina. Gracias.|제가 Dina예요. 고마워요.`, qs: `Beto가 주문한 것은?|치즈|빵|차|토마토 >> Pedido para Beto: un queso.
빵을 두 개 주문한 사람은?|Pepe|Beto|Tina|Dina >> Pedido para Pepe: dos panes.
토마토를 받는 사람은?|Dina|Tina|Pepe|Beto >> Pedido para Dina: dos tomates. d와 t를 구별해요.` },
  read: { title: '최소쌍 카드', intro: '읽기 전에: 가상의 연습 카드예요. p, t, k는 손바닥에 바람이 닿지 않게 읽어 보세요.', lines: `Lea en voz alta.|소리 내어 읽으세요.
"Peso" es dinero; "beso" es cariño.|peso는 돈이고 beso는 애정 표현이에요.
"Pata" es del pato; "bata" es ropa.|pata는 오리의 발이고 bata는 옷이에요.
"Tía" es familia; "día" no.|tía는 가족이고 día는 아니에요.
"Coma" es un signo; "goma" no.|coma는 부호이고 goma는 아니에요.
"Casa" tiene ca, no ga.|casa는 ga가 아니라 ca예요.
La pe, la te y la ca no tienen aire.|p, t, k에는 바람이 없어요.
Ponga la mano cerca de la boca.|손을 입 가까이에 대세요.`, qs: `"옷"에 해당하는 단어는?|bata|pata|peso|goma >> "bata" es ropa.
문장 부호의 이름은?|coma|goma|codo|boca >> "Coma" es un signo.
p, t, k를 낼 때의 특징은?|바람을 내뿜지 않아요|바람을 세게 내뿜어요|코로 소리 내요|소리를 내지 않아요 >> no tienen aire.` },
  gate: { qs: `시끄러운 시장에서 상인이 "¿Quiere pan o van?"처럼 들렸어요. 나는 빵을 원해요.|Pan, con pe.|Van, con uve.|Pan, con be.|Fan, con efe. >> pan(빵)은 p로 시작해요.
'지우개'가 필요해요. 알맞은 말은?|Una goma, por favor.|Una coma, por favor.|Una gota, por favor.|Una cama, por favor. >> g와 k 소리에 따라 goma(지우개)와 coma(쉼표)가 갈려요.
가게에서 "dos" 대신 "tos"로 들리게 말했어요. 고칠 점은?|d는 성대를 울려 부드럽게 낸다|t처럼 더 세게 터뜨린다|바람을 많이 내뿜는다|s를 빼고 말한다 >> dos는 둘, tos는 기침이에요.
컵을 달라고 하는 말은?|Un vaso, por favor.|Un paso, por favor.|Un beso, por favor.|Un peso, por favor. >> vaso(컵), paso(걸음), peso(페소)를 구별해요. v와 b는 같은 소리예요.
"Paco"를 바르게 말하는 방법은?|p와 c를 바람 없이 낸다|영어처럼 바람을 세게 낸다|b와 g로 바꿔 낸다|c를 s 소리로 낸다 >> 스페인어 무성 파열음은 된소리에 가깝게 들려요.` },
});

U.fill('es', 'S0-06', {
  meet: { scene: '받아쓰기 연습 시간. 선생님이 단어를 부르고 학생이 강세 자리를 말해요.', lines: `A: Escuche: "ca-fé". ¿Dónde está el acento?|잘 들으세요: café. 강세가 어디에 있나요?
B: En la "fe". La sílaba fuerte es la última.|fe에요. 센 음절은 마지막이에요.
A: ¿Lleva acento escrito?|악센트 부호가 붙나요?
B: Sí, lleva acento.|네, 붙어요.
A: Ahora: "me-sa".|이번에는 mesa.
B: La sílaba fuerte es "me". No lleva acento.|센 음절은 me예요. 부호는 안 붙어요.
A: ¿Y "lá-piz"?|그럼 lápiz는?
B: Es "la". Termina en zeta, y lleva acento.|la예요. z로 끝나는데 부호가 붙어요.
A: ¡Muy bien! Diez de diez.|아주 좋아요! 10점 만점에 10점.` },
  vocab: `la sílaba|음절|"Casa" tiene dos sílabas.|casa는 두 음절이에요.
el acento|강세, 악센트 부호|¿Dónde está el acento?|강세가 어디에 있나요?
la canción|노래|Es una canción bonita.|예쁜 노래예요.
el jardín|정원|El jardín es grande.|정원이 커요.
el árbol|나무|El árbol es alto.|나무가 높아요.
el lápiz|연필|Es mi lápiz.|제 연필이에요.
la página|쪽, 페이지|Página diez, por favor.|10쪽을 봐 주세요.
el sábado|토요일|Hoy es sábado.|오늘은 토요일이에요.
el autobús|버스|El autobús está aquí.|버스가 여기 있어요.
el avión|비행기|El avión es grande.|비행기가 커요.
la sandía|수박|La sandía está rica.|수박이 맛있어요.
también|~도, 또한|Yo también.|저도요.
Lleva acento.|악센트 부호가 붙어요.|"Jardín" lleva acento.|jardín에는 부호가 붙어요.
No lleva acento.|부호가 붙지 않아요.|"Reloj" no lleva acento.|reloj에는 부호가 없어요.
la sílaba fuerte|강세 음절|La sílaba fuerte es "ár".|센 음절은 ár예요.
termina en …|…로 끝나요|"Papel" termina en ele.|papel은 l로 끝나요.
el acento escrito|표기하는 악센트 부호|"Sofá" tiene acento escrito.|sofá에는 부호를 써요.`,
  read: { title: '반 친구들과 고향', intro: '읽기 전에: 가상의 명단이에요. 이름과 지명의 센 음절을 크게 읽어 보세요.', lines: `Esta es mi clase.|우리 반이에요.
Sofía es de Bogotá.|소피아는 보고타 출신이에요.
Andrés es de Panamá.|안드레스는 파나마 출신이에요.
Carmen es de Lima.|카르멘은 리마 출신이에요.
Óscar es de Mérida.|오스카르는 메리다 출신이에요.
Raquel es de Madrid.|라켈은 마드리드 출신이에요.
Víctor es de Cancún.|빅토르는 칸쿤 출신이에요.
¿Y tú? ¿De dónde eres?|너는? 어디 출신이야?`, qs: `부호가 있고 마지막 음절이 센 지명은?|Bogotá|Lima|Mérida|Madrid >> Bo-go-tá예요.
뒤에서 셋째 음절이 센 지명은?|Mérida|Panamá|Cancún|Lima >> Mé-ri-da예요.
Raquel의 센 음절은?|quel|Ra|Raq|el >> l로 끝나고 부호가 없으면 마지막 음절이 세요.` },
  gate: { qs: `처음 보는 이름 "Beltran"은 마지막 음절을 세게 읽어요. 바른 표기는?|Beltrán|Béltran|Beltran|Beltrañ >> n으로 끝나는데 마지막이 세면 부호를 찍어요.
지명 "Toledo"의 센 음절은?|le|To|do|부호가 없어 알 수 없어요 >> 모음으로 끝나면 뒤에서 둘째 음절이에요.
"Martínez"의 센 음절은?|tí|Mar|nez|모두 똑같아요 >> 부호가 있는 곳을 세게 읽어요.
"Salvador"의 센 음절은?|dor|Sal|va|부호가 필요해요 >> r로 끝나면 마지막 음절이 세요.
뒤에서 셋째 음절이 센 이름 "Angela"의 바른 표기는?|Ángela|Angéla|Angelá|Angela >> 뒤에서 셋째가 세면 언제나 부호를 찍어요.` },
});

U.fill('es', 'S0-07', {
  meet: { scene: '섀도잉 연습. 짝이 문장을 한 덩어리로 말하면 학습자가 따라 해요.', lines: `A: ¿Listo? Repite conmigo: "Los amigos están aquí".|준비됐어? 따라 해: '친구들이 여기 있어'.
B: Los… amigos… están… aquí.|친구들이… 여기… 있어.
A: Sin parar: "lo-sa-mi-go-ses-ta-na-quí".|끊지 말고: '로사미고세스따나끼'.
B: Los amigos están aquí.|친구들이 여기 있어.
A: ¡Eso es! Ahora una pregunta: "¿Estás aquí?"|바로 그거야! 이제 질문: '너 여기 있어?'
B: ¿Estás aquí? ¿Sube la voz al final?|너 여기 있어? 끝에서 목소리가 올라가?
A: Sí. Pero en "¿Dónde está?", baja.|응. 하지만 '어디 있어?'에서는 내려가.
B: ¿Dónde está? Vale, ya entiendo.|어디 있어? 좋아, 이제 알겠어.` },
  vocab: `la frase|문장|Lea la frase.|문장을 읽으세요.
la pregunta|질문|Es una pregunta.|질문이에요.
la respuesta|대답|La respuesta es "sí".|대답은 '네'예요.
la voz|목소리|Su voz es clara.|목소리가 또렷해요.
el ritmo|리듬|El ritmo es rápido.|리듬이 빨라요.
subir|올라가다, 올리다|La voz sube.|목소리가 올라가요.
bajar|내려가다, 내리다|La voz baja.|목소리가 내려가요.
¿Listo? / ¿Lista?|준비됐어요?|¿Lista, Ana?|아나, 준비됐어?
Repite conmigo.|나를 따라 해.|Repite conmigo: "uno, dos".|따라 해: '하나, 둘'.
sin parar|끊지 않고|Lea sin parar.|끊지 말고 읽으세요.
al final|끝에서|Al final, la voz sube.|끝에서 목소리가 올라가요.
¿Dónde está?|어디 있어요?|¿Dónde está el café?|커피는 어디 있어요?
¿Estás aquí?|너 여기 있어?|Ana, ¿estás aquí?|아나, 여기 있어?
Ya entiendo.|이제 알겠어요.|Ah, ya entiendo.|아, 이제 알겠어요.
poco a poco|조금씩|Poco a poco, muy bien.|조금씩, 아주 좋아요.`,
  listen: { scene: '교실. 선생님이 억양을 설명하며 문장을 들려줘요.', lines: `A: Escuchen bien.|잘 들으세요.
A: "Ana está en casa." La voz baja.|'아나는 집에 있어요.' 목소리가 내려가요.
A: "¿Ana está en casa?" La voz sube.|'아나는 집에 있어요?' 목소리가 올라가요.
A: "¿Dónde está Ana?" La voz baja al final.|'아나는 어디 있어요?' 끝에서 내려가요.
B: Profesora, ¿"en casa" se dice junto?|선생님, en casa는 붙여서 말해요?
A: Sí: "en-ca-sa". Y "es un" suena "e-sun".|네: '엔까사'. 그리고 es un은 '에순'처럼 들려요.
B: ¿Y "de España"?|de España는요?
A: Dos es juntas suenan como una: "despaña".|e 두 개가 만나면 하나처럼 들려요: '데스빠냐'.`, qs: `끝에서 목소리가 올라가는 것은?|¿Ana está en casa?|Ana está en casa.|¿Dónde está Ana?|Escuchen bien. >> 예/아니요 질문은 올라가요.
es un은 어떻게 이어지나요?|e-sun|es, un (끊어서)|e-un|s 없이 eun >> s가 뒤 모음에 붙어요.
de España에서 일어나는 일은?|e 두 개가 하나처럼 들려요|h가 소리 나요|ñ가 n으로 바뀌어요|두 단어를 끊어 말해요 >> suenan como una.` },
  read: { title: '연음 표시 연습', intro: '읽기 전에: 가상의 연습 자료예요. 이어지는 곳을 손가락으로 표시하며 한 번에 읽어 보세요.', lines: `Mi amiga Elena está aquí.|내 친구 엘레나가 여기 있어요.
Ella es alegre.|그녀는 밝아요.
Sus otros amigos están en el hotel.|그녀의 다른 친구들은 호텔에 있어요.
¿Están en el hotel?|호텔에 있어요?
Sí, en el hotel Alameda.|네, 알라메다 호텔에요.
¿Y dónde está el hotel?|그 호텔은 어디 있어요?
Está en la avenida Uno.|1번 대로에 있어요.
¡Qué bien!|잘됐네요!`, qs: `엘레나의 다른 친구들은 어디 있나요?|호텔|집|학교|공원 >> Sus otros amigos están en el hotel.
억양이 끝에서 올라가는 문장은?|¿Están en el hotel?|¿Y dónde está el hotel?|Ella es alegre.|¡Qué bien! >> 예/아니요 질문이에요.
호텔은 어디에 있나요?|1번 대로|광장|시장 옆|2번 거리 >> Está en la avenida Uno.` },
  gate: { qs: `빠른 인사 "¿Cómoestás?"를 단어별로 바르게 나눠 적은 것은?|¿Cómo estás?|¿Com oestás?|¿Cómoes tás?|¿Có moestás? >> o와 e가 이어져 들려도 두 단어예요.
"buenosamigos"처럼 들린 말은?|buenos amigos|bueno samigos|buen osamigos|buenosa migos >> s가 뒤 모음에 붙어 [노사]로 들려요.
"elotroaño"를 바르게 나눈 것은?|el otro año|e lotro año|el otr oaño|elo tro año >> 'el + otro + año'예요.
"¿De dónde eres?"의 억양은?|의문사를 높이고 끝은 내려요|끝을 크게 올려요|처음부터 끝까지 평평해요|단어마다 올려요 >> 의문사 질문은 끝이 내려가요.
같은 말 "Estás bien"을 '너 괜찮아?'로 들리게 하려면?|끝을 올려요|끝을 내려요|estás를 빼요|단어 사이를 길게 끊어요 >> 어순이 같아서 억양이 질문을 만들어요.` },
});

U.fill('es', 'S0-08', {
  read: { title: '건물 게시판의 인사 쪽지', intro: '읽기 전에: 새로 이사 온 사람과 이웃이 남긴 가상의 쪽지예요. tú로 말하는 곳과 usted로 말하는 곳을 찾아보세요.', lines: `Buenos días a todos.|모두 안녕하세요.
Me llamo Minji y soy la nueva vecina.|저는 민지이고 새로 온 이웃이에요.
Mucho gusto.|반갑습니다.
Señora Ruiz, ¿cómo está usted?|루이스 부인, 안녕하세요?
Aquí tiene mi número.|여기 제 번호예요.
Hola, Leo, ¿qué tal?|안녕, 레오, 잘 지내?
Tú eres del piso dos, ¿verdad?|너 2층에 살지?
¡Hasta luego!|또 봐요!
Respuesta: Bienvenida, Minji. Encantada.|답장: 환영해요, 민지 씨. 반가워요.`, qs: `민지가 usted로 말하는 상대는?|루이스 부인|레오|모든 아이들|민지 자신 >> ¿cómo está usted?
레오에게 한 인사 말투는?|친한 tú 말투|격식 있는 usted 말투|작별 인사만|명령 >> ¿qué tal?, tú eres를 썼어요.
답장을 쓴 사람이 여성이라는 단서는?|Encantada|Bienvenida|Minji|Hasta luego >> Encantada는 말하는 사람이 여성일 때 써요. Bienvenida는 받는 사람(민지)에 맞춘 말이에요.` },
  gate: { qs: `회사 로비에서 처음 만난 연상의 고객에게 오전에 하는 인사는?|Buenos días. ¿Cómo está usted?|¡Hola! ¿Qué tal estás, tío?|Buenas noches. ¿Cómo estás?|Adiós. ¿Y tú? >> 처음 만난 연상의 고객에게는 usted가 안전해요.
또래 인턴에게 이름을 묻는 말은?|¿Cómo te llamas?|¿Cómo se llama usted?|¿Cómo se escribe usted?|¿Cómo está su nombre? >> 또래에게는 tú 모양 te llamas를 써요.
고객이 "Mucho gusto."라고 했어요. 알맞은 대답은?|Igualmente.|De nada.|Hasta mañana.|No, gracias. >> Igualmente는 '저도요'예요.
오후 4시에 사무실에 들어서며 하는 인사는?|Buenas tardes.|Buenos tardes.|Buenos días.|Buenas noches. >> tarde는 여성이라 buenas예요.
퇴근하는 고객에게 하는 말은?|Hasta luego. Que le vaya bien.|Hola, ¿qué tal? Me llamo.|Encantado, ¿cómo te llamas?|Buenos días, mucho gusto. >> Hasta luego는 헤어질 때, le는 usted에 맞는 말이에요.` },
});

U.fill('es', 'S0-09', {
  meet: { scene: '식당에 전화로 예약해요. 직원이 시각, 인원, 전화번호를 확인해요.', lines: `A: Restaurante Sol, buenas tardes.|솔 식당입니다, 안녕하세요.
B: Hola. Una mesa para cuatro, por favor.|안녕하세요. 네 명 자리 부탁해요.
A: ¿A qué hora?|몇 시에요?
B: A las ocho y media.|8시 반이요.
A: ¿Me da su número de teléfono?|전화번호 좀 알려 주시겠어요?
B: Sí. Mi número es cincuenta y cinco, doce, treinta y cuatro, veintiséis.|네. 제 번호는 55-12-34-26이에요.
A: Cincuenta y cinco, doce, treinta y cuatro, veintiséis.|55, 12, 34, 26.
B: Correcto.|맞아요.
A: Muy bien. Mesa a las ocho y media.|좋아요. 8시 반 자리입니다.` },
  listen: { scene: '은행의 자동 안내 방송.', lines: `Buenos días. Gracias por llamar.|안녕하세요. 전화해 주셔서 감사합니다.
Nuestro horario es de nueve a cuatro.|영업시간은 9시부터 4시까지예요.
Los sábados, de diez a una.|토요일은 10시부터 1시까지예요.
Para tarjetas, marque uno.|카드 업무는 1번을 누르세요.
Para cuentas, marque dos.|계좌 업무는 2번을 누르세요.
Su turno es el número diecisiete.|고객님 순번은 17번입니다.
Pase a la ventanilla tres.|3번 창구로 가세요.
Teléfono de emergencias: novecientos, veintidós, quince, cero ocho.|긴급 전화: 900-22-15-08.
Gracias y hasta luego.|감사합니다. 안녕히 계세요.`, qs: `토요일 영업은 몇 시까지인가요?|1시|4시|9시|10시 >> de diez a una.
순번은 몇 번인가요?|17|7|16|27 >> diecisiete.
몇 번 창구로 가야 하나요?|3|1|2|13 >> ventanilla tres.` },
  read: { title: '냉장고에 붙인 연락처 메모', intro: '읽기 전에: 가상의 메모예요. 글자로 쓴 숫자를 아라비아 숫자로 바꿔 가며 읽어 보세요.', lines: `Médico: el lunes a las diez.|병원: 월요일 10시.
Teléfono: sesenta y dos, cuarenta, dieciocho.|전화: 62-40-18.
Clase de español: a las siete y cuarto.|스페인어 수업: 7시 15분.
Precio de la clase: cien pesos.|수업료: 100페소.
Fiesta de Lola: el sábado a la una.|롤라의 파티: 토요일 1시.
Regalo: veintinueve pesos.|선물: 29페소.
Autobús número treinta y uno.|31번 버스.
Cena con papá: a las nueve menos cuarto.|아빠와 저녁: 9시 15분 전.`, qs: `스페인어 수업은 몇 시인가요?|7시 15분|7시 45분|6시 45분|7시 30분 >> a las siete y cuarto.
선물은 얼마인가요?|29페소|19페소|92페소|100페소 >> veintinueve.
아빠와 저녁 식사는 몇 시인가요?|8시 45분|9시 15분|9시 45분|8시 15분 >> a las nueve menos cuarto는 9시에서 15분 전이에요.` },
  gate: { qs: `안내 음성: "Ventanilla catorce." 몇 번 창구인가요?|14|4|40|15 >> catorce는 14, cuatro는 4, cuarenta는 40이에요.
"Su cita es a la una y media." 약속 시각은?|1시 30분|1시 15분|12시 30분|2시 30분 >> una만 a la를 써요.
"setenta y seis, cero, quince" 받아 적으면?|76-0-15|67-0-15|76-0-5|66-0-50 >> setenta는 70, sesenta는 60이에요.
21을 바르게 쓴 것은?|veintiuno|veinte y uno|veinti uno|veintiún y uno >> 16~29는 한 단어로 붙여 써요.
2시에 만나자고 확인하는 말은?|A las dos, ¿verdad?|A la dos, ¿verdad?|Es las dos, ¿verdad?|En los dos, ¿verdad? >> 2시부터는 a las예요.` },
});

U.fill('es', 'S0-10', {
  vocab: `¿Cómo?|네? 뭐라고요?|¿Cómo? No oigo bien.|네? 잘 안 들려요.
Más despacio, por favor.|더 천천히 부탁해요.|Perdón, más despacio, por favor.|죄송한데 더 천천히요.
No entiendo.|이해를 못 했어요.|Lo siento, no entiendo.|미안해요, 못 알아들었어요.
¿Qué significa …?|…는 무슨 뜻이에요?|¿Qué significa "derecho"?|derecho는 무슨 뜻이에요?
¿Puede repetir?|다시 말씀해 주시겠어요?|¿Puede repetir, por favor?|다시 한번 말씀해 주시겠어요?
¿Cómo se dice …?|…를 어떻게 말해요?|¿Cómo se dice "물" en español?|'물'을 스페인어로 뭐라고 해요?
¿Cómo se escribe?|어떻게 써요?|¿Cómo se escribe la calle?|거리 이름은 어떻게 써요?
Más alto, por favor.|더 크게 말해 주세요.|No oigo. Más alto, por favor.|안 들려요. 더 크게요.
Un momento, por favor.|잠깐만요.|Un momento, por favor. Escribo.|잠깐만요. 적을게요.
Disculpe.|실례합니다. (usted)|Disculpe, no entiendo.|실례지만 이해를 못 했어요.
No sé.|몰라요.|No sé la palabra.|그 단어를 몰라요.
la palabra|단어|Es una palabra nueva.|새 단어예요.
todo derecho|곧장|Siga todo derecho.|곧장 가세요.
a la izquierda|왼쪽으로|Doble a la izquierda.|왼쪽으로 도세요.
a la derecha|오른쪽으로|El banco está a la derecha.|은행은 오른쪽에 있어요.
Hablo un poco de español.|스페인어를 조금 해요.|Hablo un poco de español. Despacio, por favor.|스페인어를 조금 해요. 천천히 부탁해요.`,
  read: { title: '교실 벽의 생존 표현 안내', intro: '읽기 전에: 가상의 교실 안내문이에요. 상황마다 어떤 말을 쓰는지 찾아보세요.', lines: `En esta clase hablamos español.|이 교실에서는 스페인어를 써요.
¿No entiende? No hay problema.|이해가 안 되나요? 괜찮아요.
Diga: "Más despacio, por favor".|'더 천천히 부탁해요'라고 말하세요.
¿Una palabra nueva?|새 단어가 나왔나요?
Pregunte: "¿Qué significa?"|'무슨 뜻이에요?'라고 물으세요.
¿No oye bien?|잘 안 들리나요?
Diga: "Más alto, por favor".|'더 크게 부탁해요'라고 말하세요.
¿Quiere escribir la palabra?|단어를 적고 싶나요?
Pregunte: "¿Cómo se escribe?"|'어떻게 써요?'라고 물으세요.`, qs: `단어의 뜻을 모를 때 하는 말은?|¿Qué significa?|¿Cómo se escribe?|Más alto, por favor.|Hasta luego. >> Una palabra nueva → ¿Qué significa?
소리가 작을 때 하는 말은?|Más alto, por favor.|Más despacio, por favor.|¿Qué significa?|No hay problema. >> ¿No oye bien?
이해가 안 될 때 안내문이 권하는 말은?|Más despacio, por favor.|De nada.|Buenas noches.|No sé nada. >> ¿No entiende? → Más despacio.` },
  gate: { qs: `전화에서 직원이 너무 빨리 말해요. 정중하게 끊는 말은?|Disculpe, más despacio, por favor.|Adiós, muchas gracias.|No, rápido no tú.|Más rápido, por favor. >> Disculpe로 끊고 속도를 부탁해요.
안내를 다시 듣고 싶어요.|¿Puede repetir, por favor?|¿Puede escribir, adiós?|¿Qué hora es?|¿Cómo se llama usted? >> repetir는 '반복하다'예요.
직원이 거리 이름을 말했는데 철자를 모르겠어요.|¿Cómo se escribe?|¿Cómo estás?|¿Qué tal?|¿De dónde es? >> escribirse는 '어떻게 쓰이다'예요.
"Doble a la izquierda"에서 izquierda의 뜻을 묻는 말은?|¿Qué significa "izquierda"?|¿Dónde está "izquierda"?|¿Quién es "izquierda"?|¿Cuánto es "izquierda"? >> ¿Qué significa …?로 뜻을 물어요.
받아 적는 동안 기다려 달라고 할 때는?|Un momento, por favor.|Hasta mañana.|De nada.|No hay de qué. >> momento는 '잠깐'이에요.` },
});
