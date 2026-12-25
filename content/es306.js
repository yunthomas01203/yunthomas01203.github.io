/* 스페인어 306 — 초급 재설계 ①: 주어 대명사와 ser · 명사의 성 ② · 복수 ② · 관사 ② */
LL.replace('es', [
{ id: 'g20', lv: 2, t: 'grammar', u: '① 주어와 명사', o: 100, title: '"우리는·그들은": 주어 대명사와 ser의 여섯 모양', sub: 'yo·tú·él·ella·usted / nosotros·vosotros·ellos·ustedes — soy, eres, es, somos, sois, son', body: `
## 이 과에서 할 수 있게 되는 말
- **Somos estudiantes.** [**소**모스 에스뚜디**안**떼스] — 우리는 학생이에요.
- **Ellos son de México.** [**에**요스 손 데 **메**히꼬] — 그들은 멕시코 출신이에요.
- **¿Sois españoles?** / **¿Son ustedes españoles?** — 너희 스페인 사람이야? / 여러분은 스페인 사람이세요?

입문 단계에서 soy, eres, es, son과 usted를 배웠어요. 오늘은 '우리·너희·그들'을 채워서 ser의 여섯 모양과, 주어 자리에 오는 **인칭대명사**를 모두 정리해요.

## 왜 대명사를 배우는데 잘 안 쓸까요
스페인어는 동사 모양이 주어를 알려 주니 대명사를 보통 빼요(**주어 생략**). 그런데 es와 son은 여러 사람을 가리킬 수 있어요. es는 그·그녀·당신·그것 모두에 쓰이죠. 그래서 누구인지 밝히거나, 두 사람을 대조할 때는 대명사를 넣어요.
- **Ella** es profesora y **él** es estudiante. — 그녀는 선생님이고 그는 학생이에요.

## 규칙 1: 주어 대명사
| | 하나 | 여럿 |
| 나 / 우리 | yo [요] | nosotros [노**소**뜨로스], nosotras |
| 너 / 너희 | tú [**뚜**] | vosotros [보**소**뜨로스], vosotras (스페인) |
| 당신 / 여러분 | usted [우스**떼**드] | ustedes [우스**떼**데스] |
| 그·그녀 / 그들 | él [**엘**], ella [**에**야] | ellos [**에**요스], ellas [**에**야스] |

- -as로 끝나는 모양은 여자만 있을 때 써요. 남자가 한 명이라도 섞이면 -os예요.
- '그것'에 해당하는 주어 대명사는 쓰지 않아요: **Es caro.** (그것은) 비싸요.
- 나(1인칭)·너(2인칭)가 아닌 사람이나 사물을 **3인칭**이라고 해요. usted는 뜻은 '당신'이지만 문법은 3인칭이에요.

## 규칙 2: ser의 여섯 모양
| 주어 | ser |
| yo | soy |
| tú | eres |
| él, ella, usted | es |
| nosotros, nosotras | **somos** [**소**모스] |
| vosotros, vosotras | **sois** [**소**이스] |
| ellos, ellas, ustedes | son |

- 주어가 여럿이면 뒤의 말도 복수로: Somos estudiante**s**. Son coreano**s**. español → español**es**
- usted는 es, ustedes는 son. 3인칭 모양을 써요.

## 규칙 3: '너희'는 스페인과 중남미가 달라요
- **스페인**: 친한 여럿에게 **vosotros + sois**, 격식 있게 **ustedes + son**.
- **중남미**(그리고 스페인 카나리아 제도): vosotros를 쓰지 않고 친구들에게도 **ustedes + son**을 써요.
- 이 과정은 스페인 기준이라 vosotros 모양도 함께 배워요. 중남미에서 쓸 거라면 vosotros는 알아듣기만 해도 충분해요.

## 대명사를 넣는 때
- 두 사람을 대조할 때: **Yo** soy coreano y **ella** es china.
- 한 단어로 대답할 때: ¿Quién quiere café? — **Yo.** (누가 커피 마실래? — 나.)
- usted는 존중을 드러내려고 자주 넣어요: ¿Es **usted** de aquí? (여기 분이세요?)

## 자주 하는 실수
- ✗ Nosotros son → ✓ Nosotros **somos**.
- ✗ Usted eres → ✓ Usted **es**. usted는 3인칭이에요.
- 남녀가 섞인 무리를 ellas로 → ✓ **ellos**.

## 확인 문제
?? '우리는 학생이에요'를 스페인어로? :: Somos estudiantes.
?? 중남미에서 친구 여럿에게 '너희는 어디 출신이야?'라고 물으면? :: ¿De dónde son ustedes?
?? Ana와 Miguel을 함께 가리키는 대명사는? :: ellos

## 요약
| 주어 | ser | 예 |
| yo | soy | Soy coreano. |
| tú | eres | Eres estudiante. |
| él / ella / usted | es | Ella es profesora. |
| nosotros / nosotras | somos | Somos amigos. |
| vosotros / vosotras | sois | Sois españoles. (스페인) |
| ellos / ellas / ustedes | son | Son de México. |`,
items: `nosotros|우리 (남자만, 또는 남녀가 섞인) [노소뜨로스]|Nosotros somos de Corea.|우리는 한국에서 왔어요.
nosotras|우리 (여자만) [노소뜨라스]|Nosotras somos amigas.|우리는 (여자) 친구 사이예요.
vosotros|너희 (스페인, 친한 사이) [보소뜨로스]|¿Vosotros sois de aquí?|너희는 여기 출신이야?
ustedes|여러분, 당신들; (중남미) 너희 [우스떼데스]|¿Ustedes son de aquí?|여러분은 여기 출신이세요?
ella|그녀 [에야]|Ella es profesora.|그녀는 선생님이에요.
ellos|그들 (남자만, 또는 남녀가 섞인) [에요스]|Ellos son de México.|그들은 멕시코 출신이에요.
ellas|그녀들 (여자만) [에야스]|Ellas son españolas.|그녀들은 스페인 사람이에요.
somos|(우리는) ~이에요 [소모스]|Somos estudiantes.|우리는 학생이에요.
sois|(너희는) ~이야 (스페인) [소이스]|¿Sois hermanos?|너희 형제야?
españoles|스페인 사람들 [에스빠뇰레스]|Son españoles.|그들은 스페인 사람이에요.
hermano|형제 (형·오빠·남동생) [에르마노]|Somos hermanos.|우리는 형제예요.
hermana|자매 (언니·누나·여동생) [에르마나]|Ella es mi hermana.|그녀는 제 자매예요.`,
ex: `Somos estudiantes.|우리는 학생이에요.|[소모스 에스뚜디안떼스] 주어가 여럿이면 뒤의 말도 복수
Nosotras somos hermanas.|우리는 자매예요.|여자만 있으면 nosotras
Ellos son de México.|그들은 멕시코 출신이에요.|[에요스 손 데 메히꼬]
Ella es profesora y él es estudiante.|그녀는 선생님이고 그는 학생이에요.|누구인지 밝히려고 대명사를 넣어요
¿Sois españoles?|너희 스페인 사람이야?|스페인: 친한 여럿에게 vosotros
¿Son ustedes españoles?|여러분은 스페인 사람이세요?|격식 있게, 또는 중남미에서 친구들에게도
Yo soy coreano y ella es china.|나는 한국 사람이고 그녀는 중국 사람이에요.|대조할 때 대명사를 넣어요
¿Quién quiere café? — Yo.|누가 커피 마실래? — 나.|한 단어 대답
Ana y Miguel son amigos.|아나와 미겔은 친구예요.|남녀가 섞이면 amigos
¿Es usted de aquí?|여기 분이세요?|usted + es
Es caro.|(그것은) 비싸요.|'그것'은 말하지 않아요
Somos de Seúl.|우리는 서울 출신이에요.|`,
quiz: `'우리는 학생이에요'는?|Somos estudiantes.|Son estudiantes.|Somos estudiante.|Soy estudiantes. >> nosotros = somos, 뒤의 말도 복수.
빈칸에 알맞은 말은? Ustedes ___ de Perú.|son|sois|somos|es >> ustedes는 3인칭 복수 모양 son.
Ana와 Miguel을 함께 가리키는 말은?|ellos|ellas|nosotros|ustedes >> 남녀가 섞이면 남성 복수.
중남미에서 친구 여럿에게 '너희'라고 할 때 쓰는 말은?|ustedes|vosotros|tú|ellos >> 중남미는 vosotros를 쓰지 않아요.
빈칸에 알맞은 말은? Vosotros ___ españoles.|sois|son|somos|eres >> vosotros = sois (스페인).
'(그것은) 비싸요'로 가장 자연스러운 것은?|Es caro.|Él es caro.|Ella es caro.|Ellos es caro. >> 사물인 '그것'은 대명사 없이 말해요.` },

{ id: 'g1', lv: 2, t: 'grammar', u: '① 주어와 명사', o: 101, title: '명사의 성 ② 끝을 보면 보여요: -ción·-dad는 여성, -ma는 남성', sub: '-o·-a 말고도 성을 알려 주는 끝 — 꼭 외울 예외는 몇 개뿐', body: `
## 이 과에서 할 수 있게 되는 말
- **la canción** [라 깐시**온**] — 그 노래 / **la ciudad** [라 시우**다**드] — 그 도시
- **el problema** [엘 쁘로**블**레마] — 그 문제 (-a로 끝나는데 남성)
- **Madrid es una ciudad.** — 마드리드는 도시예요.

입문 단계의 '명사의 성' 과에서 -o는 대부분 남성, -a는 대부분 여성이고, un día와 una mano는 예외라고 배웠어요. 오늘은 **-o나 -a가 아닌 끝**으로도 성을 알아보는 방법을 배워요.

## 왜 끝을 볼까요
명사의 성은 뜻이 아니라 대부분 **단어의 끝모양**으로 정해져 있어요. 그래서 끝 몇 가지만 알면 처음 보는 단어도 성을 짐작할 수 있어요. 그래도 외울 때는 언제나 관사와 함께 외우세요: la canción, el problema.

## 규칙 1: -ción·-sión, -dad·-tad는 여성
- **-ción, -sión**: la canción 노래, la estación [에스따시**온**] 역·계절, la información [인포르마시**온**] 정보, la televisión [뗄레비시**온**] 텔레비전
- **-dad, -tad**: la ciudad 도시, la universidad [우니베르시**다**드] 대학, la verdad [베르**다**드] 진실, la amistad [아미스**따**드] 우정
- 이 끝들은 예외가 거의 없어서 믿고 써도 돼요.

## 규칙 2: -ma로 끝나는 몇몇 단어는 남성
- **el problema** 문제, **el tema** [**떼**마] 주제, **el idioma** [이디**오**마] 언어, **el programa** [쁘로**그**라마] 프로그램
- 그리스어에서 들어온 말들이라 -a로 끝나도 남성이에요.
- 하지만 -ma가 모두 남성은 아니에요: **la cama** [**까**마] 침대는 여성이에요. 그래서 위의 네 단어를 한 줄로 외워 두는 것이 좋아요.

## 규칙 3: -e·자음 끝은 하나씩, 줄임말은 원래 단어를 따라요
- -e나 자음으로 끝나면 남성도 여성도 있어요: **el** coche [**꼬**체] 자동차, **el** país / **la** noche, **la** leche
- 줄인 말은 원래 단어의 성을 따라요: **la** foto (← la fotografía), **la** moto [**모**또] (← la motocicleta). 그래서 -o로 끝나도 여성이에요.

## 꼭 외울 예외는 이것뿐
- -a로 끝나는데 남성: el día, el mapa [**마**빠] 지도, 그리고 위의 el problema·el tema·el idioma·el programa
- -o로 끝나는데 여성: la mano, la foto, la moto
- 그 밖의 드문 예외는 초급 단계 끝의 '정리' 과에서 다뤄요.

## 자주 하는 실수
- ✗ la problema → ✓ **el** problema / ✗ el canción → ✓ **la** canción
- ✗ el foto → ✓ **la** foto

## 확인 문제
?? ___ universidad: el일까요, la일까요? :: la예요. -dad는 여성.
?? ___ idioma: el일까요, la일까요? :: el이에요. 외워 둘 -ma 남성 명사예요.
?? '그 사진'은? :: la foto (la fotografía의 줄임말)

## 요약
| 끝 | 성 | 예 |
| -o | 대부분 남성 | el libro |
| -a | 대부분 여성 | la casa |
| -ción, -sión | 여성 | la canción, la televisión |
| -dad, -tad | 여성 | la ciudad, la amistad |
| -ma (몇몇) | 남성 | el problema, el idioma |
| 줄임말 | 원래 단어를 따름 | la foto, la moto |
| 꼭 외울 예외 | | el día, el mapa / la mano |`,
items: `la canción|노래 [깐시온]|Es una canción de México.|멕시코 노래예요.
la estación|역; 계절 [에스따시온]|¿Dónde está la estación?|역이 어디 있어요?
la televisión|텔레비전 [뗄레비시온]|un programa de televisión|텔레비전 프로그램
la información|정보, 안내 [인포르마시온]|¿Dónde está la información?|안내소가 어디 있어요?
la ciudad|도시 [시우다드]|Madrid es una ciudad.|마드리드는 도시예요.
la universidad|대학 [우니베르시다드]|la Universidad de Salamanca|살라망카 대학교
la verdad|진실, 사실 [베르다드]|Es la verdad.|사실이에요.
la amistad|우정 [아미스따드]|la amistad de Ana y Miguel|아나와 미겔의 우정
el problema|문제 [쁘로블레마]|No es un problema.|문제가 아니에요.
el tema|주제 [떼마]|Es un tema difícil.|어려운 주제예요.
el idioma|언어 [이디오마]|El coreano es un idioma.|한국어는 언어예요.
el programa|프로그램 [쁘로그라마]|Es un programa de televisión.|텔레비전 프로그램이에요.
el mapa|지도 [마빠]|Es un mapa de Seúl.|서울 지도예요.
la foto|사진 (la fotografía의 줄임말) [포또]|Es la foto de Ana.|아나의 사진이에요.
la moto|오토바이 [모또]|Hay una moto en la calle.|길에 오토바이가 한 대 있어요.
el coche|자동차 [꼬체]|Hay un coche y una moto.|자동차 한 대와 오토바이 한 대가 있어요.
la cama|침대 [까마]|Es una cama.|침대예요.`,
ex: `Es una canción de México.|멕시코 노래예요.|-ción → 여성
Madrid es una ciudad de España.|마드리드는 스페인의 도시예요.|-dad → 여성
No es un problema.|문제가 아니에요.|-ma인데 남성
¿Qué idioma hablas? — Hablo coreano.|무슨 언어를 해? — 한국어를 해.|idioma는 남성
Es la foto de Ana.|아나의 사진이에요.|la fotografía의 줄임말이라 여성
Hay una moto en la calle.|길에 오토바이가 한 대 있어요.|-o인데 여성
¿Dónde está la estación?|역이 어디 있어요?|-ción → 여성
Es la verdad.|사실이에요.|-dad → 여성
Es un mapa de Seúl.|서울 지도예요.|-a인데 남성
Hay un coche y una moto.|자동차 한 대와 오토바이 한 대가 있어요.|-e로 끝나는 말은 하나씩 외워요
Es un programa de televisión.|텔레비전 프로그램이에요.|programa는 남성, televisión은 여성
Es un tema difícil.|어려운 주제예요.|[에스 운 떼마 디피실]`,
quiz: `빈칸에 알맞은 말은? ___ universidad|la|el|los|un >> -dad로 끝나면 여성이에요.
빈칸에 알맞은 말은? ___ problema|el|la|una|las >> 외워 둘 -ma 남성 명사예요.
빈칸에 알맞은 말은? ___ canción|la|el|un|los >> -ción으로 끝나면 여성이에요.
'그 사진'은?|la foto|el foto|la fota|el fotó >> la fotografía의 줄임말이라 여성이에요.
-ción으로 끝나는 명사의 성은?|여성|남성|둘 다 가능|성이 없다 >> la canción, la estación…
-a로 끝나지만 남성인 것은?|mapa|casa|mesa|cama >> el mapa. cama는 -ma로 끝나지만 여성이에요.` },
]);

LL.add('es', [
{ id: 'g1b', lv: 2, t: 'grammar', u: '① 주어와 명사', o: 102, title: '복수 ② canción → canciones, luz → luces', sub: '자음 끝 복수와, 철자·부호가 바뀌는 복수', body: `
## 이 과에서 할 수 있게 되는 말
- **dos canciones** [**도**스 깐시**오**네스] — 노래 두 곡
- **las ciudades** [라스 시우**다**데스] — 도시들
- **tres veces** [뜨**레**스 **베**세스] — 세 번

입문 단계의 '그 책, 책들' 과에서 모음 끝에는 -s, 자음 끝에는 -es를 붙인다고 배웠어요. 오늘은 -es를 붙일 때 **철자나 악센트 부호가 바뀌는** 경우를 배워요. 규칙은 이미 아는 것에서 나와요.

## 왜 바뀔까요
- 철자가 바뀌는 이유: 소리를 그대로 지키려고요. 스페인어는 e·i 앞에 z를 거의 쓰지 않고 c로 적어요(c는 e·i 앞에서 z와 같은 소리였죠).
- 부호가 바뀌는 이유: 음절이 하나 늘면 '뒤에서 몇째' 자리가 달라지기 때문이에요. 세게 읽는 음절 자체는 **그대로**이고, 그것을 표시하는 부호만 생기거나 사라져요.

## 규칙 1: 자음 끝 + -es
- ciudad → ciudad**es**, universidad → universidad**es**, profesor → profesor**es**
- 한 음절이고 s로 끝나는 말도 -es: **mes** [**메**스] 달 → mes**es**, país → país**es** [빠**이**세스]

## 규칙 2: -z → -ces
- **luz** [**루**스] 빛, 전등 → **luces**
- **vez** [**베**스] 번, 회 → **veces**
- **lápiz** [**라**삐스] 연필 → **lápices**

## 규칙 3: 부호가 사라지거나 생겨요
- **사라지는 경우**: can-**ción** → can-**cio**-nes. canción은 n으로 끝나는데 마지막을 세게 읽어서 부호가 필요했어요. 복수는 s로 끝나고 뒤에서 둘째(cio)를 세게 읽으니 규칙대로라 부호가 필요 없어요. estación → estaciones, televisión → televisiones도 같아요.
- **생기는 경우**: **jo**-ven [**호**벤] 젊은이 → **jó**-ve-nes. 이제 세게 읽는 음절이 뒤에서 셋째가 되어 부호가 필요해요. examen [엑**사**멘] 시험 → **exámenes**도 같아요.

## 덤: 모양이 그대로인 복수
끝이 -s이고 그 음절을 세게 읽지 않는 말은 복수도 같은 모양이에요. 관사로 단수·복수를 구별해요.
- el lunes [**루**네스] 월요일 → los lunes (요일 과에서 다시 만나요)

## 자주 하는 실수
- ✗ canciónes → ✓ canciones / ✗ luzes → ✓ luces / ✗ examenes → ✓ exámenes

## 확인 문제
?? lápiz의 복수형은? :: lápices
?? canción의 복수형에는 부호가 있을까요? :: 없어요. canciones
?? joven의 복수형은? :: jóvenes

## 요약
| 단어 끝 | 복수 | 예 |
| 모음 | + s | casa → casas, café → cafés |
| 자음 | + es | ciudad → ciudades, mes → meses |
| -z | -ces | luz → luces, vez → veces |
| -ción, -sión | 부호가 사라짐 | canción → canciones |
| -en (두 음절 이상) | 부호가 생김 | joven → jóvenes, examen → exámenes |
| 세게 읽지 않는 -s | 그대로 | el lunes → los lunes |`,
items: `el mes|달, 월 [메스] — 복수 meses|Hay doce meses.|열두 달이 있어요.
la luz|빛, 전등 [루스] — 복수 luces|las luces de la ciudad|도시의 불빛들
la vez|번, 회 [베스] — 복수 veces|Son tres veces.|세 번이에요.
el lápiz|연필 [라삐스] — 복수 lápices|Hay cinco lápices.|연필이 다섯 자루 있어요.
el joven|젊은이; 젊은 [호벤] — 복수 jóvenes|Son jóvenes.|그들은 젊어요.
el examen|시험 [엑사멘] — 복수 exámenes|Hay dos exámenes.|시험이 두 개 있어요.
canciones|노래들 (canción의 복수) [깐시오네스]|dos canciones|노래 두 곡
ciudades|도시들 (ciudad의 복수) [시우다데스]|las ciudades de España|스페인의 도시들
países|나라들 (país의 복수) [빠이세스]|los países de América|아메리카의 나라들
el lunes|월요일 [루네스] — 복수도 lunes|los lunes|월요일들`,
ex: `Hay dos canciones.|노래가 두 곡 있어요.|canción → canciones: 부호가 사라져요
Madrid y Barcelona son ciudades.|마드리드와 바르셀로나는 도시예요.|ciudad + es
Son países de América.|아메리카의 나라들이에요.|país → países: í의 부호는 그대로
Hay doce meses.|열두 달이 있어요.|mes + es
Son tres veces.|세 번이에요.|vez → veces
Hay cinco lápices aquí.|여기 연필이 다섯 자루 있어요.|lápiz → lápices
Son jóvenes.|그들은 젊어요.|joven → jóvenes: 부호가 생겨요
Hay dos exámenes.|시험이 두 개 있어요.|examen → exámenes
Hay dos estaciones cerca.|근처에 역이 두 개 있어요.|estación → estaciones
las luces de la plaza|광장의 불빛들|luz → luces
los lunes|월요일들|세게 읽지 않는 -s 끝은 그대로`,
quiz: `lápiz의 복수형은?|lápices|lápizes|lápiz|lápizs >> -z는 -ces로 바뀌어요.
canción의 복수형은?|canciones|canciónes|cancións|cancionés >> 규칙대로 cio를 세게 읽으니 부호가 필요 없어요.
joven의 복수형은?|jóvenes|jovenes|jóvenés|jovénes >> 세게 읽는 jo가 뒤에서 셋째가 되어 부호가 생겨요.
mes의 복수형은?|meses|mes|mess|meces >> 자음 끝 + -es.
vez의 복수형은?|veces|vezes|vez|vecés >> -z → -ces.
examen의 복수형에 부호가 생기는 이유는?|세게 읽는 음절이 뒤에서 셋째가 되어서|단어가 길어져서|여성 명사라서|복수에는 늘 부호를 찍어서 >> e-xa-men → e-xá-me-nes` },

{ id: 'g1c', lv: 2, t: 'grammar', u: '① 주어와 명사', o: 103, title: '관사 ② 언제 쓰고 언제 빼나: El café es bueno. · Soy médico.', sub: '"~라는 것 전체"의 el·la, 몇몇의 unos·unas, 관사를 빼는 자리', body: `
## 이 과에서 할 수 있게 되는 말
- **El café es bueno.** — 커피는 좋아요. ('커피라는 것' 전체)
- **Ana es médica.** [**아**나 에스 **메**디까] — 아나는 의사예요. (관사 없음)
- **Hay unos libros en la mesa.** [**우**노스] — 탁자 위에 책이 몇 권 있어요.

입문 단계에서 un·una는 '처음 꺼내는 하나', el·la는 '정해진 그것'이라고 배웠어요. 오늘은 한국어에도 영어에도 없는 관사의 쓰임 세 가지를 배워요.

## 왜 헷갈릴까요
한국어에는 관사가 없고, 영어를 배운 사람은 영어식으로 쓰기 쉬워요. 그런데 스페인어는 영어와 다른 곳이 있어요. 아래 세 자리만 기억하면 대부분 해결돼요.

## 규칙 1: '~라는 것 전체'를 말할 때도 el·la
영어는 Coffee is good처럼 관사 없이 말하지만, 스페인어는 어떤 종류 전체를 주어로 말할 때도 정관사를 붙여요.
- **El** café es bueno. — 커피는 좋아요.
- **La** música es importante [임뽀르**딴**떼]. — 음악은 중요해요.
- **Los** perros son buenos amigos. — 개는 좋은 친구예요.
- '그 커피'인지 '커피라는 것'인지는 문맥으로 알아요.

## 규칙 2: unos·unas = 몇몇의, 대략
- un·una의 복수 모양이에요: **unos** libros 책 몇 권, **unas** cervezas 맥주 몇 잔
- 숫자 앞에서는 '대략': Son **unos** veinte euros. 20유로쯤이에요.

## 규칙 3: 관사를 빼는 자리
- **ser + 직업·국적**: Soy estudiante. Ana es médica. Es española. (입문에서 배운 그대로)
- 직업에 꾸미는 말이 붙으면 un·una를 써요: Es **una** médica muy buena. 아주 좋은 의사예요.
- **hay + 양으로 말하는 것, 막연한 여럿**: Hay leche. Hay libros. ¿Hay pan?
- **hablar + 언어**: Hablo español. 하지만 언어가 주어가 되면 규칙 1에 따라 el: **El** español es fácil.

## 자주 하는 실수
- ✗ Soy un estudiante → ✓ Soy estudiante. 직업만 말할 때는 관사 없이.
- ✗ Café es bueno → ✓ **El** café es bueno. 종류 전체도 el.

## 확인 문제
?? '우유는 좋아요'(우유라는 것 전체)를 스페인어로? :: La leche es buena.
?? 여자가 '저는 의사예요'라고 하면? :: Soy médica.
?? '책 몇 권'은? :: unos libros

## 요약
| 자리 | 관사 | 예 |
| 종류 전체가 주어 | el·la·los·las | El café es bueno. |
| 몇몇의, 대략 | unos·unas | unos libros, unos veinte euros |
| ser + 직업·국적 | 없음 | Soy estudiante. |
| 직업 + 꾸미는 말 | un·una | Es una médica muy buena. |
| hay + 양·막연한 여럿 | 없음 | Hay leche. Hay libros. |
| hablar + 언어 | 없음 | Hablo español. |
| 언어가 주어 | el | El español es fácil. |`,
items: `unos|몇몇의 (남성) [우노스]|unos libros|책 몇 권
unas|몇몇의 (여성) [우나스]|unas cervezas|맥주 몇 잔
médico|의사 (여자는 médica) [메디꼬]|Soy médico.|저는 의사예요.
camarero|웨이터 (여자는 camarera) [까마레로]|Miguel es camarero.|미겔은 웨이터예요.
abogado|변호사 (여자는 abogada) [아보가도]|Soy abogada.|저는 변호사예요. (여자)
importante|중요한 [임뽀르딴떼]|La música es importante.|음악은 중요해요.
inglés|영어; 영국 사람(남자) [잉글레스]|Hablo inglés.|영어를 해요.`,
ex: `El café es bueno.|커피는 좋아요.|'커피라는 것' 전체에도 el
La música es importante.|음악은 중요해요.|[라 무시까 에스 임뽀르딴떼]
Los perros son buenos amigos.|개는 좋은 친구예요.|종류 전체를 말할 때 los
Hay unos libros en la mesa.|탁자 위에 책이 몇 권 있어요.|unos = 몇몇의
Son unos veinte euros.|20유로쯤이에요.|숫자 앞 unos = 대략
Ana es médica.|아나는 의사예요.|직업 앞에는 관사 없이
Es una médica muy buena.|아주 좋은 의사예요.|꾸미는 말이 붙으면 una
Miguel es camarero.|미겔은 웨이터예요.|
¿Hay leche? — No, no hay leche.|우유 있어요? — 아니요, 없어요.|hay + 양으로 말하는 것: 관사 없이
Hablo coreano y español.|한국어와 스페인어를 해요.|hablar + 언어: 관사 없이
El español es fácil.|스페인어는 쉬워요.|언어가 주어면 el
Soy abogado.|저는 변호사예요.|`,
quiz: `'커피는(커피라는 것은) 좋아요'는?|El café es bueno.|Café es bueno.|Un café es bueno.|Los café es bueno. >> 종류 전체를 말할 때도 정관사.
여자가 '저는 의사예요'라고 할 때는?|Soy médica.|Soy una médica.|Soy la médica.|Estoy médica. >> 직업만 말할 때는 관사 없이, 동사는 ser.
'책 몇 권'은?|unos libros|unos libro|unas libros|uno libros >> libro는 남성이라 unos.
'(남자) 아주 좋은 의사예요'는?|Es un médico muy bueno.|Es médico muy bueno.|Es el médico muy bueno.|Es uno médico muy bueno. >> 꾸미는 말이 붙으면 un.
'스페인어를 해요'는?|Hablo español.|Hablo los español.|Hablo un español.|Hablo la español. >> hablar 뒤의 언어에는 관사를 쓰지 않아요.
'20유로쯤이에요'는?|Son unos veinte euros.|Son uno veinte euros.|Son unos veinte euro.|Es unos veinte euros. >> 숫자 앞 unos = 대략.` },
]);
