// es S5 — 새로 쓴 부분 (need + gate)
U.fill('es', 'S5-01', {
  meet: { scene: '보도국. 취재에서 돌아온 기자가 데스크에게 시청 대변인의 발언을 보고해요.', lines: `A: A ver, ¿qué dijo exactamente el portavoz?|자, 대변인이 정확히 뭐라고 했어요?
B: Aseguró que el ayuntamiento no había recibido ninguna queja antes del derrumbe.|붕괴 전에는 시청에 접수된 민원이 하나도 없었다고 단언했습니다.
A: Pero los vecinos sostienen que habían avisado en marzo.|그런데 주민들은 3월에 알렸다고 주장하잖아요.
B: Se lo pregunté. Contestó que no le constaba y que lo investigarían.|그걸 물었더니, 자기는 아는 바 없고 조사하겠다고 답했습니다.
A: ¿Puso algún plazo?|기한은 말했나요?
B: Dijo que habría un informe antes de que terminara el mes.|이달이 끝나기 전에 보고서가 나올 거라고 했습니다.
A: ¿Y a los afectados?|피해 주민에게는요?
B: Les pidió que no volvieran a sus casas hasta que los técnicos lo autorizaran.|기술진이 허가할 때까지 집에 돌아가지 말아 달라고 당부했습니다.
A: Bien. No escribas que "reconoció" nada, porque no reconoció nada.|좋아요. 아무것도 인정한 게 없으니 "인정했다"고는 쓰지 마세요.
B: Entendido. Pondré que negó haber sido advertido.|알겠습니다. 사전 경고를 받았다는 것을 부인했다고 쓰겠습니다.` },
  listen: { scene: '라디오 저녁 뉴스: 시장의 기자회견을 전하는 리포트(가상)', lines: `La alcaldesa compareció esta tarde para explicar los cortes de agua.|시장은 오늘 오후 단수 사태를 설명하기 위해 기자들 앞에 섰습니다.
Reconoció que la red llevaba años sin renovarse.|시장은 상수도망이 수년째 교체되지 않았다는 점을 인정했습니다.
Sin embargo, negó que el ayuntamiento hubiera actuado tarde.|그러나 시의 대응이 늦었다는 것은 부인했습니다.
Explicó que las obras habían empezado el lunes y que durarían tres semanas.|공사는 월요일에 시작됐고 3주 동안 이어질 것이라고 설명했습니다.
Añadió que, mientras tanto, se repartiría agua en cinco puntos de la ciudad.|그동안에는 시내 다섯 곳에서 물을 나눠 줄 것이라고 덧붙였습니다.
Pidió a los vecinos que no almacenaran más de lo necesario.|주민들에게는 필요 이상으로 물을 쟁여 두지 말라고 당부했습니다.
La oposición, por su parte, exigió que dimitiera el concejal de Obras.|한편 야당은 건설 담당 시의원의 사퇴를 요구했습니다.
Preguntada por esa petición, la alcaldesa respondió que no era el momento de buscar culpables.|이 요구에 대한 질문에 시장은 지금은 책임자를 찾을 때가 아니라고 답했습니다.`, qs: `시장이 인정한 것은?|상수도망이 오래 교체되지 않았다는 것|대응이 늦었다는 것|시의원이 잘못했다는 것|공사가 실패했다는 것 >> Reconoció que la red llevaba años sin renovarse.
공사는 얼마나 걸린다고 했나요?|3주|3일|5주|1년 >> durarían tres semanas.
시의원 사퇴를 요구한 쪽은?|야당|시장|주민 대표|기술진 >> La oposición exigió que dimitiera.
시장이 주민에게 당부한 것은?|물을 필요 이상 저장하지 말 것|집을 비울 것|다섯 곳에 모일 것|단수를 신고하지 말 것 >> que no almacenaran más de lo necesario.` },
  read: { title: '기사: 도서관 폐관 논란', intro: '읽기 전에: 가상의 기사예요. 전달 동사(aseguró, advirtió, pidió …)마다 뒤의 시제와 법을 확인해 보세요.', lines: `El director de la biblioteca municipal anunció ayer que el edificio cerraría en junio.|시립 도서관장은 어제 건물이 6월에 문을 닫을 것이라고 발표했다.
Según explicó, una inspección había detectado daños graves en el techo.|그의 설명에 따르면 점검에서 지붕의 심각한 손상이 발견됐다.
Aseguró que la decisión no tenía relación con los recortes presupuestarios.|그는 이 결정이 예산 삭감과는 관계가 없다고 단언했다.
Varios usuarios, no obstante, pusieron en duda que esa fuera la única razón.|그러나 여러 이용자는 그것이 유일한 이유인지 의문을 제기했다.
Una maestra jubilada recordó que llevaban dos años pidiendo que se arreglaran las goteras.|은퇴한 한 교사는 비 새는 곳을 고쳐 달라고 2년째 요청해 왔다고 상기시켰다.
Advirtió que, si el cierre se prolongaba, muchos niños se quedarían sin un lugar donde estudiar.|폐관이 길어지면 많은 아이가 공부할 곳을 잃게 될 것이라고 그는 경고했다.
El director prometió que se habilitaría una sala provisional en el mercado.|도서관장은 시장 건물에 임시 열람실을 마련하겠다고 약속했다.
También pidió a los lectores que devolvieran los libros antes del día treinta.|또한 이용자들에게 30일 전에 책을 반납해 달라고 요청했다.
Por ahora, no se ha fijado ninguna fecha de reapertura.|현재까지 재개관 날짜는 정해지지 않았다.`, qs: `폐관의 공식 이유는?|지붕의 심각한 손상|예산 삭감|이용자 감소|직원 부족 >> daños graves en el techo.
은퇴 교사가 말한 것은?|2년 전부터 수리를 요청해 왔다|폐관에 찬성한다|새 도서관이 생겼다|책을 반납하지 않겠다 >> llevaban dos años pidiendo que se arreglaran las goteras.
아직 정해지지 않은 것은?|재개관 날짜|폐관 시기|임시 열람실 위치|반납 기한 >> no se ha fijado ninguna fecha de reapertura.` },
  gate: { qs: `시장: "Mañana daremos más datos." 다음 주에 보도할 때는?|La alcaldesa dijo que al día siguiente darían más datos.|La alcaldesa dijo que mañana dan más datos ayer.|La alcaldesa dijo que al día siguiente darán más datos ayer.|La alcaldesa dijo que den más datos al día siguiente. >> 과거 기준의 미래는 조건법 darían, mañana는 al día siguiente예요.
"No usen el ascensor."를 전하면?|Pidió que no usaran el ascensor.|Pidió que no usen el ascensor ayer.|Pidió que no usaban el ascensor.|Pidió que no usarían el ascensor. >> 시킨 말은 접속법으로, 주절이 과거라 usaran이에요.
"Ya hemos abierto una investigación."을 전하면?|Aseguró que ya habían abierto una investigación.|Aseguró que ya habrían abrir una investigación.|Aseguró que ya hayan abierto una investigación.|Aseguró que ya han abrido una investigación. >> 현재완료는 대과거로 옮겨요. abrir의 분사는 abierto예요.
"당국은 위험이 있다는 것을 부인했다."는?|Las autoridades negaron que hubiera peligro.|Las autoridades negaron que habrá peligro.|Las autoridades negaron que haber peligro.|Las autoridades negaron de que hubieran peligros. >> negar que + 접속법, haber(존재)는 단수형이에요.
"¿Cuándo volverá el agua?"라는 기자의 질문을 전하면?|Un periodista preguntó cuándo volvería el agua.|Un periodista preguntó que cuándo vuelva el agua.|Un periodista preguntó cuando volviera el agua que.|Un periodista pidió cuándo volvería el agua. >> 질문은 preguntar + 의문사 + 조건법이에요.` },
});

U.fill('es', 'S5-02', {
  meet: { scene: '퇴근 무렵 사무실. 동료 마누엘의 자리에 외투는 있는데 사람이 없어요.', lines: `A: Qué raro. El abrigo de Manuel sigue aquí y la pantalla está encendida.|이상하네. 마누엘 외투는 그대로 있고 화면도 켜져 있어.
B: Habrá bajado a tomar un café.|커피 마시러 내려갔겠지.
A: ¿Una hora entera? No creo que haya ido solo por un café.|한 시간 내내? 커피 때문에만 갔을 것 같진 않아.
B: Puede que lo hayan llamado del colegio. Su hija estaba resfriada.|학교에서 전화가 왔을 수도 있어. 딸이 감기였잖아.
A: Si fuera eso, se habría llevado el abrigo, con este frío.|그랬다면 외투를 가져갔겠지, 이 추위에.
B: A no ser que saliera corriendo. Mira, las llaves del auto no están.|급히 뛰어나간 게 아니라면 말이야. 봐, 차 열쇠가 없어.
A: Entonces seguramente se ha ido lejos, pero pensaba volver.|그럼 멀리 가긴 했는데 돌아올 생각이었나 봐.
B: O habrá ido a buscar algo al auto y se habrá encontrado con alguien.|아니면 차에 뭘 가지러 갔다가 누굴 만났겠지.
A: Me extraña que no haya avisado.|말도 없이 간 게 이상해.
B: ¿Has mirado el celular? A lo mejor sí avisó y no lo has visto.|휴대폰 봤어? 알렸는데 네가 못 본 걸 수도 있어.` },
  listen: { scene: '추리 라디오극의 한 장면(가상)', lines: `Inspectora, la ventana estaba abierta, pero el suelo está seco.|형사님, 창문은 열려 있었는데 바닥은 말라 있습니다.
¿A qué hora empezó a llover anoche?|어젯밤 비가 몇 시에 시작됐지?
Sobre las once.|11시쯤입니다.
Entonces alguien la habrá abierto después de que dejara de llover, o sea, de madrugada.|그럼 누군가 비가 그친 뒤, 그러니까 새벽에 열었겠군.
El dueño asegura que se acostó a las diez y no oyó nada.|주인은 10시에 잠들어 아무 소리도 못 들었다고 합니다.
Puede que diga la verdad, pero me extraña que el perro no ladrara.|사실일 수도 있지만 개가 짖지 않은 게 이상해.
¿Cree que el ladrón conocía la casa?|도둑이 집을 아는 사람이라고 보십니까?
No me sorprendería que hubiera estado aquí antes.|전에 여기 와 본 적이 있다 해도 놀랍지 않지.
Solo se han llevado el cuadro pequeño. Las joyas siguen en su sitio.|작은 그림 하나만 가져갔습니다. 보석은 그대로고요.
Quien fuera, sabía exactamente lo que buscaba.|누구였든 뭘 찾는지 정확히 알고 있었어.`, qs: `창문은 언제 열렸다고 추측하나요?|비가 그친 뒤 새벽|10시 전|11시 정각|다음 날 낮 >> después de que dejara de llover.
형사가 이상하게 여기는 것은?|개가 짖지 않은 것|보석이 사라진 것|바닥이 젖은 것|주인이 늦게 잔 것 >> me extraña que el perro no ladrara.
사라진 것은?|작은 그림|보석|열쇠|개 >> Solo se han llevado el cuadro pequeño.` },
  read: { title: '빈 배의 수수께끼', intro: '읽기 전에: 가상의 지역 잡지 글이에요. 사실로 말하는 문장과 추측하는 문장을 구별해 보세요.', lines: `Una mañana de abril, unos pescadores hallaron una barca vacía a dos kilómetros de la costa.|4월의 어느 아침, 어부들이 해안에서 2킬로미터 떨어진 곳에서 빈 배를 발견했다.
Dentro había una manta, una taza y un cuaderno empapado.|안에는 담요와 컵, 흠뻑 젖은 공책이 있었다.
¿Qué habría pasado?|무슨 일이 있었던 것일까?
Algunos pensaron que el dueño se habría caído al agua durante la noche.|어떤 이들은 주인이 밤중에 물에 빠졌을 것이라고 생각했다.
Otros no creían que alguien hubiera salido a navegar con aquel temporal.|다른 이들은 누군가 그런 풍랑에 배를 몰고 나갔다고는 믿지 않았다.
Según ellos, lo más probable era que la amarra se hubiera roto.|그들에 따르면 가장 그럴듯한 것은 밧줄이 끊어졌다는 설명이었다.
La taza, sin embargo, estaba llena de café reciente.|그런데 컵에는 내린 지 얼마 안 된 커피가 가득했다.
Si la barca hubiera estado a la deriva toda la noche, las olas habrían volcado la taza.|배가 밤새 떠다녔다면 컵은 파도에 엎어졌을 것이다.
Tres días después apareció el dueño: había pasado el fin de semana en casa de su hermana.|사흘 뒤 주인이 나타났다. 주말을 누이 집에서 보냈던 것이다.
Quién puso allí el café es algo que todavía nadie ha podido explicar.|누가 거기에 커피를 두었는지는 아직 아무도 설명하지 못했다.`, qs: `배에서 발견된 것이 아닌 것은?|지갑|담요|컵|공책 >> una manta, una taza y un cuaderno.
밧줄이 끊어졌다는 설에 걸리는 점은?|최근에 내린 커피가 가득한 컵|공책이 젖은 것|담요가 없는 것|주인이 어부인 것 >> La taza estaba llena de café reciente.
끝까지 풀리지 않은 것은?|누가 커피를 두었는가|주인이 어디 있었는가|배를 누가 발견했는가|폭풍이 있었는가 >> Quién puso allí el café.` },
  gate: { qs: `동료가 연락이 안 돼요. "휴대폰을 집에 두고 왔겠지."는?|Se habrá dejado el celular en casa.|Se haya dejado el celular en casa.|Se habrá dejando el celular en casa.|Se habrá dejar el celular en casa. >> 지난 일의 추측은 미래완료 habrá + 과거분사예요. 스페인에서는 el móvil이라고 해요.
"벌써 출발했을 수도 있어."는?|Puede que ya haya salido.|Puede que ya ha salido.|Puede que ya habrá salido.|Puede de que ya haber salido. >> puede que + haya + 과거분사예요.
"그가 일부러 그랬다고는 생각 안 해."(이미 지난 일)는?|No creo que lo haya hecho a propósito.|No creo que lo habrá hecho a propósito.|No creo que lo haya hacido a propósito.|No creo que lo haber hecho a propósito. >> hacer의 분사는 hecho예요.
메시지 "Ya voy, me quedé sin batería."를 보고 "그래서 답을 못 했던 거구나."|Claro, por eso no habrá podido contestar antes.|Claro, por eso no haya podido contestar antes.|Claro, para eso no habrá podido contestando antes.|Claro, por eso no hubiera podido contestado antes. >> 지난 일의 이유를 짐작할 때 미래완료 habrá podido를 써요.
확신이 가장 강한 말은?|Seguro que se ha ido a casa.|Puede que se haya ido a casa.|Quizá se haya ido a casa.|No sé si se habrá ido a casa. >> seguro que + 직설법이 확신이 가장 강해요.` },
});

U.fill('es', 'S5-03', {
  meet: { scene: '다큐 제작 회의. 한 지역 제빵사의 일대기를 어떻게 풀지 상의해요.', lines: `A: Cuéntame otra vez quién es. ¿Cómo empezó?|누군지 다시 말해 줘. 어떻게 시작했대?
B: Era contable en un banco. Un día se hartó y se puso a hacer pan.|은행 회계 담당이었어. 어느 날 질려서 빵을 굽기 시작했지.
A: ¿Así, de golpe?|그렇게 갑자기?
B: Casi. Al principio se ponía nerviosísimo cada vez que entraba un cliente.|거의. 처음에는 손님이 들어올 때마다 몹시 긴장했대.
A: ¿Y cuándo llegó a ser tan conocido?|그럼 언제 그렇게 유명해졌어?
B: Cuando murió su mujer. Se volvió muy callado y no hacía otra cosa que amasar.|아내가 세상을 떠났을 때. 말수가 아주 적어지고 반죽만 했대.
A: Qué duro. ¿Y el taller para jóvenes?|힘들었겠다. 청년 교실은?
B: Eso vino después. Un muchacho del barrio le pidió trabajo, y acabó enseñando a veinte.|그건 나중이야. 동네 청년이 일자리를 부탁했고, 결국 스무 명을 가르치게 됐어.
A: O sea que se hizo maestro sin proponérselo.|그러니까 마음먹지도 않았는데 스승이 된 거네.
B: Exacto. Y ahora dice que se ha quedado sin tiempo para hacer pan.|맞아. 그런데 이제는 빵 구울 시간이 없어졌대.` },
  listen: { scene: '인물 라디오 다큐의 내레이션(가상의 인물)', lines: `Nadie en su pueblo habría dicho que Amparo llegaría a ser directora de orquesta.|암파로가 오케스트라 지휘자가 되리라고는 고향의 누구도 생각하지 못했을 겁니다.
De niña era tan tímida que se ponía roja si la miraban.|어릴 때는 누가 쳐다보기만 해도 얼굴이 빨개질 만큼 수줍었습니다.
A los quince años se quedó sin padre y tuvo que ponerse a trabajar en una panadería.|열다섯에 아버지를 여의고 빵집에서 일을 시작해야 했습니다.
Por las noches seguía estudiando solfeo.|밤에는 계속 음악 기초를 공부했습니다.
Con los años se fue volviendo más segura, casi terca.|세월이 흐르며 점점 당당해졌고, 고집스럽다 할 만큼 됐습니다.
Se hizo profesora de música y fundó un coro con las vecinas.|음악 교사가 되었고 이웃 여성들과 합창단을 만들었습니다.
Aquel coro acabó convirtiéndose en una orquesta.|그 합창단은 결국 오케스트라가 되었습니다.
Cuando la invitaron a la capital, se puso enferma de los nervios.|수도에 초청받았을 때는 긴장한 나머지 앓아누웠습니다.
Aun así, subió al escenario y no ha vuelto a bajarse.|그래도 무대에 올랐고 그 뒤로 내려오지 않았습니다.`, qs: `어릴 때의 암파로는?|몹시 수줍었다|고집이 셌다|무대를 좋아했다|부유했다 >> era tan tímida que se ponía roja.
오케스트라의 출발점은?|이웃들과 만든 합창단|빵집 동료들|수도의 음악 학교|아버지의 악단 >> Aquel coro acabó convirtiéndose en una orquesta.
수도에 초청받았을 때 어땠나요?|긴장해 앓아누웠지만 무대에 섰다|초청을 거절했다|전혀 긴장하지 않았다|지휘를 그만뒀다 >> se puso enferma de los nervios. Aun así, subió.` },
  gate: { qs: `옛 친구를 만나고 와서: "그 얘기를 듣더니 얼굴이 창백해지더라."는?|Se puso pálido al oírlo.|Se volvió pálido al oírlo de.|Se hizo pálido al oírlo.|Llegó a ser pálido al oírlo. >> 순간적인 상태 변화는 ponerse예요.
"열심히 노력해서 변호사가 됐대."는?|Se hizo abogada a base de esfuerzo.|Se puso abogada a base de esfuerzo.|Se quedó abogada de esfuerzo.|Se volvió a abogada por esforzando. >> 의지·노력으로 얻은 직업·신분은 hacerse예요.
"요즘 걔는 아주 의심이 많아졌어."(성격 변화)는?|Se ha vuelto muy desconfiado.|Se ha puesto muy desconfiar.|Ha llegado a muy desconfiado.|Se ha convertido muy desconfiado. >> 성격의 지속적 변화는 volverse예요. convertirse는 en + 명사가 필요해요.
"담배를 끊더니 살이 쪘고, 점점 느긋해지고 있어."에서 "점점 느긋해지고 있어"는?|se va volviendo más tranquilo|se va volver más tranquilo|va se volviendo de tranquilo|se anda volvido más tranquilo >> ir + 현재분사는 점진적 변화예요.
"그 사고 뒤로 한쪽 귀가 안 들리게 됐대."는?|Se quedó sordo de un oído después del accidente.|Se hizo sordo de un oído después del accidente a propósito.|Se llegó sordo en un oído después del accidente.|Se puso a sordo un oído después del accidente. >> 사건의 결과로 남은 상태는 quedarse예요.` },
});

U.fill('es', 'S5-04', {
  listen: { scene: '지역 상 시상식의 수상 소감(가상)', lines: `Buenas noches. Gracias de corazón.|안녕하세요. 진심으로 감사합니다.
Cuando me llamaron, pensé que se habían equivocado de persona.|연락을 받았을 때 사람을 잘못 찾은 줄 알았습니다.
Porque yo no salvé ningún barrio. Lo salvamos entre todos.|제가 동네를 살린 게 아니니까요. 우리가 함께 살렸습니다.
Fue Doña Carmen quien abrió su garaje cuando no teníamos dónde reunirnos.|모일 곳이 없을 때 차고를 열어 주신 분은 카르멘 여사였습니다.
Fueron los chicos de la secundaria quienes pintaron las paredes.|벽을 칠한 건 고등학생들이었습니다.
Lo único que hice yo fue no callarme.|제가 한 일은 입 다물지 않은 것뿐입니다.
Lo que de verdad importa no es este premio, sino que la plaza vuelva a tener niños.|정말 중요한 건 이 상이 아니라 광장에 다시 아이들이 있는 것입니다.
Es ahí donde se ve si hemos ganado.|우리가 이겼는지는 바로 거기서 드러납니다.
Así que no aplaudan demasiado: el sábado hay que barrer.|그러니 박수는 너무 많이 치지 마세요. 토요일에 비질해야 합니다.`, qs: `차고를 열어 준 사람은?|카르멘 여사|수상자|고등학생들|시장 >> Fue Doña Carmen quien abrió su garaje.
수상자가 자기가 한 일이라고 한 것은?|입 다물지 않은 것|벽을 칠한 것|상을 만든 것|광장을 지은 것 >> Lo único que hice yo fue no callarme.
수상자에게 가장 중요한 것은?|광장에 아이들이 돌아오는 것|이 상|박수|토요일 행사 >> que la plaza vuelva a tener niños.` },
  read: { title: '퇴임 교사에게 바치는 축사', intro: '읽기 전에: 가상의 연설문이에요. 강조 구문과 반복, 청중을 부르는 말에 밑줄을 쳐 보세요.', lines: `Queridos compañeros, queridas familias, querido don Julián:|동료 여러분, 가족 여러분, 그리고 존경하는 훌리안 선생님.
Hay quienes enseñan una materia y hay quienes enseñan una manera de mirar.|과목을 가르치는 사람이 있고, 보는 법을 가르치는 사람이 있습니다.
Don Julián pertenece, sin duda, a los segundos.|훌리안 선생님은 분명 뒤쪽입니다.
No fueron las fórmulas lo que recordamos de sus clases.|우리가 그의 수업에서 기억하는 것은 공식이 아니었습니다.
Lo que recordamos es la paciencia con la que borraba la pizarra y volvía a empezar.|기억하는 것은 칠판을 지우고 다시 시작하던 그 인내입니다.
Fue él quien nos enseñó que equivocarse no es lo contrario de aprender.|틀리는 것이 배움의 반대가 아님을 가르쳐 준 사람이 바로 그였습니다.
Treinta y ocho años ha estado abriendo esa puerta antes que nadie.|38년 동안 그는 누구보다 먼저 저 문을 열었습니다.
Treinta y ocho años preguntando: «¿Y usted qué opina?».|38년 동안 "자네 생각은 어떤가?" 하고 물었습니다.
Hoy somos nosotros los que queremos decirle lo que opinamos.|오늘은 우리가 선생님께 우리 생각을 말씀드리려 합니다.
Opinamos que ha valido la pena. Gracias, maestro.|그만한 가치가 있었다고 생각합니다. 감사합니다, 선생님.`, qs: `연설자가 기억한다고 하는 것은?|칠판을 지우고 다시 시작하던 인내|어려운 공식|엄한 규칙|시험 문제 >> Lo que recordamos es la paciencia.
선생님이 가르쳐 준 것은?|틀리는 것은 배움의 반대가 아니다|공식이 가장 중요하다|묻지 말고 외워라|먼저 온 사람이 이긴다 >> equivocarse no es lo contrario de aprender.
두 번 반복해 강조한 숫자는?|38년|28년|18년|48년 >> Treinta y ocho años.` },
  gate: { qs: `은퇴식: "우리를 처음 믿어 준 사람은 바로 당신이었어요."는?|Fuiste tú quien primero confió en nosotros.|Fuiste tú que quien primero confiaste en nosotros de.|Fue tú lo que primero confió en nosotros.|Eras tú cuyo primero confió en nosotros. >> fue/fuiste + 사람 + quien이에요.
"우리가 가장 그리워할 것은 당신의 웃음이에요."는?|Lo que más vamos a echar de menos es tu risa.|El que más vamos a echar de menos es tu risa.|Lo más que vamos echar menos es tu risa.|Lo que más vamos a echar de menos son tu risa. >> 중성 lo que, 보어가 단수면 es예요.
"당신 덕분에 이 팀이 살아남았어요."를 강조하면?|Fue gracias a ti que este equipo sobrevivió.|Fue gracias a tú que este equipo sobrevivió.|Fue gracias a ti lo este equipo sobrevivió.|Fueron gracias de ti que este equipo sobrevivieron. >> 전치사 뒤에는 ti예요.
"힘든 시간을 함께한 것도 바로 이 방이었죠."는?|Fue en esta sala donde pasamos las horas más difíciles.|Fue esta sala donde en pasamos las horas más difíciles.|Fue en esta sala quien pasamos las horas más difíciles.|Fue en esta sala lo que pasamos las horas más difíciles de. >> 장소를 강조할 때는 en ... donde예요.
청중을 부르며 건배를 청하는 말은?|Queridos amigos, levantemos las copas por Teresa.|Querido amigos, levantamos de las copas a Teresa.|Queridos amigos, levantar las copas para que Teresa.|Queridos amigos, levantemos los copas por Teresa. >> levantemos(…합시다), copa는 여성이에요.` },
});

U.fill('es', 'S5-05', {
  meet: { scene: '신문사 편집실. 칼럼니스트가 다음 칼럼의 논지를 편집자에게 설명해요.', lines: `A: Me has mandado el título, "Contra la prisa". ¿Cuál es exactamente tu tesis?|제목은 받았어요, "서두름에 반대하며". 정확히 논지가 뭔가요?
B: Que confundimos contestar rápido con trabajar bien.|빨리 답하는 것과 일을 잘하는 것을 혼동한다는 거예요.
A: Suena a queja. ¿En qué la apoyas?|투덜거림처럼 들리는데요. 근거는요?
B: Para empezar, en las interrupciones: cada mensaje rompe la concentración.|우선 방해 문제요. 메시지 하나가 올 때마다 집중이 깨지죠.
A: Ahora bien, hay oficios en los que responder tarde es un problema serio.|그렇지만 늦게 답하면 심각한 문제가 되는 직업도 있어요.
B: Por supuesto. De ahí que no proponga apagarlo todo, sino fijar horarios.|물론이죠. 그래서 다 끄자는 게 아니라 시간을 정하자고 하는 거예요.
A: Con todo, el lector dirá que eso es un privilegio de oficinistas.|그래도 독자는 그게 사무직의 특권이라고 할 거예요.
B: Lo abordo en el cuarto párrafo. Es más, empiezo citando a una enfermera.|넷째 단락에서 다뤄요. 게다가 간호사의 말을 인용하며 시작해요.
A: En definitiva, no pides lentitud, sino criterio.|결국 느림이 아니라 분별을 요구하는 거군요.
B: Eso es. Y esa frase me la quedo para el final.|바로 그거예요. 그 문장은 제가 마지막에 가져갈게요.` },
  listen: { scene: '라디오의 1분 칼럼(가상)', lines: `Cada verano se repite la misma discusión: ¿hay que dejar tareas en vacaciones?|여름마다 같은 논쟁이 반복됩니다. 방학 숙제를 내야 할까요?
Quienes los defienden sostienen que, sin práctica, lo aprendido se olvida.|찬성하는 쪽은 연습하지 않으면 배운 것을 잊는다고 주장합니다.
No les falta razón.|일리가 없는 말은 아닙니다.
Ahora bien, repetir cien sumas no es la única forma de practicar.|하지만 덧셈 백 개를 반복하는 것만이 연습은 아닙니다.
Cocinar, leer un mapa o contar el cambio también lo son.|요리하기, 지도 읽기, 거스름돈 세기도 연습입니다.
Además, no todas las familias pueden ayudar por igual.|게다가 모든 가정이 똑같이 도와줄 수 있는 것도 아닙니다.
De ahí que las tareas acaben premiando a quien ya tenía ventaja.|그래서 숙제는 결국 이미 유리한 아이에게 상을 주게 됩니다.
En definitiva, no se trata de prohibir, sino de elegir mejor.|요컨대 금지하자는 것이 아니라 더 잘 고르자는 것입니다.`, qs: `찬성 쪽의 근거는?|연습이 없으면 잊는다|부모가 원한다|교사가 편하다|방학이 너무 길다 >> sin práctica, lo aprendido se olvida.
필자가 드는 다른 연습 방법이 아닌 것은?|덧셈 백 개 풀기|요리하기|지도 읽기|거스름돈 세기 >> 덧셈 반복만이 방법은 아니라고 했어요.
필자의 결론은?|금지보다 잘 골라야 한다|숙제를 전면 금지해야 한다|숙제를 늘려야 한다|가정에 맡겨야 한다 >> no se trata de prohibir, sino de elegir mejor.` },
  gate: { qs: `마감 직전 칼럼 설명: "화면 시간만이 문제가 아니다. 게다가 무엇을 하느냐가 중요하다."의 '게다가, 나아가'는?|Es más,|En cambio,|Por el contrario,|Aun así, >> es más는 앞 주장을 한 단계 더 밀고 나가요.
"부모들은 걱정한다. 그렇다 해도 금지는 답이 아니다."는?|Los padres están preocupados. Aun así, prohibir no es la solución.|Los padres están preocupados. De ahí que prohibir no es la solución.|Los padres están preocupados. Es decir de, prohibir no es la solución.|Los padres están preocupados. Por lo tanto aunque, prohibir no sea solución. >> 양보 뒤 반론은 aun así, con todo예요.
"그래서 학교가 규칙을 정하는 것이다."(de ahí que)는?|De ahí que las escuelas fijen normas.|De ahí que las escuelas fijan normas.|De ahí de las escuelas fijar normas que.|De allí que las escuelas fijarán normas. >> de ahí que 뒤는 접속법이에요.
논지를 마무리하는 말은?|En definitiva, el problema no es el aparato, sino el uso.|En definitivo, el problema no es el aparato, pero el uso.|En definitiva de, el problema no es aparato sino que uso el.|Para empezar, ya he dicho todo sino nada. >> '…이 아니라 …'는 no ... sino ...예요.
편집자: "¿No exagera usted?"에 일부 인정하고 답하면?|Puede que sí en el tono; ahora bien, los datos apuntan en esa dirección.|Puede que sí en el tono; ahora bien de que los datos apuntar.|Puede que sí en el tono; sin en cambio, los datos apunten.|Puede de sí; ahora bueno, los datos apuntando. >> ahora bien은 앞을 인정하고 반대 쪽으로 돌릴 때 써요.` },
});

U.fill('es', 'S5-06', {
  meet: { scene: '언어 교환 모임. 선거를 앞두고 한 사람이 자기 나라 제도를 의견 없이 설명해 줘요.', lines: `A: ¿Podrías explicarme cómo se elige al presidente en Corea?|한국에서는 대통령을 어떻게 뽑는지 설명해 줄래?
B: Se elige por voto directo, para un solo mandato de cinco años.|직접 투표로 뽑고, 임기는 5년 단임이야.
A: ¿No puede volver a presentarse?|다시 출마할 수는 없어?
B: No. La Constitución no permite la reelección.|못 해. 헌법이 재선을 허용하지 않아.
A: ¿Y hay segunda vuelta?|결선 투표는 있어?
B: No, gana quien obtiene más votos, aunque no llegue a la mitad.|없어. 과반에 못 미쳐도 표를 가장 많이 얻은 사람이 당선돼.
A: ¿Y eso te parece bien?|너는 그게 괜찮다고 생각해?
B: Hay quienes proponen cambiarlo y quienes prefieren mantenerlo. Te cuento los argumentos de cada lado.|바꾸자는 사람도 있고 유지하자는 사람도 있어. 양쪽 논거를 말해 줄게.
A: ¿No me vas a decir tu opinión?|네 의견은 안 알려 줘?
B: Si quieres, después. Primero, los hechos.|원하면 나중에. 먼저 사실부터.` },
  listen: { scene: '청소년 방송의 제도 해설 코너: 가상의 나라 "발레클라라"', lines: `En la República de Valleclara, las elecciones generales se celebran cada cuatro años.|발레클라라 공화국에서는 총선거를 4년마다 치릅니다.
Pueden votar todos los ciudadanos mayores de dieciocho años inscritos en el padrón.|선거인 명부에 오른 18세 이상 시민이면 누구나 투표할 수 있습니다.
El Congreso está formado por doscientos diputados.|의회는 200명의 의원으로 구성됩니다.
La mitad se elige en distritos, uno por cada zona.|절반은 지역구에서 구역마다 한 명씩 뽑습니다.
La otra mitad se reparte entre los partidos según el porcentaje de votos.|나머지 절반은 득표율에 따라 정당에 배분합니다.
Para obtener escaños por este sistema, un partido necesita al menos el cinco por ciento.|이 방식으로 의석을 얻으려면 정당은 최소 5퍼센트를 얻어야 합니다.
Una vez constituido, el Congreso aprueba las leyes y controla al Gobierno.|의회가 구성되면 법률을 의결하고 정부를 견제합니다.
Si ningún partido tiene mayoría, suele formarse una coalición.|어느 당도 과반이 안 되면 대개 연립 정부가 구성됩니다.`, qs: `선거 주기는?|4년|5년|6년|2년 >> cada cuatro años.
의석의 절반은 어떻게 배분하나요?|득표율에 따라 정당에|대통령이 임명해서|추첨으로|지역 시장이 골라서 >> según el porcentaje de votos.
과반 정당이 없으면?|대개 연립 정부를 만든다|선거를 무효로 한다|대통령이 법을 만든다|의회를 없앤다 >> suele formarse una coalición.` },
  read: { title: '안내문: 투표는 이렇게 진행됩니다', intro: '읽기 전에: 가상의 선거 안내문이에요. se 구문과 절차의 순서를 확인하고, 의견이 섞인 말이 있는지 찾아보세요.', lines: `La jornada electoral comienza a las ocho de la mañana y termina a las seis de la tarde.|선거일 투표는 오전 8시에 시작해 오후 6시에 끝납니다.
Antes de acudir, compruebe en qué mesa le corresponde votar.|가시기 전에 어느 투표소에서 투표해야 하는지 확인하세요.
Al llegar, se presenta un documento de identidad vigente.|도착하면 유효한 신분증을 제시합니다.
Los miembros de la mesa verifican que el nombre figure en el padrón.|투표 관리원이 이름이 명부에 있는지 확인합니다.
Se entrega una boleta, que se marca en una cabina y en secreto.|투표용지를 받아 기표소에서 비밀리에 표시합니다.
Cada persona vota una sola vez y nadie puede obligarla a revelar su elección.|1인 1회 투표하며 누구도 선택을 밝히라고 강요할 수 없습니다.
Una vez cerradas las mesas, se cuentan los votos en presencia de representantes de los partidos.|투표가 마감되면 정당 참관인이 보는 앞에서 개표합니다.
Los resultados provisionales se publican esa misma noche.|잠정 결과는 그날 밤 공개됩니다.
Los definitivos se proclaman una vez resueltas las reclamaciones.|확정 결과는 이의 신청이 처리된 뒤 공표됩니다.`, qs: `투표소에 가서 먼저 내는 것은?|유효한 신분증|투표용지|정당 가입서|이의 신청서 >> se presenta un documento de identidad vigente.
개표는 누가 보는 앞에서 하나요?|정당 참관인|시장|투표자 전원|기자 한 명 >> en presencia de representantes de los partidos.
확정 결과는 언제 발표되나요?|이의 신청 처리 뒤|투표 마감 직후|당일 오전|일주일 전 >> una vez resueltas las reclamaciones.` },
  gate: { qs: `청소년이 물어요. "의원은 어떻게 뽑아요?" 중립적으로 답을 시작하면?|Según la ley, una parte se elige en distritos y otra por listas.|Se elige muy mal, como todo lo que hacen esos políticos.|Según de la ley, una parte se eligen en distritos.|La ley dice que hay que votar al partido bueno. >> 근거를 밝히고 평가어 없이 설명해요. se elige는 una parte에 맞춘 단수예요.
"의원들이 선출된다."를 se 구문으로 하면?|Se eligen los diputados cada cuatro años.|Se elige los diputados cada cuatro años.|Se eligen a los diputados cada cuatro años.|Los diputados se elige cada cuatro años. >> 사물처럼 다루는 복수 주어에는 se eligen이에요. 특정한 사람이 목적어면 se elige a ...를 써요.
사실과 의견 중 '의견'인 문장은?|El sistema actual es claramente injusto.|El Congreso tiene trescientos escaños.|Las elecciones se celebran en abril.|La ley fija la edad mínima en dieciocho años. >> claramente injusto는 평가예요.
"어떤 사람들은 찬성하고, 다른 사람들은 반대해요."는?|Hay quienes están a favor y quienes están en contra.|Hay quien están de favor y quien están contra de.|Han quienes son a favor y quienes son en contra.|Hay los quienes están a favor y los quienes en contra. >> hay quienes ... y quienes ...는 균형 있게 소개하는 틀이에요.
"개표가 끝나면 결과가 발표돼요."는?|Una vez terminado el recuento, se anuncian los resultados.|Una vez terminada el recuento, se anuncia los resultados.|Una vez de terminar el recuento, se anuncian a los resultados.|Una vez terminado el recuento, anuncian se los resultado. >> una vez + 과거분사는 뒤의 명사에 일치해요.` },
});

U.fill('es', 'S5-07', {
  meet: { scene: '회사 임원실. 분석 담당자가 분기 지표를 5분 안에 보고해요.', lines: `A: Tenemos cinco minutos. ¿Cómo va el trimestre?|5분 있어요. 이번 분기는 어떤가요?
B: Las ventas han crecido un cuatro por ciento, pero el margen se ha reducido.|매출은 4퍼센트 늘었지만 마진은 줄었습니다.
A: ¿A qué se debe?|원인이 뭔가요?
B: Sobre todo, al encarecimiento de la materia prima, que ha subido un doce por ciento.|주로 원자재 가격 상승입니다. 12퍼센트 올랐습니다.
A: ¿No podemos trasladarlo al precio?|가격에 반영할 수는 없나요?
B: En parte. Si subiéramos más de un tres, previsiblemente caería la demanda.|일부는 가능합니다. 3퍼센트 넘게 올리면 수요가 떨어질 것으로 보입니다.
A: ¿Y el tipo de cambio?|환율은요?
B: La moneda local se ha depreciado, lo que encarece las importaciones, aunque favorece las exportaciones.|현지 통화 가치가 떨어져 수입은 비싸졌지만 수출에는 유리합니다.
A: ¿Qué prevé para el año?|올해 전망은요?
B: Si se estabilizan los costos, cerraremos cerca del objetivo; si no, convendría revisarlo.|원가가 안정되면 목표에 근접해 마감하고, 그렇지 않으면 목표를 다시 검토하는 게 좋겠습니다.` },
  vocab: `el trimestre|분기|Las cifras del segundo trimestre son positivas.|2분기 수치는 긍정적이에요.
el tipo de cambio|환율|El tipo de cambio se ha disparado.|환율이 치솟았어요. 스페인·중남미 모두 통해요.
el margen|마진, 여유폭|El margen se ha estrechado.|마진이 좁아졌어요.
la materia prima|원자재|La materia prima se ha encarecido.|원자재가 비싸졌어요.
el poder adquisitivo|구매력|Los salarios pierden poder adquisitivo.|임금의 구매력이 떨어지고 있어요.
la tasa de desempleo|실업률|La tasa de desempleo bajó dos décimas.|실업률이 0.2%포인트 내렸어요.
el punto porcentual|퍼센트포인트|Subió un punto porcentual.|1퍼센트포인트 올랐어요.
dispararse|급등하다|Los precios se han disparado.|물가가 급등했어요.
desplomarse|폭락하다|La bolsa se desplomó el lunes.|월요일에 증시가 폭락했어요.
repuntar|반등하다|El consumo repuntó en diciembre.|12월에 소비가 반등했어요.
encarecerse|비싸지다|Se han encarecido los alquileres.|임대료가 올랐어요.
debido a|…때문에|Cayó debido a la sequía.|가뭄 때문에 감소했어요.
a raíz de|…을 계기로, …이후|A raíz de la crisis, se recortaron gastos.|위기 이후 지출을 줄였어요.
se prevé que|…할 것으로 예상된다|Se prevé que la inflación baje.|물가 상승률이 내릴 것으로 예상돼요. 뒤는 접속법이에요.
en términos interanuales|전년 동기 대비|En términos interanuales, creció un 3 %.|전년 동기 대비 3% 늘었어요.
situarse en|(수치가) …에 이르다|El desempleo se sitúa en el 8 %.|실업률은 8%예요.
al alza / a la baja|상승세로 / 하락세로|Revisaron la previsión a la baja.|전망치를 낮춰 잡았어요.`,
  listen: { scene: '경제 라디오의 마감 시황(가상의 수치)', lines: `Cerramos la jornada con noticias de la economía.|오늘 경제 소식으로 마무리합니다.
La inflación se situó en octubre en el seis por ciento interanual, dos décimas menos que en septiembre.|10월 물가 상승률은 전년 동월 대비 6퍼센트로 9월보다 0.2퍼센트포인트 낮아졌습니다.
El descenso se debe principalmente al abaratamiento de la energía.|에너지 가격 하락이 주된 원인입니다.
En cambio, los alimentos siguen encareciéndose y han subido un nueve por ciento en un año.|반면 식품은 계속 올라 1년 새 9퍼센트 상승했습니다.
Por su parte, la moneda nacional perdió un tres por ciento frente al dólar en la última semana.|한편 자국 통화는 지난 한 주 동안 달러 대비 3퍼센트 하락했습니다.
El banco central ha decidido mantener las tasas de interés sin cambios.|중앙은행은 기준 금리를 동결하기로 했습니다.
Los analistas prevén que la inflación continúe bajando, aunque más despacio de lo esperado.|분석가들은 물가 상승률이 계속 내려가되 예상보다 더딜 것으로 봅니다.
Recomiendan prudencia a las empresas que dependen de las importaciones.|수입 의존 기업에는 신중을 권고합니다.`, qs: `10월 물가 상승률은?|6%|9%|3%|6.2% >> se situó en el seis por ciento interanual.
하락의 주된 원인은?|에너지 가격 하락|식품 가격 하락|환율 안정|금리 인상 >> al abaratamiento de la energía.
중앙은행의 결정은?|금리 동결|금리 인상|금리 인하|환율 고정 >> mantener las tasas de interés sin cambios.
주의를 권고받은 곳은?|수입 의존 기업|수출 기업|은행|농가 >> las empresas que dependen de las importaciones.` },
  read: { title: '사내 브리핑: 온라인 판매 동향', intro: '읽기 전에: 가상의 보고 요약이에요. 늘어난 것, 줄어든 것, 원인, 전망을 네 칸으로 정리해 보세요.', lines: `Las ventas en línea aumentaron un quince por ciento respecto al año anterior.|온라인 매출은 전년 대비 15퍼센트 늘었다.
Este canal representa ya casi un tercio de la facturación total.|이 판매 경로는 이미 전체 매출액의 3분의 1에 육박한다.
En las tiendas físicas, por el contrario, se registró un retroceso del cinco por ciento.|반면 오프라인 매장은 5퍼센트 감소를 기록했다.
El avance digital obedece en buena medida a la nueva aplicación.|디지털 부문의 성장은 상당 부분 새 앱 덕분이다.
No obstante, las devoluciones se han duplicado, lo que reduce la ganancia real.|그러나 반품이 두 배로 늘어 실제 이익을 깎아 먹고 있다.
La causa más frecuente es que las tallas no coinciden con las indicadas.|가장 흔한 원인은 치수가 표기와 맞지 않는 것이다.
Se prevé que la tendencia se mantenga durante el próximo semestre.|이 추세는 다음 반기에도 이어질 것으로 예상된다.
Por ello, proponemos revisar la guía de tallas antes de invertir más en publicidad.|따라서 광고에 더 투자하기 전에 치수 안내를 손볼 것을 제안한다.`, qs: `줄어든 것은?|오프라인 매장 매출|온라인 매출|반품|전체 광고비 >> un retroceso del cinco por ciento.
실제 이익을 깎는 것은?|두 배가 된 반품|새 앱|임대료|환율 >> las devoluciones se han duplicado.
제안 내용은?|광고 확대보다 치수 안내를 먼저 손본다|매장을 모두 닫는다|앱을 없앤다|광고를 두 배로 늘린다 >> revisar la guía de tallas antes de invertir más.` },
  gate: { qs: `환율이 급변했어요. 팀에 "달러가 8% 올랐습니다."라고 알리면?|El dólar ha subido un ocho por ciento.|El dólar ha subido en el ocho de ciento.|El dólar se ha subido por ocho ciento.|El dólar ha sido subido ocho por cientos. >> 증감 폭은 subir un ... por ciento예요.
"그 때문에 수입 원가가 비싸질 것으로 예상됩니다."는?|Por eso se prevé que las importaciones se encarezcan.|Por eso se prevé que las importaciones se encarecen ayer.|Por eso se preve de que las importaciones encarecer.|Por eso se prevén que las importaciones se encarezca. >> se prevé que + 접속법 복수 encarezcan이에요.
"가뭄 때문에 커피 값이 급등했어요."는?|El café se ha disparado debido a la sequía.|El café se ha disparado debido de la sequía.|El café ha disparado se debido la sequía.|El café se ha desplomado debido a la sequía y cuesta más. >> debido a + 명사, 급등은 dispararse예요. desplomarse는 폭락이에요.
"3%에서 5%로 올랐다"를 정확히 말하면?|Ha subido dos puntos porcentuales.|Ha subido un dos por ciento de punto.|Ha bajado dos puntos porcentuales.|Ha subido en dos porcentajes puntos. >> 비율끼리의 차이는 puntos porcentuales예요.
"우리 수출에는 오히려 유리합니다."는?|En cambio, favorece nuestras exportaciones.|En cambio de, favorece a que nuestras exportaciones.|En cambio, favorece nuestros exportaciones.|Sin cambio, favorecen nuestra exportaciones. >> en cambio은 대조, exportación은 여성이에요.` },
});

U.fill('es', 'S5-08', {
  listen: { scene: '학회 발표 뒤의 질의응답(가상의 연구)', lines: `Muchas gracias por su exposición. ¿Cuántas personas participaron?|발표 감사합니다. 몇 명이 참여했나요?
Buena pregunta. Participaron ciento veinte estudiantes universitarios.|좋은 질문입니다. 대학생 120명이 참여했습니다.
¿Y cómo midieron las horas de sueño?|수면 시간은 어떻게 측정하셨죠?
Cada participante llevó una pulsera durante dos semanas y además rellenó un diario.|참가자마다 2주 동안 손목 밴드를 착용했고 일지도 썼습니다.
¿Puede afirmarse entonces que dormir poco causa las malas notas?|그렇다면 잠이 부족하면 성적이 떨어진다고 단정할 수 있나요?
No, no iría tan lejos. Lo que observamos es una relación, no una causa.|아니요, 거기까지는 말하지 않겠습니다. 저희가 본 것은 관련성이지 원인이 아닙니다.
Puede que quienes están más estresados duerman menos y además rindan peor.|스트레스가 더 큰 학생이 잠도 덜 자고 성적도 낮을 수 있습니다.
¿Qué harían en un próximo estudio?|다음 연구에서는 무엇을 하시겠습니까?
Ampliaríamos la muestra e incluiríamos a personas que trabajan de noche.|표본을 늘리고 야간 근무자도 포함하겠습니다.`, qs: `참가자는 누구이고 몇 명인가요?|대학생 120명|직장인 120명|대학생 20명|야간 근무자 200명 >> ciento veinte estudiantes universitarios.
수면 측정 방법은?|손목 밴드와 일지|병원 검사만|설문 한 번|부모의 관찰 >> una pulsera y un diario.
발표자가 인정한 한계는?|관련성일 뿐 원인이라고 할 수 없다|밴드가 고장 났다|참가자가 거짓말했다|기간이 2년이라 너무 길다 >> una relación, no una causa.` },
  read: { title: '건강 칼럼: 잠을 저축할 수 있을까', intro: '읽기 전에: 일반인을 위해 새로 쓴 해설 글이에요. 확실한 말과 조심스러운 말(parece, podría)을 구별해 보세요.', lines: `Muchas personas duermen poco entre semana y confían en recuperar el sábado.|많은 사람이 평일에는 적게 자고 토요일에 벌충하리라 믿는다.
Por lo general, a los adultos se les recomienda dormir al menos siete horas cada noche.|일반적으로 성인에게는 매일 밤 최소 7시간의 수면이 권장된다.
Cuando no se cumple ese mínimo, la atención y la memoria se resienten.|이 최소치를 채우지 못하면 주의력과 기억력에 지장이 생긴다.
Dormir más el fin de semana puede aliviar el cansancio.|주말에 더 자면 피로가 덜어질 수 있다.
Sin embargo, no parece que compense del todo los efectos de la falta de sueño.|하지만 수면 부족의 영향을 완전히 메워 주는 것 같지는 않다.
Además, acostarse y levantarse mucho más tarde podría desajustar el reloj interno.|게다가 훨씬 늦게 자고 일어나면 생체 시계가 흐트러질 수 있다.
Es como volver de un viaje largo todos los lunes.|월요일마다 긴 여행에서 돌아오는 것과 비슷하다.
Por eso conviene mantener horarios regulares y apagar las pantallas un rato antes de dormir.|그래서 규칙적인 시간을 지키고 잠들기 얼마 전에는 화면을 끄는 것이 좋다.
Si el problema persiste, lo sensato es consultar con un profesional.|문제가 계속되면 전문가와 상담하는 것이 현명하다.`, qs: `성인에게 권장되는 최소 수면 시간은?|7시간|5시간|10시간|4시간 >> al menos siete horas.
주말 잠에 대한 평가는?|피로는 덜어도 완전히 메우지는 못하는 듯하다|부족분을 완전히 메운다|아무 도움이 안 된다|평일 잠보다 중요하다 >> no parece que compense del todo.
글이 권하는 것은?|규칙적인 수면 시간|월요일 여행|자기 전 화면 보기|평일에 덜 자기 >> conviene mantener horarios regulares.` },
  gate: { qs: `청중에게 쉽게: "이 그래프에서 보시듯, 잠이 부족하면 집중이 어려워집니다."|Como se ve en el gráfico, cuando dormimos poco nos cuesta concentrarnos.|Como se ve en el gráfico, cuando dormimos poco nos cuestan concentrarnos.|Como ve se en la gráfico, cuando dormir poco nos cuesta concentrar.|Como se ven en el gráfico, cuando dormamos poco nos costar concentrarnos. >> nos cuesta + 원형은 단수예요.
"연구는 둘 사이에 관련이 있음을 보여 주지만 원인은 증명하지 않아요."는?|El estudio muestra una relación, pero no demuestra una causa.|El estudio muestra una relación, sino no demuestra una causa.|El estudio enseña una relacionado, pero no demostra una causa.|El estudio muestra un relación, pero no se demuestra de causa. >> demostrar는 demuestra(o→ue), relación은 여성이에요.
"일곱 시간 이상 자는 게 좋습니다."는?|Se recomienda dormir siete horas o más.|Se recomienda de dormir siete horas o más.|Se recomiendan dormir siete horas o más.|Recomienda se a dormir siete o más horas que. >> se recomienda + 원형이에요.
청중의 "낮잠은요?" 질문에 모르는 부분을 솔직히 말하면?|Buena pregunta. Ese punto no lo hemos estudiado, así que no puedo afirmarlo.|Buena pregunta. Claro que sí, todo está demostrado siempre.|Buena pregunta. Ese punto no hemos lo estudiado, así no puedo afirmar.|Buen pregunta. No lo sabo, por eso lo afirmo. >> 근거가 없는 것은 단정하지 않아요. saber의 1인칭은 sé예요.
"화면을 끄는 것이 도움이 될 수 있어요."는?|Apagar las pantallas podría ayudar.|Apagar las pantallas podrían ayudar.|Apagando las pantallas podría de ayudar.|Apague las pantallas podría ayudado. >> 원형 주어는 단수, poder의 조건법 podría로 조심스럽게 말해요.` },
});

U.fill('es', 'S5-09', {
  meet: { scene: '약속 장소. 한 시간이나 기다린 친구가 반어로 맞이해요.', lines: `A: ¡Qué puntual! Solo llevo una hora esperándote.|시간 참 잘 지키네! 겨우 한 시간 기다렸어.
B: Perdona, perdona. Venía volando, pero el autobús tenía otros planes.|미안, 미안. 날아오고 있었는데 버스에게 다른 계획이 있더라.
A: Claro, pobrecito. Seguro que se paró a tomar un café.|그럼, 불쌍한 것. 커피라도 한잔하느라 섰겠지.
B: Bueno, bueno, no te pongas así. ¡Ni que hubieras venido desde la China!|에이, 그러지 마. 누가 보면 넌 중국에서 온 줄 알겠네!
A: He venido desde el sofá, que está lejísimos.|소파에서 왔어. 그게 얼마나 먼데.
B: Entonces te invito yo. Para compensar tu enorme sacrificio.|그럼 내가 살게. 너의 위대한 희생에 보답해야지.
A: Lo dices con ironía, ¿no?|너 그거 비꼬는 거지?
B: ¿Yo? Jamás. Si me conoces.|내가? 절대. 날 알잖아.
A: Precisamente porque te conozco. Pediré lo más caro de la carta.|널 아니까 하는 말이야. 메뉴에서 제일 비싼 걸 시킬 거야.
B: Era broma lo de invitar.|산다는 건 농담이었어.` },
  vocab: `la ironía|반어, 아이러니|No captó la ironía.|그는 반어를 알아채지 못했어요.
el sarcasmo|빈정거림|Contestó con sarcasmo.|빈정대며 대답했어요.
el doble sentido|이중 의미|El chiste juega con el doble sentido.|그 농담은 이중 의미를 이용해요.
el juego de palabras|말장난|Es un juego de palabras intraducible.|번역할 수 없는 말장난이에요.
la viñeta|(신문의) 만평, 한 컷|La viñeta se burla de la burocracia.|그 만평은 관료주의를 비꼬아요.
la sátira|풍자|Es una sátira de la vida de oficina.|사무실 생활에 대한 풍자예요.
la exageración|과장|La gracia está en la exageración.|재미는 과장에 있어요.
el guiño|(암시하는) 눈짓, 오마주|Es un guiño a los lectores mayores.|나이 든 독자를 향한 암시예요.
burlarse de|…을 비웃다|No se burla de nadie en concreto.|특정인을 비웃는 건 아니에요.
captar|알아채다|¿Has captado la indirecta?|돌려 한 말 알아챘어?
la indirecta|돌려 하는 말|Me lanzó una indirecta.|나한테 돌려서 한마디 했어.
tomar el pelo|놀리다|¿Me estás tomando el pelo?|나 놀리는 거야?
hablar en serio|진담으로 말하다|¿Hablas en serio?|진심이야?
tener gracia|재미있다, 웃기다|Tiene gracia, pero es cruel.|웃기긴 한데 잔인해.
no tener ni pizca de gracia|조금도 안 웃기다|Tu broma no tiene ni pizca de gracia.|네 농담 하나도 안 웃겨.
¡Menuda suerte!|운도 참 좋네(반어)|¿Se te ha roto otra vez? ¡Menuda suerte!|또 고장 났어? 운도 참 좋다!
como quien no quiere la cosa|아무렇지 않은 듯 슬쩍|Lo mencionó como quien no quiere la cosa.|그걸 슬쩍 흘렸어요.`,
  listen: { scene: '라디오 코미디언의 짧은 독백(가상)', lines: `Qué maravilla, el progreso.|진보란 얼마나 놀라운지요.
Antes, para hablar con el banco, había que ir y hacer cola como un animal.|전에는 은행과 얘기하려면 가서 짐승처럼 줄을 서야 했죠.
Ahora no. Ahora uno hace cola desde su propia casa, sentadito.|이제는 아닙니다. 이제는 자기 집에 얌전히 앉아서 줄을 섭니다.
Usted llama y una voz amabilísima le dice que su llamada es muy importante.|전화를 걸면 아주 상냥한 목소리가 고객님의 전화는 매우 소중하다고 합니다.
Tan importante que la guardan cuarenta minutos, para que no se gaste.|어찌나 소중한지 닳지 않게 40분 동안 보관해 둡니다.
Luego le piden que pulse uno, dos o nueve, según el tipo de desesperación.|그다음엔 절망의 종류에 따라 1번, 2번, 9번을 누르라고 하죠.
Y cuando por fin contesta un ser humano, se corta.|그리고 마침내 사람이 받으면 끊깁니다.
Yo no me quejo, ¿eh? He aprendido a tocar la guitarra mientras espero.|불평하는 건 아닙니다. 기다리면서 기타를 배웠거든요.`, qs: `화자가 실제로 풍자하는 것은?|전화 상담의 끝없는 대기|은행의 새 건물|기타 학원|진보의 훌륭함 >> 겉으로는 감탄하지만 속뜻은 불만이에요.
"전화를 40분 보관한다"는 말의 속뜻은?|40분이나 기다리게 한다|통화를 녹음해 보관한다|요금을 40분 받는다|전화기를 맡긴다 >> 반어적 과장이에요.
마지막 기타 이야기의 효과는?|대기 시간이 터무니없이 길다는 과장|화자의 음악 실력 자랑|은행에 대한 감사|광고 >> 기타를 배울 만큼 오래 기다렸다는 말이에요.` },
  read: { title: '만평 풀이: "회의에 관한 회의"', intro: '읽기 전에: 가상의 만평을 설명하는 글이에요. 그림의 겉뜻과 속뜻을 나눠 보세요.', lines: `La viñeta muestra una sala con una mesa larguísima y doce personas medio dormidas.|만평에는 아주 긴 탁자와 반쯤 잠든 열두 사람이 있는 회의실이 그려져 있다.
El jefe, muy satisfecho, señala una pizarra.|상사는 아주 흡족한 얼굴로 칠판을 가리킨다.
En ella se lee: «Orden del día: decidir cuándo celebraremos la reunión para preparar la reunión».|칠판에는 "안건: 회의를 준비하는 회의를 언제 열지 결정하기"라고 적혀 있다.
Debajo, el texto dice: «Por fin una empresa que no improvisa».|그 아래에는 "마침내 즉흥적으로 일하지 않는 회사"라는 글귀가 있다.
La gracia no está en la frase, sino en el contraste entre la frase y el dibujo.|웃음은 문구 자체가 아니라 문구와 그림의 대비에서 나온다.
Se elogia la planificación justo cuando vemos que nadie hace nada.|아무도 아무것도 하지 않는 장면에서 바로 계획성을 칭찬하는 것이다.
El dibujante no necesita decir que las reuniones sobran: deja que lo pensemos nosotros.|만화가는 회의가 쓸데없다고 말할 필요 없이 우리가 그렇게 생각하게 둔다.
Un detalle remata la sátira: el reloj de la pared no tiene agujas.|풍자를 마무리하는 세부는 벽시계에 바늘이 없다는 점이다.`, qs: `"Por fin una empresa que no improvisa"의 속뜻은?|쓸데없는 회의를 계획이라 부르는 것을 비꼰다|회사를 진심으로 칭찬한다|즉흥이 중요하다|직원이 부지런하다 >> 그림과 문구가 정반대예요.
웃음의 핵심은?|문구와 그림의 대비|어려운 낱말|긴 탁자의 색|상사의 이름 >> el contraste entre la frase y el dibujo.
바늘 없는 시계가 암시하는 것은?|회의가 끝없이 이어진다|시계가 비싸다|아침 일찍이다|모두 시간을 잘 지킨다 >> 시간이 흘러도 끝이 안 보인다는 장치예요.` },
  gate: { qs: `친구가 비가 쏟아지는데 "¡Qué día tan estupendo para un picnic!"라고 해요. 재치 있게 받으면?|Sí, ideal. Trae el paraguas y los sándwiches flotantes.|No, te equivocas: está lloviendo, ¿no lo sabes?|Gracias, yo también estudio mucho.|El picnic es una comida al aire libre. >> 반어를 알아채고 같은 결로 과장해 받아요.
"¡Ni que fuera el rey!"는 언제 쓰나요?|누가 지나치게 대접받으려 할 때 비꼬며|진짜 왕을 소개할 때|왕이 되고 싶을 때|감사 인사를 할 때 >> '누가 보면 왕인 줄 알겠네'라는 뜻이에요.
만평 설명: "겉으로는 칭찬하지만 사실은 비판해요."는?|Parece que elogia, pero en realidad critica.|Parece que elogie, pero en realidad criticar.|Parece de elogiar, sino en realidad critica que.|Parece que elogia, pero en la realidad de criticando. >> parecer que + 직설법, en realidad예요.
친구가 진담인지 확인할 때는?|¿Lo dices en serio o me estás tomando el pelo?|¿Lo dices en serie o me tomas el peló?|¿Dices lo serio o me estás tomado el pelo?|¿Lo dices de serio o me pelas? >> en serio, tomar el pelo예요.
"돌려서 한마디 한 거, 알아챘어."는?|He captado la indirecta.|He capturado el indirecto.|He captado de la directa.|Me ha captado la indirecta yo. >> captar la indirecta예요.` },
});

U.fill('es', 'S5-10', {
  listen: { scene: '납품 조건을 두고 벌이는 전화 협상(가상의 회사)', lines: `Buenos días, señora Ibarra. Hemos estudiado su propuesta.|안녕하세요, 이바라 씨. 제안을 검토했습니다.
Nos interesa, pero el precio por unidad está fuera de nuestro alcance.|관심은 있는데 단가가 저희 범위를 벗어납니다.
Entiendo. ¿De qué cantidad estaríamos hablando?|알겠습니다. 수량은 어느 정도를 말씀하시는 건가요?
Podríamos pedir quinientas unidades al mes, siempre que bajaran el precio un diez por ciento.|가격을 10퍼센트 내려 주신다면 월 500개를 주문할 수 있습니다.
Un diez es mucho. Podríamos llegar al seis si firman por un año.|10은 큽니다. 1년 계약을 하시면 6까지는 가능합니다.
¿Qué le parece un ocho, con entrega en quince días?|8퍼센트에 15일 내 납품은 어떻습니까?
Quince días es muy justo. Le ofrezco el ocho con entrega en tres semanas.|15일은 너무 빠듯합니다. 8퍼센트에 3주 납품으로 하지요.
De acuerdo, a condición de que el transporte corra por su cuenta.|좋습니다. 운송비를 귀사가 부담하는 조건으로요.
Trato hecho. Le mando hoy mismo el resumen por correo.|합의된 겁니다. 오늘 바로 요약을 메일로 보내겠습니다.`, qs: `처음에 구매 측이 요구한 할인율은?|10%|6%|8%|15% >> siempre que bajaran el precio un diez por ciento.
최종 할인율과 납기는?|8%, 3주|8%, 15일|6%, 3주|10%, 1년 >> el ocho con entrega en tres semanas.
마지막에 붙은 조건은?|운송비는 판매 측 부담|선불 지급|월 1000개 주문|계약 없이 진행 >> que el transporte corra por su cuenta.` },
  read: { title: '합의 요약 메일', intro: '읽기 전에: 가상의 메일이에요. 합의된 조건, 조건절, 다음 단계를 찾아보세요.', lines: `Estimado señor Duarte:|두아르테 씨께.
Tal como acordamos por teléfono, le resumo las condiciones del pedido.|전화로 합의한 대로 주문 조건을 정리해 드립니다.
Suministraremos quinientas unidades mensuales durante un año.|1년 동안 매월 500개를 공급하겠습니다.
El precio incluirá un descuento del ocho por ciento sobre la tarifa actual.|가격에는 현재 단가표 대비 8퍼센트 할인이 적용됩니다.
La primera entrega se realizará en un plazo de tres semanas a partir de la firma.|첫 납품은 서명일로부터 3주 안에 이뤄집니다.
Los gastos de transporte correrán por nuestra cuenta.|운송비는 저희가 부담합니다.
El descuento se mantendrá siempre que el pedido no baje de cuatrocientas unidades.|주문량이 400개 아래로 내려가지 않는 한 할인은 유지됩니다.
En caso de que hubiera algún cambio, deberá comunicarse con un mes de antelación.|변경이 있을 경우에는 한 달 전에 알려야 합니다.
Le adjunto el borrador del contrato para que lo revise antes del viernes.|금요일 전까지 검토하실 수 있도록 계약서 초안을 첨부합니다.
Un cordial saludo, Elena Ibarra.|엘레나 이바라 드림.`, qs: `할인이 유지되는 조건은?|주문량이 400개 이상일 것|500개를 초과할 것|현금 결제|2년 계약 >> siempre que el pedido no baje de cuatrocientas unidades.
변경이 있으면 언제 알려야 하나요?|한 달 전|3주 전|금요일까지|일 년 전 >> con un mes de antelación.
받는 사람이 다음에 할 일은?|금요일 전에 계약서 초안 검토|500개 배송|운송비 지급|전화로 재협상 >> para que lo revise antes del viernes.` },
  gate: { qs: `집주인과 재계약: "2년 계약한다면 월세를 유지해 주실 수 있나요?"|¿Estaría dispuesto a mantener el alquiler si firmáramos por dos años?|¿Estaría dispuesto de mantener el alquiler si firmaríamos por dos años?|¿Estaría dispuesto a mantenga el alquiler si firmamos dos años por?|¿Estará dispuesto a mantener el alquiler si firmáramos de dos años? >> estar dispuesto a + 원형, si + 접속법 과거예요.
"보일러를 고쳐 주신다는 조건이면 3% 인상은 받아들일게요."는?|Aceptaríamos una subida del tres por ciento, siempre que arreglara la caldera.|Aceptaríamos una subida del tres por ciento, siempre que arreglaría la caldera.|Aceptaríamos una subida del tres por ciento, siempre de arreglar usted que la caldera.|Aceptaríamos una subido del tres por ciento, siempre que arreglando la caldera. >> siempre que + 접속법이에요.
"6개월 뒤에 다시 논의하는 건 어떨까요?"는?|¿Qué le parece si lo volvemos a hablar dentro de seis meses?|¿Qué le parece si lo volveremos a hablar dentro de seis meses?|¿Qué le parece si volvamos hablarlo en seis meses después de?|¿Qué le parecen si lo volver a hablar dentro seis meses? >> qué le parece si + 직설법 현재예요.
가격이 너무 높을 때 정중한 말은?|Me temo que esa cifra está fuera de nuestro alcance.|Esa cifra es una estafa, y usted lo sabe.|Temo me que esa cifra es fuera de nuestro alcance.|Me temo de que esa cifra esté afuera a nuestro alcance de. >> me temo que + 직설법은 유감스럽지만 분명한 사실을 부드럽게 전해요.
합의를 확인하며 마무리하면?|Entonces quedamos así: tres por ciento y la caldera antes de diciembre. Trato hecho.|Entonces quedamos en así de: tres ciento y caldera. Trato hacido.|Entonces nos quedamos sin nada. Trato deshecho siempre.|Entonces queda así que: el caldera antes diciembre. Trato hizo. >> 조건을 다시 말하고 trato hecho로 닫아요.` },
});

U.fill('es', 'S5-11', {
  meet: { scene: '라디오 토론 생방송. 진행자와 두 토론자가 도심 관광세를 두고 발언권을 다퉈요.', lines: `A: Señora Peña, su postura en treinta segundos, por favor.|페냐 씨, 30초 안에 입장을 말씀해 주세요.
B: A favor. Quien usa la ciudad debe contribuir a cuidarla.|찬성합니다. 도시를 이용하는 사람은 가꾸는 데도 보태야죠.
C: Si me permite, eso ya lo hace el turista cuando paga el hotel y la comida.|실례지만, 관광객은 숙박비와 식비를 내면서 이미 그렇게 하고 있어요.
B: Déjeme terminar. Ese dinero no llega a la limpieza de las calles.|말씀 끝까지 드리겠습니다. 그 돈은 거리 청소에는 닿지 않아요.
C: Llega a través de los impuestos, digan lo que digan.|누가 뭐라 하든 세금을 통해 닿습니다.
A: Un momento, que hablan los dos a la vez. Señor Ríos, en cuanto al empleo, ¿qué teme?|잠깐만요, 두 분이 동시에 말씀하시네요. 리오스 씨, 일자리 면에서는 뭘 걱정하시죠?
C: Que vengan menos visitantes y cierren negocios pequeños.|방문객이 줄어 작은 가게들이 문을 닫는 것이요.
B: Yo matizaría que hablamos de dos dólares por noche, no de una fortuna.|저는 하룻밤에 2달러 얘기지 거금 얘기가 아니라고 단서를 달겠습니다.
C: Aun así, habría que exigir que se sepa en qué se gasta cada moneda.|그렇다 해도 동전 하나까지 어디에 쓰는지 밝히라고 요구해야 합니다.
B: En eso, por primera vez, estamos de acuerdo.|그 점에서는 처음으로 의견이 같네요.` },
  listen: { scene: '청취자 전화 참여 코너(가상)', lines: `Tenemos en línea a Rosa, desde el puerto. Adelante, Rosa.|항구 쪽에서 로사 씨가 연결됐습니다. 말씀하세요.
Buenas noches. Yo alquilo una habitación a turistas para llegar a fin de mes.|안녕하세요. 저는 생활비를 맞추려고 관광객에게 방 하나를 빌려주고 있어요.
He oído que todos los que alquilamos somos especuladores, y no es justo.|방을 빌려주면 다 투기꾼이라는 말을 들었는데, 부당합니다.
Nadie ha dicho eso, Rosa, pero siga.|그렇게 말한 사람은 없지만 계속하세요.
Si se cobra la tasa, que se cobre a todos, también a los cruceros.|세금을 걷는다면 모두에게, 크루즈에도 걷어야죠.
Los pasajeros bajan unas horas, llenan las calles y se van sin dormir aquí.|승객들은 몇 시간 내려 거리를 가득 메우고는 여기서 자지도 않고 떠나요.
Es un argumento que no había salido todavía. ¿Qué responde la señora Peña?|아직 나오지 않았던 논점이네요. 페냐 씨, 어떻게 답하시겠습니까?
Le doy la razón: una tasa solo por noche dejaría fuera a quienes más saturan el centro.|맞는 말씀입니다. 숙박에만 매기면 도심을 가장 붐비게 하는 이들이 빠지게 되죠.`, qs: `로사는 누구인가요?|생활비를 위해 방을 빌려주는 사람|크루즈 직원|호텔 사장|시의원 >> Yo alquilo una habitación a turistas.
로사의 핵심 주장은?|크루즈 승객에게도 걷어야 한다|세금을 없애야 한다|관광객을 막아야 한다|방 대여를 금지해야 한다 >> que se cobre a todos, también a los cruceros.
페냐 씨의 반응은?|일리 있다고 인정한다|전부 반박한다|답을 피한다|전화를 끊는다 >> Le doy la razón.` },
  read: { title: '토론 진행 원칙 안내', intro: '읽기 전에: 가상의 방송 토론 안내문이에요. 요구와 금지를 말하는 동사 뒤의 접속법을 확인해 보세요.', lines: `Antes de entrar en antena, rogamos a los invitados que lean estas normas.|방송 전에 출연자께서는 이 규칙을 읽어 주시기 바랍니다.
Cada intervención tendrá una duración máxima de un minuto.|발언은 한 번에 최대 1분입니다.
El moderador podrá interrumpir a quien se exceda, sea quien sea.|진행자는 누구든 시간을 넘기면 끊을 수 있습니다.
No permitiremos que se hagan acusaciones sin pruebas.|증거 없는 비난은 허용하지 않습니다.
Pedimos que las críticas se dirijan a las ideas, no a las personas.|비판은 사람이 아니라 주장을 향하게 해 주십시오.
Si alguien cita una cifra, conviene que indique de dónde la ha sacado.|수치를 인용할 때는 출처를 밝히는 것이 좋습니다.
En cuanto a las llamadas de los oyentes, se atenderán por orden de llegada.|청취자 전화는 걸려 온 순서대로 받습니다.
Digan lo que digan los invitados, la emisora no hace suyas sus opiniones.|출연자가 어떤 말을 하든 방송사의 견해는 아닙니다.`, qs: `발언 제한 시간은?|1분|30초|3분|5분 >> un máximo de un minuto.
허용하지 않는 것은?|증거 없는 비난|수치 인용|청취자 전화|반론 >> No permitiremos que se hagan acusaciones sin pruebas.
비판은 무엇을 향해야 하나요?|주장|사람|방송사|진행자 >> a las ideas, no a las personas.` },
  gate: { qs: `청취자 전화에 답하기 전, 진행자에게 끼어들 때는?|Si me permite, quisiera responder a eso.|Si me permite, quisiera respondo a eso.|Si me permita, quisiera de responder en eso.|Si permite me, quisiera responderlo a eso que. >> si me permite + quisiera + 원형이에요.
상대가 말을 끊었을 때 발언권을 지키는 말은?|Déjeme terminar, por favor.|Déjame usted terminar, por favor.|Deje me terminar, por favor.|Déjeme que termino, por favor. >> usted 긍정 명령은 déjeme예요. 대명사는 뒤에 붙고 악센트가 생겨요.
"일자리 문제로 말하자면"은?|En cuanto al empleo,|En cuanto el empleo de,|En cuanto a el empleo,|Cuanto al en empleo, >> en cuanto a + el = al이에요.
"저는 그 점에 단서를 달고 싶습니다."는?|Yo matizaría ese punto.|Yo matizara de ese punto.|Yo matizaría a que ese punto.|Yo me matizaré de punto ese. >> matizar는 타동사이고, 조건법으로 부드럽게 말해요.
"누가 뭐라 하든 저는 찬성입니다."는?|Digan lo que digan, estoy a favor.|Dicen lo que dicen, estoy a favor.|Digan lo que dicen que, estoy de favor.|Dirán lo que digan, soy a favor. >> digan lo que digan은 양보의 굳은 표현이고, 찬성은 estar a favor예요.` },
});

U.fill('es', 'S5-12', {
  meet: { scene: '독서 모임. 가상의 단편 「파란 우산」의 결말을 두고 두 회원의 해석이 갈려요.', lines: `A: ¿Y a ti qué te pareció el final?|너는 결말이 어땠어?
B: Me dejó inquieta. No sabemos si ella sube al tren o se queda.|마음이 뒤숭숭했어. 그녀가 기차를 타는지 남는지 알 수 없잖아.
A: Yo creo que se queda. Si no, ¿por qué iba a abrir el paraguas?|난 남는다고 봐. 아니면 왜 우산을 폈겠어?
B: A mí me da la impresión de que el paraguas no tiene que ver con la lluvia.|난 우산이 비하고는 상관없다는 인상을 받았어.
A: ¿Entonces con qué?|그럼 뭐와 상관있는데?
B: Era de su madre. Abrirlo es como pedirle permiso para marcharse.|어머니 거였잖아. 그걸 펴는 건 떠나도 되냐고 허락을 구하는 것 같아.
A: No lo había visto así. El narrador nunca dice que la madre haya muerto.|그렇게는 못 봤네. 화자는 어머니가 돌아가셨다고 한 번도 말하지 않아.
B: Pero habla de ella siempre en pasado. Ahí está la pista.|하지만 늘 과거형으로 말해. 거기에 단서가 있어.
A: Puede ser. Lo bueno es que el cuento no nos obliga a elegir.|그럴 수도 있겠다. 좋은 건 이 이야기가 선택을 강요하지 않는다는 거야.` },
  listen: { scene: '낭독: 짧은 이야기 「켜진 창」(새로 쓴 가상의 작품)', lines: `Cada noche, al volver del trabajo, Ernesto miraba la ventana del cuarto piso.|에르네스토는 매일 밤 퇴근길에 4층의 창을 올려다보았다.
Siempre estaba encendida, y detrás de la cortina se movía una sombra.|창은 늘 켜져 있었고 커튼 뒤에서는 그림자 하나가 움직였다.
Nunca supo quién vivía allí, pero se acostumbró a desearle buenas noches en voz baja.|거기 누가 사는지는 끝내 몰랐지만 그는 작은 소리로 밤 인사를 건네는 버릇이 생겼다.
Un lunes de enero la ventana apareció a oscuras.|1월의 어느 월요일, 창에는 불이 꺼져 있었다.
El martes también.|화요일에도 그랬다.
El miércoles, Ernesto subió las escaleras sin saber muy bien qué iba a decir.|수요일에 에르네스토는 뭐라고 할지도 모르면서 계단을 올라갔다.
Llamó al timbre y esperó.|초인종을 누르고 기다렸다.
Abrió una anciana con una bombilla en la mano.|손에 전구를 든 노부인이 문을 열었다.
"Menos mal", dijo ella. "Llevo tres noches sin poder darle las buenas noches."|"다행이에요." 노부인이 말했다. "사흘 밤이나 당신께 밤 인사를 못 했거든요."`, qs: `에르네스토의 습관은?|창을 보며 작게 밤 인사하기|노부인에게 편지 쓰기|전구를 갈아 주기|계단 청소하기 >> desearle buenas noches en voz baja.
창이 어두웠던 이유로 암시되는 것은?|전구가 나가서|이사를 가서|도둑이 들어서|커튼을 바꿔서 >> una anciana con una bombilla en la mano.
결말의 반전은?|노부인도 그를 보며 인사하고 있었다|집에 아무도 없었다|그림자는 고양이였다|에르네스토의 어머니였다 >> darle las buenas noches.` },
  gate: { qs: `처음 읽은 이야기의 열린 결말: "제가 보기에는 그는 돌아오지 않을 것 같아요."는?|A mí me da la impresión de que no va a volver.|A mí me da la impresión que de no vaya volver.|Yo me doy impresión de que no va a volver.|A mí me da de impresión a que no volverá. >> me da la impresión de que + 직설법이에요.
"편지는 과거를 상징해요."는?|La carta simboliza el pasado.|La carta simboliza al pasado de.|La carta se simboliza del pasado.|El carta simboliza la pasado. >> simbolizar는 타동사, carta는 여성, pasado는 남성이에요.
"화자는 그녀가 떠났다고 말하지 않아요."는?|El narrador no dice que ella se haya ido.|El narrador no dice que ella se habrá ir.|El narrador no dice que ella haya se ido.|El narrador no dice de que ella se haya ida. >> 부정된 전달은 접속법, 대명사는 haya 앞이에요.
다른 해석을 인정하며 덧붙이면?|No lo había pensado, pero yo lo veo de otra manera.|No había lo pensado, pero yo veo lo de otra manera.|No lo había pensando, sino yo lo veo de otra manera.|No lo he pensar, pero lo veo en otro manera. >> 대명사는 había 앞, manera는 여성이에요.
"결말을 열어 둔 것이 가장 좋았어요."는?|Lo que más me gustó es que el final quede abierto.|El que más me gustó es que el final quede abierto de.|Lo que más me gusté es el final queda abrido.|Lo más que me gustaron es que el final quede abierta. >> lo que más me gustó es que, abrir의 분사는 abierto예요.` },
});

U.fill('es', 'S5-13', {
  meet: { scene: '여러 나라 친구가 모인 저녁. "아주 좋다"를 각자 어떻게 말하는지 비교해요.', lines: `A: Che, ¿vos cómo le decís a algo que está muy bueno?|야, 넌 아주 좋은 걸 뭐라고 해?
B: En México decimos "está padre" o "qué chido".|멕시코에서는 "está padre"나 "qué chido"라고 해.
C: En España, "qué guay". Y si me encanta, "mola mucho".|스페인에서는 "qué guay". 아주 마음에 들면 "mola mucho".
A: Allá decimos "está bárbaro" o "re copado".|우리 쪽에서는 "está bárbaro"나 "re copado"라고 해.
B: Ojo con "coger". En México y en el Río de la Plata suena muy vulgar.|coger는 조심해. 멕시코와 라플라타강 지역에서는 아주 저속하게 들려.
C: ¡Pues yo cojo el autobús todos los días!|난 매일 버스를 coger하는데!
B: Allá di "tomar el camión". En México el autobús urbano es el camión.|거기 가면 "tomar el camión"이라고 해. 멕시코에서는 시내버스가 camión이야.
A: Y en Buenos Aires, "tomarse el colectivo".|부에노스아이레스에서는 "tomarse el colectivo".
C: ¿Y "boludo"? Lo he oído mil veces.|"boludo"는? 수도 없이 들었는데.
A: Entre amigos puede ser cariñoso, pero a un desconocido no se lo digas jamás.|친구 사이에서는 친근할 수 있지만 모르는 사람에게는 절대 쓰지 마.` },
  listen: { scene: '언어 팟캐스트: 지역 속어에서 생기는 오해(가상의 사례)', lines: `Hoy les traigo tres malentendidos que me han contado los oyentes.|오늘은 청취자들이 들려준 오해 세 가지를 소개합니다.
Una chica española dijo en la Ciudad de México que iba a coger un taxi, y hubo risas incómodas.|한 스페인 여성이 멕시코시티에서 "coger un taxi" 하겠다고 했다가 어색한 웃음이 터졌습니다.
Un joven mexicano contestó "ahorita voy" en Madrid, y lo esperaron en la puerta.|한 멕시코 청년이 마드리드에서 "ahorita voy"라고 했더니 사람들이 문 앞에서 기다렸습니다.
Él quería decir que iría en un rato, quizá bastante largo.|그는 조금, 어쩌면 꽤 한참 뒤에 가겠다는 뜻이었죠.
Y un argentino oyó en Guadalajara que lo llamaban "fresa".|그리고 한 아르헨티나인은 과달라하라에서 자기를 "fresa"라고 부르는 말을 들었습니다.
Creyó que hablaban de fruta; en México significa algo así como "pijo" en España o "cheto" en Argentina.|그는 과일 얘기인 줄 알았는데, 멕시코에서는 스페인의 pijo나 아르헨티나의 cheto처럼 "있는 체하는 사람"이라는 뜻입니다.
Mi consejo: escuchen primero y usen después.|제 조언은 먼저 듣고 나중에 쓰라는 것입니다.
Y si dudan, pregunten; casi todo el mundo disfruta explicando su forma de hablar.|헷갈리면 물어보세요. 거의 누구나 자기 말투를 설명하는 걸 즐거워합니다.`, qs: `스페인 여성의 오해는 어떤 낱말 때문인가요?|coger|taxi|chica|risa >> 멕시코에서 coger는 저속하게 들려요.
멕시코 청년의 ahorita voy는 무슨 뜻이었나요?|조금 뒤에(꽤 걸릴 수도) 가겠다|1초 만에 가겠다|안 가겠다|이미 도착했다 >> iría en un rato.
fresa가 멕시코 속어로 뜻하는 것은?|있는 체하는 사람|딸기 장수|친한 친구|바보 >> pijo, cheto와 비슷해요.
진행자의 조언은?|먼저 듣고, 모르면 묻기|속어를 많이 쓰기|속어를 절대 배우지 않기|표준어만 고집하기 >> escuchen primero y usen después.` },
  gate: { qs: `처음 온 스페인 친구에게 멕시코에서 조심할 말을 알려 줘요.|Aquí mejor di "tomar el camión", porque "coger" suena vulgar.|Aquí mejor dices "coger el camión", que suena muy fino.|Aquí mejor di "tomar el colectivo", como dicen todos los mexicanos.|Aquí di "coger" siempre que puedas. >> 멕시코에서는 tomar, 시내버스는 camión이에요.
아르헨티나 친구에게 "boludo"에 대해 배운 것을 전하면?|Entre amigos puede sonar cariñoso, pero con desconocidos es un insulto.|Es la forma más formal de saludar a un profesor.|Significa autobús y se usa con cualquiera.|Es una fruta típica de Buenos Aires. >> 관계에 따라 뜻의 무게가 달라요.
친구가 "멕시코에서는 '멋지다'를 뭐라고 해?" 하고 물으면?|Se dice "qué padre" o "qué chido".|Se dice "qué guay", que es lo típico de México.|Se dicen "qué madre" y ya está.|Dice se "qué copado", como en todo México. >> padre, chido는 멕시코, guay는 스페인, copado는 리오플라텐세 말이에요.
격식 있는 업무 메일에 알맞은 것은?|El proyecto nos parece muy interesante.|El proyecto está chidísimo, güey.|El proyecto mola un montón, tío.|El proyecto está re copado, che. >> 속어는 친한 사이의 말이에요.
"거기서 그 말은 좀 이상하게 들려."는?|Allá esa palabra suena un poco rara.|Allá esa palabra suena un poco raramente de.|Allá ese palabra sueña un poco raro.|Allá esa palabra se sonar un poco rara. >> palabra는 여성, sonar는 suena예요(sueña는 꿈꾸다).` },
});

U.fill('es', 'S5-14', {
  meet: { scene: '연구실. 지도 교수와 학생이 보고서 초안의 구성과 결론을 검토해요.', lines: `A: He leído su borrador. ¿Qué quiere demostrar exactamente?|초고 읽었어요. 정확히 뭘 보이려는 건가요?
B: El objetivo de este informe es analizar por qué cierran las librerías de barrio.|이 보고서의 목적은 동네 서점이 문을 닫는 이유를 분석하는 것입니다.
A: Eso es un tema. Me falta una tesis que se pueda discutir.|그건 주제예요. 토론할 수 있는 논지가 빠져 있어요.
B: Diría que el alquiler pesa más que la competencia de internet.|인터넷과의 경쟁보다 임대료의 비중이 더 크다고 말하겠습니다.
A: Mucho mejor. Ahora bien, ¿con qué datos lo sostiene?|훨씬 낫네요. 그런데 어떤 자료로 뒷받침하죠?
B: Con entrevistas a quince libreros y las cifras de la cámara de comercio.|서점 주인 15명 인터뷰와 상공 회의소 수치입니다.
A: Si bien es cierto que las entrevistas aportan mucho, quince casos no permiten generalizar.|인터뷰가 많은 것을 알려 주는 건 맞지만, 사례 15건으로는 일반화할 수 없어요.
B: Entonces lo presentaré como un estudio exploratorio y señalaré sus límites.|그럼 탐색적 연구로 제시하고 한계를 밝히겠습니다.
A: Bien. Y en la conclusión no introduzca ideas nuevas.|좋아요. 그리고 결론에서는 새로운 생각을 꺼내지 마세요.
B: Entendido. Recapitularé y propondré una línea para seguir investigando.|알겠습니다. 요점을 정리하고 후속 연구 방향을 제안하겠습니다.` },
  listen: { scene: '강의: 긴 보고서를 구성하는 법', lines: `Antes de escribir una sola línea, formulen su pregunta en una frase.|한 줄이라도 쓰기 전에 질문을 한 문장으로 정리하세요.
Si no caben pregunta y respuesta en dos frases, todavía no saben qué quieren decir.|질문과 답이 두 문장에 들어가지 않으면 아직 무슨 말을 하려는지 모르는 겁니다.
La introducción presenta el problema y anuncia el recorrido.|서론은 문제를 제시하고 전개 순서를 예고합니다.
En el desarrollo, cada apartado debe responder a una parte de la pregunta.|본론의 각 절은 질문의 한 부분에 답해야 합니다.
Toda cifra ajena va acompañada de su fuente, sin excepción.|남의 수치에는 예외 없이 출처를 붙입니다.
No escondan las objeciones: preséntenlas en su versión más fuerte y luego respondan.|반론을 숨기지 마세요. 가장 강한 형태로 제시한 뒤 답하세요.
Quien solo refuta argumentos débiles no convence a nadie.|약한 논거만 반박하는 사람은 누구도 설득하지 못합니다.
En la conclusión, respondan a la pregunta inicial y reconozcan lo que quedó sin resolver.|결론에서는 처음 질문에 답하고 풀지 못한 것을 인정하세요.
Y revisen al día siguiente, cuando ya no recuerden lo que querían decir.|그리고 하루 뒤, 하려던 말이 기억에서 흐려졌을 때 고치세요.`, qs: `쓰기 전에 할 일은?|질문을 한 문장으로 정리하기|결론부터 다 쓰기|자료를 천 개 모으기|제목 꾸미기 >> formulen su pregunta en una frase.
반론을 다루는 방법은?|가장 강한 형태로 제시하고 답한다|숨긴다|약한 것만 고른다|결론에 새로 넣는다 >> en su versión más fuerte.
결론에 넣어야 하는 것은?|처음 질문의 답과 남은 과제|새로운 논지|긴 인용|감사 인사만 >> respondan y reconozcan lo que quedó sin resolver.` },
  gate: { qs: `새 자료를 받고 개요를 설명해요. "이 보고서의 목적은 원인을 분석하는 것입니다."|El objetivo de este informe es analizar las causas.|El objetivo de este informe es de que analizando las causas.|El objetiva de este informe es analice las causas.|La objetivo de este informe está analizar las causas. >> el objetivo es + 원형이에요.
"도시가 성장한 것은 사실이지만 고르게 성장하지는 않았습니다."|Si bien es cierto que la ciudad ha crecido, no lo ha hecho de forma equilibrada.|Si bien es cierto de la ciudad ha crecido que, no lo ha hecho de forma equilibrado.|Sin bien es cierto que la ciudad haya crecer, no ha lo hecho equilibrada.|Si bueno es cierto que la ciudad ha crecido, sino lo ha hecho equilibrado. >> si bien es cierto que + 직설법, forma는 여성이에요.
출처를 밝히는 말은?|Según los datos del instituto de estadística, el 40 % alquila.|Según de los datos del instituto, el 40 % alquilan de.|Segundo los datos del instituto, el 40 % alquila.|Los datos según del instituto que 40 % alquilado. >> según + 명사이고 de를 넣지 않아요.
반론 처리: "어떤 이들은 …라고 주장할 수 있지만"은?|Habrá quien sostenga que el problema es pasajero; sin embargo, los datos indican lo contrario.|Habrá quien sostendrá de el problema es pasajero; sin embargo, los datos indican lo contrario.|Habrán quien sostenga que el problema es pasajero; sin embargo, los datos indica lo contrario.|Habrá que sostiene quien el problema; sin embargo, el contrario. >> habrá quien + 접속법이에요.
결론을 여는 말로 알맞은 것은?|En conclusión, el acceso a la vivienda es el factor principal.|Para empezar, el acceso a la vivienda es el factor principal.|En conclusión de que, el acceso de vivienda es factor el principal.|Por el contrario, ya termino el factor principal. >> en conclusión으로 결론을 열고 새 주장은 덧붙이지 않아요.` },
});
