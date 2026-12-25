/* 스페인어 304 — 완전 초보용 재설계 ④: quiero와 por favor · 악센트 부호 · 숫자 16~100과 값 · estar */
LL.add('es', [
{ id: 'b8', lv: 1, t: 'grammar', u: '③ 강세와 생활 표현', o: 220, title: '"원해요·주세요": quiero와 por favor', sub: 'Quiero un café. · ¿Qué quieres? · Un café con leche, por favor.', body: `
## 이 과에서 할 수 있게 되는 말
- **Quiero un café.** [끼**에**로 운 까**페**] — 커피 한 잔 원해요.
- **¿Qué quieres?** [께 끼**에**레스] — 뭐 원해? (뭐 마실래?)
- **Un café con leche, por favor.** [운 까**페** 꼰 **레**체 뽀르 파**보**르] — 카페라테 한 잔 주세요.

앞 과에서 hay로 '있어요?'라고 물었어요. 있으면 이제 달라고 할 차례예요. 카페·식당·가게에서 가장 많이 쓰는 두 가지 방법을 익혀요.

## 왜 두 가지일까요
- **원하는 것 + por favor**: '첫인사' 과에서 배운 가장 간단한 방법이에요. Agua, por favor.
- **Quiero + 원하는 것**: '~을 원해요'. 무엇을 원하는지 문장으로 말할 수 있어요.
- 한국어 '주세요'처럼 공손하게 들리려면 둘을 합쳐요: **Quiero un café, por favor.** Quiero만 말하면 조금 직접적으로 들릴 수 있어요.

## 규칙 1: quiero · quieres · quiere
'원하다'는 **querer** [께**레**르]예요. 주어에 따라 모양이 바뀌어요.
| 주어 | 모양 | 뜻 |
| 나 | **quiero** [끼**에**로] | 나는 원해요 |
| 너 | **quieres** [끼**에**레스] | 너는 원해 |
| 그 사람 | **quiere** [끼**에**레] | 그·그녀는 원해요 |

- **Quiero** un café. / ¿**Quieres** un té? / Ana **quiere** agua.
- 원형 querer의 e가 ie로 바뀌어요. 이런 동사가 꽤 있는데 이유는 초급 단계에서 배워요. 지금은 세 모양을 통째로 외우세요.

## 규칙 2: 묻고 대답하기
- **¿Qué quieres?** — Quiero una cerveza. (뭐 마실래? — 맥주.)
- **¿Quieres** café? — **Sí, gracias.** / **No, gracias.** (커피 마실래? — 응, 고마워. / 아니, 괜찮아.)
- 권하는 것을 거절할 때도 gracias를 붙이면 공손해요.

## 규칙 3: con(~을 넣은)과 sin(~을 뺀)
- **con** [꼰] — ~와 함께, ~을 넣은 / **sin** [신] — ~ 없이, ~을 뺀
- café **con** leche — 우유를 넣은 커피(카페라테)
- agua **sin** gas — 탄산 없는 물, agua **con** gas — 탄산수
- un té **sin** azúcar [아**수**까르] — 설탕 없는 차
- 꾸미는 말은 명사 뒤에 와요: café con leche(○), con leche café(✗)

## 계산할 때
- **¿Cuánto es?** [꾸**안**또 에스] — 얼마예요? (통째로 외우는 표현. 대답은 다음 숫자 과에서 배워요.)

## 자주 하는 실수
- 앞의 ¿를 빼먹기: ✗ Quieres un té? → ✓ **¿**Quieres un té?
- quiero와 quieres 바꿔 쓰기: 내가 원하면 quier**o**, 상대에게 물으면 quier**es**.

## 확인 문제
?? '맥주 한 잔 원해요'를 스페인어로? :: Quiero una cerveza.
?? 친구에게 '뭐 마실래?'라고 물으면? :: ¿Qué quieres?
?? '탄산 없는 물 주세요'는? :: Agua sin gas, por favor.

## 요약
| 하고 싶은 말 | 스페인어 |
| ~을 원해요 | Quiero + 명사 |
| ~ 원해? | ¿Quieres + 명사? |
| (그 사람은) ~을 원해요 | Ana quiere + 명사 |
| 뭐 원해? | ¿Qué quieres? |
| ~ 주세요 | 명사 + por favor |
| ~을 넣은 / ~을 뺀 | con ~ / sin ~ |
| 얼마예요? | ¿Cuánto es? |`,
items: `quiero|(나는) 원해요 [끼에로]|Quiero un café.|커피 한 잔 원해요.
quieres|(너는) 원해 [끼에레스]|¿Quieres un té?|차 마실래?
quiere|(그·그녀는) 원해요 [끼에레]|Ana quiere agua.|아나는 물을 원해요.
con|~와 함께, ~을 넣은 [꼰]|café con leche|우유 넣은 커피
sin|~ 없이, ~을 뺀 [신]|agua sin gas|탄산 없는 물
café con leche|카페라테 [까페 꼰 레체]|Un café con leche, por favor.|카페라테 한 잔 주세요.
azúcar|설탕 [아수까르]|Un té sin azúcar.|설탕 없는 차 한 잔.
zumo|주스 (스페인) [수모]|Un zumo, por favor.|주스 한 잔 주세요.
jugo|주스 (중남미) [후고]|Un jugo, por favor.|주스 한 잔 주세요. (중남미)
bocadillo|바게트 샌드위치 (스페인) [보까디요]|Un bocadillo de jamón.|하몽 바게트 샌드위치 하나.
¿cuánto es?|얼마예요? [꾸안또 에스]|¿Cuánto es?|얼마예요?
no, gracias|아니요, 괜찮아요|¿Quieres pan? — No, gracias.|빵 먹을래? — 아니, 괜찮아.`,
ex: `Quiero un café.|커피 한 잔 원해요.|[끼에로 운 까페]
Quiero un café, por favor.|커피 한 잔 주세요.|por favor를 붙이면 공손해요
¿Qué quieres? — Quiero una cerveza.|뭐 마실래? — 맥주 한 잔.|[께 끼에레스 — 끼에로 우나 세르베사]
¿Quieres un té? — No, gracias.|차 마실래? — 아니, 괜찮아.|
Ana quiere agua.|아나는 물을 원해요.|quiere = 그·그녀가 원해요
Un café con leche, por favor.|카페라테 한 잔 주세요.|con = ~을 넣은
Agua sin gas, por favor.|탄산 없는 물 주세요.|sin = ~ 없이
Un té sin azúcar.|설탕 없는 차 한 잔.|[운 떼 신 아수까르]
Dos bocadillos de jamón, por favor.|하몽 바게트 샌드위치 두 개 주세요.|스페인 바에서 흔한 주문
¿Quieres pan? — Sí, gracias.|빵 먹을래? — 응, 고마워.|
¿Cuánto es?|얼마예요?|[꾸안또 에스] 통째로 외우는 표현`,
quiz: `'(나는) 커피를 원해요'는?|Quiero café.|Quieres café.|Quiere café.|Quiero de café. >> 나 = quiero.
친구에게 '뭐 마실래?'라고 할 때는?|¿Qué quieres?|¿Qué quiero?|¿Qué es?|¿Qué hay quieres? >> 너 = quieres.
'우유를 넣은 커피'는?|café con leche|café sin leche|leche café|café de con leche >> con = ~을 넣은.
'탄산 없는 물'은?|agua sin gas|agua con gas|gas sin agua|agua no gas >> sin = ~ 없이.
권하는 말에 '아니요, 괜찮아요'라고 할 때는?|No, gracias.|No, de nada.|No, por favor.|No, perdón. >> 거절할 때도 gracias를 붙여요.
'얼마예요?'는?|¿Cuánto es?|¿Qué es?|¿Hay cuánto?|¿Cuánto hay es? >> 통째로 외우는 표현이에요.` },

{ id: 's2b', lv: 1, t: 'script', u: '③ 강세와 생활 표현', o: 230, title: '강세 ② 악센트 부호: café, tú, ¿qué?', sub: '부호를 찍는 세 경우 — 규칙을 벗어날 때, 같은 철자를 구별할 때, 의문사', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Y tú?** [이 **뚜**] — 너는? (tú = 너 / tu = 너의)
- **Un té, por favor.** [운 **떼**] — 차 한 잔 주세요. (té = 차 / te = 너를)
- **¿Qué es esto?** — 이게 뭐예요? (의문사 qué에는 늘 부호)

앞의 '강세 ①' 과에서 규칙 두 개를 배우고, 규칙을 벗어나면 **악센트 부호**를 찍는다는 것을 봤어요. 오늘은 부호를 찍는 경우를 세 가지로 정리해요. 부호를 빠뜨리면 철자가 틀린 것이 되니 꼭 익혀 두세요.

## 악센트 부호(´)는 이런 표시예요
- 모음 위에 오른쪽 위에서 왼쪽 아래로 짧게 긋는 빗금이에요: á é í ó ú.
- 모음 소리는 바꾸지 않고, '여기를 세게 읽으라'는 것만 알려 줘요.
- 스페인어에는 이 방향의 부호 하나뿐이에요. à, è처럼 반대로 기운 부호는 쓰지 않아요.
- 휴대폰에서는 모음 글자를 길게 누르면 나와요.

## 경우 1: 강세가 규칙과 다를 때
- 모음·n·s로 끝나는데 마지막을 세게: café, aquí, adiós, jamón
- n·s가 아닌 자음으로 끝나는데 앞을 세게: **fácil** [**파**실] 쉬운, **difícil** [디**피**실] 어려운
- 뒤에서 셋째를 세게(이런 단어는 언제나 부호): número, **música** [**무**시까] 음악, **teléfono** [뗄**레**포노] 전화
- i·u를 세게 읽어 옆 모음과 나눌 때: **día** [**디**아], **país** [빠**이**스] 나라. 부호가 없으면 i와 a가 한 박자로 붙어 [댜]처럼 읽히기 때문이에요.

## 경우 2: 철자가 같은 짧은 단어를 구별할 때
한 음절짜리 단어는 원래 부호를 찍지 않아요. 하지만 철자가 같은 두 단어를 글에서 구별하려고 한쪽에만 찍어요. 소리는 거의 같아요.
| 부호 없음 | 부호 있음 |
| tu 너의 | tú 너 |
| el 그 ~ (관사) | él 그, 그 남자 |
| si 만약 | sí 네 |
| te 너를 | té 차 |

- ¿Y **tú**? (너는?) / ¿Es **tu** perro? (너의 개야?)
- **Él** es de Corea. (그는 한국에서 왔어요.) / **el** libro (그 책)

## 경우 3: 의문사에는 늘 부호
'무엇·어디·누구'처럼 묻는 말(**의문사**)에는 질문할 때 언제나 부호를 찍어요.
- **qué** 무엇, **dónde** 어디, **quién** 누구, **cómo** 어떻게, **cuánto** 얼마
- ¿**Qué** es esto? / ¿**Cuánto** es?
- 의문사는 다음 단원에서 하나씩 써 봐요.

## 자주 하는 실수
- 부호 빼고 쓰기: ✗ cafe, ✗ adios, ✗ ¿Que es esto? → ✓ café, adiós, ¿Qué es esto?
- 대답 '네'를 si로 쓰기 → ✓ **sí**. si는 '만약'이에요.

## 확인 문제
?? '너는 학생이야'의 '너'는 tu일까요, tú일까요? :: tú예요. tu는 '너의'.
?? ¿Que es esto?에서 고칠 곳은? :: que에 부호를 찍어요. ¿Qué es esto?
?? día에 부호가 있는 이유는? :: i를 세게 읽어 dí-a 두 음절로 나누기 위해서예요.

## 요약
| 부호를 찍는 경우 | 예 |
| 강세가 규칙과 다를 때 | café, jamón, fácil, número |
| i·u를 세게 읽어 모음을 나눌 때 | día, país |
| 철자가 같은 단어 구별 | tú / tu, él / el, sí / si, té / te |
| 의문사 | qué, dónde, quién, cómo, cuánto |`,
items: `tú|너 (부호 있음) [뚜]|¿Y tú?|너는?
tu|너의 (부호 없음) [뚜]|¿Es tu perro?|너의 개야?
él|그, 그 남자 (부호 있음) [엘]|Él es de Corea.|그는 한국에서 왔어요.
fácil|쉬운 [파실]|Es fácil.|쉬워요.
difícil|어려운 [디피실]|No es difícil.|어렵지 않아요.
música|음악 [무시까]|la música de España|스페인의 음악
teléfono|전화 [뗄레포노]|el número de teléfono|전화번호
país|나라 [빠이스]|España es un país.|스페인은 나라예요.
qué|무엇 (의문사) [께]|¿Qué es esto?|이게 뭐예요?
dónde|어디 (의문사) [돈데]|¿Dónde?|어디요?
quién|누구 (의문사) [끼엔]|¿Quién?|누구요?
cómo|어떻게 (의문사) [꼬모]|¿Cómo?|뭐라고요? (다시 말해 달라고 할 때)`,
ex: `¿Y tú?|너는?|tú = 너 (부호 있음)
¿Es tu perro?|너의 개야?|tu = 너의 (부호 없음)
Un té, por favor.|차 한 잔 주세요.|té = 차
Sí, es fácil.|네, 쉬워요.|sí = 네 / fácil은 l로 끝나는데 앞을 세게 → 부호
No es difícil.|어렵지 않아요.|di-fí-cil
¿Qué es esto?|이게 뭐예요?|의문사 qué에는 늘 부호
¿Cuánto es?|얼마예요?|의문사 cuánto
Es el número de teléfono de Ana.|아나의 전화번호예요.|número, teléfono는 뒤에서 셋째 → 부호
Es la música de España.|스페인의 음악이에요.|mú-si-ca
Él es de Corea.|그는 한국에서 왔어요.|él = 그 (남자)
el día y la noche|낮과 밤|dí-a: 부호로 i와 a를 나눠요`,
quiz: `'너'(주어)는?|tú|tu|té|te >> tu는 '너의'예요.
'차'(마시는 차)는?|té|te|tú|tu >> te는 '너를'이에요.
의문사를 바르게 쓴 문장은?|¿Qué es esto?|¿Que es esto?|Qué es esto?|¿Qué es esto. >> 의문사에는 부호, 문장 앞뒤에 ¿ ?.
día에 부호를 찍는 이유는?|i와 a를 두 음절로 나누려고|모음으로 끝나서|남성 명사라서|의문사라서 >> 부호가 없으면 한 박자로 붙어 읽혀요.
fácil에서 세게 읽는 음절은?|fá|cil|둘 다 같다|없다 >> l로 끝나면 원래 마지막을 세게 읽으니, 앞을 세게 읽으려고 부호를 찍어요.
대답 '네'는?|sí|si|sé|se >> si(부호 없음)는 '만약'이에요.` },

{ id: 'b9', lv: 1, t: 'vocab', u: '③ 강세와 생활 표현', o: 240, title: '숫자 16~100과 값 말하기', sub: 'dieciséis, veinte, cien — ¿Cuánto es? — Son cinco euros.', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Cuánto es? — Son veinte euros.** [손 **베**인떼 에**우**로스] — 얼마예요? — 20유로예요.
- **Es un euro.** [에스 운 에**우**로] — 1유로예요.
- **treinta y cinco** [뜨**레**인따 이 **신**꼬] — 35

앞의 숫자 과에서 0~15를, '원해요·주세요' 과에서 ¿Cuánto es?(얼마예요?)를 배웠어요. 오늘은 100까지 세고 값을 대답해요. 16부터는 규칙이 있어서 외울 것이 많지 않아요.

## 16~29: 한 단어로 붙여 써요
- 16~19는 '10과 6'을 붙인 모양이에요: **dieciséis**(16), **diecisiete**(17), **dieciocho**(18), **diecinueve**(19)
- 20은 **veinte** [**베**인떼], 21~29는 veinti + 숫자: **veintiuno**(21), **veintidós**(22), **veintitrés**(23), veinticuatro(24) … **veintinueve**(29)
- dieciséis, veintidós, veintitrés, veintiséis에는 부호가 있어요. s로 끝나는데 마지막을 세게 읽기 때문이에요(강세 ② 과의 경우 1).

## 30~100: 십의 자리 + y + 숫자
| 숫자 | 스페인어 |
| 30 / 40 | treinta [뜨**레**인따] / cuarenta [꾸아**렌**따] |
| 50 / 60 | cincuenta [신꾸**엔**따] / sesenta [세**센**따] |
| 70 / 80 | setenta [세**뗀**따] / ochenta [오**첸**따] |
| 90 / 100 | noventa [노**벤**따] / cien [시**엔**] |

- 31 = treinta **y** uno, 45 = cuarenta **y** cinco, 99 = noventa **y** nueve
- y(그리고)는 30부터만 써요. 16~29는 붙여 쓰니까요.
- sesenta(60)와 setenta(70)는 seis(6)와 siete(7)처럼 짝을 지어 외워요.

## 값 말하기: es와 son
- 1유로일 때는 **Es** un euro. 2유로 이상이면 **Son** dos euros.
- **son** [**손**]은 es의 여럿 모양이에요. '그것들은 ~이에요'라는 뜻이라 여러 개(유로)일 때 써요.
- 센트까지: Son dos euros **con** cincuenta. (2유로 50센트예요.) 줄여서 dos cincuenta라고도 해요.
- 스페인의 돈은 **euro**(유로), 멕시코·아르헨티나 등 여러 중남미 나라의 돈은 **peso** [**뻬**소](페소)예요.

## 1로 끝나는 수는 명사 앞에서 짧아져요
숫자 과에서 uno가 명사 앞에서 un이 된다고 했죠. 21, 31… 도 같아요.
- **veintiún** euros (21유로), treinta y **un** euros (31유로)
- veintiún에는 부호가 붙어요(n으로 끝나는데 마지막을 세게).

## 자주 하는 실수
- ✗ Es veinte euros → ✓ **Son** veinte euros. 2 이상은 son.
- ✗ veinte y dos → ✓ veintidós. ✗ treintauno → ✓ treinta y uno.

## 확인 문제
?? 47을 스페인어로? :: cuarenta y siete
?? '15유로예요'는? :: Son quince euros.
?? 60과 70은? :: sesenta, setenta

## 요약
| 범위 | 만드는 법 | 예 |
| 16~19 | dieci + 숫자 | dieciséis, diecinueve |
| 20~29 | veinte, veinti + 숫자 | veintidós, veintiocho |
| 30~99 | 십의 자리 + y + 숫자 | treinta y uno, noventa y nueve |
| 100 | cien | cien euros |
| 1유로 | Es + 값 | Es un euro. |
| 2유로 이상 | Son + 값 | Son veinte euros. |`,
items: `dieciséis|16 [디에시세이스]
diecisiete|17 [디에시시에떼]
dieciocho|18 [디에시오초]
diecinueve|19 [디에시누에베]
veinte|20 [베인떼]
veintiuno|21 [베인띠우노]
veintidós|22 [베인띠도스]
treinta|30 [뜨레인따]
cuarenta|40 [꾸아렌따]
cincuenta|50 [신꾸엔따]
sesenta|60 [세센따]
setenta|70 [세뗀따]
ochenta|80 [오첸따]
noventa|90 [노벤따]
cien|100 [시엔]
euro|유로 (스페인의 돈) [에우로]|Es un euro.|1유로예요.
son|(값이) ~이에요, 그것들은 ~이에요 [손]|Son diez euros.|10유로예요.
peso|페소 (멕시코 등의 돈) [뻬소]|Son cien pesos.|100페소예요.`,
ex: `¿Cuánto es? — Son veinte euros.|얼마예요? — 20유로예요.|[꾸안또 에스 — 손 베인떼 에우로스]
Es un euro.|1유로예요.|1일 때는 es
Son dos euros con cincuenta.|2유로 50센트예요.|[손 도스 에우로스 꼰 신꾸엔따]
dieciséis, diecisiete, dieciocho|16, 17, 18|10과 6처럼 붙여 써요
veintiuno, veintidós, veintitrés|21, 22, 23|veinti + 숫자
treinta y cinco|35|30부터는 y로 이어요
cuarenta y ocho|48|[꾸아렌따 이 오초]
sesenta y setenta|60과 70|seis·siete와 같은 짝
noventa y nueve|99|[노벤따 이 누에베]
Son cien euros.|100유로예요.|[손 시엔 에우로스]
Son veintiún euros.|21유로예요.|남성 명사 앞에서 veintiuno → veintiún
Son cincuenta pesos.|50페소예요.|멕시코 등 중남미의 돈`,
quiz: `47은?|cuarenta y siete|cuatro y siete|cuarentasiete|cuarenta siete >> 30부터는 십의 자리 + y + 숫자.
'15유로예요'는?|Son quince euros.|Es quince euros.|Son quince euro.|Hay quince euros. >> 2 이상은 son, 명사는 복수.
70은?|setenta|sesenta|siete|setecientos >> sesenta는 60이에요.
22를 바르게 쓴 것은?|veintidós|veinte y dos|veintidos|veintedós >> 16~29는 붙여 쓰고, 22에는 부호가 있어요.
'1유로예요'는?|Es un euro.|Son un euro.|Es uno euro.|Son uno euros. >> 1은 es, 명사 앞에서 un.
cien은 몇일까요?|100|1000|10|110 >> diez는 10이에요.` },

{ id: 'b10', lv: 1, t: 'grammar', u: '④ 묻고 답하기', o: 300, title: '"어디 있어요? 어때요?": estoy·estás·está', sub: '¿Dónde está el baño? · ¿Cómo estás? — Estoy bien.', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Dónde está el baño?** [**돈**데 에스**따** 엘 **바**뇨] — 화장실이 어디 있어요?
- **¿Cómo estás? — Estoy bien.** [**꼬**모 에스**따**스 — 에스**또**이 비**엔**] — 어떻게 지내? — 잘 지내.
- **Estoy cansado.** [에스**또**이 깐**사**도] — 피곤해요.

앞에서 ser(soy, eres, es)로 '~이에요', hay로 '~이 있어요'를 말했어요. 오늘은 또 하나의 '이다·있다'인 **estar** [에스**따**르]를 배워요.

## 왜 '~이다'가 둘일까요
한국어 '이다'와 '있다'가 하는 일을 스페인어는 세 동사가 나눠 맡아요.
- **ser**: 누구인지, 무엇인지 — Soy Minjun. Es un hotel.
- **hay**: 무엇이 있는지 없는지 — ¿Hay un baño?
- **estar**: 정해진 사람·물건이 **어디에** 있는지, 그리고 **지금 어떤 상태**인지
처음에는 이렇게 기억하세요. '어디?'와 '지금 어때?'에는 estar. 더 자세한 구별은 초급 단계에서 배워요.

## 규칙 1: estoy · estás · está
| 주어 | 모양 |
| 나 | **estoy** [에스**또**이] |
| 너 | **estás** [에스**따**스] |
| 그 사람·그것 | **está** [에스**따**] |

- estás와 está에는 부호가 있어요. 마지막 음절을 세게 읽기 때문이에요.

## 규칙 2: 위치 — ¿Dónde está…?
- **¿Dónde está** el baño? — **Está** aquí. (화장실이 어디 있어요? — 여기 있어요.)
- ¿Dónde está Ana? — Está **en casa**. (en casa = 집에. 관사 없이 쓰는 굳은 표현이에요.)
- Madrid **está** en España. (마드리드는 스페인에 있어요.)
- hay와 함께 쓰면: ¿**Hay** un banco cerca? — Sí. — ¿Dónde **está**? — Está en la plaza. 있는지 물을 때는 hay, 이미 정해진 그것이 어디 있는지는 estar예요.

## 규칙 3: 지금의 상태 — ¿Cómo estás?
- **bien** 잘 / **mal** [**말**] 안 좋게 / **muy bien** 아주 잘
- **cansado** [깐**사**도] 피곤한, **contento** [꼰**뗀**또] 기쁜, **enfermo** [엔**페**르모] 아픈, **ocupado** [오꾸**빠**도] 바쁜
- 이런 말은 말하는 사람의 성에 맞춰 -o / -a로 바꿔요: Estoy cansad**o**. (남자) / Estoy cansad**a**. (여자)
- ¿**Estás** bien? — Sí, **estoy** bien. (괜찮아? — 응, 괜찮아.)

## 자주 하는 실수
- ✗ Soy cansado → ✓ **Estoy** cansado. 지금의 상태는 estar.
- ✗ ¿Dónde es el baño? → ✓ ¿Dónde **está** el baño? 위치는 estar.
- ✗ Estoy coreano → ✓ **Soy** coreano. 누구인지는 ser.

## 확인 문제
?? 여자가 '피곤해요'라고 하면? :: Estoy cansada.
?? '아나는 어디 있어요?'를 스페인어로? :: ¿Dónde está Ana?
?? '저는 한국 사람이에요'에는 ser와 estar 중 무엇을 쓸까요? :: ser예요. Soy coreano / coreana.

## 요약
| 말하는 것 | 동사 | 예 |
| 누구·무엇인지 | ser | Soy Minjun. |
| 있는지 없는지 | hay | ¿Hay un baño? |
| 정해진 것이 어디에 | estar | ¿Dónde está el baño? |
| 지금 어떤 상태 | estar | Estoy cansado. |
| 나 / 너 / 그 사람 | estoy / estás / está | |`,
items: `estar|(어디에) 있다, (어떤 상태)이다 [에스따르]
estoy|(나는) 있어요, ~한 상태예요 [에스또이]|Estoy bien.|잘 지내요.
estás|(너는) 있어, ~한 상태야 [에스따스]|¿Cómo estás?|어떻게 지내?
está|(그 사람·그것은) 있어요 [에스따]|¿Dónde está el baño?|화장실이 어디 있어요?
mal|안 좋게, 나쁘게 [말]|Estoy mal.|안 좋아요.
cansado|피곤한 (여자는 cansada) [깐사도]|Estoy cansado.|피곤해요.
contento|기쁜 (여자는 contenta) [꼰뗀또]|Estoy contenta.|기뻐요. (여자)
enfermo|아픈 (여자는 enferma) [엔페르모]|Ana está enferma.|아나는 아파요.
ocupado|바쁜 (여자는 ocupada) [오꾸빠도]|¿Estás ocupado?|바빠?
en casa|집에 [엔 까사]|Ana está en casa.|아나는 집에 있어요.
Seúl|서울 [세울]|Estoy en Seúl.|저는 서울에 있어요.`,
ex: `¿Dónde está el baño? — Está aquí.|화장실이 어디 있어요? — 여기 있어요.|[돈데 에스따 엘 바뇨 — 에스따 아끼]
¿Cómo estás? — Estoy bien, gracias.|어떻게 지내? — 잘 지내, 고마워.|[꼬모 에스따스 — 에스또이 비엔 그라시아스]
Estoy muy bien.|아주 잘 지내요.|
Estoy cansado.|피곤해요. (남자)|[에스또이 깐사도]
Estoy cansada.|피곤해요. (여자)|말하는 사람이 여자면 -a
¿Estás bien? — Sí, estoy bien.|괜찮아? — 응, 괜찮아.|
Ana está enferma.|아나는 아파요.|[아나 에스따 엔페르마]
¿Dónde está Ana? — Está en casa.|아나는 어디 있어요? — 집에 있어요.|en casa = 집에
Madrid está en España.|마드리드는 스페인에 있어요.|위치는 estar
Estoy en Seúl.|저는 서울에 있어요.|
No estoy bien.|몸이 (기분이) 안 좋아요.|no는 동사 앞
¿Hay un banco cerca? — Sí. — ¿Dónde está? — Está en la plaza.|근처에 은행 있어요? — 네. — 어디 있어요? — 광장에 있어요.|있는지는 hay, 어디인지는 estar`,
quiz: `여자가 '피곤해요'라고 할 때는?|Estoy cansada.|Soy cansada.|Estoy cansado.|Está cansada. >> 지금 상태는 estar, 여자는 -a. Está cansada는 '그녀는 피곤해요'.
'화장실이 어디 있어요?'는?|¿Dónde está el baño?|¿Dónde es el baño?|¿Dónde hay el baño?|¿Dónde estás el baño? >> 정해진 것의 위치는 estar.
'저는 한국 사람이에요'는?|Soy coreano.|Estoy coreano.|Está coreano.|Hay coreano. >> 누구인지는 ser.
¿Cómo estás?에 알맞은 대답은?|Estoy bien.|Soy bien.|Es bien.|Hay bien. >> 상태는 estar.
'아나는 집에 있어요'는?|Ana está en casa.|Ana es en casa.|Ana hay en casa.|Ana estás en casa. >> 그 사람의 위치 = está.` },
]);
