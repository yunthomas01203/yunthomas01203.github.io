// de S3 — 새로 쓴 부분 (need + gate)
U.fill('de', 'S3-01', {
  meet: { scene: '잠자리에 든 아이에게 아빠가 옛이야기를 지어 들려줘요. 서로 du를 써요.', lines: `A: Papa, erzählst du mir eine Geschichte?|아빠, 이야기 하나 해 줄래?
B: Na gut. Es war einmal ein kleiner Fischer, der am Meer wohnte.|그래. 옛날 옛적에 바닷가에 사는 작은 어부가 있었어.
A: Hatte er eine Familie?|가족이 있었어?
B: Nein, er lebte ganz allein. Jeden Morgen fuhr er mit seinem Boot hinaus.|아니, 혼자 살았어. 아침마다 배를 타고 나갔지.
A: Und dann?|그래서?
B: Eines Tages fand er in seinem Netz eine goldene Muschel.|어느 날 그물에서 황금 조개를 발견했어.
A: Was hat er damit gemacht?|그걸로 뭘 했어?
B: Er nahm sie mit nach Hause. In der Nacht begann sie plötzlich zu singen.|집으로 가져갔어. 그런데 밤에 조개가 갑자기 노래하기 시작했어.
A: Wirklich? Hatte er Angst?|정말? 무서워했어?
B: Zuerst ja. Aber das erzähle ich dir morgen. Jetzt schlaf!|처음엔 그랬지. 하지만 그건 내일 얘기해 줄게. 이제 자!` },
  gate: { qs: `그림: 소녀가 숲으로 간다. 이야기를 여는 문장으로 알맞은 것은?|Es war einmal ein Mädchen, das in den Wald ging.|Es war einmal ein Mädchen, das in den Wald gehte.|Es ist einmal ein Mädchen, das in den Wald gegangen.|Es war einmal ein Mädchen, das ging in den Wald. >> gehen의 과거형은 ging, 관계절의 동사는 끝이에요.
그림: 갑자기 개가 나타난다.|Plötzlich kam ein Hund.|Plötzlich ein Hund kam.|Plötzlich kommte ein Hund.|Plötzlich kamt ein Hund. >> kommen - kam, plötzlich 뒤에 바로 동사가 와요.
그림: 소녀가 개에게 빵을 준다.|Sie gab ihm ein Stück Brot.|Sie gebte ihm ein Stück Brot.|Sie gab ihn ein Stück Brot.|Sie gaben ihm ein Stück Brot. >> geben - gab, 받는 쪽은 3격 ihm이에요.
그림: 둘이 함께 집에 돌아온다.|Dann gingen sie zusammen nach Hause.|Dann gingten sie zusammen nach Hause.|Dann sie gingen zusammen nach Hause.|Dann ging sie zusammen nach Hause sind. >> 복수 sie는 gingen이에요.
이 이야기를 친구에게 말로 다시 해 줄 때 첫 문장으로 가장 자연스러운 것은?|Gestern habe ich eine schöne Geschichte gehört.|Gestern habe ich eine schöne Geschichte hören.|Gestern ich habe eine schöne Geschichte gehört.|Gestern hörte habe ich eine schöne Geschichte. >> 말로 하는 과거는 보통 현재완료예요.` },
});

U.fill('de', 'S3-02', {
  meet: { scene: '기차역 분실물 창구. 직원이 가방이 없어지기까지의 일을 순서대로 물어요. 서로 Sie를 써요.', lines: `A: Wann haben Sie bemerkt, dass Ihr Rucksack weg war?|배낭이 없어진 걸 언제 알아차리셨어요?
B: Erst, nachdem ich aus dem Zug ausgestiegen war.|기차에서 내린 뒤에야 알았어요.
A: Und was haben Sie gemacht, bevor Sie eingestiegen sind?|타기 전에는 뭘 하셨어요?
B: Ich hatte am Kiosk einen Kaffee gekauft.|매점에서 커피를 샀었어요.
A: Hatten Sie den Rucksack da noch?|그때는 배낭이 있었나요?
B: Ja, ich hatte gerade mein Portemonnaie herausgenommen.|네, 막 지갑을 꺼냈었어요.
A: Und im Zug?|기차에서는요?
B: Nachdem ich meinen Platz gefunden hatte, legte ich den Rucksack ins Gepäckfach.|자리를 찾은 뒤에 배낭을 짐칸에 올렸어요.
A: Haben Sie geschlafen, bevor der Zug ankam?|도착하기 전에 주무셨어요?
B: Ja, leider. Als ich aufwachte, waren wir schon da.|네, 아쉽게도요. 깨어 보니 벌써 도착해 있었어요.` },
  gate: { qs: `분실 신고를 해요. "점심값을 낸 뒤에 가게를 나왔어요."는?|Nachdem ich bezahlt hatte, verließ ich das Lokal.|Nachdem ich bezahle, verließ ich das Lokal.|Nachdem ich bezahlt hatte, ich verließ das Lokal.|Nachdem ich hatte bezahlt, verließ ich das Lokal. >> nachdem 절은 과거완료, 주절은 과거이고 바로 동사가 와요.
"버스를 타기 전에는 지갑이 있었어요."는?|Bevor ich in den Bus eingestiegen bin, hatte ich mein Portemonnaie noch.|Vor ich in den Bus eingestiegen bin, hatte ich mein Portemonnaie noch.|Bevor ich bin in den Bus eingestiegen, hatte ich mein Portemonnaie noch.|Bevor ich in den Bus eingestiegen bin, ich hatte mein Portemonnaie noch. >> 접속사는 bevor, 전치사 vor 뒤에는 명사가 와요.
"10분 전에 알아챘어요."는?|Ich habe es vor zehn Minuten bemerkt.|Ich habe es seit zehn Minuten bemerkt.|Ich habe es nach zehn Minuten vor bemerkt.|Ich habe es bevor zehn Minuten bemerkt. >> '~ 전에'는 vor + 3격이에요.
"집에 와서야 지갑이 없는 걸 알았어요."를 채우면? Ich habe es ___ zu Hause bemerkt.|erst|nur noch nicht|schon nicht|bevor >> '~에야'는 erst예요.
"그 전에 저는 현금 인출기에서 돈을 찾았었어요."는?|Davor hatte ich Geld am Automaten abgehoben.|Davor habe ich Geld am Automaten abhoben gehabt.|Davor war ich Geld am Automaten abgehoben.|Davor ich hatte Geld am Automaten abgehoben. >> 앞선 일은 hatte + 과거분사예요.` },
});

U.fill('de', 'S3-03', {
  meet: { scene: '낱말 맞히기 놀이를 해요. 한 사람은 단어를 말하지 않고 설명해요. 서로 du를 써요.', lines: `A: Ich denke an ein Ding, mit dem man Flaschen öffnet.|병을 여는 데 쓰는 물건을 생각하고 있어.
B: Ist es ein Flaschenöffner?|병따개야?
A: Genau! Jetzt bist du dran.|맞아! 이제 네 차례야.
B: Das ist jemand, der Brot und Brötchen backt.|빵을 굽는 사람이야.
A: Ein Bäcker! Zu leicht.|제빵사! 너무 쉬워.
B: Gut. Das ist ein Ort, wo man Bücher ausleihen kann.|좋아. 책을 빌릴 수 있는 곳이야.
A: Die Bibliothek. Und jetzt etwas Schweres: eine Person, zu der man mit Zahnschmerzen geht.|도서관. 이번엔 어려운 거. 이가 아플 때 찾아가는 사람이야.
B: Ein Zahnarzt, den du sicher nicht gern besuchst!|치과 의사. 네가 분명 가기 싫어하는!
A: Stimmt leider. Mir fällt noch etwas ein, das man bei Regen braucht.|아쉽게도 맞아. 비 올 때 필요한 것도 하나 생각났어.
B: Ein Regenschirm!|우산!` },
  gate: { qs: `철물점에서 이름 모르는 공구를 설명해요. "나사를 돌리는 데 쓰는 물건"은?|Ich suche ein Ding, mit dem man Schrauben dreht.|Ich suche ein Ding, mit das man Schrauben dreht.|Ich suche ein Ding, mit dem man dreht Schrauben.|Ich suche ein Ding, das mit man Schrauben dreht. >> mit + 3격 관계대명사 dem, 동사는 끝이에요.
점원이 갈고리(der Haken)냐고 물었어요. "네, 그림 걸 때 필요한 갈고리예요."|Es ist ein Haken, den ich für ein Bild brauche.|Es ist ein Haken, der ich für ein Bild brauche.|Es ist ein Haken, den ich brauche für ein Bild an.|Es ist ein Haken, dem ich für ein Bild brauche. >> brauchen의 목적어라 남성 4격 den이에요.
점원이 "Meinen Sie das, was man für Holz benutzt?"라고 물었어요. 뜻은?|나무에 쓰는 것을 말하느냐|나무로 만든 것을 찾느냐|나무를 사려느냐|나무가 필요 없느냐 >> was man für Holz benutzt는 '나무에 쓰는 것'이에요.
"어제 여기 있던 것과 같은 거요."를 바르게 말한 것은?|So eins wie das, das gestern hier war.|So einer wie das, der gestern hier war.|So eins wie das, das gestern hier war ist.|So eins wie das, das war gestern hier. >> das를 받는 관계대명사는 das, 동사는 끝이에요.
"네, 하나 있어요."(die Zange를 두고)|Ja, ich habe eine.|Ja, ich habe einen.|Ja, ich habe eins.|Ja, ich habe ein. >> 여성 명사를 받으면 eine예요.` },
});

U.fill('de', 'S3-04', {
  meet: { scene: '역 안내 창구. 파업으로 열차가 취소되어 승객이 대안을 물어요. 서로 Sie를 써요.', lines: `A: Entschuldigen Sie, warum fällt der Zug nach Hamburg aus?|실례해요, 함부르크행 열차는 왜 취소됐나요?
B: Wegen des Streiks fahren heute nur wenige Züge.|파업 때문에 오늘은 열차가 몇 대만 다녀요.
A: Ich habe trotz des Streiks gehofft, dass meiner fährt.|파업인데도 제 열차는 다니길 바랐어요.
B: Das tut mir leid. Der nächste Zug kommt um vierzehn Uhr.|죄송합니다. 다음 열차는 14시에 와요.
A: Gibt es statt des Zuges auch einen Bus?|열차 대신 버스도 있나요?
B: Ja, vor dem Eingang des Bahnhofs.|네, 역 입구 앞에요.
A: Bekomme ich wegen der Verspätung Geld zurück?|지연 때문에 환불을 받을 수 있나요?
B: Fragen Sie bitte den Kollegen am Schalter drei. Er hat die Formulare.|3번 창구 직원에게 물어보세요. 서식을 가지고 있어요.
A: Und während der Wartezeit? Gibt es einen Gutschein?|기다리는 동안에는요? 쿠폰이 있나요?
B: Ja, den gebe ich Ihnen gleich.|네, 바로 드릴게요.` },
  read: { title: '행사 연기 안내문', intro: '읽기 전에: 가상의 안내문이에요. wegen·trotz·während·statt 뒤의 2격을 찾아보세요.', lines: `Liebe Gäste unseres Sommerfestes,|여름 축제 손님 여러분께,
wegen des starken Sturms müssen wir das Fest verschieben.|강한 폭풍 때문에 축제를 미뤄야 합니다.
Der Aufbau der Bühne ist im Moment zu gefährlich.|지금은 무대를 세우는 것이 너무 위험합니다.
Statt des Konzerts am Samstag gibt es am Sonntag eine Lesung im Rathaus.|토요일 공연 대신 일요일에 시청에서 낭독회가 열립니다.
Trotz des Wetters öffnet der Flohmarkt in der Turnhalle.|날씨에도 벼룩시장은 체육관에서 열립니다.
Während der Veranstaltung ist der Eingang des Parks geschlossen.|행사 동안 공원 입구는 닫힙니다.
Die Karten des Konzerts bleiben gültig.|공연 표는 그대로 유효합니다.
Wer nicht kommen kann, bekommt den Preis zurück.|오지 못하는 분은 환불해 드립니다.
Bitte schreiben Sie dafür Herrn Albrecht eine E-Mail.|환불은 알브레히트 씨에게 메일로 알려 주세요.
Die Leitung des Festes dankt Ihnen für Ihr Verständnis.|축제 운영진은 양해에 감사드립니다.`, qs: `축제를 미루는 이유는?|강한 폭풍|파업|무대 고장|표 매진 >> wegen des starken Sturms.
토요일 공연 대신 열리는 것은?|일요일의 낭독회|일요일의 벼룩시장|토요일의 영화|월요일의 공연 >> am Sonntag eine Lesung im Rathaus.
벼룩시장은 어디에서 열리나요?|체육관|공원|시청|역 >> in der Turnhalle.
환불을 원하면?|알브레히트 씨에게 메일|현장 창구 방문|시청에 전화|아무것도 안 해도 돼요 >> Herrn Albrecht eine E-Mail.` },
  gate: { qs: `주최자에게 "눈 때문에 갈 수 없어요."라고 격식 있게 쓰면?|Wegen des Schnees kann ich leider nicht kommen.|Wegen der Schnee kann ich leider nicht kommen.|Wegen des Schnees ich kann leider nicht kommen.|Wegen den Schnees kann ich leider nicht kommen. >> wegen + 2격 des Schnees, 그 뒤에 바로 동사예요.
"악천후에도 가려고 했어요."는?|Trotz des Wetters wollte ich kommen.|Trotz das Wetter wollte ich kommen.|Trotz des Wetter wollte ich kommen.|Trotz des Wetters ich wollte kommen. >> 중성 2격은 des Wetters예요.
"담당자 베버 씨에게 전해 주세요."를 채우면? Bitte sagen Sie ___ Bescheid.|Herrn Weber|Herr Weber|Herren Weber|Herrns Weber >> Herr는 n-명사라 3격도 Herrn이에요.
"행사 중에는 전화를 받기 어려워요."는?|Während der Veranstaltung kann ich schwer telefonieren.|Während die Veranstaltung kann ich schwer telefonieren.|Während des Veranstaltung kann ich schwer telefonieren.|Während der Veranstaltung ich kann schwer telefonieren. >> die Veranstaltung의 2격은 der예요.
"제 동료의 차가 고장 났어요."는?|Das Auto meines Kollegen ist kaputt.|Das Auto meines Kollege ist kaputt.|Das Auto von meines Kollegen ist kaputt.|Das Auto mein Kollegen ist kaputt. >> der Kollege는 n-명사라 2격이 meines Kollegen이에요.` },
});

U.fill('de', 'S3-05', {
  meet: { scene: '동호회 설명회에서 회장이 신입의 관심사를 물어요. 서로 du를 써요.', lines: `A: Schön, dass du da bist! Wofür interessierst du dich?|와 줘서 반가워! 뭐에 관심 있어?
B: Ich interessiere mich für Fotografie und fürs Wandern.|사진과 등산에 관심 있어.
A: Prima. Wir treffen uns jeden Samstag. Freust du dich darauf?|좋네. 우리는 토요일마다 만나. 기대돼?
B: Ja, sehr! Nur habe ich ein bisschen Angst vor langen Touren.|응, 아주! 다만 긴 코스는 좀 겁나.
A: Darüber musst du dir keine Sorgen machen. Wir warten auf alle.|그건 걱정 안 해도 돼. 우리는 모두를 기다려 줘.
B: Worauf soll ich bei der Ausrüstung achten?|장비는 뭘 신경 써야 해?
A: Achte vor allem auf gute Schuhe.|무엇보다 좋은 신발에 신경 써.
B: Und mit wem kann ich über die Termine sprechen?|그리고 일정은 누구랑 얘기하면 돼?
A: Mit mir. Oder frag Nora, sie kümmert sich darum.|나랑. 아니면 노라한테 물어봐, 그걸 맡고 있어.
B: Gut, ich freue mich auf den ersten Ausflug.|좋아, 첫 나들이가 기대돼.` },
  gate: { qs: `자원봉사 면담에서 담당자(Sie)가 "Wofür interessieren Sie sich?"라고 물었어요.|Ich interessiere mich besonders für die Kinderbetreuung.|Ich interessiere mich besonders an die Kinderbetreuung.|Ich interessiere besonders für die Kinderbetreuung.|Ich interessiere mich besonders für der Kinderbetreuung. >> sich interessieren für + 4격이에요.
"그것(일정)이 좀 걱정돼요."는?|Ich mache mir darüber ein bisschen Sorgen.|Ich mache mir über es ein bisschen Sorgen.|Ich mache mich darüber ein bisschen Sorgen.|Ich mache mir davor über ein bisschen Sorgen. >> 사물은 da- 복합어(darüber), Sorgen 앞의 재귀는 mir예요.
"누구와 일하게 되나요?"는?|Mit wem werde ich arbeiten?|Womit werde ich arbeiten?|Mit wen werde ich arbeiten?|Mit wer werde ich arbeiten? >> 사람은 mit wem, womit은 도구·사물이에요.
"무엇에 신경 써야 하나요?"는?|Worauf soll ich achten?|Auf wen soll ich achten darauf?|Woran soll ich achten auf?|Was soll ich achten auf? >> achten auf + 사물은 worauf예요.
"함께 일하게 되어 기뻐요."(앞으로의 일)는?|Ich freue mich auf die Zusammenarbeit.|Ich freue mich über die Zusammenarbeit morgen erwarten.|Ich freue mich an der Zusammenarbeit warten.|Ich freue auf die Zusammenarbeit. >> 앞으로의 일은 sich freuen auf예요.` },
});

U.fill('de', 'S3-06', {
  meet: { scene: '진로 상담실. 상담사가 앞으로의 계획과 목적을 물어요. 서로 Sie를 써요.', lines: `A: Was haben Sie nach dem Sprachkurs vor?|어학 과정이 끝나면 무엇을 하실 계획이에요?
B: Ich habe vor, in Deutschland eine Ausbildung zu machen.|독일에서 직업 교육을 받으려고 해요.
A: In welchem Bereich?|어느 분야에서요?
B: In der Pflege. Ich möchte sie machen, um später mit alten Menschen zu arbeiten.|간호·돌봄이요. 나중에 어르신들과 일하려고 그 교육을 받고 싶어요.
A: Was brauchen Sie dafür?|그러려면 뭐가 필요해요?
B: Ich muss B1 schaffen, damit ich mich bewerben kann.|지원할 수 있으려면 B1을 따야 해요.
A: Und wie wollen Sie das erreichen?|그건 어떻게 이루실 거예요?
B: Ich werde jeden Abend eine Stunde lernen, ohne eine Pause zu machen.|매일 저녁 쉬지 않고 한 시간씩 공부할 거예요.
A: Planen Sie auch Pausen ein, damit Sie nicht müde werden!|지치지 않게 쉬는 시간도 넣으세요!
B: Gut, ich versuche, daran zu denken.|좋아요, 잊지 않도록 해 볼게요.` },
  read: { title: '교환학생의 1년 계획', intro: '읽기 전에: 가상의 학생이 쓴 계획이에요. um … zu와 damit을 구별해 읽어 보세요.', lines: `In diesem Jahr habe ich drei Ziele.|올해는 목표가 세 가지예요.
Erstens möchte ich mein Deutsch verbessern, um an der Uni mitreden zu können.|첫째, 대학에서 대화에 낄 수 있도록 독일어를 늘리고 싶어요.
Ich habe vor, zweimal pro Woche einen Stammtisch zu besuchen.|일주일에 두 번 독일어 모임에 갈 생각이에요.
Zweitens will ich Geld sparen, damit meine Eltern mich nicht unterstützen müssen.|둘째, 부모님이 도와주시지 않아도 되게 돈을 모으려 해요.
Deshalb werde ich am Wochenende in einer Bäckerei arbeiten.|그래서 주말에는 빵집에서 일할 거예요.
Drittens möchte ich reisen, ohne viel Geld auszugeben.|셋째, 돈을 많이 쓰지 않고 여행하고 싶어요.
Ich werde in Jugendherbergen übernachten.|유스호스텔에서 묵을 거예요.
Statt zu fliegen, nehme ich den Zug.|비행기를 타는 대신 기차를 탈 거예요.
Mein Ziel ist es, am Ende die C1-Prüfung zu bestehen.|마지막에는 C1 시험에 합격하는 게 목표예요.
Ich hoffe, dass alles klappt.|다 잘되면 좋겠어요.`, qs: `돈을 모으는 목적은?|부모님의 도움이 필요 없게|비행기를 타려고|어학 모임 회비를 내려고|빵집을 열려고 >> damit meine Eltern mich nicht unterstützen müssen.
주말에 일할 곳은?|빵집|유스호스텔|대학|서점 >> in einer Bäckerei.
여행할 때 타는 것은?|기차|비행기|버스|자전거 >> nehme ich den Zug.
마지막 목표는?|C1 시험 합격|B1 시험 합격|취업|집 구하기 >> die C1-Prüfung zu bestehen.` },
  gate: { qs: `장학 면접에서 "Warum möchten Sie in Deutschland studieren?"에 목적을 말하면?|Um Umwelttechnik zu studieren und später in diesem Bereich zu arbeiten.|Um Umwelttechnik studieren und später in diesem Bereich arbeiten.|Damit Umwelttechnik zu studieren.|Um ich Umwelttechnik studiere. >> um … zu + 부정사, zu는 동사마다 붙여요.
"가족이 걱정하지 않게 자주 연락할게요."는?|Ich melde mich oft, damit sich meine Familie keine Sorgen macht.|Ich melde mich oft, um meine Familie keine Sorgen zu machen.|Ich melde mich oft, damit meine Familie macht sich keine Sorgen.|Ich melde mich oft, sodass zu meine Familie keine Sorgen. >> 주어가 다르면 damit, 동사는 끝이에요.
"졸업 후에 연구소에서 일할 계획입니다."는?|Ich habe vor, nach dem Studium in einem Institut zu arbeiten.|Ich habe vor, nach dem Studium in einem Institut arbeiten.|Ich habe vor, zu nach dem Studium in einem Institut arbeiten.|Ich habe vor, nach dem Studium in einem Institut arbeiten zu. >> vorhaben 뒤는 zu 부정사이고 zu는 동사 바로 앞이에요.
"장학금 없이는 어렵지만 노력하겠습니다."의 뒷부분으로 알맞은 것은?|…, aber ich werde mein Bestes geben.|…, aber ich werde geben mein Bestes.|…, aber werde ich mein Bestes gegeben.|…, aber ich will werden mein Bestes geben zu. >> werden + 부정사가 끝에 와요.
"아무 준비 없이 오지 않으려고 미리 알아봤어요."는?|Ich habe mich informiert, um nicht unvorbereitet zu kommen.|Ich habe mich informiert, um nicht unvorbereitet kommen.|Ich habe mich informiert, damit nicht unvorbereitet zu kommen.|Ich habe mich informiert, um nicht zu unvorbereitet kommen. >> 주어가 같으면 um … zu예요.` },
});

U.fill('de', 'S3-07', {
  meet: { scene: '퇴근길에 동료가 고민을 털어놓아요. 서로 du를 써요.', lines: `A: Ich weiß nicht, ob ich die neue Stelle annehmen soll.|새 자리를 받아들여야 할지 모르겠어.
B: Was wäre anders, wenn du dort arbeiten würdest?|거기서 일하면 뭐가 달라지는데?
A: Ich hätte mehr Gehalt, aber der Weg wäre viel länger.|월급은 늘겠지만 출퇴근 길이 훨씬 길어져.
B: An deiner Stelle würde ich erst einen Tag zur Probe hinfahren.|내가 너라면 우선 하루 시험 삼아 가 볼 거야.
A: Gute Idee. Wenn ich nur Homeoffice machen könnte!|좋은 생각이다. 재택근무만 할 수 있다면!
B: Du solltest einfach danach fragen.|그건 그냥 물어봐야지.
A: Wärst du nicht traurig, wenn ich gehen würde?|내가 가면 서운하지 않겠어?
B: Doch, natürlich. Ich wünschte, du könntest bleiben.|서운하지, 당연히. 네가 남을 수 있으면 좋겠어.
A: Du hättest also gern, dass ich bleibe?|그러니까 내가 남으면 좋겠다는 거지?
B: Ja, aber entscheiden musst du selbst.|응, 그래도 결정은 네가 해야지.` },
  read: { title: '고민 상담 칼럼', intro: '읽기 전에: 가상의 독자 사연과 답장이에요. 가정(wäre·hätte·würde)과 충고를 찾아보세요.', lines: `Liebe Redaktion, ich würde gern ein Jahr im Ausland leben.|편집부께, 저는 1년 동안 외국에서 살고 싶어요.
Aber ich habe Angst, dass ich dort einsam wäre.|하지만 거기서 외로울까 봐 겁이 나요.
Wenn ich die Sprache besser könnte, wäre alles leichter.|말을 더 잘할 수 있다면 모든 게 쉬울 텐데요.
Was würden Sie an meiner Stelle tun? (Lea, 24)|제 처지라면 어떻게 하시겠어요? (레아, 24세)
Liebe Lea, an deiner Stelle würde ich es wagen.|레아에게, 저라면 도전해 보겠어요.
Niemand kann eine Sprache perfekt, bevor er ankommt.|도착하기 전부터 말을 완벽하게 하는 사람은 없어요.
Du könntest vorher eine Tandempartnerin suchen.|떠나기 전에 언어 교환 상대를 찾아볼 수도 있어요.
Außerdem solltest du dich dort in einem Verein anmelden.|그리고 거기서는 동호회에 가입하는 게 좋아요.
So hättest du schnell neue Kontakte.|그러면 금방 새 인연이 생길 거예요.
Wenn du nicht fährst, würdest du es vielleicht später bereuen.|가지 않으면 나중에 후회할지도 몰라요.`, qs: `레아가 겁내는 것은?|외로움|돈 부족|시험|비행 >> dass ich dort einsam wäre.
답장이 권하는 태도는?|도전해 보기|1년 미루기|포기하기|가족에게 맡기기 >> würde ich es wagen.
떠나기 전에 할 수 있는 일은?|언어 교환 상대 찾기|동호회 만들기|일자리 구하기|시험 보기 >> vorher eine Tandempartnerin suchen.
동호회에 가입하면?|새 인연이 생겨요|돈을 벌어요|말을 안 해도 돼요|외로워져요 >> So hättest du schnell neue Kontakte.` },
  gate: { qs: `직장을 옮길지 고민하는 동료(du)에게 "내가 너라면 먼저 팀장과 이야기할 거야."는?|An deiner Stelle würde ich zuerst mit der Chefin sprechen.|An deine Stelle würde ich zuerst mit der Chefin sprechen.|An deiner Stelle ich würde zuerst mit der Chefin sprechen.|An deiner Stelle würde ich zuerst mit der Chefin gesprochen. >> an deiner Stelle + 동사(würde) + 부정사예요.
"월급이 더 많다면 옮기겠어?"는?|Würdest du wechseln, wenn das Gehalt höher wäre?|Würdest du wechseln, wenn das Gehalt höher ist würde?|Wirst du wechseln, wenn das Gehalt wäre höher?|Würdest du wechseln, wenn wäre das Gehalt höher? >> wenn 절의 wäre는 끝에 와요.
부드럽게 충고하면?|Du solltest dir Zeit nehmen.|Du sollst dich Zeit nehmen!|Du solltest dich Zeit nehmen.|Du solltest dir Zeit zu nehmen. >> solltest는 부드러운 충고, sich Zeit nehmen의 재귀는 3격이에요.
"시간이 더 있다면 좋을 텐데!"는?|Wenn ich nur mehr Zeit hätte!|Wenn ich nur mehr Zeit habe würde!|Wenn ich hätte nur mehr Zeit!|Wenn ich nur mehr Zeit hatte! >> 소망은 hätte를 끝에 둬요.
"통근이 짧으면 나는 받아들일 텐데."는?|Wenn der Weg kürzer wäre, würde ich die Stelle annehmen.|Wenn der Weg kürzer wäre, ich würde die Stelle annehmen.|Wenn der Weg kürzer war, würde ich die Stelle annehme.|Wenn der Weg wäre kürzer, würde ich die Stelle annehmen. >> 앞의 wenn 절 뒤에 바로 würde가 와요.` },
});

U.fill('de', 'S3-08', {
  meet: { scene: '빵 공장 견학. 방문객이 안내 직원에게 제작 과정을 물어요. 서로 Sie를 써요.', lines: `A: Wie wird das Brot hier eigentlich hergestellt?|여기 빵은 어떻게 만들어지나요?
B: Zuerst werden Mehl, Wasser und Salz gemischt.|먼저 밀가루와 물, 소금을 섞어요.
A: Wird der Teig mit der Hand geknetet?|반죽은 손으로 치대나요?
B: Nein, er wird von einer großen Maschine geknetet.|아니요, 큰 기계가 치대요.
A: Und was passiert danach?|그다음에는 어떻게 되나요?
B: Danach wird er in Stücke geteilt und geformt. Dann muss er ruhen.|그다음 나눠서 모양을 잡아요. 그리고 반죽은 쉬어야 해요.
A: Wurde das früher auch so gemacht?|옛날에도 이렇게 했나요?
B: Früher wurde alles mit der Hand gemacht.|옛날에는 모두 손으로 했어요.
A: Und wann wird das Brot geliefert?|빵은 언제 배달되나요?
B: Es wird schon um fünf Uhr morgens in die Läden gebracht.|새벽 5시면 벌써 가게로 실려 가요.` },
  listen: { scene: '종이 재활용 공장의 견학 안내 방송.', lines: `Willkommen in unserer Papierfabrik!|저희 제지 공장에 오신 것을 환영합니다!
Heute zeigen wir Ihnen, wie aus Altpapier neues Papier wird.|오늘은 폐지가 어떻게 새 종이가 되는지 보여 드립니다.
Zuerst wird das Altpapier mit Lastwagen gebracht.|먼저 폐지가 트럭으로 실려 옵니다.
Dann wird es von Hand und von Maschinen sortiert.|그다음 사람 손과 기계로 분류됩니다.
Danach wird das Papier mit Wasser zu einem Brei gemischt.|이어서 종이를 물과 섞어 죽처럼 만듭니다.
Die Farbe wird mit Seife entfernt.|잉크는 비누로 없앱니다.
Der Brei wird auf ein Sieb gegossen und gepresst.|종이 죽을 체 위에 부어 눌러 짭니다.
Zum Schluss wird das Papier getrocknet und aufgerollt.|마지막으로 종이를 말려 둥글게 맙니다.
Früher wurde dabei viel mehr Wasser verbraucht.|예전에는 이 과정에서 물을 훨씬 많이 썼습니다.`, qs: `폐지는 먼저 어떻게 되나요?|트럭으로 실려 와요|바로 말려져요|잘게 태워져요|체에 부어져요 >> mit Lastwagen gebracht.
잉크는 무엇으로 없애나요?|비누|모래|소금|뜨거운 공기 >> mit Seife entfernt.
마지막 단계는?|말려서 말기|분류하기|물에 섞기|잉크 없애기 >> getrocknet und aufgerollt.
예전과 비교하면 지금은?|물을 덜 써요|물을 더 써요|시간이 더 걸려요|손으로만 해요 >> Früher wurde viel mehr Wasser verbraucht.` },
  gate: { qs: `재활용 그림: 병이 색깔별로 분류된다.|Zuerst werden die Flaschen nach Farben sortiert.|Zuerst wird die Flaschen nach Farben sortiert.|Zuerst werden die Flaschen nach Farben sortieren.|Zuerst die Flaschen werden nach Farben sortiert. >> 복수 주어는 werden, 과거분사는 끝이에요.
그림: 유리를 기계가 잘게 부순다.|Dann wird das Glas von einer Maschine zerkleinert.|Dann wird das Glas von eine Maschine zerkleinert.|Dann ist das Glas von einer Maschine zerkleinern.|Dann wird das Glas von einer Maschine gezerkleinert. >> von + 3격, zer- 동사의 분사에는 ge-가 없어요.
"그다음 유리는 녹여져야 해요."는?|Danach muss das Glas geschmolzen werden.|Danach muss das Glas geschmolzen worden.|Danach muss das Glas werden geschmolzen.|Danach wird das Glas müssen geschmolzen. >> 화법조동사 수동은 분사 + werden 순서예요.
"어제 그 병들은 수거되었어요."는?|Gestern wurden die Flaschen abgeholt.|Gestern wurde die Flaschen abgeholt.|Gestern werden die Flaschen abgeholt geworden.|Gestern sind die Flaschen abgeholt geworden. >> 과거 수동은 wurde(n), 현재완료 수동은 ist … worden이에요.
"Er wird Ingenieur."의 wird는?|'~이 되다'|수동태|미래 추측|과거 >> 뒤에 명사가 오면 '되다'예요.` },
});

U.fill('de', 'S3-09', {
  meet: { scene: '동네 빵집 주인이 광고 문구를 의뢰해요. 서로 Sie를 써요.', lines: `A: Wie soll Ihre Anzeige klingen?|광고가 어떤 느낌이면 좋을까요?
B: Warm und ehrlich. Wir backen jeden Tag frisches Brot.|따뜻하고 솔직하게요. 우리는 매일 신선한 빵을 구워요.
A: Was ist das Besondere an Ihrem Laden?|가게의 특별한 점이 뭔가요?
B: Alte Rezepte und gute Zutaten aus der Region.|옛 조리법과 지역의 좋은 재료예요.
A: Wie wäre es mit diesem Slogan: „Knuspriges Brot, herzlicher Service“?|이런 표어는 어때요? "바삭한 빵, 정다운 응대".
B: Schön! Aber wir haben auch den besten Käsekuchen der Stadt.|좋네요! 그런데 우리는 시내 최고의 치즈케이크도 있어요.
A: Dann schreiben wir: „Jeden Samstag unser berühmter Käsekuchen“.|그럼 "매주 토요일, 이름난 치즈케이크"라고 쓰죠.
B: Und für Kinder gibt es etwas Süßes gratis.|그리고 아이들에게는 단것을 무료로 줘요.
A: Sehr gut. Alles Gute für die Eröffnung!|아주 좋아요. 개업이 잘되길 바랍니다!` },
  vocab: `die Anzeige|광고, 게시 (복수 die Anzeigen)|Ich gebe eine Anzeige in der Zeitung auf.|신문에 광고를 내요.
der Slogan|표어, 광고 문구 (복수 die Slogans)|Der Slogan ist kurz und klar.|표어가 짧고 분명해요.
das Angebot|할인, 제공품 (복수 die Angebote)|Diese Woche gibt es ein tolles Angebot.|이번 주에는 좋은 할인이 있어요.
die Eröffnung|개업 (복수 die Eröffnungen)|Zur Eröffnung gibt es kostenlosen Kaffee.|개업 기념으로 커피를 무료로 드려요.
der Rabatt|할인 (복수 die Rabatte)|Studenten bekommen zehn Prozent Rabatt.|학생은 10퍼센트 할인받아요.
die Zutat|재료 (복수 die Zutaten)|Wir verwenden nur frische Zutaten.|신선한 재료만 써요.
die Auswahl|선택 폭, 구색 (복수 거의 안 씀)|Bei uns finden Sie eine große Auswahl.|저희 가게에는 종류가 많아요.
der Zustand|상태 (복수 die Zustände)|Das Rad ist in sehr gutem Zustand.|자전거는 상태가 아주 좋아요.
gebraucht|중고의|Verkaufe gebrauchtes Fahrrad.|중고 자전거 팝니다.
knusprig|바삭한|Unsere knusprigen Brötchen sind beliebt.|저희 바삭한 빵은 인기가 많아요.
hausgemacht|직접 만든|Probieren Sie unseren hausgemachten Kuchen!|직접 만든 케이크를 드셔 보세요!
kostenlos|무료의|Die Lieferung ist kostenlos.|배달은 무료예요.
einmalig|단 한 번의, 다시없는|Das ist eine einmalige Chance.|다시없는 기회예요.
anbieten|제공하다 (분리: bietet … an)|Wir bieten auch vegane Kuchen an.|비건 케이크도 팔아요.
zu verkaufen|팝니다|Schreibtisch zu verkaufen, fast neu.|책상 팝니다, 거의 새것.
Greifen Sie zu!|어서 잡으세요!, 놓치지 마세요|Nur heute zum halben Preis. Greifen Sie zu!|오늘만 반값. 놓치지 마세요!
Preis verhandelbar|가격 협의 가능 (약자 VB)|Sofa, 50 Euro, Preis verhandelbar.|소파 50유로, 가격 협의 가능.
Lust auf etwas haben|~이 당기다|Haben Sie Lust auf etwas Süßes?|단것이 당기세요?`,
  read: { title: '중고 장터 광고 두 편', intro: '읽기 전에: 가상의 광고예요. 관사가 없을 때와 있을 때 형용사 끝이 어떻게 다른지 살펴보세요.', lines: `Zu verkaufen: blaues Damenfahrrad in gutem Zustand.|팝니다: 상태 좋은 파란색 여성용 자전거.
Neuer Sattel und helles Licht sind dabei.|새 안장과 밝은 전조등이 있어요.
Ich habe das schöne Rad nur zwei Jahre benutzt.|이 예쁜 자전거는 2년만 탔어요.
Preis: 90 Euro, verhandelbar.|가격: 90유로, 협의 가능.
Abholung nur am kommenden Wochenende.|이번 주말에만 가져가실 수 있어요.
Zweite Anzeige: Großer Schreibtisch aus hellem Holz!|두 번째 광고: 밝은 색 나무로 만든 큰 책상!
Er hat drei tiefe Schubladen.|깊은 서랍이 세 개 있어요.
Ein kleiner Kratzer ist auf der rechten Seite.|오른쪽에 작은 흠집이 하나 있어요.
Sonst ist er wie neu.|그 밖에는 새것 같아요.
Für Studierende gibt es einen kleinen Rabatt.|학생에게는 조금 깎아 드려요.`, qs: `자전거의 가격은?|90유로, 협의 가능|19유로|90유로, 정가|무료 >> 90 Euro, verhandelbar.
자전거를 가져갈 수 있는 때는?|이번 주말|평일 저녁|아무 때나|다음 달 >> am kommenden Wochenende.
책상의 흠은?|오른쪽의 작은 흠집|서랍 하나가 없음|다리가 흔들림|색이 바램 >> Ein kleiner Kratzer.
학생이 받는 혜택은?|작은 할인|무료 배달|의자 증정|할부 >> einen kleinen Rabatt.` },
  gate: { qs: `개업 광고의 첫 줄: "신선한 커피와 직접 만든 케이크"(der Kaffee, der Kuchen)는?|Frischer Kaffee und hausgemachter Kuchen|Frische Kaffee und hausgemachte Kuchen ist|Frisches Kaffee und hausgemachtes Kuchen|Frischen Kaffee und hausgemachtem Kuchen >> 관사 없는 남성 1격은 -er예요.
"우리는 시내 최고의 아이스크림(das Eis)을 팝니다."는?|Wir verkaufen das beste Eis der Stadt.|Wir verkaufen das bester Eis der Stadt.|Wir verkaufen das besten Eis der Stadt.|Wir verkaufen das am besten Eis der Stadt. >> 정관사 뒤 중성 4격은 -e예요.
"좋은 가격의 새로운 것을 찾으세요?"에서 "새로운 것"은?|etwas Neues|etwas neues|etwas Neue|etwas Neuen >> etwas 뒤 명사화 형용사는 대문자에 -es예요.
"모든 손님이 작은 선물을 받아요."는?|Jeder Gast bekommt ein kleines Geschenk.|Jede Gast bekommt ein kleines Geschenk.|Jeder Gast bekommt ein kleine Geschenk.|Jeder Gast bekommt ein kleinen Geschenk. >> jeder는 der처럼, ein 뒤 중성은 -es예요.
"친절한 직원과 넓은 테라스가 있는(mit)"을 완성하면? mit freundlich___ Personal und groß___ Terrasse (das Personal, die Terrasse)|-em / -er|-es / -e|-en / -en|-er / -em >> 관사 없는 3격: 중성 -em, 여성 -er예요.` },
});

U.fill('de', 'S3-10', {
  gate: { qs: `회의에서 "재택근무는 편리해요. 그래도 저는 사무실이 필요해요."를 이으면?|Homeoffice ist praktisch. Trotzdem brauche ich das Büro.|Homeoffice ist praktisch. Trotzdem ich brauche das Büro.|Homeoffice ist praktisch. Obwohl brauche ich das Büro.|Homeoffice ist praktisch, trotzdem ich das Büro brauche. >> trotzdem은 앞자리라 바로 동사가 와요.
"출퇴근이 없어지긴 하지만 팀 소통이 어려워질 수 있어요."는?|Obwohl der Arbeitsweg wegfällt, kann die Kommunikation schwierig werden.|Obwohl der Arbeitsweg wegfällt, die Kommunikation kann schwierig werden.|Obwohl fällt der Arbeitsweg weg, kann die Kommunikation schwierig werden.|Trotzdem der Arbeitsweg wegfällt, kann die Kommunikation schwierig werden. >> obwohl 절은 동사 끝, 뒤에는 바로 동사예요.
동료의 말에 정중히 반대하면?|Ich verstehe das, aber da bin ich anderer Meinung.|Quatsch, das ist Unsinn!|Ich verstehe das, aber ich bin andere Meinung.|Da ich stimme nicht zu. >> anderer Meinung sein이에요.
"아직 아무도 시험해 보지 않았어요."는?|Das hat noch niemand ausprobiert.|Das hat niemand nicht ausprobiert.|Das hat noch nicht niemand ausprobiert.|Das hat schon niemand nicht ausprobiert. >> 부정어는 하나만 써요.
"비용이 줄어요. 그래서 저는 찬성해요."는?|Die Kosten sinken. Deshalb bin ich dafür.|Die Kosten sinken. Deshalb ich bin dafür.|Die Kosten sinken, weil deshalb bin ich dafür.|Die Kosten sinken. Darum dass bin ich dafür. >> deshalb 뒤에는 바로 동사예요.` },
});

U.fill('de', 'S3-11', {
  gate: { qs: `지원한 분야가 아닌 고객 응대 업무를 제안받았어요. "그 경험은 없지만 카페에서 손님을 많이 상대했어요."는?|Damit habe ich noch keine Erfahrung, aber ich hatte im Café viel Kontakt mit Gästen.|Damit habe ich noch nicht Erfahrung, aber ich hatte im Café viel Kontakt mit Gäste.|Ich habe keine Erfahrung, deshalb ich kann das nicht.|Damit ich habe keine Erfahrung, aber im Café ich hatte Gäste. >> 없는 것을 짧게 인정하고 가까운 경험을 이어요.
"강점이 무엇인가요?"에 구체적으로 답하면?|Ich bin sehr geduldig. Im Café habe ich zum Beispiel auch Beschwerden ruhig gelöst.|Ich bin sehr gut in allem.|Meine Stärke ist ich geduldig.|Ich habe keine Schwäche und keine Stärke. >> 강점 + 사례가 설득력 있어요.
"이 일에 지원한 이유는, 사람과 일하는 게 좋아서예요."는?|Ich bewerbe mich, weil ich gern mit Menschen arbeite.|Ich bewerbe mich, weil ich arbeite gern mit Menschen.|Ich bewerbe, weil ich gern mit Menschen arbeite.|Ich bewerbe mich, denn ich gern mit Menschen arbeite. >> sich bewerben은 재귀, weil 절은 동사 끝이에요.
"대학에서 경영학을 전공했어요."는?|Ich habe an der Universität Betriebswirtschaft studiert.|Ich habe an der Universität Betriebswirtschaft gestudiert.|Ich bin an der Universität Betriebswirtschaft studiert.|Ich habe an die Universität Betriebswirtschaft studiert. >> -ieren 동사는 ge- 없이, 장소는 an der예요.
마지막에 질문하기: "수습 기간은 얼마나 되나요?"|Wie lange dauert die Probezeit?|Wie lang ist die Probezeit dauern?|Wie viel dauert die Probezeit lang?|Wie lange die Probezeit dauert? >> wie lange + 동사 + 주어예요.` },
});

U.fill('de', 'S3-12', {
  read: { title: '납품 지연 메일과 회신', intro: '읽기 전에: 가상의 업무 메일 두 통이에요. 요청, 새 날짜, 맺음말을 찾아보세요.', lines: `Betreff: Lieferung Ihrer Bestellung Nr. 4821|제목: 주문 4821번 납품 건
Sehr geehrte Frau Lorenz,|로렌츠 님께,
leider können wir Ihre Bestellung nicht am zweiten Mai liefern.|유감스럽게도 5월 2일에는 주문품을 납품해 드릴 수 없습니다.
Wegen eines Problems bei unserem Zulieferer verzögert sich die Lieferung um eine Woche.|협력 업체의 문제로 납품이 일주일 늦어집니다.
Wir können Ihnen den neunten Mai anbieten.|5월 9일을 제안드립니다.
Könnten Sie uns bitte bis Freitag bestätigen, ob dieser Termin passt?|이 날짜가 괜찮은지 금요일까지 확인해 주시겠습니까?
Mit freundlichen Grüßen, Tobias Kern|토비아스 케른 드림
Sehr geehrter Herr Kern, vielen Dank für Ihre Nachricht.|케른 님, 알려 주셔서 감사합니다.
Der neunte Mai ist für uns in Ordnung.|5월 9일은 괜찮습니다.
Allerdings benötigen wir zwanzig Stühle schon früher.|다만 의자 20개는 더 일찍 필요합니다.
Wäre eine Teillieferung bis zum vierten Mai möglich?|5월 4일까지 일부만 먼저 납품이 가능할까요?
Freundliche Grüße, Sabine Lorenz|자비네 로렌츠 드림`, qs: `납품이 늦어지는 이유는?|협력 업체의 문제|파업|주문 오류|대금 미납 >> ein Problem bei unserem Zulieferer.
새로 제안한 날짜는?|5월 9일|5월 2일|5월 4일|5월 19일 >> den neunten Mai.
로렌츠가 먼저 필요하다고 한 것은?|의자 20개|책상 20개|의자 전부|견적서 >> zwanzig Stühle.
로렌츠의 답은?|새 날짜는 괜찮고 일부 선납을 요청해요|주문을 취소해요|5월 2일을 고집해요|할인을 요구해요 >> in Ordnung … Teillieferung.` },
  gate: { qs: `납품 지연 메일의 첫 인사(상대: 남자 Herr Braun)로 알맞은 것은?|Sehr geehrter Herr Braun,|Sehr geehrte Herr Braun,|Liebe Herr Braun,|Sehr geehrten Herrn Braun, >> 남성은 Sehr geehrter Herr …예요.
"새 날짜로 6월 3일을 제안합니다."는?|Als neuen Termin schlagen wir den dritten Juni vor.|Als neuen Termin schlagen wir der dritte Juni vor.|Als neuen Termin vorschlagen wir den dritten Juni.|Als neuen Termin wir schlagen den dritten Juni vor. >> vorschlagen은 분리, 날짜는 4격 den dritten이에요.
"첨부 파일을 보내 주시겠습니까?"는?|Könnten Sie mir bitte die Datei schicken?|Könnten sie mir bitte die Datei schicken?|Könnten Sie mich bitte die Datei schicken?|Könnten Sie mir bitte die Datei geschickt? >> 존칭 Sie는 대문자, 받는 쪽은 mir예요.
"불편을 드려 죄송합니다."는?|Wir bitten Sie, die Verzögerung zu entschuldigen.|Wir bitten Sie, die Verzögerung entschuldigen.|Wir bitten Ihnen, die Verzögerung zu entschuldigen.|Wir bitten Sie zu die Verzögerung entschuldigen. >> bitten + 4격, zu 부정사예요.
격식 메일의 맺음말은?|Mit freundlichen Grüßen|Mit freundliche Grüße|Tschüss und bis bald!|Mit freundlichem Grüßen >> 복수 3격이라 freundlichen Grüßen이에요.` },
});

U.fill('de', 'S3-13', {
  meet: { scene: '수업 발표를 앞두고 두 학생이 환경 주제를 정해요. 서로 du를 써요.', lines: `A: Worum geht es in deinem Vortrag?|네 발표는 무슨 내용이야?
B: Es geht um Plastikmüll in unserer Schule.|우리 학교의 플라스틱 쓰레기에 관한 거야.
A: Und warum ist das ein Problem?|그게 왜 문제인데?
B: Jeden Tag werden Hunderte Becher weggeworfen. Das führt zu sehr viel Müll.|매일 컵 수백 개가 버려져. 그래서 쓰레기가 엄청나게 생겨.
A: Was schlägst du vor?|뭘 제안할 건데?
B: Man sollte Mehrwegbecher einführen.|다회용 컵을 도입해야 해.
A: Meinst du, dass alle mitmachen?|다들 동참할 것 같아?
B: Wenn die Becher günstiger wären, würden sicher viele mitmachen.|컵이 더 싸다면 분명 많이 참여할 거야.
A: Dann erklär das am Schluss. Und zeig eine Zahl!|그럼 끝에 그걸 설명해. 그리고 수치를 하나 보여 줘!
B: Gute Idee, danke.|좋은 생각이다, 고마워.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **In meinem Vortrag geht es um Plastikmüll.** — 제 발표는 플라스틱 쓰레기에 관한 것입니다.
- **Das führt zu großen Problemen.** — 그것은 큰 문제로 이어집니다.
- **Man sollte weniger wegwerfen.** — 덜 버려야 합니다.

## 한국어와 비교
한국어 발표는 "오늘은 ~에 대해 말씀드리겠습니다"로 열고 "~때문에 ~됩니다"로 원인을 이어요. 독일어는 순서를 먼저 알려 주고, 원인과 결과를 **동사 하나 + 전치사**로 묶는 일이 많아요. 해결책은 man sollte로 부드럽게 내놓아요.

## 규칙 1: 발표의 뼈대
| 자리 | 말 | 뜻 |
| 도입 | In meinem Vortrag geht es um … | ~에 관한 발표입니다 |
| 순서 | Zuerst …, dann …, zum Schluss … | 먼저, 그다음, 마지막으로 |
| 본론 | Ich komme jetzt zum zweiten Punkt. | 두 번째로 넘어갑니다 |
| 결론 | Zusammenfassend kann man sagen, dass … | 요약하면 |
| 끝 | Vielen Dank. Haben Sie Fragen? | 질문 있으신가요? |
um 뒤는 4격이에요: Es geht um **den** Klimawandel.

## 규칙 2: 원인과 결과
| 표현 | 모양 | 예 |
| führen zu | + 3격 | Das führt zu **mehr** Müll. |
| sorgen für | + 4격 | Autos sorgen für **schlechte** Luft. |
| liegen an | + 3격 | Das liegt am **hohen** Verbrauch. |
| deshalb | 바로 동사 | Deshalb **steigt** die Temperatur. |
führen zu는 '원인 → 결과' 방향이고, liegen an은 거꾸로 결과를 먼저 말하고 원인을 대요.

## 규칙 3: 해결책 말하기
- **Man sollte** Energie sparen. 에너지를 아껴야 해요.
- **Man könnte** mehr Bäume pflanzen. 나무를 더 심을 수 있어요.
- 조동사 + 수동: Plastik **sollte vermieden werden**. 플라스틱은 피해야 해요.
- 부정사 묶음: Es wäre sinnvoll, Wasser **zu** sparen.

## 규칙 4: 현상은 수동태로
누가 하는지보다 무슨 일이 벌어지는지가 중요하면 수동태를 써요.
- Jedes Jahr **werden** viele Wälder **abgeholzt**. 해마다 많은 숲이 베어져요.
- Früher **wurde** weniger Plastik **verwendet**. 예전에는 플라스틱을 덜 썼어요.

## 자주 하는 실수
- ✗ Das führt mehr Müll. → ✓ Das führt **zu** mehr Müll.
- ✗ Es geht um dem Müll. → ✓ Es geht um **den** Müll.
- ✗ Deshalb man sollte sparen. → ✓ Deshalb **sollte man** sparen.
- ✗ In meinem Vortrag es geht um … → ✓ In meinem Vortrag **geht es** um …

## 확인 문제
?? '그것은 문제로 이어집니다'를 독일어로? :: Das führt zu Problemen.
?? '플라스틱은 피해야 한다'를 수동으로? :: Plastik sollte vermieden werden.

## 요약
| 할 일 | 말 |
| 열기 | In meinem Vortrag geht es um … |
| 원인·결과 | führt zu, liegt an, sorgt für |
| 제안 | Man sollte …, Man könnte … |
| 닫기 | Zusammenfassend …, Vielen Dank! |`,
  listen: { scene: '학교 환경 동아리의 짧은 발표.', lines: `Guten Tag, in meinem Vortrag geht es um Wasser.|안녕하세요, 제 발표는 물에 관한 것입니다.
Zuerst zeige ich das Problem, dann mögliche Lösungen.|먼저 문제를, 그다음 가능한 해결책을 보여 드리겠습니다.
In Deutschland verbraucht jede Person sehr viel Wasser am Tag.|독일에서는 한 사람이 하루에 물을 아주 많이 씁니다.
Ein großer Teil davon wird beim Duschen und in der Toilette verbraucht.|그중 큰 부분이 샤워와 변기에서 쓰입니다.
Im Sommer führt die Trockenheit in vielen Regionen zu Problemen.|여름에는 가뭄이 여러 지역에서 문제를 일으킵니다.
Was kann man tun?|무엇을 할 수 있을까요?
Man sollte kürzer duschen.|샤워를 짧게 해야 합니다.
Außerdem könnte Regenwasser für den Garten gesammelt werden.|그리고 빗물을 모아 정원에 쓸 수 있습니다.
Zusammenfassend kann man sagen, dass jeder etwas tun kann.|요약하면 누구나 할 수 있는 일이 있습니다.
Vielen Dank. Haben Sie Fragen?|감사합니다. 질문 있으신가요?`, qs: `발표의 주제는?|물|플라스틱|전기|숲 >> geht es um Wasser.
물이 많이 쓰이는 곳은?|샤워와 변기|정원과 세차|요리와 청소|공장 >> beim Duschen und in der Toilette.
정원에 쓰자고 한 것은?|빗물|강물|샤워한 물|생수 >> Regenwasser.
결론은?|누구나 할 수 있는 일이 있다|정부만 해결할 수 있다|문제는 거의 없다|여름에는 샤워를 금지해야 한다 >> jeder kann etwas tun.` },
  read: { title: '학교 신문: 컵 하나가 바꾸는 것', intro: '읽기 전에: 가상의 기사예요. 원인·결과 표현과 해결책을 찾아보세요.', lines: `An unserer Schule werden jeden Tag etwa dreihundert Pappbecher weggeworfen.|우리 학교에서는 매일 약 300개의 종이컵이 버려져요.
Viele denken, dass Pappe kein Problem ist.|많은 사람이 종이는 괜찮다고 생각해요.
Aber die Becher haben innen eine Schicht aus Plastik.|하지만 컵 안쪽에는 플라스틱 막이 있어요.
Deshalb kann man sie schwer recyceln.|그래서 재활용하기가 어려워요.
Außerdem werden für die Herstellung viel Wasser und Energie verbraucht.|또한 만드는 데 물과 에너지가 많이 들어요.
Eine Lösung wäre ein Becher, den man oft benutzen kann.|해결책 하나는 여러 번 쓸 수 있는 컵이에요.
Die Schülervertretung schlägt vor, in der Mensa ein Pfand einzuführen.|학생회는 구내식당에 보증금 제도를 도입하자고 제안해요.
Wer seinen Becher zurückbringt, bekommt das Geld wieder.|컵을 돌려주면 돈을 돌려받아요.
So könnte der Müll deutlich sinken.|그러면 쓰레기가 눈에 띄게 줄 수 있어요.
Entscheidend ist, dass alle mitmachen.|중요한 것은 모두가 동참하는 거예요.`, qs: `하루에 버려지는 컵은?|약 300개|약 30개|약 3000개|약 13개 >> etwa dreihundert.
종이컵의 재활용이 어려운 이유는?|안쪽의 플라스틱 막|색깔|크기|음식 냄새 >> eine Schicht aus Plastik.
학생회의 제안은?|보증금 제도|컵 판매 금지|물 요금 인상|식당 폐쇄 >> ein Pfand einführen.
기사에서 중요하다고 한 것은?|모두의 동참|새 쓰레기통|컵의 디자인|가격 인상 >> dass alle mitmachen.` },
  gate: { qs: `일회용품 줄이기 발표를 여는 말로 알맞은 것은?|In meinem Vortrag geht es um Einwegbecher an unserer Schule.|In meinem Vortrag es geht um Einwegbecher an unserer Schule.|In meinem Vortrag geht es über Einwegbecher an unsere Schule.|In mein Vortrag geht es um Einwegbecher an unserer Schule. >> es geht um + 4격, 동사는 둘째 자리예요.
"일회용품은 많은 쓰레기로 이어집니다."는?|Einwegprodukte führen zu viel Müll.|Einwegprodukte führen viel Müll.|Einwegprodukte führt zu viel Müll.|Einwegprodukte führen für viel Müll. >> führen zu + 3격, 복수 주어는 führen이에요.
"종이컵 대신 머그를 써야 합니다."는?|Man sollte statt Pappbechern Tassen benutzen.|Man sollte statt Pappbechern Tassen zu benutzen.|Man sollten statt Pappbechern Tassen benutzen.|Man sollte benutzen statt Pappbechern Tassen. >> man sollte + 원형이 끝이에요.
"이미 여러 학교에서 시도되었어요."는?|Das wurde schon an mehreren Schulen ausprobiert.|Das wurde schon an mehreren Schulen ausprobieren.|Das hat schon an mehreren Schulen ausprobiert worden.|Das wurde schon an mehrere Schulen ausgeprobiert. >> 과거 수동은 wurde + 분사예요.
발표를 마무리하는 말은?|Zusammenfassend kann man sagen, dass wir leicht Müll sparen können.|Zusammenfassend man kann sagen, dass wir leicht Müll sparen können.|Zum Anfang kann man sagen, dass wir leicht Müll können sparen.|Zusammenfassend kann man sagen, dass wir können leicht Müll sparen. >> 앞자리 뒤에 동사, dass 절은 동사 끝이에요.` },
});

U.fill('de', 'S3-14', {
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Einerseits ist das Handy praktisch, andererseits lenkt es ab.** — 편리한 한편 집중을 흐려요.
- **Ich bin dagegen, dass man Handys verbietet.** — 휴대전화를 금지하는 데 반대해요.
- **Das mag sein, aber …** — 그럴지도 모르지만요.

## 한국어와 비교
한국어 토론은 "~긴 한데"로 한 문장 안에서 양보와 반대를 이어요. 독일어는 **짝을 이루는 말**로 틀을 먼저 보여 줘요. 그리고 짝의 자리에 따라 동사 위치가 달라져서, 뜻보다 어순을 먼저 챙겨야 해요.

## 규칙 1: 양쪽을 보여 주는 짝
| 짝 | 어순 | 예 |
| einerseits … andererseits | 둘 다 앞자리면 바로 동사 | Einerseits spart man Zeit, andererseits verliert man sie. |
| zwar … aber | zwar는 동사 뒤, aber는 0번 자리 | Das ist zwar bequem, aber es ist teuer. |
| nicht nur … sondern auch | 고치지 않고 더해요 | Nicht nur Kinder, sondern auch Eltern sind oft online. |
| entweder … oder | 둘 중 하나 | Entweder legst du es weg, oder ich gehe. |

## 규칙 2: 찬반을 dass 절로
- Ich bin **dafür, dass** die Schule Handys **verbietet**.
- Ich bin **dagegen, dass** alles verboten **wird**.
- Ich halte es **für** richtig, klare Regeln **zu** haben.
dafür·dagegen 뒤에 내용이 오면 dass 절로 풀고 동사는 끝에 둬요. 주어가 따로 없으면 zu 부정사를 써요.

## 규칙 3: 반론 받기
| 말 | 세기 |
| Das stimmt, aber … | 인정 뒤 반대 |
| Das mag sein, trotzdem … | 반쯤 인정 (trotzdem 뒤 바로 동사) |
| Da muss ich widersprechen. | 분명한 반대 |
| Darf ich kurz etwas dazu sagen? | 끼어들기 |
| Lassen Sie mich bitte ausreden. | 말을 마치게 해 달라는 요청 |

## 규칙 4: 진행자의 말
- **Was meinen Sie dazu?** 어떻게 생각하세요?
- **Könnten Sie das genauer erklären?** 더 자세히 설명해 주시겠어요?
- **Fassen wir kurz zusammen.** 잠깐 정리합시다.

## 자주 하는 실수
- ✗ Einerseits das Handy ist praktisch. → ✓ Einerseits **ist das Handy** praktisch.
- ✗ Ich bin dafür, dass man sollte verbieten. → ✓ …, dass man es **verbieten sollte**.
- ✗ aktuell을 '실제로'라는 뜻으로 쓰기 → ✓ aktuell은 '현재의', '실제로'는 **tatsächlich**예요.
- ✗ eventuell을 '결국'으로 쓰기 → ✓ eventuell은 '어쩌면', '결국'은 **schließlich**예요.

## 확인 문제
?? '비싸긴 하지만 좋아요'를 zwar로? :: Es ist zwar teuer, aber gut.
?? '금지하는 데 찬성해요'를 dafür로? :: Ich bin dafür, dass man es verbietet.

## 요약
| 할 일 | 말 |
| 양면 | einerseits … andererseits, zwar … aber |
| 입장 | Ich bin dafür/dagegen, dass … |
| 반론 | Das mag sein, trotzdem … |
| 정리 | Fassen wir zusammen. |`,
  listen: { scene: '라디오 토론. 진행자와 두 사람이 학교의 휴대전화 금지를 이야기해요. 서로 Sie를 써요.', lines: `Herzlich willkommen! Heute fragen wir: Sollen Handys in der Schule verboten werden?|환영합니다! 오늘의 질문입니다. 학교에서 휴대전화를 금지해야 할까요?
Frau Neumann, Sie sind Lehrerin. Was meinen Sie?|노이만 선생님, 교사이시죠. 어떻게 보세요?
Ich bin für ein Verbot, weil die Kinder sich sonst nicht konzentrieren.|저는 금지에 찬성해요. 안 그러면 아이들이 집중을 못 하거든요.
In den Pausen reden sie kaum noch miteinander.|쉬는 시간에도 서로 거의 말을 안 해요.
Herr Yilmaz, Sie sind Vater von zwei Kindern.|일마즈 씨는 두 아이의 아버지시죠.
Ich verstehe das, aber mein Sohn muss mich erreichen können.|이해는 합니다만, 제 아들은 저와 연락이 돼야 해요.
Außerdem sollten Kinder lernen, mit Medien umzugehen.|그리고 아이들은 매체를 다루는 법을 배워야 합니다.
Das mag sein, trotzdem reicht das Telefon im Sekretariat.|그럴 수 있지만, 그래도 행정실 전화면 충분해요.
Wäre ein Verbot nur im Unterricht ein Kompromiss?|수업 시간에만 금지하는 건 타협안이 될까요?
Damit könnte ich leben.|그 정도면 받아들일 수 있어요.`, qs: `선생님이 금지에 찬성하는 이유는?|집중을 못 해서|요금이 비싸서|분실이 잦아서|부모가 요청해서 >> weil die Kinder sich sonst nicht konzentrieren.
아버지의 걱정은?|아들과 연락이 안 되는 것|성적|시력|비용 >> mein Sohn muss mich erreichen können.
선생님이 대안으로 든 것은?|행정실 전화|공중전화|편지|컴퓨터실 >> das Telefon im Sekretariat.
진행자가 낸 타협안은?|수업 시간에만 금지|쉬는 시간에만 금지|저학년만 금지|금지하지 않기 >> nur im Unterricht.` },
  read: { title: '블로그: 화면 없는 일주일', intro: '읽기 전에: 가상의 체험 글이에요. einerseits·zwar처럼 양쪽을 보여 주는 말을 찾아보세요.', lines: `Eine Woche lang habe ich keine sozialen Medien benutzt.|일주일 동안 소셜 미디어를 쓰지 않았어요.
Am Anfang war das zwar schwer, aber auch interessant.|처음에는 힘들었지만 흥미롭기도 했어요.
Ständig wollte ich nach meinem Handy greifen.|자꾸만 휴대전화에 손이 갔어요.
Nach drei Tagen habe ich besser geschlafen.|사흘이 지나자 잠을 더 잘 잤어요.
Einerseits hatte ich mehr Zeit zum Lesen.|한편으로는 책 읽을 시간이 늘었어요.
Andererseits habe ich eine Einladung verpasst.|다른 한편으로는 초대를 하나 놓쳤어요.
Meine Freunde schreiben nämlich fast alles in eine Gruppe.|친구들은 거의 모든 걸 단체 대화방에 올리거든요.
Ich glaube also nicht, dass ein Verzicht die Lösung ist.|그래서 아예 끊는 게 답이라고는 생각하지 않아요.
Besser sind feste Zeiten ohne Bildschirm.|화면 없는 시간을 정해 두는 편이 나아요.
Seitdem lege ich das Handy abends um neun weg.|그 뒤로는 저녁 9시면 휴대전화를 치워요.`, qs: `사흘 뒤 달라진 것은?|잠을 더 잘 잠|성적이 오름|친구가 늘어남|운동을 시작함 >> besser geschlafen.
놓친 것은?|초대|시험|소포|영화 >> eine Einladung verpasst.
글쓴이의 결론은?|화면 없는 시간을 정하기|소셜 미디어를 영원히 끊기|휴대전화를 팔기|단체방을 더 만들기 >> feste Zeiten ohne Bildschirm.
지금은 몇 시에 휴대전화를 치우나요?|저녁 9시|저녁 7시|밤 11시|오전 9시 >> abends um neun.` },
  gate: { qs: `토론에서 "한편으론 편리하고, 다른 한편으론 수업을 방해해요."는?|Einerseits sind Handys praktisch, andererseits stören sie den Unterricht.|Einerseits Handys sind praktisch, andererseits sie stören den Unterricht.|Einerseits sind Handys praktisch, andererseits sie stören den Unterricht.|Einerseits Handys sind praktisch, andererseits stören sie den Unterricht. >> 두 말 모두 앞자리라 바로 동사예요.
"저는 금지에 반대해요."는?|Ich bin gegen ein Verbot.|Ich bin gegen einem Verbot.|Ich bin dagegen ein Verbot.|Ich habe gegen ein Verbot. >> gegen + 4격, 동사는 sein이에요.
"수업 중에만 끄면 된다고 생각해요."는?|Ich finde, dass man sie nur im Unterricht ausschalten sollte.|Ich finde, dass man sie nur im Unterricht sollte ausschalten.|Ich finde, dass man sollte sie nur im Unterricht ausschalten.|Ich finde, dass sie man nur im Unterricht ausschalten sollten. >> dass 절의 끝은 부정사 + 조동사예요.
상대 주장을 인정하면서 반박하면?|Das mag sein, trotzdem sehe ich das anders.|Das mag sein, trotzdem ich sehe das anders.|Das ist Quatsch, du hast keine Ahnung.|Das mag sein, obwohl sehe ich das anders. >> trotzdem 뒤에는 바로 동사예요.
"최신 통계"를 말할 때 맞는 것은?|die aktuellen Zahlen|die eventuellen Zahlen|die sensiblen Zahlen|die braven Zahlen >> aktuell은 '현재의, 최신의'예요.` },
});

U.fill('de', 'S3-15', {
  meet: { scene: '금요일 저녁, 친구를 축제에 가자고 꾀어요. 서로 du를 써요.', lines: `A: Komm doch heute Abend mit zum Stadtfest!|오늘 저녁 시 축제에 같이 가자니까!
B: Ach, ich weiß nicht. Ich bin so müde.|음, 모르겠어. 너무 피곤해.
A: Komm schon! Du warst die ganze Woche zu Hause.|에이, 가자! 일주일 내내 집에만 있었잖아.
B: Was gibt es denn da?|거기 뭐가 있는데?
A: Musik, Essen, alles. Schau mal, hier ist das Programm.|음악, 먹을거리, 다 있어. 이것 좀 봐, 프로그램이야.
B: Die Band kenne ich ja! Die ist eigentlich ganz gut.|이 밴드 나 알아! 사실 꽤 괜찮아.
A: Siehst du. Das wird bestimmt schön.|거봐. 분명 재미있을 거야.
B: Aber um elf gehe ich nach Hause, okay?|그래도 11시에는 집에 갈 거야, 알았지?
A: Na gut, dann ist das halt so.|그래, 뭐 어쩔 수 없지.` },
  listen: { scene: '친구가 남긴 음성 메시지. 말투에 담긴 태도를 들어 보세요.', lines: `Hey, ich bin's. Sag mal, wo steckst du denn?|야, 나야. 근데 너 대체 어디 있는 거야?
Wir wollten uns doch um sieben treffen!|7시에 만나기로 했잖아!
Na ja, du hast wohl den Bus verpasst.|뭐, 아마 버스를 놓쳤나 보지.
Das passiert halt manchmal.|그럴 때도 있지, 뭐.
Ich habe schon mal die Karten gekauft.|표는 일단 내가 사 뒀어.
Die waren ja gar nicht so teuer.|생각보다 별로 안 비쌌어.
Komm einfach ins Foyer, ich warte da.|그냥 로비로 와, 거기서 기다릴게.
Aber lass dir ruhig Zeit, es fängt erst um halb acht an.|그래도 천천히 와, 7시 반에야 시작해.
Ruf mich bitte mal zurück, ja?|전화 한번 줘, 응?`, qs: `두 사람은 몇 시에 만나기로 했나요?|7시|8시|5시|9시 >> um sieben treffen.
"du hast wohl den Bus verpasst"의 wohl은?|추측|명령|확신에 찬 비난|거절 >> wohl은 '아마'예요.
"Das passiert halt"의 태도는?|어쩔 수 없다는 받아들임|크게 화냄|놀람|의심 >> halt는 체념·수용이에요.
어디에서 기다린다고 했나요?|로비|버스 정류장|카페|집 >> ins Foyer.` },
  read: { title: '친구 셋의 단체 채팅', intro: '읽기 전에: 가상의 채팅이에요. doch·mal·ja·halt가 어떤 태도를 더하는지 살펴보세요.', lines: `Mira: Wer kommt denn morgen zum Grillen?|미라: 내일 바비큐에 누가 올 거야?
Tom: Ich komme, ist doch klar!|톰: 나 가, 당연하잖아!
Lena: Ich muss leider arbeiten.|레나: 난 아쉽게도 일해야 해.
Mira: Ach komm, frag doch mal deinen Chef!|미라: 에이, 팀장님한테 한번 물어봐!
Lena: Das geht nicht, wir sind halt nur zu zweit.|레나: 안 돼, 우리가 둘뿐이라 어쩔 수 없어.
Tom: Du kannst ja später noch vorbeikommen.|톰: 나중에 들러도 되잖아.
Lena: Stimmt, das ist eigentlich eine gute Idee.|레나: 맞네, 그거 사실 좋은 생각이다.
Mira: Bring bloß deinen Hunger mit!|미라: 배는 꼭 비우고 와!
Tom: Und vergiss ja nicht den Salat!|톰: 그리고 샐러드 잊으면 절대 안 돼!
Lena: Schon gut, ich mach's.|레나: 알았어, 알았어, 할게.`, qs: `레나가 처음에 못 온다고 한 이유는?|일해야 해서|아파서|여행 가서|샐러드가 없어서 >> Ich muss leider arbeiten.
"ist doch klar"의 뜻은?|당연하잖아|잘 모르겠어|그럴 리가|아마도 >> doch로 당연함을 강조해요.
"vergiss ja nicht"의 ja는?|강한 당부|동의의 대답|놀람|추측 >> 명령문의 ja는 '절대' 하는 경고예요.
톰의 제안은?|나중에 들르기|팀장 바꾸기|날짜 옮기기|오지 않기 >> später noch vorbeikommen.` },
  gate: { qs: `친구가 "Du kommst ja doch mit!"라고 놀란 듯 말했어요. 알맞은 응대는?|Ja, ich hab's mir anders überlegt.|Nein, ich heiße anders.|Ja, ich bin doch kein Schirm.|Danke, gleichfalls. >> ja로 뜻밖임을 드러냈으니 마음이 바뀌었다고 답해요.
친구가 한숨 쉬며 "Dann nehmen wir halt das Rad."라고 했어요. 어떤 태도인가요?|달리 방법이 없으니 받아들여요|신이 나서 강력히 추천해요|몹시 화를 내요|의심하며 따져요 >> halt는 '어쩔 수 없지'예요.
질문을 부드럽고 관심 있게 만들면?|Wie heißt du denn?|Wie heißt du halt?|Wie heißt du bloß!|Wie heißt du ja? >> 질문의 denn은 관심을 더해요.
망설이는 친구에게 부담 없이 권하면?|Probier doch mal!|Probier halt ja nicht!|Du probierst wohl mal doch?|Probier bloß nicht! >> doch mal은 부드러운 권유예요.
"Pass bloß auf!"는?|정말 조심해(경고)|조심 안 해도 돼|그냥 한번 해 봐|아마 조심할 거야 >> bloß는 경고를 세게 해요.` },
});

U.fill('de', 'S3-16', {
  meet: { scene: '오스트리아의 작은 빵집. 점원이 줄여서 말해요. 손님은 되물어요. 서로 Sie를 써요.', lines: `A: Grüß Gott! Na, was hätt'n S' denn gern?|안녕하세요! 자, 뭘 드릴까요?
B: Grüß Gott. Entschuldigung, wie meinen Sie das?|안녕하세요. 죄송해요, 무슨 말씀이세요?
A: Was Sie gern hätten, mein ich.|뭘 원하시냐는 말이에요.
B: Ach so. Zwei Semmeln, bitte.|아, 네. 작은 빵 두 개 주세요.
A: Gern. Sonst noch was? Ein Apfelstrudel mit Schlag?|네. 더 필요한 건요? 생크림 얹은 사과 슈트루델은요?
B: Hab ich richtig verstanden, mit Sahne? Dann gern.|제가 제대로 들은 거죠, 생크림이요? 그럼 좋아요.
A: Genau. Wollen S' a Sackerl dazu?|맞아요. 봉투도 드릴까요?
B: Was heißt „Sackerl“? Eine Tüte?|"Sackerl"이 뭐예요? 봉투요?
A: Richtig! Das macht sechs Euro zwanzig. Baba!|맞아요! 6유로 20센트예요. 안녕히 가세요!` },
  sound: { note: `## 구어에서는 소리가 줄어요
빠른 말에서는 약한 소리 **e**가 빠지고 두 낱말이 붙어요. 한국어 화자는 사전 모양 그대로 들으려 해서 놓치기 쉬워요.
- **ich habe → ich hab** [이히 합]
- **hast du → haste** [하스테]: du가 '테'처럼 약해져요.
- **gibt es → gibt's** [깁츠]
- **ein/eine → 'n/'ne** [응/네]: 앞말에 달라붙어요.
- **nicht → nich** (북부 입말), **net** (남부·오스트리아)

## 어미 -en이 흐려질 때
haben은 [함], kommen은 [콤]처럼 들려요. 어미를 또박또박 기대하면 못 알아들어요. 강세가 있는 **낱말의 첫 덩어리**를 붙잡으세요.

## 지역 억양
오스트리아와 남부 독일에서는 어말 r과 모음이 부드럽고, 끝을 올렸다 내리는 가락이 있어요. S'는 Sie가 줄어든 것이고 a는 ein이에요: Wollen S' a Sackerl? 따라 말할 때는 표준 발음으로 충분해요. 알아듣는 것이 먼저예요.

## 연습
아래 문장을 먼저 표준 모양으로 천천히 말하고, 그다음 붙여서 빠르게 말해 보세요. 빨라져도 강세가 있는 말은 길게 남겨요.`, lines: `Ich hab keine Zeit.|시간 없어.
Haste mal 'nen Stift?|펜 좀 있어?
Gibt's noch Brot?|빵 아직 있어?
Wie geht's denn so?|요즘 어때?
Ich komm gleich.|금방 갈게.
Das ist mir egal, weißte.|그건 상관없어, 있잖아.
Wollen S' a Sackerl?|봉투 드릴까요?
Schau'n wir mal.|어디 보자.` },
  listen: { scene: '빈의 전차 정류장과 시장에서 들리는 안내. 오스트리아식 말이 섞여 있어요.', lines: `Grüß Gott, liebe Kundinnen und Kunden!|안녕하세요, 손님 여러분!
Heuer gibt's bei uns wieder die ersten Marillen.|올해도 첫 살구가 들어왔어요.
Ein Kilo kostet heute nur vier Euro.|오늘은 1킬로에 4유로밖에 안 해요.
Erdäpfel und Paradeiser finden S' gleich links.|감자와 토마토는 바로 왼쪽에 있어요.
Bitte nehmen S' Ihr eigenes Sackerl mit.|장바구니는 직접 가져와 주세요.
An der Kassa können S' auch mit Karte zahlen.|계산대에서는 카드로도 낼 수 있어요.
Heut sperren wir schon um sechs zu.|오늘은 6시에 벌써 문을 닫아요.
Am Samstag haben wir bis eins offen.|토요일에는 1시까지 열어요.
Danke und auf Wiederschauen!|감사합니다, 안녕히 가세요!`, qs: `"heuer"의 뜻은?|올해|오늘|어제|내일 >> heuer는 오스트리아·남부에서 '올해'예요.
오늘 살구 1킬로 가격은?|4유로|14유로|6유로|1유로 >> nur vier Euro.
오늘 문 닫는 시각은?|6시|1시|4시|7시 >> um sechs zu.
손님에게 가져오라고 한 것은?|장바구니|신분증|현금|병 >> Ihr eigenes Sackerl.` },
  read: { title: '말과 글: 음성 메시지를 받아 적기', intro: '읽기 전에: 가상의 음성 메시지를 그대로 적은 글과, 표준으로 다시 쓴 글이에요. 두 모양을 비교해 보세요.', lines: `Hi, du, ich bin's.|야, 나야.
Ich kann heut net kommen, weil ich hab noch Arbeit.|오늘 못 가, 아직 일이 있어서.
Haste vielleicht morgen Zeit?|내일은 혹시 시간 있어?
Ich bring 'ne Pizza mit.|피자 하나 가져갈게.
Und sag der Anna Servus von mir.|안나한테 내 안부 전해 줘.
So sieht derselbe Text in der Schrift aus:|같은 내용을 글로 쓰면 이래요.
Hallo, ich bin es.|안녕, 나야.
Ich kann heute nicht kommen, weil ich noch Arbeit habe.|오늘은 아직 일이 있어서 갈 수 없어.
Hast du vielleicht morgen Zeit?|내일 혹시 시간 있어?
Ich bringe eine Pizza mit.|피자를 하나 가져갈게.
Und grüß bitte Anna von mir.|그리고 안나에게 안부 전해 줘.`, qs: `말에서 "weil ich hab noch Arbeit"를 글로 고치면?|weil ich noch Arbeit habe|weil ich habe noch Arbeit|weil habe ich noch Arbeit|weil noch Arbeit ich habe >> 글에서는 weil 절의 동사가 끝이에요.
"net"의 표준 모양은?|nicht|nett|nie|nur >> 남부·오스트리아의 net은 nicht예요.
오늘 못 오는 이유는?|일이 남아서|아파서|버스가 없어서|피자를 사러 가서 >> noch Arbeit.
"Servus"는 여기에서?|안부 인사|피자 이름|사과|작별 거절 >> 안나에게 인사를 전해 달라는 말이에요.` },
  gate: { qs: `빈의 가게 문에 "Servus! Heut sperr ma um zwölf zu. Kommen S' morgen wieder!"라고 녹음이 나와요. 어떻게 해야 하나요?|내일 다시 와요|12시 이후에 다시 와요|지금 2시까지 기다려요|전화로 주문해요 >> 오늘 12시에 닫으니 morgen wieder, 내일 다시 오라는 말이에요.
"Grüß Gott"는?|오스트리아·남부의 정중한 인사|종교 행사 초대|작별할 때만 쓰는 말|화났을 때 하는 말 >> 낮 인사 Guten Tag에 해당해요.
안내에서 "Im Jänner haben wir Urlaub."이라고 했어요. 언제 쉬나요?|1월|6월|7월|12월 >> Jänner는 오스트리아의 Januar예요.
못 알아들었을 때 정중하게 확인하면?|Hab ich richtig verstanden, dass Sie um zwölf zumachen?|Was? Red normal!|Ich verstehe nicht richtig Sie machen zu um zwölf.|Hab ich richtig verstanden, dass Sie machen um zwölf zu? >> dass 절의 동사는 끝이에요.
"Wollen S' a Sackerl?"을 표준으로 바꾸면?|Wollen Sie eine Tüte?|Wollen sie ein Sack Erdäpfel?|Willst du ein Stück?|Wollen Sie an die Kassa? >> S'는 Sie, a Sackerl은 eine Tüte예요.` },
});
