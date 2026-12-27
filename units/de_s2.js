// de S2 — 새로 쓴 부분 (need + gate)
U.fill('de', 'S2-01', {
  meet: { scene: '휴가에서 돌아온 동료를 점심시간에 만나요. 서로 du를 써요.', lines: `A: Du bist ja ganz braun! Wo bist du gewesen?|얼굴이 새까맣게 탔네! 어디 갔다 왔어?
B: Ich bin nach Portugal geflogen.|포르투갈에 비행기 타고 갔다 왔어.
A: Toll! Was hast du dort gemacht?|좋겠다! 거기서 뭐 했어?
B: Zuerst habe ich Lissabon besucht. Dann bin ich mit dem Zug nach Porto gefahren.|먼저 리스본을 구경했어. 그다음 기차로 포르투에 갔어.
A: Bist du auch im Meer geschwommen?|바다에서 수영도 했어?
B: Ja, aber nur einmal. Das Wasser war sehr kalt.|응, 근데 딱 한 번. 물이 아주 차가웠어.
A: Und wann bist du zurückgekommen?|그럼 언제 돌아왔어?
B: Gestern Abend. Ich habe lange geschlafen und bin spät aufgestanden.|어제저녁에. 푹 자고 늦게 일어났어.
A: Hast du mir etwas mitgebracht?|나한테 뭐 사 온 거 있어?
B: Natürlich! Ich habe Kekse für das Büro gekauft.|당연하지! 사무실 사람들 먹으라고 과자 사 왔어.` },
  gate: { qs: `처음 만난 사람(Sie)에게 "비행기가 취소됐어요."라고 말문을 열면?|Mein Flug ist ausgefallen.|Mein Flug hat ausgefallen.|Mein Flug ist ausfallen.|Mein Flug ist geausfallen. >> ausfallen(취소되다)은 상태 변화라 sein을 써요. 분사는 ge가 가운데에 들어가 ausgefallen이에요.
"그래서 기차를 타고 갔어요."를 바르게 말한 것은?|Dann bin ich mit dem Zug gefahren.|Dann habe ich mit dem Zug gefahren.|Dann ich bin mit dem Zug gefahren.|Dann bin ich mit dem Zug gefahrt. >> 장소 이동에는 sein, 동사는 둘째 자리, gefahren은 끝이에요.
"공항에서 세 시간을 기다렸어요."는?|Ich habe drei Stunden am Flughafen gewartet.|Ich bin drei Stunden am Flughafen gewartet.|Ich habe drei Stunden am Flughafen gewarten.|Ich habe gewartet drei Stunden am Flughafen ge. >> warten은 이동이 아니라 haben을 써요.
"항공사에 전화했어요."는?|Ich habe die Fluggesellschaft angerufen.|Ich habe die Fluggesellschaft geanruft.|Ich bin die Fluggesellschaft angerufen.|Ich habe die Fluggesellschaft anrufen. >> 분리동사 anrufen의 분사는 angerufen이에요.
"호텔에서 묵고, 다음 날 고객을 방문했어요."에서 빈칸은? Ich ___ im Hotel übernachtet und am nächsten Tag den Kunden besucht.|habe|bin|war|werde >> übernachten과 besuchen은 haben을 써요. besucht에는 ge-가 없어요.` },
});

U.fill('de', 'S2-02', {
  meet: { scene: '백화점 선물 코너. 손님이 어머니 생신 선물을 골라요. 서로 Sie를 써요.', lines: `A: Guten Tag! Kann ich Ihnen helfen?|안녕하세요! 도와 드릴까요?
B: Ja, bitte. Meine Mutter hat am Freitag Geburtstag. Was kann ich ihr schenken?|네, 부탁드려요. 금요일이 어머니 생신이에요. 뭘 선물하면 좋을까요?
A: Was gefällt Ihrer Mutter? Liest sie gern?|어머니께서 뭘 좋아하세요? 책 읽기를 좋아하세요?
B: Nein, aber sie trinkt jeden Morgen Tee.|아니요, 그런데 매일 아침 차를 드세요.
A: Dann zeige ich Ihnen diese Teekanne.|그럼 이 찻주전자를 보여 드릴게요.
B: Oh, die gefällt mir sehr. Und mein Vater? Ihm schmeckt Schokolade.|어머, 정말 마음에 드네요. 그리고 아버지는요? 초콜릿을 좋아하세요.
A: Dann schenken Sie ihm doch eine Schachtel Pralinen.|그럼 아버지께는 프랄린 한 상자를 선물하세요.
B: Gute Idee. Können Sie mir beides einpacken?|좋은 생각이에요. 둘 다 포장해 주실 수 있나요?
A: Gern. Ich gebe Ihnen auch eine Karte dazu.|그럼요. 카드도 함께 드릴게요.` },
  vocab: `das Geschenk|선물 (복수 die Geschenke)|Das Geschenk ist für meinen Chef.|그 선물은 팀장님 거예요.
der Geburtstag|생일 (복수 die Geburtstage)|Mein Opa hat heute Geburtstag.|오늘은 할아버지 생신이에요.
der Gutschein|상품권 (복수 die Gutscheine)|Ich schenke ihm einen Gutschein.|그에게 상품권을 선물해요.
die Schachtel|상자, 갑 (복수 die Schachteln)|Ich bringe ihr eine Schachtel Pralinen mit.|그녀에게 초콜릿 한 상자를 가져가요.
die Praline|프랄린, 속 넣은 초콜릿 (복수 die Pralinen)|Die Pralinen schmecken mir sehr gut.|이 프랄린은 정말 맛있어요.
der Blumenstrauß|꽃다발 (복수 die Blumensträuße)|Wir schenken der Chefin einen Blumenstrauß.|팀장님께 꽃다발을 선물해요.
die Teekanne|찻주전자 (복수 die Teekannen)|Die Teekanne gefällt meiner Tante.|이모는 그 찻주전자를 마음에 들어 하세요.
einpacken|포장하다, 싸다 (분리: packt … ein)|Ich packe dir das Buch ein.|그 책 포장해 줄게.
auspacken|풀어 보다 (분리: packt … aus)|Er packt das Geschenk aus.|그가 선물을 풀어 봐요.
abgeben|맡기다, 전해 주다 (분리, 강변화: du gibst … ab)|Gibst du Frau Weber den Schlüssel ab?|베버 씨에게 열쇠를 전해 줄래?
gratulieren|축하하다 (3격 동사)|Ich gratuliere dir zum Geburtstag!|생일 축하해!
antworten|대답하다 (3격 동사)|Er antwortet mir nicht.|그가 나에게 답을 안 해요.
Was kann ich ihr schenken?|그녀에게 뭘 선물할까요?|Sie hat schon alles. Was kann ich ihr schenken?|그녀는 다 가지고 있어요. 뭘 선물하죠?
Kannst du mir einen Gefallen tun?|부탁 하나 들어줄래?|Du, kannst du mir einen Gefallen tun?|있잖아, 부탁 하나 들어줄래?
Richte ihm bitte schöne Grüße aus.|그에게 안부 전해 줘 (ausrichten, 분리)|Siehst du Paul? Richte ihm bitte schöne Grüße aus.|파울 만나? 안부 좀 전해 줘.
als Geschenk einpacken|선물용으로 포장하다|Können Sie das als Geschenk einpacken?|선물용으로 포장해 주시겠어요?
zum Geburtstag|생일 선물로, 생일에|Was wünschst du dir zum Geburtstag?|생일 선물로 뭘 받고 싶어?`,
  read: { title: '동료에게 남긴 책상 위 쪽지', intro: '읽기 전에: 가상의 쪽지예요. 누가 누구에게 무엇을 주는지, 3격(dem·der·ihm·ihr)에 표시하며 읽어 보세요.', lines: `Liebe Hana,|하나에게,
ich bin heute Nachmittag nicht im Büro.|오늘 오후에는 사무실에 없어요.
Kannst du mir bitte helfen?|나 좀 도와줄 수 있어요?
Auf meinem Tisch liegen drei Sachen.|내 책상에 물건 세 개가 있어요.
Das blaue Buch gehört Herrn Klein.|파란 책은 클라인 씨 거예요.
Gib ihm bitte das Buch zurück.|그에게 책을 돌려주세요.
Der Schirm gehört der Praktikantin.|우산은 인턴 거예요.
Bring ihr bitte den Schirm.|그녀에게 우산을 가져다주세요.
Die Blumen sind für Frau Weber.|꽃은 베버 씨에게 줄 거예요.
Sie hat heute Geburtstag, und wir gratulieren ihr um drei.|오늘이 생일이라 3시에 다 같이 축하해요.
Ich danke dir sehr!|정말 고마워요!
Viele Grüße, Jonas|요나스 드림`, qs: `파란 책의 주인은?|클라인 씨|인턴|베버 씨|요나스 >> Das blaue Buch gehört Herrn Klein.
인턴에게 가져다줄 것은?|우산|책|꽃|상품권 >> Bring ihr bitte den Schirm.
3시에 하는 일은?|베버 씨의 생일 축하|책 반납|회의|요나스 마중 >> wir gratulieren ihr um drei예요.` },
  gate: { qs: `동료(du)에게 "이 열쇠 좀 마이어 씨(여자)에게 전해 줄래?"라고 하면?|Kannst du Frau Meyer den Schlüssel geben?|Kannst du Frau Meyer der Schlüssel geben?|Kannst du den Frau Meyer die Schlüssel geben?|Kannst du für Frau Meyer dem Schlüssel geben? >> 받는 사람은 3격, 건네는 물건(der Schlüssel)은 4격 den이에요.
"이건 그 인턴(남, der Praktikant) 거예요."는?|Das gehört dem Praktikanten.|Das gehört den Praktikant.|Das gehört der Praktikant.|Das gehört zum Praktikant sein. >> gehören은 3격 동사예요. der Praktikant는 1격 단수 말고는 -en이 붙어요.
"그녀에게 전해 줘."에서 빈칸은? Gib ___ das bitte.|ihr|sie|ihn|sein >> '그녀에게'는 3격 ihr예요.
동료가 부탁을 들어줘서 고마워할 때 맞는 말은?|Ich danke dir!|Ich danke dich!|Ich danke du!|Ich bedanke dir! >> danken은 3격 동사라 dir예요.
"이 상자는 누구 거예요?"를 묻는 말은?|Wem gehört die Kiste?|Wen gehört die Kiste?|Wer gehört die Kiste?|Wessen gehört die Kiste? >> gehören의 '누구에게'는 wem이에요.` },
});

U.fill('de', 'S2-03', {
  meet: { scene: '친구의 이사를 도우며 가구 놓을 자리를 정해요. 서로 du를 써요.', lines: `A: So, der Schreibtisch ist da. Wohin soll ich ihn stellen?|자, 책상 왔어. 어디에 놓을까?
B: Stell ihn bitte ans Fenster.|창가에 놓아 줘.
A: Am Fenster steht aber schon das Regal.|창가에는 벌써 선반이 있는데.
B: Ach so. Dann stell das Regal neben die Tür.|아, 그렇구나. 그럼 선반을 문 옆에 놓아 줘.
A: Okay. Und wo ist die Lampe?|알았어. 전등은 어디 있어?
B: Sie liegt noch im Karton unter dem Tisch.|아직 탁자 밑 상자 안에 있어.
A: Ich stelle sie auf den Schreibtisch. Und das Bild?|책상 위에 세워 둘게. 그림은?
B: Häng es über das Sofa, bitte.|소파 위에 걸어 줘.
A: Fertig! Jetzt hängt das Bild über dem Sofa.|다 됐다! 이제 그림이 소파 위에 걸려 있어.
B: Super. Und der Teppich kommt vor das Sofa.|좋아. 그리고 양탄자는 소파 앞에 놓자.` },
  read: { title: '룸메이트에게 남긴 배치 메모', intro: '읽기 전에: 가상의 메모예요. 읽으면서 방 그림을 그려 보세요. Wohin(4격)과 Wo(3격) 문장을 구별해 보세요.', lines: `Hallo Ben, morgen kommen meine Möbel.|벤, 내일 내 가구가 와.
Ich bin leider bis sechs bei der Arbeit.|나는 아쉽게도 6시까지 일해.
Stell bitte das Bett in die Ecke.|침대는 구석에 놓아 줘.
Der Schrank kommt neben die Tür.|옷장은 문 옆에 놓으면 돼.
Stell den Schreibtisch vor das Fenster.|책상은 창문 앞에 놓아 줘.
Der Stuhl steht dann vor dem Schreibtisch.|그러면 의자는 책상 앞에 있게 돼.
Leg den Teppich zwischen das Bett und den Schrank.|양탄자는 침대와 옷장 사이에 깔아 줘.
Der Spiegel bleibt im Flur.|거울은 복도에 둬.
Häng ihn bitte nicht in mein Zimmer.|내 방에는 걸지 말아 줘.
Das Werkzeug liegt in der Küche auf dem Tisch.|공구는 부엌 식탁 위에 있어.
Danke! Jiho|고마워! 지호`, qs: `침대는 어디에 놓나요?|구석|창문 앞|문 옆|복도 >> Stell bitte das Bett in die Ecke.
양탄자의 자리는?|침대와 옷장 사이|책상 밑|문 앞|소파 앞 >> zwischen das Bett und den Schrank예요.
거울은 어디에 있어야 하나요?|복도|지호의 방|부엌|구석 >> Der Spiegel bleibt im Flur.
공구는 어디에 있나요?|부엌 식탁 위|옷장 안|복도 바닥|책상 밑 >> in der Küche auf dem Tisch예요.` },
  gate: { qs: `전화로 새 사무실 배치를 알려요. "복사기(der Drucker)를 창가에 놓으세요."(Sie)|Stellen Sie den Drucker ans Fenster.|Stellen Sie den Drucker am Fenster.|Stellen Sie der Drucker ans Fenster.|Stehen Sie den Drucker ans Fenster. >> 옮겨 놓기는 stellen + 4격(an das → ans)이에요.
"책장은 이미 문 옆에 있어요."는?|Das Regal steht schon neben der Tür.|Das Regal steht schon neben die Tür.|Das Regal stellt schon neben der Tür.|Das Regal steht schon neben den Tür. >> 있는 자리는 stehen + 3격, die Tür는 der가 돼요.
"평면도를 벽에 걸어 주세요."는?|Hängen Sie den Plan an die Wand.|Hängen Sie den Plan an der Wand.|Hängen Sie der Plan an die Wand.|Liegen Sie den Plan an die Wand. >> 걸러 가는 방향은 4격 an die Wand예요.
상대가 "Wohin kommt der Schreibtisch?"라고 물었어요. 알맞은 대답은?|In die Ecke, bitte.|In der Ecke, bitte.|In den Ecke, bitte.|Aus der Ecke, bitte. >> Wohin에는 4격으로 답해요.
"서류는 책상 위에 놓여 있어요."는?|Die Unterlagen liegen auf dem Schreibtisch.|Die Unterlagen liegen auf den Schreibtisch.|Die Unterlagen legen auf dem Schreibtisch.|Die Unterlagen liegt auf dem Schreibtisch. >> 위치는 liegen + 3격, 복수 주어는 liegen이에요.` },
});

U.fill('de', 'S2-04', {
  meet: { scene: '기숙사에 새로 온 학생이 관리인에게 생활 규칙을 물어요. 서로 Sie를 써요.', lines: `A: Guten Tag, ich bin neu im Haus. Darf ich Sie etwas fragen?|안녕하세요, 새로 들어왔어요. 뭐 좀 여쭤봐도 될까요?
B: Natürlich. Was möchten Sie wissen?|그럼요. 뭐가 궁금하세요?
A: Darf man im Zimmer kochen?|방에서 요리해도 되나요?
B: Nein, im Zimmer darf man nicht kochen. Dafür gibt es die Küche.|아니요, 방에서는 요리하면 안 돼요. 그러라고 부엌이 있어요.
A: Muss ich die Küche selbst putzen?|부엌은 직접 청소해야 하나요?
B: Ja, nach dem Kochen muss man alles sauber machen.|네, 요리한 뒤에는 다 깨끗이 해야 해요.
A: Und am Wochenende? Darf ich Besuch haben?|주말에는요? 손님을 데려와도 돼요?
B: Ja, aber Ihr Besuch soll sich unten anmelden.|네, 하지만 손님은 아래층에서 등록해야 해요.
A: Soll ich heute etwas unterschreiben?|오늘 뭔가 서명해야 하나요?
B: Nein, das müssen Sie heute nicht machen.|아니요, 오늘은 안 하셔도 돼요.` },
  vocab: `die Regel|규칙 (복수 die Regeln)|Diese Regel gilt für alle.|이 규칙은 모두에게 적용돼요.
das Schild|표지판 (복수 die Schilder)|Auf dem Schild steht: Rauchen verboten.|표지판에 "금연"이라고 쓰여 있어요.
der Hausmeister|건물 관리인 (복수 die Hausmeister)|Der Hausmeister hat den Schlüssel.|관리인이 열쇠를 가지고 있어요.
der Besuch|방문, 손님 (복수 die Besuche)|Heute Abend habe ich Besuch.|오늘 저녁에 손님이 와요.
das Schwimmbad|수영장 (복수 die Schwimmbäder)|Im Schwimmbad darf man nicht rennen.|수영장에서는 뛰면 안 돼요.
die Badekappe|수영 모자 (복수 die Badekappen)|Muss ich eine Badekappe tragen?|수영 모자를 써야 하나요?
erlaubt|허용된|Hier ist Grillen erlaubt.|여기서는 바비큐를 해도 돼요.
verboten|금지된|Fotografieren ist hier verboten.|여기서는 사진 촬영 금지예요.
rennen|뛰다 (rennt, ist gerannt)|Die Kinder dürfen hier nicht rennen.|아이들은 여기서 뛰면 안 돼요.
abschließen|잠그다 (분리: schließt … ab)|Du musst die Tür abschließen.|문을 잠가야 해.
sich duschen|샤워하다 (재귀동사)|Vor dem Schwimmen muss man sich duschen.|수영 전에 샤워해야 해요.
Bescheid wissen|사정을 알고 있다|Ich weiß jetzt Bescheid.|이제 알겠어요.
auf keinen Fall|절대 안 돼요|Darf ich hier rauchen? – Auf keinen Fall!|여기서 피워도 돼요? 절대 안 돼요!
Kein Problem, das dürfen Sie.|괜찮아요, 해도 돼요|Sie möchten das Fenster öffnen? Kein Problem, das dürfen Sie.|창문을 열고 싶으세요? 괜찮아요, 여셔도 돼요.
sich an die Regeln halten|규칙을 지키다|Bitte halten Sie sich an die Regeln.|규칙을 지켜 주세요.
Eintritt verboten|출입 금지|An der Tür steht „Eintritt verboten“.|문에 "출입 금지"라고 쓰여 있어요.`,
  read: { title: '동네 도서관의 이용 안내', intro: '읽기 전에: 가상의 안내문이에요. 해야 하는 것, 해도 되는 것, 하면 안 되는 것을 나눠 보세요.', lines: `Willkommen in der Stadtbibliothek!|시립 도서관에 오신 것을 환영합니다!
Für die Ausleihe müssen Sie einen Ausweis haben.|책을 빌리려면 회원증이 있어야 해요.
Sie dürfen zehn Bücher mitnehmen.|책은 열 권까지 가져갈 수 있어요.
Die Bücher müssen Sie nach vier Wochen zurückbringen.|책은 4주 뒤에 반납해야 해요.
Im Lesesaal darf man nicht telefonieren.|열람실에서는 통화하면 안 돼요.
Essen ist dort auch verboten.|거기서는 음식도 금지예요.
Wasser dürfen Sie aber trinken.|하지만 물은 마셔도 돼요.
Kinder unter sechs Jahren sollen nicht allein bleiben.|6세 미만 어린이는 혼자 두지 않아야 해요.
Taschen müssen Sie nicht abgeben.|가방은 맡기지 않아도 돼요.
Haben Sie Fragen? Dann dürfen Sie uns gern ansprechen.|궁금한 점이 있으면 편하게 말을 거세요.`, qs: `책을 빌릴 때 꼭 필요한 것은?|회원증|현금|가방|신청서 두 장 >> Sie müssen einen Ausweis haben.
열람실에서 해도 되는 것은?|물 마시기|통화하기|음식 먹기|큰 소리로 떠들기 >> Wasser dürfen Sie aber trinken.
가방은?|맡기지 않아도 돼요|꼭 맡겨야 해요|가져오면 안 돼요|돈을 내고 맡겨요 >> nicht müssen은 '안 해도 된다'예요.` },
  gate: { qs: `수영장 안내판에 "Vom Beckenrand springen verboten!"이라고 있어요. 친구에게 전하면?|Man darf hier nicht vom Rand springen.|Man muss hier nicht vom Rand springen.|Man soll hier vom Rand springen.|Man kann hier gern vom Rand springen. >> verboten은 nicht dürfen이에요. nicht müssen은 '안 해도 된다'예요.
직원에게 "여기서 수영 모자를 써야 하나요?"라고 물으면?|Muss ich hier eine Badekappe tragen?|Darf ich hier eine Badekappe tragen?|Muss ich hier eine Badekappe trage?|Ich muss hier eine Badekappe tragen Sie? >> 의무는 müssen, 본동사 원형은 끝이에요.
직원이 "Sie müssen keine Badekappe tragen."이라고 했어요. 뜻은?|안 써도 돼요|쓰면 안 돼요|꼭 써야 해요|써 보는 게 좋아요 >> nicht(kein) müssen은 '할 필요 없다'예요.
친구(du)에게 "들어가기 전에 샤워해야 해."라고 하면?|Du musst dich vorher duschen.|Du musst duschen dich vorher.|Du muss dich vorher duschen.|Du musst sich vorher duschen. >> du musst, 재귀대명사는 dich예요.
사물함을 써도 되는지 묻는 말은?|Darf ich dieses Schließfach benutzen?|Soll ich dieses Schließfach benutzt?|Darf ich benutzen dieses Schließfach?|Dürft ich dieses Schließfach benutzen? >> 허락은 Darf ich … ?예요.` },
});

U.fill('de', 'S2-05', {
  meet: { scene: '회사 건강 상담. 상담사가 생활 습관을 물어요. 서로 Sie를 써요.', lines: `A: Wie fühlen Sie sich zurzeit?|요즘 몸 상태가 어떠세요?
B: Ich fühle mich oft müde.|자주 피곤해요.
A: Bewegen Sie sich genug?|운동은 충분히 하세요?
B: Nicht wirklich. Ich setze mich um acht an den Computer und stehe erst spät wieder auf.|별로요. 8시에 컴퓨터 앞에 앉으면 늦게야 일어나요.
A: Ruhen Sie sich auch einmal aus?|중간에 쉬기도 하세요?
B: Selten. Abends wasche ich mir das Gesicht und sehe noch lange fern.|거의 안 해요. 저녁에는 세수하고 또 오래 텔레비전을 봐요.
A: Interessieren Sie sich für Sport?|운동에 관심 있으세요?
B: Ja, ich interessiere mich für Yoga.|네, 요가에 관심 있어요.
A: Prima. Dann melden Sie sich doch für unseren Kurs an!|좋아요. 그럼 저희 강좌에 등록해 보세요!
B: Gern. Das überlege ich mir.|좋아요. 생각해 볼게요.` },
  read: { title: '건강 잡지의 짧은 조언', intro: '읽기 전에: 가상의 잡지 글이에요. sich가 어디에 있는지, mich·mir가 어떻게 갈리는지 살펴보세요.', lines: `Fühlen Sie sich oft schlapp?|자주 기운이 없나요?
Dann probieren Sie diese Tipps.|그렇다면 이 방법들을 써 보세요.
Stehen Sie jeden Tag zur gleichen Zeit auf.|매일 같은 시간에 일어나세요.
Trinken Sie morgens ein großes Glas Wasser.|아침에 큰 잔으로 물을 한 잔 드세요.
Bewegen Sie sich mindestens dreißig Minuten am Tag.|하루에 적어도 30분은 몸을 움직이세요.
Waschen Sie sich vor dem Essen die Hände.|식사 전에는 손을 씻으세요.
Setzen Sie sich beim Arbeiten gerade hin.|일할 때는 똑바로 앉으세요.
Ruhen Sie sich in der Pause wirklich aus.|쉬는 시간에는 정말로 쉬세요.
Ärgern Sie sich nicht über Kleinigkeiten.|사소한 일에 화내지 마세요.
Und ziehen Sie sich beim Sport warm an.|운동할 때는 옷을 따뜻하게 입으세요.`, qs: `하루에 적어도 얼마나 움직이라고 하나요?|30분|13분|1시간|10분 >> mindestens dreißig Minuten이에요.
아침에 권하는 것은?|물 한 잔|커피 한 잔|30분 낮잠|따뜻한 목욕 >> ein großes Glas Wasser예요.
쉬는 시간에 할 일은?|제대로 쉬기|손 씻기|컴퓨터 보기|뛰기 >> Ruhen Sie sich wirklich aus.` },
  gate: { qs: `감기 걸린 친구(du)에게 "푹 쉬어."라고 하면?|Ruh dich gut aus!|Ruh dir gut aus!|Ruh sich gut aus!|Ausruh dich gut! >> sich ausruhen은 du에게 dich, 분리 접두사 aus는 끝이에요.
"침대에 누워."는?|Leg dich ins Bett!|Leg dir ins Bett!|Lieg dich ins Bett!|Leg du ins Bett dich! >> 눕는 동작은 sich legen + 4격 ins Bett예요.
"손을 자주 씻어야 해."는?|Du musst dir oft die Hände waschen.|Du musst dich oft die Hände waschen.|Du musst oft waschen dir die Hände.|Du musst sich oft die Hände waschen. >> 목적어(die Hände)가 따로 있으면 3격 dir예요.
친구의 몸 상태를 묻는 말은?|Wie fühlst du dich heute?|Wie fühlst du dir heute?|Wie fühlst du heute sich?|Wie fühlen du dich heute? >> sich fühlen은 4격 dich예요.
"감기에 걸렸구나."는?|Du hast dich erkältet.|Du hast dir erkältet.|Du bist dich erkältet.|Du hast erkältet. >> sich erkälten은 haben + dich예요.` },
});

U.fill('de', 'S2-06', {
  meet: { scene: '어학원 쉬는 시간. 두 수강생이 독일에 온 이유를 이야기해요. 서로 du를 써요.', lines: `A: Sag mal, warum lernst du Deutsch?|있잖아, 왜 독일어를 배워?
B: Weil ich in Deutschland Musik studieren möchte.|독일에서 음악을 공부하고 싶어서.
A: Spannend! Warum gerade in Deutschland?|재밌다! 왜 하필 독일이야?
B: Ich glaube, dass die Hochschulen hier sehr gut sind. Und du?|여기 음대가 아주 좋다고 생각하거든. 너는?
A: Ich bin hier, denn mein Mann arbeitet in Köln.|남편이 쾰른에서 일해서 여기 있어.
B: Ach so. Gefällt es dir hier?|그렇구나. 여기 마음에 들어?
A: Ja, aber ich finde, dass alle sehr schnell sprechen.|응, 그런데 다들 말을 너무 빨리 하는 것 같아.
B: Das stimmt. Deshalb sehe ich abends deutsche Serien.|맞아. 그래서 나는 저녁에 독일 드라마를 봐.
A: Gute Idee. Ich hoffe, dass mir das auch hilft.|좋은 생각이다. 나한테도 도움이 되면 좋겠어.` },
  vocab: `der Grund|이유 (복수 die Gründe)|Ich habe zwei Gründe.|이유가 두 가지예요.
die Entscheidung|결정 (복수 die Entscheidungen)|Ich glaube, dass das eine gute Entscheidung ist.|좋은 결정이라고 생각해요.
die Zukunft|미래 (복수 거의 안 씀)|Deutsch ist wichtig für meine Zukunft.|독일어는 내 미래에 중요해요.
der Kurs|강좌, 수업 (복수 die Kurse)|Ich möchte den Kurs wechseln.|수업을 바꾸고 싶어요.
das Büro|사무실 (복수 die Büros)|Ich gehe ins Büro, weil ich eine Frage habe.|물어볼 게 있어서 사무실에 가요.
die Schicht|교대 근무 (복수 die Schichten)|Ich kann nicht kommen, weil ich Spätschicht habe.|저녁 근무라 갈 수 없어요.
wechseln|바꾸다|Ich möchte in den Abendkurs wechseln.|저녁반으로 옮기고 싶어요.
sich entscheiden für|~로 결정하다 (강변화: entschied, entschieden)|Ich habe mich für Berlin entschieden.|베를린으로 정했어요.
nämlich|왜냐하면, ~거든 (문장 가운데)|Ich komme später. Ich habe nämlich Unterricht.|늦게 갈게. 수업이 있거든.
deshalb|그래서|Ich habe Kurs, deshalb komme ich später.|수업이 있어서 늦게 가요.
aus diesem Grund|이런 이유로|Aus diesem Grund lerne ich Deutsch.|이런 이유로 독일어를 배워요.
Das liegt daran, dass …|그건 ~때문이에요|Das liegt daran, dass ich jetzt arbeite.|그건 내가 이제 일을 하기 때문이에요.
Ich finde es gut, dass …|~인 게 좋다고 생각해요|Ich finde es gut, dass der Kurs klein ist.|수업 인원이 적어서 좋아요.
Ich bin sicher, dass …|~라고 확신해요|Ich bin sicher, dass es klappt.|잘될 거라고 확신해요.
Spaß an etwas haben|~에 재미를 느끼다|Ich habe Spaß an Sprachen.|언어에 재미를 느껴요.
Geht das?|그게 가능한가요?|Ich möchte am Dienstag kommen. Geht das?|화요일에 오고 싶은데 될까요?`,
  read: { title: '수업 변경 신청 메일', intro: '읽기 전에: 어학원 사무실에 보내는 가상의 메일이에요. weil·dass 뒤의 동사가 어디에 있는지 확인하세요.', lines: `Sehr geehrte Frau Schulz,|슐츠 님께,
ich besuche zurzeit den Deutschkurs am Vormittag.|저는 지금 오전 독일어반에 다니고 있어요.
Ich möchte in den Abendkurs wechseln, weil ich eine neue Stelle habe.|새 일자리가 생겨서 저녁반으로 옮기고 싶어요.
Ich arbeite jetzt von Montag bis Freitag in einem Café.|이제 월요일부터 금요일까지 카페에서 일해요.
Die Schicht beginnt um acht Uhr, deshalb kann ich nicht mehr kommen.|근무가 8시에 시작해서 더는 올 수 없어요.
Ich weiß, dass der Abendkurs sehr beliebt ist.|저녁반이 인기가 많다는 것은 알아요.
Ich hoffe, dass es noch einen Platz gibt.|아직 자리가 있기를 바라요.
Das Niveau ist kein Problem, denn mein Lehrer findet A2 richtig für mich.|수준은 문제없어요. 선생님이 A2가 저에게 맞다고 하시거든요.
Können Sie mir bitte bis Freitag antworten?|금요일까지 답해 주실 수 있나요?
Mit freundlichen Grüßen, Minji Cho|조민지 드림`, qs: `반을 바꾸려는 이유는?|새 일자리 때문에|이사 때문에|수업이 어려워서|선생님 때문에 >> weil ich eine neue Stelle habe.
일은 어디에서 하나요?|카페|어학원|사무실|병원 >> in einem Café예요.
언제까지 답을 부탁하나요?|금요일|월요일|오늘|다음 달 >> bis Freitag예요.` },
  gate: { qs: `사무실 직원에게 "병원 예약이 있어서 화요일에 못 와요."라고 하면?|Ich kann am Dienstag nicht kommen, weil ich einen Arzttermin habe.|Ich kann am Dienstag nicht kommen, weil ich habe einen Arzttermin.|Ich kann am Dienstag nicht kommen, weil habe ich einen Arzttermin.|Ich kann am Dienstag nicht kommen, denn ich einen Arzttermin habe. >> weil 문장은 동사가 끝이에요.
denn을 써서 같은 사정을 말하면?|Ich komme nicht, denn ich habe einen Termin.|Ich komme nicht, denn ich einen Termin habe.|Ich komme nicht, denn habe ich einen Termin.|Ich komme nicht denn, ich habe einen Termin. >> denn 뒤는 어순이 바뀌지 않고, 쉼표는 denn 앞이에요.
"저녁반이 더 낫다고 생각해요."는?|Ich glaube, dass der Abendkurs besser ist.|Ich glaube, dass der Abendkurs ist besser.|Ich glaube dass, der Abendkurs besser ist.|Ich glaube, dass ist der Abendkurs besser. >> 쉼표는 dass 앞, 동사는 끝이에요.
"일찍 일해야 해서요."를 바르게 채운 것은? … , weil ich früh ___ .|arbeiten muss|muss arbeiten|arbeite muss|müssen arbeite >> 부문장에서는 원형 뒤에 정동사 muss가 맨 끝이에요.
직원이 "Warum möchten Sie wechseln?"이라고 물었어요. 알맞은 대답은?|Weil ich jetzt nachmittags Zeit habe.|Dass ich jetzt nachmittags Zeit habe.|Denn ich jetzt nachmittags Zeit habe.|Weil habe ich jetzt nachmittags Zeit. >> Warum에는 Weil + 동사 끝으로 답할 수 있어요.` },
});

U.fill('de', 'S2-07', {
  meet: { scene: '친구 집에서 어릴 적 사진첩을 함께 봐요. 서로 du를 써요.', lines: `A: Wer ist das Kind mit dem Ball?|공 들고 있는 이 아이는 누구야?
B: Das bin ich! Als ich klein war, habe ich jeden Tag Fußball gespielt.|그게 나야! 어렸을 때 매일 축구를 했어.
A: Und wenn es geregnet hat?|비가 올 때는?
B: Wenn es geregnet hat, habe ich mit meiner Oma Karten gespielt.|비가 올 때면 할머니랑 카드놀이를 했어.
A: Weißt du noch, ob du gern in die Schule gegangen bist?|학교 가는 걸 좋아했는지 아직 기억나?
B: Am Anfang nicht. Am ersten Schultag habe ich sehr geweint.|처음엔 아니었어. 입학식 날 엄청 울었어.
A: Und was machst du heute, wenn die Sonne scheint?|그럼 요즘은 해가 나면 뭐 해?
B: Dann fahre ich Rad, wie früher.|그러면 자전거를 타, 예전처럼.
A: Frag mal deine Mutter, ob sie noch mehr Fotos hat.|사진 더 있는지 어머니께 여쭤봐.` },
  read: { title: '할머니에 대한 기억', intro: '읽기 전에: 가상의 글이에요. als는 과거의 한 시기나 한 번, wenn은 되풀이된 일에 쓰인 것을 확인하세요.', lines: `Als ich sechs Jahre alt war, wohnte ich bei meiner Oma.|여섯 살 때 나는 할머니 댁에서 살았어요.
Ihr Haus stand in einem kleinen Dorf.|할머니 집은 작은 마을에 있었어요.
Wenn ich morgens aufwachte, war sie schon im Garten.|내가 아침에 깨면 할머니는 벌써 정원에 계셨어요.
Wenn das Wetter schön war, haben wir draußen gegessen.|날씨가 좋으면 우리는 밖에서 밥을 먹었어요.
Einmal habe ich einen kleinen Vogel gefunden.|한번은 작은 새를 발견했어요.
Er konnte nicht fliegen.|새는 날지 못했어요.
Als wir ihn ins Haus brachten, hat meine Oma eine Schachtel geholt.|우리가 새를 집 안으로 데려왔을 때 할머니는 상자를 가져오셨어요.
Ich wusste nicht, ob er überlebt.|새가 살아남을지 알 수 없었어요.
Nach einer Woche ist er weggeflogen.|일주일 뒤 새는 날아갔어요.
Wenn ich heute Vögel höre, denke ich an diesen Sommer.|지금도 새소리를 들으면 그 여름이 생각나요.`, qs: `글쓴이가 여섯 살 때 살던 곳은?|할머니 댁|도시의 아파트|학교 기숙사|삼촌 집 >> wohnte ich bei meiner Oma.
날씨가 좋으면 무엇을 했나요?|밖에서 식사했어요|새를 잡았어요|카드놀이를 했어요|자전거를 탔어요 >> haben wir draußen gegessen.
새는 어떻게 되었나요?|일주일 뒤 날아갔어요|상자에 남았어요|할머니가 팔았어요|그날 바로 날아갔어요 >> Nach einer Woche ist er weggeflogen.` },
  gate: { qs: `가족 모임에서 사진을 가리키며 "이때 나는 다섯 살이었어."를 설명해요. 빈칸은? ___ wir dieses Foto gemacht haben, war ich fünf.|Als|Wenn|Wann|Ob >> 과거의 한 번은 als예요.
"할아버지 댁에 갈 때마다 케이크를 먹었어."는?|Immer wenn ich bei Opa war, habe ich Kuchen gegessen.|Immer als ich bei Opa war, habe ich Kuchen gegessen.|Immer wenn ich war bei Opa, habe ich Kuchen gegessen.|Immer wenn ich bei Opa war, ich habe Kuchen gegessen. >> 되풀이는 wenn, 앞 부문장 뒤에는 바로 동사가 와요.
"이 사람이 누구인지 아니?"처럼 '맞는지'를 물어요. "이분이 증조할머니인지 모르겠어."는?|Ich weiß nicht, ob das meine Uroma ist.|Ich weiß nicht, wenn das meine Uroma ist.|Ich weiß nicht, ob ist das meine Uroma.|Ich weiß nicht, als das meine Uroma ist. >> '~인지'는 ob, 동사는 끝이에요.
"우리가 부산에 살 때 이 개를 길렀어."는?|Als wir in Busan wohnten, hatten wir diesen Hund.|Wenn wir in Busan wohnten einmal, hatten wir diesen Hund.|Als wir wohnten in Busan, hatten wir diesen Hund.|Als wir in Busan wohnten, wir hatten diesen Hund. >> 지나간 한 시기는 als예요.
"언제 이 사진 찍었어?"는?|Wann habt ihr das Foto gemacht?|Wenn habt ihr das Foto gemacht?|Als habt ihr das Foto gemacht?|Ob habt ihr das Foto gemacht? >> 질문의 '언제'는 wann이에요.` },
});

U.fill('de', 'S2-08', {
  meet: { scene: '역에서 친구를 마중 나온 사람이 안내 직원에게 친구를 찾아 달라고 해요. 서로 Sie를 써요.', lines: `A: Entschuldigung, ich suche meine Freundin. Wir haben uns verpasst.|실례해요, 친구를 찾고 있어요. 서로 엇갈렸어요.
B: Wie sieht Ihre Freundin aus?|친구분은 어떻게 생겼어요?
A: Sie ist eine große, schlanke Frau mit langen braunen Haaren.|키가 크고 날씬한 여자이고 긴 갈색 머리예요.
B: Was hat sie an?|뭘 입고 있나요?
A: Eine rote Jacke, eine schwarze Hose und weiße Turnschuhe.|빨간 재킷에 검은 바지, 흰 운동화요.
B: Trägt sie eine Brille?|안경을 쓰나요?
A: Ja, eine runde Brille. Und sie hat einen großen blauen Koffer.|네, 동그란 안경이요. 그리고 커다란 파란 여행 가방이 있어요.
B: Am Kiosk steht eine junge Frau mit einem blauen Koffer.|매점 앞에 파란 가방을 든 젊은 여자가 서 있어요.
A: Die rote Jacke! Das ist sie. Vielen Dank!|빨간 재킷! 쟤예요. 정말 고맙습니다!` },
  vocab: `das Haar|머리카락 (보통 복수 die Haare)|Er hat kurze, dunkle Haare.|그는 머리가 짧고 짙은 색이에요.
die Brille|안경 (복수 die Brillen)|Die Frau mit der Brille ist meine Chefin.|안경 쓴 여자분이 우리 팀장이에요.
der Bart|수염 (복수 die Bärte)|Mein Bruder hat einen roten Bart.|우리 형은 수염이 붉어요.
die Figur|몸매, 체형 (복수 die Figuren)|Sie hat eine sportliche Figur.|그녀는 탄탄한 체형이에요.
der Rucksack|배낭 (복수 die Rucksäcke)|Er trägt einen grünen Rucksack.|그는 초록색 배낭을 메고 있어요.
der Koffer|여행 가방 (복수 die Koffer)|Der schwarze Koffer gehört mir.|검은 여행 가방은 제 거예요.
schlank|날씬한|Er ist ein schlanker junger Mann.|그는 날씬한 젊은 남자예요.
blond|금발의|Das blonde Mädchen ist seine Tochter.|금발 여자아이가 그의 딸이에요.
lockig|곱슬의|Sie hat lockige Haare.|그녀는 곱슬머리예요.
rund|둥근|Er trägt eine runde Brille.|그는 동그란 안경을 써요.
schüchtern|수줍음이 많은|Mein kleiner Bruder ist sehr schüchtern.|남동생은 아주 수줍음이 많아요.
hilfsbereit|잘 도와주는|Sie ist ein hilfsbereiter Mensch.|그녀는 남을 잘 돕는 사람이에요.
aussehen|~처럼 보이다 (분리, 강변화: er sieht … aus)|Du siehst heute gut aus.|오늘 좋아 보이네.
anhaben|입고 있다 (분리: hat … an)|Was hat er heute an?|그는 오늘 뭘 입었어?
mittelgroß|중간 키의|Der Mann ist mittelgroß.|그 남자는 중키예요.
Er ist ungefähr dreißig.|서른 살쯤이에요|Der Verkäufer ist ungefähr dreißig.|그 점원은 서른 살쯤이에요.
eine Frau mit langen Haaren|머리가 긴 여자|Kennst du die Frau mit den langen Haaren?|머리 긴 저 여자 알아?
Er sieht seinem Vater ähnlich.|아버지를 닮았어요|Der Junge sieht seinem Vater sehr ähnlich.|그 남자아이는 아버지를 많이 닮았어요.`,
  read: { title: '분실물 게시글', intro: '읽기 전에: 가상의 게시글이에요. 관사에 따라 형용사 끝이 어떻게 달라지는지 살펴보세요.', lines: `Wer hat meinen Rucksack gesehen?|제 배낭 보신 분 있나요?
Ich habe ihn am Montag in der Mensa vergessen.|월요일에 학생 식당에 두고 왔어요.
Es ist ein dunkler Rucksack aus Stoff.|짙은 색 천 배낭이에요.
Die vordere Tasche ist grau.|앞주머니는 회색이에요.
An der Seite hängt ein kleiner gelber Stern.|옆에는 작은 노란 별이 달려 있어요.
Im Rucksack sind ein neues Wörterbuch und eine rote Mappe.|안에는 새 사전과 빨간 서류철이 있어요.
Auch mein alter Schlüsselbund ist drin.|오래된 열쇠 꾸러미도 들어 있어요.
Ein netter Koch hat mir gesagt, dass eine junge Frau ihn mitgenommen hat.|친절한 요리사가 한 젊은 여자가 가져갔다고 알려 줬어요.
Sie hat kurze blonde Haare und trägt eine große Brille.|짧은 금발에 큰 안경을 썼대요.
Bitte schreiben Sie mir. Danke!|연락 주세요. 고맙습니다!`, qs: `배낭을 잃어버린 곳은?|학생 식당|도서관|버스|강의실 >> in der Mensa vergessen.
옆에 달린 것은?|작은 노란 별|빨간 열쇠|회색 주머니|파란 끈 >> ein kleiner gelber Stern.
배낭을 가져갔다는 사람은?|짧은 금발에 큰 안경을 쓴 여자|친절한 요리사|긴 갈색 머리의 남자|글쓴이의 친구 >> eine junge Frau ... kurze blonde Haare.` },
  gate: { qs: `분실물 센터에서 "작은 검은색 가방(die Tasche)이에요."라고 하면?|Es ist eine kleine schwarze Tasche.|Es ist eine kleiner schwarzer Tasche.|Es ist eine kleinen schwarzen Tasche.|Es ist ein kleines schwarzes Tasche. >> eine 뒤 여성 1격은 -e예요.
"커다란 초록색 배낭(der Rucksack)을 잃어버렸어요."는?|Ich habe einen großen grünen Rucksack verloren.|Ich habe einen großer grüner Rucksack verloren.|Ich habe ein großen grünen Rucksack verloren.|Ich habe einen große grüne Rucksack verloren. >> 남성 4격 einen 뒤에는 -en이에요.
"손잡이(der Griff)가 갈색이에요."에 이어 "갈색 손잡이가 달린 가방이에요."는?|Es ist eine Tasche mit einem braunen Griff.|Es ist eine Tasche mit einen braunen Griff.|Es ist eine Tasche mit einem brauner Griff.|Es ist eine Tasche mit ein braunes Griff. >> mit은 3격, 3격 형용사는 -en이에요.
직원이 "Wie sieht die Tasche aus?"라고 물었어요. 무엇을 묻나요?|가방의 생김새|가방의 가격|잃어버린 시각|가방 주인의 이름 >> aussehen은 '어떻게 보이다'예요.
"안에는 새 휴대전화(das Handy)가 있어요."는?|Darin ist mein neues Handy.|Darin ist mein neue Handy.|Darin ist mein neuer Handy.|Darin ist meine neues Handy. >> mein + 중성 1격은 -es예요.` },
});

U.fill('de', 'S2-09', {
  meet: { scene: '여행사에서 두 가지 휴가 상품을 비교해요. 서로 Sie를 써요.', lines: `A: Ich habe hier zwei Angebote: Mallorca oder Rügen.|상품이 두 가지 있어요. 마요르카 아니면 뤼겐이요.
B: Was ist billiger?|어느 쪽이 더 싸요?
A: Rügen ist billiger als Mallorca. Aber auf Mallorca ist es wärmer.|뤼겐이 마요르카보다 싸요. 하지만 마요르카가 더 따뜻해요.
B: Ist das Hotel auf Rügen so groß wie das Hotel auf Mallorca?|뤼겐 호텔도 마요르카 호텔만큼 큰가요?
A: Nein, es ist kleiner, aber viel ruhiger.|아니요, 더 작지만 훨씬 조용해요.
B: Und wie lange dauert die Reise?|가는 데는 얼마나 걸려요?
A: Nach Rügen fahren Sie länger, als Sie nach Mallorca fliegen.|뤼겐까지 차로 가는 시간이 마요르카까지 비행보다 길어요.
B: Ich mag den Zug lieber als das Flugzeug.|저는 비행기보다 기차가 좋아요.
A: Dann ist Rügen für Sie am besten.|그럼 뤼겐이 손님께 가장 좋겠네요.
B: Gut, dann nehme ich Rügen.|좋아요, 그럼 뤼겐으로 할게요.` },
  gate: { qs: `요금제를 비교해요. "A 요금제(der Tarif)가 B보다 싸."는?|Tarif A ist billiger als Tarif B.|Tarif A ist billiger wie Tarif B.|Tarif A ist mehr billig als Tarif B.|Tarif A ist billig als Tarif B. >> 비교급 -er + als예요.
"B는 A만큼 빠르지 않아."는?|B ist nicht so schnell wie A.|B ist nicht so schneller wie A.|B ist nicht so schnell als A.|B ist nicht schnell so wie als A. >> so + 원급 + wie예요.
"데이터는 B가 더 많아."는?|Bei B bekommst du mehr Daten.|Bei B bekommst du vieler Daten.|Bei B bekommst du mehrer Daten.|Bei B du bekommst mehr Daten. >> viel의 비교급은 mehr, 동사는 둘째 자리예요.
"너한테는 A가 제일 좋아."는?|Für dich ist A am besten.|Für dich ist A am gutsten.|Für dich ist A am bessten als.|Für dir ist A am besten. >> gut - besser - am besten, für 뒤는 4격 dich예요.
"월 요금(die Grundgebühr)이 A가 가장 낮아."는?|Die Grundgebühr ist bei A am niedrigsten.|Die Grundgebühr ist bei A am niedriger.|Die Grundgebühr ist bei A der niedrigsten.|Die Grundgebühr ist bei A niedrigst am. >> 최상급은 am -sten이에요.` },
});

U.fill('de', 'S2-10', {
  listen: { scene: '병원의 자동 응답 안내와 이어지는 접수 직원의 통화.', lines: `Guten Tag, hier ist die Praxis Doktor Weber.|안녕하세요, 베버 병원입니다.
Unsere Sprechzeiten sind Montag bis Freitag von acht bis zwölf Uhr.|진료 시간은 월요일부터 금요일 8시부터 12시까지입니다.
Am Dienstag und Donnerstag sind wir auch von drei bis sechs Uhr da.|화요일과 목요일에는 3시부터 6시에도 진료합니다.
Frau Park, Sie haben seit gestern Halsschmerzen und Fieber?|박 씨, 어제부터 목이 아프고 열이 있다고요?
Dann kommen Sie bitte heute noch, um elf Uhr.|그럼 오늘 바로 11시에 오세요.
Bringen Sie bitte Ihre Krankenkassenkarte mit.|건강보험증을 가져오세요.
Sie müssen vielleicht ein bisschen warten.|조금 기다리셔야 할 수도 있어요.
Im Wartezimmer tragen Sie bitte eine Maske.|대기실에서는 마스크를 써 주세요.
Wenn Sie nicht kommen können, rufen Sie uns bitte an.|못 오시게 되면 전화해 주세요.`, qs: `오후에도 진료하는 요일은?|화요일과 목요일|월요일과 금요일|매일|수요일만 >> Am Dienstag und Donnerstag sind wir auch von drei bis sechs da.
박 씨의 예약 시각은?|오늘 11시|오늘 3시|내일 8시|목요일 6시 >> heute noch, um elf Uhr.
꼭 가져오라고 한 것은?|건강보험증|마스크|처방전|여권 >> Bringen Sie Ihre Krankenkassenkarte mit.
증상은 언제부터였나요?|어제부터|지난주부터|오늘 아침부터|화요일부터 >> seit gestern이에요.` },
  read: { title: '약 상자 속 복용 안내', intro: '읽기 전에: 가상의 약 안내문이에요. 얼마나, 언제, 누가 먹으면 안 되는지 찾아보세요.', lines: `Husta-Med Saft gegen Husten|기침약 후스타메드 시럽
Erwachsene nehmen dreimal täglich einen Löffel.|어른은 하루 세 번 한 숟가락씩 드세요.
Kinder ab sechs Jahren nehmen zweimal täglich einen halben Löffel.|6세 이상 어린이는 하루 두 번 반 숟가락씩 먹어요.
Kinder unter sechs Jahren dürfen den Saft nicht nehmen.|6세 미만 어린이는 이 시럽을 먹으면 안 돼요.
Nehmen Sie den Saft nach dem Essen.|식사 후에 드세요.
Trinken Sie dazu viel Wasser oder Tee.|물이나 차를 많이 함께 드세요.
Nach dem Öffnen ist der Saft vier Wochen haltbar.|개봉 후에는 4주 동안 쓸 수 있어요.
Vielleicht werden Sie müde.|졸릴 수 있어요.
Dann dürfen Sie nicht Auto fahren.|그럴 때는 운전하면 안 돼요.
Gehen Sie zum Arzt, wenn der Husten nach einer Woche nicht besser ist.|일주일 뒤에도 기침이 낫지 않으면 병원에 가세요.`, qs: `어른은 하루에 몇 번 먹나요?|3번|2번|1번|4번 >> dreimal täglich.
언제 먹어야 하나요?|식사 후|식사 전|자기 직전|아침 공복 >> nach dem Essen.
병원에 가야 하는 때는?|일주일 뒤에도 낫지 않을 때|하루만 지나도|졸릴 때마다|개봉 후 4주 뒤 >> nach einer Woche nicht besser.` },
  gate: { qs: `약국에서 "이틀 전부터 콧물이 나요."라고 하면?|Ich habe seit zwei Tagen Schnupfen.|Ich habe vor zwei Tagen Schnupfen seit.|Ich habe seit zwei Tage Schnupfen.|Ich bin seit zwei Tagen Schnupfen. >> seit + 3격(Tagen), 증상은 haben이에요.
"배가 아픈데 먹을 약 있나요?"는?|Haben Sie etwas gegen Bauchschmerzen?|Haben Sie etwas für Bauchschmerzen nehmen Sie?|Haben Sie etwas ohne Bauchschmerzen?|Sind Sie etwas gegen Bauchschmerzen? >> '~에 듣는 약'은 etwas gegen …이에요.
복용 횟수를 확인하는 말은?|Wie oft soll ich die Tabletten nehmen?|Wie viel kostet mich die Zeit?|Wie lange soll ich die Tabletten essen Sie?|Wie oft soll ich nehme die Tabletten? >> soll ich + … + 원형이에요.
약사가 "Nehmen Sie zweimal täglich eine Tablette nach dem Essen."이라고 했어요.|하루 두 번, 식후에 한 알|하루 한 번, 식전에 두 알|이틀에 한 번, 식후에 한 알|하루 두 번, 식전에 두 알 >> zweimal täglich, nach dem Essen이에요.
알레르기가 있다고 알리는 말은?|Ich bin gegen Aspirin allergisch.|Ich habe gegen Aspirin allergisch.|Ich bin Aspirin Allergie.|Ich bin für Aspirin allergisch. >> allergisch gegen + 4격, 동사는 sein이에요.` },
});

U.fill('de', 'S2-11', {
  read: { title: '방 구함 광고와 조건', intro: '읽기 전에: 가상의 셰어하우스(WG) 광고예요. 방 크기, 월세, 들어갈 날, 원하는 사람을 찾아보세요.', lines: `WG-Zimmer in Freiburg ab dem ersten März frei!|프라이부르크 WG 방, 3월 1일부터 비어요!
Das Zimmer ist achtzehn Quadratmeter groß und möbliert.|방은 18제곱미터이고 가구가 있어요.
Die Warmmiete ist vierhundertzwanzig Euro im Monat.|난방비 포함 월세는 420유로예요.
Die Kaution beträgt zwei Kaltmieten.|보증금은 기본 월세 두 달 치예요.
Küche und Bad teilst du mit zwei Studentinnen.|부엌과 욕실은 여학생 두 명과 함께 써요.
Die Uni erreichst du mit dem Rad in zehn Minuten.|대학까지는 자전거로 10분이에요.
Wir suchen eine ruhige Person, die gern kocht.|요리를 좋아하는 조용한 사람을 찾아요.
Rauchen darfst du nur auf dem Balkon.|담배는 발코니에서만 피울 수 있어요.
Haustiere sind leider nicht erlaubt.|아쉽게도 반려동물은 안 돼요.
Schreib uns bitte ein paar Sätze über dich.|자기소개를 몇 문장 써 보내 주세요.`, qs: `난방비를 포함한 월세는?|420유로|240유로|180유로|520유로 >> vierhundertzwanzig Euro.
보증금은?|기본 월세 두 달 치|420유로 한 달 치|없어요|100유로 >> zwei Kaltmieten.
허용되지 않는 것은?|반려동물|발코니 흡연|요리|자전거 >> Haustiere sind nicht erlaubt.
언제부터 들어갈 수 있나요?|3월 1일|3월 10일|2월 1일|5월 1일 >> ab dem ersten März.` },
  gate: { qs: `WG 면접에서 "담배 피우세요?"에 아니라고 답하면?|Nein, ich rauche nicht.|Nein, ich nicht rauche.|Doch, ich rauche nicht.|Nein, ich rauche kein. >> 긍정 질문의 부정은 nein, nicht는 뒤에 와요.
"저는 평일에는 일찍 자요."라고 생활 습관을 말하면?|Unter der Woche gehe ich früh ins Bett.|Unter der Woche ich gehe früh ins Bett.|Unter die Woche gehe ich früh ins Bett.|Unter der Woche gehe ich früh in Bett. >> 동사는 둘째 자리, ins Bett예요.
청소 규칙을 묻는 말은?|Gibt es einen Putzplan?|Gibt es ein Putzplan?|Ist es einen Putzplan?|Gibt einen Putzplan es? >> es gibt + 4격, der Plan이라 einen이에요.
"손님이 자고 가도 되나요?"는?|Darf Besuch hier übernachten?|Muss Besuch hier übernachten?|Darf Besuch hier übernachtet?|Darf Besuch hier zu übernachten? >> 허락은 dürfen + 원형이에요.
"추가 비용(die Nebenkosten)이 월세에 포함돼 있나요?"는?|Sind die Nebenkosten in der Miete enthalten?|Ist die Nebenkosten in der Miete enthalten?|Sind die Nebenkosten in die Miete enthalten?|Haben die Nebenkosten in der Miete enthalten? >> Nebenkosten은 복수, 위치의 in은 3격이에요.` },
});

U.fill('de', 'S2-12', {
  read: { title: '새 직원에게 보낸 환영 메일', intro: '읽기 전에: 가상의 회사 메일이에요. 첫날의 시간, 만날 사람, 가져올 것을 찾아보세요.', lines: `Liebe Frau Seo,|서 님께,
herzlich willkommen in unserem Team!|우리 팀에 오신 것을 진심으로 환영합니다!
Ihr erster Arbeitstag ist am Montag, dem dritten April.|첫 출근일은 4월 3일 월요일이에요.
Bitte kommen Sie um neun Uhr zum Empfang.|9시에 안내 데스크로 와 주세요.
Dort holt Sie Herr Brandt ab.|거기서 브란트 씨가 맞이할 거예요.
Er zeigt Ihnen Ihren Arbeitsplatz und erklärt Ihnen das Programm.|자리를 보여 드리고 프로그램을 설명해 드릴 거예요.
Um zwölf Uhr essen wir zusammen in der Kantine.|12시에는 구내식당에서 함께 점심을 먹어요.
Bringen Sie bitte Ihren Ausweis und Ihre Bankverbindung mit.|신분증과 계좌 정보를 가져오세요.
Wir duzen uns hier alle, aber das entscheiden Sie selbst.|우리는 다들 서로 du를 쓰지만, 선택은 직접 하세요.
Haben Sie noch Fragen? Dann schreiben Sie mir einfach.|궁금한 점이 있으면 편하게 메일 주세요.
Viele Grüße, Katrin Vogel|카트린 포겔 드림`, qs: `첫날 어디로 가야 하나요?|안내 데스크|구내식당|팀장실|정문 주차장 >> zum Empfang.
자리를 안내해 줄 사람은?|브란트 씨|포겔 씨|서 씨|팀장 >> Herr Brandt ... zeigt Ihnen.
가져올 것은?|신분증과 계좌 정보|노트북|점심 도시락|졸업 증명서 >> Ausweis und Bankverbindung.
du 사용에 대해 뭐라고 하나요?|모두 쓰지만 본인이 정해요|반드시 Sie를 써요|첫날부터 꼭 du를 써야 해요|팀장에게만 Sie를 써요 >> das entscheiden Sie selbst.` },
  gate: { qs: `아르바이트 첫날, 사장(Sie)에게 근무표를 묻는 말은?|Wo finde ich den Dienstplan?|Wo finde ich der Dienstplan?|Wo ich finde den Dienstplan?|Wo findet ich den Dienstplan? >> finden + 4격 den, 동사는 둘째 자리예요.
"쉬는 시간은 언제예요?"는?|Wann habe ich Pause?|Wann ich habe Pause?|Wenn habe ich Pause?|Wann hat ich Pause? >> 질문의 '언제'는 wann이에요.
"금요일에도 일해야 하나요?"는?|Muss ich auch am Freitag arbeiten?|Muss ich auch im Freitag arbeiten?|Muss ich auch am Freitag arbeite?|Darf ich muss am Freitag arbeiten? >> 요일은 am, 원형은 끝이에요.
들은 말을 확인해요. 사장이 "Die Pause ist um halb zwei."라고 했어요.|1시 30분|2시 30분|12시 30분|2시 15분 >> halb zwei는 1시 30분이에요.
또래 동료가 "Wir können uns ruhig duzen."이라고 해요. 알맞은 대답은?|Gern! Ich bin Jiho.|Gern! Ich bin Sie.|Nein, ich duze mir.|Gern, Sie bist nett. >> du를 쓰자는 말에는 이름을 밝히며 받아요.` },
});

U.fill('de', 'S2-13', {
  vocab: `die Unterkunft|숙소 (복수 die Unterkünfte)|Die Unterkunft liegt am See.|숙소는 호숫가에 있어요.
das Kissen|베개, 쿠션 (복수 die Kissen)|Könnte ich noch ein Kissen bekommen?|베개를 하나 더 받을 수 있을까요?
die Decke|이불, 담요 (복수 die Decken)|Ich hätte gern eine zweite Decke.|담요를 하나 더 주시면 좋겠어요.
die Klimaanlage|에어컨 (복수 die Klimaanlagen)|Die Klimaanlage funktioniert nicht.|에어컨이 작동하지 않아요.
die Dusche|샤워기, 샤워실 (복수 die Duschen)|Aus der Dusche kommt kein warmes Wasser.|샤워기에서 따뜻한 물이 안 나와요.
das Paket|소포 (복수 die Pakete)|Würden Sie mein Paket annehmen?|제 택배를 받아 주시겠어요?
der Lärm|소음 (복수 없음)|Wegen der Baustelle gibt es viel Lärm.|공사장 때문에 소음이 심해요.
annehmen|받아 주다 (분리, 강변화: er nimmt … an)|Könnten Sie das Paket für mich annehmen?|저 대신 소포를 받아 주시겠어요?
verlängern|연장하다|Ich würde gern um eine Nacht verlängern.|하룻밤 연장하고 싶어요.
wecken|깨우다|Könnten Sie mich um sechs wecken?|6시에 깨워 주시겠어요?
sich kümmern um|~을 처리하다, 돌보다|Ich kümmere mich sofort darum.|바로 처리해 드릴게요.
Wäre es möglich, …?|~해 주실 수 있을까요?|Wäre es möglich, später auszuchecken?|늦게 체크아웃할 수 있을까요?
Das wäre sehr nett.|그래 주시면 정말 고맙겠어요|Könnten Sie das machen? Das wäre sehr nett.|해 주시겠어요? 그러면 정말 고맙겠어요.
Entschuldigen Sie die Störung.|방해해서 죄송해요|Entschuldigen Sie die Störung, ich habe eine Bitte.|방해해서 죄송한데 부탁이 있어요.
Wenn es Ihnen nichts ausmacht, …|괜찮으시다면|Wenn es Ihnen nichts ausmacht, hole ich es um sieben ab.|괜찮으시다면 7시에 가지러 갈게요.
eine Bitte haben|부탁이 있다|Ich hätte eine Bitte.|부탁이 하나 있어요.`,
  read: { title: '호텔에 보낸 메시지와 답장', intro: '읽기 전에: 가상의 손님과 호텔이 주고받은 메시지예요. 정중한 표현(hätte, könnte, würde)을 찾아보세요.', lines: `Sehr geehrtes Team vom Hotel Seeblick,|제블리크 호텔 여러분께,
morgen reise ich an und hätte eine Bitte.|내일 도착하는데 부탁이 하나 있어요.
Könnte ich ein ruhiges Zimmer bekommen?|조용한 방을 받을 수 있을까요?
Außerdem würde ich gern eine Nacht länger bleiben.|그리고 하루 더 묵고 싶어요.
Wäre das möglich?|가능할까요?
Mit freundlichen Grüßen, Yuna Han|한유나 드림
Liebe Frau Han, vielen Dank für Ihre Nachricht.|한 님, 메시지 감사합니다.
Wir haben für Sie ein Zimmer zum Garten.|정원 쪽 방을 준비해 두었어요.
Die zusätzliche Nacht kostet fünfundachtzig Euro.|추가 1박은 85유로예요.
Würden Sie uns bitte Ihre Ankunftszeit nennen?|도착 시간을 알려 주시겠어요?`, qs: `손님이 원하는 방은?|조용한 방|호수가 보이는 방|큰 방|1층 방 >> ein ruhiges Zimmer.
호텔이 준비한 방은?|정원 쪽 방|길가 방|호수 쪽 방|옥탑방 >> ein Zimmer zum Garten.
추가 1박 요금은?|85유로|58유로|80유로|95유로 >> fünfundachtzig Euro.
호텔이 알려 달라고 한 것은?|도착 시간|여권 번호|아침 식사 여부|전화번호 >> Ihre Ankunftszeit.` },
  gate: { qs: `처음 보는 옆집 사람에게 택배를 부탁해요. 가장 공손한 말은?|Könnten Sie vielleicht ein Paket für mich annehmen?|Nehmen Sie mein Paket an!|Du nimmst mein Paket, ja?|Ich will, dass Sie mein Paket annehmen. >> Könnten Sie vielleicht …?가 부드러워요.
말을 꺼내며 "부탁이 하나 있는데요."는?|Ich hätte eine Bitte.|Ich hatte eine Bitte gestern.|Ich habe gebitten.|Ich wäre eine Bitte. >> hätte로 한 걸음 물러서 말해요.
"내일은 제가 집에 없어서요."를 덧붙이면?|Ich bin morgen nämlich nicht zu Hause.|Ich bin morgen nicht zu Hause, weil.|Weil ich bin morgen nicht zu Hause.|Ich nämlich bin morgen nicht zu Hause. >> nämlich는 동사 뒤에 두어 이유를 덧붙여요.
"7시에 가지러 가도 될까요?"는?|Dürfte ich es um sieben abholen?|Dürfte ich es um sieben holen ab?|Würde ich es um sieben abgeholt?|Dürfte ich abholen es um sieben? >> dürfte + 원형(abholen)은 끝에 붙여 써요.
이웃이 들어주겠다고 해요. 알맞은 감사는?|Das ist wirklich sehr nett von Ihnen!|Das ist wirklich sehr nett von Sie!|Das wäre sehr nett Sie!|Das hat sehr nett Ihnen! >> von + 3격 Ihnen이에요.` },
});

U.fill('de', 'S2-14', {
  listen: { scene: '시민청 창구에서 직원이 전입 신고를 안내해요.', lines: `Nummer siebenundzwanzig, bitte!|27번 손님, 오세요!
Sie möchten sich anmelden? Gut.|전입 신고를 하시려고요? 좋아요.
Ich brauche Ihren Pass und den Mietvertrag.|여권과 임대 계약서가 필요해요.
Den Pass haben Sie, sehr schön.|여권은 있으시네요, 좋아요.
Aber die Bestätigung von Ihrem Vermieter fehlt.|그런데 집주인의 확인서가 빠졌어요.
Ohne diese Bestätigung kann ich Sie nicht anmelden.|이 확인서 없이는 신고를 해 드릴 수 없어요.
Bitte füllen Sie heute schon das Formular aus.|오늘은 우선 서식을 작성해 주세요.
Kommen Sie dann bis Freitag wieder.|그리고 금요일까지 다시 오세요.
Sie brauchen keinen neuen Termin.|새로 예약할 필요는 없어요.
Gehen Sie einfach zu Zimmer zwölf.|그냥 12호실로 가시면 돼요.`, qs: `빠진 서류는?|집주인의 확인서|여권|임대 계약서|신청 수수료 영수증 >> die Bestätigung von Ihrem Vermieter fehlt.
오늘 해야 하는 일은?|서식 작성|새 예약|수수료 납부|집주인 방문 >> füllen Sie heute schon das Formular aus.
다시 올 때는 어디로 가나요?|12호실|27호실|같은 창구에서 번호표를 다시 뽑아요|1층 안내 >> Zimmer zwölf.` },
  read: { title: '전입 신고 서식과 안내', intro: '읽기 전에: 가상의 서식 안내문이에요. 칸 이름과 날짜 표기를 확인하세요.', lines: `Bitte füllen Sie das Formular in Druckbuchstaben aus.|서식은 활자체로 작성해 주세요.
Familienname: Kim|성: 김
Vorname: Haeun|이름: 하은
Geburtsdatum: 05.09.1998|생년월일: 1998년 9월 5일
Geburtsort: Daejeon|출생지: 대전
Staatsangehörigkeit: koreanisch|국적: 한국
Familienstand: ledig|혼인 상태: 미혼
Neue Anschrift: Lindenstraße 8, 50674 Köln|새 주소: 쾰른 50674, 린덴 거리 8번지
Einzugsdatum: 01.10.|입주일: 10월 1일
Die Anmeldung muss innerhalb von zwei Wochen nach dem Einzug erfolgen.|전입 신고는 입주 후 2주 안에 해야 해요.
Vergessen Sie Ihre Unterschrift nicht.|서명을 잊지 마세요.`, qs: `Geburtsdatum 05.09.1998은?|1998년 9월 5일|1998년 5월 9일|1995년 9월 8일|1998년 9월 15일 >> 일.월.연 순서예요.
Familienstand 칸에 적는 것은?|혼인 상태|가족 수|부모 이름|직업 >> ledig는 미혼이에요.
신고 기한은?|입주 후 2주 안|입주 전 2주|입주 후 한 달 뒤|10월 말 >> innerhalb von zwei Wochen.
Familienname에 적는 것은?|성|이름|가족의 이름 전부|별명 >> Familienname은 성이에요.` },
  gate: { qs: `은행 직원이 "Wie ist Ihr Familienstand?"라고 물었어요. 알맞은 대답은?|Ich bin ledig.|Ich habe zwei Brüder.|Ich bin Studentin.|Ich komme aus Korea. >> 혼인 상태를 묻는 말이에요.
"계좌를 열고 싶어요."는?|Ich möchte ein Konto eröffnen.|Ich möchte eröffnen ein Konto.|Ich möchte einen Konto eröffnen.|Ich möchte ein Konto öffne. >> das Konto, 원형은 끝이에요.
"어떤 서류가 필요한가요?"는?|Welche Unterlagen brauche ich?|Welcher Unterlagen brauche ich?|Welche Unterlagen ich brauche?|Was Unterlagen brauche ich? >> Unterlagen은 복수라 welche예요.
직원 말을 놓쳤어요. 정중하게 되묻는 말은?|Wie bitte? Könnten Sie das wiederholen?|Was? Noch mal!|Wie heißen bitte?|Bitte sehr, gern geschehen. >> Wie bitte?에 Könnten Sie …?를 붙이면 정중해요.
"이건 제 남편의 여권이에요."는?|Das ist der Pass von meinem Mann.|Das ist der Pass von mein Mann.|Das ist der Pass von meinen Mann.|Das ist meinem Mann Pass. >> von + 3격 meinem이에요.` },
});

U.fill('de', 'S2-15', {
  meet: { scene: '아래층 이웃이 분리수거와 소음 때문에 새 입주자를 찾아왔어요. 서로 Sie를 써요.', lines: `A: Entschuldigen Sie, haben Sie kurz Zeit? Es geht um den Müll.|실례해요, 잠깐 시간 돼요? 쓰레기 문제인데요.
B: Ja, natürlich. Was ist denn los?|네, 물론이죠. 무슨 일이에요?
A: In der blauen Tonne liegt eine Plastiktüte mit Essen.|파란 통에 음식이 든 비닐봉지가 있어요.
B: Oh, das tut mir leid. Das wusste ich nicht.|어머, 죄송해요. 몰랐어요.
A: Die blaue Tonne ist nur für Papier.|파란 통은 종이만 넣는 곳이에요.
B: Gut, ich versuche, ab jetzt alles richtig zu trennen.|알겠어요, 이제부터 제대로 분리해 볼게요.
A: Und noch etwas: Am Sonntag darf man hier nicht bohren.|그리고 하나 더요. 일요일에는 여기서 드릴을 쓰면 안 돼요.
B: Ach so! Ich verspreche, sonntags leise zu sein.|그렇군요! 일요일에는 조용히 하겠다고 약속할게요.
A: Vielen Dank. Wenn Sie Fragen haben, klingeln Sie einfach.|고마워요. 궁금한 게 있으면 그냥 초인종을 누르세요.` },
  gate: { qs: `새 룸메이트(du)에게 "일요일에는 시끄럽게 하면 안 돼."라고 하면?|Am Sonntag darfst du keinen Lärm machen.|Am Sonntag musst du keinen Lärm machen.|Am Sonntag du darfst keinen Lärm machen.|Am Sonntag darfst du machen keinen Lärm. >> 금지는 nicht(kein) dürfen이에요. kein … müssen은 '안 해도 된다'예요.
"청소기는 토요일에 돌리면 돼."는?|Du kannst am Samstag staubsaugen.|Du kannst am Samstag zu staubsaugen.|Du kannst staubsaugen am Samstag zu.|Du kann am Samstag staubsaugen. >> 화법조동사 뒤에는 zu를 쓰지 않아요. du kannst예요.
"낮 1시부터 3시까지는 조용히 하려고 노력해."는?|Versuch bitte, von eins bis drei leise zu sein.|Versuch bitte, von eins bis drei leise sein.|Versuch bitte, von eins bis drei zu leise sein.|Versuch bitte, von eins bis drei leise sein zu. >> versuchen + zu 부정사, zu는 sein 바로 앞이에요.
룸메이트가 "Das wusste ich nicht."라고 했어요. 뜻은?|몰랐어|알고 싶지 않아|잊어버릴게|그건 내가 안 했어 >> wusste는 wissen의 과거예요.
"저녁 10시 이후에는 세탁기를 돌리지 않겠다고 약속해 줘."에서 빈칸은? Versprich mir, nach zehn die Waschmaschine nicht ___ .|anzustellen|zu anstellen|anstellen zu|angestellt >> 분리동사의 zu는 가운데: an-zu-stellen이에요.` },
});

U.fill('de', 'S2-16', {
  gate: { qs: `동료가 전화로 "Hast du Lust, am Freitag zum Abendessen zu kommen?"이라고 해요. 기쁘게 받아들이면?|Ja, sehr gern! Vielen Dank für die Einladung.|Ja, leider kann ich nicht.|Nein, sehr gern!|Ja, ich habe keine Lust. >> 받아들일 때는 gern과 감사 인사를 붙여요.
"뭘 가져갈까?"는?|Soll ich etwas mitbringen?|Soll ich etwas bringen mit?|Darf ich etwas mitgebracht?|Soll ich mitbringen etwas zu? >> Soll ich …?는 상대의 뜻을 묻는 제안이에요.
"몇 시에 도착하면 돼?"는?|Wann soll ich da sein?|Wenn soll ich da sein?|Wann ich soll da sein?|Wann soll ich bin da? >> 질문은 wann, 원형 sein은 끝이에요.
동료가 "Komm doch so gegen sieben."이라고 해요. 언제 가면 되나요?|7시쯤|7시 전에 반드시|6시 정각|7시간 뒤 >> gegen sieben은 '7시쯤'이에요.
"와인 한 병을 가져갈게."는?|Ich bringe eine Flasche Wein mit.|Ich mitbringe eine Flasche Wein.|Ich bringe mit eine Flasche Wein an.|Ich bringe einen Flasche Wein mit. >> die Flasche는 eine, mit은 문장 끝이에요.` },
});
