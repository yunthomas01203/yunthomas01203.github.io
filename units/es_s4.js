// es S4 — 새로 쓴 부분 (need + gate)
U.fill('es', 'S4-01', {
  meet: { scene: '늦은 밤, 친구 집 발코니. 졸업식에 못 온 친구 이야기를 꺼내다가 속마음이 나와요.', lines: `A: Estás muy callado. ¿En qué piensas?|너 되게 조용하다. 무슨 생각 해?
B: En la graduación. Me habría gustado que mi padre estuviera allí.|졸업식 생각. 아버지가 그 자리에 계셨으면 좋았을 텐데.
A: No sabía que todavía te doliera tanto.|그게 아직도 그렇게 마음 아픈 줄 몰랐어.
B: Es que yo quería que me viera recoger el diploma, y él prefirió no viajar.|졸업장 받는 걸 보셨으면 했는데, 아버지는 오지 않는 쪽을 택하셨거든.
A: ¿Le dijiste que fuera?|오시라고 말씀은 드렸어?
B: Ese fue el problema. Actué como si no me importara.|그게 문제였어. 상관없다는 듯이 굴었지.
A: Quizá él esperaba que se lo pidieras.|어쩌면 네가 부탁하길 기다리셨을지도 몰라.
B: Ojalá pudiera volver a ese día. Se lo pediría sin orgullo.|그날로 돌아갈 수 있으면 좋겠어. 자존심 안 세우고 부탁드릴 텐데.
A: Todavía puedes llamarlo. No hace falta que sea perfecto.|지금이라도 전화드릴 수 있어. 완벽할 필요는 없잖아.
B: Tienes razón. Me daba miedo que colgara, pero voy a intentarlo.|맞아. 끊어 버리실까 봐 겁났는데, 해 볼게.` },
  read: { title: '일기: 말하지 못한 것', intro: '읽기 전에: 가상의 일기예요. 접속법 과거가 나올 때마다 주절의 어떤 말이 그것을 불렀는지 표시해 보세요.', lines: `Hoy he encontrado una foto de la despedida de Camila.|오늘 카밀라의 송별회 사진을 발견했다.
Aquella noche ella me pidió que la acompañara al aeropuerto.|그날 밤 그녀는 나에게 공항까지 함께 가 달라고 부탁했다.
Le dije que tenía trabajo, aunque no era verdad.|사실이 아니었는데도 나는 일이 있다고 말했다.
En realidad, me daba vergüenza que me viera llorar.|실은 우는 모습을 보이는 게 부끄러웠다.
Yo quería que se quedara, pero nunca se lo dije.|그녀가 남아 주길 바랐지만 끝내 말하지 않았다.
No me parecía justo que renunciara a su beca por mí.|나 때문에 그녀가 장학금을 포기하는 건 옳지 않아 보였다.
Han pasado cuatro años y apenas nos escribimos.|4년이 흘렀고 우리는 거의 연락하지 않는다.
Me gustaría que supiera que no fue indiferencia.|그게 무관심이 아니었다는 걸 그녀가 알았으면 좋겠다.
¡Quién pudiera repetir aquella tarde!|그 오후를 다시 한번 살 수 있다면!
Quizá mañana me atreva a enviarle la foto.|어쩌면 내일은 용기를 내어 사진을 보낼지도 모르겠다.`, qs: `카밀라가 그날 부탁한 것은?|공항까지 함께 가기|장학금을 포기하기|사진을 찍어 주기|일자리를 구해 주기 >> me pidió que la acompañara al aeropuerto.
글쓴이가 거절한 진짜 이유는?|우는 모습을 보이기 부끄러워서|일이 바빠서|카밀라에게 화가 나서|공항이 멀어서 >> me daba vergüenza que me viera llorar.
글쓴이가 지금 바라는 것은?|그때의 행동이 무관심이 아니었음을 그녀가 아는 것|그녀가 장학금을 돌려주는 것|사진을 잊는 것|자신이 유학을 가는 것 >> Me gustaría que supiera que no fue indiferencia.` },
  gate: { qs: `졸업한 친구에게: "네가 우리 곁에 남았으면 했어."는?|Quería que te quedaras con nosotros.|Quería que te quedes con nosotros.|Quería que te quedabas con nosotros.|Quería que te quedarías con nosotros. >> 주절 quería가 과거라 접속법 과거 quedaras예요.
"네가 내 발표에 와 줬으면 좋았을 텐데."는?|Me habría gustado que vinieras a mi presentación.|Me habría gustado que vienes a mi presentación.|Me habría gustado que vendrías a mi presentación.|Me habría gustado que venir a mi presentación. >> me habría gustado que 뒤에는 접속법 과거 vinieras가 와요.
이루기 어려운 지금의 바람: "매일 다시 볼 수 있으면 좋겠다."는?|Ojalá pudiéramos vernos todos los días como antes.|Ojalá podíamos vernos todos los días como antes.|Ojalá podremos vernos todos los días como antes.|Ojalá podríamos vernos todos los días como antes. >> ojalá + 접속법 과거는 이루기 어려운 바람이에요. 조건법은 쓰지 않아요.
"교수님이 우리에게 포기하지 말라고 하셨잖아."는?|El profesor nos pidió que no nos rindiéramos.|El profesor nos pidió que no nos rendíamos.|El profesor nos pidió no que nos rindamos ayer.|El profesor nos pidió que no rendirnos. >> pidió que 뒤는 접속법 과거 rindiéramos예요.
"그때는 네가 그렇게 힘든 줄 몰랐어."는?|No sabía que lo estuvieras pasando tan mal.|No sabía que lo estarás pasando tan mal.|No sabía que lo estés pasando tan mal.|No sabía que lo estar pasando tan mal. >> no sabía que(과거) 뒤에 접속법 과거 estuvieras를 썼어요. 실제로는 직설법 estabas도 흔히 써요.` },
});

U.fill('es', 'S4-02', {
  meet: { scene: '점심시간 구내식당. 동료 둘이 "내가 시장이라면"을 두고 가볍게 논쟁해요.', lines: `A: Si fueras alcaldesa por un año, ¿qué harías primero?|네가 1년만 시장이라면 뭘 제일 먼저 할 거야?
B: Cerraría el centro a los autos, sin pensarlo dos veces.|고민할 것도 없이 도심에 차를 못 들어오게 할 거야.
A: ¡Lo dices como si fuera tan fácil! Los comerciantes te comerían viva.|무슨 그게 쉬운 일인 것처럼 말하네! 상인들이 가만두지 않을걸.
B: No si antes mejorara el transporte público.|대중교통을 먼저 개선한다면 안 그럴 거야.
A: ¿Y con qué presupuesto? Si tuvieran dinero, ya lo habrían hecho.|무슨 예산으로? 돈이 있었으면 벌써 했겠지.
B: De ser así, subiría el precio del estacionamiento.|그렇다면 주차 요금을 올리겠어.
A: Yo, en tu lugar, haría una prueba los domingos, por si sale mal.|나라면 잘못될 경우를 대비해 일요일에 시험 운영부터 할 거야.
B: Me parece razonable, siempre que no se quede en una foto para la prensa.|보도용 사진 한 장으로 끝나지만 않는다면 괜찮은 생각이네.
A: ¿Ves? Si me escucharas más, ganarías las elecciones.|거봐. 내 말을 더 들으면 선거에서 이길 거라니까.
B: Ni que fueras mi jefe de campaña.|누가 보면 네가 내 선거 본부장인 줄 알겠어.` },
  vocab: `la hipótesis|가설, 가정|Es solo una hipótesis, no un plan.|그건 가정일 뿐이지 계획이 아니에요.
el supuesto|가정, 전제|En el supuesto de que ganara, renunciaría.|당선된다고 가정하면 사임할 거예요.
el dilema|딜레마|Si me ofrecieran ese puesto, tendría un dilema.|그 자리를 제안받으면 딜레마에 빠질 거예요.
el presupuesto|예산|Con más presupuesto, arreglarían las calles.|예산이 더 있으면 도로를 고칠 텐데.
la medida|조치|¿Qué medida tomarías tú?|너라면 어떤 조치를 취하겠어?
la consecuencia|결과, 여파|Nadie pensó en las consecuencias.|아무도 여파를 생각하지 않았어요.
factible|실현 가능한|Sería factible si todos colaboraran.|모두 협력한다면 실현 가능할 거예요.
utópico|이상론적인|Suena utópico, pero no imposible.|이상론처럼 들리지만 불가능하진 않아요.
implantar|(제도를) 도입하다|Si implantaran ese horario, muchos lo agradecerían.|그 근무 시간제를 도입하면 많은 사람이 고마워할 거예요.
suprimir|폐지하다|Yo suprimiría las reuniones de los viernes.|나라면 금요일 회의를 없애겠어.
ponerse en el lugar de|…의 입장이 되어 보다|Ponte en mi lugar: ¿qué harías?|내 입장이 돼 봐. 너라면 어떡하겠어?
en tu lugar|내가 너라면|En tu lugar, aceptaría la oferta.|내가 너라면 그 제안을 받아들일 거야.
llevar a cabo|실행하다|Sería difícil llevar a cabo esa idea.|그 구상은 실행하기 어려울 거예요.
suponiendo que|…라고 치면|Suponiendo que tuvieras razón, ¿qué cambiaría?|네 말이 맞다고 치면 뭐가 달라질까?
sin pensarlo dos veces|망설임 없이|Me mudaría sin pensarlo dos veces.|나는 망설임 없이 이사할 거야.
dar para|…하기에 충분하다|El sueldo no daría para tanto.|그 월급으로는 그만큼 감당이 안 될 거예요.`,
  read: { title: '칼럼: 주 4일제가 당연해진다면', intro: '읽기 전에: 가상의 칼럼이에요. si 절의 가정과 조건법 귀결이 어떻게 짝을 이루는지 따라가 보세요.', lines: `Imaginemos por un momento que mañana el viernes fuera festivo para siempre.|내일부터 금요일이 영원히 휴일이 된다고 잠깐 상상해 봅시다.
A primera vista, nadie tendría motivos para quejarse.|얼핏 보면 불평할 이유가 있는 사람은 아무도 없을 것입니다.
Dormiríamos más, veríamos más a nuestros hijos y quizá gastaríamos menos en médicos.|잠을 더 자고, 아이들을 더 자주 보고, 어쩌면 병원비도 덜 쓰겠지요.
Sin embargo, si las tareas siguieran siendo las mismas, los otros cuatro días se volverían insoportables.|하지만 업무량이 그대로라면 나머지 나흘은 견디기 힘들어질 것입니다.
Habría además oficios, como la enfermería, en los que no bastaría con cerrar la puerta.|게다가 간호처럼 문을 닫는 것만으로는 해결되지 않는 직종도 있을 것입니다.
Alguien tendría que cubrir esos turnos y alguien tendría que pagarlos.|누군가는 그 교대 근무를 메워야 하고 누군가는 그 비용을 내야 합니다.
La medida funcionaría siempre y cuando se revisara la forma de trabajar, y no solo el calendario.|이 조치는 달력만이 아니라 일하는 방식까지 손본다는 조건에서만 작동할 것입니다.
Por ejemplo, convendría suprimir reuniones que no deciden nada.|예를 들어 아무것도 결정하지 않는 회의는 없애는 편이 좋겠지요.
De lo contrario, tendríamos un fin de semana largo y una semana imposible.|그렇지 않으면 긴 주말과 감당 못 할 평일을 얻게 될 것입니다.
Si yo pudiera votar mañana, diría que sí, pero pediría leer primero la letra pequeña.|내일 투표할 수 있다면 찬성하겠지만, 먼저 세부 조항부터 읽게 해 달라고 할 것입니다.`, qs: `업무량이 그대로라면 어떻게 될 것이라고 하나요?|나머지 나흘이 견디기 힘들어진다|병원비가 늘어난다|금요일에 다시 출근한다|간호사가 줄어든다 >> si las tareas siguieran siendo las mismas.
글쓴이가 말하는 성공 조건은?|일하는 방식까지 바꾸는 것|월급을 깎는 것|회의를 늘리는 것|간호직을 제외하는 것 >> siempre y cuando se revisara la forma de trabajar.
글쓴이의 태도는?|조건부 찬성|무조건 찬성|단호한 반대|관심 없음 >> diría que sí, pero pediría leer primero la letra pequeña.` },
  gate: { qs: `동료가 "네가 사장이라면?" 하고 물었어요. "근무 시간을 자유롭게 할 거야."는?|Si fuera el jefe, permitiría horarios flexibles.|Si sería el jefe, permitiría horarios flexibles.|Si fuera el jefe, permitiera horarios flexibles de que.|Si seré el jefe, permitiría horarios flexibles. >> si + 접속법 과거, 귀결은 조건법이에요. si 뒤에는 조건법을 쓰지 않아요.
"돈이 더 있다면 사람을 더 뽑겠어."는?|Si tuviéramos más dinero, contrataríamos a más gente.|Si tendríamos más dinero, contrataríamos a más gente.|Si tengamos más dinero, contrataríamos a más gente.|Si tuviéramos más dinero, contratamos ayer a más gente. >> tener의 접속법 과거는 tuviéramos예요.
"너는 회사가 네 것인 것처럼 말하는구나."는?|Hablas como si la empresa fuera tuya.|Hablas como si la empresa es tuya.|Hablas como si la empresa sea tuya.|Hablas como si la empresa sería tuya. >> como si 뒤에는 접속법 과거가 와요.
"그렇다면 예산부터 다시 짜야겠지."는?|En ese caso, habría que rehacer el presupuesto.|En ese caso, habría de que rehaciendo el presupuesto.|En ese casi, hubiera que rehacer el presupuesto ayer.|En caso ese, habrían que rehacer el presupuesto. >> haber que는 단수형 habría만 써요.
"직원들이 찬성하기만 한다면 해 보겠어."에서 "찬성하기만 한다면"은?|siempre que los empleados estuvieran de acuerdo|siempre que los empleados estarían de acuerdo|siempre que los empleados estando de acuerdo|siempre que los empleados estar de acuerdo >> 조건을 뜻하는 siempre que 뒤에는 접속법이 와요.` },
});

U.fill('es', 'S4-03', {
  meet: { scene: '역사 동아리 모임이 끝난 뒤. 인쇄술이 화제가 되었다가 각자의 선택 이야기로 번져요.', lines: `A: Si no se hubiera inventado la imprenta, ¿seguiríamos copiando libros a mano?|인쇄술이 발명되지 않았다면 우리는 아직도 책을 손으로 베끼고 있을까?
B: No lo creo. Tarde o temprano alguien habría ideado algo parecido.|아닐걸. 언젠가는 누가 비슷한 걸 생각해 냈을 거야.
A: Puede ser, pero las ideas habrían tardado mucho más en circular.|그럴 수도 있지만 사상이 퍼지는 데 훨씬 오래 걸렸을 거야.
B: Eso sí. Y quizá hoy leer sería un privilegio de unos pocos.|그건 맞아. 어쩌면 지금 읽기는 소수의 특권일지도 모르지.
A: A mí me intrigan más los cambios pequeños. Si mi abuelo no hubiera perdido aquel barco, yo no existiría.|나는 작은 변화가 더 흥미로워. 할아버지가 그 배를 놓치지 않으셨다면 나는 없었을 거야.
B: ¿En serio? Nunca me lo habías contado.|정말? 그런 얘기는 한 번도 안 했잖아.
A: Iba a emigrar a otro país, llegó tarde y se quedó.|다른 나라로 이민 갈 참이었는데 늦어서 남으셨대.
B: De haber llegado cinco minutos antes, esta discusión no estaría ocurriendo.|5분만 일찍 도착하셨다면 지금 이 토론도 없었겠네.
A: ¡Quién lo hubiera dicho! Un retraso que acabó siendo una suerte.|누가 알았겠어! 지각 한 번이 결국 행운이 됐지.` },
  vocab: `la imprenta|인쇄술, 인쇄기|La imprenta cambió la forma de aprender.|인쇄술은 배우는 방식을 바꿨어요.
el acontecimiento|(중대한) 사건|Fue un acontecimiento decisivo.|결정적인 사건이었어요.
el desenlace|결말, 귀결|El desenlace habría sido otro.|결말은 달랐을 거예요.
la encrucijada|갈림길|A los veinte años me vi en una encrucijada.|스무 살에 갈림길에 섰어요.
el azar|우연|No todo se debe al azar.|모든 게 우연 탓은 아니에요.
la época|시대|En aquella época pocos sabían leer.|그 시대에는 글을 읽는 사람이 적었어요.
el testimonio|증언, 기록|No se conserva ningún testimonio.|남아 있는 기록이 없어요.
decisivo|결정적인|Aquella carta fue decisiva.|그 편지가 결정적이었어요.
evitable|피할 수 있었던|La crisis quizá era evitable.|그 위기는 어쩌면 피할 수 있었어요.
desencadenar|촉발하다|Nadie imaginaba que aquello desencadenaría un conflicto.|그 일이 갈등을 촉발할 줄은 아무도 몰랐어요.
replantearse|다시 생각해 보다|Me habría replanteado la carrera.|진로를 다시 생각해 봤을 거예요.
cambiar el rumbo|방향을 바꾸다|Esa decisión cambió el rumbo de su vida.|그 결정이 그의 인생 방향을 바꿨어요.
atar cabos|단서를 이어 맞추다|Atando cabos, entendí lo que había pasado.|단서를 맞춰 보니 무슨 일이었는지 알겠더라고요.
dar por perdido|잃은 셈 치다|Ya habíamos dado por perdido el proyecto.|우리는 이미 그 프로젝트를 포기한 셈 쳤어요.
tarde o temprano|조만간, 언젠가는|Tarde o temprano se habría sabido.|언젠가는 알려졌을 거예요.
a toro pasado|지나고 나서야 (말하기 쉽게)|A toro pasado, todo parece evidente.|지나고 보면 다 뻔해 보여요. 스페인에서 주로 써요.`,
  listen: { scene: '"만약에"를 다루는 팟캐스트의 한 꼭지(가상)', lines: `Bienvenidos a un nuevo episodio de nuestro programa.|우리 프로그램의 새 회차에 오신 것을 환영합니다.
Hoy no hablaremos de lo que pasó, sino de lo que pudo haber pasado.|오늘은 일어난 일이 아니라 일어날 수도 있었던 일을 이야기합니다.
Imaginen un pequeño puerto a finales del siglo diecinueve.|19세기 말의 작은 항구를 상상해 보세요.
El gobierno quería que el ferrocarril pasara por allí, pero los comerciantes se opusieron.|정부는 철도가 그곳을 지나가길 원했지만 상인들이 반대했습니다.
Temían que el tren les quitara el negocio de las mulas y los carros.|기차가 노새와 수레 장사를 빼앗을까 봐 두려웠던 겁니다.
La vía se construyó cuarenta kilómetros más al norte.|철길은 40킬로미터 북쪽에 놓였습니다.
Si hubieran aceptado, hoy probablemente sería una ciudad importante.|그들이 받아들였다면 지금쯤 아마 중요한 도시가 됐을 겁니다.
En cambio, tiene menos habitantes que entonces.|그런데 현재 인구는 그때보다도 적습니다.
Ahora bien, no conviene juzgarlos a toro pasado.|다만 지나고 난 눈으로 그들을 재단하는 건 곤란합니다.
Con la información que tenían, quizá nosotros habríamos hecho lo mismo.|그들이 가진 정보로는 우리도 똑같이 했을지 모릅니다.`, qs: `상인들이 철도에 반대한 이유는?|기존 운송 장사를 잃을까 봐|기차 요금이 비쌀까 봐|정부를 지지하지 않아서|항구가 사라질까 봐 >> Temían que el tren les quitara el negocio.
철길은 어디에 놓였나요?|40킬로미터 북쪽|항구 바로 옆|40킬로미터 남쪽|놓이지 않았다 >> cuarenta kilómetros más al norte.
진행자의 마지막 입장은?|당시 상인들을 쉽게 비난해서는 안 된다|상인들이 어리석었다|정부가 모두 잘못했다|지금 철도를 새로 놓아야 한다 >> no conviene juzgarlos a toro pasado.` },
  read: { title: '블로그: 내가 그 메일을 보냈더라면', intro: '읽기 전에: 가상의 글이에요. 과거의 결과를 말하는 문장과 지금의 결과를 말하는 문장을 구별해 보세요.', lines: `Hace seis años escribí un correo para solicitar una beca en Chile.|6년 전 나는 칠레 장학금을 신청하는 메일을 썼다.
Lo guardé como borrador y nunca lo envié.|임시 저장만 해 두고 끝내 보내지 않았다.
Me decía que, si hubiera tenido mejores notas, me habría atrevido.|성적이 더 좋았다면 용기를 냈을 거라고 스스로에게 말하곤 했다.
Hoy sé que aquello era una excusa.|이제는 그것이 핑계였다는 걸 안다.
De haberlo enviado, tal vez me habrían rechazado, y eso era justo lo que temía.|보냈다면 아마 떨어졌을 수도 있는데, 내가 두려워한 게 바로 그것이었다.
Pero también es posible que me hubieran aceptado.|하지만 합격했을 가능성도 있다.
En ese caso, ahora viviría en Santiago y hablaría con otro acento.|그랬다면 지금 산티아고에 살면서 다른 억양으로 말하고 있을 것이다.
No habría conocido, eso sí, a las personas con las que trabajo hoy.|물론 지금 함께 일하는 사람들은 만나지 못했을 것이다.
No me arrepiento de mi vida, sino de haber decidido por miedo.|내 삶이 후회스러운 게 아니라 두려움 때문에 결정했다는 것이 후회스럽다.
Por eso, el borrador sigue ahí, como recordatorio.|그래서 그 임시 메일은 일종의 경고처럼 아직 그대로 있다.`, qs: `글쓴이는 그 메일을 어떻게 했나요?|저장만 하고 보내지 않았다|보냈다가 떨어졌다|보내서 합격했다|바로 지웠다 >> nunca lo envié.
합격했다면 지금 어땠을 것이라고 하나요?|산티아고에 살고 있을 것이다|더 좋은 성적을 받았을 것이다|같은 동료들과 일할 것이다|글을 쓰지 않았을 것이다 >> ahora viviría en Santiago.
글쓴이가 후회하는 것은?|두려움 때문에 결정한 것|지금의 직장|성적이 나빴던 것|칠레에 간 것 >> de haber decidido por miedo.` },
  gate: { qs: `실패한 프로젝트 회고: "더 일찍 시험했더라면 오류를 발견했을 거예요."는?|Si hubiéramos hecho pruebas antes, habríamos detectado el error.|Si habríamos hecho pruebas antes, habríamos detectado el error.|Si hacemos pruebas antes, habríamos detectado el error.|Si hubiéramos hecho pruebas antes, hubimos detectado el error. >> si + 접속법 과거완료, 귀결은 조건완료예요.
"그때 계획을 바꿨더라면 지금 이런 문제는 없을 거예요."는?|Si hubiéramos cambiado el plan, ahora no tendríamos este problema.|Si habríamos cambiado el plan, ahora no tendríamos este problema.|Si cambiaremos el plan, ahora no tendríamos este problema.|Si hubiéramos cambiado el plan, ahora no tuvimos este problema. >> 과거의 조건과 지금의 결과를 섞으면 귀결에 조건법 현재를 써요.
"알았더라면 미리 말했을 텐데."를 de로 시작하면?|De haberlo sabido, lo habría avisado antes.|De saber habido, lo habría avisado antes.|De lo haber sabido, lo habría avisado antes.|De hubiera sabido, lo habría avisado antes. >> de haber + 과거분사, 대명사는 haber 뒤에 붙여요.
"고객 의견을 더 들었어야 했어요."는?|Deberíamos haber escuchado más a los clientes.|Deberíamos haber escuchando más a los clientes.|Debemos habríamos escuchado más a los clientes.|Deberíamos hubiera escuchado más a los clientes. >> deber(조건법) + haber + 과거분사예요.` },
});

U.fill('es', 'S4-04', {
  meet: { scene: '저녁 식사 후 거실. 가족 여행지를 두고 남매가 서로의 말을 인정하면서 맞서요.', lines: `A: Yo voto por la playa. Después de un año así, necesitamos descansar.|난 바다에 한 표. 이런 한 해를 보냈으니 쉬어야 해.
B: Aunque es verdad que estamos agotados, en agosto la playa estará llena.|우리가 지친 건 사실이지만 8월의 바다는 사람으로 가득할 거야.
A: Aunque esté llena, el mar es el mar.|붐비더라도 바다는 바다지.
B: Ya, pero papá no soporta el calor, por mucho que diga que sí.|그래, 하지만 아빠는 아무리 괜찮다고 하셔도 더위를 못 견디셔.
A: Eso es cierto. ¿Y qué propones?|그건 맞아. 그럼 뭘 제안하는데?
B: La sierra. Si bien no tiene olas, hay ríos, sombra y noches frescas.|산. 파도는 없지만 강이 있고 그늘이 있고 밤이 선선해.
A: Suena bien, aunque me aburriría sin nada que hacer.|좋게 들리긴 해. 할 게 없으면 난 지루하겠지만.
B: A pesar de lo que crees, hay rutas, caballos y un mercado enorme.|네 생각과 달리 산책로도 있고 말도 타고 큰 시장도 있어.
A: Bueno, pero por muy bonito que sea, quiero al menos dos días de playa a la vuelta.|좋아. 하지만 아무리 예뻐도 돌아오는 길에 바다에서 이틀은 보내야 해.
B: Trato hecho, siempre que convenzas tú a mamá.|좋아, 엄마 설득을 네가 맡는다면.` },
  vocab: `el argumento|논거|Tu argumento no me convence.|네 논거는 설득력이 없어.
la objeción|반론, 이의|Solo tengo una objeción.|이의는 하나뿐이에요.
el inconveniente|단점, 곤란한 점|El único inconveniente es la distancia.|유일한 단점은 거리예요.
el matiz|미묘한 차이, 단서|Estoy de acuerdo, con un matiz.|동의해요, 단서를 하나 달고.
rebatir|반박하다|Es difícil rebatir esos datos.|그 자료는 반박하기 어려워요.
convencer|설득하다|Aunque insistas, no me vas a convencer.|아무리 우겨도 날 설득하진 못해.
ceder|양보하다|Ninguno quiso ceder.|아무도 양보하려 하지 않았어요.
discrepar|의견을 달리하다|Discrepo en un punto.|한 가지에 대해서는 생각이 달라요.
válido|타당한|Es una preocupación válida.|타당한 걱정이에요.
admitir|인정하다|Admito que tienes parte de razón.|네 말에 일리가 있다는 건 인정해.
dar la razón a|…의 말이 맞다고 하다|Al final le di la razón.|결국 그의 말이 맞다고 했어요.
salirse con la suya|자기 뜻대로 하다|Siempre se sale con la suya.|걔는 늘 자기 뜻대로 해.
tener en cuenta|고려하다|Hay que tener en cuenta el calor.|더위를 고려해야 해.
así y todo|그렇다 해도|Es caro; así y todo, vale la pena.|비싸요. 그렇다 해도 값어치가 있어요.
llegar a un término medio|절충점을 찾다|Podemos llegar a un término medio.|우리는 절충할 수 있어요.`,
  read: { title: '독자 투고: 도심의 자전거 도로', intro: '읽기 전에: 가상의 투고예요. 글쓴이가 인정하는 사실(직설법)과 가정하거나 접어 두는 말(접속법)을 나눠 보세요.', lines: `Señor director:|편집장님께.
Desde que se inauguró el carril bici de la avenida central, no han faltado las protestas.|중앙로 자전거 도로가 개통된 뒤로 항의가 끊이지 않았습니다.
Aunque es cierto que ahora hay menos plazas para estacionar, el balance me parece positivo.|주차 공간이 줄어든 것은 사실이지만, 저는 전체적으로는 긍정적이라고 봅니다.
Los comerciantes temían perder clientes y, si bien algunos han notado cambios, otros venden más que antes.|상인들은 손님을 잃을까 걱정했는데, 변화를 체감한 곳도 있지만 전보다 더 파는 곳도 있습니다.
Por muy incómodo que resulte al principio, ningún cambio de hábitos es inmediato.|처음에 아무리 불편하더라도 습관이 하루아침에 바뀌지는 않습니다.
Se dirá que no todos pueden ir en bicicleta, y es verdad.|모두가 자전거를 탈 수는 없다는 말이 나올 것이고, 그것은 맞습니다.
Ahora bien, aunque solo una parte de los vecinos la use, habrá menos autos para los demás.|하지만 주민 일부만 이용하더라도 나머지 사람들에게는 차가 그만큼 줄어듭니다.
Eso no quiere decir que el proyecto sea perfecto.|그렇다고 이 사업이 완벽하다는 뜻은 아닙니다.
Faltan semáforos, y los cruces siguen siendo peligrosos a pesar de las obras.|신호등이 부족하고, 공사를 했는데도 교차로는 여전히 위험합니다.
Corrijamos los errores, pero no volvamos atrás.|오류는 고치되 되돌아가지는 맙시다.`, qs: `글쓴이의 전체적인 평가는?|문제는 있지만 긍정적이다|당장 없애야 한다|완벽하다|판단할 수 없다 >> el balance me parece positivo.
글쓴이가 사실이라고 인정한 것은?|주차 공간이 줄었다|모든 상인의 매출이 줄었다|모두가 자전거를 탈 수 있다|교차로가 안전해졌다 >> Aunque es cierto que ahora hay menos plazas.
개선이 필요하다고 한 것은?|신호등과 교차로|자전거 가격|주차 요금|도로의 색 >> Faltan semáforos.` },
  gate: { qs: `여행지 회의: "네 말대로 비싼 건 사실이지만 그만한 가치가 있어."는?|Aunque es verdad que es caro, vale la pena.|Aunque sea verdad que es caro, valga la pena.|Aunque es verdad de que es caro, vale de la pena.|A pesar es verdad que es caro, vale la pena. >> 인정하는 사실은 aunque + 직설법, a pesar는 de que가 필요해요.
(아직 모르는 일) "비가 오더라도 갈 거야."는?|Aunque llueva, iremos.|Aunque lloverá, iremos.|Aunque lloviendo, iremos.|Aunque llover, iremos. >> 아직 모르는 일이나 가정은 aunque + 접속법이에요.
"아무리 네가 우겨도 난 배는 안 타."는?|Por mucho que insistas, no subo a un barco.|Por mucho que insistes tú mañana, no subo a un barco.|Por muy que insistas, no subo a un barco.|Por mucho de insistir que, no subo a un barco. >> por mucho que + 동사, por muy + 형용사·부사 + que예요.
"먼 건 맞지만, 그래도"라고 부드럽게 반론을 열면?|Si bien está lejos, hay un tren directo.|Si bien esté lejos de, hay un tren directo.|Sin bien está lejos, hay un tren directo.|Si bien de estar lejos que, hay un tren directo. >> si bien + 직설법은 '비록 ~이지만'이에요.
"더위에도 불구하고 즐거울 거야."는?|A pesar del calor, lo pasaremos bien.|A pesar el calor, lo pasaremos bien.|Aunque del calor, lo pasaremos bien.|A pesar que el calor, lo pasaremos bien. >> 명사 앞에서는 a pesar de, de + el은 del이에요.` },
});

U.fill('es', 'S4-05', {
  meet: { scene: '언어 교환 모임의 낱말 맞히기 게임. 한 사람이 단어를 말하지 않고 설명해요.', lines: `A: Me toca. Es algo que todos tenemos, pero que nadie puede ver.|내 차례야. 누구나 갖고 있지만 아무도 볼 수 없는 거야.
B: ¿Algo que se pueda perder?|잃어버릴 수 있는 거야?
A: Sí, y lo curioso es que cuanto más la buscas, menos aparece.|응, 재미있는 건 찾을수록 안 나타난다는 거야.
B: ¡La paciencia!|인내심!
A: ¡Casi! Es aquello en lo que confías cuando tienes que recordar una fecha.|거의 맞았어! 날짜를 기억해야 할 때 네가 믿는 거야.
B: La memoria. Ahora yo: es una persona cuyo trabajo consiste en que otros duerman tranquilos.|기억력. 이제 나. 남들이 편히 자게 하는 일을 하는 사람이야.
A: ¿Un médico?|의사?
B: No. Alguien que recorre las calles de noche con un manojo de llaves, o lo hacía antiguamente.|아니. 밤에 열쇠 꾸러미를 들고 거리를 도는, 아니 옛날에 그랬던 사람.
A: ¡El sereno! Lo que no sabía es que ya casi no existe.|sereno! 이제 거의 없다는 건 몰랐네.
B: En algunos barrios queda alguno, lo cual me parece precioso.|몇몇 동네에는 아직 남아 있는데, 그게 참 멋지다고 생각해.` },
  vocab: `la definición|정의|Dame una definición sencilla.|쉬운 정의를 말해 줘.
el concepto|개념|Es un concepto difícil de traducir.|번역하기 어려운 개념이에요.
el utensilio|(생활) 도구|Es un utensilio que se usa en la cocina.|부엌에서 쓰는 도구예요.
el recipiente|그릇, 용기|Es un recipiente en el que se guarda arroz.|쌀을 담아 두는 용기예요.
el asa|손잡이|Es una olla cuyas asas son de madera.|손잡이가 나무인 냄비예요. 여성 명사지만 el asa로 써요.
el mango|(길쭉한) 손잡이|Tiene un mango largo con el que se sujeta.|잡을 때 쓰는 긴 손잡이가 있어요.
el barro|점토, 흙|Está hecho de barro.|점토로 만든 거예요.
el mimbre|버들가지(세공 재료)|Es una cesta de mimbre.|버들가지 바구니예요.
redondo|둥근|Es redondo y bastante plano.|둥글고 꽤 납작해요.
hueco|속이 빈|Es hueco, por lo que pesa poco.|속이 비어서 가벼워요.
servir para|…하는 데 쓰이다|Sirve para mantener el calor.|온기를 유지하는 데 써요.
consistir en|…하는 것이다|El juego consiste en adivinar palabras.|낱말을 맞히는 놀이예요.
estar hecho de|…로 만들어지다|La mesa está hecha de piedra.|탁자는 돌로 되어 있어요.
algo así como|대략 …같은 것|Es algo así como una manta, pero más pequeña.|담요 비슷한데 더 작아요.
por así decirlo|말하자면|Es, por así decirlo, un armario portátil.|말하자면 들고 다니는 장이에요.
tener forma de|…모양이다|Tiene forma de abanico.|부채 모양이에요.`,
  read: { title: '번역할 수 없는 말, sobremesa', intro: '읽기 전에: 가상의 잡지 글이에요. lo que, lo cual, cuyo가 무엇을 가리키는지 선으로 이어 보세요.', lines: `Hay palabras cuyo significado cabe en una línea y otras que piden una historia.|뜻이 한 줄에 들어가는 낱말이 있는가 하면 이야기가 필요한 낱말도 있다.
Sobremesa pertenece a las segundas.|sobremesa는 뒤쪽에 속한다.
Se trata del rato en el que los comensales siguen sentados después de comer.|식사한 사람들이 다 먹고 나서도 계속 앉아 있는 시간을 말한다.
No es el postre ni el café, aunque estos suelen acompañarla.|디저트나 커피를 말하는 것은 아니지만 대개 곁들여진다.
Lo que la define es la falta de prisa.|이것을 규정하는 것은 서두르지 않음이다.
Se habla de política, de parientes, de aquello en lo que nadie se pondrá de acuerdo.|정치 이야기, 친척 이야기, 아무도 합의하지 못할 그런 것들을 이야기한다.
Un extranjero cuya cultura valore la puntualidad puede sentirse incómodo, lo cual es comprensible.|시간 엄수를 중시하는 문화에서 온 외국인은 불편할 수 있는데, 그럴 만하다.
Sin embargo, quien se queda descubre que allí se decide lo importante.|하지만 자리를 지키는 사람은 중요한 일이 거기서 정해진다는 걸 알게 된다.
Mi tía, con la que aprendí a cocinar, decía que una comida sin sobremesa era solo combustible.|나에게 요리를 가르쳐 준 이모는 sobremesa 없는 식사는 그저 연료일 뿐이라고 말씀하셨다.`, qs: `sobremesa는 무엇인가요?|식후에 자리에 남아 이야기하는 시간|식탁에 까는 천|식사 뒤에 먹는 단것|식사 전의 술 한 잔 >> el rato en el que los comensales siguen sentados.
이것을 규정하는 특징은?|서두르지 않음|커피를 마심|정치 토론에서 합의함|요리를 배움 >> Lo que la define es la falta de prisa.
lo cual es comprensible이 가리키는 것은?|외국인이 불편함을 느낄 수 있다는 것|이모가 요리를 가르친 것|디저트가 곁들여지는 것|식사가 연료라는 것 >> 앞 문장 전체를 받아요.` },
  gate: { qs: `박물관에서 온돌을 설명해요. "바닥을 데우는 데 쓰이는 장치예요."는?|Es un sistema que sirve para calentar el suelo.|Es un sistema lo que sirve para calentar el suelo.|Es un sistema quien sirve para calentar el suelo.|Es un sistema que sirve de que calentar el suelo. >> 앞에 명사가 있으면 que, servir para + 원형이에요.
"뚜껑이 아주 무거운 항아리예요."는?|Es una vasija cuya tapa es muy pesada.|Es una vasija cuyo tapa es muy pesada.|Es una vasija que su cuyo tapa es muy pesada.|Es una vasija cuya la tapa es muy pesada. >> cuyo는 뒤의 명사(la tapa)에 일치하고 관사를 쓰지 않아요.
"음식을 담아 두던 상자예요."는?|Es una caja en la que se guardaba comida.|Es una caja en lo que se guardaba comida.|Es una caja la que en se guardaba comida.|Es una caja en cuya se guardaba comida. >> 전치사 + 관사 + que, 관사는 caja에 맞춰 la예요.
"가장 흥미로운 건 못을 하나도 안 쓴다는 점이에요."는?|Lo más curioso es que no tiene ni un solo clavo.|El más curioso es que no tiene ni un solo clavo.|La más curioso es que no tiene ni un solo clavo.|Lo que más curioso de no tiene ni un solo clavo. >> '~한 점'은 중성 lo + 형용사예요.
"지금은 거의 안 쓰는데, 그게 아쉬워요."는?|Hoy casi no se usa, lo cual es una pena.|Hoy casi no se usa, el cual es una pena.|Hoy casi no se usa, cuyo es una pena.|Hoy casi no se usa, quien es una pena. >> 문장 전체를 받을 때는 lo cual(lo que)이에요.` },
});

U.fill('es', 'S4-06', {
  meet: { scene: '지역 방송국 편집실. 저녁 뉴스를 앞두고 기자가 확인된 사실만 골라 보고해요.', lines: `A: ¿Qué se sabe del incendio del mercado?|시장 화재는 지금까지 뭐가 확인됐어요?
B: Se declaró hacia las cinco de la mañana y fue controlado dos horas después.|새벽 5시쯤 발생했고 두 시간 뒤에 진화됐습니다.
A: ¿Hay heridos?|부상자는요?
B: Según los bomberos, dos vigilantes fueron atendidos por inhalación de humo.|소방 당국에 따르면 경비원 두 명이 연기 흡입으로 치료를 받았습니다.
A: ¿Y las causas?|원인은요?
B: Todavía se investigan. Se habla de un cortocircuito, pero no se ha confirmado.|아직 조사 중입니다. 누전 얘기가 나오지만 확인된 건 없어요.
A: Entonces no lo damos como hecho. ¿Se ha detenido a alguien?|그럼 사실로 내보내지 맙시다. 체포된 사람은?
B: A nadie. Un hombre fue interrogado, pero lo dejaron en libertad.|없습니다. 한 남성이 조사를 받았지만 풀려났어요.
A: Bien. Pon que se han perdido más de veinte puestos y cita la fuente.|좋아요. 점포 스무 곳 이상이 소실됐다고 쓰고 출처를 밝히세요.` },
  listen: { scene: '아침 라디오 지역 뉴스(가상의 사건)', lines: `Son las ocho de la mañana. Estas son las noticias de nuestra región.|오전 8시입니다. 우리 지역 소식입니다.
Tres personas fueron detenidas anoche por el robo de cables de cobre en la zona industrial.|어젯밤 산업 단지에서 구리 전선을 훔친 혐의로 3명이 체포됐습니다.
Los detenidos fueron sorprendidos por un guardia cuando cargaban el material en una camioneta.|체포된 이들은 트럭에 자재를 싣다가 경비원에게 발각됐습니다.
A raíz del robo, se produjo un apagón que afectó a unas dos mil viviendas.|이 절도로 정전이 발생해 약 2천 가구가 피해를 입었습니다.
Según la compañía eléctrica, el servicio se restableció antes de la medianoche.|전력 회사에 따르면 전기는 자정 전에 복구됐습니다.
En el hospital comarcal se activaron los generadores de emergencia y no se suspendió ninguna operación.|지역 병원에서는 비상 발전기가 가동돼 취소된 수술은 없었습니다.
Las autoridades piden a los vecinos que revisen sus electrodomésticos.|당국은 주민들에게 가전제품을 점검해 달라고 요청하고 있습니다.
Los daños todavía no han sido calculados.|피해액은 아직 산정되지 않았습니다.
Seguiremos informando.|계속해서 전해 드리겠습니다.`, qs: `누가 체포됐나요?|구리 전선을 훔친 세 사람|경비원 한 명|전력 회사 직원들|병원 관계자 >> Tres personas fueron detenidas por el robo de cables.
병원에서는 무슨 일이 있었나요?|비상 발전기가 가동돼 수술이 취소되지 않았다|모든 수술이 취소됐다|환자가 다른 병원으로 옮겨졌다|병원에도 도둑이 들었다 >> no se suspendió ninguna operación.
아직 정해지지 않은 것은?|피해액|복구 시각|체포 인원|정전 여부 >> Los daños todavía no han sido calculados.` },
  gate: { qs: `지역 보도를 다시 전해요. "두 주민이 경찰에 구조됐습니다."는?|Dos vecinos fueron rescatados por la policía.|Dos vecinos fue rescatado por la policía.|Dos vecinos fueron rescatando por la policía.|Dos vecinos se rescataron a la policía. >> ser + 과거분사는 주어에 성·수를 맞추고 행위자는 por예요.
"여러 건물에서 피해가 접수됐습니다."는?|Se han registrado daños en varios edificios.|Se ha registrado daños en varios edificios.|Han sido registrando daños en varios edificios.|Se han registrados daños en varios edificios. >> se 수동은 daños(복수)에 동사를 맞추고, 완료형의 분사는 변하지 않아요.
"용의자를 체포했습니다."(사람이 목적어인 무인칭)는?|Se detuvo a los sospechosos.|Se detuvieron a los sospechosos.|Se detuvo los sospechosos a.|Se fueron detenidos a los sospechosos. >> se + a + 사람이면 동사는 3인칭 단수예요.
"당국에 따르면 도로는 폐쇄된 상태입니다."는?|Según las autoridades, la carretera está cerrada.|Según las autoridades, la carretera está cerrado.|Según de las autoridades, la carretera es cerrando.|Según las autoridades, la carretera está cerrando ayer. >> 결과 상태는 estar + 과거분사이고 carretera에 맞춰 cerrada예요.
"그 다리는 어제 시장에 의해 개통됐습니다."는?|El puente fue inaugurado ayer por el alcalde.|El puente estuvo inaugurando ayer por el alcalde.|El puente fue inaugurada ayer por el alcalde.|El puente se fue inaugurado ayer del alcalde. >> puente는 남성이라 inaugurado예요.` },
});

U.fill('es', 'S4-07', {
  meet: { scene: '글쓰기 센터. 한 학습자가 편지 초안을 튜터에게 보여 줘요.', lines: `A: He escrito una carta a una amiga. ¿Me ayudas a revisarla?|친구에게 편지를 썼어요. 고치는 것 좀 도와주실래요?
B: Claro. A ver… "Sueño de ti todas las noches". Aquí falla la preposición.|그럼요. 어디 보자… "Sueño de ti". 여기 전치사가 틀렸네요.
A: ¿No se dice "soñar de"?|soñar de라고 하지 않나요?
B: Se dice "soñar con". Piensa que sueñas "con" alguien que te acompaña.|soñar con이에요. 꿈에서 누군가와 함께한다고 생각해 보세요.
A: Ya veo. ¿Y "Me acuerdo aquel verano"?|알겠어요. 그럼 "Me acuerdo aquel verano"는요?
B: Falta "de": me acuerdo de aquel verano. En cambio, "recuerdo aquel verano" no la necesita.|de가 빠졌어요. me acuerdo de aquel verano. 반면 recuerdo aquel verano에는 필요 없어요.
A: ¡Qué lío! ¿Y "Cuento contigo" está bien?|헷갈리네요! "Cuento contigo"는 맞나요?
B: Perfecto. Y depende de lo que quieras decir: "pienso en ti" es cariño; "¿qué piensas de mí?" es opinión.|완벽해요. 그리고 뜻에 따라 달라요. pienso en ti는 그리움이고, ¿qué piensas de mí?는 의견을 묻는 거예요.
A: Entonces voy a fijarme en cada verbo antes de enviarla.|그럼 보내기 전에 동사 하나하나를 살펴볼게요.` },
  read: { title: '고백 편지와 교정', intro: '읽기 전에: 가상의 편지예요. 동사마다 뒤따르는 전치사에 동그라미를 쳐 보세요.', lines: `Querido Andrés:|안드레스에게.
Llevo semanas pensando en cómo empezar esta carta.|이 편지를 어떻게 시작할지 몇 주째 생각하고 있어.
Al principio me negaba a admitir que me había enamorado de ti.|처음에는 너를 좋아하게 됐다는 걸 인정하려 하지 않았어.
Me fijaba en tonterías, como tu manera de reírte, y luego me arrepentía de mirarte tanto.|네 웃는 모습 같은 사소한 것에 눈이 갔고, 그러고는 너무 쳐다본 걸 후회하곤 했어.
No me atrevía a hablar contigo de nada serio.|너에게 진지한 얘기는 꺼낼 엄두도 못 냈어.
Me preocupaba por lo que pudieran decir en la oficina.|사무실에서 사람들이 뭐라고 할지 걱정했고.
Pero el viernes, cuando te despediste de todos, me di cuenta de que no quería seguir callando.|그런데 금요일에 네가 모두에게 작별 인사를 할 때, 더는 입 다물고 있고 싶지 않다는 걸 깨달았어.
No cuento con que sientas lo mismo ni quiero insistir en ello.|너도 같은 마음이길 기대하지 않고 고집할 생각도 없어.
Solo me gustaría quedar contigo una tarde y hablar.|다만 어느 오후에 만나 이야기하고 싶어.
Confío en tu discreción.|네가 조용히 간직해 줄 거라 믿어.
Un abrazo, Sofía.|포옹을 담아, 소피아.`, qs: `글쓴이가 처음에 거부한 것은?|좋아하게 됐음을 인정하는 것|편지를 쓰는 것|동료와 인사하는 것|약속을 잡는 것 >> me negaba a admitir que me había enamorado de ti.
결심하게 된 계기는?|상대가 모두에게 작별 인사를 한 것|상대가 먼저 고백한 것|사무실에서 소문이 난 것|친구의 충고 >> cuando te despediste de todos.
글쓴이가 바라는 것은?|한번 만나 이야기하는 것|당장 사귀는 것|상대가 다시 입사하는 것|답장을 사무실에서 받는 것 >> quedar contigo una tarde y hablar.` },
  gate: { qs: `동료의 자기소개서: "Sueño de trabajar en su empresa." 바르게 고치면?|Sueño con trabajar en su empresa.|Sueño en trabajar a su empresa.|Sueño por trabajar de su empresa.|Sueño a trabajar en su empresa. >> '…을 꿈꾸다'는 soñar con이에요.
"Cuento de mi experiencia para resolver problemas." 바르게 고치면?|Cuento con mi experiencia para resolver problemas.|Cuento en mi experiencia para resolver problemas.|Cuento a mi experiencia para resolver problemas.|Cuento por mi experiencia de resolver problemas. >> '…을 갖추고 있다, 믿고 있다'는 contar con이에요.
"Me interesa en participar a sus proyectos."를 바르게 쓰면?|Me interesa participar en sus proyectos.|Me interesa de participar en sus proyectos.|Me interesa participar a sus proyectos.|Me intereso participar de que sus proyectos. >> me interesa 뒤에는 전치사 없이 원형, participar는 en이에요.
"Me especializo de marketing digital." 바르게 고치면?|Me especializo en marketing digital.|Me especializo a marketing digital.|Me especializo con marketing digital.|Me especializo por de marketing digital. >> 분야는 especializarse en이에요.
동료가 이유를 물어요. "I'm responsible for…"에 해당하는 "Me encargo ___ las redes sociales."는?|de|en|a|con >> encargarse de예요.` },
});

U.fill('es', 'S4-08', {
  meet: { scene: '셰어하우스 주방, 아침. 시트콤처럼 설거지와 밤샘 소음으로 한바탕이에요.', lines: `A: ¿Quién dejó esta montaña de platos? Estoy hasta las narices.|이 접시 산더미 누가 두고 갔어? 정말 지긋지긋해.
B: No me mires así, que anoche no pegué ojo.|그렇게 보지 마. 나 어젯밤에 한숨도 못 잤어.
A: Claro, como tus amigos estuvieron cantando hasta las cuatro…|당연하지, 네 친구들이 4시까지 노래를 불렀으니….
B: Está bien, metí la pata. Se me fue de las manos.|그래, 내가 실수했어. 일이 걷잡을 수 없게 됐어.
A: Y la vecina está que echa chispas.|그리고 옆집 아주머니가 잔뜩 화나 계셔.
B: ¿Se lo tomó muy a pecho?|많이 담아 두셨어?
A: Dice que la próxima vez llama a la policía, y no lo dice en broma.|다음엔 경찰 부르겠대. 농담 아니야.
B: Échame una mano: tú friegas y yo le llevo un pastel.|좀 도와줘. 네가 설거지하면 내가 케이크 들고 갈게.
A: ¡Qué cara tienes! Tú friegas y después le das la cara a la vecina.|진짜 뻔뻔하다! 설거지는 네가 하고, 그다음에 아주머니도 네가 직접 만나.
B: Está bien. Hoy no me sale ni una.|알았어. 오늘은 되는 게 하나도 없네.` },
  listen: { scene: '라디오 시트콤 "3층 사람들"의 한 장면(가상)', lines: `Marta, ¿tienes un minuto? Necesito que me eches un cable.|마르타, 잠깐 시간 있어? 나 좀 도와줘야 해.
No me digas que has vuelto a meter la pata.|설마 또 사고 쳤다는 건 아니지.
Invité a mi jefe a cenar y le dije que cocino de maravilla.|팀장님을 저녁에 초대하면서 요리를 기가 막히게 한다고 했어.
¡Pero si tú no sabes ni freír un huevo!|너 달걀 프라이도 못 하잖아!
Ya lo sé. Se me calentó la boca.|알아. 말이 앞서 나갔어.
¿Y cuándo viene?|언제 오시는데?
Dentro de dos horas. Estoy con el agua al cuello.|두 시간 뒤. 발등에 불이 떨어졌어.
Tranquilo. Pedimos comida, la ponemos en tus platos y aquí no ha pasado nada.|진정해. 음식을 시켜서 네 접시에 담으면 감쪽같아.
¿Y si me pide la receta?|레시피를 물어보면?
Pues le dices que es un secreto de familia y cambias de tema.|집안 비법이라고 하고 화제를 돌려.
Eres un sol. Te debo una.|넌 정말 천사야. 신세 졌어.`, qs: `남자의 문제는?|요리를 잘한다고 큰소리치고 상사를 초대했다|상사의 음식을 태웠다|저녁 약속을 잊었다|마르타의 접시를 깼다 >> le dije que cocino de maravilla.
Estoy con el agua al cuello의 뜻은?|다급하고 곤란한 처지다|목이 마르다|샤워 중이다|기분이 아주 좋다 >> 물이 목까지 찬 것처럼 궁지에 몰렸다는 말이에요.
마르타의 해결책은?|음식을 시켜 집 접시에 담기|약속을 취소하기|직접 요리를 가르치기|식당에서 만나기 >> Pedimos comida y la ponemos en tus platos.` },
  read: { title: '단체 채팅방의 주말 사건', intro: '읽기 전에: 가상의 후기예요. 관용구가 나오면 앞뒤 상황으로 뜻을 먼저 짐작해 보세요.', lines: `El sábado organizamos una comida para dar la bienvenida al nuevo compañero de departamento.|토요일에 새 하우스메이트를 환영하는 식사 자리를 마련했다.
Yo me ofrecí a hacer la paella, porque me creía un artista.|나는 내가 예술가인 줄 알고 파에야를 맡겠다고 나섰다.
A la media hora estaba claro que me había metido en un berenjenal.|30분 만에 내가 골치 아픈 일에 발을 들였다는 게 분명해졌다.
El arroz se pegó y la cocina se llenó de humo.|밥은 눌어붙고 주방은 연기로 가득 찼다.
Mis amigos, en lugar de echarme una mano, se morían de risa.|친구들은 도와주기는커녕 배를 잡고 웃었다.
El nuevo, que no había abierto la boca, se puso el delantal y salvó la comida.|한마디도 않던 새 친구가 앞치마를 두르고 식사를 살려 냈다.
Resulta que trabajó tres años en un restaurante.|알고 보니 그는 식당에서 3년 일한 사람이었다.
Nos quedamos con la boca abierta.|우리는 입이 떡 벌어졌다.
Desde entonces, él cocina y yo friego, y todos tan contentos.|그때부터 요리는 그가, 설거지는 내가 하고, 모두가 만족한다.
Eso sí, mis amigos no dejan de tomarme el pelo.|다만 친구들은 여전히 나를 놀려 댄다.`, qs: `글쓴이가 맡은 것은?|파에야 만들기|설거지|장보기|새 친구 마중 >> Yo me ofrecí a hacer la paella.
식사를 살린 사람은?|새 하우스메이트|글쓴이|식당 주인|옆집 사람 >> se puso el delantal y salvó la comida.
tomarme el pelo의 뜻은?|나를 놀리다|내 머리를 자르다|나를 칭찬하다|나를 돕다 >> 놀리거나 골린다는 관용구예요.` },
  gate: { qs: `점심 자리에서 동료가 "Anoche no pegué ojo."라고 해요. 알맞은 대답은?|¿Y eso? ¿Qué te quitó el sueño?|¡Menos mal que no te pegaron!|¿Te duele mucho el ojo?|Pues dormiste como un tronco, qué bien. >> no pegar ojo는 '한숨도 못 자다'예요.
"El jefe está que echa chispas."의 뜻은?|팀장이 몹시 화가 나 있다|팀장이 전기를 고치고 있다|팀장이 기분이 아주 좋다|팀장이 담배를 피운다 >> echar chispas는 화가 머리끝까지 난 상태예요.
"보고서 좀 도와줄래?"를 관용구로 하면?|¿Me echas una mano con el informe?|¿Me echas la mano del informe?|¿Me pones una mano en el informe?|¿Me tomas el pelo con el informe? >> echar una mano는 '도와주다'예요.
회의에서 말실수를 했어요. "내가 실언했네."는?|He metido la pata.|He metido las patas al fuego.|Me he puesto la pata.|He tomado la pata. >> meter la pata는 '실수하다, 실언하다'예요.
"La comida cuesta un ojo de la cara."라는 농담에 맞받으면?|Pues hoy invitas tú, que eres el rico.|Entonces llama a un oculista.|Qué bien, así es gratis.|No, gracias, ya tengo dos ojos de la comida. >> costar un ojo de la cara는 '엄청 비싸다'예요.` },
});

U.fill('es', 'S4-09', {
  meet: { scene: '대학 토론 동아리. 주거비 문제를 두고 두 사람이 근거를 주고받아요.', lines: `A: Desde mi punto de vista, el alquiler debería tener un límite.|제 관점에서는 임대료에 상한이 있어야 해요.
B: Entiendo la intención, pero no estoy de acuerdo en que eso resuelva el problema.|취지는 알겠지만 그게 문제를 풀어 준다는 데는 동의하지 않아요.
A: ¿Por qué no? Hay gente que destina la mitad del sueldo a la vivienda.|왜요? 월급의 절반을 집에 쓰는 사람들이 있어요.
B: Precisamente. El problema de fondo es que faltan viviendas, y un tope no construye ninguna.|바로 그거예요. 근본 문제는 집이 부족하다는 건데, 상한제는 한 채도 짓지 않잖아요.
A: De acuerdo, pero mientras se construyen, ¿qué hace una familia que no puede esperar?|좋아요, 하지만 짓는 동안 기다릴 수 없는 가족은 어떻게 하죠?
B: Se le podría dar una ayuda directa.|직접 지원을 해 줄 수 있겠죠.
A: Sin control de precios, esa ayuda acabaría en manos del propietario.|가격 통제 없이는 그 지원금이 결국 집주인 손에 들어갈 거예요.
B: Es un riesgo real, lo admito. Quizá habría que combinar ambas medidas.|실제 위험이네요, 인정해요. 두 조치를 함께 써야 할지도 모르겠어요.
A: Ahí sí podríamos entendernos.|그 지점이라면 우리도 통할 수 있겠네요.` },
  listen: { scene: '시민 토론 방송의 발언 한 토막(가상)', lines: `Muchas gracias por darme la palabra.|발언 기회를 주셔서 감사합니다.
Soy enfermera y trabajo de noche desde hace once años.|저는 간호사이고 11년째 야간 근무를 하고 있습니다.
Se ha dicho aquí que reducir la jornada es un lujo de oficinas.|이 자리에서 근무 시간 단축은 사무직의 사치라는 말이 나왔습니다.
No estoy de acuerdo en que sea así.|저는 그렇다고 보지 않습니다.
Precisamente en los hospitales el cansancio tiene consecuencias graves.|바로 병원에서 피로는 심각한 결과를 낳습니다.
Ahora bien, sería ingenuo pensar que basta con cambiar una ley.|다만 법 하나 바꾸면 된다고 생각하는 건 순진합니다.
Si se recortan las horas sin contratar a nadie, el trabajo lo harán los mismos, y más deprisa.|사람을 뽑지 않고 시간만 줄이면 같은 사람들이 더 급하게 일하게 됩니다.
Por eso propongo que la reducción se aplique por fases y con un plan de contratación.|그래서 단축을 단계적으로, 채용 계획과 함께 시행할 것을 제안합니다.
En Islandia, por ejemplo, se hicieron pruebas antes de extender los cambios.|예를 들어 아이슬란드에서는 변화를 넓히기 전에 시범 시행을 했습니다.
Aprendamos a probar antes de imponer.|강제하기 전에 시험해 보는 법을 배웁시다.`, qs: `발언자의 직업은?|간호사|교사|사무직|국회의원 >> Soy enfermera.
발언자의 입장은?|단축에 찬성하되 채용과 단계적 시행이 필요하다|단축은 사무직의 사치다|법만 바꾸면 된다|근무 시간을 늘려야 한다 >> por fases y con un plan de contratación.
채용 없이 시간만 줄이면?|같은 사람이 더 급하게 일한다|환자가 줄어든다|월급이 오른다|야간 근무가 없어진다 >> el trabajo lo harán los mismos, y más deprisa.` },
  gate: { qs: `시민 토론회에서 입장을 열 때 알맞은 말은?|Desde mi punto de vista, la jornada debería reducirse.|Desde mi punta de vista, la jornada debería reducirse.|Desde mi punto de ver, la jornada debe de reduciendo.|En mi punto de vista que la jornada debería de reducir. >> desde mi punto de vista가 정형 표현이에요.
"생산성이 떨어질 거라는 데는 동의하지 않아요."는?|No estoy de acuerdo en que vaya a bajar la productividad.|No estoy de acuerdo en que va a bajar la productividad.|No soy de acuerdo en que vaya a bajar la productividad.|No estoy de acuerdo que ir a bajar la productividad. >> no estar de acuerdo en que 뒤는 접속법이에요.
"근본 문제는 일이 잘못 배분된다는 거예요."는?|El problema de fondo es que el trabajo está mal repartido.|El problema del fondo es de que el trabajo es mal repartiendo.|El problema de fondo es lo que el trabajo está mal repartido.|El fondo problema es que el trabajo está malo repartido. >> el problema de fondo es que + 직설법, 분사 앞에는 mal이에요.
사례를 들 때 알맞은 말은?|Por ejemplo, en mi empresa se probó durante seis meses.|Por ejemplo de, en mi empresa probó se durante seis meses.|Para ejemplo, en mi empresa se probaron durante seis meses.|De ejemplo que en mi empresa se probar seis meses. >> por ejemplo + 직설법 과거예요.
반론을 일부 받아들이며 넘어가면?|Es un riesgo real, pero se puede prevenir.|Es un riesgo real, sino se puede prevenir.|Es riesgo un real, pero puede se prevenir.|Es un riesgo real, aunque pero se puede prevenir. >> 긍정문 뒤의 '하지만'은 pero예요. sino는 부정문 뒤에 써요.` },
});

U.fill('es', 'S4-10', {
  meet: { scene: '작은 광고 대행사. 자전거 가게 주인에게 캠페인 안을 설명해요.', lines: `A: Imagine que sale de casa y llega al trabajo sin un solo embotellamiento.|집을 나서서 한 번도 안 막히고 회사에 도착한다고 상상해 보세요.
B: Bonito, pero eso ya lo dicen todos. ¿Qué tiene de especial?|좋긴 한데 다들 하는 말이잖아요. 뭐가 특별하죠?
A: No vendemos bicicletas; vendemos media hora más de sueño.|저희는 자전거를 파는 게 아니라 30분의 잠을 더 파는 겁니다.
B: Eso ya me gusta más. ¿Y el eslogan?|그건 좀 마음에 드네요. 표어는요?
A: "Cuanto antes pedalee, más tarde se levanta".|"일찍 페달을 밟을수록 늦게 일어납니다."
B: Se contradice un poco, ¿no?|좀 모순 아닌가요?
A: Justamente. Cuanto más raro suena, más se recuerda.|바로 그겁니다. 이상하게 들릴수록 더 기억에 남아요.
B: ¿Y si la gente piensa que se va a cansar demasiado?|사람들이 너무 힘들 거라고 생각하면요?
A: Ofrecemos una semana de prueba gratis. Que lo compruebe cada uno.|일주일 무료 체험을 제공합니다. 각자 확인해 보게 하는 거죠.
B: Me convence. Pero no quiero promesas que no podamos cumplir.|설득됐어요. 하지만 못 지킬 약속은 원하지 않아요.` },
  listen: { scene: '라디오 광고 두 편(가상의 가게와 행사)', lines: `¿Cansado de tirar comida cada semana?|매주 음식을 버리는 데 지치셨나요?
En el mercado La Huerta compre solo lo que necesite: ni un gramo más.|라 우에르타 시장에서는 필요한 만큼만 사세요. 1그램도 더 사지 않아도 됩니다.
Traiga sus envases y le descontamos un diez por ciento.|용기를 가져오시면 10퍼센트 깎아 드립니다.
Cuanto menos plástico, más barato.|플라스틱이 적을수록 더 쌉니다.
La Huerta, frente a la estación. Abrimos todos los días menos los lunes.|라 우에르타, 역 맞은편. 월요일을 빼고 매일 엽니다.
Y ahora, una invitación.|이어서 초대 말씀입니다.
Este domingo, carrera solidaria en el parque del Río.|이번 일요일, 강변 공원에서 자선 달리기가 열립니다.
Corra, camine o simplemente anime: cada paso cuenta.|뛰거나 걷거나 응원만 해도 됩니다. 한 걸음이 모두 소중합니다.
Lo que se recaude irá al comedor del barrio.|모인 돈은 동네 무료 급식소에 전달됩니다.
No se lo pierda. Inscripción hasta el viernes.|놓치지 마세요. 신청은 금요일까지입니다.`, qs: `첫 광고에서 할인을 받는 방법은?|용기를 가져가기|월요일에 가기|많이 사기|역에서 주문하기 >> Traiga sus envases.
달리기 모금액은 어디에 쓰이나요?|동네 급식소|공원 공사|시장 홍보|참가자 상금 >> irá al comedor del barrio.
신청 마감은?|금요일|일요일|월요일|토요일 >> Inscripción hasta el viernes.` },
  gate: { qs: `헌혈 캠페인 라디오 광고의 첫마디로 가장 알맞은 것은?|¿Tiene veinte minutos? Puede salvar tres vidas.|¿Tiene veinte minutos de que puede salvando vidas?|Usted tiene que dar sangre porque yo digo.|La sangre es un líquido rojo del cuerpo humano. >> 질문으로 주의를 끌고 이득을 짧게 제시해요. 헌혈 한 번으로 최대 세 명을 도울 수 있다고 흔히 말해요.
"더 많이 나눌수록 더 많은 생명을 살립니다."는?|Cuanto más compartimos, más vidas salvamos.|Cuanto más compartimos, las más vidas salvamos que.|Cuanta más compartimos, más vidas salvamos.|Mientras más que compartimos, el más vidas salvamos. >> cuanto más + 동사, más + 명사예요.
usted에게 "놓치지 마세요."는?|No se lo pierda.|No lo se pierda.|No se lo pierde usted no.|No pierda se lo. >> 부정 명령에서는 대명사가 동사 앞에 오고 동사는 접속법이에요.
"누군가 당신의 피를 기다리고 있다고 상상해 보세요."는?|Imagine que alguien está esperando su sangre.|Imagine que alguien estando esperando su sangre.|Imagina usted que alguien esperar su sangre.|Imagine de que alguien está esperar su sangre. >> usted 명령 imagine + que + 직설법이에요.
마지막 안내: "토요일 광장에서 기다리겠습니다."는?|Le esperamos el sábado en la plaza.|Le esperamos en sábado a la plaza.|Se esperamos el sábado en la plaza.|Le esperamos al sábado en plaza la. >> 요일 앞에는 전치사 없이 el을 써요.` },
});

U.fill('es', 'S4-11', {
  read: { title: '업무 메일: 납품 지연에 대한 문의와 회신', intro: '읽기 전에: 가상의 메일이에요. 용건, 요청, 기한, 맺음말이 어디에 있는지 찾아보세요.', lines: `Asunto: Retraso en la entrega del pedido 2318|제목: 주문 2318번 납품 지연
Estimada señora Robles:|로블레스 씨께.
Le escribo en relación con el pedido que confirmamos el 3 de marzo.|3월 3일에 확정한 주문 건으로 메일 드립니다.
Según lo acordado, el material debía haber llegado la semana pasada.|합의한 바에 따르면 자재는 지난주에 도착했어야 합니다.
Le agradecería que nos indicara una nueva fecha de entrega a fin de que podamos reorganizar la producción.|생산 일정을 다시 짤 수 있도록 새 납품일을 알려 주시면 감사하겠습니다.
Quedo a la espera de su respuesta.|회신 기다리겠습니다.
Un cordial saludo, Martín Aguirre.|마르틴 아기레 드림.
Estimado señor Aguirre:|아기레 씨께.
Lamentamos las molestias que este retraso les haya podido ocasionar.|이번 지연으로 불편을 끼쳤다면 유감스럽게 생각합니다.
El envío quedó retenido en la aduana, pero ya ha sido liberado.|화물이 세관에 묶여 있었으나 지금은 통관됐습니다.
Recibirán el material el jueves a más tardar.|늦어도 목요일까지 자재를 받으실 겁니다.
En compensación, no les cobraremos los gastos de transporte.|보상으로 운송비는 청구하지 않겠습니다.
Atentamente, Lucía Robles.|루시아 로블레스 드림.`, qs: `첫 메일의 요청은?|새 납품일을 알려 달라|주문을 취소해 달라|값을 깎아 달라|자재를 바꿔 달라 >> que nos indicara una nueva fecha de entrega.
지연의 원인은?|화물이 세관에 묶였다|주문이 누락됐다|생산이 늦어졌다|주소가 틀렸다 >> quedó retenido en la aduana.
보상 내용은?|운송비를 받지 않는다|자재를 무료로 준다|다음 주문을 할인한다|환불한다 >> no les cobraremos los gastos de transporte.` },
  gate: { qs: `집주인에게 보내는 서신의 첫 문장으로 알맞은 것은?|Le escribo para comunicarle que la avería sigue sin repararse.|Oye, te escribo porque esto sigue roto.|Le escribo para que comunicarle la avería sigue sin reparar.|Te escribo para comunicarle que la avería sigue sin repararse. >> usted를 일관되게 쓰고 para + 원형으로 용건을 밝혀요.
"금요일 전에 기술자를 보내 주시면 감사하겠습니다."는?|Le agradecería que enviara a un técnico antes del viernes.|Le agradecería que envía a un técnico antes del viernes.|Le agradecería que enviará a un técnico antes del viernes.|Le agradecería de enviar que un técnico antes del viernes. >> agradecería(조건법) 뒤에는 접속법 과거예요.
"더 큰 피해가 생기지 않도록"(격식)은?|a fin de que no se produzcan daños mayores|a fin de que no se producen daños mayores|a fin de no que se producirán daños mayores|al fin de que no producir daños mayores >> a fin de que + 접속법이에요.
격식 있는 맺음 두 줄로 알맞은 것은?|Quedo a la espera de su respuesta. Un cordial saludo.|Espero tu respuesta ya. Chao.|Quedo a la espera por su respuesta. Besitos.|Quedo en la espera a su respuesta. Un saludo cordialmente. >> quedar a la espera de가 정형 표현이에요.
"약속하신 대로"는?|Tal como me prometió|Tal como me prometiste usted|Como tal usted me prometa ayer|Según de lo prometido me >> usted이면 prometió예요.` },
});

U.fill('es', 'S4-12', {
  listen: { scene: '팀 회의 녹음. 진행자가 안건을 열고 발언을 조율해 결정까지 가요(가상).', lines: `Buenos días. Vamos a empezar, que hoy vamos justos de tiempo.|좋은 아침입니다. 오늘은 시간이 빠듯하니 시작하죠.
El único punto del orden del día es la fecha de lanzamiento de la aplicación.|오늘 안건은 앱 출시일 하나입니다.
Tiene la palabra Verónica.|베로니카 씨 말씀하세요.
Gracias. A mi juicio, deberíamos retrasarla un mes, porque el sistema de pagos todavía falla.|감사합니다. 제 판단으로는 결제 시스템에 아직 오류가 있어서 한 달 미뤄야 합니다.
Perdona que te interrumpa, pero si la retrasamos, perderemos la campaña de Navidad.|말 끊어 미안한데, 미루면 연말 캠페인을 놓칩니다.
Déjala terminar, Iván, y después te doy la palabra.|이반 씨, 끝까지 듣고 나서 발언 드릴게요.
Lo que propongo es lanzar en la fecha prevista, pero sin los pagos, y activarlos en enero.|제 제안은 예정일에 출시하되 결제 기능은 빼고 1월에 켜자는 겁니다.
Eso me parece una salida razonable.|그건 합리적인 해법 같네요.
En resumen: mantenemos la fecha y Verónica se encarga de avisar a los clientes antes del viernes.|정리하면 날짜는 유지하고, 베로니카 씨가 금요일 전까지 고객에게 알립니다.
¿Alguien quiere añadir algo? Pues se levanta la sesión.|덧붙이실 분 있나요? 그럼 회의를 마치겠습니다.`, qs: `회의의 안건은?|앱 출시일|연말 파티|고객 불만|새 직원 채용 >> la fecha de lanzamiento de la aplicación.
결정된 내용은?|날짜는 지키고 결제 기능은 1월에 켠다|출시를 한 달 미룬다|결제 기능을 없앤다|캠페인을 취소한다 >> mantenemos la fecha.
베로니카가 맡은 일과 기한은?|금요일 전까지 고객에게 알리기|1월까지 앱 출시하기|오늘 결제 오류 고치기|회의록 쓰기 >> se encarga de avisar a los clientes antes del viernes.` },
  gate: { qs: `의견이 갈린 회의를 시작하며 "먼저 안건을 확인합시다."는?|Antes de empezar, repasemos el orden del día.|Antes que empezar de, repasemos la orden del día.|Antes de empecemos, repasar el orden del día.|Antes de empezar, repasemos la orden del día. >> '안건, 의사일정'은 남성 el orden del día예요.
두 사람이 동시에 말할 때 진행자의 말은?|Un momento, por favor. Primero Ana y después Raúl.|Cállense ya, que me aburro.|Un momento de, primero Ana habla y luego de Raúl que.|Nadie habla nunca más, por favor. >> 순서를 정해 주는 것이 조율이에요.
"방금 하신 말을 받아서, 일정 문제로 돌아가면"은?|Volviendo al tema del plazo,|Volver al tema de la plaza,|Volviendo del tema al plazo de que,|Vuelto el tema el plazo, >> volviendo a + 주제로 화제를 되돌려요. plazo는 기한이에요.
절충안을 낼 때 알맞은 말은?|¿Qué les parece si probamos las dos opciones durante un mes?|¿Qué les parece si probaremos las dos opciones durante un mes?|¿Qué les parecen si probar las dos opciones un mes?|¿Qué les parece si probemos las dos opciones un mes? >> ¿Qué les parece si + 직설법 현재예요.
마무리: "정리하면, 담당은 라울이고 기한은 15일입니다."는?|En resumen, se encarga Raúl y el plazo es el día quince.|En resume, se encarga de Raúl y el plazo está el quince día.|En resumen, encarga se Raúl y la plaza es el quince.|Resumiendo de, Raúl se encargan y el plazo es el quince. >> en resumen으로 요약하고 담당과 기한을 밝혀요.` },
});

U.fill('es', 'S4-13', {
  meet: { scene: '마드리드의 영화관 앞. 방금 본 영화를 두고 친구 둘이 수다를 떨어요. 스페인 구어라 tío, vale, vosotros 말투가 나와요.', lines: `A: Tío, ¡qué final! Me he quedado de piedra.|야, 결말 뭐야! 완전 얼어붙었어.
B: Pues yo no he pillado lo del hermano. ¿Por qué se larga así?|난 형 부분이 이해가 안 가. 왜 그렇게 훌쩍 가 버려?
A: A ver, es que está hasta el gorro de que lo traten como a un crío.|그게, 애 취급당하는 데 질린 거지.
B: Ya, pero podría haberlo dicho, ¿no? En vez de montar ese pollo en la mesa.|그래도 말로 할 수 있었잖아. 식탁에서 그 난리를 치지 말고.
A: ¡Anda ya! Si nadie le dejaba meter baza.|에이! 아무도 말 끼어들 틈을 안 줬잖아.
B: Bueno, vale. Lo que me flipa es la madre: ni se inmuta.|뭐, 그래. 난 엄마가 놀라워. 꿈쩍도 안 하잖아.
A: Qué va. Fíjate en las manos: le tiemblan mientras sirve la sopa.|아니야. 손을 봐. 수프 뜨면서 떨고 있어.
B: Hostia, no me había dado cuenta.|헐, 그건 못 봤네.
A: Pues eso, que hace como si le diera igual, pero está fatal.|그러니까, 아무렇지 않은 척하지만 속은 말이 아닌 거야.
B: Vamos, que hay que verla otra vez. ¿Os apetece mañana?|결국 한 번 더 봐야겠네. 너희 내일 어때?` },
  vocab: `pillar|(말·농담을) 알아듣다|No pillo el chiste.|농담을 못 알아듣겠어.
largarse|훌쩍 가 버리다|Se largó sin decir adiós.|인사도 없이 가 버렸어.
rayarse|신경이 쓰여 곱씹다|No te rayes, que no es para tanto.|너무 신경 쓰지 마, 그럴 정도는 아니야.
el crío|애, 꼬마|No me trates como a un crío.|나를 애 취급하지 마.
el rollo|지루한 것, 분위기, 사연|La primera parte es un rollo.|앞부분은 지루해.
el cabreo|화, 분통|Tiene un cabreo monumental.|엄청 화가 나 있어.
borde|까칠한, 무례한|Estuvo muy borde con su padre.|아버지에게 아주 까칠했어.
cutre|싸구려 같은, 허접한|El decorado es un poco cutre.|세트가 좀 허접해.
montar un pollo|한바탕 소란을 피우다|Montó un pollo en el restaurante.|식당에서 소란을 피웠어.
meter baza|대화에 끼어들다|No me dejas meter baza.|넌 내가 말할 틈을 안 줘.
quedarse de piedra|얼어붙을 만큼 놀라다|Cuando lo supe, me quedé de piedra.|알았을 때 얼어붙었어.
pasar de|신경 안 쓰다, 거들떠보지 않다|Pasa de todo lo que le dicen.|남이 하는 말은 다 흘려들어.
dar corte|쑥스럽다, 민망하다|Me da corte preguntárselo.|그걸 물어보기 민망해.
¡Qué fuerte!|대박, 어떻게 그럴 수가!|¿En serio se lo dijo? ¡Qué fuerte!|정말 그렇게 말했어? 대박!
¡Qué va!|천만에, 아니야|¿Estás enfadado? ¡Qué va!|화났어? 아니야!
no veas|말도 못 하게|No veas lo mal que se puso.|걔가 얼마나 상했는지 말도 못 해.
hostia|헐, 젠장(비속 감탄)|¡Hostia, qué susto!|헐, 깜짝이야! 스페인에서 흔하지만 격식 자리에서는 쓰지 않아요.`,
  listen: { scene: '영화 속 가족 식사 장면의 대사(가상의 영화, 스페인 구어)', lines: `¿Y tú qué? ¿Has ido ya a la entrevista o qué?|넌 뭐야? 면접은 갔다 온 거야, 뭐야?
Mamá, que no empecemos.|엄마, 그 얘기 시작하지 말자.
Que no empecemos, dice. Tu hermana con tu edad ya tenía un piso.|시작하지 말자네. 네 누나는 네 나이에 벌써 집이 있었어.
Pues vale, que te haga ella de hijo perfecto.|그럼 됐네, 완벽한 자식 노릇은 누나더러 하라고 해.
Oye, a mí no me metáis en vuestros líos.|야, 너희 싸움에 나 끌어들이지 마.
Si es que no veas cómo estás. No se te puede decir nada.|너 진짜 왜 이러니. 무슨 말을 못 하겠다.
¡Porque siempre es lo mismo! Llevo dos meses trabajando en el taller de Paco y ni os habéis enterado.|맨날 똑같으니까! 파코 아저씨 공방에서 일한 지 두 달인데 알지도 못했잖아.
¿Qué? ¿Y por qué no nos lo has contado?|뭐? 왜 말 안 했어?
Porque sabía que os iba a parecer poca cosa.|하찮게 볼 게 뻔했으니까.
Anda, siéntate, que se te enfría la sopa.|자, 앉아. 수프 식는다.`, qs: `갈등이 시작된 질문은?|면접에 갔느냐|수프가 맛있느냐|누나가 언제 오느냐|돈을 빌렸느냐 >> ¿Has ido ya a la entrevista?
아들이 숨긴 사실은?|두 달째 공방에서 일하고 있다|면접에 합격했다|집을 샀다|학교를 그만뒀다 >> Llevo dos meses trabajando en el taller de Paco.
아들이 말하지 않은 이유는?|하찮게 여길 것 같아서|누나가 말려서|잊어버려서|금방 그만둘 거라서 >> os iba a parecer poca cosa.
마지막 말의 속뜻은?|다그치기를 멈추고 화해를 청한다|수프를 버리겠다|당장 나가라|계속 따지겠다 >> 음식 이야기로 돌려 손을 내미는 거예요.` },
  read: { title: '영화평: 식탁 위의 침묵', intro: '읽기 전에: 가상의 영화에 대한 평이에요. 글은 격식체라서 영화 속 말투와 비교해 보면 좋아요.', lines: `La película transcurre casi por completo en un comedor de barrio.|영화는 거의 전부가 어느 서민 동네의 식당 방에서 펼쳐진다.
Una familia se reúne a cenar y, en apariencia, no ocurre nada extraordinario.|한 가족이 저녁을 먹으러 모이고, 겉보기에는 특별한 일이 일어나지 않는다.
La directora confía en que el espectador sepa leer lo que los personajes callan.|감독은 인물들이 말하지 않는 것을 관객이 읽어 낼 거라고 믿는다.
Los diálogos, rápidos y llenos de muletillas, suenan como si alguien los hubiera grabado a escondidas.|빠르고 말버릇이 가득한 대사는 누가 몰래 녹음한 것처럼 들린다.
El hijo menor contesta con monosílabos hasta que estalla.|막내아들은 단답으로 대꾸하다가 결국 폭발한다.
Lo que parece una pelea por un empleo es, en realidad, una petición de respeto.|일자리를 둘러싼 다툼처럼 보이는 것은 실은 존중해 달라는 요청이다.
La madre nunca pide perdón, pero le vuelve a llenar el plato.|어머니는 끝내 사과하지 않지만 아들의 접시를 다시 채워 준다.
Ese gesto dice más que cualquier discurso.|그 몸짓은 어떤 말보다 많은 것을 전한다.
Quien busque acción saldrá decepcionado; quien tenga familia, probablemente no.|액션을 찾는 사람은 실망하겠지만 가족이 있는 사람은 아마 그렇지 않을 것이다.`, qs: `평자가 보는 다툼의 본질은?|존중해 달라는 요청|돈 문제|음식 투정|이사를 둘러싼 갈등 >> una petición de respeto.
어머니의 화해 방식은?|접시를 다시 채워 준다|말로 사과한다|편지를 쓴다|자리를 뜬다 >> le vuelve a llenar el plato.
대사에 대한 평가는?|몰래 녹음한 듯 자연스럽다|연극처럼 딱딱하다|너무 느리다|거의 없다 >> como si alguien los hubiera grabado a escondidas.` },
  gate: { qs: `새 장면에서 딸이 "Paso de ir a la boda."라고 해요. 뜻은?|결혼식에 갈 생각이 없다|결혼식장 앞을 지나간다|결혼식에 꼭 가겠다|결혼식에 이미 다녀왔다 >> pasar de는 '신경 끄다, 안 하겠다'예요.
아버지의 "Que no montes un pollo, ¿vale?"는 무슨 뜻일까요?|소란 피우지 마라|닭 요리를 하지 마라|말에 타지 마라|일찍 들어와라 >> montar un pollo는 '난리를 치다'예요.
"No veas qué cabreo tiene tu madre."는?|네 엄마가 말도 못 하게 화났어|네 엄마를 보지 마|네 엄마는 염소를 키워|네 엄마는 화난 적이 없어 >> no veas는 강조, cabreo는 화예요.
갈등의 원인을 설명할 때 알맞은 말은?|Lo que pasa es que nadie la escucha.|Lo que pasa de que nadie la escucha.|Que lo pasa es nadie la escuchar.|El que pasa es que nadie la escuche siempre. >> lo que pasa es que + 직설법이에요.
"겉으로는 아무렇지 않은 척해요."는?|Hace como si le diera igual.|Hace como si le da igual.|Hace como si le daría igual.|Hace como que si le dar igual. >> hacer como si + 접속법 과거예요.` },
});

U.fill('es', 'S4-14', {
  meet: { scene: '부에노스아이레스의 택시 안. 기사가 voseo로 말을 걸고, 산후안에서 온 승객이 카리브 말투로 받아요.', lines: `A: Mirá, el centro está imposible. ¿Querés que vaya por abajo?|보세요, 시내가 꽉 막혔어요. 아래쪽으로 갈까요?
B: ¿Por abajo? ¿Usted quiere decir por el puerto?|아래쪽이요? 항구 쪽 말씀이세요?
A: Claro, por el Bajo. Tardás diez minutos menos. ¿De dónde sos?|그렇죠, Bajo 쪽으로요. 10분은 덜 걸려요. 어디서 왔어요?
B: De San Juan, de Puerto Rico. Allá también hay tapones terribles.|푸에르토리코 산후안이요. 거기도 차가 지독하게 막혀요.
A: ¿Tapones? Acá le decimos embotellamiento, o quilombo si es muy grande.|tapón? 여기선 embotellamiento라고 하고, 아주 심하면 quilombo라고 해요. 점잖은 말은 아니고요.
B: Y la guagua, ¿cómo la llaman?|그럼 guagua(버스)는 뭐라고 해요?
A: ¿La guagua? En Chile es un bebé, che. Acá es el colectivo, o el bondi.|guagua? 칠레에선 아기예요. 여기선 colectivo나 bondi라고 해요.
B: Ahora que lo dice, tengo que aprender eso antes de meter la pata.|말씀 듣고 보니 실수하기 전에 배워 둬야겠네요.
A: Dale. ¿Tenés efectivo o pagás con tarjeta?|그래요. 현금 있어요, 카드로 할 거예요?` },
  listen: { scene: '두 사람이 남긴 음성 메시지. 먼저 산후안의 야리사, 다음은 몬테비데오의 마티아스(가상의 인물).', lines: `Hola, soy Yarisa. Mira, ¿qué tú vas a hacer el sábado?|안녕, 나 야리사야. 있잖아, 토요일에 뭐 해?
Nos vamos a reunir en casa de mi mamá a eso de las seis.|6시쯤 우리 엄마 집에 모일 거야.
Si vienes en guagua, bájate frente a la farmacia, que la parada de la esquina está cerrada.|버스로 오면 약국 앞에서 내려. 모퉁이 정류장은 폐쇄됐어.
No traigas comida, pero si quieres, trae jugo de china.|음식은 가져오지 마. 원하면 china 주스(오렌지 주스)나 가져와.
Y llámame ahorita, cuando salgas del trabajo, pa' confirmar.|그리고 이따 퇴근하면 전화해서 확답 줘.
Che, soy Matías. Ta, te cuento: lo del sábado se pasa para el domingo.|야, 나 마티아스야. 그게 말이지, 토요일 약속은 일요일로 바뀌었어.
Nos juntamos al mediodía en la rambla, frente al faro.|정오에 해안 산책로의 등대 앞에서 만나.
Vos traé el mate, que yo llevo los bizcochos.|너는 마테를 가져와, 난 bizcochos를 챙길게.
Ponete championes porque vamos a caminar pila.|많이 걸을 거니까 운동화 신고 와.
Avisame si podés. ¡Dale, nos vemos!|올 수 있으면 알려 줘. 그럼 보자!`, qs: `야리사의 모임 시간과 장소는?|토요일 6시쯤, 어머니 집|일요일 정오, 등대 앞|토요일 정오, 약국 앞|일요일 6시, 어머니 집 >> el sábado, en casa de mi mamá, a eso de las seis.
마티아스가 가져오라는 것은?|마테|오렌지 주스|빵|음식 전부 >> Vos traé el mate.
championes의 뜻은?|운동화|우승컵|모자|버섯 >> 우루과이에서 운동화를 그렇게 불러요.
카리브 말투의 특징이 드러난 것은?|¿Qué tú vas a hacer?|Vos traé el mate.|Ponete championes.|Avisame si podés. >> 의문문에서 주어가 동사 앞에 오는 것은 카리브 지역의 특징이에요. 나머지는 리오플라텐세 voseo예요.` },
  gate: { qs: `몬테비데오 친구의 "Vení a casa y tomamos algo."를 tú 말투로 바꾸면?|Ven a casa y tomamos algo.|Venid a casa y tomamos algo.|Venga tú a casa y tomamos algo.|Vine a casa y tomamos algo. >> voseo 명령 vení는 tú의 ven이에요.
산후안 친구의 "Te llamo ahorita."를 들었어요. 카리브에서 보통의 뜻은?|조금 이따 전화할게|지금 당장 이 순간에 전화 중이야|다시는 전화하지 않을게|어제 전화했어 >> 푸에르토리코·쿠바·도미니카에서 ahorita는 흔히 '이따가'예요. 멕시코에서는 '곧, 지금'으로도 써요.
말을 놓쳤을 때 정중하게 되묻는 말은?|Perdón, ¿me lo repite, por favor?|¿Qué? Hable bien.|Perdón, ¿me repito, por favor?|¿Me lo repites usted no? >> usted에게는 me lo repite예요.
약속 확인: "그러니까 일요일 정오라는 말이지?"는?|¿Querés decir que es el domingo al mediodía?|¿Querés decir de que es en domingo a mediodía el?|¿Quierés decir que es el domingo al mediodía?|¿Vos quieres decís que es domingo al mediodía? >> vos의 querer는 querés(강세 뒤, 어간 불변)예요.
리오플라텐세의 발음 특징으로 맞는 것은?|yo, calle의 첫소리를 "sh"나 "zh"처럼 낸다|어말 s를 항상 "th"로 낸다|r을 모두 묵음으로 한다|ñ을 "l"로 낸다 >> 이른바 sheísmo·yeísmo rehilado예요.` },
});
