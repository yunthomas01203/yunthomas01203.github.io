// de S5 — 새로 쓴 부분 (need + gate)
U.fill('de', 'S5-01', {
  meet: { scene: '편집부에서 현장 기자가 데스크에게 취재 내용을 보고해요. 서로 du를 써요.', lines: `A: Was hat die Bürgermeisterin zum Brand im Rathauskeller gesagt?|시청 지하 화재에 대해 시장이 뭐라고 했어?
B: Sie erklärte, die Lage sei inzwischen unter Kontrolle.|상황은 이제 통제되고 있다고 밝혔어.
A: Gibt es Verletzte?|다친 사람은?
B: Laut Feuerwehr nicht. Ein Sprecher sagte, alle Beschäftigten hätten das Gebäude rechtzeitig verlassen.|소방 당국에 따르면 없대. 대변인은 직원 모두가 제때 건물을 빠져나왔다고 했어.
A: Und die Ursache?|원인은?
B: Die sei noch völlig offen. Man könne einen technischen Defekt aber nicht ausschließen.|아직 전혀 밝혀지지 않았대. 다만 기술 결함을 배제할 수 없다고.
A: Hat sonst jemand etwas beigetragen?|그 밖에 보탠 사람은?
B: Ein Anwohner behauptet, es habe schon am Vortag nach Rauch gerochen.|한 주민은 전날에도 연기 냄새가 났다고 주장해.
A: Das übernehmen wir nur mit Vorbehalt. Frag bei der Stadt nach, ob sie davon wisse.|그건 유보를 달고만 쓰자. 시에 그걸 알고 있는지 확인해.
B: Schon geschehen. Die Pressestelle meint, man werde dem Hinweis nachgehen.|이미 했어. 공보실은 그 제보를 확인해 보겠다고 해.` },
  listen: { scene: '라디오 지역 뉴스. 누구의 말인지 구별하며 들어요.', lines: `Nach dem Sturm in der Nacht sind weite Teile der Innenstadt wieder zugänglich.|밤사이 폭풍 이후 도심 대부분은 다시 통행이 가능합니다.
Der Sprecher der Stadtwerke erklärte, rund zweitausend Haushalte seien zeitweise ohne Strom gewesen.|도시 공공사업소 대변인은 약 2천 가구가 한때 정전됐다고 밝혔습니다.
Inzwischen habe man die meisten Leitungen repariert.|지금은 대부분의 선로를 복구했다고 합니다.
Die Polizei teilte mit, es seien keine Menschen ernsthaft verletzt worden.|경찰은 중상자가 없다고 전했습니다.
Die Leiterin des Zoos sagte, die Tiere hätten den Sturm gut überstanden.|동물원장은 동물들이 폭풍을 잘 넘겼다고 말했습니다.
Ein Händler am Markt hingegen klagte, die Stadt habe viel zu spät gewarnt.|반면 시장의 한 상인은 시의 경보가 너무 늦었다고 불만을 토로했습니다.
Die Verwaltung wies diesen Vorwurf zurück.|시 당국은 이 비난을 부인했습니다.
Man werde den Ablauf dennoch prüfen.|그래도 경위는 점검하겠다고 합니다.`, qs: `정전 가구 수를 밝힌 사람은?|도시 공공사업소 대변인|경찰|동물원장|상인 >> Der Sprecher der Stadtwerke erklärte.
경보가 늦었다고 한 사람은?|시장의 상인|시 당국|경찰|동물원장 >> Ein Händler am Markt klagte.
시 당국의 태도는?|비난을 부인하되 경위는 점검하겠다|비난을 인정하고 사과했다|아무 말도 하지 않았다|경찰에 책임을 돌렸다 >> wies den Vorwurf zurück … dennoch prüfen.
"die Tiere hätten den Sturm gut überstanden"에서 hätten을 쓴 까닭은?|1식 haben이 직설법과 같아 2식으로 대신해서|실제로는 일어나지 않아서|과거의 후회라서|공손한 부탁이라서 >> sie haben은 직설법과 같아 hätten으로 바꿔요.` },
  gate: { qs: `속보: 대변인 말 "Wir prüfen den Vorfall."을 간접화법으로?|Der Sprecher sagte, man prüfe den Vorfall.|Der Sprecher sagte, man prüft worden den Vorfall.|Der Sprecher sagte, man prüfen den Vorfall.|Der Sprecher sagte, man sei den Vorfall prüfen. >> man의 1식은 prüfe예요.
"Die Züge sind ausgefallen."을 전하면?|Die Bahn teilte mit, die Züge seien ausgefallen.|Die Bahn teilte mit, die Züge sei ausgefallen.|Die Bahn teilte mit, die Züge wäret ausgefallen.|Die Bahn teilte mit, die Züge haben ausgefallen sein. >> 복수 sein의 1식은 seien이에요.
"Ich habe nichts gewusst."(장관)를 전하면?|Der Minister erklärte, er habe nichts gewusst.|Der Minister erklärte, er hat nichts gewusst habe.|Der Minister erklärte, er habe nichts wissen.|Der Minister erklärte, ich habe nichts gewusst. >> 인칭을 er로 바꾸고 habe + 분사예요.
아직 확인되지 않은 주장을 쓸 때 알맞은 것은?|Nach Angaben eines Zeugen soll der Wagen zu schnell gefahren sein.|Der Wagen ist bewiesenermaßen zu schnell gefahren, sagt irgendwer.|Ein Zeuge weiß: Schuld ist der Fahrer.|Der Wagen soll gefahren zu schnell sein haben. >> sollen은 '…라고 한다'는 전언을 나타내요.
발언 주체가 둘일 때 구별이 가장 분명한 것은?|Die Firma erklärte, sie sei zahlungsfähig. Die Gewerkschaft hingegen befürchtet, Stellen seien in Gefahr.|Sie ist zahlungsfähig und Stellen sind in Gefahr.|Man sagt, es sei so und auch anders.|Die Firma und die Gewerkschaft, alles sei gesagt. >> 주어와 인용 동사를 따로 밝히고 hingegen으로 대비해요.` },
});

U.fill('de', 'S5-02', {
  meet: { scene: '사무실 휴게실에서 두 동료가 신문 머리기사를 함께 읽어요. 서로 du를 써요.', lines: `A: „Die vom Stadtrat nach monatelangem Streit beschlossene Parkgebühr“ – ich verliere da den Faden.|"시의회가 몇 달 다툼 끝에 결정한 주차 요금"이라. 읽다가 맥을 놓치겠어.
B: Lies von hinten: Es geht um die Parkgebühr. Und zwar um die Gebühr, die beschlossen wurde.|뒤부터 읽어. 주차 요금 얘기야. 그것도 결정된 요금.
A: Von wem?|누가?
B: Vom Stadtrat, nach monatelangem Streit. Alles steht zwischen Artikel und Nomen.|시의회가, 몇 달 다툼 끝에. 전부 관사와 명사 사이에 들어 있어.
A: Und hier: „die noch zu klärenden Fragen“?|그럼 여기 "die noch zu klärenden Fragen"은?
B: Das sind die Fragen, die noch geklärt werden müssen.|아직 풀어야 하는 질문들이지.
A: Aha. „Die protestierenden Händler“ ist einfacher.|아하. "시위하는 상인들"은 더 쉽네.
B: Genau, das sind Händler, die gerade protestieren.|맞아, 지금 시위 중인 상인들.
A: Warum schreibt man das nicht gleich so?|왜 처음부터 그렇게 안 써?
B: Zeitungen sparen Platz. Laut vorlesen würde das niemand freiwillig.|신문은 지면을 아끼거든. 소리 내어 읽고 싶은 사람은 없겠지.` },
  read: { title: '기사: 다시 문 여는 시립 수영장', intro: '읽기 전에: 가상의 기사예요. 분사 수식어가 나오면 관사와 명사를 먼저 짝지어 보세요.', lines: `Das seit drei Jahren geschlossene Stadtbad öffnet im Juni wieder.|3년째 닫혀 있던 시립 수영장이 6월에 다시 문을 연다.
Die aufwendig sanierte Halle erhält eine energiesparende Heizung.|대대적으로 보수한 실내관에는 에너지를 아끼는 난방이 들어선다.
Die ursprünglich veranschlagten Kosten wurden deutlich überschritten.|당초 책정한 비용은 크게 초과됐다.
Der für den Bau zuständige Dezernent spricht dennoch von einem Erfolg.|그럼에도 건설 담당 부서장은 성공이라고 말한다.
Kritik kommt von den in der Nähe wohnenden Familien.|비판은 인근에 사는 가족들에게서 나온다.
Die angekündigten Eintrittspreise seien zu hoch.|예고된 입장료가 너무 비싸다는 것이다.
Eine von zweitausend Menschen unterschriebene Petition liegt bereits vor.|2천 명이 서명한 청원이 이미 접수돼 있다.
Die noch offenen Fragen sollen in der kommenden Sitzung geklärt werden.|남은 문제는 다음 회의에서 정리한다고 한다.`, qs: `수영장은 얼마 동안 닫혀 있었나요?|3년|6개월|2년|10년 >> seit drei Jahren geschlossene.
"die angekündigten Eintrittspreise"를 풀면?|예고된 입장료|입장료를 예고하는 사람|예고할 입장료가 없음|입장료가 내린다는 발표 >> 과거분사는 '예고된'이에요.
청원에 서명한 사람 수는?|2천 명|2백 명|2만 명|3천 명 >> Eine von zweitausend Menschen unterschriebene Petition.
비판하는 쪽은?|인근 가족들|담당 부서장|건설사|수영 선수 >> von den in der Nähe wohnenden Familien.` },
  listen: { scene: '아침 뉴스 브리핑. 긴 명사구를 덩어리로 들어 보세요.', lines: `Die gestern veröffentlichte Studie zum Schulweg sorgt für Diskussionen.|어제 발표된 통학로 연구가 논란을 낳고 있습니다.
Demnach fühlen sich viele zu Fuß gehende Kinder an Kreuzungen unsicher.|이에 따르면 걸어 다니는 많은 아이가 교차로에서 불안을 느낍니다.
Die von den Eltern am häufigsten genannte Gefahr sind abbiegende Lastwagen.|부모가 가장 자주 꼽은 위험은 회전하는 화물차입니다.
Der dafür verantwortliche Ausschuss kündigte Gegenmaßnahmen an.|담당 위원회는 대책을 예고했습니다.
Zu den geplanten Änderungen gehören längere Grünphasen.|계획된 변경에는 더 긴 녹색 신호가 포함됩니다.
Ein bereits im Vorjahr gestellter Antrag war damals abgelehnt worden.|지난해 이미 제출된 안건은 당시 부결됐습니다.
Ob das jetzt vorgesehene Geld reicht, ist offen.|지금 책정된 돈이 충분할지는 미지수입니다.
Die betroffenen Schulen wollen nun selbst Vorschläge einreichen.|해당 학교들은 이제 직접 제안을 내겠다고 합니다.`, qs: `연구 주제는?|통학로|급식|화물 운임|방학 >> Studie zum Schulweg.
부모가 가장 많이 꼽은 위험은?|회전하는 화물차|과속 자전거|어두운 골목|공사장 >> abbiegende Lastwagen.
계획된 변경은?|녹색 신호 연장|학교 이전|화물차 전면 금지|통학 버스 >> längere Grünphasen.
지난해 안건은?|부결됐었다|통과됐었다|제출되지 않았다|보류 중이다 >> war damals abgelehnt worden.` },
  gate: { qs: `기사 첫 문장 "Der gestern in Köln eröffnete Markt zieht viele Besucher an."을 풀면?|Der Markt, der gestern in Köln eröffnet wurde, zieht viele Besucher an.|Der Markt, der gestern in Köln eröffnen wird, zieht viele Besucher an.|Der Markt, der gestern in Köln Besucher eröffnet hat, zieht an.|Der Markt, den gestern in Köln eröffnet wurde, zieht viele Besucher an. >> 과거분사는 수동·완료의 뜻, 관계대명사는 주격 der예요.
"die wartenden Fahrgäste"는?|지금 기다리고 있는 승객들|기다리게 한 승객들|기다려야 했던 버스|기다림을 당한 승객들 >> 현재분사는 진행·능동이에요.
"해결해야 할 문제"는?|das zu lösende Problem|das gelöste zu Problem|das lösende Problem|das zu gelöste Problem >> zu + 현재분사 + 어미는 '…되어야 할'이에요.
"작년에 시에서 심은 나무들"은?|die im letzten Jahr von der Stadt gepflanzten Bäume|die von der Stadt im letzten Jahr pflanzenden Bäume|die gepflanzt im letzten Jahr Bäume von der Stadt|die im letzten Jahr von der Stadt gepflanzte Bäume >> die 뒤 복수는 -en 어미예요.
"eine überraschende Entscheidung"와 "eine überraschte Sprecherin"의 차이는?|놀라게 하는 결정 / 놀란 대변인|놀란 결정 / 놀라게 하는 대변인|둘 다 놀란|둘 다 놀라게 하는 >> 현재분사는 능동, 과거분사는 그 감정을 겪은 상태예요.` },
});

U.fill('de', 'S5-03', {
  meet: { scene: '선배가 후배의 보고서 초안을 함께 고쳐요. 서로 du를 써요.', lines: `A: Du schreibst: „Nachdem wir die Daten geprüft hatten, haben wir gemerkt …“|"데이터를 검토한 뒤에 우리는 알아챘다"라고 썼네.
B: Ist das falsch?|틀렸어요?
A: Nein, aber im Bericht sagt man eher: „Nach Prüfung der Daten wurde deutlich …“|아니, 다만 보고서에서는 "데이터 검토 후 분명해졌다"라고 하는 편이야.
B: Also aus dem Verb ein Nomen machen.|그러니까 동사를 명사로 만드는 거네요.
A: Genau. Und was vorher das Objekt war, steht im Genitiv.|맞아. 원래 목적어였던 건 2격이 되고.
B: Dann wird „weil die Preise gestiegen sind“ zu „wegen des Anstiegs der Preise“?|그럼 "가격이 올라서"는 "가격 상승 때문에"가 되나요?
A: Richtig. Aber übertreib es nicht.|그렇지. 그래도 지나치진 마.
B: Wieso? Klingt doch professionell.|왜요? 전문적으로 들리는데.
A: „Die Durchführung der Überprüfung der Umsetzung“ versteht keiner mehr.|"이행의 점검의 실시"는 아무도 못 알아들어.
B: Verstanden. Bei einer Aushangnotiz bleibe ich lieber beim Verb.|알겠어요. 게시문에서는 그냥 동사로 쓸게요.` },
  vocab: `die Formulierung|표현, 문구 (복수 die Formulierungen)|Diese Formulierung ist zu umständlich.|이 표현은 너무 장황해요.
umformulieren|바꿔 쓰다 (분리)|Könnten Sie den Satz umformulieren?|그 문장을 바꿔 써 주시겠어요?
umständlich|번거로운, 장황한|Er erklärt alles sehr umständlich.|그는 모든 걸 장황하게 설명해요.
prägnant|간결하고 분명한|Die Überschrift sollte prägnant sein.|제목은 간결해야 해요.
die Verständlichkeit fördern|이해를 돕다|Kurze Sätze fördern die Verständlichkeit.|짧은 문장이 이해를 도와요.
der Anstieg|상승 (복수 die Anstiege)|Der Anstieg der Mieten ist spürbar.|집세 상승이 체감돼요.
der Rückgang|감소 (복수 die Rückgänge)|Wir beobachten einen Rückgang der Anmeldungen.|신청 감소가 관찰돼요.
die Inbetriebnahme|가동 개시 (복수 die Inbetriebnahmen)|Vor der Inbetriebnahme ist das Gerät zu prüfen.|가동 전에 기기를 점검해야 해요.
die Einhaltung|준수 (복수 거의 안 씀)|Wir bitten um Einhaltung der Ruhezeiten.|정숙 시간을 지켜 주세요.
die Bereitstellung|제공, 마련 (복수 die Bereitstellungen)|Die Bereitstellung der Unterlagen dauert.|자료 마련에는 시간이 걸려요.
nach Ablauf der Frist|기한이 지난 뒤|Nach Ablauf der Frist erlischt der Anspruch.|기한이 지나면 청구권이 사라져요.
im Falle einer Verspätung|지연될 경우에는|Im Falle einer Verspätung rufen Sie bitte an.|늦어지면 전화 주세요.
auf gut Deutsch|쉽게 말하면|Auf gut Deutsch: Das Wasser wird abgestellt.|쉽게 말해 단수예요.
mit anderen Worten|바꿔 말하면|Mit anderen Worten: Wir verschieben den Termin.|바꿔 말해 일정을 미룬다는 거예요.
das Amtsdeutsch|관청식 독일어 (복수 없음)|Dieses Amtsdeutsch versteht kaum jemand.|이 관청 말투는 알아듣기 힘들어요.
die Leichte Sprache|쉬운 독일어 (접근성을 위한 규칙 체계)|Die Stadt bietet Informationen in Leichter Sprache an.|시는 쉬운 독일어로도 안내해요.`,
  read: { title: '같은 내용, 두 가지 문체', intro: '읽기 전에: 가상의 공지와 그것을 이웃이 풀어 쓴 메모예요. 문장을 짝지어 읽어 보세요.', lines: `Aushang: Wegen der Erneuerung der Steigleitungen erfolgt am Montag eine Unterbrechung der Wasserversorgung.|게시문: 수직 배관 교체로 인해 월요일에 급수 중단이 있겠습니다.
Nach Abschluss der Arbeiten ist mit einer Trübung des Wassers zu rechnen.|작업 종료 후에는 물의 탁함이 예상됩니다.
Bei Beachtung der Hinweise entstehen keine Schäden.|안내 사항 준수 시 피해는 발생하지 않습니다.
Zettel im Treppenhaus: Am Montag gibt es kein Wasser, weil die alten Rohre ausgetauscht werden.|계단에 붙인 메모: 낡은 관을 교체해서 월요일에 물이 안 나와요.
Wenn die Arbeiter fertig sind, kann das Wasser erst einmal braun sein.|작업이 끝나면 처음에는 갈색 물이 나올 수 있어요.
Lasst es kurz laufen, bis es wieder klar ist.|다시 맑아질 때까지 잠깐 틀어 두세요.
Füllt vorher ein paar Flaschen ab.|미리 병 몇 개에 받아 두세요.
Wer Fragen hat, klingelt einfach bei mir im zweiten Stock.|궁금한 분은 3층 저희 집 초인종을 눌러 주세요.`, qs: `물이 안 나오는 이유는?|낡은 배관 교체|요금 체납|홍수|계단 공사 >> die alten Rohre ausgetauscht werden.
"mit einer Trübung des Wassers ist zu rechnen"을 쉬운 말로 하면?|물이 흐릴 수 있다|물이 뜨거워진다|물값을 계산해야 한다|물이 안 나온다 >> Trübung = 탁해짐.
메모가 권하는 일은?|미리 병에 물 받아 두기|관리소에 전화하기|관을 직접 확인하기|물을 끓이지 않기 >> Füllt vorher ein paar Flaschen ab.
"2층(im zweiten Stock)"은 한국식으로 몇 층인가요?|3층|2층|1층|4층 >> 독일어의 Erdgeschoss가 한국의 1층이에요.` },
  listen: { scene: '글쓰기 워크숍 강사의 짧은 강의.', lines: `Der Nominalstil packt viel Information in wenige Wörter.|명사 문체는 적은 낱말에 많은 정보를 담습니다.
Aus „weil die Nachfrage sinkt“ wird „aufgrund sinkender Nachfrage“.|"수요가 줄어서"는 "수요 감소로 인해"가 됩니다.
Das spart einen Nebensatz.|부문장 하나가 줄지요.
Allerdings verschwindet dabei oft, wer eigentlich handelt.|다만 그러면 누가 행동하는지가 흔히 사라집니다.
„Es erfolgte eine Kürzung“ – aber wer hat gekürzt?|"삭감이 이루어졌다" – 그런데 누가 깎았나요?
Fragen Sie sich beim Schreiben immer, für wen der Text gedacht ist.|쓸 때는 늘 누구를 위한 글인지 자문하세요.
Ein Gutachten verträgt Nomen, eine Einladung zum Nachbarschaftsfest eher nicht.|감정서는 명사 문체를 견디지만 마을 잔치 초대장은 그렇지 않습니다.
Schreiben Sie im Zweifel lieber ein Verb mehr.|망설여지면 동사를 하나 더 쓰세요.`, qs: `명사 문체의 장점은?|적은 낱말에 정보를 담는다|누가 했는지 분명하다|말하듯 친근하다|문장이 늘 길어진다 >> viel Information in wenige Wörter.
강사가 지적한 단점은?|행위자가 사라지기 쉽다|부문장이 늘어난다|정보가 줄어든다|2격이 사라진다 >> wer eigentlich handelt.
명사 문체가 덜 어울리는 글은?|마을 잔치 초대장|감정서|학술 보고서|법률 문서 >> eine Einladung eher nicht.
"aufgrund sinkender Nachfrage"의 뜻은?|수요가 줄어서|수요를 줄이려고|수요가 줄어도|수요가 줄기 전에 >> aufgrund는 원인이에요.` },
  gate: { qs: `공지 "Vor Betreten des Kellers ist das Licht einzuschalten."을 이웃에게 쉽게 말하면?|Bevor du in den Keller gehst, mach bitte das Licht an.|Nachdem du im Keller warst, mach bitte das Licht an.|Weil du den Keller betrittst, ist das Licht kaputt.|Du darfst den Keller nicht betreten. >> vor + 명사는 bevor 절로 풀어요.
"Nach Ankunft der Gäste beginnt das Essen."을 풀면?|Wenn die Gäste angekommen sind, beginnt das Essen.|Wenn die Gäste angekommen haben, beginnt das Essen.|Nachdem die Gäste ankommen sind, das Essen beginnt.|Bevor die Gäste angekommen sind, beginnt das Essen. >> ankommen은 sein, 뒤에 바로 주문장 동사예요.
"weil sich die Lieferung verzögert"를 명사 문체로?|wegen der Verzögerung der Lieferung|wegen die Verzögerung der Lieferung|wegen der Verzögerung die Lieferung|wegen des Verzögerung der Lieferung >> die Verzögerung의 2격은 der, 주어도 2격 der Lieferung이에요.
"Die Stadt erhöht die Gebühren."을 명사구로?|die Erhöhung der Gebühren durch die Stadt|die Erhöhung die Gebühren von der Stadt|der Erhöhung der Stadt durch Gebühren|die Erhöhung des Gebühren durch der Stadt >> 목적어는 2격, 행위자는 durch + 4격이에요.
"Bei Missachtung dieser Regel kann gekündigt werden."의 뜻은?|이 규칙을 어기면 해지될 수 있다|이 규칙을 지키면 해지될 수 있다|해지하면 규칙을 어긴 것이다|규칙이 없으면 해지할 수 없다 >> Missachtung = 무시·위반, bei = …할 경우.` },
});

U.fill('de', 'S5-04', {
  meet: { scene: '관청 창구 전화. 통지서를 받은 시민이 절차를 확인해요. 서로 Sie를 써요.', lines: `A: Ordnungsamt, Seidel, guten Morgen.|질서국 자이델입니다. 좋은 아침입니다.
B: Guten Morgen. Bezugnehmend auf Ihr Schreiben vom 4. April habe ich eine Frage.|안녕하세요. 4월 4일자 서신에 관해 여쭐 것이 있습니다.
A: Nennen Sie mir bitte das Aktenzeichen.|문서 번호를 말씀해 주세요.
B: OA 22-517. Bis wann kann ich Einspruch einlegen?|OA 22-517입니다. 이의는 언제까지 낼 수 있나요?
A: Innerhalb von zwei Wochen nach Zustellung.|송달 후 2주 이내입니다.
B: Reicht dafür ein Anruf?|전화로도 되나요?
A: Nein. Gemäß der Rechtsbehelfsbelehrung muss das schriftlich oder zur Niederschrift erfolgen.|안 됩니다. 불복 안내에 따르면 서면이나 구술 조서로 하셔야 합니다.
B: Ich war zu dem Zeitpunkt nachweislich verreist. Aufgrund dessen halte ich den Bescheid für falsch.|저는 그때 여행 중이었고 증명할 수 있습니다. 그래서 그 통지가 잘못됐다고 봅니다.
A: Dann legen Sie bitte entsprechende Belege bei.|그러면 해당 증빙을 첨부해 주세요.
B: Mache ich. Vielen Dank für die Auskunft.|그러겠습니다. 안내 감사합니다.` },
  read: { title: '과태료 결정 통지서', intro: '읽기 전에: 가상의 통지서예요. 2격 전치사와 기한을 찾아보세요.', lines: `Aktenzeichen OA 22-517 – Bußgeldbescheid|문서 번호 OA 22-517 – 과태료 결정 통지
Sehr geehrter Herr Kang,|강 선생님께,
Ihnen wird vorgeworfen, am 12. März außerhalb der gekennzeichneten Flächen geparkt zu haben.|3월 12일에 표시된 구역 밖에 주차한 사실이 지적되었습니다.
Aufgrund dieses Verstoßes wird gegen Sie ein Bußgeld in Höhe von 55 Euro festgesetzt.|이 위반으로 인해 55유로의 과태료를 부과합니다.
Hinzu kommen Gebühren und Auslagen gemäß der geltenden Gebührenordnung.|여기에 현행 수수료 규정에 따른 수수료와 비용이 더해집니다.
Gegen diesen Bescheid können Sie innerhalb von zwei Wochen nach Zustellung Einspruch einlegen.|이 결정에는 송달 후 2주 이내에 이의를 제기할 수 있습니다.
Anderenfalls wird der Bescheid rechtskräftig.|그러지 않으면 결정이 확정됩니다.
Der Betrag ist spätestens zwei Wochen nach Eintritt der Rechtskraft zu überweisen.|금액은 늦어도 확정 후 2주 안에 송금해야 합니다.
Im Falle von Zahlungsschwierigkeiten kann eine Ratenzahlung beantragt werden.|납부가 어려우면 분할 납부를 신청할 수 있습니다.
Mit freundlichen Grüßen, im Auftrag Seidel|삼가 인사드립니다. 담당 자이델`, qs: `위반 내용은?|표시 구역 밖 주차|과속|요금 미납|소음 >> außerhalb der gekennzeichneten Flächen geparkt.
이의 제기 기한은?|송달 후 2주 이내|발송 후 한 달|3월 12일까지|기한 없음 >> innerhalb von zwei Wochen nach Zustellung.
이의를 제기하지 않으면?|결정이 확정된다|자동 취소된다|금액이 두 배가 된다|법정에 선다 >> wird der Bescheid rechtskräftig.
돈이 부족하면?|분할 납부 신청|납부 면제 자동|전화로 취소|은행에 문의 >> eine Ratenzahlung beantragt werden.` },
  listen: { scene: '시청 민원 전화의 자동 안내.', lines: `Sie sind mit dem Bürgerservice der Stadt verbunden.|시 민원 서비스에 연결되었습니다.
Aufgrund einer internen Schulung ist unser Büro am Mittwochnachmittag geschlossen.|내부 교육으로 인해 수요일 오후에는 사무실을 닫습니다.
Außerhalb der Öffnungszeiten können Sie Unterlagen in den Briefkasten am Eingang einwerfen.|업무 시간 외에는 입구 우편함에 서류를 넣으실 수 있습니다.
Anträge, die mittels einfacher E-Mail eingehen, können nicht bearbeitet werden.|일반 메일로 들어온 신청은 처리할 수 없습니다.
Hinsichtlich laufender Verfahren geben wir am Telefon keine Auskunft.|진행 중인 절차에 관해서는 전화로 안내하지 않습니다.
Bitte halten Sie für Rückfragen Ihr Aktenzeichen bereit.|문의를 위해 문서 번호를 준비해 주세요.
Trotz hohen Anrufaufkommens bemühen wir uns um eine rasche Bearbeitung.|통화량이 많지만 신속히 처리하도록 노력하겠습니다.
Vielen Dank für Ihre Geduld.|기다려 주셔서 감사합니다.`, qs: `사무실이 닫는 때는?|수요일 오후|수요일 종일|금요일 오후|매일 점심 >> am Mittwochnachmittag.
업무 시간 외 서류 제출은?|입구 우편함|메일|팩스만|불가능 >> in den Briefkasten am Eingang.
전화로 안내받을 수 없는 것은?|진행 중인 절차|개관 시간|우편함 위치|문서 번호 준비 >> Hinsichtlich laufender Verfahren.
처리할 수 없는 신청은?|일반 메일 신청|우편 신청|방문 신청|우편함에 넣은 신청 >> mittels einfacher E-Mail.` },
  gate: { qs: `처음 받은 통지서에 답해요. 첫 문장으로 알맞은 것은?|Hiermit lege ich fristgerecht Einspruch gegen den Bescheid vom 4. April ein.|Hiermit lege ich fristgerecht Einspruch gegen dem Bescheid vom 4. April ein.|Hiermit ich lege Einspruch gegen den Bescheid ein.|Euer Brief ist echt unfair, Leute. >> gegen은 4격, Einspruch einlegen이 짝이에요.
"송달 후 2주 이내"는?|innerhalb von zwei Wochen nach Zustellung|außerhalb von zwei Wochen nach Zustellung|seit zwei Wochen vor Zustellung|innerhalb zwei Wochen nach der Zustellungen von >> innerhalb는 '…이내'예요.
"병으로 인해 기한을 지키지 못했습니다."는?|Aufgrund meiner Erkrankung konnte ich die Frist nicht einhalten.|Aufgrund meine Erkrankung konnte ich die Frist nicht einhalten.|Aufgrund meiner Erkrankung ich konnte die Frist nicht einhalten.|Aufgrund meines Erkrankung konnte ich die Frist nicht einhalten. >> aufgrund + 2격 meiner Erkrankung이에요.
"§ 규정에 따라"의 뜻으로 gemäß를 바르게 쓴 것은?|gemäß der Verordnung|gemäß die Verordnung|gemäß den Verordnung|gemäß das Verordnung >> gemäß는 3격이에요.
통지서에 "Der Betrag ist bis zum 30. Mai zu entrichten."라고 쓰였어요. 할 일은?|5월 30일까지 금액을 납부한다|5월 30일 이후에 납부한다|금액을 돌려받는다|5월 30일에 방문한다 >> entrichten = 납부하다, ist zu는 의무예요.` },
});

U.fill('de', 'S5-05', {
  gate: { qs: `논제 "Soll das Handy an Schulen verboten werden?"의 서론으로 알맞은 것은?|Kaum ein Thema wird an Schulen derzeit so heftig diskutiert wie die Handynutzung.|Ich finde Handys doof, Punkt.|Daraus folgt, dass ich recht habe.|Zum Schluss möchte ich beginnen. >> 서론은 문제를 소개하고 판단은 뒤로 미뤄요.
"물론 휴대전화는 주의를 흩뜨리지만, 금지만으로는 사용법을 배울 수 없어요."는?|Zwar lenken Handys ab, jedoch lernt man durch ein Verbot allein nicht den Umgang damit.|Zwar Handys lenken ab, jedoch lernt man durch ein Verbot allein nicht den Umgang damit.|Zwar lenken Handys ab, jedoch man lernt durch ein Verbot allein nicht den Umgang damit ab.|Obwohl lenken Handys ab, jedoch lernt man nichts. >> zwar 뒤에 동사, jedoch는 첫 자리에 오면 바로 동사예요.
마지막 결론을 이끄는 말은?|Daraus folgt, dass klare Regeln sinnvoller sind als ein generelles Verbot.|Daraus folgt, dass sind klare Regeln sinnvoller als ein Verbot.|Daraus folgt klare Regeln dass sinnvoller sind.|Davon folgen, dass klare Regeln sinnvoller sind. >> aus etwas folgen → daraus folgt, dass 절은 동사가 끝이에요.
"학생들이 이미 주의를 잘 못 지키는 만큼 더욱 그래요"에서 zumal의 쓰임은?|Das gilt umso mehr, zumal viele Kinder ohnehin schwer bei der Sache bleiben.|Das gilt umso mehr, zumal bleiben viele Kinder ohnehin schwer bei der Sache.|Zumal viele Kinder, das gilt umso mehr.|Das gilt zumal, umso viele Kinder. >> zumal은 '더구나 …이니까' 부문장 접속사예요.
반론을 다루는 가장 좋은 문장은?|Gegner wenden ein, ein Verbot sei nicht durchsetzbar. Dem lässt sich entgegenhalten, dass viele Schulen es bereits praktizieren.|Wer dagegen ist, hat nicht nachgedacht.|Die Gegner sagen auch etwas, egal.|Gegenargumente lasse ich weg, damit ich gewinne. >> 반론을 1식으로 옮긴 뒤 근거로 되받아요.` },
});

U.fill('de', 'S5-06', {
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Die Konjunktur erholt sich nur langsam.** — 경기는 더디게만 회복되고 있습니다.
- **Im Vergleich zum Vorjahr sind die Aufträge um drei Prozent gestiegen.** — 전년 대비 수주가 3퍼센트 늘었습니다.
- **Zu erwarten ist, dass die Gespräche in die nächste Runde gehen.** — 협상은 다음 회차로 갈 것으로 예상됩니다.

## 한국어와 비교
한국어 보고는 배경을 설명하고 끝에서 결론을 말하는 일이 많아요. 독일어 업무 브리핑은 **핵심 먼저**(Das Wichtigste zuerst)가 기본이에요. 또 '-ㄹ 것으로 보입니다'처럼 유보하는 말은 독일어에도 여러 단계가 있어요.

## 규칙 1: 브리핑의 뼈대
1. 핵심: Kurz gesagt: … / Das Wichtigste zuerst: …
2. 수치와 비교: Im Vergleich zum Vorjahr / Gegenüber dem Vormonat …
3. 원인: Hintergrund ist … / Das ist auf … zurückzuführen.
4. 전망과 유보: Voraussichtlich …
5. 제안: Ich empfehle, … zu …

## 규칙 2: 수치 말하기
| 뜻 | 표현 |
| 3퍼센트 늘다 | um 3 Prozent steigen |
| 3퍼센트가 되다 | auf 3 Prozent steigen |
| 2퍼센트에서 3퍼센트로 | von 2 auf 3 Prozent |
| 3퍼센트의 증가 | ein Anstieg um 3 Prozent / von 3 Prozent |
| 1퍼센트포인트 | um einen Prozentpunkt |
2,5 %는 zwei Komma fünf Prozent라고 읽어요. 소수점은 쉼표예요. Milliarde는 10억, Billion은 1조예요. 영어 billion과 헷갈리지 않아야 해요.

## 규칙 3: 전망의 세기
| 확신 | 표현 |
| 높음 | Es steht fest, dass … / wird sicher … |
| 상당함 | Es ist damit zu rechnen, dass … / voraussichtlich |
| 보통 | Die Inflation dürfte sinken. |
| 낮음 | Es könnte sein, dass … / unter Umständen |
| 남의 말 | Laut Gewerkschaft sei ein Streik möglich. |

## 규칙 4: zu erwarten ist
ist + zu 부정사는 '…해야 한다' 또는 '…할 수 있다'예요. Zu erwarten ist, dass …(예상할 수 있다), Zu beachten ist, dass …(주의해야 한다). 첫 자리에 올리면 문어체의 무게가 생겨요.

## 자주 하는 실수
- ✗ Die Preise sind mit 3 Prozent gestiegen. → ✓ um 3 Prozent
- ✗ im Vergleich zu letztes Jahr → ✓ im Vergleich zum Vorjahr (zu + 3격)
- ✗ Die Arbeitslosigkeit hat gesunken. → ✓ ist gesunken (sinken·steigen은 sein)
- 전망을 사실처럼: ✗ Morgen wird gestreikt.(미확정일 때) → ✓ Morgen dürfte gestreikt werden.

## 확인 문제
?? '실업률이 5퍼센트에서 6퍼센트로 올랐다'는? :: Die Arbeitslosenquote ist von fünf auf sechs Prozent gestiegen.
?? eine Billion Euro는 얼마일까요? :: 1조 유로예요. 10억은 eine Milliarde예요.

## 요약
| 무엇 | 표현 |
| 핵심 | Das Wichtigste zuerst: … |
| 비교 | im Vergleich zum Vorjahr |
| 변화 | um(폭) / auf(결과) |
| 원인 | ist auf … zurückzuführen |
| 전망 | dürfte, voraussichtlich |
| 제안 | Ich empfehle, … zu … |`,
  listen: { scene: '아침 경제 뉴스. 수치와 기관은 가상의 것이에요.', lines: `Die Konjunktur erholt sich langsamer als erhofft.|경기 회복이 기대보다 더딥니다.
Das Institut rechnet für dieses Jahr nur noch mit einem Wachstum von null Komma acht Prozent.|연구소는 올해 성장률을 0.8퍼센트로만 내다봅니다.
Im Frühjahr war es noch von eins Komma drei Prozent ausgegangen.|봄에는 1.3퍼센트를 전제했습니다.
In der Metallindustrie sind die Tarifverhandlungen vorerst gescheitert.|금속 산업의 임금 협상은 일단 결렬됐습니다.
Die Gewerkschaft fordert sechs Prozent mehr Lohn, die Arbeitgeber bieten zweieinhalb.|노조는 임금 6퍼센트 인상을 요구하고 사용자 측은 2.5퍼센트를 제시합니다.
Ab Dienstag sind Warnstreiks angekündigt.|화요일부터 경고 파업이 예고돼 있습니다.
Bei den Zulieferern könnte es dadurch zu Verzögerungen kommen.|이 때문에 납품업체에 지연이 생길 수 있습니다.
Eine Einigung sei noch vor dem Sommer möglich, heißt es aus Verhandlungskreisen.|협상 관계자들 사이에서는 여름 전 합의가 가능하다는 말이 나옵니다.`, qs: `올해 성장 전망치는?|0.8퍼센트|1.3퍼센트|2.5퍼센트|6퍼센트 >> nur noch null Komma acht.
노조가 요구하는 인상률은?|6퍼센트|2.5퍼센트|8퍼센트|1.3퍼센트 >> sechs Prozent mehr Lohn.
파업이 예고된 날은?|화요일부터|월요일부터|여름부터|즉시 >> Ab Dienstag.
여름 전 합의 가능성은 어떻게 전해졌나요?|협상 관계자발의 전언|확정 발표|정부 공식 결정|불가능하다는 확언 >> sei … heißt es.` },
  read: { title: '부서장용 브리핑 메모', intro: '읽기 전에: 가상의 메모예요. 핵심 → 배경 → 전망 → 제안 순서를 확인하세요.', lines: `Betreff: Warnstreik ab Dienstag – Auswirkungen auf unsere Lieferungen|제목: 화요일부터 경고 파업 – 납품에 미치는 영향
Das Wichtigste zuerst: Zwei unserer Zulieferer sind voraussichtlich betroffen.|핵심부터: 우리 납품업체 두 곳이 영향을 받을 것으로 보입니다.
Der Lagerbestand reicht bei normaler Nachfrage für etwa acht Tage.|재고는 평소 수요라면 약 8일분입니다.
Dauern die Streiks länger, müsste die Montage teilweise ruhen.|파업이 더 길어지면 조립 일부가 멈춰야 할 것입니다.
Im Vergleich zum Vorjahr ist unser Auftragsbestand um zwölf Prozent höher.|전년 대비 수주 잔량은 12퍼센트 많습니다.
Verzögerungen würden uns daher besonders treffen.|따라서 지연은 우리에게 특히 타격이 될 것입니다.
Zu erwarten ist, dass in der kommenden Woche weiterverhandelt wird.|다음 주에도 협상이 이어질 것으로 예상됩니다.
Ich empfehle, die Kunden bereits jetzt über mögliche Verschiebungen zu informieren.|지금 고객에게 일정 변경 가능성을 미리 알릴 것을 권합니다.
Außerdem prüfen wir Ersatzlieferanten.|또한 대체 납품업체를 검토하고 있습니다.`, qs: `재고는 얼마나 버티나요?|약 8일|약 12일|약 2주|하루 >> für etwa acht Tage.
수주 잔량은 전년 대비?|12퍼센트 많다|12퍼센트 적다|8퍼센트 많다|같다 >> um zwölf Prozent höher.
메모의 제안은?|고객에게 미리 알리기|파업에 참여하기|조립을 즉시 중단하기|가격 인상 >> die Kunden bereits jetzt informieren.
"Dauern die Streiks länger, …"는 어떤 문장인가요?|wenn을 뺀 조건문|의문문|명령문|과거 사실 >> 동사를 맨 앞에 두면 '만약'이 돼요.` },
  gate: { qs: `파업 소식을 팀에 보고해요. 핵심부터 말하는 첫 문장은?|Kurz gesagt: Ab Mittwoch streikt der Nahverkehr, und das betrifft unsere Frühschicht.|Also, gestern habe ich gefrühstückt und dann Radio gehört.|Irgendetwas wird vielleicht irgendwann passieren.|Ich weiß nicht, ob ich etwas sagen soll. >> 결론과 영향을 먼저 말해요.
"전년 대비 주문이 4퍼센트 줄었습니다."는?|Im Vergleich zum Vorjahr sind die Bestellungen um vier Prozent zurückgegangen.|Im Vergleich zum Vorjahr sind die Bestellungen mit vier Prozent zurückgegangen.|Im Vergleich zum Vorjahr haben die Bestellungen um vier Prozent zurückgegangen.|Im Vergleich mit Vorjahr die Bestellungen sind um vier Prozent zurückgegangen. >> 변화 폭은 um, zurückgehen은 sein이에요.
확정되지 않은 전망은?|Die Gespräche dürften noch einige Tage dauern.|Die Gespräche haben noch einige Tage gedauert.|Die Gespräche müssen dürfen dauern.|Die Gespräche dürften noch einige Tage gedauert sein werden. >> dürfte + 부정사가 조심스러운 추측이에요.
대책 제안은?|Ich empfehle, die Frühschicht vorübergehend später beginnen zu lassen.|Ich empfehle, die Frühschicht später beginnen lassen zu.|Ich empfehle, dass zu die Frühschicht später beginnen.|Ich empfehle mich die Frühschicht später beginnen. >> zu는 마지막 부정사 lassen 앞이에요.
"2,5 Milliarden Euro"를 읽고 뜻하면?|25억 유로|2조 5천억 유로|2억 5천만 유로|250억 유로 >> Milliarde는 10억이에요.` },
});

U.fill('de', 'S5-07', {
  meet: { scene: '강의를 놓친 학생이 도서관 앞에서 친구에게 내용을 물어요. 서로 du를 써요.', lines: `A: Ich habe die Vorlesung verpasst. Worum ging es?|강의를 놓쳤어. 무슨 내용이었어?
B: Um die Frage, ob Vogelgesang in der Stadt anders klingt als auf dem Land.|도시의 새소리가 시골과 다른가 하는 물음이었어.
A: Und wie hat man das untersucht?|그건 어떻게 조사했대?
B: Die Forscher haben in beiden Gebieten Aufnahmen gemacht und die Tonhöhen verglichen.|연구자들이 두 지역에서 녹음해서 음높이를 비교했어.
A: Was kam heraus?|결과는?
B: Die Ergebnisse deuten darauf hin, dass die Stadtvögel höher singen.|도시 새가 더 높게 운다는 걸 시사한대.
A: Wegen des Verkehrslärms?|차 소음 때문에?
B: Vermutlich. Bewiesen ist das aber noch nicht.|그런 것 같아. 그래도 아직 증명된 건 아니야.
A: Warum nicht?|왜?
B: Weil auch andere Faktoren eine Rolle spielen könnten, zum Beispiel die Dichte der Population.|다른 요인, 예를 들어 개체 밀도도 영향을 줄 수 있으니까.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Die Forscher haben untersucht, ob …** — 연구자들은 …인지를 조사했어요.
- **Die Ergebnisse deuten darauf hin, dass …** — 결과는 …임을 시사해요.
- **Damit ist jedoch nicht bewiesen, dass …** — 그렇다고 …가 증명된 것은 아니에요.

## 한국어와 비교
한국어의 '-다고 해요', '-ㄴ 것 같아요'처럼 독일어도 확신의 정도를 말에 담아요. 과학 강의를 전할 때 가장 흔한 실수는 '시사한다'를 '증명했다'로 바꾸는 것이에요. 동사 하나가 주장의 세기를 정해요.

## 규칙 1: 요약의 순서
| 순서 | 내용 | 틀 |
| 1 | 연구 물음 | Untersucht wurde, ob/wie … |
| 2 | 방법 | Dazu wurden … befragt / gemessen. |
| 3 | 결과 | Dabei zeigte sich, dass … |
| 4 | 해석 | Das deutet darauf hin, dass … |
| 5 | 한계 | Offen bleibt, ob … |

## 규칙 2: 확신의 사다리
- beweisen, nachweisen 증명하다 (가장 셈)
- belegen, zeigen 보여 주다
- darauf hindeuten, nahelegen 시사하다
- vermuten, annehmen 추측하다
- nicht ausschließen 배제하지 않다
kann과 könnte도 달라요. Das kann am Lärm liegen.(그럴 수 있다)보다 Das könnte am Lärm liegen.이 더 조심스러워요.

## 규칙 3: darauf …, dass
동사가 전치사를 요구하면 da- 복합어를 먼저 두고 dass 절로 풀어요.
- hindeuten auf → Es deutet darauf hin, dass …
- beruhen auf → Das beruht darauf, dass …
- schließen aus → Daraus schließt man, dass …

## 규칙 4: 전문어 풀기
비전공자에게는 das heißt, also, man kann sich das vorstellen wie …를 써요.
- die Population, also die Gruppe von Vögeln, die in einem Gebiet leben
- eine Korrelation, das heißt, zwei Dinge treten gemeinsam auf

## 자주 하는 실수
- ✗ Die Ergebnisse deuten an, dass … 를 '증명'으로 옮기기 → 시사일 뿐이에요.
- ✗ Die Forscher haben untersucht, dass … → ✓ untersucht, ob/wie …
- ✗ Es deutet darauf, dass … → ✓ Es deutet darauf hin, dass … (분리동사 hindeuten)
- ✗ Die Forscher bewiesen, dass es vielleicht … → 증명과 추측을 섞지 않아요.

## 확인 문제
?? '상관관계가 있다'는 '원인이다'와 같을까요? :: 아니에요. Ein Zusammenhang ist noch keine Ursache.라고 해요.
?? '아직 밝혀지지 않았다'를 요약에 쓰면? :: Offen bleibt, ob … 또는 Das ist noch nicht geklärt.

## 요약
| 무엇 | 표현 |
| 물음 | untersucht, ob … |
| 결과 | dabei zeigte sich, dass … |
| 시사 | deutet darauf hin, dass … |
| 한계 | bewiesen ist das nicht |
| 풀이 | das heißt / also |`,
  listen: { scene: '대중 과학 강연의 한 부분. 가상의 연구 이야기예요.', lines: `Wir wollten wissen, ob ein kurzer Mittagsschlaf das Lernen unterstützt.|우리는 짧은 낮잠이 학습을 돕는지 알고 싶었습니다.
Dafür haben achtzig Freiwillige eine Liste mit Wörtern gelernt.|이를 위해 자원자 80명이 낱말 목록을 외웠습니다.
Die eine Hälfte durfte danach zwanzig Minuten schlafen, die andere las eine Zeitschrift.|절반은 그 뒤 20분 잤고 나머지는 잡지를 읽었습니다.
Am Abend wurden alle abgefragt.|저녁에 모두 시험을 봤습니다.
Die Schlafgruppe erinnerte sich im Schnitt an etwas mehr Wörter.|낮잠 집단이 평균적으로 낱말을 조금 더 많이 기억했습니다.
Der Unterschied war allerdings klein.|다만 차이는 작았습니다.
Wir würden deshalb vorsichtig sagen: Es gibt Hinweise auf einen Effekt.|그래서 조심스럽게 말하면 효과가 있다는 단서가 있습니다.
Ob er auch nach einer Woche noch messbar ist, wissen wir nicht.|일주일 뒤에도 측정되는지는 모릅니다.`, qs: `연구 물음은?|짧은 낮잠이 학습을 돕는가|잡지가 기억에 좋은가|저녁 시험이 어려운가|몇 시간 자야 하는가 >> ob ein Mittagsschlaf das Lernen unterstützt.
대조 집단이 한 일은?|잡지 읽기|20분 자기|산책하기|낱말 만들기 >> die andere las eine Zeitschrift.
결과의 정도는?|차이가 작았다|차이가 매우 컸다|차이가 전혀 없었다|낮잠 집단이 나빴다 >> Der Unterschied war allerdings klein.
아직 모르는 것은?|일주일 뒤에도 효과가 남는지|참가자 수|낮잠 길이|시험 시각 >> ob er nach einer Woche noch messbar ist.` },
  gate: { qs: `강연을 비전공자에게 전해요. 물음을 소개하는 말은?|Die Forscher wollten herausfinden, ob Pflanzen auf Geräusche reagieren.|Die Forscher wollten herausfinden, dass ob Pflanzen reagieren.|Die Forscher wollten herausfinden, ob reagieren Pflanzen auf Geräusche.|Die Forscher wollten herausfinden zu, ob Pflanzen auf Geräusche reagieren. >> ob 절은 동사가 끝이에요.
"이 결과는 영향이 있음을 시사해요."는?|Die Ergebnisse deuten darauf hin, dass es einen Einfluss gibt.|Die Ergebnisse deuten davon hin, dass es einen Einfluss gibt.|Die Ergebnisse deuten darauf an, dass es gibt einen Einfluss.|Die Ergebnisse hindeuten darauf, dass es einen Einfluss gibt. >> hindeuten auf, 분리동사예요.
가장 조심스러운 표현은?|Möglicherweise könnte das mit der Temperatur zusammenhängen.|Das beweist, dass die Temperatur die Ursache ist.|Es steht fest, dass die Temperatur schuld ist.|Die Temperatur verursacht das immer. >> möglicherweise와 könnte가 겹쳐 가장 약한 추측이에요.
전문어를 풀어 말한 것은?|Eine Hypothese, also eine Vermutung, die man noch prüfen muss.|Eine Hypothese, also ein bewiesenes Gesetz.|Eine Hypothese, das heißt ein Labor.|Eine Hypothese, nämlich die Forschenden. >> also 뒤에 쉬운 말로 바꿔 줘요.
"상관관계가 곧 원인은 아니에요."는?|Ein Zusammenhang ist noch lange keine Ursache.|Ein Zusammenhang ist noch lange kein Ursache.|Ein Zusammenhang hat noch keine Ursache zu sein.|Ein Zusammenhang ist immer die Ursache. >> die Ursache는 여성이라 keine예요.` },
});

U.fill('de', 'S5-08', {
  meet: { scene: '대학 식당에서 외국인 유학생이 독일 선거에 대해 물어요. 서로 du를 써요.', lines: `A: Ich habe gehört, man hat bei der Bundestagswahl zwei Stimmen. Stimmt das?|연방 의회 선거에서는 표가 두 개라던데, 맞아?
B: Ja. Mit der ersten wählt man eine Person aus dem Wahlkreis, mit der zweiten eine Partei.|응. 첫째 표로는 지역구 인물을, 둘째 표로는 정당을 골라.
A: Welche ist wichtiger?|어느 쪽이 더 중요해?
B: Für die Verteilung der Sitze zählt vor allem die Zweitstimme.|의석 배분에는 주로 둘째 표가 기준이야.
A: Und wer wählt die Kanzlerin oder den Kanzler?|총리는 누가 뽑아?
B: Der Bundestag, auf Vorschlag des Bundespräsidenten.|연방 대통령의 제청으로 연방 의회가 뽑아.
A: Also wird nicht direkt gewählt?|그럼 직접 선거가 아니야?
B: Nein. Im Unterschied dazu wird in Österreich der Bundespräsident direkt vom Volk gewählt.|아니야. 반면 오스트리아에서는 연방 대통령을 국민이 직접 뽑아.
A: Findest du das deutsche System besser?|넌 독일 방식이 더 낫다고 생각해?
B: Das ist eine Meinungsfrage. Ich erkläre dir lieber, wie es funktioniert.|그건 의견 문제야. 나는 어떻게 돌아가는지 설명해 줄게.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Der Bundestag wird für vier Jahre gewählt.** — 연방 의회는 4년 임기로 선출돼요.
- **Im Unterschied dazu …** — 그와 달리 …
- **Es ist vorgesehen, dass …** — …하도록 규정돼 있어요.

## 한국어와 비교
한국은 대통령을 직접 뽑는 대통령제 중심이에요. 독일은 의원 내각제라서 정부의 중심인 총리를 의회가 뽑아요. 이름이 비슷해도 역할이 달라요. der Bundespräsident는 주로 대표하는 자리이고, die Bundeskanzlerin/der Bundeskanzler가 정부를 이끌어요.

## 규칙 1: 중립적으로 말하기
| 평가가 섞인 말 | 중립적인 말 |
| das chaotische System | das System mit mehreren Parteien |
| die Regierung trickst | die Regierung schlägt vor |
| endlich / leider | (빼요) |
| angeblich(의심) | nach Angaben von … |
찬반을 옮길 때는 Befürworter argumentieren, … / Kritiker wenden ein, …처럼 양쪽을 나란히 놓아요.

## 규칙 2: 수동과 규정의 표현
- Der Kanzler wird vom Bundestag gewählt. 행위자는 von + 3격.
- Es ist vorgesehen, dass … / Das Gesetz sieht vor, dass …
- Gesetze müssen beschlossen werden. 절차는 화법조동사 수동으로.

## 규칙 3: 세 나라 비교
| | 독일 | 오스트리아 | 스위스 |
| 의회 | Bundestag, Bundesrat | Nationalrat, Bundesrat | Nationalrat, Ständerat |
| 정부 우두머리 | Bundeskanzler/in | Bundeskanzler/in | Bundesrat(7인 합의체) |
| 국가 원수 | 간접 선출 대통령 | 직접 선출 대통령 | 별도 없음(대통령은 1년 순번 의장) |
| 직접 민주주의 | 연방 차원은 매우 제한 | 국민 청원·국민투표 있음 | 국민 발의·국민투표가 잦음 |
같은 Bundesrat이라도 뜻이 달라요. 독일·오스트리아에서는 주를 대표하는 기관, 스위스에서는 정부예요.

## 규칙 4: 비교 연결
- Während in Deutschland …, wird in der Schweiz …
- Im Gegensatz zu Deutschland … (3격)
- Gemeinsam ist den drei Ländern, dass …

## 자주 하는 실수
- ✗ Der Kanzler wird von den Bundestag gewählt. → ✓ vom Bundestag
- ✗ Im Unterschied dazu, in Österreich wird … → ✓ Im Unterschied dazu wird in Österreich …
- 스위스의 Bundesrat를 '상원'으로 옮기기 → 스위스에서는 내각이에요.

## 확인 문제
?? 스위스에서 정부는 몇 명인가요? :: 연방 평의회(Bundesrat) 7명이 합의제로 운영해요.
?? '규정돼 있다'를 sehen으로? :: Das Gesetz sieht vor, dass … (분리동사 vorsehen)

## 요약
| 무엇 | 표현 |
| 선출 | wird von … gewählt |
| 규정 | Es ist vorgesehen, dass … |
| 비교 | Im Unterschied dazu … |
| 양론 | Befürworter … / Kritiker … |`,
  listen: { scene: '외국인을 위한 시민 강좌의 설명.', lines: `In der Schweiz kann das Volk über viele Sachfragen selbst abstimmen.|스위스에서는 국민이 여러 사안을 직접 표결할 수 있습니다.
Mit einer Volksinitiative wird eine Änderung der Verfassung vorgeschlagen.|국민 발의로는 헌법 개정을 제안합니다.
Dafür müssen innerhalb von achtzehn Monaten hunderttausend Unterschriften gesammelt werden.|이를 위해서는 18개월 안에 서명 10만 개를 모아야 합니다.
Gegen ein neues Gesetz kann das Referendum ergriffen werden.|새 법률에 대해서는 국민 거부 투표를 청구할 수 있습니다.
Dafür reichen fünfzigtausend Unterschriften innerhalb von hundert Tagen.|여기에는 100일 안에 서명 5만 개면 됩니다.
Abgestimmt wird in der Regel mehrmals im Jahr.|표결은 보통 한 해에 여러 번 치러집니다.
Befürworter sehen darin eine lebendige Demokratie.|지지하는 쪽은 이를 살아 있는 민주주의로 봅니다.
Kritiker weisen darauf hin, dass die Beteiligung oft niedrig ist.|비판하는 쪽은 참여율이 낮은 경우가 많다고 지적합니다.`, qs: `국민 발의에 필요한 서명은?|18개월 안에 10만 개|100일 안에 5만 개|1년 안에 1만 개|18개월 안에 5만 개 >> hunderttausend in achtzehn Monaten.
새 법률에 대한 거부 투표 청구 기간은?|100일|18개월|30일|1년 >> innerhalb von hundert Tagen.
비판하는 쪽의 지적은?|참여율이 낮을 때가 많다|표결이 너무 드물다|서명이 불가능하다|국민이 정부를 뽑지 못한다 >> die Beteiligung oft niedrig ist.
설명의 태도는?|양쪽 견해를 나란히 전한다|지지 쪽만 옹호한다|비판 쪽만 옹호한다|웃음거리로 삼는다 >> Befürworter … Kritiker …` },
  gate: { qs: `국민투표를 처음 듣는 사람에게 중립적으로 설명하는 말은?|Bei einem Volksentscheid stimmen die Wahlberechtigten direkt über eine Sachfrage ab.|Beim Volksentscheid darf endlich das kluge Volk die dummen Politiker korrigieren.|Volksentscheide sind reine Zeitverschwendung.|Ein Volksentscheid ist, wenn die Regierung macht, was sie will. >> 평가어 없이 누가 무엇을 하는지 말해요.
"법률안은 다수결로 가결되어야 해요."는?|Der Gesetzentwurf muss mit Mehrheit angenommen werden.|Der Gesetzentwurf muss mit Mehrheit annehmen werden.|Der Gesetzentwurf muss mit Mehrheit angenommen worden.|Der Gesetzentwurf muss werden mit Mehrheit angenommen. >> 화법조동사 수동은 분사 + werden이에요.
"스위스와 달리 독일에는 연방 차원의 국민 발의가 없어요."는?|Im Gegensatz zur Schweiz gibt es in Deutschland auf Bundesebene keine Volksinitiative.|Im Gegensatz zu die Schweiz gibt es in Deutschland auf Bundesebene keine Volksinitiative.|Im Gegensatz zur Schweiz in Deutschland gibt es keine Volksinitiative.|Im Gegensatz zur Schweiz gibt es in Deutschland keinen Volksinitiative. >> zu + 3격, die Schweiz → zur Schweiz예요.
찬반을 함께 전하는 말은?|Befürworter sprechen von mehr Mitsprache, Kritiker befürchten eine Vereinfachung komplexer Fragen.|Alle vernünftigen Menschen sind dafür.|Wer dagegen ist, mag keine Demokratie.|Ich bin dafür, also ist es richtig. >> 양쪽 논거를 나란히 놓아요.
"법에 …하도록 규정돼 있어요."는?|Das Gesetz sieht vor, dass die Wahl geheim ist.|Das Gesetz vorsieht, dass die Wahl geheim ist.|Das Gesetz sieht vor, dass ist die Wahl geheim.|Das Gesetz sieht, dass die Wahl geheim ist vor. >> vorsehen은 분리동사예요.` },
});

U.fill('de', 'S5-09', {
  vocab: `die Verhandlung|협상 (복수 die Verhandlungen)|Die Verhandlungen dauerten bis in die Nacht.|협상은 밤까지 이어졌어요.
das Angebot unterbreiten|제안(견적)을 내놓다 (unterbreiten: 비분리)|Wir unterbreiten Ihnen gern ein neues Angebot.|새 견적을 기꺼이 드릴게요.
die Lieferfrist|납기 (복수 die Lieferfristen)|Die Lieferfrist beträgt sechs Wochen.|납기는 6주예요.
der Spielraum|여지, 재량 (복수 die Spielräume)|Beim Preis haben wir wenig Spielraum.|가격은 여지가 별로 없어요.
der Staffelpreis|수량별 단가 (복수 die Staffelpreise)|Ab hundert Stück gilt ein Staffelpreis.|100개부터 수량 단가가 적용돼요.
die Zahlungsbedingung|지급 조건 (복수 die Zahlungsbedingungen)|Über die Zahlungsbedingungen können wir reden.|지급 조건은 이야기해 볼 수 있어요.
die Mieterhöhung|임대료 인상 (복수 die Mieterhöhungen)|Die Mieterhöhung kommt überraschend.|임대료 인상은 뜻밖이에요.
schrittweise|단계적으로|Wir erhöhen die Miete schrittweise.|임대료를 단계적으로 올릴게요.
im Gegenzug anbieten|그 대신 제안하다|Im Gegenzug biete ich an, den Garten zu pflegen.|그 대신 정원 관리를 맡겠다고 제안해요.
sich in der Mitte treffen|중간에서 만나다, 절충하다|Vielleicht können wir uns in der Mitte treffen.|중간에서 절충할 수 있을지도 몰라요.
auf etwas verzichten|…을 포기하다|Wir verzichten auf die Anzahlung.|선금은 받지 않겠습니다.
einlenken|한발 물러서다 (분리)|Am Ende hat der Lieferant eingelenkt.|결국 납품업체가 물러섰어요.
das lässt sich kaum machen|그건 거의 어렵습니다|Zwei Wochen? Das lässt sich kaum machen.|2주요? 그건 거의 어렵습니다.
schriftlich festhalten|서면으로 남기다|Lassen Sie uns das schriftlich festhalten.|이건 서면으로 남깁시다.`,
  listen: { scene: '납기를 두고 벌이는 전화 협상이에요.', lines: `Frau Berger, wir brauchen die Teile bis Ende des Monats.|베르거 씨, 부품이 이달 말까지 필요합니다.
Ich fürchte, das lässt sich kaum machen. Unsere Fertigung ist ausgelastet.|그건 거의 어려울 것 같아요. 생산 라인이 꽉 찼거든요.
Wäre eine Teillieferung denkbar?|부분 납품은 가능할까요?
Die Hälfte könnten wir bis zum fünfundzwanzigsten schicken, sofern Sie heute noch bestellen.|오늘 안에 주문하시면 절반은 25일까지 보낼 수 있습니다.
Und der Rest?|나머지는요?
Der käme Mitte nächsten Monats. Den Expresszuschlag müssten wir allerdings berechnen.|다음 달 중순에 갑니다. 다만 특급 할증은 청구해야 합니다.
Einverstanden, unter der Bedingung, dass der Zuschlag nur für die erste Hälfte gilt.|좋아요, 할증이 첫 절반에만 적용된다는 조건이라면요.
Darauf können wir uns einigen. Ich schicke Ihnen die Bestätigung.|그렇게 합의하지요. 확인서를 보내겠습니다.`, qs: `25일까지 보낼 수 있는 양은?|절반|전부|3분의 1|없음 >> Die Hälfte bis zum fünfundzwanzigsten.
그 조건은?|오늘 주문할 것|선금을 낼 것|직접 가져갈 것|두 배 주문 >> sofern Sie heute noch bestellen.
구매자의 조건은?|할증은 첫 절반에만|할증 전부 면제|다음 달 결제|부분 납품 거절 >> nur für die erste Hälfte.
"das lässt sich kaum machen"의 태도는?|완곡한 거절|흔쾌한 수락|무관심|위협 >> kaum이 부드럽게 어렵다고 말해요.` },
  read: { title: '합의 확인 메일', intro: '읽기 전에: 가상의 메일이에요. 조건과 합의 사항이 어디에 적혔는지 찾아보세요.', lines: `Sehr geehrter Herr Vogt,|포크트 선생님께,
wie besprochen fasse ich unsere Vereinbarung zur Miete zusammen.|말씀 나눈 대로 임대료에 관한 합의를 정리합니다.
Die Erhöhung erfolgt nicht in einem Schritt, sondern in zwei Stufen.|인상은 한 번에가 아니라 두 단계로 합니다.
Ab Januar steigt die Kaltmiete um 30 Euro, ab dem folgenden Januar um weitere 30 Euro.|1월부터 순 임대료가 30유로 오르고 이듬해 1월부터 30유로 더 오릅니다.
Im Gegenzug lassen Sie die Fenster im Wohnzimmer bis Oktober erneuern.|그 대신 10월까지 거실 창문을 교체해 주십니다.
Sollten sich die Arbeiten verzögern, verschiebt sich auch die erste Stufe.|공사가 늦어지면 첫 단계도 미뤄집니다.
Die übrigen Punkte des Mietvertrags bleiben unberührt.|임대차 계약의 나머지 조항은 그대로입니다.
Ich wäre Ihnen dankbar, wenn Sie mir dies kurz bestätigen könnten.|간단히 확인해 주시면 감사하겠습니다.
Mit freundlichen Grüßen, Soyeon Park|삼가 인사드립니다. 박소연`, qs: `인상 방식은?|두 단계로 30유로씩|한 번에 60유로|동결|세 단계 >> in zwei Stufen.
집주인이 해 주기로 한 것은?|거실 창문 교체|부엌 수리|관리비 면제|이사 지원 >> Fenster bis Oktober erneuern.
공사가 늦어지면?|첫 인상도 미뤄진다|계약이 끝난다|인상액이 두 배가 된다|아무 영향 없다 >> verschiebt sich auch die erste Stufe.` },
  gate: { qs: `집주인이 120유로 인상을 말해요. 부드럽게 난색을 표하면?|Ich fürchte, das wird für mich schwierig.|Nein, das zahle ich nie und nimmer, basta.|Sie spinnen wohl.|Ist mir egal, machen Sie doch. >> Ich fürchte …로 완곡하게 어렵다고 말해요.
"공사를 해 주신다는 조건이라면 동의할 수 있어요."는?|Ich wäre einverstanden, unter der Bedingung, dass Sie die Heizung erneuern.|Ich wäre einverstanden, unter der Bedingung, dass Sie erneuern die Heizung.|Ich wäre einverstanden, unter die Bedingung, dass Sie die Heizung erneuern.|Ich wäre einverstanden, vorausgesetzt Sie die Heizung erneuern. >> unter + 3격 der Bedingung, dass 절 동사는 끝이에요.
"중간에서 절충할 수 있을까요?"는?|Könnten wir uns vielleicht in der Mitte treffen?|Könnten wir vielleicht in die Mitte treffen uns?|Könnten wir uns vielleicht in der Mitte getroffen?|Könnten wir uns vielleicht in die Mitte treffen? >> in der Mitte(위치)예요.
"단계적으로 올리는 것은 어떨까요?"는?|Wäre es denkbar, die Miete schrittweise anzuheben?|Wäre es denkbar, die Miete schrittweise anheben zu?|Wäre es denkbar, die Miete schrittweise zu anheben?|Ist es gedacht, die Miete schrittweise anzuheben worden? >> 분리동사의 zu는 전철 뒤 anzuheben이에요.
"합의하지 않으면 현재 금액이 유지됩니다."는?|Andernfalls bleibt es beim bisherigen Betrag.|Andernfalls es bleibt beim bisherigen Betrag.|Sonst bleibt beim es bisherigen Betrag.|Andernfalls bleibt es bei der bisherigen Betrag. >> andernfalls 뒤에 동사, der Betrag → beim이에요.` },
});

U.fill('de', 'S5-10', {
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Das ist natürlich ironisch gemeint.** — 당연히 반어로 한 말이에요.
- **Na, super.** — 참 잘됐네(안 잘됐다는 뜻).
- **Nicht gerade pünktlich.** — 딱히 시간을 잘 지키는 건 아니네요.

## 한국어와 비교
한국어에도 '잘한다, 잘해' 같은 반어가 있어요. 독일어권의 반어는 표정과 억양 변화가 작을 수 있어서(trockener Humor, 무표정 유머) 말의 내용과 상황이 어긋나는지를 봐야 해요. das Kabarett은 정치와 사회를 날카롭게 풍자하는 무대이고, 가벼운 웃음 중심의 die Comedy와 구별해 말하곤 해요.

## 규칙 1: 반어를 알아차리는 신호
| 신호 | 예 |
| 상황과 정반대의 칭찬 | (비를 맞으며) Herrliches Wetter heute! |
| na + 좋은 말 | Na, toll. / Na, prima. |
| 지나친 과장 | Nur drei Stunden Verspätung – ein Rekord an Pünktlichkeit! |
| ja, ja / klar | Ja, klar, die Bahn ist schuldlos. |

## 규칙 2: 절제와 완곡
반대로 작게 말해 크게 뜻하는 방법도 많아요.
- nicht gerade + 형용사: nicht gerade billig (꽤 비싸다)
- nicht ganz ohne: 만만치 않다
- Da ist noch Luft nach oben. 더 잘할 여지가 많다(부족하다)
- ein Stündchen(축소형)으로 긴 기다림을 가볍게 말하기

## 규칙 3: 받아치는 법
- 맞장구: Immerhin sitzen wir warm. 그래도 따뜻하게 앉아 있잖아요.
- 더하기: Und das Bordbistro ist sicher auch gleich zu.
- 빠지기: Na ja, man nimmt's mit Humor.
처음 보는 사람 앞에서는 상황(Situation)을 놀리고 사람은 놀리지 않는 것이 안전해요.

## 규칙 4: 웃을 자리와 선
| 비교적 괜찮음 | 조심 |
| 날씨, 지연, 관료주의, 자기 자신 | 외모, 출신, 종교, 질병 |
| 권력자의 행동 풍자 | 약자를 깎아내리기 |
나치 시대와 홀로코스트를 가벼운 농담거리로 삼는 것은 큰 금기예요. 확실치 않으면 웃기 전에 Wie ist das gemeint?라고 물어요.

## 자주 하는 실수
- 반어를 글자대로 받기: "Toll!"에 Freut mich! → 상황을 먼저 보세요.
- ✗ Das ist ein Ironie. → ✓ Das ist Ironie. / Das ist ironisch.
- 농담이 지나쳤을 때 변명만 하기 → War nur Spaß, tut mir leid.

## 확인 문제
?? Nicht gerade ein Schnäppchen.의 속뜻은? :: 싸지 않다, 꽤 비싸다는 뜻이에요.
?? 열차 옆자리 승객이 "Die Bahn hat es heute wieder eilig."라고 하면? :: 늦어진 상황의 반어예요. Ja, rasend schnell.처럼 가볍게 받아요.

## 요약
| 장치 | 예 | 속뜻 |
| 반어 칭찬 | Na, super. | 별로다 |
| 절제 | nicht gerade billig | 비싸다 |
| 과장 | seit einer Ewigkeit | 오래 |
| 확인 | Wie ist das gemeint? | 진심인지 묻기 |`,
  listen: { scene: '가상의 카바레 무대. 한 연주자가 관공서를 풍자해요.', lines: `Guten Abend! Schön, dass Sie da sind, obwohl Sie vermutlich einen Termin beim Amt hätten.|안녕하세요! 와 주셔서 반갑습니다. 관청 예약이 있으실 텐데도 말이죠.
Ach nein, stimmt, einen Termin bekommt man ja erst im Herbst.|아, 맞다. 예약은 가을에나 잡히죠.
Ich war letzte Woche dort. Ein wunderbarer Ort, um zur Ruhe zu kommen.|지난주에 다녀왔어요. 마음을 가라앉히기에 정말 훌륭한 곳이더군요.
Man zieht eine Nummer und hat endlich Zeit für die großen Fragen des Lebens.|번호표를 뽑으면 드디어 인생의 큰 물음에 쓸 시간이 생깁니다.
Zum Beispiel: Wird meine Nummer noch zu meinen Lebzeiten aufgerufen?|예를 들면, 내 번호가 살아생전에 불릴까?
Die Verwaltung ist übrigens voll digital. Man darf das Formular online herunterladen.|참고로 행정은 완전히 디지털입니다. 서식을 온라인에서 내려받을 수 있거든요.
Danach druckt man es aus und bringt es persönlich vorbei.|그다음 인쇄해서 직접 들고 가면 됩니다.
Fortschritt, meine Damen und Herren, nicht gerade im Eiltempo, aber immerhin.|발전입니다, 여러분. 딱히 쾌속은 아니지만 그래도요.`, qs: `"Ein wunderbarer Ort, um zur Ruhe zu kommen"의 속뜻은?|기다리는 시간이 끝없이 길다|시설이 정말 편안하다|관청에서 명상을 가르친다|조용해서 추천한다 >> 긴 대기를 반어로 칭찬했어요.
"voll digital"이 풍자인 까닭은?|내려받은 뒤 인쇄해 직접 가져가야 해서|온라인 서식이 없어서|모든 일이 자동이라서|방문이 금지돼서 >> 디지털이라면서 직접 방문이에요.
풍자의 대상은?|관청의 느린 행정|관객의 게으름|연주자의 건강|가을 날씨 >> 관청 예약과 대기를 놀려요.
"nicht gerade im Eiltempo"의 뜻은?|꽤 느리다|매우 빠르다|적당히 빠르다|멈추지 않는다 >> nicht gerade의 절제 표현이에요.` },
  read: { title: '풍자 칼럼: 사랑하는 나의 지연', intro: '읽기 전에: 가상의 풍자 글이에요. 글자 뜻과 속뜻을 나눠 읽어 보세요.', lines: `Ich möchte heute eine Lanze für die Verspätung brechen.|오늘은 지연을 변호해 보려 한다.
Wo sonst bekommt man so viel Freizeit geschenkt?|달리 어디서 이렇게 많은 여가를 선물받겠는가?
Gestern durfte ich eine volle Stunde lang einen Bahnsteig in der Provinz bewundern.|어제는 시골 승강장을 꼬박 한 시간 감상할 수 있었다.
Ein Automat, eine Bank, eine Taube – mehr Kultur geht kaum.|자판기, 벤치, 비둘기 한 마리. 이보다 풍성한 문화는 없다.
Die Durchsage entschuldigte sich so herzlich, dass ich fast gerührt war.|안내 방송의 사과가 어찌나 따뜻한지 감동할 뻔했다.
Beim fünften Mal ließ die Rührung allerdings etwas nach.|다만 다섯 번째부터는 감동이 다소 줄었다.
Manche Reisende schimpfen, was ich völlig unverständlich finde.|화를 내는 승객도 있는데 나는 도무지 이해가 안 된다.
Schließlich haben sie nur ihren Anschluss, den Termin und die gute Laune verpasst.|그래 봐야 환승편과 약속과 기분을 놓쳤을 뿐인데 말이다.`, qs: `"eine Lanze brechen für"의 뜻은?|…을 편들다|…을 공격하다|…을 잊다|…을 고치다 >> 여기서는 반어로 지연을 편드는 거예요.
"mehr Kultur geht kaum"의 속뜻은?|볼 것이 거의 없다|박물관이 훌륭하다|공연이 열렸다|문화 행사가 너무 많다 >> 자판기와 비둘기뿐이에요.
사과 방송에 대한 태도는?|되풀이되니 감흥이 없어졌다|점점 더 감동했다|한 번도 못 들었다|직원에게 감사했다 >> Beim fünften Mal ließ die Rührung nach.
마지막 문장의 참뜻은?|승객이 화낼 만하다|승객이 지나치다|아무 손해도 없다|기분이 좋아졌다 >> 놓친 것을 늘어놓아 반대를 뜻해요.` },
  gate: { qs: `열차가 70분 늦었어요. 옆 승객이 "Na, immerhin fahren wir heute noch."라고 해요. 분위기에 맞는 대답은?|Ja, man wird richtig bescheiden.|Das ist keine Pünktlichkeit. Laut Fahrplan sind Sie falsch.|Wie wunderbar, ich freue mich aufrichtig und ganz ernsthaft!|Sie sind selbst schuld. >> 상황을 함께 놀리는 가벼운 맞장구가 좋아요.
"Die Bahn: pünktlich wie immer."(늦은 열차 앞)의 속뜻은?|또 늦었다|늘 정시다|지금 출발한다|시간표가 바뀌었다 >> 상황과 반대되는 말이 반어예요.
"Nicht gerade ein Schnellzug."의 뜻은?|꽤 느린 열차다|특급 열차다|열차가 아니다|방금 빨라졌다 >> nicht gerade는 절제된 부정이에요.
농담인지 헷갈릴 때 묻는 말은?|Wie ist das jetzt gemeint?|Wie ist das jetzt gemeint worden sein?|Was meinst das du?|Wie meinen ist das? >> 상태 수동 ist … gemeint예요.
안전하지 않은 농담은?|다른 승객의 억양을 흉내 내며 놀리기|자기 자신의 실수 웃기|지연 상황 비틀기|날씨 불평하기 >> 사람의 출신·특징을 놀리면 선을 넘어요.` },
});

U.fill('de', 'S5-11', {
  meet: { scene: '빈의 오래된 카페. 종업원이 처음 온 손님을 맞아요. 서로 Sie를 써요.', lines: `A: Grüß Gott! Was darf's denn sein?|안녕하세요! 뭘 드릴까요?
B: Grüß Gott. Was ist denn eine Melange?|안녕하세요. 멜랑주가 뭔가요?
A: Kaffee mit heißer Milch und Milchschaum, so ähnlich wie ein Cappuccino.|뜨거운 우유와 거품을 얹은 커피예요. 카푸치노와 비슷하죠.
B: Dann nehme ich eine. Und dazu vielleicht etwas Süßes?|그럼 그걸로 할게요. 단것도 뭐 있을까요?
A: Wir hätten heute Topfenstrudel und Marillenkuchen.|오늘은 토펜슈트루델과 살구 케이크가 있어요.
B: Topfen, das ist Quark, oder?|토펜이면 크박 맞죠?
A: Genau. Mit Schlagobers?|맞아요. 생크림을 얹을까요?
B: Ja, gern. Seit wann gibt es dieses Café?|네, 좋아요. 이 카페는 언제부터 있었나요?
A: Schon ewig. Heuer im Jänner haben wir renoviert, sonst schaut alles aus wie früher.|아주 오래됐죠. 올해 1월에 수리한 것 말고는 옛 모습 그대로예요.
B: Schön. Dann bleibe ich ein bisserl länger.|좋네요. 그럼 조금 더 있다 갈게요.` },
  listen: { scene: '빈의 시장에서 상인과 손님이 나누는 말. 오스트리아 어휘를 독일 표준어와 짝지어 들어 보세요.', lines: `Grüß Sie! Die Paradeiser sind heute ganz frisch.|어서 오세요! 토마토가 오늘 아주 싱싱해요.
Ich hätte gern ein Kilo Erdäpfel und etwas Vogerlsalat.|감자 1킬로하고 마타리상추 좀 주세요.
Darf's ein bisserl mehr sein?|조금 더 넣어 드려도 될까요?
Ja, passt. Haben Sie auch Fisolen?|네, 괜찮아요. 깍지콩도 있나요?
Leider aus. Aber der Karfiol ist sehr schön.|아쉽게 다 팔렸어요. 대신 콜리플라워가 아주 좋아요.
Dann nehme ich einen. Und ein Sackerl, bitte.|그럼 하나 주세요. 봉투도요.
Das macht sieben Euro achtzig.|7유로 80센트입니다.
Bitte schön. Auf Wiederschauen!|여기요. 안녕히 계세요!`, qs: `"Paradeiser"는 독일 표준어로?|Tomaten|Kartoffeln|Aprikosen|Bohnen >> 오스트리아 동부의 토마토예요.
손님이 사지 못한 것은?|Fisolen|Erdäpfel|Karfiol|Vogerlsalat >> Leider aus.
"Sackerl"은?|봉투|자루 모양 빵|거스름돈|저울 >> 독일의 die Tüte예요.
"Darf's ein bisserl mehr sein?"은 언제 하는 말일까요?|달아 보니 주문량보다 조금 넘을 때|값을 깎아 줄 때|문을 닫을 때|덤을 거절할 때 >> 양이 조금 넘어도 되는지 묻는 말이에요.` },
  gate: { qs: `빈의 시장에서 "Kren"이 뭔지 확인하는 말은?|Entschuldigung, was ist Kren? Ist das Meerrettich?|Entschuldigung, was ist der Kren auf Koreanisch gemacht?|Kren, was soll das, reden Sie Deutsch!|Entschuldigung, was ist Kren ist? >> 정중히 묻고 아는 말로 확인해요. Kren은 서양고추냉이예요.
"Erdäpfel"에 해당하는 독일 표준어는?|die Kartoffeln|die Äpfel|die Erdbeeren|die Erdnüsse >> 직역하면 '땅의 사과'지만 감자예요.
"Schlagobers"는?|Schlagsahne|Quark|Frischkäse|Vanillesoße >> 독일의 die Sahne, 거품 낸 것이에요.
"올해 살구가 일찍 나왔네요."를 오스트리아식으로 하면?|Heuer gibt es die Marillen früh.|Heute Jahr gibt es die Marille früh sind.|Heuer die Marillen gibt es früh.|Jänner gibt es die Marillen heuer früh sind. >> heuer = 올해, die Marille = 살구.
가게를 나서며 하는 오스트리아·남독일 인사로 알맞은 것은?|Auf Wiederschauen!|Auf Wiederhören!|Guten Appetit!|Herein! >> Wiederhören은 전화에서만 써요.` },
});

U.fill('de', 'S5-12', {
  meet: { scene: '취리히 사무실 첫날. 동료가 방언 섞인 말을 하자 새 직원이 되물어요. 스위스에서는 ß 대신 ss를 써요. 서로 du를 써요.', lines: `A: Grüezi! Du bisch sicher die neui Kollegin?|안녕! 새로 온 동료 맞지?
B: Grüezi. Entschuldigung, könntest du bitte Hochdeutsch sprechen?|안녕하세요. 미안한데 표준어로 말해 줄 수 있을까?
A: Aber sicher. Ich habe gefragt, ob du die neue Kollegin bist.|그럼. 새 동료가 맞느냐고 물은 거야.
B: Ja, ich bin Hana. Ich verstehe noch nicht viel Dialekt.|응, 나는 하나야. 방언은 아직 잘 못 알아들어.
A: Kein Problem. Kommst du um neun mit zum Znüni?|괜찮아. 9시에 즈뉘니 같이 갈래?
B: Znüni? Ist das eine Pause?|즈뉘니? 쉬는 시간이야?
A: Genau, eine kleine Pause mit etwas zu essen.|맞아, 간단히 먹는 오전 휴식이야.
B: Gern. Ich bin übrigens mit dem Velo da. Wo kann ich es parkieren?|좋아. 참, 자전거를 타고 왔는데 어디에 세우면 돼?
A: Hinten im Hof. Pass auf, das Trottoir davor ist schmal.|뒤뜰에. 앞쪽 보도가 좁으니 조심해.
B: Merci vielmal!|정말 고마워!` },
  sound: { note: `## 스위스 표준어는 방언과 달라요
스위스 사람이 말하는 표준어(Schweizer Hochdeutsch)는 방언(Schweizerdeutsch)이 아니에요. 문법과 낱말은 표준어에 가깝고 억양과 몇몇 소리가 달라요. 사람과 지역에 따라 차이가 커요.

## 자주 들리는 특징
- **첫음절 강세**: 외래어에서 앞에 힘을 주는 일이 많아요. MERci, BÜro, BILlett.
- **부드러운 s**: 낱말 첫머리의 s도 목청을 거의 울리지 않아요.
- **-ig**: König, wenig의 끝을 [이크]에 가깝게 내는 일이 많아요.
- **성문 파열이 약함**: beobachten, am Abend가 매끄럽게 이어져요.
- **r과 ch**: r을 혀끝으로 굴리거나 ch를 목 깊은 곳에서 내는 사람이 많아요.

## 낱말도 함께 익혀요
발음이 낯설 때 실제로는 낱말이 달라서 못 알아듣는 경우가 많아요. das Billett(표), das Velo(자전거), das Tram(전차), das Trottoir(보도)처럼 프랑스어에서 온 말이 자주 들려요. 못 알아들었으면 아는 척하지 말고 Könnten Sie das bitte wiederholen?이라고 되물으세요.

## 듣기 요령
한 소리씩 잡으려 하지 말고 억양의 오르내림에 익숙해지세요. 말하는 속도는 느긋한 편이라도 억양이 낯설 수 있어요. 따라 할 때는 스위스 발음을 흉내 내기보다 자기 표준 발음으로 말하되 낱말만 현지에 맞추면 충분해요.`, lines: `Grüezi mitenand.|여러분, 안녕하세요.
Merci vielmal für die Auskunft.|알려 주셔서 정말 고마워요.
Ich brauche ein Billett nach Bern.|베른행 표가 필요해요.
Könnten Sie das bitte auf Hochdeutsch sagen?|표준어로 말씀해 주시겠어요?
Mein Velo steht am Bahnhof.|제 자전거는 역에 있어요.
Am Abend bin ich im Büro.|저녁에는 사무실에 있어요.
Das Tram kommt in wenigen Minuten.|전차가 몇 분 뒤에 와요.` },
  listen: { scene: '취리히 시내 전차와 가게에서 들리는 말(표준어). 스위스식 철자라 ß가 없어요.', lines: `Nächster Halt: Paradeplatz.|다음 정류장은 파라데 광장입니다.
Wegen Bauarbeiten in der Bahnhofstrasse verkehrt das Tram heute nur bis Stadelhofen.|반호프 거리 공사로 오늘 전차는 슈타델호펜까지만 운행합니다.
Bitte steigen Sie dort auf den Ersatzbus um.|거기서 대체 버스로 갈아타 주세요.
Grüezi, was hätten Sie gern?|어서 오세요, 뭘 드릴까요?
Zwei Gipfeli und ein Stück Nidelkuchen, bitte.|크루아상 두 개와 크림 케이크 한 조각 주세요.
Möchten Sie ein Säckli dazu?|봉투 드릴까요?
Nein danke, das geht so.|아니요, 괜찮아요.
Das macht neun Franken fünfzig. Merci, adieu!|9프랑 50입니다. 고맙습니다, 안녕히 가세요!`, qs: `전차는 오늘 어디까지 가나요?|Stadelhofen|Paradeplatz|Bahnhofstrasse 끝|Bern >> nur bis Stadelhofen.
거기서 갈아탈 것은?|대체 버스|기차|다른 전차|배 >> auf den Ersatzbus.
"Gipfeli"는?|크루아상|작은 산|감자튀김|사탕 >> 독일의 das Hörnchen/Croissant이에요.
계산 금액은?|9프랑 50|19프랑 50|9유로 15|50프랑 9 >> neun Franken fünfzig.` },
  gate: { qs: `방송의 "verkehrt heute nicht"를 표준어로 옮기면?|fährt heute nicht|ist heute verkehrt herum|hat heute keinen Verkehr gemacht|fährt heute rückwärts >> verkehren = 운행하다.
"Sie müssen das Billett am Perron zeigen."을 독일의 표준어로?|Sie müssen die Fahrkarte am Bahnsteig zeigen.|Sie müssen die Speisekarte im Büro zeigen.|Sie müssen das Ticket im Flugzeug zeigen.|Sie müssen den Ausweis an der Kasse zeigen. >> Billett = 표, Perron = 승강장.
점원의 말을 못 알아들었어요. 알맞은 부탁은?|Entschuldigung, könnten Sie das bitte auf Hochdeutsch wiederholen?|Entschuldigung, können Sie bitte richtiges Deutsch lernen?|Reden Sie nicht so komisch.|Entschuldigung, könnten Sie das bitte wiederholt Hochdeutsch? >> Hochdeutsch를 부탁해요. '올바른' 독일어라고 말하면 무례해요.
스위스에서 "Ich parkiere mein Velo."는?|자전거를 세워 둔다|차를 판다|자전거를 산다|공원에 간다 >> parkieren = parken, Velo = Fahrrad.
스위스식 표기로 맞는 것은?|Strasse|Straße|Strase|Strazze >> 스위스는 ß 대신 ss를 써요.` },
});

U.fill('de', 'S5-13', {
  meet: { scene: '독서 모임에서 카프카의 「변신」 첫 부분을 이야기해요. 서로 du를 써요.', lines: `A: „Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, …“ Was für ein Anfang!|"어느 날 아침 그레고르 잠자가 불안한 꿈에서 깨어났을 때…" 대단한 첫머리야!
B: Auf mich wirkt das erschreckend ruhig.|나한테는 섬뜩할 만큼 차분하게 느껴져.
A: Wie meinst du das?|무슨 뜻이야?
B: Der Erzähler berichtet die Verwandlung, als wäre sie nichts Besonderes.|서술자는 변신을 별일 아닌 것처럼 전하잖아.
A: Stimmt. Und Gregor macht sich vor allem Sorgen um seinen Zug und seinen Chef.|맞아. 게다가 그레고르는 무엇보다 기차와 상사를 걱정해.
B: Das lässt sich so deuten, dass die Arbeit ihn längst entfremdet hat.|일이 이미 오래전에 그를 소외시켰다고 해석할 수 있어.
A: Ich lese den Käfer eher als Bild für Krankheit.|나는 벌레를 오히려 병의 비유로 읽어.
B: Im Text steht aber nur „Ungeziefer“, nicht Käfer.|하지만 본문에는 '해충'이라고만 있고 딱정벌레라고는 안 해.
A: Guter Punkt. Gerade diese Unbestimmtheit lässt so viele Lesarten zu.|좋은 지적이야. 바로 그 모호함이 여러 해석을 열어 주지.` },
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Auf mich wirkt der Text beklemmend.** — 이 글은 제게 답답하게 다가와요.
- **Der Erzähler schildert …** — 서술자는 …을 묘사해요.
- **Das lässt sich so deuten, dass …** — 이는 …로 해석할 수 있어요.

## 한국어와 비교
한국어 감상은 '좋았다, 슬펐다'에서 끝나기 쉬워요. 독일어권의 작품 이야기에서는 **느낌 → 근거 문장 → 해석**으로 이어 말하면 설득력이 생겨요. 또 작가(der Autor)와 서술자(der Erzähler)를 섞지 않아요.

## 규칙 1: 줄거리는 현재형
작품 내용을 소개할 때는 보통 현재형을 써요. 원문이 과거형이어도 요약은 현재예요.
- Gregor erwacht und stellt fest, dass er sich verwandelt hat. 그 전 일은 현재완료.

## 규칙 2: 줄거리와 해석 나누기
| 층 | 표현 |
| 내용 | Im Text heißt es … / Die Erzählung handelt von … |
| 인상 | Auf mich wirkt … / Mir fällt auf, dass … |
| 해석 | Das lässt sich als … verstehen. / Man könnte darin … sehen. |
| 근거 | Das zeigt sich daran, dass … / vgl. „…“ |

## 규칙 3: 서술 방식
- der Ich-Erzähler 1인칭 서술자, der auktoriale Erzähler 전지적 서술자
- die personale Perspektive 한 인물의 눈을 따르는 3인칭
- die erlebte Rede 인용 부호 없이 인물의 생각이 서술에 섞이는 방식: Was war mit ihm geschehen?

## 규칙 4: 상징 말하기
- A steht für B. A는 B를 나타내요.
- A kann als Bild für B gelesen werden.
단정보다 könnte, lässt sich로 열어 두고 다른 해석을 인정하면 토론이 이어져요.

## 자주 하는 실수
- ✗ Kafka sagt, ich bin … → ✓ Der Erzähler sagt …
- ✗ Die Geschichte handelt über … → ✓ handelt von …
- ✗ Das deutet, dass … → ✓ Das deutet darauf hin, dass …
- 인용 표시: 독일어는 „ “ 모양을 써요.

## 확인 문제
?? 작가와 서술자는 같은 사람인가요? :: 아니에요. 서술자는 작품 속에서 이야기하는 목소리예요.
?? '이 장면은 고립을 나타낸다'는? :: Diese Szene steht für die Isolation. 또는 Sie lässt sich als Bild der Isolation lesen.

## 요약
| 무엇 | 표현 |
| 인상 | Auf mich wirkt … |
| 서술 | Der Erzähler … |
| 해석 | Das lässt sich so deuten, dass … |
| 근거 | Das zeigt sich daran, dass … |`,
  gate: { qs: `짧은 산문: 한 노인이 매일 빈 우체통을 열어 본다. 줄거리를 소개하는 문장은?|Ein alter Mann öffnet jeden Morgen seinen leeren Briefkasten.|Ein alter Mann wird jeden Morgen öffnen gehabt seinen Briefkasten.|Ich glaube, der Autor ist einsam und alt.|Die Geschichte ist schön und das reicht. >> 줄거리는 현재형으로 사실만 말해요.
해석을 조심스럽게 말하면?|Der leere Briefkasten könnte für das lange Warten auf eine Nachricht stehen.|Der Briefkasten ist ganz sicher der Tod, alles andere ist falsch.|Der Briefkasten steht über das Warten.|Der Briefkasten könnte für das Warten gestanden werden. >> für … stehen + könnte.
"그 점은 그가 편지지를 계속 새로 산다는 데서 드러나요."는?|Das zeigt sich daran, dass er immer wieder neues Briefpapier kauft.|Das zeigt sich darin an, dass er kauft neues Briefpapier.|Das zeigt daran sich, dass er neues Briefpapier kauft an.|Das zeigt sich davon, dass er neues Briefpapier kaufen. >> sich zeigen an → daran, 동사는 끝이에요.
"제게는 마지막 문장이 위로처럼 느껴져요."는?|Auf mich wirkt der letzte Satz tröstlich.|Auf mir wirkt der letzte Satz tröstlich.|Mich wirkt auf den letzten Satz tröstlich.|Auf mich wirkt der letzte Satz wie tröstlich sein. >> auf + 4격 wirken이에요.
작가와 서술자를 바르게 구별한 말은?|Die Autorin lässt hier einen Ich-Erzähler sprechen, dem man nicht ganz trauen kann.|Die Autorin ist die Ich-Figur, also ist alles genau so passiert.|Der Erzähler hat das Buch beim Verlag verkauft.|Autorin und Erzähler sind in jedem Text dieselbe Person. >> 서술자는 작품 속 목소리예요.` },
});

U.fill('de', 'S5-14', {
  meet: { scene: '보고서 지도 면담. 담당자가 구성안을 보고 조언해요. 서로 Sie를 써요.', lines: `A: Worum geht es in Ihrem Bericht?|보고서는 무엇을 다루나요?
B: Gegenstand des Berichts ist die Nutzung der Stadtbibliothek durch junge Erwachsene.|보고서의 대상은 청년층의 시립 도서관 이용입니다.
A: Und wie ist er aufgebaut?|구성은요?
B: Einleitung, Datenlage, Auswertung und zum Schluss Empfehlungen.|서론, 자료 현황, 분석, 마지막에 제언입니다.
A: In der Einleitung fehlt mir noch die Fragestellung.|서론에 연구 물음이 아직 안 보이네요.
B: Die würde ich so formulieren: Warum sinken die Ausleihen, obwohl die Besuche zunehmen?|이렇게 쓰려고요. 방문은 느는데 대출은 왜 줄어드는가?
A: Gut. Woher stammen Ihre Zahlen?|좋아요. 수치는 어디서 나왔죠?
B: Aus dem Jahresbericht der Bibliothek und aus einer eigenen Befragung.|도서관 연간 보고서와 직접 한 설문입니다.
A: Dann geben Sie beide Quellen an und trennen Sie Befunde von Ihrer Meinung.|그럼 두 출처를 밝히고 결과와 의견을 분리하세요.
B: Das werde ich überarbeiten. Vielen Dank.|수정하겠습니다. 감사합니다.` },
  listen: { scene: '보고서를 마친 학생의 3분 요약 발표 앞부분.', lines: `Ich stelle Ihnen kurz die Ergebnisse meines Berichts vor.|제 보고서의 결과를 간단히 소개하겠습니다.
Ausgangspunkt war die Frage, warum in unserer Kantine so viel Essen übrig bleibt.|출발점은 우리 구내식당에 음식이 왜 그렇게 많이 남는가 하는 물음이었습니다.
Dazu habe ich vier Wochen lang die Reste gewogen und sechzig Personen befragt.|이를 위해 4주 동안 남은 음식의 무게를 재고 60명에게 설문했습니다.
Am meisten wird bei den Beilagen weggeworfen.|가장 많이 버려지는 것은 곁들임 음식입니다.
Als Hauptgrund nannten die Befragten zu große Portionen.|응답자가 꼽은 주된 이유는 너무 많은 양이었습니다.
Daraus ergibt sich meine wichtigste Empfehlung, nämlich zwei Portionsgrößen anzubieten.|여기서 가장 중요한 제언이 나옵니다. 곧 두 가지 양을 제공하는 것입니다.
Einschränkend muss ich sagen, dass der Zeitraum recht kurz war.|한계로는 조사 기간이 꽤 짧았다는 점을 말씀드려야 합니다.
Zusammenfassend lässt sich dennoch ein klarer Handlungsbedarf erkennen.|요약하면 그럼에도 조치가 필요하다는 점은 분명합니다.`, qs: `출발 물음은?|왜 음식이 많이 남는가|왜 식당이 비싼가|왜 손님이 줄었는가|무엇을 새로 팔까 >> warum so viel Essen übrig bleibt.
가장 많이 버려지는 것은?|곁들임 음식|주요리|후식|음료 >> bei den Beilagen.
가장 중요한 제언은?|두 가지 양 제공|가격 인하|메뉴 늘리기|설문 중단 >> zwei Portionsgrößen.
밝힌 한계는?|조사 기간이 짧았다|응답자가 없었다|저울이 고장 났다|비용이 컸다 >> der Zeitraum recht kurz war.` },
  read: { title: '보고서 발췌: 도서관 이용 실태', intro: '읽기 전에: 가상의 보고서이고 수치도 가상이에요. 단락 연결어(Im Folgenden, Demgegenüber, Daraus …)를 따라 읽어 보세요.', lines: `Gegenstand des vorliegenden Berichts ist die Nutzung der Stadtbibliothek durch Personen zwischen 18 und 30 Jahren.|본 보고서의 대상은 18~30세의 시립 도서관 이용이다.
Im Folgenden werden zunächst die Datenquellen erläutert.|아래에서는 먼저 자료 출처를 설명한다.
Ausgewertet wurden die Jahresberichte der letzten fünf Jahre sowie eine Befragung von 120 Personen.|최근 5년의 연간 보고서와 120명 설문을 분석했다.
Die Zahl der Besuche ist in diesem Zeitraum um 15 Prozent gestiegen.|이 기간 방문 수는 15퍼센트 늘었다.
Demgegenüber ging die Zahl der Ausleihen deutlich zurück.|이에 반해 대출 건수는 뚜렷이 줄었다.
Die Befragung legt nahe, dass die Räume zunehmend als Lernort genutzt werden.|설문은 공간이 점점 학습 장소로 쓰이고 있음을 시사한다.
So gaben 70 Personen an, vor allem zum Arbeiten zu kommen.|70명은 주로 공부나 일을 하러 온다고 답했다.
Einschränkend ist zu berücksichtigen, dass nur vor Ort befragt wurde.|다만 현장에서만 설문했다는 점을 고려해야 한다.
Daraus ergibt sich die Empfehlung, mehr Arbeitsplätze bereitzustellen.|이로부터 작업 좌석을 더 마련하라는 제언이 나온다.
Abschließend lässt sich festhalten, dass sinkende Ausleihen nicht mit sinkendem Interesse gleichzusetzen sind.|끝으로, 대출 감소를 관심 감소와 동일시해서는 안 된다고 정리할 수 있다.`, qs: `방문과 대출은 어떻게 변했나요?|방문은 늘고 대출은 줄었다|둘 다 늘었다|둘 다 줄었다|방문은 줄고 대출은 늘었다 >> Demgegenüber.
설문에서 70명의 답은?|주로 공부나 일을 하러 온다|책만 빌리러 온다|도서관에 안 온다|행사 때문에 온다 >> vor allem zum Arbeiten.
조사의 한계는?|현장에서만 설문한 것|보고서가 1년 치뿐인 것|응답자가 12명뿐인 것|출처를 밝히지 않은 것 >> nur vor Ort befragt.
제언은?|작업 좌석 늘리기|대출 요금 받기|도서관 줄이기|설문 그만두기 >> mehr Arbeitsplätze bereitzustellen.` },
  gate: { qs: `새 주제(자전거 주차)의 보고서를 여는 문장은?|Gegenstand des Berichts ist die Parksituation für Fahrräder am Bahnhof.|Ich wollte mal was über Räder schreiben, na ja.|Gegenstand des Berichts sind wir die Fahrräder parken.|Gegenstand des Berichts ist über die Parksituation die Fahrräder. >> Gegenstand … ist + 명사구.
"아래에서는 먼저 현황을 설명한다."는?|Im Folgenden wird zunächst die Ausgangslage dargestellt.|Im Folgenden zunächst wird die Ausgangslage dargestellt.|Im Folgenden wird zunächst die Ausgangslage darstellen.|Im Folgenden ist zunächst die Ausgangslage dargestellt worden sein. >> 첫 자리 뒤 동사, werden 수동 + 분사예요.
출처를 밝히는 문장은?|Die Zahlen stammen aus dem Jahresbericht der Stadtwerke.|Die Zahlen stammen von dem Jahresbericht aus heraus kommen.|Die Zahlen habe ich irgendwo gelesen.|Die Zahlen stammen aus der Jahresbericht. >> aus + 3격 dem Bericht예요.
결과와 의견을 구별한 것은?|Die Zählung zeigt, dass abends Plätze fehlen. Meines Erachtens sollte die Stadt neue Bügel aufstellen.|Abends fehlen Plätze, weil ich das so fühle.|Die Stadt ist unfähig, das beweist alles.|Meine Meinung ist eine Messung. >> 조사 결과 다음에 Meines Erachtens로 의견을 표시해요.
3분 요약의 마무리는?|Zusammenfassend lässt sich festhalten, dass vor allem abends Bedarf besteht.|Zusammenfassend lässt sich festhalten, dass besteht vor allem abends Bedarf.|Zusammenfassend ich halte fest mich, dass Bedarf ist.|Zum Anfang lässt sich zusammenfassen nichts. >> dass 절 동사는 끝이에요.` },
});
