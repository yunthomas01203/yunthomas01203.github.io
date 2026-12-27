// de S1 — 새로 쓴 부분 (need + gate)
U.fill('de', 'S1-01', {
  gate: { qs: `동호회 첫 모임에서 처음 보는 어른 회원에게 인사하며 나를 소개해요.|Guten Abend! Ich heiße Jiho Park.|Guten Abend! Ich heißt Jiho Park.|Gute Nacht! Ich heiße Jiho Park.|Guten Abend! Ich bin heiße Jiho Park. >> ich 뒤의 동사는 -e로 끝나요. heiße 하나면 충분해요.
출신과 사는 곳을 말할 때 맞는 문장은?|Ich komme aus Korea und wohne in Bremen.|Ich komme in Korea und wohne aus Bremen.|Ich kommst aus Korea und wohnst in Bremen.|Ich aus Korea komme und in Bremen wohne. >> aus는 출신, in은 사는 곳이에요. 동사는 ich komme, wohne예요.
Sie로 말하는 회원에게 사는 곳을 물으면?|Wo wohnen Sie?|Wo wohnst du?|Wo wohnt Sie?|Woher wohnen Sie? >> Sie에는 wohnen을 써요. 사는 곳은 wo로 물어요.
또래 회원이 "Ich bin Ben. Und du?"라고 했어요. 알맞은 대답은?|Ich bin Jiho. Freut mich!|Du bist Jiho. Freut mich!|Ich bist Jiho.|Ich sind Jiho. >> ich bin이에요.
두 번째 회원을 "너"라고 부르며 출신을 묻는 말은?|Woher kommst du?|Woher kommen du?|Wo kommst du?|Woher du kommst? >> du에는 -st, 동사는 둘째 자리예요.` },
});

U.fill('de', 'S1-02', {
  meet: { scene: '언어 교환 모임. 처음 만난 두 사람이 직업과 하는 언어를 물어요. 서로 Sie를 써요.', lines: `A: Guten Abend! Ich bin Paul Wagner. Und wer sind Sie?|안녕하세요! 저는 파울 바그너예요. 성함이 어떻게 되세요?
B: Ich heiße Sora Kim. Ich komme aus Korea.|저는 김소라예요. 한국에서 왔어요.
A: Was sind Sie von Beruf?|직업이 뭐예요?
B: Ich bin Programmiererin. Und Sie? Was machen Sie beruflich?|프로그래머예요. 당신은요? 무슨 일 하세요?
A: Ich bin Koch. Ich arbeite in einem Restaurant.|요리사예요. 식당에서 일해요.
B: Welche Sprachen sprechen Sie?|어떤 언어를 하세요?
A: Ich spreche Deutsch, Englisch und ein bisschen Spanisch.|독일어, 영어, 그리고 스페인어를 조금 해요.
B: Wo lernen Sie Spanisch?|스페인어는 어디에서 배우세요?
A: Hier! Meine Partnerin kommt aus Mexiko. Sie spricht auch gut Deutsch.|여기서요! 제 파트너는 멕시코에서 왔어요. 독일어도 잘해요.` },
  read: { title: '학교 신문: 이달의 새 얼굴', intro: '읽기 전에: 가상의 학교 신문 기사예요. 직업 앞에 관사가 없는 것과 er·sie의 동사 모양을 살펴보세요.', lines: `Wer ist neu in unserer Schule?|우리 학교에 새로 온 사람은 누구일까요?
Er heißt Marek Nowak.|이름은 마레크 노바크예요.
Er kommt aus Polen und wohnt jetzt in Leipzig.|폴란드에서 왔고 지금은 라이프치히에 살아요.
Marek ist Krankenpfleger.|마레크는 간호사예요.
Er arbeitet in einem Krankenhaus.|병원에서 일해요.
Er spricht Polnisch, Russisch und Deutsch.|폴란드어, 러시아어, 독일어를 해요.
Warum lernt er noch Deutsch?|그런데 왜 아직 독일어를 배울까요?
Er sagt: „Meine Kollegen sprechen sehr schnell!“|그는 말해요. „동료들이 말을 아주 빨리 해요!“
Seine Lehrerin ist Frau Aydin.|선생님은 아이딘 선생님이에요.
Sie kommt aus der Türkei und spricht vier Sprachen.|튀르키예에서 왔고 네 개 언어를 해요.`, qs: `마레크의 직업은?|간호사|의사|선생님|요리사 >> Marek ist Krankenpfleger.
마레크가 지금 사는 곳은?|Leipzig|Polen|Türkei|Berlin >> wohnt jetzt in Leipzig예요.
네 개 언어를 하는 사람은?|아이딘 선생님|마레크|동료들|기자 >> Sie ... spricht vier Sprachen.` },
  gate: { qs: `언어 교환 모임에서 처음 만난 어른에게 직업을 묻는 말은?|Was sind Sie von Beruf?|Wer sind Sie von Beruf?|Was bist Sie von Beruf?|Was Sie sind von Beruf? >> 직업은 was로 묻고, Sie에는 sind예요.
"저는 의사예요."(여자)를 바르게 말한 것은?|Ich bin Ärztin.|Ich bin eine Ärztin von Beruf bin.|Ich bin Arzt-Frau.|Ich habe Ärztin. >> 직업 앞에는 관사를 쓰지 않고, 여성형은 Ärztin이에요.
"그는 영어를 해요."는?|Er spricht Englisch.|Er sprecht Englisch.|Er sprichst Englisch.|Er sprechen Englisch. >> sprechen은 er에서 spricht가 돼요.
상대의 출신을 묻는 말은?|Woher kommen Sie?|Wo kommen Sie?|Wohin kommen Sie?|Woher Sie kommen? >> '어디에서(출신)'는 woher예요.
"어떤 언어를 하세요?"는?|Welche Sprachen sprechen Sie?|Was Sprache Sie sprechen?|Wie sprechen Sie Sprachen?|Welche Sprachen spricht Sie? >> 의문사 + 동사 + Sie 순서예요.` },
});

U.fill('de', 'S1-03', {
  meet: { scene: '새 룸메이트가 이삿짐 상자를 열어요. 서로 du를 써요.', lines: `A: Schau mal, was ist das hier?|이것 좀 봐, 여기 이건 뭐야?
B: Das ist eine Lampe.|그건 전등이야.
A: Und das? Ist das ein Stuhl?|그럼 이건? 의자야?
B: Nein, das ist kein Stuhl. Das ist ein Tisch.|아니, 의자가 아니야. 책상이야.
A: Der Tisch ist sehr klein!|책상이 아주 작네!
B: Ja, er ist klein, aber er ist schön.|응, 작지만 예뻐.
A: Und wo sind die Bücher?|그런데 책은 어디 있어?
B: Hier. Das sind zwei Kisten: eine Kiste Bücher und eine Kiste Tassen.|여기. 상자 두 개야. 책 상자 하나, 컵 상자 하나.` },
  read: { title: '새 방 소개 메모', intro: '읽기 전에: 새 방을 소개하는 가상의 메모예요. 명사의 관사와 er·sie·es가 무엇을 가리키는지 확인하세요.', lines: `Das ist mein Zimmer.|이게 내 방이에요.
Hier ist ein Bett.|여기 침대가 있어요.
Es ist neu und groß.|새것이고 커요.
Das ist ein Schrank.|이건 옷장이에요.
Er ist alt, aber praktisch.|낡았지만 쓸모 있어요.
Die Lampe ist gelb.|전등은 노란색이에요.
Sie ist sehr schön.|아주 예뻐요.
Die Stühle sind blau.|의자들은 파란색이에요.
Das ist kein Fernseher.|이건 텔레비전이 아니에요.
Das ist ein Computer.|컴퓨터예요.`, qs: `새것이고 큰 것은?|침대|옷장|전등|의자 >> Es ist neu und groß. es는 das Bett를 가리켜요.
옷장은 어떤가요?|낡았지만 쓸모 있어요|새것이고 커요|노랗고 예뻐요|작고 파래요 >> Er ist alt, aber praktisch.
파란 것은?|의자들|전등|침대|컴퓨터 >> Die Stühle sind blau.` },
  gate: { qs: `교실에서 처음 보는 물건의 이름을 묻는 말은?|Was ist das?|Wer ist das?|Wo ist das?|Was das ist? >> 물건은 was, 사람은 wer예요.
"이건 가위예요."(die Schere)를 바르게 말한 것은?|Das ist eine Schere.|Das ist ein Schere.|Das ist einen Schere.|Das ist eine schere. >> 여성 명사에는 eine, 명사는 대문자예요.
"아니요, 그건 열쇠가 아니에요."(der Schlüssel)|Nein, das ist kein Schlüssel.|Nein, das ist keine Schlüssel.|Nein, das ist nicht ein Schlüssel.|Nein, kein ist das Schlüssel. >> ein의 부정은 kein이에요.
der Stift를 대신하는 대명사는?|er|sie|es|den >> 남성 명사는 er로 받아요.
das Buch의 복수형은?|die Bücher|die Buchs|die Buche|die Büche >> das Buch, die Bücher예요.` },
});

U.fill('de', 'S1-04', {
  meet: { scene: '친구 방에서 가족사진을 함께 봐요. 서로 du를 써요.', lines: `A: Wer ist das auf dem Foto?|사진 속 이 사람은 누구야?
B: Das ist meine Schwester. Sie heißt Jiwon.|우리 언니야. 이름은 지원이야.
A: Und der Mann? Ist das dein Vater?|그럼 이 남자분은? 너희 아버지야?
B: Nein, das ist mein Onkel. Mein Vater ist nicht auf dem Foto.|아니, 삼촌이야. 아버지는 사진에 없어.
A: Wie alt ist deine Schwester?|언니는 몇 살이야?
B: Sie ist sechsundzwanzig. Hast du auch Geschwister?|스물여섯이야. 너도 형제자매 있어?
A: Ja, ich habe einen Bruder. Er ist sechzehn.|응, 남동생이 한 명 있어. 열여섯 살이야.
B: Habt ihr einen Hund?|너희 집에 개 있어?
A: Nein, wir haben keinen Hund, aber eine Katze.|아니, 개는 없고 고양이가 있어.` },
  read: { title: '가계도 옆의 소개 글', intro: '읽기 전에: 가상의 학생이 쓴 글이에요. 종이에 가계도를 그리며 읽어 보세요.', lines: `Ich heiße Lukas und das ist meine Familie.|제 이름은 루카스이고, 이게 우리 가족이에요.
Meine Eltern heißen Petra und Stefan.|부모님 성함은 페트라와 슈테판이에요.
Meine Mutter ist Ärztin und mein Vater ist Lehrer.|어머니는 의사이고 아버지는 선생님이에요.
Ich habe eine Schwester und einen Bruder.|저는 누나 한 명과 남동생 한 명이 있어요.
Meine Schwester Marie ist verheiratet.|누나 마리는 결혼했어요.
Ihr Mann kommt aus Italien.|누나의 남편은 이탈리아 출신이에요.
Sie haben ein Baby.|두 사람에게는 아기가 있어요.
Mein Bruder Tim ist erst zehn Jahre alt.|남동생 팀은 겨우 열 살이에요.
Unsere Oma wohnt auch bei uns.|할머니도 우리와 함께 사세요.
Sie hat immer Zeit für Tim.|할머니는 팀을 위해 늘 시간을 내세요.`, qs: `루카스의 어머니 직업은?|의사|선생님|간호사|요리사 >> Meine Mutter ist Ärztin.
이탈리아 출신인 사람은?|마리의 남편|루카스의 아버지|팀|할머니 >> Ihr Mann에서 ihr는 마리를 가리켜요.
팀은 몇 살인가요?|10살|16살|2살|26살 >> erst zehn Jahre alt예요.` },
  gate: { qs: `홈스테이 첫날, 주인아주머니(Sie)에게 자녀가 있는지 묻는 말은?|Haben Sie Kinder?|Hast Sie Kinder?|Sind Sie Kinder?|Habt Sie Kinder? >> Sie에는 haben이에요.
"저는 남동생이 한 명 있어요."는?|Ich habe einen Bruder.|Ich habe ein Bruder.|Ich habe eine Bruder.|Ich bin einen Bruder. >> der Bruder는 남성이라 4격에서 einen이 돼요.
"이분이 우리 어머니예요."는?|Das ist meine Mutter.|Das ist mein Mutter.|Das ist meinen Mutter.|Das hat meine Mutter. >> 여성 명사 앞은 meine예요.
또래인 그 집 딸에게 형제자매가 있는지 물으면?|Hast du Geschwister?|Haben du Geschwister?|Hat du Geschwister?|Bist du Geschwister? >> du hast예요.
주인집 아들을 가리켜 "저 애 이름은 뭐예요?"라고 물으면?|Wie heißt Ihr Sohn?|Wie heißen Ihr Sohn?|Wie heißt Ihre Sohn?|Wer heißt Ihr Sohn? >> der Sohn 앞에는 Ihr, 3인칭 단수는 heißt예요.` },
});

U.fill('de', 'S1-05', {
  meet: { scene: '저녁에 친구와 통화해요. 서로 du를 써요.', lines: `A: Hallo Yuri! Was machst du heute?|유리야, 안녕! 오늘 뭐 해?
B: Heute lerne ich Deutsch. Und du?|오늘은 독일어 공부해. 너는?
A: Am Abend spiele ich Tennis.|저녁에 테니스 쳐.
B: Spielst du gern Tennis?|테니스 치는 거 좋아해?
A: Ja, sehr gern. Spielst du nicht gern Sport?|응, 아주 좋아해. 너는 운동 안 좋아해?
B: Doch! Ich schwimme gern. Aber ich spiele nicht gern Tennis.|아니, 좋아해! 수영하는 걸 좋아해. 테니스는 안 좋아하지만.
A: Kochst du heute?|오늘 요리해?
B: Nein, heute koche ich nicht. Ich esse eine Pizza.|아니, 오늘은 요리 안 해. 피자 먹을 거야.
A: Gute Idee! Dann komme ich auch.|좋은 생각이다! 그럼 나도 갈게.` },
  read: { title: '교환학생의 블로그: 나의 하루', intro: '읽기 전에: 가상의 블로그 글이에요. 문장마다 동사에 동그라미를 치고 둘째 자리인지 확인해 보세요.', lines: `Morgens trinke ich immer einen Kaffee.|아침에는 늘 커피를 마셔요.
Dann gehe ich zur Uni.|그다음 학교에 가요.
Mittags esse ich in der Mensa.|점심에는 학생 식당에서 먹어요.
Fisch esse ich nicht gern.|생선은 먹기 싫어해요.
Am Nachmittag lerne ich in der Bibliothek.|오후에는 도서관에서 공부해요.
Abends koche ich oft mit Nina.|저녁에는 니나와 자주 요리해요.
Nina ist meine Mitbewohnerin.|니나는 제 룸메이트예요.
Sie hört gern Musik, und ich lese lieber.|니나는 음악 듣는 걸 좋아하고 저는 읽는 게 더 좋아요.
Am Wochenende schlafe ich lange.|주말에는 늦게까지 자요.`, qs: `글쓴이가 먹기 싫어하는 것은?|생선|커피|피자|과일 >> Fisch esse ich nicht gern.
오후에 공부하는 곳은?|도서관|학생 식당|집|카페 >> in der Bibliothek이에요.
니나가 좋아하는 것은?|음악 듣기|읽기|늦잠 자기|생선 요리 >> Sie hört gern Musik.` },
  gate: { qs: `상담 선생님(Sie)이 "Was machen Sie am Wochenende?"라고 물었어요. 어순이 맞는 대답은?|Am Wochenende besuche ich Freunde.|Am Wochenende ich besuche Freunde.|Ich am Wochenende besuche Freunde.|Am Wochenende besuchen ich Freunde. >> 시간 말이 앞에 오면 동사가 둘째, 주어가 그 뒤예요.
선생님: "Spielen Sie nicht gern Fußball?" 나는 좋아해요.|Doch, sehr gern.|Ja, sehr gern.|Nein, sehr gern.|Nicht, sehr gern. >> 부정 질문에 '아니요, 좋아해요'는 doch예요.
"저는 요리하는 걸 좋아해요."는?|Ich koche gern.|Ich gern koche.|Ich mag koche.|Ich bin gern kochen. >> '~하기를 좋아하다'는 동사 + gern이에요.
"오늘은 일하지 않아요."는?|Heute arbeite ich nicht.|Heute nicht arbeite ich.|Heute ich arbeite nicht.|Heute arbeite nicht ich kein. >> 문장 전체의 부정 nicht는 대개 뒤쪽에 와요.
"저녁에는 책을 읽어요."는?|Abends lese ich.|Abends ich lese.|Abends lest ich.|Lese abends ich. >> 동사 lese가 둘째 자리예요.` },
});

U.fill('de', 'S1-06', {
  read: { title: '동네 문화 센터의 안내문', intro: '읽기 전에: 가상의 안내문이에요. 요일에는 am, 시각에는 um, 달과 계절에는 im을 쓰는지 확인하세요.', lines: `Unser Kursprogramm im Oktober|10월 강좌 안내
Der Kochkurs ist am Montag um achtzehn Uhr.|요리 강좌는 월요일 18시예요.
Am Mittwoch um halb acht singen wir zusammen.|수요일 7시 반에는 함께 노래해요.
Der Deutschtreff beginnt am Donnerstag um Viertel nach sieben.|독일어 모임은 목요일 7시 15분에 시작해요.
Am Samstag öffnet das Café um zehn Uhr.|토요일에는 카페가 10시에 열어요.
Am Sonntag ist das Haus geschlossen.|일요일에는 센터가 문을 닫아요.
Im November gibt es auch einen Tanzkurs.|11월에는 춤 강좌도 있어요.
Das erste Treffen ist am dritten November.|첫 모임은 11월 3일이에요.
Haben Sie Fragen?|궁금한 점이 있으세요?
Rufen Sie uns am Vormittag an.|오전에 전화해 주세요.`, qs: `노래 모임은 언제인가요?|수요일 7시 30분|수요일 8시 30분|월요일 18시|목요일 7시 15분 >> halb acht는 7시 30분이에요.
문을 닫는 요일은?|일요일|토요일|월요일|수요일 >> Am Sonntag ist das Haus geschlossen.
춤 강좌가 시작되는 달은?|11월|10월|3월|12월 >> Im November예요.` },
  gate: { qs: `병원 접수에서 직원이 "Geht es am Dienstag um halb zehn?"이라고 물었어요. 몇 시인가요?|9시 30분|10시 30분|10시|9시 15분 >> halb zehn은 '10시까지 반', 곧 9시 30분이에요.
"금요일에 시간이 돼요."는?|Am Freitag habe ich Zeit.|Um Freitag habe ich Zeit.|Im Freitag habe ich Zeit.|Am Freitag ich habe Zeit. >> 요일에는 am, 동사는 둘째 자리예요.
"3시 15분 전"은?|Viertel vor drei|Viertel nach drei|halb drei|drei Uhr fünfzehn >> vor는 '전', nach는 '지난'이에요.
예약 시각을 되묻는 말은?|Um wie viel Uhr?|Wie viel kostet die Uhr?|Am wie viel Uhr?|Wie alt ist die Uhr? >> '몇 시에'는 um wie viel Uhr예요.
"5월에는 월요일에만 시간이 있어요."를 바르게 채운 것은? ___ Mai habe ich nur ___ Montag Zeit.|Im / am|Am / im|Um / am|Im / um >> 달에는 im, 요일에는 am이에요.` },
});

U.fill('de', 'S1-07', {
  meet: { scene: '대학생의 생활 습관을 묻는 설문 인터뷰. 학생끼리라 du를 써요.', lines: `A: Wann stehst du morgens auf?|아침에 몇 시에 일어나?
B: Ich stehe um sieben Uhr auf.|7시에 일어나.
A: Was machst du dann?|그다음에 뭐 해?
B: Ich dusche und frühstücke. Um acht fahre ich zur Uni.|씻고 아침을 먹어. 8시에 학교에 가.
A: Wann fängt dein Kurs an?|수업은 언제 시작해?
B: Er fängt um halb neun an.|8시 반에 시작해.
A: Kaufst du am Nachmittag ein?|오후에 장을 봐?
B: Ja, ich kaufe oft ein. Dann koche ich.|응, 자주 봐. 그다음 요리해.
A: Und siehst du abends fern?|저녁에는 텔레비전 봐?
B: Nein, ich rufe meine Eltern an und gehe um elf ins Bett.|아니, 부모님께 전화하고 11시에 자.` },
  gate: { qs: `새 직장 동료(du)에게 "나는 6시에 일어나."라고 말하면?|Ich stehe um sechs Uhr auf.|Ich aufstehe um sechs Uhr.|Ich stehe auf um sechs Uhr auf.|Ich stehe um sechs Uhr an. >> 분리 접두사 auf는 문장 끝으로 가요.
동료에게 퇴근 뒤 장을 보는지 물으면?|Kaufst du nach der Arbeit ein?|Einkaufst du nach der Arbeit?|Kaufst du ein nach der Arbeit auf?|Du kaufst ein nach der Arbeit auf? >> kaufst는 앞에, ein은 끝에 와요.
"그는 9시에 일을 시작해."는?|Er fängt um neun Uhr an.|Er fangt um neun Uhr an.|Er anfängt um neun Uhr.|Er fängt an um neun Uhr an. >> anfangen은 er fängt … an이에요.
"너는 저녁에 텔레비전 봐?"는?|Siehst du abends fern?|Sehst du abends fern?|Fernsiehst du abends?|Siehst du fern abends ein? >> sehen은 du siehst, fern은 끝이에요.
"그다음에 나는 엄마에게 전화해."는?|Dann rufe ich meine Mutter an.|Dann ich rufe meine Mutter an.|Dann anrufe ich meine Mutter.|Dann rufe ich an meine Mutter auf. >> dann이 첫 자리, 동사가 둘째, an이 끝이에요.` },
});

U.fill('de', 'S1-08', {
  meet: { scene: '동네 시장의 채소 가게. 손님이 저녁거리를 사요. 서로 Sie를 써요.', lines: `A: Guten Tag! Was brauchen Sie heute?|안녕하세요! 오늘 뭐가 필요하세요?
B: Ich brauche Tomaten und Kartoffeln.|토마토와 감자가 필요해요.
A: Wie viel brauchen Sie?|얼마나 필요하세요?
B: Ein Kilo Kartoffeln und sechs Tomaten, bitte. Haben Sie auch einen Salat?|감자 1킬로와 토마토 여섯 개 주세요. 상추도 있나요?
A: Ja, der Salat ist ganz frisch. Nehmen Sie den?|네, 아주 싱싱해요. 그걸로 하시겠어요?
B: Ja, den nehme ich. Ich brauche auch einen Apfelsaft.|네, 그걸로 할게요. 사과 주스도 하나 필요해요.
A: Saft habe ich leider nicht. Ich habe keinen Saft.|아쉽게도 주스는 없어요. 주스는 안 팔아요.
B: Kein Problem. Was kostet das?|괜찮아요. 얼마예요?
A: Das kostet sieben Euro fünfzig.|7유로 50센트예요.` },
  read: { title: '냉장고에 붙은 장보기 쪽지', intro: '읽기 전에: 룸메이트에게 남긴 가상의 쪽지예요. einen·den·keinen이 붙은 남성 명사를 찾아보세요.', lines: `Hallo Timo!|티모야, 안녕!
Heute Abend koche ich für uns.|오늘 저녁은 내가 우리 것을 요리할게.
Wir haben Reis und Eier.|쌀과 달걀은 있어.
Aber wir haben keinen Käse und keine Butter.|그런데 치즈와 버터가 없어.
Kaufst du bitte einen Käse?|치즈 하나 사 줄래?
Ich brauche auch eine Flasche Milch.|우유 한 병도 필요해.
Den Salat habe ich schon.|상추는 벌써 있어.
Obst kaufe ich morgen auf dem Markt.|과일은 내가 내일 시장에서 살게.
Danke dir!|고마워!`, qs: `집에 이미 있는 것은?|쌀과 달걀|치즈와 버터|우유|과일 >> Wir haben Reis und Eier.
티모가 사야 하는 것이 아닌 것은?|상추|치즈|우유|없음, 모두 사야 해요 >> Den Salat habe ich schon.
과일은 언제, 누가 사나요?|내일 글쓴이가|오늘 티모가|내일 티모가|오늘 글쓴이가 >> Obst kaufe ich morgen.` },
  gate: { qs: `처음 간 주말 장터에서 호박(der Kürbis) 하나가 필요하다고 말하면?|Ich brauche einen Kürbis.|Ich brauche ein Kürbis.|Ich brauche eine Kürbis.|Ich brauche einer Kürbis. >> 남성 4격은 einen이에요.
상인이 치즈(der Käse)를 권해요. "네, 그걸 살게요."는?|Ja, den nehme ich.|Ja, der nehme ich.|Ja, die nehme ich.|Ja, das nehme ich ihn. >> der Käse를 4격 den으로 받아요.
"저는 계란이 필요 없어요."는?|Ich brauche keine Eier.|Ich brauche keinen Eier.|Ich brauche nicht Eier ein.|Ich brauche kein Eier. >> 복수 명사의 부정은 keine예요.
값을 확인하는 말은?|Was kostet das?|Was kosten Sie?|Wie viel ist Sie?|Wer kostet das? >> Was kostet das?예요.
상인에게 딸기(die Erdbeeren)가 있는지 물으면?|Haben Sie Erdbeeren?|Hast Sie Erdbeeren?|Sind Sie Erdbeeren?|Haben Sie einen Erdbeeren? >> 복수에는 ein 없이 써요.` },
});

U.fill('de', 'S1-09', {
  gate: { qs: `홍차를 시켰는데 커피가 나왔어요. 정중하게 바로잡는 말은?|Entschuldigung, ich möchte einen Tee, keinen Kaffee.|Nein! Das ist falsch, du!|Entschuldigung, ich möchte ein Tee, kein Kaffee.|Ich Tee. Kaffee weg. >> der Tee·der Kaffee는 남성이라 einen·keinen이에요.
점원이 "Was darf es sein?"이라고 했어요. 알맞은 대답은?|Ich hätte gern eine Apfelschorle.|Ich bin eine Apfelschorle.|Es darf nicht.|Mir geht es gut. >> 주문은 Ich hätte gern … 또는 Ich möchte …예요.
"그거면 됐어요."는?|Das war's.|Das ist was?|Stimmt nicht.|Noch einmal. >> Das war's.는 '그게 다예요'예요.
점원이 "Zusammen oder getrennt?"라고 물었어요. 각자 내려면?|Getrennt, bitte.|Zusammen, bitte.|Zum Mitnehmen, bitte.|Sonst nichts, bitte. >> getrennt는 '따로'예요.
잘못 나온 잔을 가리키며 "저는 이걸 주문하지 않았어요"에 가장 가까운 정중한 말은?|Entschuldigung, das ist nicht mein Getränk.|Entschuldigung, ich bin nicht Ihr Getränk.|Das ist kein gut, du.|Ich möchte nicht Entschuldigung. >> Entschuldigung으로 시작해 무엇이 다른지 말해요.` },
});

U.fill('de', 'S1-10', {
  meet: { scene: '동네로 이사 온 사람이 이웃에게 주변 가게를 물어요. 서로 Sie를 써요.', lines: `A: Entschuldigung, ich bin neu hier. Gibt es hier in der Nähe eine Apotheke?|실례해요, 여기 새로 왔어요. 근처에 약국이 있나요?
B: Ja, es gibt eine Apotheke neben der Bank.|네, 은행 옆에 약국이 있어요.
A: Und gibt es auch einen Supermarkt?|슈퍼마켓도 있어요?
B: Natürlich. Der Supermarkt ist gleich um die Ecke.|그럼요. 슈퍼마켓은 바로 모퉁이에 있어요.
A: Ist er am Sonntag offen?|일요일에 열어요?
B: Nein, am Sonntag ist er geschlossen. Aber man kann beim Bäcker Brot kaufen.|아니요, 일요일에는 닫아요. 하지만 빵집에서 빵은 살 수 있어요.
A: Gibt es hier ein Kino?|여기 영화관은 있나요?
B: Nein, ein Kino gibt es hier nicht. Aber es gibt einen schönen Park.|아니요, 영화관은 없어요. 대신 예쁜 공원이 있어요.
A: Vielen Dank! Das ist sehr nett von Ihnen.|정말 고맙습니다! 친절하시네요.` },
  gate: { qs: `친구에게 "이 동네에는 도서관이 하나 있어."(die Bibliothek)라고 알려 주면?|Hier gibt es eine Bibliothek.|Hier gibt es ein Bibliothek.|Hier es gibt eine Bibliothek.|Hier geben eine Bibliothek. >> es gibt 뒤는 4격, 앞에 hier가 오면 gibt es가 돼요.
"수영장(das Schwimmbad)은 없어."는?|Es gibt kein Schwimmbad.|Es gibt keine Schwimmbad.|Es gibt nicht ein Schwimmbad.|Es ist kein Schwimmbad gibt. >> das 명사의 부정은 kein이에요.
안내판에 "Mo–Fr 9–18 Uhr, Sa 10–14 Uhr, So geschlossen"이라고 있어요. 토요일 오후 3시에는?|문을 닫았어요|문을 열었어요|18시까지 열어요|일요일에만 닫아요 >> 토요일은 14시까지예요.
"여기서 표를 살 수 있어."는?|Man kann hier Fahrkarten kaufen.|Man kann hier kaufen Fahrkarten.|Man können hier Fahrkarten kaufen.|Man kannst hier Fahrkarten kaufen. >> man은 kann, 본동사는 끝에 와요.
남성 명사 der Markt가 있다고 말하면?|Es gibt einen Markt.|Es gibt ein Markt.|Es gibt der Markt.|Es gibt eine Markt. >> 남성 4격 einen이에요.` },
});

U.fill('de', 'S1-11', {
  vocab: `abbiegen|방향을 꺾다 (분리: biegt … ab)|Biegen Sie an der Ampel links ab.|신호등에서 왼쪽으로 꺾으세요.
überqueren|건너다 (비분리 동사)|Überqueren Sie die Straße.|길을 건너세요.
entlanggehen|따라 걸어가다 (분리: geht … entlang)|Gehen Sie die Parkstraße entlang.|파크 거리를 따라가세요.
vorbeigehen an|~ 앞을 지나가다 (분리: geht … vorbei)|Gehen Sie an der Kirche vorbei.|교회 앞을 지나가세요.
die erste Straße rechts|오른쪽 첫 번째 길|Nehmen Sie die erste Straße rechts.|오른쪽 첫 번째 길로 가세요.
auf der linken Seite|왼편에|Das Museum ist auf der linken Seite.|박물관은 왼편에 있어요.
gegenüber|맞은편에|Die Post ist gegenüber vom Bahnhof.|우체국은 역 맞은편에 있어요.
neben|~ 옆에|Die Bank ist neben dem Café.|은행은 카페 옆에 있어요.
bis zu|~까지|Gehen Sie bis zum Brunnen.|분수까지 가세요.
der Stadtplan|시내 지도 (복수 die Stadtpläne)|Haben Sie einen Stadtplan?|시내 지도 있으세요?
der Brunnen|분수, 우물 (복수 die Brunnen)|Der Brunnen ist in der Mitte.|분수는 가운데에 있어요.
der Kreisverkehr|회전 교차로 (복수 die Kreisverkehre)|Im Kreisverkehr nehmen Sie die zweite Straße.|회전 교차로에서 두 번째 길로 가세요.
die Fußgängerzone|보행자 전용 거리 (복수 die Fußgängerzonen)|Das Geschäft ist in der Fußgängerzone.|그 가게는 보행자 거리에 있어요.
Ich bin fremd hier.|저는 여기 처음이에요|Tut mir leid, ich bin fremd hier.|죄송해요, 저도 여기 처음이에요.
Ich habe mich verlaufen.|길을 잃었어요|Entschuldigung, ich habe mich verlaufen.|실례해요, 길을 잃었어요.
Das können Sie nicht verfehlen.|못 찾을 수가 없어요|Es ist ein großes rotes Haus. Das können Sie nicht verfehlen.|크고 빨간 집이에요. 못 찾을 수가 없어요.`,
  listen: { scene: '길을 잃은 여행자의 전화를 받고 호텔 직원이 길을 알려 줘요.', lines: `Hotel Lindenhof, guten Abend!|린덴호프 호텔입니다, 안녕하세요!
Ah, Sie stehen jetzt am Bahnhof?|아, 지금 역 앞에 계세요?
Kein Problem, hören Sie gut zu.|문제없어요, 잘 들으세요.
Gehen Sie zuerst geradeaus bis zur Ampel.|먼저 신호등까지 곧장 가세요.
An der Ampel biegen Sie rechts ab.|신호등에서 오른쪽으로 꺾으세요.
Dann gehen Sie die Gartenstraße entlang.|그다음 가르텐 거리를 따라가세요.
Gehen Sie an der Kirche vorbei.|교회를 지나가세요.
Nehmen Sie die zweite Straße links.|왼쪽 두 번째 길로 가세요.
Das Hotel ist auf der rechten Seite, neben der Apotheke.|호텔은 오른편, 약국 옆에 있어요.
Zu Fuß dauert das etwa zehn Minuten.|걸어서 약 10분 걸려요.`, qs: `신호등에서 어느 쪽으로 가나요?|오른쪽|왼쪽|곧장|뒤로 >> An der Ampel biegen Sie rechts ab.
호텔 옆에 있는 것은?|약국|교회|역|은행 >> neben der Apotheke예요.
걸어서 얼마나 걸리나요?|약 10분|약 2분|약 20분|약 1시간 >> etwa zehn Minuten이에요.` },
  read: { title: '집들이에 오는 길 안내 메시지', intro: '읽기 전에: 가상의 메시지예요. 친구에게 du 명령형으로 말해요. 약도를 그리며 읽어 보세요.', lines: `Hallo Mia, so kommst du zu mir.|미아야, 우리 집에는 이렇게 와.
Nimm die U-Bahn bis zum Rathaus.|지하철을 타고 시청까지 와.
Nimm dort den Ausgang Marktplatz.|거기서 마르크트플라츠 출구로 나와.
Geh am Brunnen vorbei.|분수를 지나가.
Dann geh geradeaus durch die Fußgängerzone.|그다음 보행자 거리를 곧장 통과해.
Am Ende bieg links ab.|끝에서 왼쪽으로 꺾어.
Überquere die Brücke.|다리를 건너.
Mein Haus ist gegenüber vom Park, Nummer zwölf.|우리 집은 공원 맞은편, 12번지야.
Klingle bei „Lee“.|„Lee“ 초인종을 눌러.
Bis gleich!|이따 봐!`, qs: `지하철은 어디에서 내리나요?|시청|마르크트역|공원|다리 >> bis zum Rathaus예요.
보행자 거리 끝에서 가는 방향은?|왼쪽|오른쪽|곧장|다시 뒤로 >> Am Ende bieg links ab.
집은 어디에 있나요?|공원 맞은편|분수 옆|시청 안|다리 밑 >> gegenüber vom Park예요.` },
  gate: { qs: `지도를 보며 전화 너머의 처음 만난 손님(Sie)에게 "곧장 가세요."라고 하면?|Gehen Sie geradeaus.|Geh Sie geradeaus.|Sie gehen geradeaus Sie.|Gehst Sie geradeaus. >> Sie 명령형은 동사 + Sie예요.
"두 번째 길에서 왼쪽으로 꺾으세요."는?|Biegen Sie an der zweiten Straße links ab.|Abbiegen Sie an der zweiten Straße links.|Biegen Sie an der zweiten Straße rechts ab.|Biegen Sie an der zweiten Straße links an. >> abbiegen의 ab은 끝으로 가요. links가 왼쪽이에요.
친구(du)에게 "버스를 타."라고 하면?|Nimm den Bus.|Nehme den Bus.|Nehmt du den Bus.|Nimmst den Bus. >> nehmen의 du 명령형은 nimm이에요.
"역까지 가세요."를 바르게 채운 것은? Gehen Sie bis ___ Bahnhof.|zum|zur|nach|in >> der Bahnhof는 zum, die 명사는 zur예요.
상대가 "Ich habe mich verlaufen."이라고 했어요. 무슨 뜻인가요?|길을 잃었어요|지금 도착했어요|걸어서 가요|버스를 놓쳤어요 >> sich verlaufen은 '길을 잃다'예요.` },
});

U.fill('de', 'S1-12', {
  listen: { scene: '버스 정류장의 안내 방송. 노선이 바뀐 날이에요.', lines: `Liebe Fahrgäste, eine wichtige Information.|승객 여러분, 중요한 안내 말씀입니다.
Die Buslinie zehn fährt heute nicht zum Hauptbahnhof.|10번 버스는 오늘 중앙역에 가지 않습니다.
Die Bahnhofstraße ist bis Freitag geschlossen.|반호프 거리는 금요일까지 통제됩니다.
Fahren Sie bitte mit dem Bus Nummer vier bis zum Theater.|4번 버스를 타고 극장까지 가 주세요.
Dort steigen Sie in die Straßenbahn Nummer zwei um.|거기서 2번 노면 전차로 갈아타세요.
Die Straßenbahn fährt alle acht Minuten.|전차는 8분마다 다닙니다.
Ihre Fahrkarte für den Bus ist auch für die Straßenbahn gültig.|버스표는 전차에서도 쓸 수 있습니다.
Zum Flughafen fahren Sie wie immer mit der S-Bahn.|공항에는 평소처럼 S반을 타고 가세요.
Vielen Dank für Ihr Verständnis.|양해해 주셔서 감사합니다.`, qs: `오늘 중앙역에 가지 않는 버스는?|10번|4번|2번|8번 >> Die Buslinie zehn fährt heute nicht.
4번 버스는 어디에서 내려 갈아타나요?|극장|중앙역|공항|반호프 거리 >> bis zum Theater예요.
갈아탈 때 표는?|버스표를 그대로 써요|새로 사야 해요|공항에서 사요|할인권을 받아요 >> auch für die Straßenbahn gültig예요.` },
  read: { title: '새 동료의 출근길', intro: '읽기 전에: 가상의 글이에요. mit 뒤의 관사(dem·der)를 확인하고 gehen과 fahren을 구별해 보세요.', lines: `Ich wohne in Potsdam und arbeite in Berlin.|저는 포츠담에 살고 베를린에서 일해요.
Um sieben Uhr gehe ich zu Fuß zur Haltestelle.|7시에 걸어서 정류장에 가요.
Von dort fahre ich mit der Straßenbahn zum Bahnhof.|거기서 전차를 타고 역으로 가요.
Am Bahnhof steige ich in die S-Bahn um.|역에서 S반으로 갈아타요.
Mit der S-Bahn fahre ich etwa vierzig Minuten.|S반을 약 40분 타요.
In der Bahn lese ich die Zeitung.|열차에서는 신문을 읽어요.
Vom Bahnhof zum Büro nehme ich das Fahrrad.|역에서 사무실까지는 자전거를 타요.
Am Freitag fahre ich nicht nach Berlin.|금요일에는 베를린에 가지 않아요.
Dann arbeite ich zu Hause.|그날은 집에서 일해요.`, qs: `집에서 정류장까지는 어떻게 가나요?|걸어서|자전거로|버스로|S반으로 >> zu Fuß예요.
S반을 타는 시간은?|약 40분|약 14분|약 7분|약 4분 >> etwa vierzig Minuten이에요.
금요일에는?|집에서 일해요|자전거로 베를린에 가요|포츠담역에서 일해요|버스를 타요 >> Dann arbeite ich zu Hause.` },
  gate: { qs: `노선이 바뀐 날, 매표소에서 "극장까지 어떻게 가요?"라고 물으려면?|Wie komme ich zum Theater?|Wie komme ich nach Theater?|Wie ich komme zum Theater?|Wie komme ich zur Theater? >> 건물은 zu로, das Theater는 zum이에요.
"버스를 타고 가요."는?|Ich fahre mit dem Bus.|Ich fahre mit den Bus.|Ich fahre mit der Bus.|Ich gehe mit dem Bus. >> mit 뒤는 3격, der Bus는 dem이에요. 탈것에는 fahren을 써요.
함부르크로 가는 표를 달라고 하면?|Eine Fahrkarte nach Hamburg, bitte.|Eine Fahrkarte zu Hamburg, bitte.|Ein Fahrkarte nach Hamburg, bitte.|Eine Fahrkarte in Hamburg, bitte. >> 도시에는 nach, die Fahrkarte는 eine예요.
갈아타야 하는지 묻는 말은?|Muss ich umsteigen?|Muss ich aussehen?|Muss ich umziehen?|Ich muss umsteigen Sie? >> umsteigen은 '갈아타다'예요.
안내에서 "Die Straßenbahn fährt alle zehn Minuten."이라고 해요. 뜻은?|전차가 10분마다 와요|전차가 10분 늦어요|10번 전차만 다녀요|10분 뒤에 끊겨요 >> alle zehn Minuten은 '10분마다'예요.` },
});

U.fill('de', 'S1-13', {
  meet: { scene: '동아리의 축제 준비 회의. 학생끼리 du를 써요.', lines: `A: Am Samstag ist unser Fest. Was kannst du gut?|토요일이 우리 축제야. 너는 뭘 잘해?
B: Ich kann gut backen. Ich will einen Kuchen machen.|빵을 잘 구워. 케이크를 만들고 싶어.
A: Super! Und kannst du auch Gitarre spielen?|좋다! 기타도 칠 수 있어?
B: Nein, das kann ich leider nicht.|아니, 아쉽게도 못 해.
A: Kein Problem. Lea kann sehr gut Gitarre spielen.|괜찮아. 레아가 기타를 아주 잘 쳐.
B: Kannst du mir beim Einkaufen helfen? Ich habe kein Auto.|장 보는 걸 도와줄래? 나는 차가 없어.
A: Klar, ich kann fahren. Wann willst du einkaufen?|물론이지, 내가 운전할 수 있어. 언제 장을 보고 싶어?
B: Am Freitag um vier. Geht das?|금요일 4시에. 괜찮아?
A: Ja, das geht.|응, 괜찮아.` },
  read: { title: '재능 교환 게시판', intro: '읽기 전에: 가상의 게시글이에요. 글쓴이가 줄 수 있는 것과 받고 싶은 것을 나눠 보세요.', lines: `Hallo, ich heiße Daniel und wohne im Studentenwohnheim.|안녕하세요, 저는 다니엘이고 기숙사에 살아요.
Ich kann gut Computer reparieren.|컴퓨터를 잘 고쳐요.
Ich kann auch Spanisch sprechen.|스페인어도 할 수 있어요.
Aber ich kann nicht kochen.|하지만 요리는 못 해요.
Ich will endlich kochen lernen.|이제는 요리를 배우고 싶어요.
Kannst du gut kochen?|요리를 잘하나요?
Dann können wir tauschen.|그러면 서로 바꿀 수 있어요.
Du zeigst mir ein Gericht, und ich helfe dir am Computer.|당신은 요리 하나를 보여 주고, 저는 컴퓨터를 도와줄게요.
Ich habe am Dienstag und am Donnerstag Zeit.|화요일과 목요일에 시간이 있어요.
Schreib mir einfach eine Nachricht!|편하게 메시지 보내 주세요!`, qs: `다니엘이 배우고 싶은 것은?|요리|스페인어|컴퓨터 수리|기타 >> Ich will endlich kochen lernen.
다니엘이 줄 수 있는 도움은?|컴퓨터 수리|요리 수업|운전|장보기 >> Ich kann gut Computer reparieren.
시간이 되는 요일은?|화요일과 목요일|월요일과 금요일|주말|수요일 >> am Dienstag und am Donnerstag예요.` },
  gate: { qs: `행사 준비 모임에서 "나는 포스터를 그릴 수 있어."(das Plakat, malen)라고 하면?|Ich kann ein Plakat malen.|Ich kann malen ein Plakat.|Ich kanne ein Plakat malen.|Ich kann ein Plakat male. >> ich kann, 본동사 원형은 문장 끝이에요.
무거운 상자를 못 들 때 친구에게 도움을 청하면?|Kannst du mir helfen?|Kannst du mich helfen?|Kann du mir helfen?|Du kannst mir helfen nicht? >> helfen은 mir와 함께 써요.
"나는 음악을 맡고 싶어."는?|Ich will die Musik machen.|Ich willst die Musik machen.|Ich will machen die Musik.|Ich wolle die Musik macht. >> wollen의 ich 꼴은 will이에요.
"나는 그 사람을 알아."와 "나는 운전을 할 수 있어."를 바르게 짝지은 것은?|Ich kenne ihn. / Ich kann Auto fahren.|Ich weiß ihn. / Ich kenne Auto fahren.|Ich kann ihn. / Ich weiß Auto fahren.|Ich kenne ihn. / Ich weiß Auto fahren. >> 사람을 알면 kennen, 할 줄 알면 können이에요.
"토요일에는 올 수 없어."는?|Am Samstag kann ich nicht kommen.|Am Samstag ich kann nicht kommen.|Am Samstag kann ich kommen nicht.|Am Samstag kann nicht ich komme. >> kann은 둘째 자리, kommen은 끝이에요.` },
});

U.fill('de', 'S1-14', {
  meet: { scene: '옷 가게. 손님이 겨울 재킷을 골라요. 서로 Sie를 써요.', lines: `A: Kann ich Ihnen helfen?|도와 드릴까요?
B: Ja, ich suche eine Jacke für den Winter.|네, 겨울에 입을 재킷을 찾아요.
A: Wie finden Sie die rote Jacke?|빨간 재킷은 어떠세요?
B: Ich finde sie zu kurz. Haben Sie die auch in Blau?|너무 짧은 것 같아요. 파란색도 있나요?
A: Ja, hier. Größe achtunddreißig?|네, 여기요. 38 사이즈요?
B: Genau. Die passt gut. Ich nehme sie.|맞아요. 잘 맞네요. 이걸로 할게요.
A: Brauchen Sie auch einen Schal?|목도리도 필요하세요?
B: Ja, für meinen Vater. Der graue Schal ist schön. Ich nehme ihn.|네, 아버지께 드릴 거예요. 회색 목도리가 예쁘네요. 그걸로 할게요.
A: Sehr gern. Die Kasse ist dort vorne.|좋습니다. 계산대는 저 앞에 있어요.` },
  read: { title: '친구에게 보낸 쇼핑 메시지', intro: '읽기 전에: 가상의 메시지예요. ihn·sie·es가 각각 어떤 옷을 가리키는지 표시해 보세요.', lines: `Hallo Jule, ich bin heute in der Stadt!|율레야, 나 오늘 시내에 있어!
Ich habe jetzt einen Mantel.|이제 외투가 생겼어.
Ich finde ihn super.|아주 마음에 들어.
Er ist dunkelgrün und sehr warm.|짙은 초록색이고 아주 따뜻해.
Die Hose ist schwarz.|바지는 검은색이야.
Ich trage sie schon jetzt.|벌써 입고 있어.
Für meine Mutter habe ich ein Tuch.|엄마를 위해서는 스카프를 샀어.
Es ist gelb und weiß.|노란색과 흰색이야.
Die Schuhe sind leider zu teuer.|신발은 아쉽게도 너무 비싸.
Ohne neue Schuhe geht es auch.|새 신발이 없어도 괜찮아.`, qs: `초록색인 옷은?|외투|바지|스카프|신발 >> Er는 der Mantel을 가리켜요.
"Ich trage sie"의 sie는?|바지|엄마|외투|율레 >> 바로 앞의 die Hose예요.
신발을 사지 않은 까닭은?|너무 비싸서|색이 싫어서|작아서|가게에 없어서 >> zu teuer예요.` },
  gate: { qs: `선물할 스웨터(der Pullover)를 보고 "그건 마음에 안 들어요."라고 하면?|Nein, ich finde ihn nicht schön.|Nein, ich finde er nicht schön.|Nein, ich finde sie nicht schön.|Nein, ich finde es nicht schön. >> der Pullover를 4격 ihn으로 받아요.
"다른 것 있어요?"처럼 파란색을 청하면?|Haben Sie den auch in Blau?|Haben Sie der auch in Blau?|Hast Sie den auch in Blau?|Haben Sie den auch auf Blau? >> 4격 den, 색은 in Blau예요.
"이건 어머니께 드릴 거예요."는?|Das ist für meine Mutter.|Das ist für meiner Mutter.|Das ist für mein Mutter.|Das ist zu meine Mutter für. >> für 뒤는 4격 meine예요.
블라우스(die Bluse)를 사기로 했어요.|Gut, ich nehme sie.|Gut, ich nehme ihn.|Gut, ich nehme es.|Gut, ich nehme ihr. >> die 명사는 4격에서도 sie예요.
점원이 "Passt das Hemd?"라고 물었어요. 작을 때 알맞은 대답은?|Nein, es ist zu klein.|Nein, er ist zu klein.|Nein, ihn ist zu klein.|Nein, es ist zu groß für klein. >> das Hemd는 es로 받아요.` },
});

U.fill('de', 'S1-15', {
  meet: { scene: '회사에서 아침에 팀장이 어제 결근한 직원에게 물어요. 서로 Sie를 써요.', lines: `A: Guten Morgen, Frau Han. Wo waren Sie gestern?|안녕하세요, 한 씨. 어제 어디 계셨어요?
B: Guten Morgen. Es tut mir leid, ich war krank.|안녕하세요. 죄송해요, 아팠어요.
A: Oh! Was hatten Sie?|저런! 어디가 아팠어요?
B: Ich hatte Fieber und Kopfschmerzen. Ich war den ganzen Tag im Bett.|열이 나고 머리가 아팠어요. 온종일 누워 있었어요.
A: Wir hatten um zehn eine Besprechung.|10시에 회의가 있었어요.
B: Ich weiß. Ich konnte leider nicht kommen.|알아요. 아쉽게도 올 수가 없었어요.
A: Und Ihr Handy?|휴대전화는요?
B: Der Akku war leer. Das war mein Fehler.|배터리가 다 됐어요. 제 잘못이에요.
A: Schon gut. Sind Sie jetzt wieder gesund?|괜찮아요. 이제 다 나았어요?
B: Ja, danke. Heute geht es mir gut.|네, 감사해요. 오늘은 괜찮아요.` },
  vocab: `die Besprechung|회의, 협의 (복수 die Besprechungen)|Die Besprechung war um neun.|회의는 9시였어요.
der Grund|이유 (복수 die Gründe)|Was war der Grund?|이유가 뭐였어요?
der Stau|교통 정체 (복수 die Staus)|Auf der Straße war ein großer Stau.|길이 많이 막혔어요.
der Wecker|자명종 (복수 die Wecker)|Mein Wecker war kaputt.|자명종이 고장 났었어요.
der Akku|배터리 (복수 die Akkus)|Der Akku war leer.|배터리가 다 됐어요.
kaputt|고장 난|Mein Fahrrad war kaputt.|자전거가 고장 났었어요.
die Erkältung|감기 (복수 die Erkältungen)|Ich hatte eine Erkältung.|감기에 걸렸었어요.
die Kopfschmerzen|두통 (복수형으로 씀)|Gestern hatte ich starke Kopfschmerzen.|어제는 두통이 심했어요.
den ganzen Tag|온종일|Ich war den ganzen Tag zu Hause.|온종일 집에 있었어요.
beim Arzt|병원(의사)에|Am Vormittag war ich beim Arzt.|오전에는 병원에 있었어요.
viel zu tun haben|할 일이 많다|Ich hatte gestern viel zu tun.|어제는 할 일이 많았어요.
leider|아쉽게도, 유감스럽게도|Ich konnte leider nicht kommen.|아쉽게도 올 수 없었어요.
Das war mein Fehler.|제 잘못이었어요|Entschuldigung, das war mein Fehler.|죄송해요, 제 잘못이었어요.
Bescheid sagen|알려 주다|Ich konnte nicht Bescheid sagen.|미리 알려 드릴 수가 없었어요.
Gute Besserung!|빨리 나으세요!|Du hattest Fieber? Gute Besserung!|열이 났다고? 빨리 나아!
Schon gut.|괜찮아요, 됐어요|Schon gut, kein Problem.|괜찮아요, 문제없어요.`,
  read: { title: '결석 사유를 알리는 메일', intro: '읽기 전에: 어학원 선생님께 보내는 가상의 메일이에요. war·hatte·konnte를 찾아보세요.', lines: `Liebe Frau Berger,|베르거 선생님께,
es tut mir leid, ich war gestern nicht im Kurs.|죄송해요, 어제 수업에 가지 못했어요.
Mein Sohn hatte Fieber.|아들이 열이 났어요.
Wir waren am Vormittag beim Arzt.|오전에는 병원에 있었어요.
Am Nachmittag war er sehr müde.|오후에는 아이가 몹시 지쳐 있었어요.
Ich konnte ihn nicht allein lassen.|아이를 혼자 둘 수가 없었어요.
Heute geht es ihm schon besser.|오늘은 벌써 나아졌어요.
Am Donnerstag komme ich wieder.|목요일에는 다시 가요.
Haben wir Hausaufgaben?|숙제가 있나요?
Viele Grüße, Seojin Oh|안부를 전하며, 오서진 드림`, qs: `어제 열이 난 사람은?|글쓴이의 아들|글쓴이|선생님|의사 >> Mein Sohn hatte Fieber.
오전에 있었던 곳은?|병원|어학원|회사|약국 >> beim Arzt예요.
다음에 수업에 가는 요일은?|목요일|화요일|월요일|오늘 >> Am Donnerstag komme ich wieder.` },
  gate: { qs: `모임 다음 날 친구가 "Wo warst du gestern?"이라고 물었어요. 알맞은 대답은?|Ich war zu Hause. Ich hatte eine Erkältung.|Ich bin zu Hause. Ich habe eine Erkältung morgen.|Ich hatte zu Hause. Ich war eine Erkältung.|Ich warst zu Hause. >> 있었던 곳은 war, 앓은 것은 hatte예요.
"나는 시간이 없었어."는?|Ich hatte keine Zeit.|Ich war keine Zeit.|Ich hatte nicht Zeit ein.|Ich hattest keine Zeit. >> haben의 과거 ich 꼴은 hatte예요.
"아쉽게도 갈 수 없었어."는?|Leider konnte ich nicht kommen.|Leider ich konnte nicht kommen.|Leider konnte ich nicht gekommen.|Leider könnte ich nicht kam. >> konnte가 둘째, kommen은 원형으로 끝이에요.
친구에게 "너는 어디 있었어?"라고 물으면?|Wo warst du?|Wo wart du?|Wo war du?|Wo wärst du? >> du warst예요.
사과하는 말로 알맞은 것은?|Tut mir leid, das war mein Fehler.|Gute Besserung, das war dein Fehler.|Schon gut, du hattest Fehler.|Prost, das war ein Fehler! >> 내 잘못은 mein Fehler예요.` },
});

U.fill('de', 'S1-16', {
  meet: { scene: '월요일 아침 사무실의 휴게실. 동료끼리 du를 써요.', lines: `A: Na, wie war dein Wochenende?|그래, 주말 어땠어?
B: Sehr schön. Am Samstag habe ich Tennis gespielt.|아주 좋았어. 토요일에 테니스를 쳤어.
A: Und am Sonntag?|일요일에는?
B: Am Sonntag habe ich lange geschlafen. Dann habe ich Freunde getroffen.|일요일에는 늦게까지 잤어. 그다음 친구들을 만났어.
A: Was habt ihr gemacht?|뭐 했어?
B: Wir haben zusammen gekocht und viel gegessen. Und du?|같이 요리해서 많이 먹었어. 너는?
A: Ich habe ein Buch gelesen und einen Film gesehen.|나는 책 한 권 읽고 영화 한 편 봤어.
B: War der Film gut?|영화는 괜찮았어?
A: Na ja, er war ein bisschen langweilig.|글쎄, 좀 지루했어.` },
  read: { title: '주말 일기', intro: '읽기 전에: 가상의 학습자가 쓴 일기예요. haben이 둘째 자리에, 과거분사가 끝에 있는지 확인하세요.', lines: `Am Samstag war das Wetter schön.|토요일에는 날씨가 좋았어요.
Am Vormittag habe ich auf dem Markt Obst gekauft.|오전에는 시장에서 과일을 샀어요.
Dort habe ich meine Nachbarin getroffen.|거기서 이웃 아주머니를 만났어요.
Wir haben einen Kaffee getrunken.|우리는 커피를 마셨어요.
Am Nachmittag habe ich meine Wohnung geputzt.|오후에는 집을 청소했어요.
Am Abend habe ich Musik gehört.|저녁에는 음악을 들었어요.
Am Sonntag hat es geregnet.|일요일에는 비가 왔어요.
Ich habe eine E-Mail an meine Eltern geschrieben.|부모님께 메일을 썼어요.
Dann habe ich Deutsch gelernt.|그다음 독일어를 공부했어요.
Das Wochenende war ruhig und schön.|조용하고 좋은 주말이었어요.`, qs: `시장에서 산 것은?|과일|커피|책|꽃 >> Obst gekauft예요.
시장에서 만난 사람은?|이웃|가족|선생님|동료 >> meine Nachbarin getroffen이에요.
일요일의 날씨는?|비가 왔어요|맑았어요|눈이 왔어요|바람이 불었어요 >> Am Sonntag hat es geregnet.` },
  gate: { qs: `휴일 다음 날 사진을 보여 주며 "우리는 축구를 했어요."라고 하면?|Wir haben Fußball gespielt.|Wir haben gespielt Fußball.|Wir sind Fußball gespielt.|Wir haben Fußball spielen. >> haben + 목적어 + 과거분사(끝)예요.
"나는 피자를 먹었어."는?|Ich habe Pizza gegessen.|Ich habe Pizza geesst.|Ich habe Pizza geessen.|Ich bin Pizza gegessen. >> essen의 과거분사는 gegessen이에요.
선생님(Sie)이 "Was haben Sie am Sonntag gemacht?"라고 물었어요. 어순이 맞는 대답은?|Am Sonntag habe ich ein Buch gelesen.|Am Sonntag ich habe ein Buch gelesen.|Am Sonntag habe ich gelesen ein Buch.|Am Sonntag habe ich ein Buch lesen. >> habe가 둘째, gelesen이 끝이에요.
"날씨가 좋았어."는?|Das Wetter war schön.|Das Wetter hatte schön.|Das Wetter warst schön.|Das Wetter hat schön gewesen ein. >> 상태는 war로 짧게 말해요.
친구(du)에게 무엇을 샀는지 물으면?|Was hast du gekauft?|Was hat du gekauft?|Was hast du gekaufen?|Was du hast gekauft? >> du hast, 과거분사는 gekauft예요.` },
});
