// es S3 — 새로 쓴 부분 (need + gate)
U.fill('es', 'S3-01', {
  meet: { scene: '새해 모임. 친구들이 올해의 바람을 이야기해요.', lines: `A: ¿Qué deseas para este año?|올해 뭘 바라?
B: Quiero cambiar de trabajo. Ojalá encuentre algo mejor.|직장을 옮기고 싶어. 더 좋은 데를 찾으면 좋겠다.
A: Espero que tengas mucha suerte.|운이 많이 따르길 바라.
B: ¿Y tú? ¿Qué quieres?|너는? 뭘 원해?
A: Quiero que mis padres estén sanos.|부모님이 건강하셨으면 해.
B: ¡Qué bonito! ¿Y para ti?|좋은 바람이다! 너 자신에게는?
A: Ojalá pueda viajar a Perú.|페루에 여행 갈 수 있으면 좋겠어.
B: Si vas, quiero que me mandes fotos.|가면 사진 보내 주면 좋겠다.
A: Claro. ¡Que te vaya muy bien en la entrevista!|물론이지. 면접 잘 보길 바라!` },
  vocab: `el deseo|소원, 바람|Pide un deseo.|소원을 빌어.
la meta|목표|Mi meta es aprobar el examen.|목표는 시험 합격이에요.
el brindis|건배|Vamos a hacer un brindis.|건배합시다.
la salud|건강|Lo importante es la salud.|건강이 중요해요.
desear|바라다|Te deseo lo mejor.|잘되기를 바라.
cumplirse|이루어지다|Espero que se cumplan tus sueños.|네 꿈이 이루어지길 바라.
tener suerte|운이 좋다|Ojalá tengamos suerte.|우리에게 운이 따르면 좋겠다.
pedir un deseo|소원을 빌다|Quiero que pidas un deseo.|네가 소원을 빌면 좋겠어.
cambiar de trabajo|직장을 옮기다|Quiere cambiar de trabajo.|그는 직장을 옮기고 싶어 해요.
brindar por|…을 위해 건배하다|Brindemos por el año nuevo.|새해를 위해 건배해요.
¡Que cumplas muchos más!|오래오래 행복한 생일 맞이하길!|¡Feliz cumpleaños! ¡Que cumplas muchos más!|생일 축하해! 앞으로도 많이 맞이하길!
¡Que aproveche!|맛있게 드세요!|Ya está la cena. ¡Que aproveche!|저녁 됐어요. 맛있게 드세요! 중남미에서는 ¡Buen provecho!를 많이 써요.
¡Que descanses!|푹 쉬어!|Hasta mañana. ¡Que descanses!|내일 봐. 푹 쉬어!
cuídate mucho|몸조심해|Adiós, cuídate mucho.|잘 가, 몸조심해.
con todo mi cariño|온 마음을 담아|Te escribo con todo mi cariño.|온 마음을 담아 쓴다.`,
  gate: { qs: `송별회에서: "새 직장에서 잘 지내길 바라요."는?|Espero que te vaya bien en tu nuevo trabajo.|Espero que te va bien en tu nuevo trabajo.|Espero te vaya bien en tu nuevo trabajo que.|Espero que te irá bien en tu nuevo trabajo. >> espero que 뒤는 접속법 vaya예요.
"가끔 연락해 줬으면 해요."는?|Quiero que nos escribas de vez en cuando.|Quiero que nos escribes de vez en cuando.|Quiero escribirnos tú de vez en cuando.|Quiero que escribirnos de vez en cuando. >> 주어가 다르면 quiero que + 접속법이에요.
"저도 당신을 다시 보고 싶어요."(내가 보고 싶음)|Quiero volver a verte.|Quiero que vuelva a verte yo.|Quiero que volver a verte.|Quiero que yo te veo otra vez. >> 주어가 같으면 quiero + 원형이에요.
"좋은 동료들을 만나면 좋겠네."는?|Ojalá conozcas a buenos compañeros.|Ojalá conoces a buenos compañeros.|Ojalá de conocer a buenos compañeros.|Ojalá conocerás a buenos compañeros. >> ojalá 뒤는 접속법이에요.
헤어지며 "몸조심하고 잘 지내!"는?|¡Cuídate y que seas muy feliz!|¡Cuidas y que eres muy feliz!|¡Cuídate y que ser muy feliz!|¡Te cuida y que estás muy feliz! >> ser의 접속법은 seas예요.` },
});

U.fill('es', 'S3-02', {
  meet: { scene: '카페에서 오랜 친구와 근황을 나눠요. 좋은 소식과 나쁜 소식이 함께 있어요.', lines: `A: Tengo noticias: me mudo a otro país.|소식이 있어. 나 다른 나라로 이사 가.
B: ¿En serio? ¡Qué bien que puedas cumplir tu sueño!|정말? 꿈을 이루게 됐다니 잘됐다!
A: Sí, me han ofrecido un puesto en Canadá.|응, 캐나다에 일자리 제안을 받았어.
B: Me alegro mucho de que te hayan elegido.|네가 뽑혔다니 정말 기뻐.
B: Pero me da pena que te vayas tan lejos.|하지만 그렇게 멀리 간다니 아쉬워.
A: A mí también. Y hay otra cosa: mi abuelo está en el hospital.|나도. 그리고 또 하나 있어. 할아버지가 입원하셨어.
B: Ay, siento mucho que esté enfermo.|아, 편찮으시다니 정말 유감이야.
A: Me preocupa que no pueda despedirme bien de él.|제대로 작별 인사를 못 할까 봐 걱정돼.
B: Es normal que estés así. Aquí me tienes.|그런 마음이 드는 게 당연해. 내가 있잖아.` },
  read: { title: '친구의 소식에 보낸 답장', intro: '읽기 전에: 가상의 편지예요. 감정 표현 뒤의 동사 모양에 표시해 보세요.', lines: `Querida Inés:|이네스에게.
Me alegra muchísimo que hayas aprobado el examen para ser funcionaria.|공무원 시험에 합격했다니 정말 기뻐.
Es increíble que lo hayas conseguido trabajando a la vez.|일하면서 해냈다니 대단해.
Estoy muy orgullosa de ti.|네가 정말 자랑스러워.
En cambio, siento que hayas perdido a tu gato.|한편, 고양이를 잃었다니 마음이 아파.
Es normal que estés triste.|슬픈 게 당연해.
Me preocupa que no duermas bien.|잠을 잘 못 잔다니 걱정돼.
Me gustaría que sepas que puedes llamarme a cualquier hora.|언제든 전화해도 된다는 걸 알았으면 해.
Ojalá nos veamos pronto.|곧 만날 수 있으면 좋겠다.
Un abrazo enorme, Paula.|꼭 안아 줄게. 파울라가.`, qs: `이네스의 좋은 소식은?|시험 합격|승진|결혼|이사 >> hayas aprobado el examen.
이네스의 슬픈 일은?|고양이를 잃음|시험 낙방|병에 걸림|친구와 다툼 >> hayas perdido a tu gato.
글쓴이가 걱정하는 것은?|이네스가 잠을 못 자는 것|이네스의 월급|편지가 늦는 것|새 고양이 >> Me preocupa que no duermas bien.` },
  gate: { qs: `가족 단체방: 사촌이 "¡Voy a ser padre!"라고 했어요.|¡Qué alegría! Me alegro de que vayas a ser padre.|Siento mucho que vayas a ser padre.|¡Qué pena! Me alegro de que vas a ser padre.|Me alegro de que vas a ser padre. >> 기쁨 표현 뒤에는 접속법 vayas가 와요.
이모가 "Me he roto el brazo."라고 했어요.|¡Qué pena que te hayas roto el brazo!|¡Qué bien que te has roto el brazo!|¡Qué pena que te has roto el brazo!|¡Qué pena que te haya roto el brazo yo! >> 이미 일어난 일은 haya + 과거분사예요.
"할머니가 혼자 계셔서 걱정돼."는?|Me preocupa que la abuela esté sola.|Me preocupa que la abuela está sola.|Me preocupo que la abuela estar sola.|Me preocupa la abuela que estará sola. >> me preocupa que + 접속법이에요.
"네가 못 온다니 아쉽다."는?|Es una lástima que no puedas venir.|Es una lástima que no puedes venir.|Es una lástima que no podrás venir.|Es una lástima no puedas que venir. >> es una lástima que + 접속법이에요.
"동생이 취직해서 정말 자랑스러워."는?|Estoy orgulloso de que mi hermano tenga trabajo.|Estoy orgulloso que mi hermano tiene trabajo de.|Soy orgulloso de que mi hermano tiene trabajo.|Estoy orgulloso de que mi hermano tener trabajo. >> estar orgulloso de que + 접속법이에요.` },
});

U.fill('es', 'S3-03', {
  read: { title: '토론 게시판: 재택근무는 더 효율적일까', intro: '읽기 전에: 가상의 게시글이에요. creo que와 no creo que 뒤의 모양을 비교해 보세요.', lines: `Muchos dicen que trabajar en casa es siempre mejor.|많은 사람이 재택근무가 언제나 더 낫다고 말해요.
Yo no creo que sea tan sencillo.|저는 그렇게 간단하다고 생각하지 않아요.
Es verdad que se pierde menos tiempo en el transporte.|이동에 시간을 덜 쓰는 건 사실이에요.
También creo que algunas personas se concentran mejor.|집중이 더 잘되는 사람도 있다고 생각해요.
Sin embargo, dudo que todos tengan un lugar tranquilo.|하지만 모두에게 조용한 공간이 있을지는 의문이에요.
Puede que los nuevos empleados aprendan más despacio.|신입 직원은 배우는 게 더딜 수도 있어요.
No está claro que se trabajen menos horas.|일하는 시간이 줄어든다는 것도 분명하지 않아요.
Según mi experiencia, a veces se trabaja incluso más.|제 경험으로는 때로 오히려 더 일해요.
Quizá la mejor solución sea combinar las dos formas.|아마 두 방식을 섞는 게 가장 좋은 해결책일 거예요.
¿Qué opinan ustedes?|여러분 생각은 어때요?`, qs: `글쓴이의 입장은?|재택이 언제나 낫다고 보기는 어렵다|재택이 항상 최고다|재택은 없애야 한다|의견이 없다 >> no creo que sea tan sencillo.
글쓴이가 사실이라고 인정한 것은?|이동 시간이 줄어든다|모두에게 조용한 공간이 있다|근무 시간이 준다|신입이 빨리 배운다 >> Es verdad que se pierde menos tiempo.
글쓴이가 내놓은 해결책은?|두 방식을 섞기|사무실로 돌아가기|근무 시간 늘리기|신입만 재택하기 >> combinar las dos formas.` },
  gate: { qs: `동네 소문: "빵집이 문을 닫는대." 확실하지 않을 때는?|Puede que cierre, pero no estoy seguro.|Puede que cierra, pero no estoy seguro.|Puede cierre que, pero no estoy seguro.|Puede que cerrar, pero no estoy seguro. >> puede que + 접속법이에요.
직접 안내문을 봤을 때 확실하게 말하면?|Estoy seguro de que cierra en junio.|Estoy seguro de que cierre en junio.|No estoy seguro de que cierra en junio.|Dudo que cierra en junio. >> 확신은 직설법이에요.
"그 말이 사실이라고는 생각하지 않아."는?|No creo que sea verdad.|No creo que es verdad.|Creo que no sea verdad que.|No creo que ser verdad. >> no creo que + 접속법이에요.
"아마 주인이 쉬고 싶은 것 같아."는?|A lo mejor el dueño quiere descansar.|A lo mejor el dueño querer descansar.|A lo mejor que el dueño quiera de descansar.|A lo mejor del dueño quiere que descansar. >> a lo mejor 뒤에는 직설법을 써요.
반대하며 근거를 대는 말은?|No estoy de acuerdo, porque ayer vi muchos clientes.|No estoy de acuerdo, para que ayer vi muchos clientes.|Estoy de acuerdo, pero no, porque nada.|No soy de acuerdo, porque ayer vi muchos clientes. >> estar de acuerdo를 쓰고 근거는 porque로 이어요.` },
});

U.fill('es', 'S3-04', {
  meet: { scene: '도예 공방의 첫 수업. 강사가 처음 온 손님에게 절차를 안내해요.', lines: `A: Disculpe, es mi primera vez aquí. ¿Qué tengo que hacer?|실례합니다, 처음 왔는데 뭘 해야 하나요?
B: Pase, por favor. Primero, firme aquí.|들어오세요. 먼저 여기에 서명해 주세요.
A: ¿Puedo dejar el bolso en la mesa?|가방을 탁자에 둬도 되나요?
B: No, no lo deje ahí. Póngalo en el armario.|아니요, 거기 두지 마세요. 사물함에 넣으세요.
B: Quítese el reloj y los anillos.|시계와 반지를 빼세요.
A: ¿Puedo tocar esas piezas?|저 작품들은 만져도 되나요?
B: No las toque, todavía están húmedas.|만지지 마세요, 아직 안 말랐어요.
A: Es que soy muy torpe…|제가 손재주가 없어서요….
B: No se preocupe. Siéntese y no tenga prisa.|걱정 마세요. 앉으시고 서두르지 마세요.` },
  vocab: `el taller|공방, 작업장|El taller abre a las diez.|공방은 10시에 열어요.
la herramienta|도구|No toque las herramientas.|도구를 만지지 마세요.
el delantal|앞치마|Póngase el delantal.|앞치마를 두르세요.
el armario|장, 사물함|Guarde el bolso en el armario.|가방은 사물함에 보관하세요.
el formulario|양식, 신청서|Rellene el formulario.|양식을 작성하세요.
la salida de emergencia|비상구|No bloqueen la salida de emergencia.|비상구를 막지 마세요.
firmar|서명하다|Firme aquí, por favor.|여기에 서명해 주세요.
quitarse|벗다, 빼다|Quítese los zapatos.|신발을 벗으세요.
empujar|밀다|No empujen.|밀지 마세요.
mojar|적시다|No moje el papel.|종이를 적시지 마세요.
hacer cola|줄을 서다|Hagan cola aquí.|여기 줄 서세요.
tener cuidado con|…을 조심하다|Tenga cuidado con el escalón.|턱을 조심하세요.
dejar paso|길을 비켜 주다|Dejen paso, por favor.|길을 비켜 주세요.
en caso de|…할 경우에|En caso de incendio, no use el ascensor.|화재 시에는 승강기를 쓰지 마세요.
de uno en uno|한 명씩|Entren de uno en uno.|한 명씩 들어오세요.
mantener la calma|침착함을 유지하다|Mantengan la calma.|침착하세요.`,
  read: { title: '박물관 관람 안내', intro: '읽기 전에: 가상의 안내문이에요. 해야 할 일과 하지 말아야 할 일을 두 칸으로 나눠 보세요.', lines: `Bienvenido al Museo del Barro.|흙 박물관에 오신 것을 환영합니다.
Compre su entrada en la taquilla o en línea.|입장권은 매표소나 온라인에서 구입하세요.
Deje las mochilas grandes en el guardarropa.|큰 배낭은 물품 보관소에 맡기세요.
No toque las piezas expuestas.|전시품을 만지지 마세요.
Puede hacer fotos, pero no use el flash.|사진은 찍을 수 있지만 플래시는 쓰지 마세요.
No coma ni beba en las salas.|전시실에서는 먹거나 마시지 마세요.
Hable en voz baja.|작은 목소리로 말해 주세요.
Si viene con niños, no los deje solos.|아이와 함께 오셨다면 아이를 혼자 두지 마세요.
En caso de emergencia, siga las señales verdes.|비상시에는 초록색 표지를 따라가세요.
Disfrute de su visita.|즐거운 관람 되세요.`, qs: `큰 배낭은 어디에 두나요?|물품 보관소|매표소|전시실|출구 >> en el guardarropa.
사진에 관해 맞는 것은?|찍되 플래시는 안 된다|전혀 안 된다|플래시도 된다|온라인에만 올릴 수 있다 >> no use el flash.
비상시에 따라갈 것은?|초록색 표지|직원의 차|빨간 선|승강기 >> siga las señales verdes.` },
  gate: { qs: `화재 대피: "승강기를 타지 마세요."(usted)|No use el ascensor.|No usa el ascensor.|No usar usted el ascensor no.|No usen usted el ascensor. >> -ar 동사의 usted 부정 명령은 use처럼 e로 끝나요.
"계단으로 나가세요."는?|Salga por la escalera.|Sale por la escalera usted.|Sala por la escalera.|Salgas por la escalera. >> salir의 usted 명령형은 salga예요.
"가방은 두고 가세요. 챙기지 마세요."는?|Deje sus cosas; no las recoja.|Deje sus cosas; no recójalas.|Deja sus cosas; no las recoge usted.|Deje sus cosas; no recoja las. >> 부정 명령에서 대명사는 동사 앞이에요.
여러 사람에게: "밀지 말고 침착하세요."는?|No empujen y mantengan la calma.|No empujan y mantienen la calma ustedes.|No empujad y mantenga las calmas.|No empujen y mantengan se calma la. >> ustedes 명령형은 -en/-an이에요.
"걱정 마세요, 저를 따라오세요."는?|No se preocupe; sígame.|No preocúpese; me siga.|No se preocupa; sígame.|No te preocupe; siga me usted. >> 부정은 no se preocupe, 긍정은 대명사를 뒤에 붙여 sígame예요.` },
});

U.fill('es', 'S3-05', {
  meet: { scene: '대학 진로 상담실. 졸업을 앞둔 학생이 계획을 이야기해요.', lines: `A: ¿Qué piensas hacer cuando termines tus estudios?|공부를 마치면 뭘 할 생각이에요?
B: Cuando termine, buscaré trabajo en una editorial.|마치면 출판사에 일자리를 찾을 거예요.
A: ¿Y si tardas en encontrarlo?|찾는 데 오래 걸리면요?
B: Haré prácticas hasta que encuentre algo.|뭔가 찾을 때까지 인턴을 할 거예요.
A: ¿Quieres seguir estudiando?|공부를 더 하고 싶어요?
B: Sí, en cuanto pueda, haré un máster.|네, 가능해지는 대로 석사를 할 거예요.
A: ¿Cómo estudias normalmente?|평소에는 어떻게 공부해요?
B: Cuando tengo un examen, estudio en la biblioteca.|시험이 있으면 도서관에서 공부해요.
A: Muy bien. Vuelve a verme antes de que termine el semestre.|좋아요. 학기가 끝나기 전에 다시 찾아와요.` },
  vocab: `la carrera profesional|직업 경력, 진로|Quiero cambiar mi carrera profesional.|진로를 바꾸고 싶어요.
graduarse|졸업하다|Cuando me gradúe, descansaré.|졸업하면 쉴 거예요.
el máster|석사 과정|Haré un máster en traducción.|번역 석사를 할 거예요.
la editorial|출판사|Trabaja en una editorial.|그는 출판사에서 일해요.
independizarse|독립하다|Me independizaré cuando tenga sueldo.|월급이 생기면 독립할 거예요.
mudarse|이사하다|Nos mudaremos en verano.|우리는 여름에 이사할 거예요.
la mudanza|이사(짐 옮기기)|La mudanza es el día quince.|이사는 15일이에요.
el plan|계획|¿Tienes algún plan?|계획 있어?
ganarse la vida|생계를 꾸리다|Se gana la vida dando clases.|그는 수업을 하며 생계를 꾸려요.
montar un negocio|사업을 시작하다|Algún día montaré un negocio.|언젠가 사업을 할 거예요.
tomarse un año libre|한 해 쉬다|Quizá me tome un año libre.|한 해 쉴지도 몰라요.
a largo plazo|장기적으로|A largo plazo quiero vivir en el campo.|장기적으로는 시골에 살고 싶어요.
de aquí a cinco años|지금부터 5년 안에|De aquí a cinco años tendré mi propia casa.|5년 안에는 내 집이 생길 거예요.
el día que …|…하는 날에는|El día que me jubile, viajaré.|은퇴하는 날에는 여행할 거예요.
mientras tanto|그동안에|Mientras tanto, estudio inglés.|그동안에는 영어를 공부해요.`,
  gate: { qs: `가족과 이사 일정: "계약서에 서명하면 업체에 전화할게."는?|Cuando firmemos el contrato, llamaré a la empresa.|Cuando firmaremos el contrato, llamaré a la empresa.|Cuando firmamos el contrato mañana, llamaré a la empresa.|Cuando firmar el contrato, llamaré a la empresa. >> 아직 안 일어난 때는 cuando + 접속법이에요.
"이사할 때마다 늘 뭔가를 잃어버려."(습관)|Cuando me mudo, siempre pierdo algo.|Cuando me mude, siempre pierdo algo.|Cuando me mudaré, siempre pierdo algo.|Cuando mudarme, siempre pierdo algo. >> 습관은 cuando + 직설법이에요.
"짐을 다 쌀 때까지 여기 있어."는?|Quédate aquí hasta que terminemos de empacar.|Quédate aquí hasta que terminamos de empacar mañana.|Quédate aquí hasta que terminaremos de empacar.|Quédate aquí hasta terminemos que de empacar. >> 앞일의 hasta que는 접속법이에요. 스페인에서는 '짐을 싸다'를 주로 embalar라고 해요.
"시간이 나는 대로 도와줄게."는?|En cuanto tenga tiempo, te ayudo.|En cuanto tendré tiempo, te ayudo.|En cuanto tener tiempo, te ayudo.|En cuanto de tenga tiempo, te ayudo. >> en cuanto + 접속법, 주절은 현재나 미래를 써요.
"트럭이 오기 전에 다 끝내자."는?|Vamos a terminar todo antes de que llegue el camión.|Vamos a terminar todo antes de que llega el camión.|Vamos a terminar todo antes que de llegará el camión.|Vamos a terminar todo antes de llegue el camión. >> antes de que + 접속법이에요.` },
});

U.fill('es', 'S3-06', {
  vocab: `el favor|부탁, 호의|¿Me haces un favor?|부탁 하나 들어줄래?
la molestia|폐, 수고|Perdone la molestia.|번거롭게 해서 죄송해요.
la llave de repuesto|여분 열쇠|Te dejo una llave de repuesto.|여분 열쇠를 맡길게.
regar las plantas|화분에 물을 주다|¿Puedes regar mis plantas?|화분에 물 좀 줄 수 있어?
recoger el correo|우편물을 챙기다|¿Podrías recoger el correo?|우편물 좀 챙겨 줄래?
dar de comer a|…에게 밥을 주다|Hay que dar de comer al gato.|고양이에게 밥을 줘야 해.
la escalera de mano|사다리|¿Me presta una escalera de mano?|사다리 좀 빌려주시겠어요?
el taladro|드릴|Necesito un taladro para colgar el cuadro.|액자를 걸려면 드릴이 필요해.
encargarse de|…을 맡다|¿Puedes encargarte de los correos?|메일을 맡아 줄 수 있어?
echar una mano|거들어 주다|Echa una mano, por favor.|좀 거들어 줘.
hacerse cargo de|…을 책임지고 맡다|Luis se hará cargo del cliente.|루이스가 그 고객을 맡을 거예요.
para que no …|…하지 않도록|Cierra la ventana para que no entre frío.|찬 바람이 안 들어오게 창문을 닫아.
sin que nadie …|아무도 …하지 않게|Sal sin que nadie te vea.|아무도 못 보게 나가.
¿Te supondría mucha molestia …?|…하면 많이 번거로울까?|¿Te supondría mucha molestia venir antes?|일찍 오면 많이 번거로울까?
No sabes cuánto te lo agradezco.|얼마나 고마운지 몰라.|No sabes cuánto te agradezco la ayuda.|도와줘서 얼마나 고마운지 몰라.
Te debo una.|신세 졌어.|Gracias, te debo una.|고마워, 신세 졌다.`,
  read: { title: '이웃에게 남긴 부탁 쪽지', intro: '읽기 전에: 가상의 쪽지예요. 부탁이 몇 가지인지, 각각의 목적이 무엇인지 찾아보세요.', lines: `Querida vecina:|이웃님께.
Mañana me voy una semana y quería pedirle un favor.|내일 일주일간 집을 비워서 부탁을 드리려고요.
¿Le importaría regar las plantas dos veces?|화분에 물을 두 번만 주실 수 있을까요?
Es para que no se sequen con este calor.|이 더위에 마르지 않게 하려고요.
También le dejo la llave para que pueda entrar.|들어오실 수 있게 열쇠도 맡깁니다.
Antes de irse, cierre bien la ventana de la cocina.|나가시기 전에 부엌 창문을 꼭 닫아 주세요.
Si no, el gato puede salir sin que nadie lo note.|안 그러면 아무도 모르게 고양이가 나갈 수 있어요.
Mi hermano vendrá cada noche para dar de comer al gato.|고양이 밥은 동생이 매일 밤 와서 줄 거예요.
Le traeré algo rico para agradecerle la ayuda.|도와주신 보답으로 맛있는 걸 가져올게요.
Muchísimas gracias. Sara, del 3.º B.|정말 감사합니다. 3층 B호 사라.`, qs: `화분에 물을 달라는 목적은?|더위에 마르지 않게|꽃을 피우게|고양이가 마시게|이웃이 쉬게 >> para que no se sequen.
부엌 창문을 닫아야 하는 이유는?|고양이가 몰래 나갈 수 있어서|비가 들어와서|도둑 때문에|냄새 때문에 >> el gato puede salir.
사라가 보답으로 하려는 것은?|맛있는 것을 가져오기|돈 내기|화분 선물|고양이 맡기기 >> Le traeré algo rico.` },
  gate: { qs: `휴가 전 동료에게: "네가 알 수 있게 파일을 공유해 둘게."는?|Te comparto los archivos para que los conozcas.|Te comparto los archivos para que los conoces.|Te comparto los archivos para que conocerlos tú.|Te comparto los archivos para los conozcas que. >> 주어가 다르면 para que + 접속법이에요.
"(내가) 잊지 않으려고 적어 둘게."는?|Lo apunto para no olvidarlo.|Lo apunto para que no olvidarlo.|Lo apunto para no lo olvide yo que.|Lo apunto para que no olvido. >> 주어가 같으면 para + 원형이에요.
"고객이 모르는 채로 날짜를 바꾸지 마."는?|No cambies la fecha sin que el cliente lo sepa.|No cambies la fecha sin que el cliente lo sabe.|No cambies la fecha sin el cliente saberlo que.|No cambias la fecha sin que el cliente lo sepa. >> sin que + 접속법, 부정 명령은 cambies예요.
"회의가 시작되기 전에 자료를 보내 줄 수 있을까?"(부드럽게)|¿Te importaría mandar los datos antes de que empiece la reunión?|¿Te importaría que mandar los datos antes de que empieza la reunión?|Manda los datos antes de empiece la reunión.|¿Te importarías mandar los datos antes que empiece la reunión de? >> ¿te importaría + 원형?, antes de que + 접속법이에요.
부탁을 들어준 동료에게 하는 감사의 말은?|Muchas gracias, te lo agradezco de verdad.|Muchas gracias, te agradece de verdad.|No hay de qué, te lo pido.|Gracias para todo, te agradezco a ti lo que no. >> te lo agradezco는 '그 점 고마워'예요.` },
});

U.fill('es', 'S3-07', {
  meet: { scene: '직장 상사의 방. 직원이 근무 시간 조정을 조심스럽게 요청해요.', lines: `A: Sí, pase. ¿De qué quería hablar?|네, 들어오세요. 무슨 이야기죠?
B: Quería pedirle algo. ¿Podría entrar una hora más tarde?|부탁이 있습니다. 한 시간 늦게 출근할 수 있을까요?
A: ¿Por qué motivo?|무슨 이유로요?
B: Tendría que llevar a mi hijo al colegio por las mañanas.|아침에 아이를 학교에 데려다줘야 해서요.
A: ¿Y cómo organizaría el trabajo?|업무는 어떻게 조정하려고요?
B: Me gustaría salir una hora después, si le parece bien.|괜찮으시다면 한 시간 늦게 퇴근하고 싶습니다.
A: ¿Sería para todo el año?|1년 내내인가요?
B: Solo tres meses. ¿Sería posible probarlo?|석 달만요. 시험 삼아 해 볼 수 있을까요?
A: Yo que usted, lo pondría por escrito.|나라면 서면으로 제출하겠어요.
B: De acuerdo. Se lo enviaría hoy mismo.|알겠습니다. 오늘 바로 보내 드릴게요.` },
  read: { title: '근무 조정 요청 메일', intro: '읽기 전에: 가상의 업무 메일이에요. 조건법이 쓰인 곳을 찾아 직설적인 말과 비교해 보세요.', lines: `Estimada señora Ruiz:|루이스 님께.
Le escribo para hacerle una petición.|부탁을 드리고자 메일 드립니다.
Me gustaría trabajar desde casa los viernes.|금요일마다 재택근무를 하고 싶습니다.
Así podría cuidar a mi madre, que acaba de salir del hospital.|그러면 막 퇴원하신 어머니를 돌볼 수 있습니다.
Estaría disponible en el horario habitual.|평소 근무 시간에는 연락이 가능합니다.
Las reuniones importantes podríamos pasarlas al jueves.|중요한 회의는 목요일로 옮길 수 있을 것 같습니다.
¿Le parecería bien probarlo durante dos meses?|두 달 동안 시험해 보는 것은 어떨까요?
Si surge algún problema, lo podemos hablar.|문제가 생기면 상의할 수 있습니다.
Le agradecería mucho una respuesta antes del lunes.|월요일 전에 답을 주시면 정말 감사하겠습니다.
Un cordial saludo, Daniel Soto.|다니엘 소토 드림.`, qs: `요청 내용은?|금요일 재택근무|급여 인상|두 달 휴가|부서 이동 >> trabajar desde casa los viernes.
요청 이유는?|퇴원한 어머니 돌보기|아이 등교|학업|건강 검진 >> cuidar a mi madre.
회의에 관한 제안은?|목요일로 옮기기|없애기|집에서 주재하기|월요일로 옮기기 >> pasarlas al jueves.` },
  gate: { qs: `거래처에: "마감을 일주일 늦춰 주실 수 있을까요?"는?|¿Podrían ampliar el plazo una semana?|¿Puden ampliar el plazo una semana?|¿Podrían de ampliar el plazo una semana?|Amplíen el plazo una semana ya. >> ¿Podrían + 원형?이 정중해요.
"가능하다면 금요일에 보내 드리고 싶습니다."는?|Si es posible, nos gustaría enviarlo el viernes.|Si sería posible, nos gustaría enviarlo el viernes.|Si es posible, nos gustamos enviarlo el viernes.|Si es posible, nos gustaría que enviarlo el viernes. >> si 바로 뒤에는 조건법을 쓰지 않고, 바람은 nos gustaría + 원형이에요.
"그편이 양쪽에 더 나을 것 같습니다."는?|Sería mejor para las dos partes.|Sería más mejor para las dos partes.|Seríamos mejor para las dos partes es.|Serería mejor para las dos partes. >> ser의 조건법은 sería예요.
"불편을 끼쳐 드려 죄송하며, 이해해 주시면 감사하겠습니다."는?|Sentimos las molestias y les agradeceríamos su comprensión.|Sentimos las molestias y les agradecemos a ustedes comprendan ya.|Sentimos las molestias y les agradecería nosotros su comprensión.|Sentimos las molestias y se agradecerían su comprensión. >> 우리(nosotros)의 조건법은 agradeceríamos예요.
동료에게 조심스럽게 조언: "나라면 먼저 전화하겠어."는?|Yo que tú, llamaría primero.|Yo que tú, llamaré primero ayer.|Yo que tú, llamaba tú primero.|Yo que tú, llames primero. >> yo que tú + 조건법이에요.` },
});

U.fill('es', 'S3-08', {
  meet: { scene: '약속에 못 온 친구에게 다음 날 이유를 물어요.', lines: `A: ¿Por qué no llegaste a la reunión?|왜 모임에 안 왔어?
B: Perdona. Fue un desastre de día.|미안. 완전히 꼬인 날이었어.
A: ¿Qué te había pasado?|무슨 일이 있었던 거야?
B: Cuando salí de casa, ya había empezado a llover.|집을 나섰을 때는 이미 비가 오기 시작했어.
B: Volví por el paraguas y, al bajar, el autobús ya se había ido.|우산을 가지러 돌아갔다 내려오니 버스가 벌써 가 버렸더라고.
A: ¿Y no tomaste un taxi?|택시는 안 탔어?
B: Sí, pero me había dejado la cartera en casa.|탔지, 그런데 지갑을 집에 두고 왔었어.
A: ¡No me digas!|말도 안 돼!
B: Nunca había tenido tan mala suerte. Cuando llegué, ustedes acababan de irse.|그렇게 운 없던 적은 처음이야. 도착했을 때 너희가 막 떠난 참이었어.` },
  gate: { qs: `보험 담당자에게: "공항에 도착했을 때 비행기는 이미 이륙한 뒤였어요."는?|Cuando llegué al aeropuerto, el avión ya había despegado.|Cuando llegué al aeropuerto, el avión ya ha despegado.|Cuando había llegado al aeropuerto, el avión ya despegará.|Cuando llegué al aeropuerto, el avión ya había despegar. >> 과거보다 앞선 일은 había + 과거분사예요.
"전날 고속도로에서 사고가 있었거든요."는?|Es que antes había habido un accidente en la autopista.|Es que antes habían habido un accidente en la autopista.|Es que antes ha haber un accidente en la autopista.|Es que antes había estado un accidente en la autopista. >> hay의 과거완료는 había habido 한 모양이에요.
"항공권은 한 달 전에 사 뒀었어요."는?|Había comprado el boleto un mes antes.|Habría comprar el boleto un mes antes.|He comprado el boleto un mes después.|Había compraba el boleto un mes antes. >> había comprado예요. 스페인에서는 billete라고 해요.
"그런 일은 그전에 한 번도 없었어요."는?|Nunca me había pasado algo así.|Nunca no me había pasado algo así.|Nunca había me pasado algo así.|Nunca me habían pasado algo así. >> 대명사는 había 앞이고 nunca가 앞이면 no를 쓰지 않아요.
담당자: "¿A qué hora había salido usted de casa?" 알맞은 대답은?|Había salido a las seis, pero el tráfico estaba parado.|Saldré a las seis, porque el tráfico estará parado.|Salgo a las seis todos los días mañana.|Había salir a las seis pasado mañana. >> 그 시점보다 앞선 일은 había salido, 배경은 estaba예요.` },
});

U.fill('es', 'S3-09', {
  meet: { scene: '어제 회의에 못 온 동료에게 내용을 전해 줘요.', lines: `A: No pude ir ayer. ¿Qué dijo la jefa?|어제 못 갔어. 팀장님이 뭐라셨어?
B: Dijo que el proyecto iba bien, pero que faltaba gente.|프로젝트는 잘되고 있는데 사람이 모자란다고 하셨어.
A: ¿Habló de las vacaciones?|휴가 얘기는 했어?
B: Sí, dijo que las aprobaría la semana que viene.|응, 다음 주에 승인하겠다고 하셨어.
A: ¿Preguntó por mí?|나에 대해 물어보셨어?
B: Preguntó si estabas enfermo.|네가 아픈지 물으셨어.
A: ¿Y qué le dijiste?|그래서 뭐라고 했어?
B: Le dije que habías ido al médico.|병원에 갔다고 했어.
B: Ah, y hoy me ha dicho que la llames.|아, 그리고 오늘 너더러 전화하라고 하셨어.` },
  vocab: `el recado|전할 말, 메모|¿Quiere dejar un recado?|전하실 말씀 있으세요?
el rumor|소문|Es solo un rumor.|소문일 뿐이에요.
el anuncio|발표, 공지|La jefa hizo un anuncio.|팀장님이 발표를 했어요.
el acta|회의록 (여성 명사, 관사는 el)|Voy a mandar el acta.|회의록을 보낼게요.
avisar|알려 주다|Avísame cuando llegues.|도착하면 알려 줘.
añadir|덧붙이다|Añadió que no había prisa.|급하지 않다고 덧붙였어요.
contestar|대답하다|Contestó que no lo sabía.|모른다고 대답했어요.
aclarar|분명히 하다|Aclaró que no era obligatorio.|의무가 아니라고 분명히 했어요.
dar un recado|말을 전하다|¿Le puedes dar un recado?|말 좀 전해 줄래?
de parte de quién|누구시라고 (전할까요)|¿De parte de quién?|누구시라고 전할까요?
según|…의 말에 따르면|Según Ana, no hay clase.|아나 말로는 수업이 없대.
al día siguiente|그다음 날|Dijo que vendría al día siguiente.|그다음 날 오겠다고 했어요.
el día anterior|그 전날|Dijo que había llamado el día anterior.|전날 전화했다고 했어요.
quedar en + 원형|…하기로 하다|Quedamos en hablar el lunes.|월요일에 이야기하기로 했어요.
mandar saludos|안부를 전하다|Te manda saludos.|너한테 안부 전해 달래.`,
  read: { title: '전화 메모를 옮긴 메시지', intro: '읽기 전에: 가상의 메시지예요. 원래 상대가 뭐라고 말했을지 직접 화법으로 바꿔 보세요.', lines: `Hola, Carlos: te llamó el señor Vega a las diez.|카를로스, 10시에 베가 씨가 전화했어.
Dijo que no podía venir a la reunión de hoy.|오늘 회의에 못 온다고 하셨어.
Explicó que su vuelo se había cancelado.|항공편이 결항됐다고 설명하셨어.
Preguntó si podíamos cambiarla al jueves.|회의를 목요일로 바꿀 수 있는지 물으셨어.
Yo le contesté que tenía que consultarlo contigo.|너와 상의해 봐야 한다고 대답했어.
También quiso saber dónde estaba el contrato.|계약서가 어디 있는지도 알고 싶어 하셨어.
Le dije que se lo enviaríamos esta semana.|이번 주에 보내 드리겠다고 했어.
Dice que lo llames antes de las cinco.|5시 전에 전화해 달래.
Ah, y te manda saludos.|아, 그리고 안부 전해 달라셔.`, qs: `베가 씨가 못 오는 이유는?|항공편 결항|병|계약 문제|다른 회의 >> su vuelo se había cancelado.
베가 씨가 바라는 새 회의 날은?|목요일|오늘|금요일|월요일 >> cambiarla al jueves.
카를로스가 해야 할 일은?|5시 전에 전화하기|항공편 예약|공항 마중|10시에 회의하기 >> Dice que lo llames antes de las cinco.` },
  gate: { qs: `친구 루시아가 "Estoy muy enfadada."라고 했어요. 지금 전하면?|Lucía dice que está muy enfadada.|Lucía dice que estoy muy enfadada.|Lucía dice que esté muy enfadada.|Lucía dice está que muy enfadada. >> 내 일이 아니라 루시아의 일이라 está예요.
어제 마르코스가 "No voy a pedir perdón."이라고 했어요.|Marcos dijo que no iba a pedir perdón.|Marcos dijo que no voy a pedir perdón.|Marcos dijo que no iba pedir perdón.|Marcos dijo si no iba a pedir perdón. >> 과거로 옮기면 voy → iba예요.
루시아가 "¿Marcos ha leído mi mensaje?"라고 물었어요.|Lucía preguntó si habías leído su mensaje, Marcos.|Lucía preguntó que habías leído mi mensaje, Marcos.|Lucía preguntó si has leer su mensaje, Marcos.|Lucía preguntó cuando habías leído tu mensaje, Marcos. >> 예/아니요 질문은 si, 현재완료는 과거완료로, mi는 su로 바뀌어요.
마르코스: "Te llamaré mañana." 며칠 뒤에 전하면?|Dijo que te llamaría al día siguiente.|Dijo que te llamará ayer.|Dijo que te llamaré mañana yo.|Dijo que te llamaría el día anterior. >> 미래는 조건법, mañana는 al día siguiente가 돼요.
루시아가 자기 집에서 "Dile a Marcos que venga."라고 했어요. 다른 곳에 있는 마르코스에게 전하면?|Lucía dice que vayas.|Lucía dice que vas tú ayer.|Lucía dice que ir.|Lucía dice si vayas. >> 부탁은 que + 접속법이고, 마르코스는 지금 있는 곳에서 루시아 쪽으로 가는 것이라 ir를 써요.` },
});

U.fill('es', 'S3-10', {
  meet: { scene: '중고 거래 장터. 자전거 값을 흥정해요.', lines: `A: Está casi nueva. La vendo por doscientos.|거의 새것이에요. 200에 팔아요.
B: Me gusta, pero es un poco cara. ¿Me hace un descuento?|마음에 드는데 좀 비싸네요. 깎아 주실 수 있어요?
A: Si me paga en efectivo, se la dejo en ciento ochenta.|현금으로 내면 180에 드릴게요.
B: Le ofrezco ciento cincuenta.|150 드릴게요.
A: Es muy poco. Si no la vendo hoy, la venderé mañana.|너무 적어요. 오늘 못 팔면 내일 팔죠.
B: Si me incluye el candado, le doy ciento setenta.|자물쇠를 끼워 주면 170 드릴게요.
A: ¿Y se la lleva hoy?|오늘 가져가실 거예요?
B: Sí, si usted está de acuerdo.|네, 동의하시면요.
A: Trato hecho. Pruébela si quiere.|거래 성사예요. 원하면 타 보세요.` },
  vocab: `el trato|거래, 합의|Me parece un buen trato.|좋은 거래 같아요.
la oferta final|최종 제안|Esta es mi oferta final.|이게 제 마지막 제안이에요.
el candado|자물쇠|El candado va incluido.|자물쇠 포함이에요.
de segunda mano|중고의|Compré una bici de segunda mano.|중고 자전거를 샀어요.
regatear|흥정하다|En el mercado se puede regatear.|시장에서는 흥정할 수 있어요.
rebajar|값을 내리다|¿Puede rebajar un poco?|조금 내려 주실 수 있어요?
incluir|포함하다|El precio incluye el casco.|가격에 헬멧이 포함돼요.
pagar en efectivo|현금으로 내다|Si pago en efectivo, ¿hay descuento?|현금이면 할인돼요?
pagar a plazos|할부로 내다|No puedo pagar a plazos.|할부는 안 돼요.
hacer una oferta|제안하다|Quiero hacer una oferta.|값을 제안하고 싶어요.
Trato hecho.|거래 성사.|¿Ciento setenta? Trato hecho.|170이요? 좋아요, 그렇게 해요.
a cambio de|…의 대가로|Lavo los platos a cambio de un café.|커피 한 잔 대신 설거지할게.
con la condición de que|…라는 조건으로|Acepto con la condición de que pague hoy.|오늘 낸다는 조건으로 받아들일게요.
ni para ti ni para mí|서로 한 발씩 양보해서|Ni para ti ni para mí: ciento setenta.|서로 양보해서 170.`,
  read: { title: '중고 거래 메시지', intro: '읽기 전에: 가상의 대화방 메시지를 한 편의 글로 옮겼어요. si 뒤의 동사가 언제나 현재인지 확인하세요.', lines: `Hola, he visto su anuncio del escritorio.|안녕하세요, 책상 광고를 봤어요.
Me interesa mucho, pero tengo una propuesta.|관심이 많은데 제안이 하나 있어요.
Si me lo deja en sesenta, lo recojo esta misma tarde.|60에 주시면 오늘 오후에 바로 가져갈게요.
Si incluye la lámpara, puedo pagar setenta y cinco.|램프를 끼워 주시면 75를 낼 수 있어요.
Si no tiene cambio, le hago una transferencia.|거스름돈이 없으시면 송금할게요.
No tengo coche, así que iré con un amigo.|차가 없어서 친구와 갈게요.
Si llueve, pasaré mañana antes de las doce.|비가 오면 내일 12시 전에 들를게요.
Si le parece bien, confírmeme la dirección.|괜찮으시면 주소를 확인해 주세요.
La oferta es válida hasta el viernes.|제안은 금요일까지 유효해요.
Un saludo.|안녕히 계세요.`, qs: `60에 사는 조건은?|오늘 오후 바로 가져가기|램프 포함|송금|금요일 결제 >> Si me lo deja en sesenta, lo recojo esta misma tarde.
램프를 포함하면 얼마를 내겠다고 하나요?|75|60|70|65 >> setenta y cinco.
비가 오면?|내일 12시 전에 들른다|거래를 취소한다|친구만 보낸다|송금만 한다 >> pasaré mañana antes de las doce.` },
  gate: { qs: `집안일 분담: "네가 설거지하면 내가 빨래할게."는?|Si tú lavas los platos, yo lavo la ropa.|Si tú laves los platos, yo lavo la ropa.|Si tú lavarás los platos, yo lavo la ropa.|Si tú lavas los platos, yo lave la ropa. >> si 뒤는 직설법 현재, 결과절은 현재나 미래예요.
"시간이 있으면 화장실 청소해 줘."는?|Si tienes tiempo, limpia el baño.|Si tengas tiempo, limpia el baño.|Si tendrás tiempo, limpias el baño tú.|Si tienes tiempo, limpiar el baño. >> si + 현재, 결과절에 명령형을 쓸 수 있어요.
"쓰레기를 버려 주면 저녁을 해 줄게."는?|Si sacas la basura, te preparo la cena.|Si sacas la basura, te preparar la cena.|Si saques la basura, te prepararé la cena.|Si sacarás la basura, te preparo la cena. >> si 바로 뒤에는 미래형과 접속법 현재를 쓰지 않아요.
상대: "Cocino yo si tú haces la compra." 뜻은?|네가 장을 보면 내가 요리할게|내가 장을 보면 네가 요리해|요리와 장보기를 둘 다 네가 해|장을 봤으니 요리하지 마 >> cocino yo는 '내가 요리할게'예요.
합의를 마무리하는 말은?|Vale, trato hecho.|Vale, hecho el trato no si.|Ni hablar, trato hecho no.|De nada, buen provecho. >> Trato hecho는 '그렇게 하기로'예요.` },
});

U.fill('es', 'S3-11', {
  meet: { scene: '동창회. 몇 년 만에 만난 친구와 근황을 나눠요.', lines: `A: ¡Cuánto tiempo! ¿Qué es de tu vida?|오랜만이다! 어떻게 지내?
B: Pues llevo tres años viviendo en Guadalajara.|과달라하라에 산 지 3년 됐어.
A: ¿Sigues trabajando en el banco?|아직 은행에서 일해?
B: No, lo dejé. Acabo de abrir una cafetería.|아니, 그만뒀어. 얼마 전에 카페를 열었어.
A: ¡No me digas! ¿Y sigues tocando la guitarra?|정말? 기타는 아직 쳐?
B: He vuelto a tocar este año. Llevaba mucho tiempo sin practicar.|올해 다시 치기 시작했어. 오랫동안 연습을 안 했었거든.
B: ¿Y tú? ¿Cuánto tiempo llevas en la ciudad?|너는? 이 도시에 온 지 얼마나 됐어?
A: Llevo solo un mes. Todavía estoy buscando piso.|한 달밖에 안 됐어. 아직 집을 구하는 중이야.` },
  vocab: `el antiguo compañero|옛 동료, 동창|Vi a un antiguo compañero.|옛 동창을 만났어요.
la etapa|시기, 단계|Empiezo una nueva etapa.|새로운 시기를 시작해요.
la novedad|새 소식|¿Alguna novedad?|새 소식 있어?
el ascenso|승진|Acabo de conseguir un ascenso.|막 승진했어요.
el recién casado / la recién casada|갓 결혼한 사람|Somos recién casados.|우리는 신혼이에요.
cambiar de aires|환경을 바꾸다|Necesitaba cambiar de aires.|환경을 바꿀 필요가 있었어요.
¿Qué es de tu vida?|어떻게 지내?|Hola, Pablo. ¿Qué es de tu vida?|안녕, 파블로. 어떻게 지내?
perder el contacto|연락이 끊기다|Perdimos el contacto hace años.|몇 년 전에 연락이 끊겼어요.
mantener el contacto|연락을 이어 가다|Queremos mantener el contacto.|연락하고 지내고 싶어요.
ponerse al día|밀린 이야기를 나누다|Tenemos que ponernos al día.|밀린 이야기 좀 해야지.
seguir igual|여전하다|Tú sigues igual.|너는 그대로네.
ir + 현재분사|점점 …해 가다|Voy conociendo la ciudad.|도시를 점점 알아 가요.
estar a punto de|막 …하려던 참이다|Estoy a punto de mudarme.|곧 이사하려던 참이에요.
dejar de + 원형|…를 그만두다, 끊다|Dejé de fumar.|담배를 끊었어요.`,
  read: { title: '오랜 친구에게 보낸 근황 메일', intro: '읽기 전에: 가상의 메일이에요. llevar, seguir, acabar de, volver a를 찾아 뜻을 말해 보세요.', lines: `Querido Andrés:|안드레스에게.
Hace siglos que no hablamos.|이야기 나눈 지 정말 오래됐다.
Llevo dos años trabajando en un hospital.|병원에서 일한 지 2년 됐어.
Sigo viviendo con mi hermana, en el mismo piso.|여전히 누나와 같은 집에서 살아.
Acabo de terminar un curso de fisioterapia.|막 물리 치료 과정을 마쳤어.
He vuelto a correr y ya voy mejorando.|다시 달리기 시작했고 조금씩 늘고 있어.
Dejé de fumar en enero y llevo once meses sin tocar un cigarro.|1월에 담배를 끊었고 11개월째 손도 안 댔어.
Lo que no ha cambiado es que sigo sin saber cocinar.|변하지 않은 건 여전히 요리를 못한다는 거야.
¿Tú sigues dando clases de música?|너는 아직 음악 수업을 해?
Escríbeme y nos ponemos al día. Un abrazo, Julián.|답장해 줘, 밀린 얘기하자. 훌리안이.`, qs: `글쓴이가 병원에서 일한 기간은?|2년|11개월|1년|1월부터 >> Llevo dos años trabajando.
막 끝낸 일은?|물리 치료 과정|음악 수업|이사|마라톤 >> Acabo de terminar un curso.
여전히 못하는 것은?|요리|달리기|노래|금연 >> sigo sin saber cocinar.` },
  gate: { qs: `면담에서: "이 회사에서 일한 지 4년 됐습니다."는?|Llevo cuatro años trabajando en esta empresa.|Llevo cuatro años trabajar en esta empresa.|Soy cuatro años trabajando en esta empresa.|Llevo trabajado cuatro años en esta empresa por. >> llevar + 기간 + 현재분사예요.
"지금도 같은 팀을 맡고 있습니다."는?|Sigo llevando el mismo equipo.|Sigo llevar el mismo equipo.|Sigo a llevar el mismo equipo.|Sigo de llevando el mismo equipo. >> seguir + 현재분사예요.
"막 새 과정을 끝냈습니다."는?|Acabo de terminar un curso nuevo.|Acabo terminar un curso nuevo.|Acabo de terminando un curso nuevo.|Acabo a terminar un curso nuevo. >> acabar de + 원형이에요.
"올해 다시 영어 공부를 시작했어요."는?|Este año he vuelto a estudiar inglés.|Este año he volvido a estudiar inglés.|Este año he vuelto estudiar inglés.|Este año he vuelto de estudiando inglés. >> volver의 과거분사는 vuelto, volver a + 원형이에요.
"요즘은 야근을 안 한 지 석 달 됐어요."는?|Llevo tres meses sin hacer horas extra.|Llevo tres meses no haciendo sin horas extra.|Llevo tres meses sin haciendo horas extra.|Llevo sin tres meses hacer de horas extra. >> '…하지 않은 지'는 llevar + 기간 + sin + 원형이에요.` },
});

U.fill('es', 'S3-12', {
  meet: { scene: '친구의 감사 편지 초안을 함께 고쳐요.', lines: `A: ¿Me ayudas? No sé si es "gracias para todo" o "gracias por todo".|좀 도와줄래? 둘 중 뭔지 모르겠어.
B: Gracias por todo. Es la causa del agradecimiento.|gracias por todo야. 감사의 이유니까.
A: ¿Y "este regalo es por ti"?|그럼 이 선물은 por ti?
B: No, es para ti, porque tú lo recibes.|아니, para ti. 네가 받는 거니까.
A: He escrito: "No te escribo para quejarme, pero para darte las gracias".|'불평하려는 게 아니라 고맙다고 하려고'를 이렇게 썼어.
B: Ahí va "sino": no para quejarme, sino para darte las gracias.|거기는 sino야.
A: ¿Y "tu ayuda fue muy mucho importante"?|'네 도움은 아주 중요했어'는?
B: Solo "muy importante". Para ser extranjero, escribes muy bien.|muy importante만. 외국인치고는 아주 잘 써.
A: ¡Gracias por el cumplido!|칭찬 고마워!` },
  read: { title: '홈스테이 가족에게 보내는 감사 편지', intro: '읽기 전에: 가상의 편지예요. por와 para마다 어떤 뜻인지 이름을 붙여 보세요.', lines: `Querida familia Morales:|모랄레스 가족께.
Les escribo para darles las gracias por todo.|모든 것에 감사드리려고 편지를 씁니다.
Estuve con ustedes solo por tres meses, pero aprendí muchísimo.|석 달밖에 함께하지 않았지만 정말 많이 배웠어요.
Para una persona tímida como yo, no fue fácil al principio.|저처럼 수줍은 사람에게 처음은 쉽지 않았어요.
Por suerte, ustedes me hablaban por las noches con mucha paciencia.|다행히 밤마다 참을성 있게 말을 걸어 주셨죠.
No me trataron como a un huésped, sino como a un hijo.|저를 손님이 아니라 아들처럼 대해 주셨어요.
Ahora trabajo para una empresa que vende café.|지금은 커피를 파는 회사에서 일해요.
Gracias al español que aprendí, me eligieron para el puesto.|배운 스페인어 덕분에 그 자리에 뽑혔어요.
Pienso pasar por su casa en agosto.|8월에 댁에 들를 생각이에요.
Les mando un paquete con té coreano para la abuela.|할머니께 드릴 한국 차를 소포로 보냅니다.
Con cariño, Hyunwoo.|애정을 담아, 현우.`, qs: `편지를 쓴 목적은?|감사 인사|불평|방 예약|일자리 부탁 >> para darles las gracias por todo.
가족은 글쓴이를 어떻게 대했나요?|아들처럼|손님처럼|학생처럼|직원처럼 >> sino como a un hijo.
한국 차는 누구를 위한 것인가요?|할머니|어머니|회사 사람|글쓴이 >> para la abuela.` },
  gate: { qs: `행사 안내 초안 "La fiesta es por todos los vecinos."를 '모든 주민을 위한'으로 고치면?|La fiesta es para todos los vecinos.|La fiesta es de por todos los vecinos.|La fiesta está por todos los vecinos.|La fiesta es a todos los vecinos. >> 대상은 para예요.
"Se suspende para la lluvia."를 바로잡으면?|Se suspende por la lluvia.|Se suspende sino la lluvia.|Se suspende a la lluvia.|Se suspende porque la lluvia. >> 이유·원인은 por예요.
"Inscríbase antes, para teléfono."를 바로잡으면?|Inscríbase antes, por teléfono.|Inscríbase antes, a teléfono.|Inscríbase antes, de teléfono.|Inscríbase antes, sino teléfono. >> 수단은 por예요.
"No es en la plaza, pero en el parque."를 바로잡으면?|No es en la plaza, sino en el parque.|No es en la plaza, sino que en el parque.|No es en la plaza, pero sino el parque.|No es en la plaza, también en el parque. >> 'A가 아니라 B'는 no A sino B예요. sino que는 동사가 있는 절 앞에 써요.
"Traigan un otro plato."를 바로잡으면?|Traigan otro plato.|Traigan una otra plato.|Traigan uno otro plato.|Traigan el un otro plato. >> otro 앞에는 un을 붙이지 않아요.` },
});

U.fill('es', 'S3-13', {
  meet: { scene: '마케팅 회사의 채용 면접.', lines: `A: Hábleme un poco de usted y de su experiencia.|본인과 경력에 대해 말씀해 주세요.
B: He trabajado como diseñadora durante cinco años.|디자이너로 5년 일해 왔습니다.
A: ¿Qué hacía en su último puesto?|마지막 직장에서는 무슨 일을 했나요?
B: Me encargaba de las redes sociales de la empresa.|회사의 소셜 미디어를 담당했습니다.
A: ¿Cuál es su punto fuerte?|강점은 무엇인가요?
B: Se me da bien trabajar en equipo y organizar proyectos.|팀으로 일하고 프로젝트를 조직하는 데 능합니다.
A: ¿Me puede dar un ejemplo?|예를 들어 주시겠어요?
B: El año pasado coordiné una campaña que aumentó las ventas.|작년에 매출을 올린 캠페인을 총괄했습니다.
A: ¿Por qué quiere trabajar con nosotros?|왜 우리와 일하고 싶나요?
B: Porque me gustaría crecer en un proyecto internacional.|국제적인 프로젝트에서 성장하고 싶기 때문입니다.` },
  listen: { scene: '취업 정보 라디오의 면접 조언 코너(가상)', lines: `Buenos días. Hoy vamos a hablar de la entrevista de trabajo.|안녕하세요. 오늘은 채용 면접 이야기를 하겠습니다.
Antes de ir, busque información sobre la empresa.|가기 전에 회사 정보를 찾아보세요.
Llegue diez minutos antes, no una hora.|10분 일찍 도착하세요. 한 시간은 아니고요.
Cuando le pregunten por sus puntos fuertes, no diga solo "soy responsable".|강점을 물으면 '책임감이 있다'고만 하지 마세요.
Cuente una situación real: qué pasó, qué hizo y qué consiguió.|실제 상황을 말하세요. 무슨 일이 있었고, 무엇을 했고, 무엇을 이뤘는지.
Si le preguntan por un error, no diga que nunca ha cometido ninguno.|실수를 물으면 한 번도 없었다고 하지 마세요.
Es mejor explicar lo que aprendió.|무엇을 배웠는지 설명하는 편이 낫습니다.
Al final, haga una o dos preguntas sobre el puesto.|마지막에는 직무에 대해 한두 가지 질문하세요.
No empiece por el sueldo.|급여부터 꺼내지는 마세요.
¡Mucha suerte!|행운을 빕니다!`, qs: `언제 도착하라고 하나요?|10분 전|한 시간 전|정각|5분 뒤 >> Llegue diez minutos antes.
강점을 말하는 좋은 방법은?|실제 상황을 들어 말하기|형용사를 많이 말하기|급여와 연결하기|짧게 '책임감'만 말하기 >> Cuente una situación real.
실수 질문에는?|배운 점을 설명한다|없다고 한다|답하지 않는다|남의 탓을 한다 >> explicar lo que aprendió.` },
  read: { title: '짧은 자기소개서', intro: '읽기 전에: 가상의 지원자가 쓴 글이에요. 현재완료, 단순과거, 불완료과거가 각각 어떤 정보에 쓰였는지 보세요.', lines: `Estimados señores:|채용 담당자분들께.
Me llamo Seoyeon Kim y soy licenciada en Turismo.|저는 김서연이고 관광학을 전공했습니다.
He trabajado cuatro años en el sector hotelero.|호텔업계에서 4년 일해 왔습니다.
En mi primer empleo atendía a clientes en la recepción.|첫 직장에서는 프런트에서 손님을 응대했습니다.
En 2024 me nombraron responsable de reservas.|2024년에 예약 책임자로 임명됐습니다.
Cuando llegué, el equipo había perdido muchos clientes.|제가 맡았을 때 팀은 이미 많은 고객을 잃은 상태였습니다.
Cambiamos el sistema y en un año recuperamos la confianza.|시스템을 바꿨고 1년 만에 신뢰를 되찾았습니다.
Hablo coreano, inglés y español.|한국어, 영어, 스페인어를 합니다.
Me interesa su agencia porque organiza viajes sostenibles.|지속 가능한 여행을 기획하는 귀사에 관심이 있습니다.
Me encantaría tener una entrevista con ustedes.|면접 기회를 주시면 정말 좋겠습니다.
Atentamente, Seoyeon Kim.|김서연 드림.`, qs: `서연의 업계 경력은?|4년|2년|1년|5년 >> He trabajado cuatro años.
서연이 책임자를 맡았을 때 팀의 상태는?|고객을 많이 잃었다|막 만들어졌다|매우 잘되고 있었다|사람이 없었다 >> había perdido muchos clientes.
지원한 회사에 관심을 둔 이유는?|지속 가능한 여행을 기획해서|급여가 높아서|집에서 가까워서|호텔이 커서 >> organiza viajes sostenibles.` },
  gate: { qs: `인턴 면접: "실수한 적이 있나요?"에 답을 시작하면?|Sí. Una vez envié un correo al cliente equivocado.|Sí. Una vez he enviado mañana un correo equivocado.|Sí. Una vez enviaré un correo al cliente equivocado.|No, nunca no he cometido ningún error jamás yo. >> 특정한 한 번의 일은 단순과거 envié예요.
"확인하지 않고 보냈던 거예요."(그때 상황)|No lo había revisado antes de mandarlo.|No lo había revisar antes de mandarlo.|No lo he revisado antes de mandaba.|No había lo revisado antes de mandarlo. >> 보낸 것보다 앞선 일이라 había revisado, 대명사는 had 동사 앞이에요.
"그 뒤로는 항상 두 번 확인합니다."는?|Desde entonces siempre lo reviso dos veces.|Desde entonces siempre lo revisé dos veces mañana.|Hasta entonces siempre lo reviso dos veces.|Desde entonces siempre reviso lo dos veces. >> desde entonces + 현재예요.
"저는 컴퓨터를 잘 다룹니다."는?|Se me dan bien las computadoras.|Se me da bien las computadoras.|Me doy bien las computadoras.|Se me dan bueno las computadoras. >> 잘하는 대상이 주어라 복수면 dan, 부사는 bien이에요. 스페인에서는 los ordenadores라고 해요.
"그 경험에서 많이 배웠습니다."는?|Aprendí mucho de esa experiencia.|Aprendí muy de esa experiencia.|Me aprendió mucho esa experiencia yo.|Aprendí mucho en de esa experiencia. >> 동사를 꾸밀 때는 mucho, '…에게서/…에서 배우다'는 aprender de예요.` },
});

U.fill('es', 'S3-14', {
  meet: { scene: '마을 회의. 주민들이 동네 쓰레기 문제를 논의해요.', lines: `A: ¿Qué opina usted sobre la basura en nuestro barrio?|우리 동네 쓰레기 문제를 어떻게 보세요?
B: Creo que es un problema grave. Los contenedores siempre están llenos.|심각한 문제라고 생각해요. 수거함이 늘 가득 차 있어요.
A: ¿Cuál es la causa?|원인이 뭘까요?
B: Por un lado, se usan demasiados envases de plástico.|한편으로는 플라스틱 용기를 너무 많이 써요.
B: Por otro, el camión pasa muy pocas veces.|다른 한편으로는 수거차가 너무 드물게 와요.
A: ¿Y qué propone?|그럼 무엇을 제안하시나요?
B: Deberíamos pedir más contenedores de reciclaje.|재활용 수거함을 더 요청해야 해요.
B: También es importante que cada vecino separe los residuos.|주민마다 쓰레기를 분리하는 것도 중요해요.
A: Estoy de acuerdo. Lo propondremos al ayuntamiento.|동의해요. 시청에 건의하죠.` },
  listen: { scene: '지역 라디오의 환경 소식(가상)', lines: `Buenas tardes. Esta semana hablamos del agua en nuestra ciudad.|안녕하세요. 이번 주는 우리 도시의 물 이야기입니다.
Hace cuatro meses que casi no llueve.|넉 달째 비가 거의 오지 않았습니다.
El embalse está a la mitad de su nivel normal.|저수지는 평소 수위의 절반입니다.
Es una pena que todavía se pierda agua en las tuberías viejas.|낡은 수도관에서 아직도 물이 새는 것은 안타까운 일입니다.
El ayuntamiento dice que las cambiará el año que viene.|시청은 내년에 교체하겠다고 합니다.
Mientras tanto, pide que no lavemos los coches con manguera.|그동안 호스로 세차하지 말아 달라고 합니다.
También recomienda que las duchas sean cortas.|샤워를 짧게 할 것도 권합니다.
Algunos vecinos opinan que las fábricas deberían ahorrar más.|일부 주민은 공장이 더 아껴야 한다고 봅니다.
Si no llueve pronto, habrá cortes de agua por las noches.|곧 비가 오지 않으면 야간 단수가 있을 것입니다.
Cuidemos el agua entre todos.|다 함께 물을 아낍시다.`, qs: `비가 거의 안 온 기간은?|4개월|1년|2개월|일주일 >> Hace cuatro meses que casi no llueve.
시청이 내년에 하겠다는 일은?|낡은 수도관 교체|저수지 건설|공장 폐쇄|세차장 설치 >> las cambiará el año que viene.
비가 곧 오지 않으면?|야간 단수|요금 인상|학교 휴교|세차 전면 허용 >> habrá cortes de agua por las noches.` },
  gate: { qs: `학교 일회용품 안건: "일회용 컵을 줄이는 것이 중요합니다."(우리가)|Es importante que reduzcamos los vasos desechables.|Es importante que reducimos los vasos desechables.|Es importante que reducir los vasos desechables.|Es importante de que reduciremos los vasos desechables. >> 평가 + que + 접속법, reducir는 reduzcamos예요.
"저는 찬성합니다."는?|Estoy a favor.|Soy a favor.|Estoy en favor de sí.|Tengo a favor. >> 찬성은 estar a favor, 반대는 estar en contra예요.
"각자 컵을 가져와야 할 것 같아요."는?|Cada uno debería traer su taza.|Cada uno deberían traer su taza.|Cada uno debería traiga su taza.|Cada uno debería de trayendo su taza. >> cada uno는 단수, deber + 원형이에요.
반대 의견: "비용이 더 들 것 같지는 않나요? 저는 그게 싸다고 생각하지 않아요."의 뒷문장은?|No creo que sea más barato.|No creo que es más barato.|Creo que no sea más barato de.|No creo que ser más barato. >> no creo que + 접속법이에요.
"원인은 우리가 너무 많이 버린다는 데 있어요."는?|La causa es que tiramos demasiado.|La causa es que tiremos demasiado.|La causa es porque de tiramos demasiado.|La causa está que tirar demasiado. >> 사실을 말할 때는 la causa es que + 직설법이에요.` },
});

U.fill('es', 'S3-15', {
  listen: { scene: '스페인의 두 친구가 전날 파티 이야기를 하는 수다(가상)', lines: `A: Oye, ¿y al final fuiste a la fiesta o qué?|야, 그래서 결국 파티에 간 거야 뭐야?
B: Pues… a ver, fui, pero no me quedé.|음… 그러니까, 가긴 갔는데 오래 안 있었어.
A: ¿Y eso?|왜?
B: Es que estaba muerto de sueño, tío.|그게, 졸려 죽겠더라고.
A: O sea, que te fuiste antes de la tarta.|그러니까 케이크 먹기 전에 갔다는 거네.
B: Bueno, sí. ¿Por qué? ¿Pasó algo?|뭐, 응. 왜? 무슨 일 있었어?
A: ¡Que si pasó! Resulta que Marta anunció que se casa.|있고말고! 글쎄 마르타가 결혼한다고 발표했어.
B: ¡Anda ya! ¿En serio?|말도 안 돼! 진짜?
A: Te lo juro. Y, por cierto, preguntó por ti.|진짜라니까. 그건 그렇고, 널 찾더라.
B: Vaya… La verdad es que me sabe fatal.|이런… 솔직히 너무 미안하다.
A: Nada, hombre, llámala y ya está.|괜찮아, 전화하면 되지.
B: Vale, pues luego la llamo.|알았어, 그럼 이따 전화할게.`, qs: `B가 파티에서 일찍 나온 이유는?|너무 졸려서|일이 있어서|마르타와 다퉈서|케이크가 싫어서 >> estaba muerto de sueño.
파티에서 있었던 큰 소식은?|마르타의 결혼 발표|마르타의 이사|B의 승진|파티 취소 >> Marta anunció que se casa.
B가 마지막에 하기로 한 것은?|마르타에게 전화하기|파티에 다시 가기|케이크 보내기|A에게 전화하기 >> luego la llamo.
"O sea, que…"가 하는 일은?|상대 말을 다시 정리해 확인하기|화제를 완전히 바꾸기|작별 인사|주문하기 >> o sea는 '그러니까'예요.` },
  gate: { qs: `늦게 온 이유를 망설이며 꺼내는 첫마디는?|Pues… a ver, es que…|En conclusión, por consiguiente…|Estimados señores:|¡Que aproveche! >> pues, a ver, es que는 말문을 열며 변명을 준비해요.
"그게, 지하철이 멈췄거든."은?|Es que el metro se paró.|O sea el metro que pare.|Por cierto de el metro parar.|Es de que el metro se pare. >> es que + 직설법으로 사정을 말해요.
친구의 말에 놀라며 맞장구치면?|¡No me digas! ¿En serio?|De nada, igualmente.|Trato hecho.|Mucho gusto. >> ¡No me digas!는 '설마!'예요.
"그러니까 안 화난 거지?"는?|O sea, que no estás enfadada, ¿no?|Sin embargo, no estés enfadada, ¿sí que?|Por cierto, ser enfadada no.|Es que no estar enfadada, o que sea. >> o sea, que로 상대 뜻을 정리해 확인해요.
화제를 돌리며 "그건 그렇고, 뭐 먹을래?"는?|Por cierto, ¿qué quieres comer?|Por eso, ¿qué quieres comer?|Sin duda, ¿qué quieres comer?|Es decir, ¿qué quieres comer? >> 화제를 바꿀 때는 por cierto예요.` },
});

U.fill('es', 'S3-16', {
  meet: { scene: '아르헨티나에서 온 친구와 카페에서 이야기해요. 처음 듣는 말이 자꾸 나와요.', lines: `A: Che, ¿vos de dónde sos?|야, 넌 어디 출신이야?
B: Soy de Corea. Perdona, ¿qué significa "vos sos"?|한국 출신이야. 미안, vos sos가 무슨 뜻이야?
A: Es "tú eres". En Argentina decimos "vos".|tú eres야. 아르헨티나에서는 vos라고 해.
B: ¡Ah! ¿Y "tú tienes"?|아! 그럼 tú tienes는?
A: "Vos tenés". Y "ven acá" es "vení acá".|vos tenés. 그리고 ven acá는 vení acá야.
B: En España he oído "vosotros tenéis".|스페인에서는 vosotros tenéis를 들었어.
A: Sí, allá usan "vosotros". Nosotros decimos "ustedes tienen".|응, 거기선 vosotros를 써. 우리는 ustedes tienen이라고 해.
B: ¿Vas a volver en autobús?|버스 타고 돌아갈 거야?
A: Sí, en colectivo. Así le decimos al autobús.|응, colectivo 타고. 우리는 버스를 그렇게 불러.` },
  vocab: `el colectivo|버스 (아르헨티나)|Tomo el colectivo.|버스를 타요.
el camión|버스 (멕시코 구어), 트럭|En México, mucha gente va en camión.|멕시코에서는 많은 사람이 버스를 타요.
el subte|지하철 (아르헨티나)|El subte está lleno.|지하철이 만원이에요.
la remera|티셔츠 (아르헨티나)|Me compré una remera.|티셔츠를 샀어요.
la heladera|냉장고 (아르헨티나)|La leche está en la heladera.|우유는 냉장고에 있어요. 스페인은 la nevera, 멕시코는 el refrigerador예요.
el jugo|주스 (중남미)|Un jugo de naranja, por favor.|오렌지 주스 주세요. 스페인에서는 el zumo라고 해요.
la papa|감자 (중남미)|Quiero papas fritas.|감자튀김 주세요. 스페인에서는 la patata예요.
la plata|돈 (중남미 구어)|No tengo plata.|돈이 없어.
acá / allá|여기 / 저기|Vení acá.|이리 와. 스페인에서는 aquí, allí를 더 많이 써요.
che|야, 저기 (아르헨티나)|Che, ¿qué hacés?|야, 뭐 해?
dale|좋아, 그래 (아르헨티나)|¿Vamos? — Dale.|갈까? 그래.
¿Cómo se dice … allá?|거기서는 …를 뭐라고 해?|¿Cómo se dice "autobús" allá?|거기서는 버스를 뭐라고 해?
depende del país|나라마다 다르다|Esa palabra depende del país.|그 말은 나라마다 달라요.
el acento|말씨, 억양|Me gusta tu acento.|네 말씨가 좋아.`,
  listen: { scene: '여행자가 같은 서점 가는 길을 스페인 사람과 아르헨티나 사람에게 차례로 물어요(가상).', lines: `A: Perdona, ¿la librería Sol, por favor?|실례지만 솔 서점은요?
B: Mira, sigues todo recto hasta la plaza.|자, 광장까지 쭉 가.
B: Allí coges la segunda calle a la derecha.|거기서 오른쪽 두 번째 길로 들어가.
B: La librería está al lado de una farmacia. Si vais andando, son diez minutos.|서점은 약국 옆이야. 너희가 걸어가면 10분이야.
A: Disculpá, ¿sabés dónde queda la librería Sol?|저기요, 솔 서점이 어디 있는지 알아요?
C: Sí, mirá: seguí derecho hasta la plaza.|응, 봐. 광장까지 직진해.
C: Ahí doblá a la derecha en la segunda cuadra.|거기서 두 번째 블록에서 오른쪽으로 꺾어.
C: Está al lado de una farmacia. Tenés diez minutos a pie.|약국 옆에 있어. 걸어서 10분 거리야.`, qs: `두 사람의 공통 정보로 맞는 것은?|광장까지 가서 오른쪽, 약국 옆|광장에서 왼쪽, 은행 옆|버스를 타고 두 정거장|공원 맞은편 >> 두 사람 모두 plaza, derecha, farmacia를 말했어요.
아르헨티나 사람의 "doblá"에 해당하는 말은?|꺾어라|멈춰라|건너라|타라 >> doblar는 돌다, 꺾다예요.
스페인 사람의 "si vais andando"의 vais는 누구를 가리키나요?|너희|우리|그들|나 >> vosotros vais예요.
"tenés"를 tú 꼴로 바꾸면?|tienes|tenéis|tiene|tengas >> vos tenés = tú tienes예요.` },
  read: { title: '두 나라에서 온 메시지', intro: '읽기 전에: 가상의 메시지 두 통이에요. 같은 뜻을 다르게 말한 곳을 짝지어 보세요.', lines: `Mensaje de Lucía, desde Madrid:|마드리드의 루시아가 보낸 메시지.
¡Hola, chicos! ¿Vosotros venís el sábado?|얘들아 안녕! 너희 토요일에 와?
Coged el metro, que aparcar aquí es imposible.|지하철 타. 여기는 주차가 불가능해.
Yo compro las patatas y el zumo.|감자랑 주스는 내가 살게.
Mensaje de Mateo, desde Buenos Aires:|부에노스아이레스의 마테오가 보낸 메시지.
¡Hola, chicos! ¿Ustedes vienen el sábado?|얘들아 안녕! 너희 토요일에 와?
Tomen el subte, que estacionar acá es imposible.|지하철 타. 여기는 주차가 불가능해.
Yo compro las papas y el jugo.|감자랑 주스는 내가 살게.
Y vos, Minji, ¿podés traer un postre?|그리고 민지 너, 디저트 가져올 수 있어?`, qs: `루시아의 "coged"에 해당하는 마테오의 말은?|tomen|vienen|podés|traer >> 타라는 말이 coged와 tomen이에요.
"감자"를 마드리드에서는 뭐라고 했나요?|las patatas|las papas|el zumo|el postre >> patatas(스페인), papas(중남미)예요.
"podés"가 향하는 사람은?|민지 한 명|모두|루시아와 마테오|마테오 자신 >> vos, Minji에게 한 말이에요.` },
  gate: { qs: `아르헨티나 사람이 "¿Vos querés un café?"라고 했어요. 같은 뜻은?|¿Tú quieres un café?|¿Vosotros queréis un café?|¿Usted quiso un café?|¿Ellos quieren un café? >> vos querés = tú quieres예요.
스페인 사람의 "¿Vosotros tenéis coche?"를 중남미식으로 하면?|¿Ustedes tienen carro?|¿Ustedes tenéis carro?|¿Vos tienen carro?|¿Nosotros tenemos carro? >> 중남미에서는 ustedes + 3인칭 복수를 써요. 아르헨티나에서는 auto라고 해요.
"Acá doblás a la izquierda."의 뜻은?|여기서 왼쪽으로 꺾어|저기서 오른쪽으로 꺾어|여기서 곧장 가|거기서 멈춰 >> acá는 '여기', izquierda는 왼쪽이에요.
아르헨티나에서 coger 대신 흔히 쓰는 '(버스를) 타다'는?|tomar|llevar|traer|quedar >> 아르헨티나와 멕시코 등에서 coger는 비속한 뜻이 있어 tomar를 써요.
축소사가 들어간 "Esperá un ratito."의 뜻은?|잠깐만 기다려|오래 기다려|생쥐를 기다려|다음에 기다려 >> ratito는 rato(잠시)의 축소형이고 esperá는 vos 명령형이에요.` },
});
