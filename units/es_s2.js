// es S2 — 새로 쓴 부분 (need + gate)
U.fill('es', 'S2-01', {
  meet: { scene: '휴가를 마치고 출근한 월요일. 까맣게 탄 얼굴을 보고 동료가 여행 이야기를 물어요.', lines: `A: ¡Qué bronceado! ¿Adónde fuiste?|많이 탔네! 어디 갔었어?
B: Fui a Oaxaca con mi hermana.|누나랑 와하카에 갔어.
A: ¿Cuántos días estuvieron allí?|거기 며칠 있었어?
B: Estuvimos cinco días.|닷새 있었어.
A: ¿Y qué hicieron?|뭐 했어?
B: Vimos las ruinas de Monte Albán y después fuimos a la playa.|몬테알반 유적을 보고 그다음 해변에 갔어.
A: ¿Fueron en autobús?|버스로 갔어?
B: Sí, pero el autobús llegó tarde y tuvimos que correr.|응, 그런데 버스가 늦게 와서 뛰어야 했어.
A: ¿Me trajiste algo?|내 것도 뭐 가져왔어?
B: Claro. Te traje chocolate. Lo busqué por todo el mercado.|당연하지. 초콜릿 가져왔어. 시장을 다 뒤졌어.` },
  read: { title: '여행 블로그: 사흘간의 쿠스코', intro: '읽기 전에: 가상의 여행 후기예요. 불규칙 과거형에 표시하고 원형을 떠올려 보세요.', lines: `El mes pasado hice un viaje corto a Cuzco.|지난달에 쿠스코로 짧은 여행을 했어요.
Llegué por la mañana y dejé la maleta en el hotel.|아침에 도착해서 호텔에 가방을 맡겼어요.
El primer día no pude caminar mucho por la altura.|첫날은 고도 때문에 많이 걷지 못했어요.
Tomé un té caliente y dormí toda la tarde.|뜨거운 차를 마시고 오후 내내 잤어요.
El segundo día fui a Machu Picchu en tren.|둘째 날은 기차로 마추픽추에 갔어요.
Tuve que levantarme a las cuatro.|4시에 일어나야 했어요.
Cuando vi las montañas, no dije nada durante un rato.|산을 봤을 때 한동안 아무 말도 못 했어요.
Un guía nos contó la historia del lugar.|가이드가 그곳의 역사를 이야기해 줬어요.
El último día compré regalos y probé la comida local.|마지막 날은 선물을 사고 현지 음식을 먹어 봤어요.
Fue un viaje corto, pero me gustó muchísimo.|짧은 여행이었지만 정말 좋았어요.`, qs: `첫날 많이 걷지 못한 이유는?|고도 때문에|비가 와서|기차를 놓쳐서|가방이 없어서 >> por la altura.
마추픽추에는 무엇을 타고 갔나요?|기차|버스|비행기|택시 >> en tren.
둘째 날 해야 했던 일은?|4시에 일어나기|가이드 찾기|차 마시기|선물 사기 >> Tuve que levantarme a las cuatro.` },
  gate: { qs: `출장 보고를 시작해요. "지난주에 저는 멕시코시티에 다녀왔습니다."는?|La semana pasada fui a la Ciudad de México.|La semana pasada iré a la Ciudad de México.|La semana pasada fue a la Ciudad de México yo.|La semana pasada fuí a la Ciudad de México. >> ir의 yo 과거는 fui이고 악센트를 찍지 않아요.
"거기서 나흘 있었습니다."는?|Estuve allí cuatro días.|Estaré allí cuatro días.|Estuvo allí cuatro días yo.|Estí allí cuatro días. >> estar는 estuve예요. 끝난 기간은 단순과거로 말해요.
"첫날에는 고객들과 회의를 해야 했습니다."는?|El primer día tuve que reunirme con los clientes.|El primer día tení que reunirme con los clientes.|El primer día tuve reunirme con los clientes.|El primer día tuvo que reunirme con los clientes. >> tener que의 yo 과거는 tuve que예요.
"공장을 방문하고 보고서를 작성했어요."는?|Visité la fábrica e hice un informe.|Visité la fábrica y hací un informe.|Visité la fábrica e hizo un informe yo.|Visite la fábrica e hice un informe. >> hacer의 yo는 hice, 발음이 i로 시작하는 말 앞의 y는 e가 돼요. 과거형 visité에는 악센트가 있어요.
상사가 "¿Cuándo llegó usted?"라고 물었어요.|Llegué el viernes por la noche.|Llegé el viernes por la noche.|Llegó el viernes por la noche yo.|Llego el viernes que viene. >> llegar의 yo 과거는 소리를 지키려고 llegué로 써요.` },
});

U.fill('es', 'S2-02', {
  meet: { scene: '친구 집에서 낡은 사진첩을 넘기며 어릴 때 이야기를 해요.', lines: `A: ¿Este niño eres tú? ¿Cómo eras de pequeño?|이 아이가 너야? 어릴 때 어땠어?
B: Era muy travieso y nunca estaba quieto.|장난이 심했고 가만히 있는 법이 없었어.
A: ¿Dónde vivías?|어디 살았어?
B: Vivía en un pueblo cerca del mar.|바다 근처 마을에 살았어.
A: ¿Qué hacías después de clase?|방과 후에는 뭘 했어?
B: Siempre jugaba en la calle con los vecinos.|늘 동네 아이들이랑 길에서 놀았어.
A: ¿No veías la tele?|텔레비전은 안 봤어?
B: Casi nunca. Íbamos a la playa todas las tardes.|거의 안 봤어. 매일 오후에 해변에 갔거든.
A: ¿Y ahora?|지금은?
B: Ahora vivo en la ciudad y paso todo el día delante de la computadora.|지금은 도시에 살고 하루 종일 컴퓨터 앞에 있지.` },
  vocab: `la infancia|어린 시절|Tuve una infancia feliz.|행복한 어린 시절을 보냈어요.
el recuerdo|추억, 기억|Tengo buenos recuerdos de mi escuela.|학교에 좋은 추억이 있어요.
el juguete|장난감|Mi juguete favorito era un tren.|제일 좋아하던 장난감은 기차였어요.
la muñeca|인형|Mi hermana dormía con su muñeca.|언니는 인형을 안고 잤어요.
los dibujos animados|만화 영화|Veía dibujos animados los sábados.|토요일마다 만화를 봤어요.
travieso / traviesa|장난꾸러기의|Era un niño muy travieso.|아주 장난꾸러기였어요.
obediente|말 잘 듣는|Mi hermana era obediente.|언니는 말을 잘 들었어요.
el patio|마당, 운동장|Jugábamos en el patio.|운동장에서 놀았어요.
esconderse|숨다|Me escondía debajo de la cama.|침대 밑에 숨곤 했어요.
montar en bicicleta|자전거를 타다|Montaba en bicicleta todos los días.|매일 자전거를 탔어요.
portarse bien|얌전하게 굴다|No siempre me portaba bien.|늘 얌전하지는 않았어요.
de pequeño / de pequeña|어릴 때|De pequeña quería ser astronauta.|어릴 때는 우주 비행사가 되고 싶었어요.
en aquella época|그 시절에는|En aquella época no había internet.|그 시절에는 인터넷이 없었어요.
hoy en cambio|반면 지금은|Antes leía mucho; hoy en cambio miro el celular.|전에는 책을 많이 읽었는데 지금은 반대로 휴대폰을 봐요.
acordarse de|…이 기억나다|Me acuerdo de mi primera maestra.|첫 선생님이 기억나요.
criarse|자라다|Me crié con mis abuelos.|조부모님 손에 자랐어요.`,
  gate: { qs: `할머니께 젊을 때 어디 사셨는지 여쭤요(usted).|¿Dónde vivía usted de joven?|¿Dónde vivió usted mañana?|¿Dónde vivías usted de joven?|¿Dónde vivirá usted de joven? >> 오랜 상태는 불완료과거, usted는 vivía예요.
할머니: "No teníamos lavadora." 무슨 뜻인가요?|우리는 세탁기가 없었어|우리는 세탁기가 없을 거야|나는 세탁기를 안 샀어|우리는 세탁기를 버렸어 >> teníamos는 그 시절의 상태예요.
전해 주기: "할머니는 매일 강에서 빨래하곤 하셨대."의 핵심 문장은?|Mi abuela lavaba la ropa en el río todos los días.|Mi abuela lavó la ropa en el río una vez.|Mi abuela lava la ropa en el río todos los días.|Mi abuela lavía la ropa en el río todos los días. >> 되풀이된 습관은 불완료과거 lavaba예요.
"그때는 텔레비전이 없었어요."는?|En aquella época no había televisión.|En aquella época no habían televisión.|En aquella época no hay televisión.|En aquella época no estaba televisión. >> '있었다'는 había 한 모양이에요.
"전에는 걸어서 다녔지만 지금은 지하철로 다녀요."는?|Antes iba a pie, pero ahora voy en metro.|Antes voy a pie, pero ahora iba en metro.|Antes ía a pie, pero ahora voy en metro.|Antes iba en pie, pero ahora voy a metro. >> ir의 불완료과거는 iba, 걸어서는 a pie예요.` },
});

U.fill('es', 'S2-03', {
  meet: { scene: '자전거 접촉 사고를 본 뒤, 조사원이 목격자에게 경위를 물어요.', lines: `A: ¿Qué pasó exactamente? Cuéntemelo desde el principio.|정확히 무슨 일이 있었나요? 처음부터 말해 주세요.
B: Yo estaba en la parada. Llovía mucho y había poca gente.|저는 정류장에 있었어요. 비가 많이 오고 사람이 적었어요.
A: ¿Qué hacía el ciclista?|자전거 탄 사람은 뭘 하고 있었나요?
B: Venía muy rápido por la calle.|길을 아주 빠르게 오고 있었어요.
B: De repente, un perro cruzó delante de él.|갑자기 개 한 마리가 그 앞을 가로질렀어요.
A: ¿Y qué hizo?|그래서 어떻게 했나요?
B: Frenó, pero el suelo estaba mojado y se cayó.|브레이크를 잡았는데 바닥이 젖어 있어서 넘어졌어요.
A: ¿Se hizo daño?|다쳤나요?
B: Creo que no. Al final se levantó y se fue a pie.|아닌 것 같아요. 결국 일어나서 걸어갔어요.` },
  vocab: `el accidente|사고|Ayer vi un accidente.|어제 사고를 봤어요.
el testigo / la testigo|목격자|Yo fui testigo.|제가 목격자였어요.
el/la ciclista|자전거 탄 사람|El ciclista llevaba casco.|자전거 탄 사람은 헬멧을 쓰고 있었어요.
el ladrón / la ladrona|도둑|El ladrón salió corriendo.|도둑이 뛰어 달아났어요.
chocar|부딪치다|El taxi chocó con un árbol.|택시가 나무에 부딪쳤어요.
caerse|넘어지다|Me caí en la escalera.|계단에서 넘어졌어요.
romperse|깨지다, 부러지다|Se rompió el vaso.|컵이 깨졌어요.
robar|훔치다|Le robaron la cartera.|지갑을 도둑맞았어요.
darse cuenta de|…을 알아차리다|Me di cuenta del error muy tarde.|실수를 아주 늦게 알았어요.
hacerse daño|다치다|No me hice daño.|다치지 않았어요.
llamar a la policía|경찰에 신고하다|Llamamos a la policía.|우리는 경찰에 신고했어요.
de pronto|별안간|De pronto se apagó la luz.|별안간 불이 꺼졌어요.
en ese momento|바로 그때|En ese momento sonó mi celular.|바로 그때 휴대폰이 울렸어요.
resulta que|알고 보니|Resulta que no era mi bolsa.|알고 보니 내 가방이 아니었어요.
menos mal que|…라서 다행이다|Menos mal que nadie se hizo daño.|아무도 안 다쳐서 다행이에요.`,
  read: { title: '바뀐 우산', intro: '읽기 전에: 가상의 짧은 이야기예요. 배경을 그리는 동사와 사건을 말하는 동사를 나눠 보세요.', lines: `Era lunes y llovía a cántaros.|월요일이었고 비가 억수같이 내렸어요.
Yo estaba en una cafetería llena de gente.|나는 사람이 가득한 카페에 있었어요.
Tenía un paraguas negro nuevo.|새 검은 우산을 갖고 있었어요.
Mientras pagaba, un señor salió con mucha prisa.|내가 계산하는 동안 한 남자가 아주 급하게 나갔어요.
Cuando volví a mi mesa, mi paraguas ya no estaba.|자리로 돌아와 보니 우산이 없었어요.
En su lugar había otro, viejo y roto.|대신 낡고 부러진 다른 우산이 있었어요.
No quería mojarme, así que esperé una hora.|비를 맞기 싫어서 한 시간을 기다렸어요.
De repente, el señor entró otra vez.|갑자기 그 남자가 다시 들어왔어요.
Llevaba mi paraguas y estaba muy rojo.|내 우산을 들고 있었고 얼굴이 새빨갰어요.
Me pidió perdón y me invitó a un café.|그는 사과하고 커피를 사 줬어요.
Al final, pasamos toda la tarde hablando.|결국 우리는 오후 내내 이야기했어요.`, qs: `남자가 나갈 때 글쓴이는 무엇을 하고 있었나요?|계산|전화|식사|잠 >> Mientras pagaba.
자리에 남아 있던 것은?|낡고 부러진 우산|새 우산|남자의 가방|커피 값 >> otro, viejo y roto.
남자가 돌아와서 한 일은?|사과하고 커피를 샀다|경찰을 불렀다|우산을 새로 사 줬다|그냥 나갔다 >> Me pidió perdón y me invitó a un café.` },
  gate: { qs: `공항 직원에게 설명을 시작해요. "짐 찾는 곳에서 기다리고 있었는데 내 가방과 똑같은 가방이 나왔어요."는?|Estaba esperando en la sala de equipajes cuando salió una maleta igual que la mía.|Estuve esperando en la sala de equipajes cuando salía una maleta igual que la mía una vez.|Estaba esperar en la sala de equipajes cuando salió una maleta igual que la mía.|Estoy esperando en la sala de equipajes cuando saldrá una maleta igual que la mía. >> 진행 중이던 배경은 estaba, 끼어든 사건은 salió예요.
"저는 아주 피곤해서 이름표를 보지 않았어요."는?|Estaba muy cansado y no miré la etiqueta.|Estaba muy cansado y no miraba la etiqueta de repente.|Fue muy cansado y no miré la etiqueta.|Estaba muy cansado y no mirí la etiqueta. >> 상태는 estaba, 한 번의 행동은 miré예요.
"집에 도착해서야 알아차렸어요."는?|Me di cuenta cuando llegué a casa.|Me daba cuenta cuando llegaba a casa ayer.|Di cuenta me cuando llegué a casa.|Me dio cuenta cuando llegué a casa yo. >> 알아차린 순간은 me di cuenta예요.
직원이 "¿Cómo era su maleta?"라고 물었어요.|Era azul y tenía una cinta roja.|Fue azul y tuvo una cinta roja ayer.|Estaba azul y había una cinta roja.|Es azul y tuve una cinta roja. >> 모습 묘사는 불완료과거 era, tenía예요.
이야기를 마무리하는 말은?|Al final, volví al aeropuerto con la otra maleta.|De repente, al principio volví al aeropuerto.|Primero, al final volveré al aeropuerto ayer.|Mientras, al final volvía una vez al aeropuerto. >> al final + 단순과거로 결말을 말해요.` },
});

U.fill('es', 'S2-04', {
  meet: { scene: '취업 박람회의 부스. 채용 담당자가 지원자의 경험을 물어요.', lines: `A: ¿Ha trabajado alguna vez en un hotel?|호텔에서 일해 본 적 있어요?
B: Sí, he trabajado en la recepción de un hostal.|네, 호스텔 프런트에서 일해 봤어요.
A: ¿Cuándo fue?|언제였죠?
B: Fue el año pasado. Trabajé seis meses.|작년이었어요. 6개월 일했어요.
A: ¿Ha vivido en otro país?|다른 나라에서 살아 봤어요?
B: Todavía no, pero he viajado mucho.|아직은 아니지만 여행은 많이 했어요.
A: ¿Ha usado nuestro sistema de reservas?|저희 예약 시스템은 써 봤어요?
B: No, nunca lo he usado, pero aprendo rápido.|아니요, 써 본 적은 없지만 빨리 배워요.
A: ¿Ya ha enviado su currículum?|이력서는 벌써 보냈어요?
B: Sí, ya lo he enviado esta mañana.|네, 오늘 아침에 벌써 보냈어요.` },
  vocab: `la experiencia|경험|Tengo experiencia con clientes.|고객 응대 경험이 있어요.
el currículum|이력서|Aquí tiene mi currículum.|여기 제 이력서예요.
el voluntariado|자원봉사|He hecho voluntariado en un refugio.|보호소에서 자원봉사를 해 봤어요.
las prácticas|인턴십, 실습|He hecho prácticas en un banco.|은행에서 인턴을 해 봤어요.
el intercambio|교환 프로그램|Fui a Chile de intercambio.|교환 학생으로 칠레에 갔어요.
el equipo|팀|He trabajado en equipo.|팀으로 일해 봤어요.
organizar|조직하다, 준비하다|He organizado varios eventos.|행사를 여러 번 준비해 봤어요.
atender al público|손님을 응대하다|He atendido al público.|손님 응대를 해 봤어요.
alguna vez|한 번이라도|¿Has esquiado alguna vez?|스키 타 본 적 있어?
varias veces|여러 번|He estado allí varias veces.|거기 여러 번 가 봤어.
hasta ahora|지금까지|Hasta ahora no he tenido problemas.|지금까지는 문제가 없었어요.
en mi vida|평생 (한 번도)|No he visto eso en mi vida.|평생 그런 건 본 적 없어요.
hacer una entrevista|면접을 보다, 인터뷰하다|Hoy me han hecho una entrevista.|오늘 면접을 봤어요.
dar clases|수업하다, 가르치다|He dado clases de coreano.|한국어를 가르쳐 봤어요.
bucear|잠수하다|Nunca he buceado.|스쿠버다이빙은 해 본 적 없어요.`,
  read: { title: '자원봉사 지원자의 메시지', intro: '읽기 전에: 가상의 지원 메시지예요. 현재완료와 단순과거가 어디서 갈리는지 보세요.', lines: `Estimados señores:|담당자분들께.
Me llamo Jiho Park y quiero ser voluntario en su festival.|저는 박지호이고 축제의 자원봉사자가 되고 싶어요.
He participado en tres festivales de cine.|영화제에 세 번 참여해 봤어요.
En 2025 trabajé como guía en Busan.|2025년에는 부산에서 안내를 맡았어요.
Allí atendí a visitantes de muchos países.|그곳에서 여러 나라의 방문객을 응대했어요.
He estudiado español durante dos años.|스페인어를 2년 동안 공부했어요.
Todavía no he estado en un país hispanohablante.|스페인어권 나라에는 아직 가 보지 못했어요.
Nunca he trabajado de intérprete, pero quiero aprender.|통역 일은 해 본 적이 없지만 배우고 싶어요.
Ya he rellenado el formulario.|신청서는 이미 작성했어요.
Espero su respuesta. Un saludo.|답장을 기다립니다. 안녕히 계세요.`, qs: `지호가 부산에서 안내를 맡은 때는?|2025년|올해|2년 전부터 지금까지|아직 안 함 >> En 2025 trabajé como guía. 정해진 과거라 단순과거예요.
아직 해 보지 못한 것은?|스페인어권 나라 방문|영화제 참여|방문객 응대|신청서 작성 >> Todavía no he estado.
지호가 이미 끝낸 일은?|신청서 작성|통역 경험|스페인 여행|면접 >> Ya he rellenado el formulario.` },
  gate: { qs: `동호회 면담에서 "등산해 본 적 있어요?"라고 물어요.|¿Has hecho senderismo alguna vez?|¿Has hacido senderismo alguna vez?|¿Ha hecho tú senderismo alguna vez?|¿Eres hecho senderismo alguna vez? >> hacer의 과거분사는 hecho, tú는 has예요.
"캠핑은 여러 번 해 봤어요."는?|He acampado varias veces.|Has acampado varias veces yo.|He acampada varias veces.|Estoy acampado varias veces. >> haber + -ado, 분사는 성에 따라 바뀌지 않아요.
"암벽 등반은 아직 안 해 봤어요."는?|Todavía no he escalado.|Ya no he escalado.|No he todavía escalar.|He no escalado todavía. >> no는 haber 앞이고 '아직'은 todavía no예요.
"작년에 한라산에 올랐어요."는?|El año pasado subí al Hallasan.|El año pasado he subido al Hallasan mañana.|El año pasado subo al Hallasan.|El año pasado había subir al Hallasan. >> 때가 분명한 과거라 단순과거 subí를 써요.
"스키는 한 번도 타 본 적이 없어요."는?|Nunca he esquiado.|He nunca esquiado no.|Nunca no he esquiado.|Nunca soy esquiado. >> nunca를 동사 앞에 두면 no를 더 쓰지 않아요.` },
});

U.fill('es', 'S2-05', {
  meet: { scene: '동료의 생일을 앞두고 친구와 가게에서 선물을 골라요.', lines: `A: El sábado es el cumpleaños de Ana. ¿Qué le vas a regalar?|토요일이 아나 생일이야. 뭐 선물할 거야?
B: Le voy a regalar una bufanda.|목도리를 선물하려고.
A: ¿Se la compraste ya?|벌써 샀어?
B: Sí, mira. ¿Te gusta?|응, 봐. 마음에 들어?
A: Es preciosa. ¿Cuándo se la das?|정말 예쁘다. 언제 줄 거야?
B: Se la doy el sábado. ¿Y tú?|토요일에 줄 거야. 너는?
A: Yo quiero mandarle flores a la oficina.|나는 사무실로 꽃을 보내고 싶어.
B: ¡Qué buena idea! ¿Me prestas tu pluma? Voy a escribirle una tarjeta.|좋은 생각이다! 펜 좀 빌려줄래? 카드 쓰려고.
A: Claro, te la presto.|그럼, 빌려줄게.` },
  vocab: `el regalo|선물|Tengo un regalo para ti.|너한테 줄 선물이 있어.
regalar|선물하다|Les regalé un libro.|그들에게 책을 선물했어요.
prestar|빌려주다|¿Me prestas cien pesos?|100페소 빌려줄래?
devolver|돌려주다|Mañana te lo devuelvo.|내일 돌려줄게.
enviar|보내다|Le envié un paquete a mi tío.|삼촌에게 소포를 보냈어요.
entregar|건네다, 배달하다|Se lo entrego en persona.|직접 전해 드릴게요.
el paquete|소포, 꾸러미|Ha llegado un paquete.|소포가 왔어요.
envolver|포장하다|¿Me lo puede envolver?|포장해 주실 수 있어요?
el papel de regalo|포장지|No tengo papel de regalo.|포장지가 없어요.
la tarjeta de felicitación|축하 카드|Le escribí una tarjeta de felicitación.|축하 카드를 썼어요.
el ramo de flores|꽃다발|Le mandamos un ramo de flores.|꽃다발을 보냈어요.
la bufanda|목도리|La bufanda es para Ana.|그 목도리는 아나 거예요.
¡Feliz cumpleaños!|생일 축하해!|¡Feliz cumpleaños, Ana!|아나, 생일 축하해!
hacer un regalo|선물하다|Quiero hacerle un regalo.|선물을 하고 싶어.
envuelto para regalo|선물 포장으로|Lo quiero envuelto para regalo.|선물 포장해 주세요.
de parte de|…가 보내는|Esto es de parte de Luis.|이건 루이스가 보내는 거예요.`,
  read: { title: '선물 교환 안내 메일', intro: '읽기 전에: 가상의 사내 메일이에요. le, les, se lo가 누구를 가리키는지 확인하세요.', lines: `Hola a todos:|모두 안녕하세요.
El viernes vamos a hacer un intercambio de regalos.|금요일에 선물 교환을 해요.
Cada persona le va a dar un regalo a un compañero.|각자 동료 한 명에게 선물을 줘요.
Ayer les mandé un nombre por correo.|어제 메일로 이름을 하나씩 보냈어요.
Es un secreto: no se lo pueden decir a nadie.|비밀이에요. 아무에게도 말하면 안 돼요.
El precio máximo es de doscientos pesos.|가격은 최대 200페소예요.
Pueden traerme los paquetes antes de las diez.|10시 전에 제게 소포를 가져오시면 돼요.
Yo los guardo y después se los entrego a todos.|제가 보관했다가 모두에게 전해 드려요.
A la nueva compañera, Sumi, también le vamos a dar uno.|새 동료 수미 씨에게도 하나 드릴 거예요.
Gracias. Carla.|고맙습니다. 카를라.`, qs: `각자 선물을 주는 사람은?|이름을 받은 동료 한 명|팀장|모든 동료|새 동료만 >> Cada persona le va a dar un regalo a un compañero.
지켜야 할 것은?|받은 이름을 비밀로 하기|10시 이후에 가져오기|직접 건네기|200페소 이상 쓰기 >> es un secreto.
"se los entrego a todos"의 los는?|소포들|이름들|동료들|페소 >> los paquetes를 받아요. se는 a todos예요.` },
  gate: { qs: `소포를 보며 동료가 물어요. "¿Para quién es?" 루이스 앞으로 온 거예요.|Es para Luis. Se lo llevo ahora.|Es por Luis. Le lo llevo ahora.|Es para Luis. Lo se llevo ahora.|Es para Luis. Se la llevo ahora. >> le + lo는 se lo로 바뀌고 paquete는 남성이에요.
"네가 그에게 전해 줄래?"는?|¿Se lo das tú?|¿Le lo das tú?|¿Lo le das tú?|¿Se das lo tú? >> 간접(se)이 직접(lo)보다 앞, 둘 다 동사 앞이에요.
"나 마르타에게 편지들을 전해야 해."는?|Tengo que entregarle las cartas a Marta.|Tengo que entregarla las cartas a Marta.|Tengo que le entregar las cartas a Marta.|Tengo que entregar le las cartas a Marta. >> 받는 사람은 le, 원형 뒤에 붙여 써요.
"그 상자는 내 거야, 저건 네 거고."는?|Esa caja es mía; aquella es tuya.|Esa caja es mi; aquella es tu.|Esa caja es mío; aquella es tuyo.|Esa caja es la mi; aquella es la tu. >> caja는 여성이라 mía, tuya예요.
"열쇠는 내가 이미 그녀에게 줬어."는?|Ya se las di.|Ya le las di.|Ya las se di.|Ya se la di las. >> las llaves는 las, a ella는 se가 돼요.` },
});

U.fill('es', 'S2-06', {
  meet: { scene: '휴대폰 매장. 직원이 두 모델을 보여 주며 비교해 줘요.', lines: `A: Tenemos estos dos modelos. ¿Cuál le interesa más?|두 모델이 있어요. 어느 쪽에 더 끌리세요?
B: ¿Cuál es mejor?|어느 게 더 좋아요?
A: Este tiene más memoria que ese.|이쪽이 저것보다 저장 공간이 커요.
B: ¿Y la cámara?|카메라는요?
A: La cámara de ese es tan buena como la de este.|저것의 카메라도 이것만큼 좋아요.
B: Este es más caro, ¿no?|이게 더 비싸죠?
A: Sí, pero la batería dura muchísimo más.|네, 하지만 배터리가 훨씬 오래가요.
B: ¿Cuál es el más vendido?|가장 많이 팔리는 건 뭐예요?
A: El pequeño. Es el más ligero de la tienda.|작은 거요. 매장에서 가장 가벼워요.
B: Entonces prefiero el pequeño.|그럼 작은 걸로 할게요.` },
  vocab: `el modelo|모델|Este modelo es nuevo.|이 모델은 새것이에요.
la pantalla|화면|La pantalla es más grande.|화면이 더 커요.
la memoria|저장 공간, 메모리|Necesito más memoria.|저장 공간이 더 필요해요.
la cámara|카메라|La cámara es buenísima.|카메라가 아주 좋아요.
el tamaño|크기|Son del mismo tamaño.|크기가 같아요.
el precio|가격|El precio es parecido.|가격은 비슷해요.
la calidad|품질|La calidad es superior.|품질이 더 나아요.
la marca|브랜드|No conozco esta marca.|이 브랜드는 몰라요.
la garantía|보증|Tiene dos años de garantía.|2년 보증이에요.
igual que|…와 똑같이|Cuesta igual que el otro.|다른 것과 값이 같아요.
diferente de|…와 다른|Es muy diferente del anterior.|이전 것과 많이 달라요.
valer la pena|그럴 만한 가치가 있다|Vale la pena pagar un poco más.|조금 더 낼 만해요.
quedarse con|…(으)로 하다|Me quedo con este.|이걸로 할게요.
por un lado … por otro|한편으로는 … 다른 한편으로는|Por un lado es caro; por otro, es muy bueno.|비싸긴 한데, 한편 아주 좋아요.`,
  read: { title: '두 동네 비교 후기', intro: '읽기 전에: 가상의 게시글이에요. 두 동네의 장단점을 표로 정리해 보세요.', lines: `He vivido en dos barrios: el Centro y La Colina.|센트로와 라 콜리나, 두 동네에서 살아 봤어요.
El Centro es más animado que La Colina.|센트로는 라 콜리나보다 활기차요.
Tiene más tiendas y mejores restaurantes.|가게가 더 많고 식당도 더 좋아요.
Pero los pisos son mucho más caros.|하지만 집은 훨씬 비싸요.
En La Colina los alquileres son menos caros.|라 콜리나는 월세가 덜 비싸요.
Las calles no son tan ruidosas como en el Centro.|거리는 센트로만큼 시끄럽지 않아요.
El parque de La Colina es el más bonito de la ciudad.|라 콜리나의 공원은 시내에서 가장 예뻐요.
Lo peor es el transporte: hay menos autobuses.|가장 나쁜 건 교통이에요. 버스가 더 적어요.
Para mí, la tranquilidad es lo más importante.|저에게는 조용함이 가장 중요해요.
Por eso prefiero La Colina.|그래서 라 콜리나가 더 좋아요.`, qs: `센트로의 장점은?|가게와 식당이 더 좋다|월세가 싸다|조용하다|공원이 가장 예쁘다 >> más tiendas y mejores restaurantes.
라 콜리나의 가장 큰 단점은?|버스가 적다|시끄럽다|월세가 비싸다|식당이 없다 >> Lo peor es el transporte.
글쓴이가 고른 곳과 이유는?|라 콜리나, 조용해서|센트로, 활기차서|라 콜리나, 가게가 많아서|센트로, 교통이 편해서 >> la tranquilidad es lo más importante.` },
  gate: { qs: `룸메이트 설득: "첫 번째 집이 두 번째 집보다 넓어."는?|El primer piso es más amplio que el segundo.|El primer piso es más amplio como el segundo.|El primer piso es tan amplio que el segundo más.|El primero piso es más amplio que el segundo. >> más … que이고 primero는 남성 명사 앞에서 primer예요.
"그 집만큼 역에서 가까워."는?|Está tan cerca de la estación como ese.|Está tan cerca de la estación que ese.|Está más cerca de la estación como ese.|Es tanto cerca de la estación como ese. >> tan + 부사 + como예요.
"월세는 더 싸고 방은 더 좋아."는?|El alquiler es más barato y las habitaciones son mejores.|El alquiler es más barato y las habitaciones son más mejores.|El alquiler es barato más y las habitaciones son mejor.|El alquiler es menos barato que y las habitaciones son mejores. >> mejor에는 más를 붙이지 않고 복수는 mejores예요.
"우리가 본 것 중에 가장 조용한 집이야."는?|Es el piso más tranquilo de todos los que hemos visto.|Es más el piso tranquilo de todos los que hemos visto.|Es el piso el más tranquilo que todos hemos visto.|Es el tranquilísimo piso de todos los que hemos visto. >> el + 명사 + más + 형용사 + de예요.
"나는 첫 번째가 더 좋아."는?|Prefiero el primero.|Prefiero más que el primer.|Me prefiero el primer.|Prefiero a primero más mejor. >> preferir에는 그것만으로 '더'의 뜻이 있고, 명사 없이 쓰면 primero예요.` },
});

U.fill('es', 'S2-07', {
  read: { title: '약 복용 안내문', intro: '읽기 전에: 가상의 약 설명서예요. 복용 횟수와 주의할 사람을 찾아보세요.', lines: `Jarabe para la tos y el dolor de garganta.|기침과 목 통증용 시럽.
Adultos: una cucharada cada ocho horas.|성인은 8시간마다 한 숟가락.
Niños de seis a doce años: media cucharada.|6세에서 12세 어린이는 반 숟가락.
No es para niños menores de seis años.|6세 미만 어린이에게는 쓰지 않아요.
Hay que tomarlo después de comer.|식사 후에 먹어야 해요.
Este medicamento puede dar sueño.|이 약은 졸음을 일으킬 수 있어요.
Después de tomarlo, no debe conducir.|복용 후에는 운전하시면 안 돼요.
Si le duele el estómago, tiene que hablar con su médico.|배가 아프면 의사와 상의해야 해요.
Si la fiebre dura más de tres días, hay que ir al centro de salud.|열이 사흘 넘게 계속되면 보건소에 가야 해요.`, qs: `성인은 하루에 최대 몇 번 먹게 되나요?|세 번|한 번|두 번|여덟 번 >> cada ocho horas니까 하루 세 번이에요.
이 약을 먹고 하면 안 되는 것은?|운전|식사|수면|물 마시기 >> no debe conducir.
병원에 가야 하는 경우는?|열이 사흘 넘게 갈 때|졸릴 때|식사 후|기침이 한 번 날 때 >> más de tres días.` },
  gate: { qs: `약국에서: "어제부터 온몸이 가려워요."는?|Me pica todo el cuerpo desde ayer.|Me pico todo el cuerpo desde ayer.|Me pican todo el cuerpo desde ayer.|Yo pica mi todo cuerpo desde ayer. >> doler처럼 아픈(가려운) 곳이 주어라 pica예요.
"눈이 아파요."는?|Me duelen los ojos.|Me duele los ojos.|Me duelen mis ojos yo.|Tengo duele los ojos. >> 눈은 복수라 duelen, 관사 los를 써요.
"저는 견과류 알레르기가 있어요(여성)."는?|Soy alérgica a los frutos secos.|Estoy alérgico de los frutos secos.|Tengo alérgica a los frutos secos.|Soy alergia con los frutos secos. >> ser alérgico/a a예요.
약사: "¿Desde cuándo?" 알맞은 대답은?|Desde anoche, después de la cena.|Hasta mañana por la noche.|Dentro de dos días.|Para el lunes. >> desde cuándo는 언제부터인지 물어요.
약사: "Tome una pastilla cada doce horas." 뜻은?|12시간마다 한 알|12시에 한 알|하루에 12알|12시간 뒤에 한 번만 >> cada doce horas는 '12시간마다'예요.` },
});

U.fill('es', 'S2-08', {
  meet: { scene: '점심시간. 후배가 선배에게 요즘 잠을 못 잔다고 털어놓아요.', lines: `A: Últimamente no duermo bien. ¿Qué hago?|요즘 잠을 잘 못 자요. 어떡하죠?
B: ¿Tomas mucho café?|커피 많이 마셔?
A: Cuatro o cinco al día.|하루에 네다섯 잔이요.
B: Pues tienes que tomar menos. No debes tomar café por la tarde.|그럼 줄여야지. 오후에는 마시면 안 돼.
A: También miro el celular en la cama.|침대에서 휴대폰도 봐요.
B: Deberías dejar de usarlo una hora antes de dormir.|자기 한 시간 전에는 그만 쓰는 게 좋겠어.
A: Es difícil…|어려운데요….
B: Ya, pero hay que intentarlo. ¿Haces ejercicio?|알아, 그래도 해 봐야지. 운동은 해?
A: Antes corría, pero lo dejé.|전에는 달렸는데 그만뒀어요.
B: Puedes volver a correr. ¡Ánimo!|다시 달리면 돼. 힘내!` },
  vocab: `el consejo|조언|¿Me das un consejo?|조언 좀 해 줄래?
el hábito|습관|Es un mal hábito.|그건 나쁜 습관이에요.
el descanso|휴식|Necesitas un descanso.|너는 휴식이 필요해.
la siesta|낮잠|No debes dormir una siesta larga.|낮잠을 오래 자면 안 돼.
desconectar|머리를 식히다|Necesitas desconectar un poco.|머리를 좀 식혀야겠어.
relajarse|긴장을 풀다|Hay que relajarse un poco.|좀 긴장을 풀어야 해.
preocuparse|걱정하다|No tienes que preocuparte tanto.|그렇게 걱정할 필요 없어.
el ejercicio físico|신체 운동|El ejercicio físico ayuda.|운동이 도움이 돼요.
la agenda|일정표|Debes apuntarlo en la agenda.|일정표에 적어 두는 게 좋아.
acostarse temprano|일찍 잠자리에 들다|Deberías acostarte temprano.|일찍 자는 게 좋겠어.
pedir ayuda|도움을 청하다|No pasa nada por pedir ayuda.|도움을 청해도 괜찮아.
tomarse un respiro|숨 좀 돌리다|Tienes que tomarte un respiro.|숨 좀 돌려야 해.
tomar el aire|바람을 쐬다|Tienes que tomar el aire.|바람 좀 쐬어야 해.
lo mejor es + 원형|…하는 게 제일 좋다|Lo mejor es hablar con un médico.|의사와 이야기하는 게 제일 좋아.
¡Ánimo!|힘내!|¡Ánimo! Tú puedes.|힘내! 넌 할 수 있어.`,
  read: { title: '고민 상담 게시판의 답글', intro: '읽기 전에: 가상의 상담 글이에요. 강한 의무와 부드러운 권유를 구별해 보세요.', lines: `Querido lector:|독자님께.
Dices que no puedes concentrarte en el trabajo.|일에 집중이 안 된다고 하셨죠.
Primero, tienes que dormir siete horas como mínimo.|우선, 적어도 일곱 시간은 자야 해요.
También hay que comer a sus horas.|끼니도 제때 챙겨야 해요.
No debes trabajar con el celular al lado.|휴대폰을 옆에 두고 일하면 안 돼요.
Deberías descansar cinco minutos cada hora.|한 시간마다 5분씩 쉬는 게 좋아요.
Puedes volver a hacer algo divertido los fines de semana.|주말에는 다시 즐거운 일을 해 보세요.
Y deja de pensar que todo tiene que ser perfecto.|그리고 모든 게 완벽해야 한다는 생각은 그만두세요.
Si el problema sigue, lo mejor es pedir ayuda.|문제가 계속되면 도움을 청하는 게 제일 좋아요.
¡Mucho ánimo!|힘내세요!`, qs: `잠은 얼마나 자라고 하나요?|최소 일곱 시간|최대 일곱 시간|5분씩 자주|주말에 몰아서 >> siete horas como mínimo.
일할 때 하면 안 되는 것은?|휴대폰을 옆에 두기|5분 쉬기|제때 먹기|일찍 자기 >> No debes trabajar con el celular al lado.
문제가 계속되면?|도움을 청한다|일을 더 한다|잠을 줄인다|참는다 >> lo mejor es pedir ayuda.` },
  gate: { qs: `친구가 밤새워 공부하겠대요. "잠은 자야지."는?|Tienes que dormir.|Tienes dormir.|Tienes de que dormir.|Hay que duermes. >> tener que + 원형이에요.
누구에게나 해당하는 말: "시험 전에는 복습해야 해."는?|Hay que repasar antes del examen.|Hay repasar antes del examen.|Hay que repasas antes del examen.|Han que repasar antes del examen. >> 특정 주어 없이 hay que + 원형이에요.
"커피를 그렇게 많이 마시는 건 그만둬야 해."는?|Deberías dejar de tomar tanto café.|Deberías dejar tomar tanto café.|Deberías dejar a tomar tanto café.|Deberías de dejando tomar tanto café. >> dejar de + 원형이에요.
"계획을 다시 짜 보는 게 좋겠어."는?|Deberías volver a hacer el plan.|Deberías volver hacer el plan.|Deberías volver de hacer el plan.|Deberías vuelves a hacer el plan. >> '다시 하다'는 volver a + 원형이에요.
조언을 마치며 격려하는 말은?|¡Ánimo! Seguro que puedes.|¡Qué pena! No puedes.|Me da igual.|¡Feliz cumpleaños! >> ¡Ánimo!는 '힘내'예요.` },
});

U.fill('es', 'S2-09', {
  meet: { scene: '친구 집 부엌. 과카몰레 만드는 법을 배워요.', lines: `A: Quiero aprender a hacer tu guacamole. ¿Qué hago primero?|네 과카몰레 배우고 싶어. 뭐부터 해?
B: Primero, lávate las manos y ven aquí.|먼저 손 씻고 이리 와.
A: Ya está. ¿Y ahora?|됐어. 이제?
B: Corta los aguacates por la mitad y saca la pulpa.|아보카도를 반으로 잘라서 속을 파내.
A: ¿Así?|이렇게?
B: Muy bien. Ponla en el bol y aplástala con un tenedor.|잘했어. 그릇에 담고 포크로 으깨.
A: ¿Qué más lleva?|또 뭐가 들어가?
B: Pica media cebolla y un tomate. Después añade jugo de limón.|양파 반 개랑 토마토 하나를 다져. 그다음 라임즙을 넣어.
A: ¿Y la sal?|소금은?
B: Echa un poco, mezcla todo y pruébalo.|조금 넣고 다 섞은 다음 맛을 봐.` },
  gate: { qs: `새 동료에게: "먼저 여기에 물을 넣어."는?|Primero, pon agua aquí.|Primero, pone agua aquí tú.|Primero, pongas agua aquí.|Primero, poner agua aquí tú. >> poner의 tú 명령형은 pon이에요.
"컵을 여기 놓고 버튼을 눌러."는?|Coloca la taza aquí y pulsa el botón.|Colocas la taza aquí y pulsar el botón.|Coloque la taza aquí y pulses el botón.|Colocar la taza aquí y pulsa el botón tú. >> 규칙 -ar 동사의 tú 명령형은 -a로 끝나요.
"이리 와, 잘 봐."는?|Ven aquí y mira bien.|Vien aquí y mira bien.|Vienes aquí y mirar bien.|Ve aquí y mire bien. >> venir의 tú 명령형은 ven이에요.
"캡슐을 집어서 그 안에 넣어."는?|Toma la cápsula y métela dentro.|Toma la cápsula y la mete dentro tú.|Toma la cápsula y mételo dentro.|Toma la cápsula y la meter dentro. >> 긍정 명령에서 대명사는 뒤에 붙고, cápsula는 여성이라 la예요.
"조심해, 그리고 잠깐 기다려."는?|Ten cuidado y espera un momento.|Tiene cuidado y esperar un momento.|Tienes cuidado y espere un momento.|Tene cuidado y espera un momento. >> tener의 tú 명령형은 ten이에요.` },
});

U.fill('es', 'S2-10', {
  meet: { scene: '사무실. 팀장과 팀원이 보고서 일정을 조율해요.', lines: `A: ¿Para cuándo necesitas el informe?|보고서가 언제까지 필요해?
B: Para el lunes, si es posible.|가능하면 월요일까지요.
A: El lunes por la mañana salgo para Monterrey.|월요일 아침에 나는 몬테레이로 떠나.
B: ¿Por cuánto tiempo?|얼마 동안이요?
A: Por tres días. Voy para una reunión con un cliente.|사흘. 고객 회의하러 가.
B: Entonces, ¿me lo puedes mandar por correo el viernes?|그럼 금요일에 메일로 보내 주실 수 있어요?
A: Sí, el viernes por la tarde. ¿Es para la directora?|응, 금요일 오후에. 이사님께 드릴 거야?
B: Sí, es para ella. Gracias por la ayuda.|네, 이사님 거예요. 도와주셔서 감사해요.` },
  vocab: `el informe|보고서|Tengo que terminar el informe.|보고서를 끝내야 해요.
el plazo|기한|El plazo termina hoy.|기한이 오늘까지예요.
la fecha límite|마감일|¿Cuál es la fecha límite?|마감일이 언제예요?
entregar a tiempo|제때 제출하다|Siempre entrego a tiempo.|저는 늘 제때 제출해요.
aplazar|미루다|Vamos a aplazar la reunión.|회의를 미룹시다.
adelantar|앞당기다|Han adelantado el vuelo.|항공편이 앞당겨졌어요.
el cambio de planes|계획 변경|Hay un cambio de planes.|계획이 바뀌었어요.
la obra|공사|La calle está cerrada por obras.|길이 공사 때문에 막혔어요.
el atasco|교통 체증|Llegué tarde por el atasco.|체증 때문에 늦었어요.
cambiar A por B|A를 B로 바꾸다|Cambié el tren por el avión.|기차를 비행기로 바꿨어요.
pasar por|…에 들르다, 거쳐 가다|Paso por tu oficina a las tres.|3시에 네 사무실에 들를게.
por si acaso|혹시 모르니|Llévalo por si acaso.|혹시 모르니 가져가.
por ahora|지금으로서는|Por ahora no hay cambios.|지금으로서는 변동이 없어요.
para entonces|그때까지는|Para entonces ya estaré libre.|그때쯤이면 시간이 날 거예요.
por supuesto|물론이죠|¿Me ayudas? — Por supuesto.|도와줄래? 물론이지.`,
  listen: { scene: '행사 담당자가 참가자에게 남긴 음성 메시지(가상)', lines: `Hola, le llamo de la oficina de la conferencia.|안녕하세요, 학회 사무국에서 전화드려요.
Hay un cambio en el horario para el viernes.|금요일 일정에 변경이 있어요.
Por las obras en el centro, vamos a usar otro hotel.|시내 공사 때문에 다른 호텔을 쓰게 됐어요.
El autobús sale para el hotel Sol a las ocho.|버스는 8시에 솔 호텔로 출발해요.
Para llegar a tiempo, esté en la entrada a las siete y cuarenta.|제시간에 도착하시도록 7시 40분에 입구에 계세요.
El autobús pasa por la estación central.|버스는 중앙역을 지나가요.
Tiene que mandar su presentación para el miércoles.|발표 자료는 수요일까지 보내셔야 해요.
Puede mandarla por correo.|메일로 보내시면 돼요.
La comida es gratis para los ponentes.|발표자는 식사가 무료예요.
Gracias por su atención.|들어 주셔서 감사합니다.`, qs: `호텔을 바꾼 이유는?|시내 공사|예약 착오|호텔 만실|비용 >> Por las obras en el centro.
발표 자료 마감은?|수요일|금요일|월요일|오늘 >> para el miércoles.
버스가 지나가는 곳은?|중앙역|공항|학회 사무국|시장 >> pasa por la estación central.` },
  read: { title: '일정 변경 안내 메일', intro: '읽기 전에: 가상의 메일이에요. para와 por에 표시하고 각각 목적·기한·이유 중 무엇인지 생각해 보세요.', lines: `Querido equipo:|팀 여러분께.
Les escribo para informar de un cambio de planes.|계획 변경을 알려 드리려고 씁니다.
La visita a la fábrica ya no es el jueves.|공장 방문은 이제 목요일이 아니에요.
La pasamos para el lunes que viene.|다음 주 월요일로 옮깁니다.
El cambio es por la huelga de trenes.|기차 파업 때문에 바꾸는 거예요.
Vamos a viajar en autobús, no en tren.|기차가 아니라 버스로 이동해요.
Salimos para Puebla a las siete de la mañana.|아침 7시에 푸에블라로 출발해요.
Para las comidas, cada persona recibe trescientos pesos.|식비로 1인당 300페소를 드려요.
Por favor, confirmen por mensaje antes del viernes.|금요일 전에 메시지로 확인해 주세요.
Gracias por su comprensión.|양해해 주셔서 감사합니다.`, qs: `방문일은 언제로 바뀌었나요?|다음 주 월요일|이번 주 목요일|금요일|변함없음 >> La pasamos para el lunes que viene.
변경 이유는?|기차 파업|버스 고장|공장 공사|날씨 >> por la huelga de trenes.
확인은 어떻게 하나요?|메시지로|직접 방문해서|전화로|팩스로 >> confirmen por mensaje.` },
  gate: { qs: `여행사에서: "금요일에 부산으로 떠나요."는?|Salgo para Busan el viernes.|Salgo por Busan el viernes.|Salgo de para Busan el viernes.|Salgo en Busan para viernes. >> 목적지는 para예요.
"태풍 때문에 비행기를 바꿔야 해요."는?|Tengo que cambiar el vuelo por el tifón.|Tengo que cambiar el vuelo para el tifón.|Tengo que cambiar el vuelo porque el tifón.|Tengo que cambiar el vuelo de por tifón. >> 원인은 por, porque 뒤에는 동사가 있는 절이 와요.
"월요일까지는 도착해야 해요."는?|Tengo que llegar para el lunes.|Tengo que llegar por el lunes.|Tengo que llegar a lunes.|Tengo que llegar en el lunes. >> 기한은 para예요.
"아침에 기차로 가고 싶어요."는?|Quiero ir en tren por la mañana.|Quiero ir en tren para la mañana.|Quiero ir por tren en la mañana para.|Quiero ir a tren por mañana. >> 하루의 때는 por la mañana(중남미에서는 en la mañana도 써요), 타고 가는 것은 en tren이에요.
"이 표는 제 어머니 거예요."는?|Este boleto es para mi madre.|Este boleto es por mi madre.|Este boleto está para mi madre es.|Este boleto es a mi madre para. >> 받는 사람은 para예요. 스페인에서는 boleto 대신 billete라고 해요.` },
});

U.fill('es', 'S2-11', {
  meet: { scene: '라디오 프로그램. 진행자가 청취자에게 10년 뒤의 생활을 물어요.', lines: `A: ¿Cómo será tu vida dentro de diez años?|10년 뒤 당신의 삶은 어떨까요?
B: Creo que viviré en una ciudad más pequeña.|더 작은 도시에 살 것 같아요.
A: ¿Y el trabajo? ¿Trabajarás en casa?|일은요? 집에서 일할까요?
B: Sí, muchos trabajaremos desde casa.|네, 우리 중 많은 사람이 집에서 일할 거예요.
A: ¿Habrá coches sin conductor?|운전자 없는 차가 생길까요?
B: Seguro. Habrá muchos y podremos dormir en el viaje.|분명히요. 많아져서 가는 동안 잘 수 있을 거예요.
A: ¿Qué harás con tanto tiempo libre?|그 많은 자유 시간에 뭘 할 거예요?
B: Saldré a caminar y por fin tendré un huerto.|산책을 나가고 드디어 텃밭을 가질 거예요.
A: Ya veremos. ¡Suerte!|두고 보죠. 행운을 빌어요!` },
  vocab: `el futuro|미래|¿Cómo será el futuro?|미래는 어떨까요?
la predicción|예측|Es solo una predicción.|예측일 뿐이에요.
la tecnología|기술|La tecnología cambiará mucho.|기술은 많이 달라질 거예요.
el robot|로봇|Los robots limpiarán las casas.|로봇이 집을 청소할 거예요.
la energía solar|태양 에너지|Usaremos más energía solar.|태양 에너지를 더 쓸 거예요.
el huerto|텃밭|Tendré un huerto.|텃밭을 가질 거예요.
mejorar|나아지다, 개선하다|El transporte mejorará.|교통이 나아질 거예요.
empeorar|나빠지다|El tráfico no empeorará.|교통 체증은 더 나빠지지 않을 거예요.
reemplazar|대체하다|Las máquinas no nos reemplazarán.|기계가 우리를 대체하지는 않을 거예요.
el año que viene|내년|El año que viene me mudaré.|내년에 이사할 거예요.
en el futuro|앞으로|En el futuro habrá más robots.|앞으로 로봇이 더 많아질 거예요.
cumplir un propósito|다짐을 지키다|Este año cumpliré mis propósitos.|올해는 다짐을 지킬 거예요.
hacer ejercicio|운동하다|Haré más ejercicio.|운동을 더 할 거예요.
seguro que|분명히 …할 것이다|Seguro que todo irá bien.|분명히 다 잘될 거예요.
ya veremos|두고 보자|¿Iremos? — Ya veremos.|갈까? 두고 보자.`,
  read: { title: '2040년의 도시', intro: '읽기 전에: 가상의 예측 기사예요. 불규칙 미래형을 찾아 원형을 적어 보세요.', lines: `¿Cómo será nuestra ciudad en 2040?|2040년 우리 도시는 어떤 모습일까요?
Habrá menos coches en el centro.|도심에는 차가 줄어들 거예요.
La gente podrá ir a todas partes en bicicleta.|사람들은 자전거로 어디든 갈 수 있을 거예요.
Muchos edificios tendrán jardines en el techo.|많은 건물이 옥상 정원을 갖게 될 거예요.
Los autobuses funcionarán con electricidad.|버스는 전기로 다닐 거예요.
No saldremos de casa para hacer trámites.|행정 일을 보러 집을 나서지 않게 될 거예요.
Algunos trabajos desaparecerán y aparecerán otros nuevos.|어떤 직업은 사라지고 새 직업이 생길 거예요.
Las personas mayores serán más numerosas.|노인 인구가 더 많아질 거예요.
Por eso, haremos calles más cómodas para todos.|그래서 모두에게 더 편한 길을 만들 거예요.
El cambio no vendrá solo: tendremos que decidir juntos.|변화는 저절로 오지 않아요. 함께 결정해야 할 거예요.`, qs: `도심에서 줄어드는 것은?|자동차|자전거|정원|건물 >> menos coches.
옥상에 생길 것은?|정원|주차장|발전소|식당 >> jardines en el techo.
마지막 문장의 뜻은?|변화는 함께 결정해야 한다|변화는 저절로 온다|변화는 없을 것이다|한 사람이 결정할 것이다 >> tendremos que decidir juntos.` },
  gate: { qs: `신년 모임에서: "올해는 매일 운동하겠습니다."는?|Este año haré ejercicio todos los días.|Este año haceré ejercicio todos los días.|Este año hará ejercicio todos los días yo.|Este año hice ejercicio todos los días mañana. >> hacer의 미래 어간은 har-예요.
"좋은 기회가 많이 있을 거예요."는?|Habrá muchas oportunidades.|Habrán muchas oportunidades.|Haberá muchas oportunidades.|Hará muchas oportunidades. >> hay의 미래는 habrá 한 모양이에요.
"우리는 더 자주 만날 수 있을 거예요."는?|Podremos vernos más a menudo.|Poderemos vernos más a menudo.|Puedremos vernos más a menudo.|Podremos nos ver más a menudo. >> poder의 미래 어간은 podr-예요.
"내년에는 여행을 가려고 해요(이미 정한 계획)."는?|El año que viene voy a viajar.|El año que viene voy viajar.|El año que viene iré a viajado.|El año que viene fui a viajar. >> 정해 둔 계획은 ir a + 원형이 자연스러워요.
동료: "¿Vendrás a la próxima reunión?" 알맞은 대답은?|Sí, vendré sin falta.|Sí, veniré sin falta.|Sí, vendrá sin falta yo.|Sí, vine sin falta mañana. >> venir의 미래는 vendré예요.` },
});

U.fill('es', 'S2-12', {
  meet: { scene: '새로 이사 온 공동 주택. 관리인에게 이용 규칙을 물어요.', lines: `A: Bienvenida al edificio. ¿Tiene alguna pregunta sobre las normas?|입주를 환영해요. 규칙에 대해 궁금한 게 있나요?
B: Sí. ¿Se puede tener mascotas?|네. 반려동물을 키울 수 있나요?
A: Sí, se permiten perros y gatos.|네, 개와 고양이는 허용돼요.
B: ¿Dónde se deja la basura?|쓰레기는 어디에 버려요?
A: Se saca al patio entre las ocho y las diez de la noche.|밤 8시에서 10시 사이에 마당에 내놔요.
B: ¿Se separa el vidrio?|유리는 분리하나요?
A: Claro. El vidrio y el papel se ponen en contenedores distintos.|그럼요. 유리와 종이는 다른 수거함에 넣어요.
B: ¿Y las fiestas?|파티는요?
A: No se permite hacer ruido después de las once.|11시 이후에는 소음을 내면 안 돼요.
B: Entendido. Aquí se duerme temprano, entonces.|알겠어요. 그럼 여기서는 일찍 자는군요.` },
  vocab: `la norma|규칙|Hay normas en el edificio.|건물에 규칙이 있어요.
el portero / la portera|관리인, 수위|La portera vive en la planta baja.|관리인은 1층에 살아요.
el vecino de arriba|윗집 사람|El vecino de arriba toca el piano.|윗집 사람이 피아노를 쳐요.
la mascota|반려동물|No tengo mascota.|반려동물이 없어요.
la basura|쓰레기|Hay que sacar la basura.|쓰레기를 내놔야 해요.
el vidrio|유리|El vidrio va aquí.|유리는 여기에 넣어요.
el ascensor|승강기|El ascensor no funciona.|승강기가 고장이에요.
la azotea|옥상|Se puede subir a la azotea.|옥상에 올라갈 수 있어요.
fumar|담배를 피우다|Aquí no se fuma.|여기서는 담배를 안 피워요.
aparcar|주차하다|No se puede aparcar en la entrada.|입구에는 주차할 수 없어요. 중남미에서는 estacionar도 써요.
el silencio|정숙, 조용함|Se ruega silencio.|정숙해 주시기 바랍니다.
Se prohíbe …|…를 금지합니다|Se prohíbe fumar.|흡연 금지입니다.
Se ruega …|…해 주시기 바랍니다|Se ruega cerrar la puerta.|문을 닫아 주시기 바랍니다.
está prohibido|금지되어 있다|Está prohibido entrar.|출입이 금지되어 있어요.
hacer ruido|시끄럽게 하다|Por la noche no se puede hacer ruido.|밤에는 시끄럽게 하면 안 돼요.`,
  read: { title: '수영장 이용 안내', intro: '읽기 전에: 가상의 안내문이에요. se 뒤 동사가 단수인지 복수인지 살펴보세요.', lines: `Normas de la piscina municipal.|시립 수영장 이용 규칙.
La piscina se abre a las nueve y se cierra a las ocho.|수영장은 9시에 열고 8시에 닫습니다.
Los lunes no se puede entrar porque se limpia el agua.|월요일에는 물을 청소하므로 들어올 수 없습니다.
Las entradas se venden en la puerta.|입장권은 입구에서 팝니다.
Se recomienda usar gorro.|수영모 착용을 권장합니다.
Antes de entrar en el agua, se toma una ducha.|물에 들어가기 전에 샤워를 합니다.
No se permiten comidas ni bebidas cerca del agua.|물 가까이에서는 음식과 음료가 허용되지 않습니다.
No se admiten perros.|개는 입장할 수 없습니다.
Los niños pequeños no pueden entrar solos.|어린아이는 혼자 들어올 수 없습니다.
Se ruega respetar al socorrista.|안전 요원의 말을 따라 주시기 바랍니다.`, qs: `월요일에 들어갈 수 없는 이유는?|물 청소|공휴일|수리 공사|안전 요원 휴무 >> porque se limpia el agua.
입장권은 어디서 파나요?|입구|인터넷|시청|매점 >> en la puerta.
허용되지 않는 것은?|물가에서 음료 마시기|수영모 쓰기|샤워하기|보호자와 온 아이 >> No se permiten comidas ni bebidas.` },
  gate: { qs: `외국인 친구에게: "한국에서는 먹기 전에 어른을 기다려."(일반적인 규칙)|En Corea se espera a los mayores antes de comer.|En Corea se esperan a los mayores antes de comer.|En Corea espera se a los mayores antes de comer.|En Corea se espero a los mayores antes de comer. >> 일반 규칙은 se + 3인칭이에요. 사람 앞에 a가 붙으면 동사는 단수예요.
"밥그릇은 들고 먹지 않아."는?|El cuenco de arroz no se levanta.|El cuenco de arroz no se levantan.|El cuenco de arroz se no levanta.|No el cuenco de arroz se levantas. >> 주어가 단수라 levanta이고 no는 se 앞이에요.
"반찬은 함께 나눠 먹어."는?|Los platos pequeños se comparten.|Los platos pequeños se comparte.|Los platos pequeños se compartimos.|Se compartir los platos pequeños. >> 주어가 복수라 comparten이에요.
"밥에 젓가락을 꽂으면 안 돼."는?|No se deben clavar los palillos en el arroz.|No se deben clavan los palillos en el arroz.|No se debe de clavando los palillos en el arroz.|Se no deben clavar los palillos en el arroz. >> se deben + 원형, 복수 palillos에 맞춰요.
친구: "¿Se puede usar cuchara para el arroz?" 알맞은 대답은?|Sí, en Corea se puede y es normal.|Sí, en Corea se pueden y es normal.|Sí, en Corea puede se es normal.|No sé puedo usar cuchara en arroz. >> ¿Se puede…?에는 se puede로 답해요.` },
});

U.fill('es', 'S2-13', {
  listen: { scene: '공항 안내 방송과 창구 대화(가상)', lines: `Atención, señores pasajeros del vuelo 372 con destino a Lima.|리마행 372편 승객 여러분께 알립니다.
Por la niebla, el vuelo está cancelado.|안개 때문에 항공편이 결항됐습니다.
Pasen por el mostrador número ocho.|8번 창구로 와 주십시오.
A: Buenas noches. Mi vuelo a Lima está cancelado.|안녕하세요. 제 리마행이 결항됐어요.
B: Sí, lo siento. Hay otro vuelo mañana a las siete y media.|네, 죄송합니다. 내일 7시 반에 다른 항공편이 있어요.
A: ¿Y dónde voy a dormir esta noche?|그럼 오늘 밤은 어디서 자죠?
B: La compañía le ofrece una habitación en el hotel del aeropuerto.|항공사에서 공항 호텔 객실을 제공해요.
B: La cena y el desayuno están incluidos.|저녁과 아침이 포함돼 있어요.
A: ¿Tengo que recoger mi maleta?|가방은 찾아야 하나요?
B: No, su maleta va directamente al nuevo vuelo.|아니요, 가방은 새 항공편으로 바로 갑니다.`, qs: `결항 이유는?|안개|폭설|기체 고장|파업 >> Por la niebla.
대체 항공편은 언제인가요?|내일 7시 30분|오늘 밤 8시|내일 8시|모레 7시 >> mañana a las siete y media.
가방은 어떻게 되나요?|새 항공편으로 바로 간다|직접 찾아야 한다|호텔로 배달된다|창구에 맡긴다 >> va directamente al nuevo vuelo.` },
  read: { title: '호텔 이용 후기와 답변', intro: '읽기 전에: 가상의 후기예요. 어떤 문제가 있었고 어떻게 해결됐는지 찾아보세요.', lines: `Llegamos al hotel a las once de la noche.|밤 11시에 호텔에 도착했어요.
Teníamos una reserva, pero no la encontraban.|예약을 했는데 찾지 못하더라고요.
Enseñé el correo de confirmación y por fin apareció.|확인 메일을 보여 주니 드디어 나왔어요.
La habitación olía a tabaco y la ducha no funcionaba.|방에서 담배 냄새가 났고 샤워기가 고장이었어요.
Pedí otra habitación y nos la dieron enseguida.|다른 방을 달라고 하니 바로 줬어요.
La segunda era tranquila y muy limpia.|두 번째 방은 조용하고 아주 깨끗했어요.
El desayuno no estaba incluido, pero nos invitaron.|조식은 불포함이었지만 무료로 대접해 줬어요.
Respuesta del hotel: sentimos mucho las molestias.|호텔의 답변: 불편을 드려 대단히 죄송합니다.
Ya hemos reparado la ducha.|샤워기는 이미 수리했습니다.
Esperamos verles de nuevo.|다시 뵙기를 바랍니다.`, qs: `도착해서 처음 생긴 문제는?|예약을 찾지 못함|방이 없음|조식이 없음|가방 분실 >> no la encontraban.
방을 바꾼 이유는?|담배 냄새와 고장 난 샤워기|소음|좁아서|가격 >> olía a tabaco y la ducha no funcionaba.
호텔이 이미 한 일은?|샤워기 수리|환불|담당자 교체|조식 가격 인하 >> Ya hemos reparado la ducha.` },
  gate: { qs: `결항 창구에서: "대체 항공편이 있나요?"는?|¿Hay otro vuelo disponible?|¿Está otro vuelo disponible hay?|¿Es otro vuelo hay disponible?|¿Tiene hay otro vuelo? >> 있는지 물을 때는 hay예요.
"오늘 밤 안에 리마에 가야 해요."는?|Tengo que llegar a Lima esta noche.|Tengo llegar a Lima esta noche.|Tengo que llego a Lima esta noche.|Tengo que llegar en Lima a esta noche. >> tener que + 원형, 도착지는 a예요.
"숙소를 제공해 주실 수 있나요?"(정중히)|¿Podría ofrecernos alojamiento?|¿Podría nos ofrecer alojamiento?|¿Puede ofrecemos alojamiento?|¿Podría ofrecer a nos alojamiento? >> 대명사는 원형 뒤에 붙여요.
"내 가방이 안 나왔어요."는?|Mi maleta no ha llegado.|Mi maleta no es llegado.|Mi maleta no ha llegada.|No mi maleta ha llegar. >> haber + llegado이고 분사는 바뀌지 않아요.
직원: "El vuelo tiene un retraso de tres horas." 뜻은?|항공편이 세 시간 지연돼요|항공편이 3시에 떠나요|항공편이 결항됐어요|세 시간 전에 떠났어요 >> retraso는 지연이에요.` },
});

U.fill('es', 'S2-14', {
  gate: { qs: `동료: "El sábado hago una fiesta en mi casa nueva. ¿Vienes?" 조건을 달아 수락하면?|Sí, me encantaría, pero llego un poco tarde.|No, me encantaría llegar tarde nunca.|Sí, no puedo ir de ninguna manera.|Gracias, ¿qué hora fue ayer? >> me encantaría로 받고 pero로 조건을 달아요.
"몇 시까지 가면 돼?"는?|¿A qué hora tengo que llegar?|¿Qué hora tienes llegar?|¿A qué hora es llegado?|¿Cuál hora debo de llegando? >> a qué hora로 시각을 물어요.
"뭐 좀 가져갈까?"는?|¿Llevo algo?|¿Traigo de nada?|¿Me llevas a casa?|¿Qué llevaste ayer? >> 상대의 집으로 가져가는 것은 llevar예요.
동료: "No hace falta, pero si quieres, trae algo de beber." 뜻은?|꼭 그럴 필요는 없지만 원하면 마실 것을 가져와|반드시 마실 것을 가져와|아무것도 가져오면 안 돼|마실 것은 준비돼 있으니 음식을 가져와 >> no hace falta는 '그럴 필요 없어'예요.
못 가게 됐을 때 알맞은 메시지는?|Lo siento, al final no puedo ir. ¿Quedamos otro día?|No voy. Adiós.|Lo siento, fui mañana.|Me alegro de no ir. >> 사과하고 다른 날을 제안하면 자연스러워요.` },
});

U.fill('es', 'S2-15', {
  meet: { scene: '인터넷 회사 고객 센터에 전화해 항의해요.', lines: `A: Atención al cliente, dígame.|고객 센터입니다, 말씀하세요.
B: Mire, desde el lunes no funciona nada.|저기요, 월요일부터 아무것도 안 돼요.
A: ¿No ha ido ningún técnico?|기사가 아무도 안 갔나요?
B: No, no ha venido nadie y nadie me ha llamado.|네, 아무도 안 왔고 전화한 사람도 없어요.
A: ¿Ha reiniciado el aparato?|기기를 다시 켜 보셨어요?
B: Sí, tres veces, y tampoco funciona.|네, 세 번이요. 그래도 안 돼요.
B: Nunca he tenido un problema tan largo.|이렇게 오래가는 문제는 처음이에요.
A: Lo siento mucho. Mañana mismo va un técnico.|정말 죄송합니다. 바로 내일 기사가 갑니다.
B: Y no quiero pagar estos días.|그리고 이 기간 요금은 내고 싶지 않아요.
A: No se preocupe, no le vamos a cobrar nada.|걱정 마세요, 아무것도 청구하지 않겠습니다.` },
  vocab: `la queja|불만, 항의|Quiero presentar una queja.|불만을 접수하고 싶어요.
el técnico / la técnica|수리 기사|El técnico viene mañana.|기사님이 내일 와요.
la avería|고장|Hay una avería en la red.|통신망에 고장이 있어요.
el aparato|기기|El aparato no se enciende.|기기가 켜지지 않아요.
reiniciar|다시 켜다|Hay que reiniciar el aparato.|기기를 다시 켜야 해요.
el reembolso|환불|Quiero un reembolso.|환불해 주세요.
el encargado / la encargada|담당자, 책임자|Quiero hablar con el encargado.|책임자와 이야기하고 싶어요.
solucionar|해결하다|Todavía no lo han solucionado.|아직 해결해 주지 않았어요.
cobrar de más|요금을 더 받다|Me han cobrado de más.|요금을 더 받았어요.
ningún / ninguna|어떤 …도 (아닌)|No tengo ninguna respuesta.|아무 답도 못 받았어요.
ni … ni|…도 …도 아닌|No hay ni teléfono ni internet.|전화도 인터넷도 안 돼요.
para nada|전혀|No me gusta para nada.|전혀 마음에 들지 않아요.
de ninguna manera|절대로 안 돼|No voy a pagar, de ninguna manera.|절대로 돈 못 내요.
No puede ser.|이럴 수는 없어요.|¿Otra vez? No puede ser.|또요? 말도 안 돼요.`,
  read: { title: '불만 접수 메일', intro: '읽기 전에: 가상의 메일이에요. 부정어에 모두 표시하고, 마지막에 무엇을 요구하는지 찾아보세요.', lines: `Estimados señores:|담당자분들께.
El 3 de mayo compré una lavadora en su tienda.|5월 3일에 귀사 매장에서 세탁기를 샀습니다.
Todavía no la he podido usar ni una sola vez.|아직 단 한 번도 쓰지 못했습니다.
No entra agua y no funciona ningún programa.|물이 들어오지 않고 어떤 코스도 작동하지 않습니다.
He llamado cuatro veces, pero nadie me ha ayudado.|네 번 전화했지만 아무도 도와주지 않았습니다.
Me prometieron una visita y no vino nadie.|방문을 약속해 놓고 아무도 오지 않았습니다.
Tampoco he recibido ningún mensaje.|메시지 한 통도 받지 못했습니다.
Nunca he tenido una experiencia así.|이런 경험은 처음입니다.
Ya no quiero la reparación.|이제 수리는 원하지 않습니다.
Quiero una lavadora nueva o un reembolso completo.|새 세탁기나 전액 환불을 원합니다.
Atentamente, Minho Lee.|이민호 올림.`, qs: `세탁기의 문제는?|물이 안 들어온다|소음이 심하다|문이 깨졌다|배달이 안 됐다 >> No entra agua.
전화 결과는?|아무도 도와주지 않았다|기사가 다녀갔다|환불을 받았다|새 제품을 받았다 >> nadie me ha ayudado.
글쓴이가 요구하는 것은?|새 제품이나 전액 환불|수리|할인권|사과 전화 >> Ya no quiero la reparación.` },
  gate: { qs: `식당에서: "한 시간째 기다리는데 아무것도 안 나왔어요."는?|Llevamos una hora esperando y no ha llegado nada.|Llevamos una hora esperando y ha no llegado nada.|Llevamos una hora esperando y no ha llegado algo ninguno.|Llevamos una hora esperando y nada no ha llegado. >> no … nada로 감싸요.
"아무도 주문을 확인해 주지 않았어요."는?|Nadie ha confirmado el pedido.|Nadie no ha confirmado el pedido.|No ha confirmado alguien el pedido.|Ha nadie confirmado el pedido. >> nadie가 동사 앞이면 no를 쓰지 않아요.
"음료도 아직 안 왔어요."는?|Las bebidas tampoco han llegado todavía.|Las bebidas también no han llegado ya.|Las bebidas tampoco no han llegado todavía.|Las bebidas no han llegado ya tampoco no. >> '…도 아니다'는 tampoco예요.
계산서에 시키지 않은 것이 있어요. 정중한 말은?|Perdone, creo que hay un error: no hemos pedido ningún postre.|Oiga, usted nunca sabe nada.|Perdone, no hemos pedido alguno postre no.|No pago nada de nada, adiós. >> 사과의 말로 시작하고 ningún + 남성 단수를 써요.
직원: "¿Desean algo más?" 더 필요 없을 때는?|No, nada más, gracias.|Sí, no quiero nunca.|No, algo más, gracias.|No, nadie más plato. >> nada más는 '더는 없어요'예요.` },
});

U.fill('es', 'S2-16', {
  meet: { scene: '여행 온 방문객이 현지 친구에게 갈 만한 곳을 물어요.', lines: `A: ¿Me recomiendas algún sitio de tu ciudad?|네 도시에서 추천할 곳 있어?
B: Claro. Hay un mercado donde venden comida de toda la región.|그럼. 지역 음식을 다 파는 시장이 있어.
A: ¿Qué es lo que más te gusta allí?|거기서 뭐가 제일 좋아?
B: Lo que más me gusta es una señora que hace unas quesadillas increíbles.|제일 좋은 건 케사디야를 기막히게 만드는 아주머니야.
A: ¿Y para pasear?|산책할 곳은?
B: El barrio donde crecí. Tiene casas que son muy antiguas.|내가 자란 동네. 아주 오래된 집들이 있어.
A: ¿Hay alguna plaza bonita?|예쁜 광장도 있어?
B: Sí, la plaza que está junto a la catedral.|응, 대성당 옆에 있는 광장.
A: ¿Es la que sale en tu foto?|네 사진에 나온 게 거기야?
B: Exacto. Allí conocí al amigo con el que viajo siempre.|맞아. 늘 같이 여행하는 친구를 거기서 만났어.` },
  vocab: `el sitio|장소|Es un sitio precioso.|정말 아름다운 곳이에요.
el barrio antiguo|구시가지|El barrio antiguo es muy bonito.|구시가지는 아주 예뻐요.
la plaza|광장|Quedamos en la plaza.|광장에서 만나요.
la catedral|대성당|La catedral que ves es del centro.|보이는 대성당은 시내의 거예요.
el mirador|전망대|Hay un mirador donde se ve todo.|다 보이는 전망대가 있어요.
el monumento|기념물|Es un monumento que todos conocen.|모두가 아는 기념물이에요.
la fuente|분수|La fuente que está en el centro es famosa.|가운데 있는 분수는 유명해요.
el paisaje|풍경|El paisaje que vimos era increíble.|우리가 본 풍경은 굉장했어요.
el ambiente|분위기|Me gusta el ambiente que hay.|그곳 분위기가 좋아요.
famoso por|…로 유명한|Es un pueblo famoso por su queso.|치즈로 유명한 마을이에요.
merecer la pena|그럴 만하다|Es un museo que merece la pena.|가 볼 만한 박물관이에요.
dar un paseo|산책하다|Damos un paseo por el río.|강가를 산책해요.
lo que más me gusta|내가 가장 좋아하는 것|Lo que más me gusta es la comida.|제일 좋은 건 음식이에요.
el/la de la foto|사진 속의 그 사람|El de la foto es mi tío.|사진 속 남자는 삼촌이에요.`,
  read: { title: '우리 도시를 소개합니다', intro: '읽기 전에: 가상의 도시 소개 글이에요. que와 donde가 무엇을 꾸미는지 화살표로 이어 보세요.', lines: `Vivo en una ciudad pequeña que está entre dos montañas.|저는 두 산 사이에 있는 작은 도시에 살아요.
El lugar que más visitan los turistas es la Plaza Mayor.|관광객이 가장 많이 가는 곳은 중앙 광장이에요.
Allí hay cafés donde se puede leer toda la tarde.|거기에는 오후 내내 책을 읽을 수 있는 카페들이 있어요.
La calle que sale de la plaza llega al río.|광장에서 뻗은 길은 강에 닿아요.
En el río hay un puente que tiene trescientos años.|강에는 300년 된 다리가 있어요.
El barrio donde vivo es muy tranquilo.|제가 사는 동네는 아주 조용해요.
Tengo una vecina que hace el mejor pan de la zona.|이 일대에서 빵을 가장 잘 굽는 이웃이 있어요.
Lo que más me gusta es la gente.|제가 가장 좋아하는 건 사람들이에요.
Es una ciudad que merece la pena visitar.|한번 와 볼 만한 도시예요.`, qs: `도시는 어디에 있나요?|두 산 사이|바닷가|강 하구|사막 >> entre dos montañas.
300년 된 것은?|다리|광장|카페|길 >> un puente que tiene trescientos años.
글쓴이가 가장 좋아하는 것은?|사람들|빵|강|카페 >> Lo que más me gusta es la gente.` },
  gate: { qs: `사진 맞히기: "빨간 모자를 쓴 여자"는?|la mujer que lleva un sombrero rojo|la mujer quien lleva un sombrero roja|la mujer donde lleva un sombrero rojo|la mujer que llevan un sombrero rojo >> 사람도 사물도 que로 이어요.
"우리가 저녁을 먹은 식당"은?|el restaurante donde cenamos|el restaurante que cenamos en|el restaurante donde que cenamos|el restaurante quien cenamos >> 장소는 donde예요.
"내가 어제 산 책을 들고 있는 남자"는?|el hombre que tiene el libro que compré ayer|el hombre que tiene el libro donde compré ayer|el hombre quien tiene el libro quien compré ayer|el hombre tiene que el libro compré que ayer >> 사람과 책을 각각 que절이 꾸며요.
두 문장 "Es un parque. En ese parque hay patos."를 하나로 하면?|Es un parque donde hay patos.|Es un parque que hay patos en.|Es un parque quien tiene patos.|Es un parque donde en hay patos. >> '거기에'는 donde가 맡아요.
"내가 말하는 건 그게 아니야."의 '내가 말하는 것'은?|lo que digo|que lo digo|el que digo eso lo|lo cual yo que digo >> 앞 명사 없이 '~하는 것'은 lo que예요.` },
});
