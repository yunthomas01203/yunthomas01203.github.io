// de S0 — 새로 쓴 부분 (need + gate)
U.fill('de', 'S0-01', {
  meet: { scene: '작은 호텔의 접수대. 직원이 예약 명단에서 손님의 이름을 찾으려고 철자를 물어요.', lines: `A: Guten Tag! Wie ist Ihr Name, bitte?|안녕하세요! 성함이 어떻게 되세요?
B: Guten Tag! Ich heiße Yuna Seo.|안녕하세요! 저는 서유나예요.
A: Wie schreibt man das?|그건 어떻게 써요?
B: S, E, O. Und Yuna: Y, U, N, A.|S, E, O예요. 그리고 유나는 Y, U, N, A예요.
A: Danke. Und wie heißt Ihre Stadt?|감사합니다. 사시는 도시는 어디인가요?
B: Gwangju. G, W, A, N, G, J, U.|광주예요. G, W, A, N, G, J, U.
A: Ah, hier: Frau Seo. Zimmer zwei.|아, 여기 있네요. 서 선생님. 2번 방이에요.
B: Vielen Dank!|정말 고맙습니다!` },
  read: { title: '어학원 출석부의 이름들', intro: '읽기 전에: 가상의 글이에요. 누구의 이름에 움라우트나 ß가 있는지 찾아보세요. 글자 이름으로 철자를 소리 내어 읽어 보면 좋아요.', lines: `Hallo und willkommen im Deutschkurs!|안녕하세요, 독일어 강좌에 오신 것을 환영해요!
Hier sind vier Namen.|여기 이름 네 개가 있어요.
Herr Müller kommt aus Köln.|뮐러 씨는 쾰른에서 왔어요.
Müller schreibt man mit ü.|Müller는 ü로 써요.
Frau Groß kommt aus Zürich.|그로스 씨는 취리히에서 왔어요.
Groß schreibt man mit ß.|Groß는 ß로 써요.
Herr Jäger wohnt in Bonn.|예거 씨는 본에 살아요.
Jäger hat ein ä.|Jäger에는 ä가 하나 있어요.
Frau Vogt wohnt in Wien.|포크트 씨는 빈에 살아요.
Vogt beginnt mit V.|Vogt는 V로 시작해요.
Und wie schreibt man Ihren Namen?|그럼 당신의 이름은 어떻게 써요?`, qs: `ß가 들어 있는 이름은?|Groß|Müller|Jäger|Vogt >> Groß schreibt man mit ß.
뮐러 씨는 어느 도시에서 왔나요?|Köln|Zürich|Bonn|Wien >> Herr Müller kommt aus Köln.
Vogt의 첫 글자를 독일어 이름으로 읽으면?|파우|베-|브이|에프 >> V의 이름은 [파우]예요. [베-]는 W예요.` },
  gate: { qs: `식당 예약 전화에서 직원이 성을 불러 줘요. 첫 글자는 윗니를 아랫입술에 대는 [베-], 셋째 글자는 두 입술을 붙이는 [베-]예요: [베-, 에-, 베-, 에-, 에어]. 받아 적으면?|Weber|Beber|Bewer|Wewer >> [베-]로 들려도 W는 윗니를 아랫입술에, B는 두 입술을 붙여요. 첫 글자가 W, 셋째가 B예요.
직원이 [요트, 아-, 하-, 엔]이라고 불렀어요. 어떤 성일까요?|Jahn|Gahn|Yahn|Jakn >> J는 [요트], G는 [게-], Y는 [윕실론], H는 [하-]예요.
내 성 Choi를 불러 주려고 해요. 맞는 것은?|체-, 하-, 오-, 이-|체트, 하-, 오-, 이-|체-, 카-, 오-, 이-|체-, 하-, 우-, 에- >> C는 [체-], Z가 [체트]예요. H는 [하-].
직원의 말을 못 알아들어서 철자를 물어요.|Wie schreibt man das?|Wie geht es Ihnen?|Wie alt bist du?|Was kostet das? >> Wie schreibt man das?는 '그건 어떻게 써요?'예요.
키보드에 ö가 없어요. 성 Schön을 메일에 적는 방법은?|Schoen|Schon|Schoon|Sch-on >> 움라우트는 모음 + e로 바꿔 써요. 점만 빼면 다른 단어(schon)가 돼요.` },
});

U.fill('de', 'S0-02', {
  meet: { scene: '발음 연습 시간. 친구가 단어를 읽고 상대가 긴 모음인지 짧은 모음인지 맞혀요.', lines: `A: Hör mal: „Staat“ oder „Stadt“?|잘 들어 봐. Staat일까, Stadt일까?
B: Noch einmal, bitte.|한 번만 더 말해 줘.
A: Staaaat.|슈타아트.
B: Lang! Das ist der Staat.|길어! 나라라는 뜻의 Staat야.
A: Richtig. Und jetzt: „Miete“ oder „Mitte“?|맞아. 이번에는 Miete일까, Mitte일까?
B: Kurz. Du sagst „Mitte“.|짧아. 너는 Mitte라고 한 거야.
A: Super! Jetzt du.|좋았어! 이제 네가 해 봐.
B: Okay. „Ofen“. Lang oder kurz?|좋아. Ofen. 긴 소리야, 짧은 소리야?
A: Lang. „Offen“ ist kurz.|길어. offen은 짧아.` },
  listen: { scene: '기차역 안내 창구. 직원이 손님에게 역 이름과 가게 위치를 알려 줘요.', lines: `Guten Tag und willkommen am Bahnhof!|안녕하세요, 역에 오신 것을 환영합니다!
Sie suchen die Haltestelle „Stadtmitte“?|Stadtmitte 정류장을 찾으세요?
Stadt ist kurz, und Mitte ist auch kurz.|Stadt는 짧고, Mitte도 짧아요.
Die Bahn nach Stadtmitte kommt um zehn Uhr.|Stadtmitte행 열차는 10시에 와요.
Der Zoo ist auch in der Stadtmitte.|동물원도 시내 중심에 있어요.
Das Café „Beet“ hat guten Tee.|Beet 카페는 차가 맛있어요.
Beet schreibt man mit zwei E.|Beet는 E 두 개로 써요.
Das Geschäft „Bett und Gut“ ist heute offen.|Bett und Gut 가게는 오늘 열려 있어요.
Schöne Fahrt!|즐거운 여행 되세요!`, qs: `손님이 찾는 정류장은?|Stadtmitte|Staatsmiete|Stadtmiete|Staatsmitte >> Stadt와 Mitte 모두 짧은 모음이에요.
열차는 몇 시에 오나요?|10시|2시|9시|12시 >> um zehn Uhr라고 했어요.
E 두 개로 쓰는 이름은?|Beet|Bett|Tee|Zoo >> Beet schreibt man mit zwei E. 긴 [베-트]예요.` },
  read: { title: '발음 노트: 길이 하나로 달라지는 말', intro: '읽기 전에: 가상의 학습 노트예요. 문장을 소리 내어 읽으면서 긴 모음에는 밑줄, 짧은 모음에는 점을 찍어 보세요.', lines: `Mein Name ist Mina.|제 이름은 미나예요.
Der Mann heißt Tom.|그 남자의 이름은 톰이에요.
Tom wohnt in der Stadt.|톰은 도시에 살아요.
Die Miete ist hoch.|집세가 높아요.
Sein Bett steht in der Mitte.|그의 침대는 가운데에 있어요.
Der Ofen ist alt.|그 오븐은 낡았어요.
Das Fenster ist offen.|창문이 열려 있어요.
Im Beet sind Blumen.|화단에 꽃이 있어요.
Ich bin satt.|저는 배가 불러요.
Der Tee ist gut.|그 차는 맛있어요.`, qs: `첫 모음이 긴 단어는?|Ofen|offen|Bett|Mann >> 자음 하나 + 모음이면 대개 길어요.
'집세'라는 뜻의 단어는?|die Miete|die Mitte|das Beet|das Bett >> Miete는 긴 [이-], Mitte는 짧은 '이'예요.
Ich bin satt.의 뜻은?|배가 불러요|씨앗이에요|도시에 있어요|차가 좋아요 >> satt는 짧은 a예요. 긴 a의 Saat는 '씨앗'이에요.` },
  gate: { qs: `역 안내에서 긴 [슈타-트]라고 들렸어요. 어느 단어일까요?|Staat|Stadt|statt|Start >> 긴 a는 Staat(나라), 짧은 a는 Stadt(도시)예요.
가게 간판 Bettenhaus의 첫 e는 어떻게 읽을까요?|짧게 (tt가 뒤에 있어요)|길게 (e가 하나라서)|소리 내지 않아요|[이-]로 길게 >> 같은 자음이 겹치면 앞 모음이 짧아요.
친구가 집 '월세' 이야기를 해요. 들리는 소리는?|[미-테]|[미테]|[마이테]|[뫼-테] >> Miete(집세)는 긴 [이-]예요. 짧은 [미테]는 Mitte(가운데)예요.
처음 보는 역 이름 Bahnfeld의 a는?|길게 (h가 길이 표시예요)|짧게 (n과 f가 있으니까)|'아흐'로 h를 내요|[에-]로 읽어요 >> 모음 + h는 h를 소리 내지 않고 모음을 길게 해요.
문 앞 팻말에 Offen이라고 쓰여 있어요. 알맞게 읽은 것은?|[오펜] — 열려 있어요|[오-펜] — 오븐|[우-펜] — 닫혔어요|[오프-엔] — 사무실 >> ff 앞의 o는 짧아요. 긴 [오-펜]은 Ofen(오븐)이에요.` },
});

U.fill('de', 'S0-03', {
  meet: { scene: '아침의 빵집. 손님이 움라우트가 든 빵 이름을 또박또박 말해 주문해요.', lines: `A: Guten Morgen! Möchten Sie Brötchen?|안녕하세요! 브뢰첸 드릴까요?
B: Guten Morgen! Ja, fünf Brötchen, bitte.|안녕하세요! 네, 브뢰첸 다섯 개 주세요.
A: Fünf? Sehr gern. Noch etwas?|다섯 개요? 그럼요. 더 필요하신 것 있으세요?
B: Ein Käsebrötchen, bitte.|치즈 브뢰첸 하나 주세요.
A: Hier, bitte schön. Die Brötchen sind noch warm.|여기 있어요. 빵이 아직 따뜻해요.
B: Schön! Und zwei Stück Apfelkuchen?|좋네요! 그리고 사과 케이크 두 조각요?
A: Natürlich. Das sind zwölf Euro.|물론이죠. 12유로예요.
B: Zwölf Euro. Hier, bitte. Tschüss!|12유로요. 여기요. 안녕히 계세요!` },
  listen: { scene: '동네 빵집의 아침 안내 방송.', lines: `Guten Morgen, liebe Kunden!|손님 여러분, 좋은 아침입니다!
Die Bäckerei Schön ist jetzt offen.|쇤 빵집이 지금 문을 열었습니다.
Heute haben wir frische Brötchen.|오늘은 갓 구운 브뢰첸이 있습니다.
Fünf Brötchen kosten nur zwei Euro.|브뢰첸 다섯 개가 2유로밖에 안 합니다.
Das Käsebrötchen ist neu.|치즈 브뢰첸은 새로 나왔습니다.
Der Kuchen mit grünen Äpfeln ist sehr gut.|초록 사과를 넣은 케이크가 아주 맛있습니다.
Am Samstag öffnen wir früh, um sechs Uhr.|토요일에는 일찍, 6시에 엽니다.
Einen schönen Tag!|좋은 하루 되세요!`, qs: `빵집 이름은?|Schön|Schon|Schoen und Söhne|Süß >> Die Bäckerei Schön이라고 했어요.
브뢰첸 다섯 개의 값은?|2유로|5유로|12유로|1유로 >> Fünf Brötchen kosten nur zwei Euro.
새로 나온 빵은?|치즈 브뢰첸|사과 케이크|초록 빵|버터 빵 >> Das Käsebrötchen ist neu.` },
  read: { title: '카페 칠판 메뉴', intro: '읽기 전에: 가상의 메뉴판이에요. ä·ö·ü가 든 음식 이름을 모두 찾아 입 모양을 지켜 읽어 보세요.', lines: `Willkommen im Café Grün!|그륀 카페에 오신 것을 환영합니다!
Unsere Brötchen sind frisch.|저희 브뢰첸은 신선해요.
Das Käsebrötchen kostet drei Euro.|치즈 브뢰첸은 3유로예요.
Die Gemüsesuppe kostet fünf Euro.|채소 수프는 5유로예요.
Das Müsli mit Früchten ist sehr gut.|과일 뮤즐리가 아주 맛있어요.
Der Apfelkuchen ist süß.|사과 케이크는 달아요.
Möchten Sie Öl für den Salat?|샐러드에 넣을 기름을 드릴까요?
Frühstück gibt es bis zwölf Uhr.|아침 식사는 12시까지 있어요.`, qs: `채소 수프의 이름은?|die Gemüsesuppe|das Müsli|das Käsebrötchen|der Apfelkuchen >> Gemüse(채소) + Suppe(수프)예요.
치즈 브뢰첸의 값은?|3유로|5유로|12유로|2유로 >> Das Käsebrötchen kostet drei Euro.
아침 식사는 언제까지인가요?|12시까지|10시까지|5시까지|저녁까지 >> bis zwölf Uhr예요.` },
  gate: { qs: `처음 간 식당에서 '치즈'가 든 요리를 주문하려면 어느 단어를 골라야 할까요?|Käsespätzle|Kirschkuchen|Kartoffelsuppe|Kräutertee >> Käse는 '치즈'예요. ä는 '애'에 가깝게 읽어요.
Brötchen의 ö를 내는 입 모양은?|혀는 '에' 자리, 입술은 둥글게|혀는 '오' 자리, 입술은 옆으로|'오이'처럼 두 소리를 이어서|'어'로 힘을 빼고 >> ö는 '에'를 내면서 입술만 둥글게 해요.
메뉴의 Müsli를 바르게 읽은 것은?|[뮈-슬리]|[무-슬리]|[미-슬리]|[뮤-슬리] >> ü는 '이' 혀에 '우' 입술이에요. '유'처럼 미끄러지지 않아요.
날씨 인사로 '아름다워요'를 말하려면?|Schön!|Schon!|Schein!|Schoon! >> schon은 '벌써', schön은 '아름다운, 좋은'이에요.
'다섯'을 바르게 적은 것은?|fünf|funf|fönf|fienf >> 다섯은 fünf예요. ü의 점을 빼면 안 돼요.` },
});

U.fill('de', 'S0-04', {
  meet: { scene: '여행 안내소. 여행자가 가고 싶은 곳을 말하고 안내원이 거리 이름을 알려 줘요.', lines: `A: Guten Tag! Wohin möchten Sie fahren?|안녕하세요! 어디로 가고 싶으세요?
B: Nach Wien, bitte.|빈으로 가요.
A: Nach Wien? Heute noch?|빈이요? 오늘 바로요?
B: Nein, erst am Freitag. Und heute suche ich das Weinmuseum.|아니요, 금요일에요. 그리고 오늘은 와인 박물관을 찾고 있어요.
A: Das Museum ist in der Neuen Straße, Haus drei.|박물관은 노이에 거리 3번지에 있어요.
B: Heißt das „Neue Straße“?|Neue Straße라고 하나요?
A: Ja, genau. Eu klingt wie in „Euro“.|네, 맞아요. eu는 Euro에서처럼 소리 나요.
B: Vielen Dank!|정말 고맙습니다!
A: Gern. Gute Reise!|천만에요. 좋은 여행 되세요!` },
  listen: { scene: '전차 안에서 나오는 정류장 안내 방송.', lines: `Guten Tag und willkommen in der Linie drei.|안녕하세요, 3번 노선에 타신 것을 환영합니다.
Nächste Haltestelle: Weinplatz.|다음 정류장은 바인플라츠입니다.
Hier ist das Weinmuseum.|여기에 와인 박물관이 있습니다.
Dann kommt die Wiener Straße.|그다음은 비너 거리입니다.
Dann kommt der Neumarkt.|그다음은 노이마르크트입니다.
Am Neumarkt ist heute ein Fest.|오늘 노이마르크트에서 축제가 있습니다.
Die letzte Haltestelle ist Baumheide.|종점은 바움하이데입니다.
Auf Wiedersehen!|안녕히 가세요!`, qs: `와인 박물관이 있는 정류장은?|Weinplatz|Wiener Straße|Neumarkt|Baumheide >> Hier ist das Weinmuseum은 Weinplatz 안내 뒤에 나와요.
오늘 축제가 있는 곳은?|Neumarkt|Weinplatz|Baumheide|Wien >> Am Neumarkt ist heute ein Fest.
종점은 어디인가요?|Baumheide|Neumarkt|Wiener Straße|Weinplatz >> Die letzte Haltestelle ist Baumheide.` },
  read: { title: '지하철 노선 안내', intro: '읽기 전에: 가상의 도시에 있는 가상의 노선이에요. ei, ie, eu, au를 찾아 소리를 가려 읽어 보세요.', lines: `Die Linie U2 fährt von Steinfeld nach Freudental.|U2 노선은 슈타인펠트에서 프로이덴탈까지 가요.
Die erste Station ist Steinfeld.|첫 역은 슈타인펠트예요.
Dann kommt die Station Wiesenweg.|그다음은 비젠베크역이에요.
Am Wiesenweg ist ein Tierpark.|비젠베크에는 동물 공원이 있어요.
Dann kommt die Station Hauptplatz.|그다음은 하우프트플라츠역이에요.
Am Hauptplatz ist das Rathaus.|하우프트플라츠에는 시청이 있어요.
Dann kommt die Station Neubau.|그다음은 노이바우역이에요.
Die letzte Station ist Freudental.|마지막 역은 프로이덴탈이에요.`, qs: `동물 공원은 어느 역에 있나요?|Wiesenweg|Steinfeld|Hauptplatz|Neubau >> Am Wiesenweg ist ein Tierpark.
시청이 있는 역은?|Hauptplatz|Freudental|Wiesenweg|Steinfeld >> Am Hauptplatz ist das Rathaus.
Wiesenweg의 ie는 어떻게 읽나요?|긴 [이-]|[아이]|[오이]|[이-에] >> ie는 긴 [이-] 하나예요.` },
  gate: { qs: `길 묻는 사람이 '바인베르크'역을 찾아요. 노선도에서 어느 것을 알려 줄까요?|Weinberg|Wienberg|Weunberg|Weenberg >> ei는 [아이]예요. ie는 [이-]라서 Wienberg는 [빈-베르크]가 돼요.
역 이름 Liebfeld의 첫 부분은?|[리-프]|[라이프]|[로이프]|[리-에프] >> ie는 긴 [이-]예요.
Freudenplatz의 Freu-를 바르게 읽은 것은?|[프로이]|[프레우]|[프라우]|[프라이] >> eu는 [오이]예요.
Bäumchenweg의 äu와 같은 소리가 나는 것은?|neu의 eu|Haus의 au|mein의 ei|vier의 ie >> äu와 eu는 둘 다 [오이]예요.
'빈에 가요'를 바르게 말한 것은?|Nach Wien, bitte. [빈-]|Nach Wein, bitte. [바인]|Nach Wien, bitte. [바인]|Nach Wein, bitte. [빈-] >> 오스트리아의 수도는 Wien [빈-]이고, Wein은 '포도주'예요.` },
});

U.fill('de', 'S0-05', {
  meet: { scene: '학교 정문 앞. 처음 온 사람이 안내 직원에게 찾는 곳을 물어요.', lines: `A: Entschuldigung, was suchen Sie?|실례지만 무엇을 찾으세요?
B: Ich suche die Sprachschule.|어학원을 찾고 있어요.
A: Die Sprachschule? Die ist in der Kirchstraße.|어학원이요? 키르히 거리에 있어요.
B: Ist das weit?|먼가요?
A: Nein, nicht weit. Sechs Minuten.|아니요, 멀지 않아요. 6분이에요.
B: Sprechen Sie Englisch?|영어 하세요?
A: Ein bisschen. Aber Sie sprechen schon gut Deutsch!|조금요. 그런데 독일어를 벌써 잘하시네요!
B: Danke schön! Ich lerne noch.|정말 고맙습니다! 아직 배우는 중이에요.` },
  listen: { scene: '어학원 첫날, 담당 직원이 건물 안의 장소를 알려 줘요.', lines: `Herzlich willkommen in unserer Sprachschule!|저희 어학원에 오신 것을 진심으로 환영합니다!
Der Unterricht ist in Zimmer sechs.|수업은 6번 교실에서 합니다.
Wir sprechen hier nur Deutsch.|여기서는 독일어로만 말해요.
Die Küche ist rechts.|주방은 오른쪽에 있습니다.
Dort gibt es Milch und Tee.|거기에 우유와 차가 있습니다.
Das Buch für den Kurs kostet acht Euro.|수업 교재는 8유로입니다.
Am Mittwoch machen wir Sport.|수요일에는 운동을 합니다.
Die Stunde beginnt um acht Uhr.|수업은 8시에 시작합니다.`, qs: `수업 교실은 몇 번인가요?|6번|8번|7번|16번 >> Zimmer sechs라고 했어요.
교재의 값은?|8유로|6유로|18유로|80유로 >> acht Euro예요.
운동하는 요일은?|수요일|월요일|금요일|토요일 >> Am Mittwoch machen wir Sport.` },
  read: { title: '거리의 간판들', intro: '읽기 전에: 가상의 거리를 걸으며 본 간판 이야기예요. ch가 ich 소리인지 ach 소리인지, sp와 st는 어떻게 나는지 확인하며 읽으세요.', lines: `Hier ist die Bachstraße.|여기는 바흐 거리예요.
Links ist die Sprachschule.|왼쪽에 어학원이 있어요.
Rechts ist ein Buchladen.|오른쪽에 서점이 있어요.
Dort kaufe ich ein Kochbuch.|거기서 요리책을 사요.
Neben dem Buchladen ist ein Sportgeschäft.|서점 옆에 스포츠용품점이 있어요.
Die Apotheke ist auch nachts offen.|약국은 밤에도 열어요.
An der Kirche steht ein Schild: „Bitte nicht sprechen!“|교회에는 '말하지 마세요!'라는 팻말이 있어요.
Ich gehe leise weiter.|저는 조용히 지나가요.
Am Ende ist die Teestube „Löffelchen“.|끝에는 '작은 숟가락' 찻집이 있어요.`, qs: `서점은 어느 쪽에 있나요?|오른쪽|왼쪽|거리 끝|교회 안 >> Rechts ist ein Buchladen.
밤에도 여는 곳은?|약국|서점|어학원|찻집 >> Die Apotheke ist auch nachts offen.
ach 소리가 나는 단어는?|Buchladen|Kirche|sprechen|Löffelchen >> a·o·u·au 뒤의 ch는 목 뒤에서 나는 ach 소리예요.` },
  gate: { qs: `처음 보는 간판 Milchbar의 ch는?|ich 소리 (자음 l 뒤)|ach 소리 (i가 있으니까)|[크] 소리|[슈] 소리 >> a·o·u·au 뒤가 아니면, 곧 i·e·ü·ö·ei·eu나 l·n·r 뒤에서는 ich 소리예요.
간판 Dachstraße의 Dach는 어떤 소리일까요?|ach 소리|ich 소리|[시] 소리|ch는 소리 없음 >> a 뒤의 ch는 ach 소리예요.
Spielplatz의 첫소리는?|[슈프]|[스프]|[습]|[즈프] >> 단어 처음의 sp는 [슈프]예요.
다음 중 st를 [슈트]가 아니라 [스트]로 읽는 것은?|Fenster|Straße|Stadt|Stunde >> [슈트]는 단어(음절) 처음에서예요. Fenster는 [펜스터]예요.
'학교를 찾고 있어요'를 말하려면?|Ich suche die Schule.|Ich spreche die Schule.|Ich suche die Schuhe.|Ich stehe die Schule. >> suchen은 '찾다', Schule는 [슐-레]예요. Schuhe는 '신발'이에요.` },
});

U.fill('de', 'S0-06', {
  meet: { scene: '녹음실에서 발음 연습을 해요. 코치가 읽으면 학습자가 따라 해요.', lines: `A: Sprechen Sie mir nach: „Vater, Wasser, Zug“.|따라 말해 보세요. Vater, Wasser, Zug.
B: Vater, Wasser, Zug.|파터, 바서, 추크.
A: Sehr gut. Jetzt „Tag“ und „Tage“.|아주 좋아요. 이번에는 Tag와 Tage예요.
B: Tag … Tage. Ist das richtig?|타크, 타게. 맞나요?
A: Ja. Am Ende klingt das g wie k.|네. 끝에서는 g가 k처럼 소리 나요.
B: Noch einmal, bitte.|한 번 더 부탁해요.
A: Gern: „Vierundzwanzig rote Räder.“|그럼요. „Vierundzwanzig rote Räder.“
B: Vierundzwanzig rote Räder. Puh, das r ist schwer!|빨간 바퀴 스물네 개. 휴, r이 어려워요!
A: Aber Sie machen das schon gut.|그래도 벌써 잘하고 계세요.` },
  listen: { scene: '기차역 승강장의 안내 방송.', lines: `Achtung am Gleis vier!|4번 승강장에 안내 말씀 드립니다!
Der Zug nach Würzburg fährt jetzt ein.|뷔르츠부르크행 열차가 지금 들어옵니다.
Er fährt über Fulda.|풀다를 경유합니다.
Abfahrt ist um zwölf Uhr zwanzig.|출발은 12시 20분입니다.
Der Zug nach Freiburg kommt heute am Gleis sieben.|프라이부르크행 열차는 오늘 7번 승강장으로 옵니다.
Er hat zehn Minuten Verspätung.|10분 지연되고 있습니다.
Bitte warten Sie vor der roten Linie.|빨간 선 앞에서 기다려 주세요.
Gute Reise!|좋은 여행 되세요!`, qs: `뷔르츠부르크행은 몇 번 승강장인가요?|4번|7번|10번|12번 >> Achtung am Gleis vier!
프라이부르크행 열차는 얼마나 늦나요?|10분|7분|20분|12분 >> zehn Minuten Verspätung이에요.
뷔르츠부르크행의 출발 시각은?|12시 20분|12시 12분|10시 20분|2시 20분 >> um zwölf Uhr zwanzig예요.` },
  read: { title: '연습 노트: 끝에서 바뀌는 소리', intro: '읽기 전에: 가상의 연습 노트예요. 굵은 규칙은 하나예요. b·d·g가 단어 끝에 오면 p·t·k처럼 소리 나요. 문장을 읽으며 찾아보세요.', lines: `Das Kind ist vier Jahre alt.|그 아이는 네 살이에요.
Die Kinder spielen im Wald.|아이들이 숲에서 놀아요.
Heute ist ein warmer Tag.|오늘은 따뜻한 날이에요.
Die Tage werden lang.|낮이 길어져요.
Mein Rad ist rot.|제 자전거는 빨간색이에요.
Die Räder sind neu.|바퀴들은 새것이에요.
Der Hund ist lieb.|그 개는 착해요.
Zwei Hunde laufen zum Berg.|개 두 마리가 산으로 달려가요.
Am Abend singen wir zusammen.|저녁에 우리는 함께 노래해요.`, qs: `끝소리가 [트]로 나는 단어는?|Kind|Kinder|Tage|Hunde >> Kind의 d는 끝에 있어 [트]예요. Kinder의 d는 모음 앞이라 [드]예요.
아이의 나이는?|4살|5살|14살|40살 >> vier Jahre alt예요.
저녁에 하는 일은?|함께 노래하기|자전거 타기|산에 오르기|숲에서 놀기 >> Am Abend singen wir zusammen.` },
  gate: { qs: `처음 듣는 안내에서 [함부르크]라고 들렸어요. 철자는?|Hamburg|Hamburk|Hambourg|Hamburch >> 끝의 g는 [크]로 소리 나지만 철자는 g예요.
도시 이름 Weimar의 첫소리는?|W는 윗니를 아랫입술에 대는 [v]|W는 입술을 둥글게 하는 '우' 소리|W는 [f]|W는 두 입술을 붙이는 [b] >> 독일어 w는 영어 v와 비슷해요.
승강장 번호 vierzehn의 첫소리는?|[f]|[v]|[ts]|[b] >> 고유어의 v는 대개 [f]예요. vierzehn은 14예요.
안내의 Zug를 바르게 읽은 것은?|[추-크]|[주-그]|[츠-그]|[저그] >> z는 [ts], 끝의 g는 [크]예요.
'날'의 단수 Tag와 복수 Tage의 g 소리는?|Tag는 [크], Tage는 [그]|둘 다 [크]|둘 다 [그]|Tag는 [그], Tage는 [크] >> 끝에서만 무성화돼요.` },
});

U.fill('de', 'S0-07', {
  meet: { scene: '연극 동아리 첫날. 처음 만난 두 학생이 리듬을 살려 짧게 말을 주고받아요. 학생끼리라 du를 써요.', lines: `A: Bist du neu hier?|여기 새로 왔어?
B: Ja, ich bin neu. Ich heiße Ina.|응, 새로 왔어. 난 이나야.
A: Woher kommst du?|어디서 왔어?
B: Aus Korea. Und du?|한국에서. 너는?
A: Aus Österreich. Bist du Student?|오스트리아에서. 너 대학생이야?
B: Studentin! Ich studiere Musik an der Universität.|여대생이지! 대학에서 음악을 공부해.
A: Entschuldigung, Studentin. Kommst du am Abend mit?|미안, 여대생. 저녁에 같이 갈래?
B: Am Abend? Vielleicht. Wohin?|저녁에? 아마도. 어디에?
A: In ein Café. Wir üben dort.|카페에. 거기서 연습해.` },
  sound: { note: `## 낱말 강세 복습
- 고유어는 대개 **첫음절**: **A**bend, **ar**beiten.
- be-·ge-·er-·ver-·ent- 같은 앞부분은 약하게, 그 뒤를 세게: be**zah**len, ver**ste**hen.
- 분리되는 앞부분은 오히려 세요: **auf**stehen, **ein**kaufen.
- 외래어는 뒤쪽이 많아요: Mu**sik**, Stu**dent**, Universi**tät**.

## 모음 앞에서는 살짝 끊어요 (성문 파열)
독일어는 모음으로 시작하는 낱말이나 음절 앞에서 목청을 살짝 닫았다가 열어요. 한국어로 '안 와'가 아니라 '안, 와'처럼 끊는 느낌이에요.
- am Abend → [암 | 아-벤트] (✗ [아마-벤트])
- ein Apfel → [아인 | 압펠] (✗ [아이납펠])
- be|achten, The|ater — 낱말 안에서도 끊어요.

한국어 화자는 '밤에 → 바메'처럼 받침을 다음 모음에 이어 읽는 버릇이 있어요. 독일어에서는 이어 읽지 마세요.

## 문장 리듬과 억양
- 중요한 낱말은 세고 길게, 관사·전치사는 빠르고 약하게: Ich **kom**me aus Ko**re**a.
- 예/아니요 질문은 끝을 올려요 ↗: Bist du neu hier?
- 의문사 질문과 평서문은 보통 내려요 ↘: Woher kommst du?
- 모든 음절을 같은 길이로 또박또박 읽지 마세요. 약한 음절이 작아져야 강한 음절이 살아요.`, lines: `Bist du neu hier?|여기 새로 왔어?
Woher kommst du?|어디서 왔어?
Ich komme aus Österreich.|나는 오스트리아에서 왔어.
Am Abend esse ich einen Apfel.|저녁에 나는 사과를 하나 먹어.
Ich verstehe alles.|전부 이해해.
Er studiert Musik an der Universität.|그는 대학에서 음악을 공부해.
Entschuldigung, wann stehst du auf?|미안, 너 언제 일어나?
Um acht Uhr abends.|저녁 8시에.` },
  listen: { scene: '연극 연습 전에 연출가가 하는 말. 강세와 끊어 읽기를 들어 보세요.', lines: `Hallo zusammen! Seid ihr alle da?|다들 안녕! 모두 왔어?
Heute üben wir eine kurze Szene.|오늘은 짧은 장면을 연습할 거야.
Anna ist die Studentin.|안나가 여대생 역이야.
Emil ist der Professor.|에밀이 교수 역이야.
Die Szene spielt in einem Hotel.|장면의 배경은 호텔이야.
Emil, du fragst: „Sind Sie neu hier?“|에밀, 너는 „Sind Sie neu hier?“라고 물어.
Anna, du antwortest: „Ich arbeite erst seit August.“|안나, 너는 „Ich arbeite erst seit August.“라고 대답해.
Bitte lest nicht zu schnell.|너무 빨리 읽지 말아 줘.
Am Ende kommt die Musik.|마지막에 음악이 나와.`, qs: `장면의 배경은 어디인가요?|호텔|대학교|식당|기차역 >> Die Szene spielt in einem Hotel.
교수 역은 누가 맡나요?|에밀|안나|연출가|오토 >> Emil ist der Professor.
연출가의 부탁은?|너무 빨리 읽지 말 것|크게 노래할 것|대본을 외울 것|일찍 올 것 >> Bitte lest nicht zu schnell.` },
  read: { title: '짧은 대본: 안내 데스크에서', intro: '읽기 전에: 가상의 대본이에요. 두 사람이 Sie로 말해요. 강세 음절에 점을 찍고, 모음 앞 끊는 곳에 금을 그은 뒤 소리 내어 읽어 보세요.', lines: `Guten Abend! Kann ich Ihnen helfen?|안녕하세요! 도와 드릴까요?
Ja, bitte. Ich suche ein Restaurant.|네, 부탁해요. 식당을 찾고 있어요.
Ein italienisches Restaurant?|이탈리아 식당이요?
Nein, ein österreichisches.|아니요, 오스트리아 식당이요.
Das ist gleich um die Ecke.|바로 모퉁이를 돌면 있어요.
Ist es am Abend offen?|저녁에 문을 여나요?
Ja, bis elf Uhr.|네, 11시까지요.
Das ist wunderbar.|정말 잘됐네요.
Guten Appetit und einen schönen Abend!|맛있게 드시고 좋은 저녁 보내세요!`, qs: `손님이 찾는 곳은?|오스트리아 식당|이탈리아 식당|호텔|카페 >> Nein, ein österreichisches.
식당은 몇 시까지 여나요?|11시|8시|12시|10시 >> bis elf Uhr예요.
Ist es am Abend offen?의 억양은?|끝을 올려요|끝을 내려요|처음만 올려요|높낮이가 없어요 >> 예/아니요 질문은 끝을 올려요.` },
  gate: { qs: `처음 보는 대사 Kommst du morgen?의 억양은?|끝을 올려요|끝을 내려요|du만 세게 높여요|끝까지 평평해요 >> 동사로 시작하는 예/아니요 질문이에요.
Wann beginnt das Theater?에 대한 설명으로 맞는 것은?|의문사 질문이라 보통 끝을 내려요|예/아니요 질문이라 끝을 올려요|beginnt는 be-를 세게 읽어요|das를 가장 세게 읽어요 >> 의문사 질문은 보통 내려 읽고, beginnt는 -ginnt를 세게 해요.
im April을 자연스럽게 읽는 방법은?|im 뒤에서 살짝 끊고 April|[이마프릴]로 이어서|[임]을 빼고 April만|April의 A를 약하게 흘려서 >> 모음으로 시작하는 낱말 앞에서는 끊어요.
erzählen에서 가장 세게 읽는 부분은?|zäh|er|len|세 음절 모두 같게 >> er-는 약한 앞부분이에요.
Polizei의 강세는?|마지막 음절 zei|첫 음절 Po|가운데 li|강세 없음 >> 외래어는 뒤쪽 강세가 많아요.` },
});

U.fill('de', 'S0-08', {
  read: { title: '어학원 첫날의 안내 메시지', intro: '읽기 전에: 가상의 안내 메시지예요. 누구에게 Sie를, 누구에게 du를 쓰는지 살펴보세요. 글 전체는 학생에게 du로 말해요.', lines: `Hallo und herzlich willkommen!|안녕, 진심으로 환영해!
Ich bin Lea aus dem Büro.|나는 사무실의 레아야.
Dein Kurs beginnt am Montag.|네 수업은 월요일에 시작해.
Deine Lehrerin ist Frau Sommer.|선생님은 좀머 선생님이야.
Zu Frau Sommer sagst du „Sie“.|좀머 선생님에게는 Sie라고 해.
Du sagst: „Guten Morgen, Frau Sommer!“|„Guten Morgen, Frau Sommer!“라고 인사하면 돼.
Die Studenten sagen „du“.|학생들끼리는 du라고 해.
Da sagst du einfach: „Hallo!“|그때는 그냥 „Hallo!“라고 해.
Am Ende sagst du „Auf Wiedersehen“ oder „Tschüss“.|마칠 때는 „Auf Wiedersehen“이나 „Tschüss“라고 해.
Bis Montag!|월요일에 보자!`, qs: `선생님에게 쓰는 말투는?|Sie|du|ihr|아무거나 >> Zu Frau Sommer sagst du „Sie“.
수업은 언제 시작하나요?|월요일|화요일|금요일|일요일 >> am Montag예요.
학생들끼리 만나면 하는 인사는?|Hallo!|Gute Nacht!|Sehr angenehm.|Guten Appetit! >> Da sagst du einfach: „Hallo!“` },
  gate: { qs: `어학원 첫날 오전, 처음 보는 선생님에게 하는 인사는?|Guten Morgen! Wie geht es Ihnen?|Hi! Wie geht's dir?|Gute Nacht! Wie geht es Ihnen?|Tschüss! Wie geht es dir? >> 선생님에게는 Sie(Ihnen)를 써요.
같은 반의 또래 학생에게 안부를 묻는 말은?|Hallo! Wie geht's?|Guten Tag! Wie geht es Ihnen, Frau Studentin?|Auf Wiedersehen! Wie geht's?|Gute Nacht! Wie geht's? >> 또래 학생끼리는 편하게 du로 말해요.
학생이 "Wie geht es dir?"라고 물었어요. 대답하고 되물으면?|Gut, danke. Und dir?|Gut, danke. Und Ihnen?|Bitte schön. Und du?|Ja, gern. Und dich? >> du로 물었으니 Und dir?로 되물어요.
수업이 끝나고 선생님께 격식 있게 작별하면?|Auf Wiedersehen, Herr Braun!|Guten Morgen, Herr Braun!|Wie geht's, Herr Braun?|Tschüss, du! >> 격식 있는 작별은 Auf Wiedersehen이에요.
선생님 발에 실수로 걸렸을 때 하는 말은?|Entschuldigung!|Danke schön!|Gleichfalls!|Guten Abend! >> 미안할 때는 Entschuldigung이에요.` },
});

U.fill('de', 'S0-09', {
  meet: { scene: '벼룩시장. 손님이 물건값을 묻고, 나중에 찾아갈 수 있게 전화번호를 주고받아요. 서로 Sie를 써요.', lines: `A: Was kostet die Lampe?|이 전등 얼마예요?
B: Vierundzwanzig Euro.|24유로예요.
A: Vierundzwanzig? Oder zweiundvierzig?|24요? 아니면 42요?
B: Vierundzwanzig. Zwei, vier.|24요. 2, 4.
A: Gut. Ich komme um fünf Uhr. Wie ist Ihre Nummer?|좋아요. 5시에 올게요. 전화번호가 어떻게 되세요?
B: Null eins sieben, dreiundsechzig, achtzehn.|017, 63, 18이에요.
A: Null eins sieben, dreiundsechzig, achtzehn. Richtig?|017, 63, 18. 맞나요?
B: Ja, genau. Und Ihre Nummer?|네, 맞아요. 손님 번호는요?
A: Meine Nummer ist null eins sechs, fünfzig, einundneunzig.|제 번호는 016, 50, 91이에요.` },
  listen: { scene: '가게의 자동 응답 전화 안내.', lines: `Guten Tag! Hier ist der Fahrradladen Kurz.|안녕하세요! 쿠르츠 자전거 가게입니다.
Wir sind heute nicht da.|오늘은 저희가 자리에 없습니다.
Unsere Handynummer ist null eins fünf, sechsunddreißig, zweiundsiebzig.|휴대전화 번호는 015, 36, 72입니다.
Eine Reparatur kostet ab fünfzehn Euro.|수리는 15유로부터입니다.
Ein neues Licht kostet dreizehn Euro.|새 전조등은 13유로입니다.
Ein Helm kostet fünfundvierzig Euro.|헬멧은 45유로입니다.
Am Samstag sind wir von neun bis vierzehn Uhr da.|토요일에는 9시부터 14시까지 있습니다.
Auf Wiederhören!|안녕히 계세요!`, qs: `휴대전화 번호의 끝 두 자리 묶음은?|72|27|36|63 >> zweiundsiebzig는 2와 70, 곧 72예요.
헬멧의 값은?|45유로|54유로|15유로|13유로 >> fünfundvierzig예요.
새 전조등의 값은?|13유로|30유로|15유로|3유로 >> dreizehn은 13, dreißig은 30이에요.` },
  read: { title: '게시판의 판매 쪽지', intro: '읽기 전에: 가상의 판매 게시글이에요. 숫자 말을 아라비아 숫자로 바꿔 적으며 읽으세요.', lines: `Ich verkaufe drei Sachen.|물건 세 개를 팔아요.
Der Stuhl ist fast neu.|의자는 거의 새것이에요.
Er kostet siebzehn Euro.|17유로예요.
Das Fahrrad ist sechs Jahre alt.|자전거는 6년 됐어요.
Es kostet einundachtzig Euro.|81유로예요.
Die Gitarre kostet sechsundsechzig Euro.|기타는 66유로예요.
Alles zusammen kostet hundert Euro.|전부 사면 100유로예요.
Meine Nummer ist null eins sieben, zwölf, einundzwanzig.|제 번호는 017, 12, 21이에요.
Bitte rufen Sie am Abend an.|저녁에 전화해 주세요.`, qs: `자전거의 값은?|81유로|18유로|80유로|61유로 >> einundachtzig는 1과 80이에요.
전부 사면 얼마인가요?|100유로|164유로|66유로|17유로 >> Alles zusammen kostet hundert Euro.
의자의 값은?|17유로|70유로|7유로|16유로 >> siebzehn은 17, siebzig는 70이에요.` },
  gate: { qs: `시장에서 상인이 "Das macht siebenunddreißig Euro."라고 했어요. 적어야 할 값은?|37|73|33|77 >> 일의 자리(sieben = 7)를 먼저, 그다음 십의 자리(dreißig = 30)를 말해요.
값이 68유로인지 확인하려면?|Achtundsechzig Euro?|Sechsundachtzig Euro?|Sechzigacht Euro?|Achtundsechzehn Euro? >> 68은 8 + und + sechzig예요.
값을 묻는 말은?|Was kostet das?|Wie alt bist du?|Wie ist Ihr Name?|Wie geht es Ihnen? >> Was kostet das?는 '이거 얼마예요?'예요.
"vierzehn"과 "vierzig"의 뜻을 바르게 짝지은 것은?|14와 40|40과 14|4와 14|14와 4 >> -zehn은 10대, -zig는 몇십이에요.
상인의 말을 못 들었어요. 다시 말해 달라고 하면?|Noch einmal, bitte.|Stimmt so, danke.|Gute Nacht.|Nein, danke. >> Noch einmal, bitte.는 '한 번 더 부탁해요'예요.` },
});

U.fill('de', 'S0-10', {
  vocab: `Wie bitte?|뭐라고요?, 네? (되묻기)|Wie bitte? Ich höre Sie nicht gut.|네? 잘 안 들려요.
Langsam, bitte.|천천히 부탁해요|Langsam, bitte. Ich lerne noch Deutsch.|천천히 부탁해요. 아직 독일어를 배우는 중이에요.
Noch einmal, bitte.|한 번 더 부탁해요|Die Nummer noch einmal, bitte.|번호 한 번 더 부탁해요.
Ich verstehe nicht.|못 알아듣겠어요|Entschuldigung, ich verstehe nicht.|죄송해요, 못 알아듣겠어요.
Wie schreibt man das?|그거 어떻게 써요?|Das ist Ihr Name? Wie schreibt man das?|그게 성함이에요? 어떻게 써요?
Was bedeutet das?|그게 무슨 뜻이에요?|„Kurzstrecke“? Was bedeutet das?|Kurzstrecke요? 무슨 뜻이에요?
wiederholen|반복하다 (비분리 동사)|Können Sie das bitte wiederholen?|다시 말씀해 주시겠어요?
buchstabieren|철자를 한 글자씩 부르다|Ich buchstabiere meinen Namen.|제 이름의 철자를 불러 드릴게요.
laut|큰 소리로, 시끄러운|Bitte etwas lauter.|조금 더 크게 부탁해요.
Einen Moment, bitte.|잠깐만 기다려 주세요|Einen Moment, bitte. Ich schreibe das auf.|잠깐만요. 받아 적을게요.
das Wort|낱말 (복수 die Wörter)|Das Wort ist neu für mich.|그 낱말은 저에게 새로워요.
der Zettel|쪽지, 메모지 (복수 die Zettel)|Hier ist ein Zettel.|여기 메모지가 있어요.
zweimal|두 번|Nehmen Sie das zweimal am Tag.|그것을 하루에 두 번 드세요.
Alles klar.|알겠어요|Dreimal am Tag? Alles klar.|하루 세 번이요? 알겠어요.
Ich spreche nur ein bisschen Deutsch.|독일어는 조금밖에 못해요|Langsam, bitte. Ich spreche nur ein bisschen Deutsch.|천천히 부탁해요. 독일어는 조금밖에 못해요.`,
  listen: { scene: '매표소. 직원의 말이 빠르자 손님이 여러 번 되물어요. 서로 Sie를 써요.', lines: `A: Zweimal Kurzstrecke oder Tageskarte?|단거리권 두 장이요, 일일권이요?
B: Wie bitte? Langsam, bitte.|네? 천천히 부탁해요.
A: Kurzstrecke … oder … Tageskarte?|단거리권… 아니면… 일일권이요?
B: Was bedeutet „Kurzstrecke“?|Kurzstrecke가 무슨 뜻이에요?
A: Das ist eine kurze Fahrt, nur drei Stationen.|짧은 구간이에요. 세 정거장만요.
B: Ich fahre zehn Stationen.|저는 열 정거장 가요.
A: Dann eine Tageskarte. Das macht neun Euro.|그럼 일일권이네요. 9유로예요.
B: Noch einmal, bitte. Neun Euro?|한 번 더 부탁해요. 9유로요?
A: Ja, neun. Hier ist Ihre Karte.|네, 9유로요. 여기 표 있어요.`, qs: `손님은 몇 정거장을 가나요?|10정거장|3정거장|2정거장|9정거장 >> Ich fahre zehn Stationen.
손님이 산 표는?|일일권|단거리권 한 장|단거리권 두 장|왕복권 >> Dann eine Tageskarte.
표값은?|9유로|3유로|10유로|19유로 >> Das macht neun Euro.` },
  read: { title: '수업용 생존 표현 안내', intro: '읽기 전에: 가상의 수업 안내문이에요. 언제 어떤 말을 쓰면 되는지 찾아보세요.', lines: `Sie verstehen etwas nicht?|무언가 이해가 안 되나요?
Das ist kein Problem!|괜찮아요!
Sagen Sie: „Wie bitte?“|„Wie bitte?“라고 말하세요.
Der Lehrer spricht zu schnell?|선생님 말이 너무 빠른가요?
Dann sagen Sie: „Langsam, bitte.“|그러면 „Langsam, bitte.“라고 하세요.
Sie kennen ein Wort nicht?|모르는 낱말이 있나요?
Dann fragen Sie: „Was bedeutet das?“|그러면 „Was bedeutet das?“라고 물으세요.
Sie möchten das Wort schreiben?|그 낱말을 쓰고 싶나요?
Fragen Sie: „Wie schreibt man das?“|„Wie schreibt man das?“라고 물으세요.
Fragen ist immer gut.|묻는 것은 언제나 좋은 일이에요.`, qs: `낱말의 뜻을 모를 때 하는 말은?|Was bedeutet das?|Wie schreibt man das?|Langsam, bitte.|Alles klar. >> bedeuten은 '뜻하다'예요.
선생님 말이 빠를 때는?|Langsam, bitte.|Guten Morgen.|Wie geht es Ihnen?|Vielen Dank. >> Dann sagen Sie: „Langsam, bitte.“
글이 마지막에 전하는 말은?|묻는 것은 좋은 일이에요|쓰기가 가장 중요해요|말은 빨리 해야 해요|낱말은 외우지 않아도 돼요 >> Fragen ist immer gut.` },
  gate: { qs: `약국에서 약사가 빠르게 말해서 알아듣지 못했어요. 가장 알맞은 말은?|Wie bitte? Langsam, bitte.|Alles klar, tschüss!|Nein, danke.|Gute Nacht! >> 되묻고 천천히 말해 달라고 해요.
약사가 "Dreimal am Tag."라고 했어요. 무슨 뜻일까요?|하루에 세 번|하루에 한 알씩 사흘|세 시간마다|사흘에 한 번 >> dreimal은 '세 번', am Tag은 '하루에'예요.
횟수를 확인하려면?|Dreimal am Tag?|Drei Euro am Tag?|Um drei Uhr?|Drei Tage alt? >> -mal은 '번'이에요.
약 상자의 낱말 뜻을 모를 때는?|Was bedeutet das?|Wie heißen Sie?|Was kostet das?|Woher kommen Sie? >> Was bedeutet das?는 '무슨 뜻이에요?'예요.
약 이름을 적고 싶어요. 뭐라고 물을까요?|Wie schreibt man das?|Wie spät ist es?|Wie geht's?|Wie alt sind Sie? >> 철자를 묻는 말이에요.` },
});
