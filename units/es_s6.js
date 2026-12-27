// es S6 — 새로 쓴 부분 (need + gate)
U.fill('es', 'S6-01', {
  meet: { scene: '학술지 편집실. 편집자가 투고자와 함께 말투가 구어에 가까운 초고 단락을 다듬어요.', lines: `A: Aquí escribe: "Como la gente compra cada vez más por internet, las tiendas del centro están cerrando". ¿Lo dejaría así en una revista académica?|여기 "사람들이 인터넷으로 점점 더 많이 사니까 도심 가게들이 문을 닫고 있다"라고 쓰셨네요. 학술지에 이대로 두시겠어요?
B: Supongo que no. ¿"El aumento de las compras en línea ha provocado el cierre de comercios céntricos"?|아닐 것 같아요. "온라인 구매의 증가가 도심 상점의 폐업을 초래했다"는 어떨까요?
A: Mucho mejor. Dos nombres, "aumento" y "cierre", y la relación queda a la vista.|훨씬 낫네요. 명사 두 개, "증가"와 "폐업"으로 관계가 한눈에 보여요.
B: Pero "ha provocado" suena muy rotundo. No tenemos pruebas de que sea la única causa.|그런데 "초래했다"는 너무 단정적이에요. 그게 유일한 원인이라는 증거는 없거든요.
A: Entonces matice: "ha contribuido al cierre". La prudencia también es parte del estilo.|그럼 "폐업에 일조했다"로 누그러뜨리세요. 신중함도 문체의 일부예요.
B: Luego digo que "el ayuntamiento empezó un plan para ayudarlos".|그다음에는 "시청이 그들을 도우려는 계획을 시작했다"라고 했어요.
A: Ahí cabe "la puesta en marcha de un plan de apoyo". Y "empezó" desaparece.|거기엔 "지원 계획의 시행"이 들어갈 만해요. 그러면 "시작했다"는 사라지죠.
B: ¿No se vuelve pesado si todo son nombres?|전부 명사면 글이 무거워지지 않나요?
A: Claro que sí. Cabe señalar que un párrafo sin verbos fuertes se lee como un formulario.|물론이죠. 힘 있는 동사가 없는 단락은 서식처럼 읽힌다는 점도 지적해 둘 만해요.
B: Entendido: nominalizar lo que ya se ha dicho y conservar el verbo en lo nuevo.|알겠어요. 이미 말한 것은 명사화하고, 새 정보에는 동사를 남기라는 거죠.` },
  listen: { scene: '대학 글쓰기 강좌의 강의: 명사화와 접사', lines: `Hoy vamos a ver por qué los textos académicos prefieren el nombre al verbo.|오늘은 학술 글이 왜 동사보다 명사를 선호하는지 보겠습니다.
Comparen: "los precios suben y eso preocupa" frente a "la subida de los precios resulta preocupante".|"물가가 올라서 걱정이다"와 "물가 상승은 우려스럽다"를 비교해 보세요.
La segunda oración convierte un hecho en un objeto del que se puede seguir hablando.|두 번째 문장은 사건을 계속 논할 수 있는 대상으로 바꿔 놓습니다.
Los sufijos les darán pistas: "-ción", "-miento" y "-aje" suelen indicar acción o resultado.|접미사가 단서가 됩니다. "-ción", "-miento", "-aje"는 대개 행위나 결과를 나타냅니다.
"-dad" y "-ez", en cambio, forman nombres de cualidad a partir de adjetivos: "brevedad", "rigidez".|반면 "-dad"와 "-ez"는 형용사에서 "간결함", "경직성" 같은 성질 명사를 만듭니다.
Si encuentran una palabra desconocida, como "desabastecimiento", no se asusten.|"desabastecimiento" 같은 모르는 낱말을 만나도 겁내지 마세요.
"Des-" niega, "abastecer" es proveer y "-miento" nombra el proceso: falta de suministro.|"des-"는 부정이고 "abastecer"는 공급하다, "-miento"는 과정을 가리키니 곧 공급 부족입니다.
Una advertencia: al nominalizar, a menudo desaparece quién hizo qué.|주의할 점이 하나 있습니다. 명사화하면 누가 무엇을 했는지가 사라지는 일이 많습니다.
"La reducción de la plantilla" suena neutro, pero alguien decidió despedir.|"인력 감축"은 중립적으로 들리지만, 누군가는 해고를 결정한 것입니다.`, qs: `강사가 말하는 명사화의 효과는?|사건을 계속 논의할 수 있는 대상으로 만든다|문장을 무조건 짧고 쉽게 만든다|필자의 감정을 더 생생하게 드러낸다|인과관계를 증명해 준다 >> convierte un hecho en un objeto del que se puede seguir hablando.
"desabastecimiento"의 뜻은?|공급 부족|과잉 생산|가격 인하|공급처 변경 >> des-(부정) + abastecer(공급) + -miento(과정)이에요.
형용사에서 성질 명사를 만드는 접미사로 든 것은?|-dad, -ez|-ción, -miento|-aje, -ción|des-, -miento >> "-dad" y "-ez" forman nombres de cualidad.
"la reducción de la plantilla"의 예로 경고한 것은?|행위의 주체가 가려질 수 있다|명사의 성을 틀리기 쉽다|구어처럼 들릴 수 있다|숫자가 부정확해진다 >> al nominalizar, a menudo desaparece quién hizo qué.` },
  gate: { qs: `인터뷰 녹취: "Cerraron la fábrica y mucha gente se quedó sin trabajo." 학술 요약문으로 가장 알맞은 것은?|El cierre de la fábrica supuso la pérdida de numerosos empleos.|La cerrada de la fábrica hizo que un montón de gente se quedara tirada.|El cerramiento de la fábrica supuso la perdición de muchos empleos.|Cerrando la fábrica, la gente pues se quedó sin trabajar. >> cierre(폐업), pérdida(상실)가 알맞은 명사예요. cerramiento는 울타리·가림벽, perdición은 파멸이에요.
녹취: "Desde que pusieron el autobús nuevo, los chicos faltan menos a clase."를 신중하게 옮기면?|Tras la puesta en marcha de la nueva línea de autobús, se ha observado una disminución del absentismo escolar.|La puesta en marcha del autobús demuestra que el transporte es la única causa del absentismo.|Desde la puesta del autobús nuevo, los chavales ya casi no hacen pellas.|La disminuición del autobús ha puesto en marcha a los alumnos. >> "…이후 감소가 관찰됐다"는 인과를 단정하지 않아요.
"우려할 만한 것은 표본이 작다는 점이다"를 여는 학술 표현은?|Cabe señalar que la muestra es reducida.|Ojo, que la muestra es chiquita.|Cabe de señalar que la muestra sea reducida.|Se señala cabe la muestra reducida. >> Cabe señalar que + 직설법이에요. de를 넣지 않아요.
"La inviabilidad del proyecto"의 뜻은?|그 사업이 실현 불가능함|그 사업의 눈에 띄지 않음|그 사업의 변동 없음|그 사업의 생존력 >> in-(부정) + viable(실행 가능한) + -idad예요.
명사화한 말로 앞 문장을 받는 것으로 알맞은 것은? "Los alquileres han subido un 20 %."|Este encarecimiento afecta sobre todo a los jóvenes.|Esta encarecida afecta sobre todo a los jóvenes.|Este encarecer afectan sobre todo a los jóvenes.|Esta carestía de subieron afecta a los jóvenes. >> 동사의 내용을 encarecimiento로 되받으면 글이 이어져요.` },
});

U.fill('es', 'S6-02', {
  meet: { scene: '시의회 토론 동아리. 주 4일 근무제를 두고 두 사람이 서로의 전제를 따져요.', lines: `A: Las empresas que probaron la semana de cuatro días ganaron en productividad. Los datos hablan por sí solos.|주 4일제를 시험한 회사들은 생산성이 올랐어요. 자료가 스스로 말해 주죠.
B: ¿Qué empresas? Si participaron solo las que quisieron, es probable que ya estuvieran preparadas.|어떤 회사들이죠? 원하는 곳만 참여했다면 이미 준비된 회사였을 가능성이 커요.
A: Puede que hubiera cierta selección, pero la mejora fue clara.|어느 정도 선별이 있었을 수는 있지만 개선은 분명했어요.
B: Clara en oficinas. De ahí no se sigue que un hospital vaya a funcionar igual.|사무직에서는 분명했죠. 그렇다고 병원도 똑같이 돌아갈 거라는 결론은 나오지 않아요.
A: Si bien es cierto que los turnos complican las cosas, con más personal se resolverían.|교대 근무가 일을 복잡하게 하는 건 사실이지만, 인력을 늘리면 해결될 거예요.
B: Entonces ya no hablamos de producir lo mismo en menos tiempo, sino de gastar más.|그럼 이제는 더 짧은 시간에 같은 양을 생산하는 얘기가 아니라 돈을 더 쓰는 얘기네요.
A: Gastar más hoy para evitar bajas por agotamiento mañana. Eso también es rentable.|내일의 번아웃 병가를 막으려고 오늘 더 쓰는 거죠. 그것도 수익이에요.
B: Ese sí es un argumento. Pero tendrá que demostrar que las bajas disminuyen.|그건 제대로 된 논거네요. 하지만 병가가 준다는 걸 입증해야 할 거예요.
A: Concedido. Propongo, pues, un ensayo de un año en dos sectores distintos.|인정해요. 그러니 서로 다른 두 업종에서 1년간 시범 실시를 제안할게요.
B: Con un grupo de comparación, y yo mismo lo apoyo.|비교 집단을 둔다면 저도 지지하죠.` },
  listen: { scene: '토론 기술 팟캐스트: 반박의 순서(가상의 예)', lines: `Refutar no consiste en decir "no" más fuerte.|반박은 "아니요"를 더 크게 말하는 것이 아닙니다.
Lo primero es resumir la tesis ajena de modo que su autor la reconozca.|첫째는 상대의 주장을 당사자가 "맞다"고 할 만큼 요약하는 것입니다.
Quien caricaturiza al adversario solo convence a los que ya estaban convencidos.|상대를 희화화하는 사람은 이미 설득된 사람만 설득합니다.
Lo segundo es buscar el supuesto escondido.|둘째는 숨은 전제를 찾는 것입니다.
Tomemos esta frase: "Desde que se instalaron cámaras, bajaron los robos; luego las cámaras funcionan".|이 문장을 봅시다. "카메라를 설치한 뒤 절도가 줄었다. 그러니 카메라는 효과가 있다."
El supuesto es que nada más cambió en ese periodo.|전제는 그 기간에 다른 것은 아무것도 바뀌지 않았다는 것입니다.
Si además se duplicaron las patrullas, la conclusión se tambalea.|그사이 순찰도 두 배로 늘었다면 결론은 흔들립니다.
Lo tercero, y aquí muchos fallan, es conceder lo que sea justo conceder.|셋째, 여기서 많이들 실패하는데, 인정할 만한 것은 인정하는 것입니다.
Admitir un punto menor no debilita su postura; al contrario, le da crédito.|작은 쟁점 하나를 인정한다고 입장이 약해지지 않습니다. 오히려 신뢰를 줍니다.
Por último, ofrezcan una explicación alternativa: derribar sin proponer deja al público con las manos vacías.|끝으로 대안 설명을 내놓으세요. 무너뜨리기만 하고 제안이 없으면 청중은 빈손이 됩니다.`, qs: `첫 단계에서 요약의 기준은?|주장한 사람이 자기 주장이라고 인정할 수 있게|약점이 가장 잘 드러나게|최대한 짧게 과장해서|내 편이 좋아하도록 >> de modo que su autor la reconozca.
카메라 예시의 숨은 전제는?|그 기간에 다른 조건은 변하지 않았다|카메라는 비싸다|절도는 늘 일어난다|순찰이 카메라보다 낫다 >> El supuesto es que nada más cambió.
작은 점을 인정하면 어떻게 된다고 하나요?|오히려 신뢰가 생긴다|입장이 크게 약해진다|상대가 토론을 그만둔다|요약이 필요 없어진다 >> no debilita su postura; al contrario, le da crédito.
마지막 권고의 이유는?|무너뜨리기만 하면 청중에게 남는 것이 없어서|대안이 있으면 시간이 절약돼서|상대가 화를 내지 않아서|전제를 감출 수 있어서 >> derribar sin proponer deja al público con las manos vacías.` },
  read: { title: '반박 칼럼: 휴대전화를 금지하면 성적이 오를까', intro: '읽기 전에: 가상의 논설이에요. 필자가 무엇을 인정하고, 어디서부터 반박하며, 어떤 대안을 내는지 표시해 보세요.', lines: `Un grupo de padres sostiene que prohibir el teléfono en las aulas bastará para mejorar las notas.|한 학부모 단체는 교실에서 전화를 금지하기만 하면 성적이 오를 것이라고 주장한다.
No les falta razón al denunciar que una pantalla encendida distrae a quien la mira y a su vecino.|켜진 화면이 보는 사람과 옆자리까지 산만하게 한다는 지적은 일리가 있다.
Ahora bien, de que algo distraiga no se sigue que, al quitarlo, se aprenda más.|하지만 무언가가 방해가 된다고 해서, 그것을 없애면 더 배운다는 결론이 따라 나오지는 않는다.
Como prueba, citan un colegio cuyos resultados subieron tras la prohibición.|그들은 증거로 금지 이후 성적이 오른 한 학교를 든다.
Omiten, sin embargo, que ese mismo año el centro redujo el número de alumnos por clase.|그러나 그 학교가 같은 해에 학급당 학생 수를 줄였다는 사실은 빠뜨린다.
¿A cuál de las dos medidas habría que atribuir la mejora?|그렇다면 개선은 두 조치 중 어느 쪽 덕분이라고 해야 할까?
Con los datos disponibles, sencillamente no podemos saberlo.|지금 있는 자료로는 그저 알 수 없다.
Tampoco vale responder que, por si acaso, nada se pierde prohibiendo.|혹시 모르니 금지해서 손해 볼 것은 없다는 대답도 통하지 않는다.
Se pierde, por lo menos, la ocasión de enseñar a usar con criterio un aparato que no va a desaparecer.|적어도 사라지지 않을 기기를 분별 있게 쓰도록 가르칠 기회를 잃는다.
Más sensato sería guardar los teléfonos durante las explicaciones y medir los efectos en varios centros parecidos.|설명 시간에는 전화를 넣어 두고, 비슷한 여러 학교에서 효과를 측정하는 편이 더 현명할 것이다.`, qs: `필자가 인정하는 것은?|켜진 화면이 주의를 흩뜨린다는 점|금지만으로 성적이 오른다는 점|한 학교의 사례가 충분한 증거라는 점|기기가 곧 사라질 것이라는 점 >> No les falta razón al denunciar que ... distrae.
학교 사례의 약점은?|같은 해 학급 규모도 줄였다|학교가 너무 크다|성적이 실제로는 떨어졌다|전화를 금지한 적이 없다 >> 다른 원인을 배제할 수 없어요.
"por si acaso" 논리에 대한 필자의 답은?|교육 기회를 잃는 비용이 있다|법적으로 금지할 수 없다|학부모가 반대한다|비용이 너무 많이 든다 >> Se pierde la ocasión de enseñar a usar con criterio.
필자의 대안은?|설명 중 보관하고 여러 학교에서 효과를 측정한다|전화를 완전히 자유롭게 쓴다|한 학교의 결과를 전국에 적용한다|학급 인원을 늘린다 >> guardar los teléfonos durante las explicaciones y medir los efectos.` },
  gate: { qs: `제안서: "공원을 유료화한 도시는 쓰레기가 줄었다. 우리도 유료화하자." 가장 적절한 지적은?|De ahí no se sigue que aquí ocurra lo mismo: habría que saber qué más cambió allí.|Eso es una tontería y usted lo sabe perfectamente.|Si bien las ciudades tienen parques, por lo tanto no hay basura.|De ahí se sigue que la basura no existe en ningún sitio. >> 다른 원인과 조건 차이를 묻는 것이 핵심이에요.
"일리는 있지만, 비용 문제를 빠뜨렸어요."는?|Si bien el argumento tiene su peso, pasa por alto el coste.|Si bien el argumento tenga su peso, pero pasando el coste.|Aunque bien el argumento, sin embargo de pasa el coste.|Por bien que el argumento, pasa por el alto coste. >> si bien + 직설법, pasar por alto는 '간과하다'예요.
"그 논증은 모두가 같은 조건이라는 가정에서 출발합니다."는?|Ese argumento parte del supuesto de que todos están en las mismas condiciones.|Ese argumento parte al supuesto que todos estén las mismas condiciones.|Ese argumento se parte en suponer de todos en mismas condiciones.|Ese argumento sale el supuesto a que todos son condiciones. >> partir del supuesto de que + 직설법이에요.
"아무리 선의였다 해도 그 조치는 실패였다."는?|Por muy buenas que fueran las intenciones, la medida fracasó.|Por muy buenas que eran las intenciones, la medida fracasará ayer.|Aunque por buenas las intenciones fueran de, la medida fracasó.|Por muy bien que fueron las intenciones, la medida fracasara. >> por muy + 형용사 + que + 접속법이에요.
반박 뒤 대안을 여는 말로 알맞은 것은?|Más razonable sería ensayarlo primero en un solo barrio.|Más razonable fuera de ensayando primero un solo barrio.|Así que ya está, no hay nada más que hablar.|Lo razonable es que se ensaya primero de un barrio. >> Más razonable sería + 원형으로 부드럽게 대안을 내요.` },
});

U.fill('es', 'S6-03', {
  meet: { scene: '법률 상담실. 세입자가 서명 전의 임대차 계약서 초안을 담당자와 함께 검토해요.', lines: `A: Fíjese en la cláusula quinta: "Si el arrendatario no abonare la renta en plazo, el arrendador podrá resolver el contrato".|5조를 보세요. "임차인이 기한 내에 임대료를 납부하지 않으면 임대인은 계약을 해지할 수 있다"입니다.
B: ¿"Abonare"? ¿No es una errata por "abonara"?|"abonare"요? "abonara"의 오타 아닌가요?
A: No. Es futuro de subjuntivo. Hoy diríamos "si no paga".|아니에요. 접속법 미래입니다. 요즘 말로는 "si no paga"죠.
B: Es decir, que si me retraso un solo día, ¿pueden echarme?|그러니까 하루만 늦어도 저를 내보낼 수 있다는 뜻인가요?
A: El texto no dice cuántos días ni exige aviso previo. Eso habría que pedirlo.|조문에는 며칠인지도 없고 사전 통지 의무도 없어요. 그걸 요구해야 합니다.
B: ¿Y lo de "sin perjuicio de las indemnizaciones que procedieren"?|"발생할 수 있는 손해배상과 별도로"라는 말은요?
A: Que, además de terminar el contrato, podrían reclamarle daños si los hubiere.|계약 해지에 더해, 손해가 있다면 배상도 청구할 수 있다는 뜻이에요.
B: La sexta pone que las reparaciones "de cualquier índole" corren de mi cuenta.|6조에는 "어떤 종류의" 수리든 제 부담이라고 돼 있어요.
A: Esa yo no la firmaría. Propongamos limitarlas a las derivadas del uso ordinario.|저라면 그 조항에는 서명하지 않겠어요. 통상적인 사용에서 생기는 것으로 한정하자고 제안합시다.
B: De acuerdo. Y que la quinta fije un plazo de quince días tras el requerimiento.|좋아요. 그리고 5조에는 독촉 후 15일의 기한을 정해 달라고 할게요.` },
  listen: { scene: '생활 법률 라디오: 청취자의 질문에 답하는 코너(가상)', lines: `Una oyente nos escribe: firmó un contrato y no entiende la frase "salvo pacto en contrario".|한 청취자가 계약서에 서명했는데 "salvo pacto en contrario"라는 말을 모르겠다고 보내셨습니다.
Significa que la regla se aplica a menos que ustedes hayan acordado otra cosa.|당사자가 다르게 합의하지 않았다면 그 규칙이 적용된다는 뜻입니다.
Es una puerta abierta: conviene mirar si en otra cláusula se ha usado.|열려 있는 문인 셈이니, 다른 조항에서 그 문을 쓰지 않았는지 확인하는 것이 좋습니다.
Pregunta también por la expresión "en lo sucesivo".|"en lo sucesivo"라는 표현도 물으셨습니다.
Quiere decir "de aquí en adelante" y suele servir para abreviar: "en lo sucesivo, el inmueble".|"이하"라는 뜻으로, "이하 '본 부동산'이라 한다"처럼 줄여 부를 때 씁니다.
Ojo con "a tenor de", que remite a lo que dice otra norma o cláusula.|"a tenor de"는 다른 법규나 조항의 내용을 가리키니 주의하세요.
No firmen sin leer el texto al que se remite.|참조하는 그 글을 읽지 않고는 서명하지 마세요.
Y recuerden: si tuvieren dudas, pregunten antes, no después.|그리고 기억하세요. 의문이 있으시면 나중이 아니라 먼저 물으십시오.
Lo explicado es orientativo; para su caso concreto, acudan a un profesional.|지금 설명은 일반적인 안내입니다. 구체적인 사안은 전문가를 찾으세요.`, qs: `"salvo pacto en contrario"의 뜻은?|다른 합의가 없으면 이 규칙이 적용된다|어떤 합의로도 바꿀 수 없다|합의가 없으면 계약이 무효다|반대 당사자만 정할 수 있다 >> a menos que ustedes hayan acordado otra cosa.
"en lo sucesivo"는 주로 언제 쓰나요?|이후에 쓸 줄임 호칭을 정할 때|계약을 해지할 때|손해배상을 계산할 때|과거 사실을 설명할 때 >> 이하 ~라 한다는 뜻이에요.
"a tenor de"를 보면 해야 할 일은?|참조하는 조항이나 법규를 읽는다|그 부분은 건너뛴다|바로 서명한다|날짜를 다시 적는다 >> No firmen sin leer el texto al que se remite.
방송의 끝에 덧붙인 단서는?|일반 안내이니 개별 사안은 전문가에게|이 설명은 모든 계약에 그대로 적용된다|서명 뒤에 물어도 된다|법률 용어는 몰라도 된다 >> Lo explicado es orientativo.` },
  read: { title: '임대차 계약서 발췌', intro: '읽기 전에: 연습용으로 만든 가상의 계약 조항이에요. 조항마다 누가, 어떤 조건에서, 무엇을 해야 하는지 표로 정리해 보세요.', lines: `PRIMERA. El arrendador cede al arrendatario el uso de la vivienda descrita, en lo sucesivo «el inmueble».|제1조. 임대인은 기재된 주택(이하 「본 부동산」)의 사용권을 임차인에게 준다.
SEGUNDA. La duración será de un año, prorrogable salvo que cualquiera de las partes notificare lo contrario con treinta días de antelación.|제2조. 기간은 1년이며, 어느 한쪽이 30일 전에 반대 의사를 통지하지 않는 한 연장된다.
TERCERA. El arrendatario entregará, a la firma del contrato, una fianza equivalente a dos mensualidades.|제3조. 임차인은 계약 체결 시 2개월 치 임대료에 해당하는 보증금을 낸다.
CUARTA. Dicha fianza se devolverá en el plazo de sesenta días, previa deducción de los desperfectos que hubiere.|제4조. 위 보증금은 파손이 있으면 그 비용을 공제한 뒤 60일 안에 반환한다.
QUINTA. El arrendador podrá visitar el inmueble en cualquier momento y sin previo aviso.|제5조. 임대인은 언제든 예고 없이 본 부동산에 방문할 수 있다.
SEXTA. Queda prohibido el subarriendo, total o parcial, sin consentimiento escrito del arrendador.|제6조. 임대인의 서면 동의 없는 전대는 전부든 일부든 금지된다.
SÉPTIMA. Si el arrendatario desistiere antes del sexto mes, perderá la totalidad de la fianza.|제7조. 임차인이 6개월이 되기 전에 해지하면 보증금 전액을 잃는다.
OCTAVA. Para cuantas cuestiones se suscitaren, las partes se someten a los tribunales del lugar donde radique el inmueble.|제8조. 발생하는 모든 분쟁에 관하여 당사자는 본 부동산 소재지의 법원에 따른다.`, qs: `아무 통지도 없이 1년이 지나면?|계약이 연장된다|계약이 무효가 된다|보증금이 몰수된다|임대료가 두 배가 된다 >> prorrogable salvo que ... notificare lo contrario.
임차인의 사생활에 특히 불리한 조항은?|제5조|제1조|제6조|제8조 >> 언제든 예고 없이 방문할 수 있다고 해요.
4개월째에 임차인이 해지하면?|보증금을 전부 잃는다|보증금 절반을 돌려받는다|60일 안에 전액 돌려받는다|30일 전 통지하면 불이익이 없다 >> desistiere antes del sexto mes, perderá la totalidad.
"los desperfectos que hubiere"를 쉬운 말로 하면?|혹시 파손이 있다면 그것|이미 확인된 모든 파손|임대인이 낸 파손|파손이 없었다는 사실 >> hubiere는 있을지 없을지 모르는 일을 말하는 접속법 미래예요.` },
  gate: { qs: `"El que infringiere esta norma será sancionado."의 뜻은?|이 규정을 위반하는 사람은 제재를 받는다|이 규정을 위반했던 그 사람은 제재를 받았다|위반자가 있었다면 제재했을 것이다|위반하지 않은 사람도 제재받을 수 있다 >> infringiere는 접속법 미래로, 오늘날의 infrinja에 가까워요.
처음 보는 계약서: "El arrendador podrá modificar la renta cuando lo estimare oportuno." 가장 알맞은 질문은?|¿Podría precisar con qué límite y con cuánta antelación se puede modificar la renta?|¿Podría precisar cuándo estimó el arrendatario la renta del año pasado?|¿Es decir, que la renta no se puede modificar nunca?|¿A tenor de qué color está pintada la vivienda? >> 임대인 마음대로 올릴 수 있는 조항이니 한도와 통지 기간을 요구해요.
"제3조의 적용을 해치지 않는 범위에서"는?|sin perjuicio de lo dispuesto en la cláusula tercera|a falta de lo dispuesto en la cláusula tercera|en perjuicio a lo dispuesto de la cláusula tercera|sin juicio de lo dispuesto en la cláusula tercera >> sin perjuicio de는 정형구예요.
"Correrán por cuenta del arrendatario los suministros."를 쉬운 말로 하면?|Es decir, que el inquilino paga la luz, el agua y el gas.|Es decir, que el dueño regala la luz, el agua y el gas.|Es decir, que el inquilino cobra por la luz y el agua.|Es decir, que no habrá luz, agua ni gas. >> correr por cuenta de는 '~가 부담하다', suministros는 공과금이 드는 공급 서비스예요.
"Sea cual fuere el motivo"의 뜻은?|이유가 무엇이든|이유가 있었기 때문에|이유가 없다면|이유를 밝혀야만 >> 굳은 표현에 남은 접속법 미래예요.` },
});

U.fill('es', 'S6-04', {
  meet: { scene: '기획 회의 직후. 팀원이 상사의 일정안에 문제가 있다고 조심스럽게 말을 꺼내요.', lines: `A: ¿Tiene un minuto? Quería comentarle algo sobre el calendario.|잠깐 시간 있으세요? 일정에 대해 드릴 말씀이 있었어요.
B: Adelante. ¿Me va a decir que mi plan está mal?|말해 보세요. 내 계획이 잘못됐다는 말인가요?
A: No, en absoluto. Es solo que quizá convendría revisar la segunda fase.|아니요, 전혀요. 다만 2단계를 다시 살펴보는 것이 좋을지도 모르겠습니다.
B: ¿Qué le pasa a la segunda fase?|2단계가 어때서요?
A: No sé si me permitiría una observación: tres semanas para las pruebas me parecen algo justas.|한 가지 말씀드려도 될지 모르겠는데, 시험 기간 3주는 다소 빠듯해 보입니다.
B: La fecha ya está comprometida con el cliente.|날짜는 이미 고객과 약속했어요.
A: Entiendo que eso le preocupe, y no pretendo moverla. ¿Y si redujéramos el alcance de la primera entrega?|그 점이 걱정되시는 건 이해하고, 날짜를 옮기자는 건 아닙니다. 1차 납품 범위를 줄이면 어떨까요?
B: Podría ser. Aunque yo habría preferido que me lo dijera antes de la reunión.|그럴 수도 있겠네요. 다만 회의 전에 말해 줬으면 했어요.
A: Tiene toda la razón. Debería haberlo planteado entonces.|전적으로 맞는 말씀입니다. 그때 말씀드렸어야 했어요.
B: Bueno. Mándeme dos opciones por escrito y lo vemos mañana.|좋아요. 두 가지 안을 글로 보내 주면 내일 봅시다.` },
  listen: { scene: '직장 소통 교육: 같은 거절의 네 단계', lines: `Imaginen que un compañero les pide que cubran su turno el sábado.|동료가 토요일 근무를 대신해 달라고 부탁한다고 상상해 보세요.
El primer grado es seco: "No puedo".|첫 단계는 건조합니다. "못 해요."
El segundo añade una disculpa y un motivo: "Lo siento, es que ese día tengo un compromiso".|둘째는 사과와 이유를 더합니다. "미안해요, 그날은 약속이 있어서요."
El tercero aleja la negativa con el condicional: "Me gustaría ayudarte, pero me temo que no me va a ser posible".|셋째는 조건법으로 거절을 한 발 물립니다. "돕고 싶지만 아무래도 어려울 것 같아요."
El cuarto ofrece además una salida: "¿Qué te parecería si te cubriera el viernes?".|넷째는 여기에 출구까지 내놓습니다. "금요일을 대신해 주면 어때요?"
Cuidado: más largo no siempre es más cortés.|주의하세요. 길다고 늘 더 정중한 것은 아닙니다.
Entre amigos, tanta ceremonia puede sonar a distancia o incluso a ironía.|친구 사이에 그렇게 격식을 차리면 거리를 두거나 비꼬는 것처럼 들릴 수 있습니다.
Y los países difieren: lo que en un sitio es franqueza, en otro puede parecer brusquedad.|나라마다도 다릅니다. 어느 곳의 솔직함이 다른 곳에서는 퉁명스러움으로 보일 수 있습니다.
En caso de duda, empiecen con usted y dejen que el otro proponga el tuteo.|애매하면 usted로 시작하고, 말을 놓자는 제안은 상대에게 맡기세요.`, qs: `조건법으로 거절을 부드럽게 한 것은 몇째 단계인가요?|셋째|첫째|둘째|넷째 >> aleja la negativa con el condicional.
넷째 단계에서 더해지는 것은?|대안 제시|더 긴 사과|상대에 대한 지적|급여 요구 >> ofrece además una salida.
친구 사이에 지나친 격식은?|거리감이나 비꼼으로 들릴 수 있다|언제나 가장 좋다|법적으로 문제가 된다|거절로 들리지 않는다 >> puede sonar a distancia o incluso a ironía.
애매할 때의 권고는?|usted로 시작하고 상대의 제안을 기다린다|먼저 tú를 제안한다|호칭을 아예 쓰지 않는다|vos로 통일한다 >> empiecen con usted.` },
  read: { title: '거래처에 보내는 거절 메일', intro: '읽기 전에: 가상의 업무 메일이에요. 거절의 말이 어디에 있고, 앞뒤를 무엇이 감싸는지 살펴보세요.', lines: `Estimada señora Robles:|로블레스 님께:
Le agradecemos la confianza que ha depositado en nosotros para este nuevo encargo.|이번 새 주문에도 저희를 믿고 맡겨 주셔서 감사합니다.
Hemos estudiado con detenimiento su propuesta de adelantar la entrega al día diez.|납기를 10일로 앞당기자는 제안을 면밀히 검토했습니다.
Lamentablemente, no nos sería posible garantizar en ese plazo la calidad que usted espera de nosotros.|안타깝게도 그 기한 안에는 저희에게 기대하시는 품질을 보장해 드리기 어려울 듯합니다.
Comprendemos que este cambio responda a una necesidad urgente de su parte.|이번 변경이 귀사의 급한 사정 때문이리라 이해합니다.
Por ello, quisiéramos proponerle una entrega parcial el día diez y el resto el día veinte.|그래서 10일에 일부를, 20일에 나머지를 납품하는 방안을 제안드리고자 합니다.
Si le pareciera oportuno, podríamos comentar los detalles por teléfono esta misma semana.|괜찮으시다면 이번 주 안에 전화로 세부 사항을 상의할 수 있겠습니다.
Quedamos a la espera de sus noticias y le enviamos un cordial saludo.|회신을 기다리며, 정중히 인사드립니다.`, qs: `거절의 핵심은 무엇인가요?|10일까지 전부 납품하기는 어렵다|주문 자체를 받지 않겠다|가격을 올리겠다|20일에도 납품할 수 없다 >> no nos sería posible garantizar en ese plazo.
"no nos sería posible"가 no podemos보다 부드러운 까닭은?|조건법과 비인칭 꼴로 거절을 객관적인 사정처럼 말해서|과거형이라 이미 끝난 일이 되어서|명령법이라 분명해서|부정어를 쓰지 않아서 >> 조건법 sería와 posible의 비인칭 구문이에요.
상대의 사정을 헤아리는 문장에 쓴 법은?|접속법(responda)|직설법 단순과거|명령법|접속법 미래 >> Comprendemos que este cambio responda ... 공감의 comprender는 접속법과 어울려요.
제시한 대안은?|10일 일부, 20일 나머지 납품|10일 전량 납품|다른 업체 소개|주문 취소 후 환불 >> una entrega parcial el día diez y el resto el día veinte.` },
  gate: { qs: `고객: "Lo quiero gratis o me voy." 관계를 지키며 거절하면?|Entiendo que esté molesto, pero me temo que no podemos ofrecerlo sin coste. Lo que sí podría hacer es aplicarle un descuento.|Entiendo que está usted equivocado, así que váyase cuando quiera.|No. Las normas son las normas y punto.|Quizá convendría que usted no viniera más, si no le importaría. >> 공감, 완곡한 거절, 대안의 순서예요.
"숫자를 다시 확인해 보시는 게 좋을지도 모르겠습니다."는?|Quizá convendría revisar las cifras.|Quizá convenga de revisar las cifras ya mismo.|Revise las cifras, que están mal.|Quizá conviniera que revisando las cifras. >> convendría + 원형이에요. de를 넣지 않아요.
가장 정중한 요청은?|¿Sería tan amable de enviarme el informe antes del viernes?|¿Me mandas el informe antes del viernes?|Mándeme el informe antes del viernes.|Quiero el informe antes del viernes. >> ¿Sería tan amable de + 원형?이 가장 격식 있어요.
"Me pregunto si no habría otra manera."가 상사에게 하는 말로 전하는 뜻은?|다른 방법을 검토해 주셨으면 한다는 완곡한 반대|다른 방법이 절대 없다는 확신|혼잣말이니 무시해 달라는 뜻|이미 다른 방법을 실행했다는 보고 >> 질문과 조건법으로 반대를 감쌌어요.
"제가 여쭤봐도 될지 모르겠습니다만"은?|No sé si me permitiría hacerle una pregunta.|No sé si me permite a hacer le una pregunta.|No sé que me permitiera preguntándole.|No sabo si me permitiría una pregunta. >> No sé si + 조건법, saber의 1인칭은 sé예요.` },
});

U.fill('es', 'S6-05', {
  meet: { scene: '문학 세미나. 죽은 할머니가 저녁 식탁에 돌아오는 가상의 단편을 두고 이야기해요.', lines: `A: En el cuento, la abuela vuelve tres días después del entierro y pide sopa. ¿Qué les llama la atención?|이 이야기에서 할머니는 장례 사흘 뒤 돌아와 수프를 달라고 해요. 뭐가 눈에 띄나요?
B: Que nadie grita. La madre solo comenta que la sopa se ha enfriado.|아무도 소리를 지르지 않아요. 어머니는 수프가 식었다고만 해요.
A: Exacto. El narrador cuenta lo insólito como si fuera lo más corriente del mundo.|맞아요. 화자는 기이한 일을 세상에서 가장 흔한 일처럼 말하죠.
C: Y en cambio se asombra de cosas banales, como del primer ventilador que llega al pueblo.|그런데 반대로 마을에 처음 온 선풍기 같은 사소한 것에는 놀라워해요.
A: Esa inversión es clave. ¿Qué efecto produce?|그 뒤집기가 핵심이에요. 어떤 효과를 낼까요?
B: Que acabamos dudando de qué es lo normal.|결국 무엇이 정상인지 의심하게 돼요.
C: Me llama la atención que todo tenga fechas y cantidades: "llovió once meses", "eran cuarenta y dos gallinas".|모든 것에 날짜와 수량이 있다는 점이 눈에 띄어요. "열한 달 동안 비가 왔다", "암탉은 마흔두 마리였다"처럼요.
A: La precisión hace creíble lo imposible. ¿En qué se distingue de un cuento fantástico clásico?|정확함이 불가능한 것을 믿게 만들죠. 고전적인 환상담과는 뭐가 다를까요?
B: En el fantástico, el personaje se espanta y busca una explicación. Aquí nadie la necesita.|환상담에서는 인물이 겁에 질려 설명을 찾아요. 여기서는 아무도 설명이 필요 없어요.` },
  listen: { scene: '낭독 방송: 마술적 리얼리즘풍으로 새로 쓴 가상의 이야기', lines: `El año en que mi tío Anselmo dejó de pesar, en casa no le dimos mayor importancia.|안셀모 삼촌의 몸무게가 사라지던 해, 우리 집은 그 일을 대수롭게 여기지 않았다.
Empezó por los pies, que ya no hacían crujir las tablas del pasillo.|시작은 발이었다. 복도의 널빤지가 더는 삐걱거리지 않았다.
En marzo mi abuela le cosió piedras en los bolsillos, como quien sube un dobladillo.|3월에 할머니는 바짓단을 올리듯 삼촌의 주머니에 돌을 꿰매 넣었다.
En abril hubo que atarlo a la silla durante las comidas.|4월에는 식사 때마다 그를 의자에 묶어야 했다.
El médico lo examinó, anotó "cuarenta gramos" y nos recomendó cerrar las ventanas.|의사는 그를 진찰하고 "40그램"이라고 적은 뒤 창문을 닫으라고 권했다.
Mi madre se quejaba, sobre todo, de lo cara que estaba la cuerda.|어머니가 무엇보다 불평한 것은 끈값이 너무 비싸다는 것이었다.
Una tarde de junio, que olía a guayaba y a ropa recién planchada, alguien dejó abierta la puerta del patio.|구아바 냄새와 갓 다린 옷 냄새가 나던 6월의 어느 오후, 누군가 안뜰 문을 열어 두었다.
Lo vimos subir despacio, sin soltar la taza de café.|우리는 그가 커피잔을 놓지 않은 채 천천히 올라가는 것을 보았다.
"Ya devolverá la taza", dijo mi abuela, y siguió desgranando maíz.|"잔은 돌려주겠지." 할머니는 그렇게 말하고 옥수수 알을 계속 땄다.`, qs: `가족의 태도로 알맞은 것은?|기이한 일을 일상의 골칫거리처럼 처리한다|공포에 질려 도망친다|과학적 원인을 밝히려 애쓴다|삼촌의 말을 거짓이라 여긴다 >> no le dimos mayor importancia.
어머니가 가장 불평한 것은?|끈값|삼촌의 몸무게|의사의 진료비|열린 문 >> de lo cara que estaba la cuerda.
이야기가 비현실을 믿게 하려고 쓴 장치는?|구체적인 수치와 감각 묘사|화자의 긴 해명|꿈이었다는 설정|과학 용어의 반복 >> 40그램, 3·4·6월, 구아바 냄새가 나와요.
마지막 할머니의 말이 주는 효과는?|엄청난 사건을 사소한 걱정으로 줄여 담담함을 극대화한다|삼촌이 곧 돌아온다는 사실을 증명한다|할머니가 사건을 못 봤음을 알려 준다|슬픔을 길게 토로한다 >> 하늘로 올라가는 사람을 두고 잔 걱정을 해요.` },
  gate: { qs: `처음 읽는 발췌: "Los peces aparecieron en la escalera un martes; mi padre protestó porque iba a llegar tarde al trabajo." 분위기와 기법 설명으로 알맞은 것은?|El narrador presenta lo insólito con naturalidad y desplaza la preocupación hacia lo cotidiano.|El narrador explica científicamente por qué hay peces en la escalera.|El padre se aterroriza y el relato se convierte en una historia de horror.|El texto es una noticia objetiva sobre una inundación real. >> 담담한 어조와 관심의 뒤바뀜이에요.
"화자는 죽은 사람이 말하는 것을 당연한 일처럼 이야기한다."는?|El narrador cuenta que un muerto habla como si fuera lo más natural.|El narrador cuenta que un muerto habla como si es lo más natural.|El narrador cuenta que un muerto habla como fuera de ser natural.|El narrador cuenta un muerto hablando como si sea natural. >> como si + 접속법 과거예요.
"아무도 놀라지 않는다는 점이 눈에 띈다."는?|Me llama la atención que nadie se sorprenda.|Me llama la atención que nadie no se sorprende.|Me llama a la atención de nadie sorprenderse que.|Me llamo la atención que nadie se sorprenda. >> me llama la atención que + 접속법이에요.
장면을 이어 쓸 때 두 과거의 쓰임이 알맞은 것은?|Llovía desde hacía cuatro años cuando mi madre abrió el paraguas dentro del armario.|Llovió desde hacía cuatro años cuando mi madre abría de pronto una vez.|Llueve desde hacía cuatro años cuando mi madre abrió el paraguas.|Había llover cuatro años cuando mi madre abriendo el paraguas. >> 배경은 불완료과거, 사건은 단순과거예요.
"흙냄새와 탄 설탕 냄새가 났다."처럼 감각을 살린 문장은?|La casa olía a tierra mojada y a azúcar quemado.|La casa olía de tierra mojada y azúcar quemado.|La casa huelía a tierra mojado y azúcar.|La casa se olía con tierra y con azúcar. >> oler a + 냄새, 불완료과거는 olía예요.` },
});

U.fill('es', 'S6-06', {
  meet: { scene: '시사 분석 모임. 원격근무가 도시를 비운다는 주간지 기사(가상)를 함께 뜯어봐요.', lines: `A: El titular dice: "El teletrabajo vacía el centro". ¿Qué intención creen que tiene?|제목이 "원격근무가 도심을 비운다"예요. 의도가 뭐라고 보세요?
B: Alarmar. "Vacía" es mucho más fuerte que "transforma".|경각심이요. "비운다"는 "바꾼다"보다 훨씬 세요.
C: El autor da por hecho que los locales cierran por el teletrabajo, pero no lo demuestra.|필자는 가게들이 원격근무 때문에 닫는다고 당연시하는데, 입증하지는 않아요.
A: ¿Qué datos aporta?|어떤 자료를 내놓나요?
C: Que han cerrado ciento diez comercios. No dice cuántos abrieron.|상점 110곳이 문을 닫았다고 해요. 몇 곳이 열었는지는 말하지 않아요.
B: Y los testimonios son de tres dueños de cafeterías de oficinas. Ninguno de un barrio residencial.|게다가 증언은 사무가 카페 주인 세 사람이에요. 주거 지역 사람은 없어요.
A: Separemos, entonces: ¿qué es hecho y qué es interpretación?|그럼 나눠 봅시다. 뭐가 사실이고 뭐가 해석이죠?
B: Hecho, la cifra de cierres. Interpretación, la causa. Y opinión, eso de que "la ciudad se muere".|폐업 수치는 사실, 원인은 해석, "도시가 죽어 간다"는 건 의견이에요.
C: Desde otra perspectiva, quizá el consumo no desaparezca, sino que se traslade a los barrios.|다른 관점에서 보면, 소비가 사라지는 게 아니라 동네로 옮겨 가는 것일 수도 있어요.` },
  listen: { scene: '언론 비평 팟캐스트: 숫자를 읽는 법(가상의 수치)', lines: `Esta semana un titular aseguraba que ciertos delitos "se han disparado un cien por ciento".|이번 주 어느 제목은 특정 범죄가 "100퍼센트 폭증했다"고 단언했습니다.
Suena aterrador, hasta que uno lee la letra pequeña: se pasó de dos casos a cuatro.|무섭게 들리지만 작은 글씨를 읽어 보면 2건에서 4건이 된 것이었습니다.
El dato es verdadero; la impresión que deja, engañosa.|수치는 참이지만 남기는 인상은 오해를 부릅니다.
Los periodistas lo saben, y el verbo que eligen rara vez es inocente.|기자들도 이를 알고 있고, 고르는 동사가 순수한 경우는 드뭅니다.
No es lo mismo decir que una cifra "sube" que decir que "se dispara" o que "repunta".|수치가 "오른다", "치솟는다", "반등한다"는 서로 같은 말이 아닙니다.
Fíjense también en las fuentes: "según expertos" no significa nada si no sabemos cuáles.|출처도 보세요. 어떤 전문가인지 모른다면 "전문가에 따르면"은 아무 뜻이 없습니다.
Y pregúntense a quién no se ha entrevistado.|그리고 누구를 인터뷰하지 않았는지 물어보세요.
Esto no quiere decir que toda la prensa manipule.|그렇다고 모든 언론이 조작한다는 말은 아닙니다.
Quiere decir que leer bien es comparar al menos dos versiones antes de indignarse.|잘 읽는다는 것은 분노하기 전에 적어도 두 가지 판을 비교한다는 뜻입니다.`, qs: `"100% 폭증"의 실제 내용은?|2건에서 4건으로 늘었다|100건에서 200건으로 늘었다|4건에서 2건으로 줄었다|전혀 늘지 않았다 >> se pasó de dos casos a cuatro.
이 수치에 대한 평가는?|참이지만 인상은 오도한다|완전히 날조됐다|정확하고 균형 잡혔다|출처가 정부라 믿을 만하다 >> El dato es verdadero; la impresión, engañosa.
"según expertos"가 의미 없는 경우는?|어떤 전문가인지 밝히지 않을 때|전문가가 두 명 이상일 때|수치를 함께 낼 때|제목에 쓰지 않았을 때 >> si no sabemos cuáles.
진행자의 결론은?|분노하기 전에 적어도 두 판본을 비교하라|언론은 모두 조작하니 읽지 마라|숫자가 있는 기사는 믿어라|제목만 읽어도 충분하다 >> comparar al menos dos versiones.` },
  gate: { qs: `같은 사건의 두 제목 "Miles de vecinos toman el centro"와 "La protesta colapsa el centro"의 논조 비교로 알맞은 것은?|El primero destaca la participación; el segundo, las molestias causadas.|Los dos son totalmente neutros y dicen exactamente lo mismo.|El primero critica a los vecinos; el segundo los elogia.|El segundo da una cifra exacta de participantes y el primero no dice nada. >> 동사 tomar와 colapsar의 선택이 관점을 드러내요.
"필자는 모두가 차를 가지고 있다고 당연시한다."는?|El autor da por hecho que todo el mundo tiene auto.|El autor da de hecho que todo el mundo tenga auto.|El autor da por hecho de que todos tiene auto.|El autor hace por dado que todo el mundo tiene auto. >> dar por hecho que + 직설법이에요. 스페인에서는 coche라고 해요.
다음 중 의견에 해당하는 문장은?|La medida es, a todas luces, un disparate.|La medida se aprobó el martes por doce votos a siete.|El precio del billete subió de diez a doce pesos.|El ayuntamiento publicó el texto en su página. >> 평가어 disparate와 a todas luces가 의견을 드러내요.
"자료는 완만한 감소를 가리킨다."는?|Los datos apuntan a un descenso moderado.|Los datos apuntan en un descenso moderada.|Los datos se apuntan de un descenso moderado.|Los datos apunta a un descenso moderado. >> apuntar a, 주어가 복수라 apuntan이에요.
빠진 관점을 제기하는 말로 알맞은 것은?|Se echa en falta la voz de los inquilinos, que son los más afectados.|Se echa de falta a la voz los inquilinos que son afectado.|El artículo lo dice todo y no le falta nada a los inquilinos.|Falta se en el artículo de hablaron los inquilinos. >> echar en falta는 '빠진 것이 아쉽다'예요.` },
});

U.fill('es', 'S6-07', {
  meet: { scene: '더빙 스튜디오. 바다거북 다큐의 내레이션을 녹음하는데 문장이 화면보다 길어요.', lines: `A: Vamos a grabar. La toma dura doce segundos y su texto, dieciséis.|녹음합니다. 장면은 12초인데 대본은 16초예요.
B: ¿Lo leo más rápido?|더 빨리 읽을까요?
A: No, que se atropella. Hay que recortar. ¿Qué sobra?|아니요, 말이 엉겨요. 줄여야 해요. 뭐가 남는 말이죠?
B: "La tortuga, que como vemos en pantalla avanza hacia el mar..." Eso de "como vemos en pantalla" sobra.|"화면에서 보시듯 바다로 나아가는 거북은…" 여기 "화면에서 보시듯"은 필요 없겠네요.
A: Exacto: la imagen ya lo dice. ¿Y "la totalidad de las crías"?|맞아요. 그림이 이미 말해 주니까. "새끼들의 전체"는요?
B: "Las crías", sin más.|그냥 "새끼들"로요.
A: Bien. Marque la pausa antes de la cifra, para que la gaviota entre en plano.|좋아요. 갈매기가 화면에 들어오도록 수치 앞에서 쉬는 걸 표시하세요.
B: "Solo una de cada mil... llegará a adulta". ¿Lo repito más despacio?|"천 마리 중 단 한 마리만… 어른이 됩니다." 더 천천히 다시 할까요?
A: Así está perfecto. Baje un poco el tono al final y deje respirar la música.|그대로가 완벽해요. 끝에서 톤을 살짝 낮추고 음악이 숨 쉴 틈을 주세요.
B: Entendido. Marco la pausa después de "mil" y grabamos.|알겠습니다. "mil" 뒤에 쉼을 표시하고 녹음하죠.` },
  vocab: `la locución|내레이션 녹음, 해설 음성|La locución debe entrar en doce segundos.|해설은 12초 안에 들어가야 해요.
el doblaje|더빙|El doblaje latino suena distinto del peninsular.|중남미 더빙은 스페인 더빙과 다르게 들려요.
la toma|(촬영·녹음) 컷, 테이크|Hacemos otra toma.|한 테이크 더 갑시다.
el guion|대본|Hay que ajustar el guion a la imagen.|대본을 화면에 맞춰야 해요.
el plano|화면, 숏|El ave entra en plano por la izquierda.|새가 왼쪽에서 화면에 들어와요. primer plano는 클로즈업이에요.
la voz en off|화면 밖 해설|La voz en off presenta el paisaje.|화면 밖 목소리가 풍경을 소개해요.
la cría|(동물의) 새끼|Las crías salen de la arena de noche.|새끼들은 밤에 모래에서 나와요.
el depredador|포식자|El zorro es su principal depredador.|여우가 주된 포식자예요.
acechar|노리고 엿보다|Un jaguar acecha entre las hojas.|재규어 한 마리가 잎 사이에서 노려요.
desovar|알을 낳다(거북·물고기)|La tortuga vuelve a desovar a la misma playa.|거북은 같은 해변으로 알을 낳으러 돌아와요.
emprender el viaje|길을 떠나다|Las crías emprenden su viaje hacia el mar.|새끼들이 바다를 향해 길을 떠나요.
ponerse a salvo|안전한 곳으로 피하다|Pocas consiguen ponerse a salvo.|무사히 몸을 피하는 것은 드물어요.
al amparo de la noche|밤을 틈타|Salen al amparo de la oscuridad.|어둠을 틈타 나와요.
a merced de|…에 내맡겨진|Quedan a merced de las olas.|파도에 몸을 맡긴 신세가 돼요.
entrar a tiempo|제때 (목소리가) 들어가다|La frase tiene que entrar a tiempo.|문장이 타이밍에 맞춰 들어가야 해요.
atropellarse|말이 급해 엉기다|Si lee deprisa, se atropella.|급히 읽으면 발음이 엉켜요.
dejar respirar|여운·틈을 두다|Deje respirar la imagen.|화면이 숨 쉴 틈을 주세요.
hacer hincapié en|…을 힘주어 강조하다|Haga hincapié en la cifra.|수치에 힘을 주세요.`,
  rule: `## 이 유닛에서 할 수 있게 되는 말
- **Cae la tarde. La manada busca agua.** — 해가 집니다. 무리가 물을 찾습니다.
- **Amenazada por la sequía, la manada emprende el viaje.** — 가뭄에 쫓긴 무리가 길을 떠납니다.
- **Tres meses después, ni rastro del río.** — 석 달 뒤, 강은 흔적도 없습니다.

## 한국어와 비교
한국어 다큐 해설은 '~는데요, ~죠'처럼 말끝으로 호흡을 조절해요. 스페인어 해설은 말끝보다 **문장 길이, 시제, 어순, 쉼**으로 조절해요. 또 같은 내용이라도 스페인어는 음절이 많아 번역 대본이 길어지기 쉬워요. 그래서 '옮기기'만큼 '덜어내기'가 중요해요.

## 규칙 1: 눈앞의 현재
해설은 지금 보이는 일을 **현재**로 말해요. 지난 배경은 완료나 과거, 앞일은 미래로 구별해요.
- La leona **observa**. Sus crías **llevan** dos días sin comer. 암사자가 지켜봅니다. 새끼들은 이틀째 굶었습니다.
- Solo una **sobrevivirá**. 한 마리만 살아남을 것입니다.

## 규칙 2: 긴 절을 줄이는 네 가지
| 긴 문장 | 줄인 문장 | 방법 |
| Como está herido, el ciervo se queda atrás. | **Herido**, el ciervo se queda atrás. | 과거분사구 |
| Cuando cae la noche, salen. | **Al caer** la noche, salen. | al + 원형 |
| Las aves, que son capaces de volar miles de kilómetros... | Las aves, **capaces de** volar miles de kilómetros... | 관계사 빼기 |
| No se ve ninguna nube. | **Ni una** nube. | 명사문 |
분사와 형용사는 꾸미는 말에 **성·수를 맞춰요**: **Agotadas**, las crías se detienen. 문장 앞 분사구의 주인은 본문 주어와 같아야 해요.

## 규칙 3: 화면과 겹치는 말 지우기
- como podemos observar, en la imagen vemos → 삭제
- la totalidad de las crías → **las crías**
- en este preciso momento → **ahora**
- proceden a realizar la puesta → **desovan**
'동사 + 명사' 덩어리(realizar la puesta)는 동사 하나로 바꾸면 짧고 생생해요. 학술 문체의 명사화와 **반대 방향**이에요.

## 규칙 4: 새 정보는 뒤에
듣는 사람은 다시 읽을 수 없어요. 놀라운 말, 새 인물은 문장 끝에 두고 그 앞에서 짧게 쉬어요.
- Desde el fondo del cañón llega **el único que no teme al frío: el cóndor**.

## 문체 층위
| 층위 | 예 | 어디에 |
| 일상 | Los bichos salen cuando oscurece. | 친근한 영상, 아동용 |
| 해설 | Al caer la noche, los animales salen. | 일반 다큐 |
| 문학적 | Cae la noche, y con ella despierta el desierto. | 도입·마무리 |
한 편에 문학적 문장이 계속되면 과해요. 첫머리와 끝에 아껴 써요.

## 중남미와 스페인
중남미 해설은 **computadora, celular, el pasto**를, 스페인은 **ordenador, móvil, la hierba**를 흔히 써요. 더빙은 한 작품 안에서 한쪽으로 통일해요.

## 자주 하는 실수
- ✗ Herida, el ciervo huye. → ✓ **Herido**, el ciervo huye.
- ✗ Al cayendo la noche → ✓ **Al caer** la noche
- ✗ Volando sobre el río, aparece un pez.(나는 것이 물고기로 읽혀요) → ✓ Mientras el águila sobrevuela el río, aparece un pez.
- 모든 문장을 분사구로 시작하면 단조로워요. 짧은 문장과 섞어요.

?? "지친 새들이 쉽니다"를 분사구로 시작하면? :: Agotadas, las aves descansan.
?? "Cuando amanece, regresan"를 al로 줄이면? :: Al amanecer, regresan.

## 요약
| 목표 | 방법 |
| 생생하게 | 현재 시제 |
| 짧게 | 분사구, al + 원형, 명사문 |
| 겹치지 않게 | 화면이 보여 주는 말 삭제 |
| 귀에 남게 | 새 정보는 끝에, 앞에서 쉼 |`,
  sound: { note: `## 내레이션의 속도와 쉼
- **속도:** 다큐 해설은 일상 대화보다 느려요. 대략 1분에 130~150단어를 목표로 잡고, 화면이 말을 할 때는 더 줄여요.
- **쉼:** 쉼표마다 끊지 말고 **뜻 덩어리**로 끊어요. 놀라운 말 바로 앞에서 한 박 쉬면 기대가 생겨요. 연습할 때 짧은 쉼은 /, 긴 쉼은 //로 표시해요.
- **억양:** 문장이 이어지면 쉼 앞에서 살짝 올리거나 유지하고, 끝나면 분명히 내려요. 한국어 해설처럼 끝음을 늘이거나 '~죠' 하듯 올리면 질문처럼 들려요.
- **강세:** 강조는 목소리를 키우기보다 강세 음절을 조금 길게 내요. **depredaDOR, oCÉano**처럼 강세 자리를 지키세요. océano를 네 음절 똑같은 세기로 읽지 않아요.
- **연음:** 자음 + 모음은 이어 읽어요. **las_aves, el_agua, al_amanecer.** 낱말마다 끊으면 시간이 늘어나요. 같은 모음이 만나면 하나로 길게 이어요(la_arena).
- **r과 rr:** **arena**는 한 번 튕기고 **arrecife, río**는 굴려요. 녹음에서는 특히 잘 드러나요.
- **p·t·k:** 마이크 앞에서 '프, 트, 크'처럼 숨이 터지면 잡음이 돼요. 숨을 빼고 '뻬, 떼, 께'에 가깝게 내요.`, lines: `Cae la noche sobre el arrecife.|산호초에 밤이 내립니다.
Al amanecer, las aves regresan a la orilla.|동틀 녘, 새들이 물가로 돌아옵니다.
Agotadas, las crías se detienen en la arena.|지친 새끼들이 모래 위에서 멈춥니다.
Solo una de cada mil llegará a adulta.|천 마리 중 단 한 마리만 어른이 됩니다.
Entre las hojas, alguien acecha.|잎 사이에서 누군가 노리고 있습니다.
Ni una nube. Ni una gota de agua.|구름 한 점 없습니다. 물 한 방울 없습니다.
El océano guarda todavía muchos secretos.|바다는 아직 많은 비밀을 품고 있습니다.` },
  listen: { scene: '자연 다큐의 내레이션(가상의 장면)', lines: `Amanece en el páramo. La niebla lo cubre todo.|고산 황야에 동이 틉니다. 안개가 모든 것을 덮었습니다.
A más de tres mil metros, el frío no perdona.|해발 3천 미터가 넘는 곳, 추위는 사정을 봐주지 않습니다.
Un oso de anteojos despierta antes que el sol.|안경곰 한 마리가 해보다 먼저 깨어납니다.
Hambriento, recorre la ladera en busca de brotes tiernos.|굶주린 곰은 연한 순을 찾아 비탈을 헤맵니다.
Sus crías, curiosas, no se separan de ella.|호기심 많은 새끼들은 어미 곁을 떠나지 않습니다.
Cada planta de este lugar funciona como una esponja.|이곳의 식물 하나하나는 스펀지처럼 움직입니다.
Atrapa la niebla y la devuelve, gota a gota, a los ríos.|안개를 붙잡아 한 방울씩 강으로 돌려보냅니다.
Allá abajo, millones de personas beben de esa agua.|저 아래에서는 수백만 명이 그 물을 마십니다.
La mayoría no lo sabe.|대부분은 그 사실을 모릅니다.`, qs: `장면의 시간대는?|동틀 녘|한낮|해 질 무렵|한밤중 >> Amanece en el páramo.
곰이 찾는 것은?|연한 순|물고기|새의 알|잠자리 >> en busca de brotes tiernos.
식물을 스펀지에 빗댄 까닭은?|안개의 물기를 붙잡아 강으로 보내서|곰에게 푹신한 잠자리가 돼서|추위를 막아 줘서|비를 완전히 가둬 두어서 >> Atrapa la niebla y la devuelve a los ríos.
마지막 문장의 효과는?|짧게 끊어 시청자 자신과의 관련을 깨닫게 한다|곰이 사람을 모른다고 설명한다|과학적 수치를 덧붙인다|다음 장면이 도시임을 알리는 기술적 표시다 >> 짧은 문장이 여운을 남겨요.` },
  read: { title: '녹음 전 더빙 메모', intro: '읽기 전에: 가상의 더빙 감독이 성우에게 보낸 메모예요. 줄여야 할 것과 살려야 할 것을 나눠 보세요.', lines: `La versión original dura cuarenta segundos y nuestro primer guion, cincuenta y dos.|원본은 40초인데 우리 첫 대본은 52초입니다.
No es un fallo del traductor: el español suele necesitar más sílabas que el inglés para decir lo mismo.|번역가의 실수가 아닙니다. 스페인어는 같은 말을 하는 데 영어보다 음절이 더 필요한 경우가 많습니다.
La solución no consiste en correr, porque quien corre deja de narrar y empieza a recitar una lista.|해법은 빨리 읽는 것이 아닙니다. 서두르는 사람은 이야기하기를 멈추고 목록을 읊게 되니까요.
Hay que elegir.|골라야 합니다.
Todo lo que el espectador ya ve puede desaparecer: el color del pelaje, la nieve, el salto.|시청자가 이미 보는 것은 모두 빼도 됩니다. 털 색, 눈, 도약 같은 것들입니다.
Lo que no puede faltar es lo invisible: cuántos días lleva sin comer el zorro y qué arriesga si falla.|빠지면 안 되는 것은 눈에 보이지 않는 것입니다. 여우가 며칠을 굶었는지, 실패하면 무엇을 잃는지 말입니다.
Reserven, además, tres segundos de silencio antes del salto.|또한 도약 직전에 3초의 침묵을 남겨 주십시오.
Ese silencio no es un hueco que haya que rellenar, sino la frase más intensa del episodio.|그 침묵은 채워야 할 빈칸이 아니라 이 회차에서 가장 강렬한 문장입니다.`, qs: `대본이 길어진 원인으로 든 것은?|스페인어가 음절이 더 필요한 경우가 많아서|번역가가 실수해서|영상이 원본보다 짧아져서|성우가 천천히 읽어서 >> No es un fallo del traductor.
빼도 되는 정보는?|화면에 이미 보이는 털 색|여우가 굶은 날수|실패했을 때의 위험|도약 전의 침묵 >> Todo lo que el espectador ya ve.
빨리 읽는 것이 해법이 아닌 이유는?|이야기가 아니라 목록 낭독이 되어서|녹음 장비가 못 따라와서|원본보다 짧아져서|법으로 정해져 있어서 >> deja de narrar y empieza a recitar una lista.
침묵에 대한 평가는?|가장 강렬한 문장과 같다|채워야 할 빈칸이다|편집 실수다|음악으로 덮어야 한다 >> la frase más intensa del episodio.` },
  gate: { qs: `처음 보는 장면, 시간이 부족해요. "Como está muy cansada, la ballena se detiene."를 가장 알맞게 줄이면?|Exhausta, la ballena se detiene.|Exhausto, la ballena se detiene.|Al exhausta, la ballena detiene.|Como exhausta estando, la ballena se detiene. >> 형용사구는 주어(la ballena)에 성을 맞춰요.
"해가 지자 사냥이 시작됩니다."를 12초 장면에 맞게 쓰면?|Al caer el sol, empieza la caza.|Al cayendo el sol, empieza la caza.|En el preciso momento en que se procede a la puesta del astro rey, da comienzo la actividad de la caza.|Al caer el sol, empiezan la caza. >> al + 원형으로 짧게, 주어 la caza는 단수예요.
화면에 눈 덮인 산과 흰 여우가 보여요. 해설로 가장 알맞은 것은?|Lleva nueve días sin probar bocado.|Como pueden ver en pantalla, el zorro es blanco.|Aquí vemos la nieve, que es de color blanco.|En la imagen se observa un zorro sobre la nieve blanca. >> 화면이 못 보여 주는 정보를 말해요.
감독: "Aquí sobra algo." "La totalidad de las hormigas proceden a transportar las hojas."를 고치면?|Las hormigas transportan las hojas.|La totalidad las hormigas transportan de las hojas.|Las hormigas proceden transportando a las hojas.|Las hormigas transporta las hojas. >> 덩어리 표현을 동사 하나로 바꿔요.
새 정보의 긴장을 가장 잘 살린 어순은?|Desde el cielo cae, sin hacer ruido, el búho.|El búho es, digamos, un ave que desde el cielo como vemos cae.|El búho, o sea, cae el búho desde el cielo el búho.|Cae desde el búho el cielo sin ruido. >> 새 주인공을 끝에 둬요.` },
});

U.fill('es', 'S6-08', {
  meet: { scene: '할아버지 댁 안뜰. 시험에 떨어진 손녀가 속담을 즐기는 할아버지와 이야기해요.', lines: `A: No me han dado la plaza, abuelo. Un año entero estudiando para nada.|할아버지, 합격 못 했어요. 일 년 내내 공부한 게 헛수고예요.
B: Para nada, no. Como dice el refrán, no hay mal que por bien no venga.|헛수고는 아니지. 속담에도 있잖니, 화가 복이 되기도 한다고.
A: Eso se dice muy fácil. Me han dejado fuera por dos décimas.|말은 쉽죠. 0.2점 차이로 떨어졌어요.
B: Por dos décimas. O sea, que estuviste a las puertas. La próxima es la tuya.|0.2점이라. 문턱까지 갔다는 거네. 다음번은 네 차례다.
A: No sé si habrá próxima. Estoy por tirar la toalla.|다음이 있을지 모르겠어요. 그만둘까 봐요.
B: Alto ahí. No te ahogues en un vaso de agua: el que la sigue la consigue.|거기 멈춰라. 별것 아닌 일에 주저앉지 마. 끝까지 하는 사람이 얻는 법이야.
A: ¿Y si pongo toda la carne en el asador y vuelvo a fallar?|온 힘을 다 쏟았는데 또 떨어지면요?
B: Pues más sabrás. Pero no pongas todos los huevos en la misma canasta: busca además un trabajo de medio tiempo.|그럼 더 배우겠지. 다만 한곳에 다 걸지는 마라. 시간제 일도 함께 알아보고.
A: Eso sí me convence. Más vale prevenir que curar, ¿no?|그건 설득되네요. 유비무환이라는 거죠?
B: ¿Ves? Ya hablas como una vieja. Anda, come, que las penas con pan son menos.|봐라, 벌써 노인처럼 말하는구나. 자, 먹어. 배가 부르면 시름도 덜하다.` },
  listen: { scene: '라디오의 말 유래 코너', lines: `Hoy rescatamos tres expresiones que usamos sin pensar en su origen.|오늘은 유래를 생각하지 않고 쓰는 표현 셋을 건져 올립니다.
La primera, "tirar la toalla", viene del boxeo.|첫째, "수건을 던지다"는 권투에서 왔습니다.
El entrenador la arroja al cuadrilátero para detener el combate y proteger a su pupilo.|코치는 선수를 보호하려고 링에 수건을 던져 경기를 멈춥니다.
La segunda, "quemar las naves", significa cerrarse uno mismo la retirada.|둘째, "배를 불태우다"는 스스로 퇴로를 끊는다는 뜻입니다.
Se suele asociar con Hernán Cortés, aunque, según las crónicas, sus barcos no ardieron: los hizo encallar y desguazar.|흔히 에르난 코르테스를 떠올리지만, 연대기에 따르면 그의 배는 불타지 않았고 좌초시켜 해체했습니다.
Como ven, la frase es más vistosa que la historia.|보시다시피 표현이 역사보다 더 화려합니다.
La tercera, "no hay moros en la costa", recuerda los siglos en que se vigilaba el litoral español por miedo a los ataques desde el mar.|셋째, "해안에 무어인이 없다"는 바다의 습격을 두려워해 스페인 해안을 감시하던 시절을 떠올리게 합니다.
Hoy quiere decir simplemente que nadie nos ve, que hay vía libre.|오늘날에는 그저 보는 사람이 없다, 지나가도 된다는 뜻입니다.
Conviene usarla con tacto, pues nació de un conflicto entre pueblos.|민족 간의 갈등에서 생긴 말이니 조심해서 쓰는 것이 좋습니다.`, qs: `"tirar la toalla"의 유래는?|권투에서 코치가 경기를 멈추는 동작|목욕탕의 관습|항해 중의 신호|투우의 동작 >> viene del boxeo.
코르테스의 배에 대한 설명은?|불태운 것이 아니라 좌초시켜 해체했다고 한다|모두 불에 탔다|적이 불태웠다|배는 그대로 돌아갔다 >> sus barcos no ardieron.
"no hay moros en la costa"의 오늘날 뜻은?|보는 사람이 없으니 괜찮다|위험이 닥쳤다|바다가 잔잔하다|손님이 오지 않는다 >> hay vía libre.
셋째 표현에 덧붙인 주의는?|갈등에서 생긴 말이니 배려해서 쓰라|절대 써서는 안 되는 말이다|문어에만 써라|스페인 밖에서는 통하지 않는다 >> Conviene usarla con tacto.` },
  read: { title: '일화: 어머니의 냄비', intro: '읽기 전에: 가상의 수필이에요. 속담과 관용구가 이야기의 어느 대목에서 쓰이는지, 글자 뜻과 속뜻을 함께 생각해 보세요.', lines: `Cuando abrí mi pequeño restaurante, puse toda la carne en el asador: los ahorros, las vacaciones y hasta el auto.|작은 식당을 열 때 나는 모든 것을 쏟아부었다. 저축, 휴가, 심지어 차까지.
Mi madre, que de negocios sabía más que yo, me advirtió que quien mucho abarca poco aprieta.|장사를 나보다 잘 아는 어머니는 욕심이 많으면 아무것도 제대로 못 한다고 경고했다.
No le hice caso y ofrecí en la carta sesenta platos.|나는 귀담아듣지 않고 차림표에 예순 가지 요리를 올렸다.
A los tres meses la despensa era un caos y los clientes, cuatro gatos.|석 달 뒤 식료품 창고는 난장판이었고 손님은 손에 꼽을 정도였다.
Estuve a punto de tirar la toalla.|나는 거의 포기할 뻔했다.
Entonces ella apareció con su olla vieja y, sin reproches, preparó un solo guiso.|그때 어머니가 낡은 냄비를 들고 나타나, 한마디 타박도 없이 스튜 한 가지를 끓였다.
"Haz poco y hazlo bien", me dijo, "que lo demás vendrá rodado".|"적게 하되 제대로 해라. 나머지는 저절로 따라온다." 어머니가 말했다.
Hoy la carta cabe en media hoja y los sábados hay que reservar.|지금 차림표는 반 장에 들어가고, 토요일에는 예약해야 한다.
Va a resultar que el diablo sabe más por viejo que por diablo.|결국 악마가 많이 아는 건 악마라서가 아니라 오래 살아서인 모양이다.`, qs: `"puse toda la carne en el asador"의 속뜻은?|가진 것을 모두 걸었다|고기 요리를 주 메뉴로 삼았다|요리를 태웠다|재료를 낭비하지 않았다 >> 저축, 휴가, 차까지 쏟았어요.
어머니의 경고 "quien mucho abarca poco aprieta"가 겨냥한 것은?|지나치게 많은 일을 벌이는 것|게으름|비싼 가격|손님에게 불친절한 것 >> 예순 가지 요리로 이어져요.
"los clientes, cuatro gatos"는?|손님이 거의 없었다|손님이 정확히 네 명이었다|고양이가 드나들었다|손님이 까다로웠다 >> cuatro gatos는 몇 안 되는 사람이에요.
마지막 문장이 말하는 것은?|어머니의 지혜는 경험에서 왔다|어머니가 심술궂었다|나이가 들면 요리를 못한다|성공은 운이었다 >> más sabe el diablo por viejo.` },
  gate: { qs: `발표를 망친 동료를 위로할 때 가장 알맞은 말은?|No le des más vueltas: al mejor cazador se le escapa la liebre.|No le des más vueltas: cría cuervos y te sacarán los ojos.|Ya sabes: a cada cerdo le llega su San Martín.|Pues mira: el que mucho habla, mucho yerra. >> 고수도 실수한다는 말이 위로가 돼요. 나머지는 탓하는 속담이에요.
"실패한 게 오히려 잘됐을지도 몰라."를 속담으로 하면?|No hay mal que por bien no venga.|No hay bien que por mal no venga nunca.|Más vale pájaro en mano que ciento volando.|Zapatero, a tus zapatos. >> 나쁜 일에서 좋은 일이 나온다는 뜻이에요.
"사소한 일로 너무 걱정하지 마."는?|No te ahogues en un vaso de agua.|No te ahogues en una gota de mar.|No tires la casa por la ventana.|No busques tres patas al pájaro. >> ahogarse en un vaso de agua가 정형이에요. tirar la casa por la ventana는 돈을 펑펑 쓰는 것이에요.
속담을 여는 말로 알맞은 것은?|Como dice el refrán,|Como dice de el refrán,|Como el refrán se dice que de,|Según dicen el refrán, >> Como dice el refrán이 정형구예요.
"quemar las naves"를 알맞게 쓴 것은?|Dejó su empleo y vendió el departamento para irse: quemó las naves.|Se le quemó la comida: quemó las naves.|Tomó un barco de vacaciones: quemó las naves.|Guardó sus ahorros por si acaso: quemó las naves. >> 돌아갈 길을 스스로 끊는 결단이에요.` },
});

U.fill('es', 'S6-09', {
  meet: { scene: '금요일 저녁, 친구 셋의 수다. 화제가 쉴 새 없이 바뀌고 새로 온 친구가 끼어들 틈을 찾아요.', lines: `A: ¿A que no saben a quién vi ayer en el súper? ¡Al profe de mate!|어제 마트에서 누구 봤게? 수학 쌤!
B: ¡No manches! ¿El que nos reprobó a medio grupo?|말도 안 돼! 우리 반 절반을 낙제시킨 그 사람?
A: Ese mero. Iba en chanclas, comprando croquetas para gato.|바로 그 사람. 슬리퍼 끌고 고양이 사료 사고 있더라.
C: A ver, a ver, que me perdí. ¿Cuál profe?|잠깐 잠깐, 나 놓쳤어. 어느 쌤?
B: El de la prepa, güey. Luego te cuento, porque está larguísimo.|고등학교 때 그 쌤 있잖아. 나중에 얘기해 줄게, 엄청 길어.
C: Hablando de gatos, ¿qué creen? Adopté uno el finde y ya me destrozó el sillón.|고양이 얘기 나와서 말인데, 있잖아. 주말에 하나 입양했는데 벌써 소파를 작살냈어.
A: ¡Qué fuerte! Oye, ¿y tu roomie no era alérgico?|대박! 근데 네 룸메 알레르기 있지 않았어?
C: Pues sí, por eso andamos medio peleados.|응, 그래서 우리 좀 사이가 안 좋아.
B: Ahí sí te pasaste, la neta. Avísale antes, ¿no?|그건 솔직히 네가 심했다. 미리 말은 해야지.
C: Ya sé, ya sé. Total, que le voy a invitar unos tacos para contentarlo.|알아, 안다고. 그래서 결국 타코 사 주면서 풀려고.` },
  listen: { scene: '친구가 보낸 긴 음성 메시지(스페인 구어, 가상)', lines: `Tía, perdona el audio, que voy fatal de tiempo y escribir me da una pereza tremenda.|야, 음성 메시지 미안. 시간이 너무 없고 타자 치기 진짜 귀찮아.
Nada, que lo del sábado se cae.|별건 아닌데, 토요일 약속 깨졌어.
Resulta que a Dani le toca currar y el pobre está que trina.|다니가 일을 해야 한대. 불쌍하게 완전 열받았어.
Y yo sin él no voy, que luego me quedo colgada toda la noche.|그리고 난 걔 없이는 안 가. 밤새 붕 떠 있게 되거든.
¿Lo pasamos al finde que viene o qué?|다음 주말로 미룰까, 어쩔까?
Ah, y otra cosa, que se me va la olla: ¿te dejaste una sudadera en mi casa?|아, 그리고 또 하나, 깜빡할 뻔했네. 너 우리 집에 후드티 두고 갔어?
Porque mi hermano la lleva puesta desde el lunes, el muy jeta.|내 동생이 월요일부터 그거 입고 다녀, 뻔뻔한 놈.
Bueno, te dejo, que me cierran el súper.|그럼 끊을게, 마트 문 닫아.
¡Un beso y me dices!|뽀뽀 보내고, 답 줘!`, qs: `토요일 약속은 어떻게 됐나요?|취소됐다|그대로 한다|장소만 바뀌었다|시간이 앞당겨졌다 >> lo del sábado se cae.
"está que trina"는?|몹시 화가 나 있다|신이 나서 노래한다|잠이 들었다|아프다 >> 화가 단단히 났다는 구어예요.
"se me va la olla"가 여기서 뜻하는 것은?|깜빡하다, 정신이 없다|냄비를 잃어버렸다|화를 내다|배가 고프다 >> 잊을 뻔한 용건을 꺼내요.
후드티를 입고 있는 사람은?|화자의 남동생|다니|듣는 사람|화자 >> mi hermano la lleva puesta.` },
  read: { title: '단체 대화방', intro: '읽기 전에: 가상의 대화방이에요. 줄임말과 구어를 표준어로 바꿔 보고, 화제가 어디서 바뀌는지 표시해 보세요.', lines: `Vale: ¿¿Ya vieron el correo de la uni?? Se cancelan las clases del lunes.|발레: 학교 메일 봤어?? 월요일 수업 휴강이야.
Beto: ¡No me digas! Y yo que me desvelé haciendo la expo 😩|베토: 말도 안 돼! 난 발표 준비하느라 밤새웠는데.
Vale: Pues ya la tienes lista, ni modo.|발레: 그럼 미리 다 해 둔 거네, 어쩌겠어.
Ana: xq la cancelan?|아나: 왜 휴강인데?
Vale: Por lo del agua. No hay ni en los baños.|발레: 물 때문에. 화장실에도 안 나와.
Beto: Cambiando de tema, ¿quién se apunta al cine hoy?|베토: 화제를 바꿔서, 오늘 영화 갈 사람?
Ana: Yo paso, ando sin un peso.|아나: 난 패스, 돈이 한 푼도 없어.
Beto: Yo invito las palomitas, no seas.|베토: 팝콘은 내가 살게, 그러지 마.
Ana: Bueno, ya, me convenciste 🙄 a q hora?|아나: 알았어, 설득됐다. 몇 시야?
Vale: A las 8. Y porfa sean puntuales, que la otra vez nos perdimos el inicio x su culpa.|발레: 8시. 제발 시간 맞춰 와. 지난번에 너희 때문에 앞부분 놓쳤잖아.`, qs: `"ni modo"의 뜻은?|어쩔 수 없지|절대 안 돼|어떤 방식도 없어|당장 해 >> 멕시코 등에서 흔한 체념의 말이에요.
"xq"는 무엇의 줄임말인가요?|por qué|para qué no|que sí|porque no >> ¿por qué?를 줄였어요.
화제를 바꾸는 데 쓴 말은?|Cambiando de tema|Pues ya la tienes lista|No me digas|Bueno, ya >> 영화 이야기로 넘어가요.
아나의 마음이 바뀐 까닭은?|베토가 팝콘을 사겠다고 해서|영화가 무료라서|수업이 다시 생겨서|발레가 화를 내서 >> Yo invito las palomitas.` },
  gate: { qs: `처음 낀 회식에서 다들 옆 부서 결혼 소식에 들떠 있어요. 한마디 보태면?|¡No me digas! ¿Y para cuándo es la boda?|Procedo a manifestar mi enhorabuena al respecto.|¿Qué boda? Yo quiero hablar de mi informe.|¡Ni modo! Qué pena por ellos. >> 놀라며 받고 질문으로 잇는 것이 자연스러워요.
화제를 놓쳤을 때 끼어드는 말은?|A ver, a ver, que me perdí. ¿De quién hablan?|En consecuencia, solicito una aclaración.|Total, que no. Adiós.|Me pierdo ustedes, repitan todo ya. >> a ver + 사정 설명(que) + 질문이에요. 스페인에서는 ¿De quién habláis?예요.
"그 얘기 나온 김에, 나 이사해."는?|Hablando de eso, me mudo.|Hablando a eso, me muevo.|Dicho sea sin embargo, me mudo de.|Hablado de eso, me he mudando. >> hablando de eso가 화제를 이어 바꿔요. 이사하다는 mudarse예요.
친구의 "¡Te vas a caer de espaldas!"에 반응하면?|¡A ver, suéltalo ya!|Tranquilo, tengo cuidado con el suelo.|No, gracias, prefiero sentarme a comer.|¿Por qué quieres empujarme? >> '놀라 자빠질걸'이라는 관용 표현이라 어서 말하라고 받아요.
처음 만난 상사 앞에서 "¡Qué fuerte!" 대신 쓸 말은?|¿De verdad? No me lo esperaba.|¡No manches, güey!|¡Qué pasada, tío!|¡Te pasaste, la neta! >> 격식 있는 자리에는 중립적인 말이 안전해요.` },
});

U.fill('es', 'S6-10', {
  listen: { scene: '말하기 동호회의 즉흥 발표: 주제 "심심함의 중요성"(가상)', lines: `La importancia de aburrirse... Pues miren, me ha tocado justo lo que menos sé hacer.|심심함의 중요성이라… 자, 하필 제가 가장 못하는 게 걸렸네요.
Para empezar, pregúntense cuándo fue la última vez que esperaron algo sin mirar el teléfono.|우선, 전화를 보지 않고 무언가를 기다린 게 마지막으로 언제였는지 자문해 보세요.
¿Ayer? ¿La semana pasada? Yo, sinceramente, no me acuerdo.|어제? 지난주? 저는 솔직히 기억이 안 납니다.
Me gustaría destacar dos cosas.|두 가지를 강조하고 싶습니다.
La primera: cuando no pasa nada, la cabeza empieza a inventar.|첫째, 아무 일도 없을 때 머리는 지어내기 시작합니다.
La segunda, eh... ¿cómo decirlo?... que aburrirse también es escucharse.|둘째, 음… 뭐라고 할까요… 심심해한다는 건 자기 말을 듣는 것이기도 합니다.
No digo que haya que pasarse la tarde mirando la pared.|오후 내내 벽을 보고 있어야 한다는 말은 아닙니다.
Lo que quiero decir es que un rato vacío no es un rato perdido.|제가 하려는 말은 빈 시간이 버린 시간은 아니라는 것입니다.
Así que hoy, en el autobús, dejen el celular en el bolsillo. A ver qué se les ocurre.|그러니 오늘 버스에서는 휴대전화를 주머니에 두세요. 무엇이 떠오르는지 봅시다.`, qs: `발표를 여는 방식은?|주제가 자기 약점이라고 솔직히 말한다|통계를 제시한다|사과를 길게 한다|남의 말을 길게 인용한다 >> lo que menos sé hacer.
첫 번째 요점은?|아무 일 없을 때 머리가 지어내기 시작한다|기다림은 시간 낭비다|전화가 창의력을 키운다|벽을 보면 좋다 >> la cabeza empieza a inventar.
"¿cómo decirlo?"의 역할은?|생각할 시간을 벌며 이어 간다|청중에게 답을 요구한다|발표를 마친다|앞 말을 취소한다 >> 막힐 때 쓰는 연결 말이에요.
맺음의 방식은?|오늘 해 볼 행동을 권한다|첫 문장을 그대로 반복한다|질문을 받겠다고만 한다|새 주제를 시작한다 >> dejen el celular en el bolsillo.` },
  read: { title: '2분을 채우는 법', intro: '읽기 전에: 가상의 말하기 안내 글이에요. 틀의 순서와, 막혔을 때 쓸 말을 뽑아 보세요.', lines: `Nadie improvisa de la nada: quien parece hacerlo suele llevar un esqueleto en la cabeza.|아무것도 없이 즉흥으로 말하는 사람은 없다. 그렇게 보이는 사람은 대개 머릿속에 뼈대를 지니고 있다.
El más sencillo consta de tres preguntas: qué pasa, por qué importa y qué hacemos.|가장 간단한 뼈대는 세 질문이다. 무슨 일인가, 왜 중요한가, 무엇을 할 것인가.
Antes de abrir la boca, conceda cinco segundos al silencio.|입을 열기 전에 5초의 침묵을 허락하라.
Lo que a usted le parece una eternidad, al público le parece aplomo.|당신에게 영원처럼 느껴지는 것이 청중에게는 침착함으로 보인다.
Empiece por lo concreto, una escena o una pregunta, y no por definiciones de diccionario.|사전 정의가 아니라 장면이나 질문 같은 구체적인 것에서 시작하라.
Si se queda en blanco, no pida perdón: repita la última idea con otras palabras.|머리가 하얘지면 사과하지 말고, 마지막 생각을 다른 말로 되풀이하라.
Fórmulas como "dicho de otro modo" o "pongamos un ejemplo" regalan unos segundos preciosos.|"달리 말하면"이나 "예를 들어 봅시다" 같은 말은 귀한 몇 초를 벌어 준다.
Y cuando llegue al final, anúncielo y cállese; lo peor de una improvisación suele ser su quinta despedida.|끝에 이르면 끝을 알리고 입을 닫아라. 즉흥 발표에서 가장 나쁜 것은 대개 다섯 번째 작별 인사다.`, qs: `제시한 뼈대의 순서는?|무슨 일, 왜 중요, 무엇을 할까|정의, 역사, 통계|감사, 사과, 요약|질문, 답, 농담 >> qué pasa, por qué importa y qué hacemos.
처음의 침묵은 청중에게 어떻게 보이나요?|침착함|준비 부족|무례함|끝났다는 신호 >> al público le parece aplomo.
머리가 하얘졌을 때의 조언은?|마지막 생각을 다른 말로 되풀이한다|바로 사과한다|원고를 달라고 한다|발표를 끝낸다 >> repita la última idea.
"su quinta despedida"가 꼬집는 것은?|끝낸다면서 자꾸 이어 가는 것|인사를 하지 않는 것|다섯 명에게 인사하는 것|너무 짧게 끝내는 것 >> anúncielo y cállese.` },
  gate: { qs: `뜻밖의 주제 "낮잠"을 받았어요. 가장 좋은 첫마디는?|¿Quién no ha cerrado los ojos cinco minutos y ha despertado una hora después?|La siesta, según el diccionario, es la siesta, o sea, una siesta.|Perdón, perdón, yo de esto no sé absolutamente nada y lo siento.|En conclusión, muchas gracias por su atención. >> 구체적인 장면·질문으로 열어요.
말이 막혔어요. 자연스럽게 이으려면?|Dicho de otro modo, …|Sin otro particular, …|Queda prohibido, …|A tenor de lo dispuesto, … >> 앞 생각을 다시 말하며 시간을 벌어요.
"제가 말하려는 것은 휴식도 일의 일부라는 점입니다."는?|Lo que quiero decir es que descansar también es parte del trabajo.|El que quiero decir es que descansando también es parte del trabajo.|Lo que quiero decir de es descansar también parte trabajo.|Que lo quiero decir es que descanse también sea parte del trabajo. >> lo que ... es que + 직설법이에요.
청중: "¿Y quien no puede permitirse una siesta?" 알맞은 답은?|Buena observación. No todos pueden, y precisamente por eso habría que hablar de los horarios.|Eso no es mi problema; el tema era otro y ya he terminado.|Sí. No. Depende. Siguiente pregunta, por favor.|Tiene razón en todo, así que retiro mi presentación entera. >> 질문을 받아 주고 자기 논지로 이어요.
맺음말로 알맞은 것은?|Y con esto termino: defender el descanso es defender el buen trabajo.|Y bueno, pues eso, y tal, no sé, ya está, creo.|Para empezar, me gustaría destacar tres cosas nuevas.|Y para terminar, antes de empezar, una definición. >> 끝을 알리고 핵심 한 문장으로 닫아요.` },
});

U.fill('es', 'S6-11', {
  meet: { scene: '공장 방문 전 회의실. 한국에서 온 방문객과 현지 담당자 사이에서 통역을 해요.', lines: `A: Bienvenidos. La planta abrió en 2009 y hoy trabajan aquí trescientas veinte personas.|환영합니다. 이 공장은 2009년에 문을 열었고 지금 320명이 일하고 있습니다.
B: Un momento, que lo traduzco. ... Listo, continúe.|잠깐만요, 통역하겠습니다. … 됐습니다, 계속하세요.
A: Producimos unas cuarenta mil piezas al mes, de las cuales el sesenta por ciento se exporta.|월 약 4만 개를 생산하는데, 그중 60퍼센트를 수출합니다.
B: Disculpe, ¿podría precisar si ha dicho sesenta o setenta por ciento?|죄송하지만 60퍼센트라고 하셨는지 70퍼센트라고 하셨는지 정확히 말씀해 주시겠어요?
A: Sesenta. Seis, cero.|60입니다. 육, 영이요.
B: Gracias. La señora pregunta cuál es el principal mercado.|감사합니다. 여사님이 가장 큰 시장이 어디냐고 물으십니다.
A: Norteamérica, aunque desde el año pasado Asia está creciendo más rápido.|북미입니다. 다만 작년부터는 아시아가 더 빠르게 성장하고 있어요.
B: Dice que les interesaría ver la línea de control de calidad.|품질 관리 라인을 보고 싶다고 하십니다.
A: Con mucho gusto, pero allí es obligatorio usar casco y no se pueden tomar fotos.|기꺼이요. 다만 그곳은 안전모가 필수이고 사진은 찍을 수 없습니다.
B: Se lo explico antes de entrar.|들어가기 전에 설명해 드리겠습니다.` },
  listen: { scene: '공장 안내 설명. 끝까지 듣고 수치, 순서, 논리 관계를 메모해 보세요(가상).', lines: `Antes de pasar, les pido tres cosas.|들어가시기 전에 세 가지를 부탁드립니다.
Primera: pónganse el casco y los lentes de protección.|첫째, 안전모와 보안경을 착용해 주세요.
Segunda: no crucen la línea amarilla, ni siquiera para mirar de cerca.|둘째, 가까이 보기 위해서라도 노란 선은 넘지 마세요.
Tercera: si suena la alarma, salgan por la puerta verde, no por donde entraron.|셋째, 경보가 울리면 들어오신 곳이 아니라 초록색 문으로 나가세요.
A su izquierda ven las prensas, que funcionan las veinticuatro horas en tres turnos.|왼쪽에 보이는 것은 프레스로, 3교대로 24시간 가동합니다.
Al fondo está el área de pintura, donde hace dos años redujimos el consumo de agua en un treinta y cinco por ciento.|안쪽은 도장 구역인데, 2년 전 이곳의 물 사용량을 35퍼센트 줄였습니다.
No fue gracias a máquinas nuevas, sino a una idea de los propios operarios.|새 기계 덕분이 아니라 작업자들 스스로 낸 아이디어 덕분이었습니다.
El recorrido dura unos veinticinco minutos y terminaremos en el comedor.|견학은 25분쯤 걸리며 구내식당에서 마칩니다.`, qs: `경보가 울리면?|초록색 문으로 나간다|들어온 문으로 나간다|노란 선 안에 모인다|식당에서 기다린다 >> salgan por la puerta verde, no por donde entraron.
물 사용량 감축 폭과 시기는?|2년 전, 35%|25년 전, 35%|2년 전, 25%|3년 전, 24% >> hace dos años ... treinta y cinco por ciento.
감축이 가능했던 이유는?|작업자들의 아이디어|새 기계 도입|교대제 변경|수도 요금 인상 >> No fue gracias a máquinas nuevas, sino a una idea de los operarios.
메모할 때 "no ... sino ..."는 어떻게 표시해야 하나요?|앞을 부정하고 뒤를 택하는 대조로|두 가지 모두 원인으로|시간 순서로|조건 관계로 >> 논리 관계가 빠지면 뜻이 뒤집혀요.` },
  gate: { qs: `안내자의 "Pónganse el casco."를 옆 사람에게 간접으로 전하면?|Dice que nos pongamos el casco.|Dice que nos ponemos el casco ayer.|Dice que ponerse el casco nosotros.|Dice que nos pondríamos el casco de. >> 지시를 전할 때는 decir que + 접속법이에요.
"Un treinta y cinco por ciento menos."의 메모로 정확한 것은?|−35 %|35 %↑|−25 %|53 %↓ >> menos는 감소예요. 수치와 방향을 함께 적어요.
잘 못 들은 고유명사를 확인하면?|¿Podría repetir el nombre de la empresa, por favor?|Invento un nombre parecido y sigo.|¿Qué? No se le entiende nada a usted.|¿Podría repetirme de la nombre del empresa de? >> 추측하지 말고 정중히 확인해요.
방문객의 한국어 "생각보다 규모가 크네요."를 통역하면?|Dice que es más grande de lo que imaginaba.|Dice que es más grande que lo imaginaba de.|Dice que es tan grande como nunca pensará.|Dice que es el grande de imaginar. >> más ... de lo que + 동사예요.
통역을 위해 말을 잠시 끊어 달라고 하면?|Si le parece, haga una pausa cada dos o tres frases para que pueda traducirlo.|Cállese un momento, que habla demasiado.|Si le parece, hace pausa para que traduzco.|Siga sin parar, ya lo traduciré mañana. >> para que + 접속법(pueda)이에요.` },
});

U.fill('es', 'S6-12', {
  listen: { scene: '팀장과 팀원의 일대일 면담(가상). 팀장이 어떻게 듣고 되받는지 살펴보세요.', lines: `Gracias por venir. Antes de darte mi opinión, me gustaría saber cómo te has sentido este trimestre.|와 줘서 고마워요. 내 의견을 말하기 전에 이번 분기를 어떻게 느꼈는지 듣고 싶어요.
La verdad, agotada. Siento que apago incendios y que nadie lo nota.|솔직히 지쳤어요. 급한 불만 끄는데 아무도 몰라주는 느낌이에요.
O sea, que haces mucho trabajo urgente que no se ve. ¿Lo he entendido bien?|그러니까 눈에 안 띄는 급한 일을 많이 한다는 거네요. 내가 제대로 이해했나요?
Sí. Y luego me preguntan por qué va retrasado mi proyecto.|네. 그러고는 제 프로젝트가 왜 늦느냐고 물어요.
Es comprensible que te moleste. Parte de eso es culpa mía, porque no puse límites a las peticiones.|속상할 만해요. 요청에 선을 긋지 않은 내 탓도 있어요.
No esperaba oír eso.|그 말은 예상 못 했어요.
Dicho esto, me preocupa que no hayas avisado cuando viste que no llegabas.|그렇긴 한데, 마감을 못 맞출 걸 알았을 때 알리지 않은 건 걱정돼요.
Tienes razón. Pensé que podría con todo.|맞아요. 다 해낼 수 있을 줄 알았어요.
¿Qué te parece si fijamos un día a la semana sin urgencias y lo revisamos en un mes?|일주일에 하루는 긴급 업무 없는 날로 정하고 한 달 뒤에 점검하면 어떨까요?
Me parece bien. Y yo me comprometo a avisar antes.|좋아요. 저도 더 일찍 알리겠다고 약속할게요.`, qs: `팀장이 먼저 한 일은?|팀원의 느낌을 물었다|평가 점수를 알렸다|지각을 지적했다|새 업무를 맡겼다 >> me gustaría saber cómo te has sentido.
"¿Lo he entendido bien?"의 역할은?|들은 내용을 요약해 확인한다|팀원의 말을 의심한다|면담을 끝낸다|책임을 떠넘긴다 >> 바꿔 말하고 확인하는 경청이에요.
팀장이 지적한 문제는?|늦어질 것을 알리지 않은 것|급한 일을 거절한 것|동료와 다툰 것|회의에 빠진 것 >> me preocupa que no hayas avisado.
합의한 내용이 아닌 것은?|급여를 올린다|주 하루는 긴급 업무 없이 보낸다|한 달 뒤 점검한다|팀원이 더 일찍 알린다 >> 급여 얘기는 없었어요.` },
  read: { title: '팀장 안내서: 피드백의 순서', intro: '읽기 전에: 가상의 사내 안내문이에요. 권하는 것과 말리는 것을 두 칸으로 나눠 보세요.', lines: `Una buena conversación de evaluación empieza mucho antes de sentarse: con ejemplos concretos apuntados.|좋은 평가 면담은 자리에 앉기 훨씬 전, 구체적인 사례를 적어 두는 데서 시작한다.
"Eres poco comprometido" es un juicio; "faltaste a dos de las últimas tres reuniones" es un hecho que se puede hablar.|"당신은 헌신이 부족해"는 판단이고, "최근 회의 세 번 중 두 번을 빠졌어"는 대화할 수 있는 사실이다.
Convendría describir primero la conducta, después su efecto y solo entonces pedir una explicación.|먼저 행동을 묘사하고 그다음 영향을 말한 뒤, 그때 비로소 설명을 구하는 것이 좋다.
Envolver la crítica entre dos elogios vacíos rara vez funciona: la gente aprende a desconfiar de los elogios.|빈 칭찬 두 개 사이에 비판을 끼워 넣는 방식은 좀처럼 통하지 않는다. 사람들은 칭찬을 의심하게 된다.
Quien dirige debería hablar menos de lo que escucha.|이끄는 사람은 듣는 것보다 적게 말해야 한다.
Si aparece un conflicto, no se apresure a repartir culpas.|갈등이 드러나면 성급히 잘잘못을 나누지 마라.
Pregunte qué necesita cada parte y qué estaría dispuesta a cambiar.|각자에게 무엇이 필요하고 무엇을 바꿀 뜻이 있는지 물어라.
Termine con un acuerdo que tenga fecha, porque un propósito sin plazo no es más que un deseo.|날짜가 있는 합의로 끝내라. 기한 없는 다짐은 소망에 지나지 않는다.`, qs: `"대화할 수 있는 사실"의 예는?|최근 회의 세 번 중 두 번 불참|헌신이 부족하다|태도가 나쁘다|믿음직하지 않다 >> 관찰 가능한 행동이에요.
권하는 말하기 순서는?|행동, 영향, 설명 요청|설명 요청, 판단, 행동|칭찬, 비판, 칭찬|영향, 책임 추궁, 합의 >> primero la conducta, después su efecto.
칭찬 사이에 비판을 끼우는 방식의 문제는?|칭찬 자체를 의심하게 만든다|시간이 너무 짧아진다|비판이 더 거칠어진다|법에 어긋난다 >> la gente aprende a desconfiar de los elogios.
마지막 조언의 핵심은?|기한이 있는 합의를 만든다|합의는 하지 않는다|바람을 말하고 끝낸다|다음 면담을 없앤다 >> un propósito sin plazo no es más que un deseo.` },
  gate: { qs: `성과가 떨어진 팀원과의 면담을 여는 말로 가장 알맞은 것은?|He notado que las dos últimas entregas llegaron tarde y quería saber cómo estás.|Últimamente no sirves para nada. ¿Qué te pasa?|Todo va perfecto, no hay nada de que hablar.|He notado de que eres un persona poco serio. >> 관찰한 사실 + 상대 상태를 묻기예요. notar que에는 de가 없어요.
"그런 기분이 드는 것도 이해가 돼요."는?|Entiendo que te sientas así.|Entiendo que te sientes así como si.|Entiendo de que te sentir así.|Te entiendo que te sentirás así ayer. >> 공감의 entender que + 접속법(sientas)이에요.
"일정 때문에 힘든 게 아닌지 걱정돼요."는?|Me preocupa que los plazos te estén agobiando.|Me preocupa que los plazos te están agobiando de.|Me preocupo que los plazos te agobiarán.|Me preocupa de los plazos estar agobiando te que. >> me preocupa que + 접속법이에요.
원인을 함께 찾는 질문은?|¿Qué es lo que más te está frenando?|¿Por qué siempre lo haces todo mal?|Es culpa tuya, ¿verdad que sí?|¿No podrías simplemente trabajar y ya? >> 열린 질문이 원인을 드러내요.
목표 합의를 제안하면?|¿Qué te parece si fijamos dos prioridades y las revisamos el día quince?|Vas a hacer lo que yo diga sin rechistar.|¿Qué te parece si fijemos algo algún día quizás?|A ver si un día de estos mejoras, ¿eh? >> ¿Qué te parece si + 직설법 현재, 날짜를 넣어요.` },
});

U.fill('es', 'S6-13', {
  meet: { scene: '지도 교수 연구실. 석사생이 논문 서론 초안을 두고 연구 질문을 다듬어요.', lines: `A: Aquí escribe que su trabajo "trata sobre las redes sociales y los jóvenes". ¿Qué quiere averiguar exactamente?|여기 논문이 "소셜 미디어와 청년에 관한 것"이라고 썼네요. 정확히 뭘 알아내려는 거죠?
B: Si leer noticias en redes influye en la confianza que los universitarios tienen en la prensa.|소셜 미디어로 뉴스를 읽는 것이 대학생의 언론 신뢰에 영향을 주는지요.
A: Eso ya es una pregunta. Escríbalo así: "Este trabajo se propone analizar...".|그게 바로 질문이에요. "본 연구는 …을 분석하고자 한다"라고 쓰세요.
B: De acuerdo. Y luego cito a varios autores que dicen lo mismo.|네. 그다음에 같은 말을 하는 저자 여럿을 인용하고요.
A: No los amontone. Agrúpelos por postura y diga en qué se queda corta cada una.|쌓아 놓지 말아요. 입장별로 묶고 각 입장이 어디서 부족한지 말하세요.
B: ¿Puedo criticar a investigadores con tanta trayectoria?|경력이 그렇게 많은 연구자를 비판해도 될까요?
A: Puede y debe, con argumentos. "A diferencia de estos estudios, aquí se distingue entre..." no ofende a nadie.|논거가 있으면 할 수 있고 해야 해요. "이 연구들과 달리 여기서는 …을 구별한다"는 누구도 기분 상하게 하지 않아요.
B: Mi muestra es pequeña: ochenta estudiantes de una sola facultad.|제 표본은 작아요. 한 단과대 학생 80명이에요.
A: Dígalo usted antes de que se lo diga el tribunal, y no generalice más allá.|심사 위원이 말하기 전에 먼저 밝히고, 그 이상으로 일반화하지 마세요.` },
  listen: { scene: '학위 논문 심사의 한 장면(가상의 연구)', lines: `He leído su trabajo con interés, pero tengo una objeción de fondo.|논문을 흥미롭게 읽었습니다만 근본적인 이의가 하나 있습니다.
Usted concluye que las redes reducen la confianza en la prensa.|당신은 소셜 미디어가 언론 신뢰를 떨어뜨린다고 결론짓습니다.
¿No podría ocurrir justo al revés, que quienes desconfían de los periódicos se refugien en las redes?|정반대로, 신문을 불신하는 사람이 소셜 미디어로 피신하는 것일 수도 있지 않습니까?
Es una posibilidad que no puedo descartar con estos datos.|이 자료로는 배제할 수 없는 가능성입니다.
El cuestionario se aplicó una sola vez, de modo que no permite establecer qué fue primero.|설문을 한 번만 실시했기 때문에 무엇이 먼저였는지 확정할 수 없습니다.
Por eso, en la versión final hablo de asociación y no de efecto.|그래서 최종본에서는 영향이 아니라 연관성이라고 씁니다.
Sin embargo, en el resumen todavía se lee "provocan".|그런데 초록에는 아직 "유발한다"라고 적혀 있습니다.
Tiene razón; es un descuido que corregiré.|맞습니다. 제 부주의이니 고치겠습니다.
Como línea futura, propongo seguir al mismo grupo durante dos cursos.|후속 과제로는 같은 집단을 두 학년 동안 추적하는 것을 제안합니다.`, qs: `심사 위원의 근본 이의는?|인과의 방향이 반대일 수 있다|설문 문항이 너무 많다|참고 문헌이 없다|주제가 낡았다 >> justo al revés.
그 가능성을 배제할 수 없는 이유는?|설문을 한 번만 해서 선후를 알 수 없다|표본이 너무 크다|신문을 조사하지 않았다|통계 프로그램이 달라서 >> se aplicó una sola vez.
초록의 문제는?|"provocan"이라는 인과 표현이 남아 있다|너무 길다|연관성이라는 말이 잘못됐다|저자 이름이 빠졌다 >> todavía se lee "provocan".
학생의 태도로 알맞은 것은?|한계를 인정하고 수정과 후속 연구를 제시한다|이의를 전부 거부한다|결론을 버린다|답을 피한다 >> es un descuido que corregiré.` },
  read: { title: '논문 서론 발췌: 필사와 기억', intro: '읽기 전에: 연습용으로 지은 가상의 서론이에요. 연구 배경, 선행 견해, 빈틈, 목적, 한계를 차례로 찾아보세요.', lines: `La progresiva sustitución del cuaderno por la computadora ha reavivado el debate sobre cómo se aprende mejor.|공책이 점차 컴퓨터로 대체되면서 어떻게 배워야 가장 잘 배우는지에 대한 논쟁이 다시 불붙었다.
Hay quienes sostienen que escribir a mano obliga a seleccionar la información y, con ello, favorece su retención.|손으로 쓰면 정보를 골라야 해서 기억에 유리하다고 주장하는 이들이 있다.
Otros autores, en cambio, atribuyen las diferencias observadas a las distracciones propias de los dispositivos conectados.|반면 다른 저자들은 관찰된 차이를 인터넷에 연결된 기기 특유의 방해 요소 탓으로 돌린다.
Si bien ambas explicaciones resultan verosímiles, rara vez se han puesto a prueba por separado.|두 설명 모두 그럴듯하지만, 따로 떼어 검증된 적은 드물다.
El presente trabajo se propone distinguir entre uno y otro factor.|본 연구는 이 두 요인을 구별하고자 한다.
Para ello, se compara a estudiantes que toman apuntes a mano con otros que emplean computadoras sin acceso a internet.|이를 위해 손으로 필기하는 학생과 인터넷 접속이 없는 컴퓨터를 쓰는 학생을 비교한다.
De persistir la ventaja de la escritura manual, difícilmente podría imputarse a la distracción en línea.|손 필기의 우위가 유지된다면, 그것을 온라인 방해 탓으로 돌리기는 어려울 것이다.
Cabe advertir, no obstante, que los resultados se limitan a una sola sesión y a textos de carácter expositivo.|다만 결과는 단일 회차와 설명문에 한정된다는 점을 밝혀 둔다.`, qs: `선행 견해들의 빈틈은?|두 설명이 따로 검증된 적이 드물다|손 필기를 연구한 사람이 없다|컴퓨터가 너무 비싸다|논쟁이 완전히 끝났다 >> rara vez se han puesto a prueba por separado.
인터넷 없는 컴퓨터를 쓰는 까닭은?|온라인 방해라는 요인을 제거하려고|비용을 줄이려고|타자 속도를 높이려고|손 필기를 금지하려고 >> 두 요인을 분리하는 설계예요.
"De persistir la ventaja"는?|만약 우위가 계속 나타난다면|우위가 지속된 이후로|우위를 지키기 위해|우위가 사라졌지만 >> de + 원형은 조건을 나타내요.
밝힌 한계는?|단일 회차, 설명문에 한정|학생이 한 명|비교 집단이 없음|설문을 하지 않음 >> se limitan a una sola sesión y a textos expositivos.` },
  gate: { qs: `심사자: "Su muestra es demasiado pequeña." 가장 알맞은 답은?|Es una limitación que reconozco; por eso presento los resultados como indicios y no como generalizaciones.|No es pequeña, porque a mí me costó mucho trabajo reunirla.|Tiene razón, así que mi trabajo no sirve absolutamente para nada.|Es una limitación que reconozco; por eso se demuestran para todos los jóvenes del mundo. >> 인정하고 주장 범위를 맞춰요.
"본 연구는 …의 관계를 분석하고자 한다."는?|Este trabajo se propone analizar la relación entre ambos factores.|Este trabajo se propone de analizando la relación entre ambos factores.|Este trabajo propone se a analizar la relación de entre factores.|Este trabajando se propone que analiza la relación. >> proponerse + 원형이에요.
선행 연구를 평가하는 말로 알맞은 것은?|Aunque valioso, el estudio de García no contempla la edad de los participantes.|El estudio de García es una porquería sin ningún interés.|García lo dijo, así que es verdad y no hay más que hablar.|Aunque valioso, pero sin embargo el estudio no contemple la edad. >> 장점을 인정하고 빈틈을 짚어요.
"이 차이는 우연 때문일 수도 있음을 배제할 수 없다."는?|No puede descartarse que la diferencia se deba al azar.|No puede descartarse que la diferencia se debe al azar de.|No se puede descartar de que la diferencia deberse al azar.|No puede descartarse la diferencia que debida será al azar. >> no descartar que + 접속법(deba)이에요.
결론을 여는 학술 표현은?|Cabe concluir que la relación observada es moderada.|Total, que la cosa está así, más o menos.|Cabe de concluir que la relación sea moderada.|Se concluye cabe la relación moderada de. >> Cabe concluir que + 직설법이에요.` },
});

U.fill('es', 'S6-14', {
  listen: { scene: '캡스톤 발표의 첫머리와 질의응답(가상의 연구)', lines: `En esta presentación abordaré cómo los mercados de barrio sobreviven frente a las grandes cadenas.|이번 발표에서는 동네 시장이 대형 체인에 맞서 어떻게 살아남는지를 다루겠습니다.
Durante seis meses entrevisté a cuarenta comerciantes de dos mercados.|6개월 동안 두 시장의 상인 40명을 면담했습니다.
Mi tesis es que no resisten por ser más baratos, sino porque fían, aconsejan y recuerdan.|제 주장은 이들이 더 싸서가 아니라 외상을 주고, 조언하고, 기억해 주기 때문에 버틴다는 것입니다.
Muchas gracias. Ahora bien, ¿no está usted idealizando el pasado?|감사합니다. 그런데 과거를 미화하고 있는 것 아닙니까?
Permítame matizar: no sostengo que todo mercado merezca sobrevivir.|조금 더 정확히 말씀드리겠습니다. 모든 시장이 살아남을 자격이 있다고 주장하는 것은 아닙니다.
De hecho, en uno de los dos, la falta de higiene ahuyentaba a la clientela.|실제로 두 곳 중 한 곳은 위생 문제 때문에 손님이 발길을 돌리고 있었습니다.
¿Y qué pasa con los pagos digitales?|디지털 결제는 어떻습니까?
No lo he estudiado de forma sistemática, así que prefiero no aventurar una respuesta.|체계적으로 조사하지 않았으므로 섣불리 답하지 않겠습니다.
Lo dejo como línea futura.|후속 과제로 남기겠습니다.`, qs: `발표자의 주장은?|시장은 가격보다 신뢰 관계 덕분에 버틴다|시장은 가격이 가장 싸서 버틴다|대형 체인은 곧 사라진다|모든 시장은 보호해야 한다 >> no resisten por ser más baratos, sino porque fían, aconsejan y recuerdan.
"과거를 미화한다"는 지적에 대한 대응은?|주장의 범위를 좁히고 반대 사례를 든다|지적을 무시한다|주장을 철회한다|질문자를 비판한다 >> Permítame matizar.
"fiar"의 뜻은?|외상을 주다|값을 깎다|믿지 않다|배달하다 >> 단골에게 나중에 받기로 하고 물건을 주는 거예요.
디지털 결제 질문에는?|조사하지 않아 답을 삼가고 후속 과제로 둔다|추측으로 자세히 답한다|문제가 없다고 단언한다|질문을 다시 해 달라고만 한다 >> prefiero no aventurar una respuesta.` },
  read: { title: '같은 연구, 일반 청중에게', intro: '읽기 전에: 앞의 발표를 지역 주민용으로 쉽게 고쳐 쓴 가상의 글이에요. 학술 표현이 어떤 쉬운 말로 바뀌었는지 생각해 보세요.', lines: `¿Por qué hay gente que sigue comprando en el mercado si el supermercado abre más horas?|슈퍼마켓이 더 오래 문을 여는데도 왜 어떤 사람들은 계속 시장에서 장을 볼까요?
Eso mismo les pregunté durante medio año a cuarenta vendedores.|저는 반년 동안 상인 마흔 분께 바로 그것을 여쭈었습니다.
La respuesta casi nunca fue el precio.|대답이 가격인 경우는 거의 없었습니다.
Una frutera me contó que sabe qué clienta quiere los plátanos verdes y cuál los quiere para hoy.|한 과일 가게 주인은 어느 손님이 덜 익은 바나나를 원하고 어느 손님이 오늘 먹을 것을 원하는지 안다고 했습니다.
Un carnicero apunta en una libreta lo que le deben y cobra a fin de mes.|한 정육점 주인은 외상을 공책에 적어 두고 월말에 받습니다.
Eso no sale en ninguna etiqueta, pero vale dinero.|그런 것은 어떤 가격표에도 안 나오지만 돈만큼의 값어치가 있습니다.
Ojo: no todo es bonito, y un puesto sucio pierde clientes por muy simpático que sea su dueño.|다만 모두 아름다운 것은 아닙니다. 주인이 아무리 친절해도 지저분한 가게는 손님을 잃습니다.
Si queremos conservar nuestros mercados, no basta con la nostalgia: hay que arreglar los baños, el techo y los horarios.|시장을 지키고 싶다면 향수만으로는 부족합니다. 화장실과 지붕과 영업시간을 고쳐야 합니다.`, qs: `상인들의 대답에 거의 없었던 것은?|가격|단골의 취향|외상 거래|친절 >> casi nunca fue el precio.
일반 청중을 위해 쓴 방법은?|질문으로 시작하고 구체적인 인물 사례를 든다|전문 용어를 늘린다|통계표만 보여 준다|선행 연구를 길게 나열한다 >> 과일 가게와 정육점 이야기예요.
"por muy simpático que sea su dueño"는?|주인이 아무리 친절해도|주인이 친절하기 때문에|주인이 친절하다면|주인이 친절해지도록 >> por muy + 형용사 + que + 접속법은 양보예요.
필자가 요구하는 것은?|시설과 영업시간의 실질적 개선|옛 모습 그대로 두기|대형 체인의 폐점|시장의 이전 >> hay que arreglar los baños, el techo y los horarios.` },
  gate: { qs: `발표 뒤 주민의 질문: "Eso de la 'capital relacional', ¿qué es?" 쉽게 설명하면?|Es la confianza que se va ganando entre el vendedor y quien le compra, y que hace que uno vuelva.|Es el constructo que operacionaliza la variable relacional a tenor del marco teórico.|Es la capital donde viven los familiares de los vendedores.|Es eso, lo relacional del capital, como su propio nombre indica. >> 일반 청중에게는 일상어와 사례로 풀어요.
"조금 더 정확히 말씀드리자면"은?|Permítame matizar.|Permítame que matizo.|Me permito de matizando.|Permite me matizar usted. >> permítame + 원형이에요.
"그 점은 후속 과제로 남기겠습니다."는?|Lo dejo como línea futura.|Lo dejo como línea de futuro pasado.|Le dejo como futura línea a.|Lo quedo para línea futura. >> dejar가 '남겨 두다'이고, quedar는 그렇게 쓰지 않아요.
답하기 전에 질문을 확인하면?|Si le he entendido bien, usted pregunta si esto vale también para otras ciudades.|Si le entendiera bien, usted preguntará de otras ciudades ayer.|No le he entendido ni quiero entenderle.|Si lo he entendido bien a usted pregunta que valga. >> si he entendido bien이 질문을 되짚는 틀이에요.
자료를 인용하며 근거를 대면?|Según las entrevistas realizadas, la mayoría mencionó el trato personal.|Según de las entrevistas, todos del mundo prefieren el trato.|Se dice por ahí que la gente prefiere el trato, o eso creo.|Según las entrevistas realizaron, la mayoría mencionaron de el trato. >> según + 자료 출처를 밝혀요.` },
});
