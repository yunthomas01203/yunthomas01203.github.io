/* 스페인어 701 — 트랙 B 3차 ①: lv4·lv5 용어 · (lv4) 접속법 과거 g10 · g10b · g10c */
LL.terms('es', `
접속법 과거|hablara, tuviera, fuera처럼 단순과거 ellos형에서 -ron을 떼고 -ra를 붙인 접속법. 주절이 과거일 때, 현실과 반대되는 가정을 할 때 쓴다. Quería que vinieras(네가 오기를 바랐어).
접속법 과거완료|hubiera(hubiese) + 과거분사. 과거보다 앞선 일, 또는 과거 사실과 반대되는 가정. Si lo hubiera sabido…(그걸 알았더라면…).
접속법 현재완료|haya + 과거분사. 이미 일어났을 일을 접속법으로 말할 때. Me alegro de que hayas venido(와 줘서 기뻐).
조건절|'만약 ~라면'을 말하는 si 쪽 절. Si tuviera tiempo, iría의 Si tuviera tiempo.
귀결절|조건절에 이어 '그러면 ~할 텐데'를 말하는 쪽 절. Si tuviera tiempo, iría의 iría.
비현실 조건|지금이나 과거의 사실과 반대되는 일, 또는 거의 일어나지 않을 일을 가정하는 조건. Si fuera rico(내가 부자라면 — 실제로는 아님).
시제 일치|주절의 시제에 맞춰 종속절의 시제를 고르는 규칙. Quiero que vengas / Quería que vinieras.
종속절|주절에 딸려 들어가는 절. 명사절·부사절·관계절을 묶어 부르는 말.
양보|'~이지만, ~하더라도'처럼 앞의 사실이나 가정을 인정하면서도 뒤의 결과는 바뀌지 않음을 나타내는 관계. aunque, a pesar de que.
담화 표지|sin embargo, es decir, pues처럼 문장과 문장의 논리 관계나 말하는 사람의 태도를 알려 주는 말.
중성 lo|남성도 여성도 아닌 '~한 것·~한 점'을 만드는 lo. lo bueno(좋은 점), lo de ayer(어제 일).
분열문|한 요소를 ser와 관계사 사이에 끼워 '~한 것은 바로 ~이다'로 강조하는 문장. Fue Juan quien llamó(전화한 건 바로 후안이었어).
화제|문장이 무엇에 대해 말하는지를 나타내는, 이미 아는 정보. 보통 문장 앞에 온다.
초점|문장에서 새로 알리거나 강조하는 정보. 스페인어는 보통 문장 끝에 둔다.
대명사 중복|목적어 명사를 문장 앞에 꺼낼 때 같은 대상을 목적격 대명사로 한 번 더 받는 것. El libro lo compré ayer(그 책은 어제 샀어).
복합 전치사|a pesar de, en vez de처럼 여러 낱말이 모여 전치사 하나처럼 쓰이는 말.
우언법|조동사 + (전치사) + 원형·현재분사·과거분사로 동작의 시작·계속·끝·결과를 나타내는 동사 묶음. ponerse a llorar(울기 시작하다), ir entendiendo(점점 이해해 가다).
접속법 미래|hablare, fuere처럼 -re로 끝나는 옛 접속법. 지금은 법률 문서와 굳은 표현에만 남았다.
역사적 현재|지난 일을 현재형으로 말해 생생하게 만드는 용법. Colón llega a América en 1492.
양태|추측·확신·공손·거리 두기처럼 내용에 대한 말하는 사람의 태도. 스페인어는 시제를 옮겨 나타내기도 한다. Serán las tres(3시쯤 됐을 거야).
leísmo|직접 목적어 자리에 lo 대신 le를 쓰는 현상. 스페인 중북부에서 흔하다. A Juan le vi ayer(후안을 어제 봤어).
명사화|동사·형용사로 된 내용을 명사로 바꿔 압축하는 것. Aumentan los precios → el aumento de los precios.
논지|논설문에서 글쓴이가 내세우는 중심 주장. 스페인어로 tesis.
`);

LL.replace('es', [
{ id: 'g10', lv: 4, t: 'grammar', u: '① 고급 문법', o: 100, title: `접속법 과거 ① 모양과 과거의 바람: hablara, tuviera — Quería que vinieras`, sub: `단순과거 ellos형에서 -ron → -ra · 주절이 과거면 접속법도 과거 · -se형은 알아보기만`, body: `
## 이 과에서 할 수 있게 되는 말
- **Mi madre quería que estudiara Derecho.** — 어머니는 내가 법학을 공부하기를 원하셨어요.
- **Me pidió que no se lo dijera a nadie.** — 그는 아무에게도 말하지 말아 달라고 부탁했어요.
- **Salí sin que nadie me viera.** — 아무도 모르게 나왔어요.

중급의 접속법 단원에서 Quiero que vengas, Te pido que me ayudes, para que, sin que를 배웠어요. 그때 '~했으면 했다'처럼 주절이 과거인 문장은 새 모양이 필요해서 미뤄 두었지요. 이 과에서 그 모양, **접속법 과거**를 배워요. 중상급 문법의 거의 모든 과에 나오는 기초예요.

## 왜 주절을 따라 과거가 될까요
한국어는 '네가 오기를 바라'와 '네가 오기를 바랐어'에서 '오기를'은 그대로이고 끝의 동사만 과거가 돼요. 스페인어는 바라는 시점이 과거로 가면 바라는 내용도 과거 쪽 접속법으로 옮겨요. Quiero que **vengas** → Quería que **vinieras**. 이렇게 주절의 시제에 맞춰 종속절의 시제를 고르는 것을 **시제 일치**라고 해요.

## 규칙 1: 모양 — 단순과거 ellos형에서 -ron을 떼고 -ra
단순과거의 ellos형을 출발점으로 삼기 때문에 단순과거의 불규칙이 그대로 이어져요.
| 단순과거 ellos | 접속법 과거 |
| hablaron | hablara, hablaras, hablara, habláramos, hablarais, hablaran |
| comieron / vivieron | comiera… / viviera… |
| tuvieron / estuvieron | tuviera / estuviera |
| fueron (ser·ir 공통) | fuera |
| hicieron / dijeron / pudieron | hiciera / dijera / pudiera |
| pidieron / durmieron / leyeron | pidiera / durmiera / leyera |
| hubo (haber) | hubiera |
- nosotros형에는 악센트 부호가 붙어요: habl**á**ramos, tuvi**é**ramos, fu**é**ramos.
- yo형과 él형이 같아요(hablara). 헷갈리면 주어를 밝혀요.

## 규칙 2: 주절이 과거면 접속법도 과거
중급에서 배운 '접속법을 부르는 말'은 그대로예요. 그 말이 과거가 되면 뒤의 접속법이 과거로 바뀌어요.
- Quiero que me **ayudes**. → Quería que me **ayudaras**. — 네가 도와주기를 바랐어.
- Me pide que **espere**. → Me pidió que **esperara**. — 기다리라고 부탁했어.
- Me sorprende que no **sepas** nada. → Me sorprendió que no **supieras** nada. — 네가 아무것도 모르는 게 놀라웠어.
- No creo que **sea** verdad. → No creía que **fuera** verdad. — 사실이라고 생각하지 않았어.
- Mi madre quería que yo **fuera** médico. — 어머니는 내가 의사가 되기를 바라셨어요.

## 규칙 3: 접속사와 관계절에서도 같아요
- Lo hice **para que** estuvieras contento. — 네가 기뻐하라고 그렇게 했어.
- Salimos **antes de que** empezara a llover. — 비가 오기 시작하기 전에 나섰어요.
- Salí **sin que** nadie me viera. — 아무도 모르게 나왔어요.
- Buscábamos un hotel que **tuviera** piscina. — 수영장이 있는 호텔을 찾고 있었어요.
- No había nadie que lo **supiera**. — 그걸 아는 사람이 아무도 없었어요.

## 비슷한 표현과의 차이: 지금의 틀과 과거의 틀
| 주절이 현재 | 주절이 과거 |
| Quiero que vengas. | Quería que vinieras. |
| Es importante que lo sepas. | Era importante que lo supieras. |
| Te llamo para que me ayudes. | Te llamé para que me ayudaras. |
| Busco a alguien que hable chino. | Buscaba a alguien que hablara chino. |

## 문체와 격식
- -ra 대신 -se를 붙인 모양(hablase, tuviese, fuese)도 있어요. 뜻은 같고 스페인의 글말에 더 자주 보여요. 말할 때는 -ra형을 쓰고, -se형은 알아보기만 하면 돼요.
- 신문과 소설에는 Le pidió que se marchase처럼 -se형이 섞여 나와요. 읽다가 만나면 -ra형으로 바꿔 생각해요.

## 자주 하는 실수
- 원형에서 만들기: ✗ teniera, ✗ hacera → ✓ **tuviera**, ✓ **hiciera** (tuvieron, hicieron에서)
- nosotros형 부호 빠뜨리기: ✗ hablaramos → ✓ **habláramos**
- 직설법 과거로 쓰기: ✗ Me pidió que le ayudaba. → ✓ Me pidió que le **ayudara**.

## 확인 문제
?? decir의 접속법 과거 yo형은? :: dijera (dijeron에서)
?? Quiero que vengas.를 '바랐어'로 바꾸면? :: Quería que vinieras.
?? '아무도 모르게 나왔어'는? :: Salí sin que nadie me viera.

## 요약
| 무엇 | 내용 | 예 |
| 모양 | 단순과거 ellos -ron → -ra | hablaron → hablara |
| 불규칙 | 단순과거를 그대로 물려받음 | tuviera, fuera, hiciera |
| nosotros | 부호 | habláramos, fuéramos |
| 쓰임 | 주절이 과거 + 접속법 자리 | Quería que vinieras. |
| 접속사 | para que, antes de que, sin que | Salí sin que nadie me viera. |
| -se형 | 같은 뜻, 글말 | hablase, tuviese |`,
items: `hablara|(접속법 과거) 말하다|Quería que hablara con ella.|내가 그녀와 이야기하기를 원했어요.
tuviera|(접속법 과거) 가지다|Buscábamos un hotel que tuviera piscina.|수영장이 있는 호텔을 찾고 있었어요.
fuera|(접속법 과거) ~이다, 가다|Mi madre quería que yo fuera médico.|어머니는 내가 의사가 되기를 바라셨어요.
supiera|(접속법 과거) 알다|No había nadie que lo supiera.|그걸 아는 사람이 아무도 없었어요.
quería que|(남이) ~하기를 원했다|Quería que me acompañaras.|네가 같이 가 주기를 바랐어.
me pidió que|나에게 ~해 달라고 부탁했다|Me pidió que le prestara el coche.|그는 나에게 차를 빌려 달라고 부탁했어요.
sin que nadie|아무도 ~하지 않게|Salí sin que nadie me viera.|아무도 모르게 나왔어요.`,
ex: `Mi madre quería que yo fuera médico.|어머니는 내가 의사가 되기를 바라셨어요.|quería que + 접속법 과거
Mi madre quería que estudiara Derecho.|어머니는 내가 법학을 공부하기를 원하셨다.|과거 문맥의 바람
Me pidió que no dijera nada.|그는 나에게 아무 말도 하지 말라고 부탁했어요.|pedir que
Me pidió que no se lo dijera a nadie.|아무에게도 말하지 말아 달라고 그가 부탁했다.|
Quería que me acompañaras al médico.|네가 병원에 같이 가 주길 바랐어.|
Me pidió que le prestara el coche.|그는 나에게 차를 빌려 달라고 부탁했다.|
Me sorprendió que nadie dijera nada.|아무도 아무 말도 하지 않는 데 놀랐다.|감정 + 접속법 과거
No pensaba que fuera tan caro.|그렇게 비쌀 줄은 몰랐어요.|부정의 생각 + 접속법 과거
Era imposible que lo supieran.|그들이 그것을 아는 것은 불가능했다.|평가 + 접속법 과거
Buscábamos un hotel que tuviera piscina.|우리는 수영장이 있는 호텔을 찾고 있었다.|관계절
Salimos antes de que empezara a llover.|비가 오기 시작하기 전에 나섰다.|antes de que
Lo hice para que estuvieras contento.|네가 기뻐하라고 그렇게 했어.|para que
Salí sin que nadie me viera.|아무도 모르게 나왔어요.|sin que`,
quiz: `tener의 접속법 과거 yo형은?|tuviera|tenera|teniera|tuvira >> tuvieron → tuviera.
Quería que tú ___. (venir)|vinieras|vengas|vienes|vendrías >> 주절이 과거 → 접속법 과거.
El profesor nos pidió que ___ en silencio. (estar)|estuviéramos|estábamos|estaremos|estaríamos >> 과거 주절 + pedir que → 접속법 과거. nosotros형은 부호.
Me sorprendió que no lo ___. (tú, saber)|supieras|sabías|sabrás|sabrías >> 감정의 주절이 과거 → 접속법 과거.
Buscaba a alguien que ___ coreano.|hablara|hablaba|hablará|hablaría >> 과거 + 찾는 사람(정해지지 않음) → 접속법 과거.` },

{ id: 'g10b', lv: 4, t: 'grammar', u: '① 고급 문법', o: 100.3, title: `접속법 과거 ② 지금과 반대되는 가정: Si tuviera tiempo, iría`, sub: `si + 접속법 과거, 귀결절은 조건법 · 일어날 것 같지 않은 미래 · si 뒤에 쓰지 않는 모양`, body: `
## 이 과에서 할 수 있게 되는 말
- **Si tuviera más tiempo, aprendería a tocar el piano.** — 시간이 더 있다면 피아노를 배울 텐데.
- **Si yo fuera tú, aceptaría la oferta.** — 내가 너라면 그 제안을 받아들이겠어.
- **Si me tocara la lotería, dejaría de trabajar.** — 복권에 당첨된다면 일을 그만둘 텐데.

중급에서 Si tengo tiempo, te ayudo처럼 실제로 일어날 수 있는 조건을 배웠고, 조건법으로 Yo que tú, no lo haría(내가 너라면 안 하겠어) 같은 상상을 말했어요. 이제 앞 과의 접속법 과거를 써서 '~라면 ~할 텐데'의 완전한 틀을 만들어요.

## 왜 양쪽을 다 바꿀까요
한국어는 '시간이 있으면 갈게'와 '시간이 있으면 갈 텐데'를 끝부분(-ㄹ 텐데)으로만 구별해요. 스페인어는 두 곳에 표시해요. 조건 쪽(**조건절**)에는 접속법 과거, 결과 쪽(**귀결절**)에는 조건법을 써요. 둘 다 '현실에서 한 걸음 떨어진' 모양이라 짝을 이뤄요. 이렇게 사실과 반대되는 조건을 **비현실 조건**이라고 해요.

## 규칙 1: 현실 조건과 비현실 조건은 말하는 사람이 정해요
같은 내용이라도 일어날 수 있다고 보면 직설법 현재, 아니라고 보면 접속법 과거예요.
- **Si tengo** tiempo, te **llamo**. — 시간이 있으면 전화할게. (있을 수도 있음)
- **Si tuviera** tiempo, te **llamaría**. — 시간이 있다면 전화할 텐데. (지금 없음)
- **Si llueve** mañana, nos quedamos en casa. — 내일 비가 오면 집에 있을 거야.
- **Si no lloviera**, saldríamos. — 비가 안 온다면 나갈 텐데. (지금 오는 중)
- 과거에 되풀이되던 실제 조건은 직설법 과거: Si de niño **llovía**, nos **quedábamos** en casa. — 어릴 때 비가 오면 집에 있곤 했어.

## 규칙 2: 지금 사실과 반대되는 가정
- **Si fuera** rico, compraría una casa en la playa. — 부자라면 해변에 집을 살 텐데.
- **Si yo fuera tú**, no se lo diría. — 내가 너라면 그에게 말하지 않겠어.
- **Si viviera** más cerca, vendría a verte más a menudo. — 더 가까이 산다면 더 자주 보러 올 텐데.
- **Si no fuera por** ti, estaría perdido. — 네가 없다면 난 어쩔 줄 모를 거야.

## 규칙 3: 일어날 것 같지 않은 미래
미래의 일이라도 가능성이 낮다고 보면 같은 틀을 써요.
- **Si me tocara** la lotería, dejaría de trabajar. — 복권에 당첨된다면 일을 그만둘 텐데.
- **Si mañana nevara**, no habría clase. — 내일 (혹시) 눈이 온다면 수업이 없을 텐데.
- **Si me ofrecieran** ese puesto, lo aceptaría. — 그 자리를 제안받는다면 받아들일 텐데.

## 비슷한 표현과의 차이: 세 가지 틀
| 틀 | 뜻 | 예 |
| si + 직설법 현재, 현재·미래·명령 | 일어날 수 있음 | Si tengo tiempo, iré. |
| si + 접속법 과거, 조건법 | 지금 사실과 반대, 가능성 낮음 | Si tuviera tiempo, iría. |
| yo que tú / yo en tu lugar + 조건법 | 내가 너라면 (si 없이) | Yo que tú, iría. |
| no sé si + 미래·조건법 | ~인지 (간접 의문) | No sé si vendrá. |
- 마지막 줄의 si는 '만약'이 아니라 '~인지'예요. 이때는 미래형·조건법이 와도 돼요: Me preguntó si **podría** ayudarle.

## 문체와 격식
- 스페인 구어에서는 귀결절에 조건법 대신 불완료과거를 쓰기도 해요: Si tuviera dinero, me **compraba** un coche. 알아듣기만 하고, 글에서는 조건법을 써요.
- 글말에서는 조건절에 -se형도 나와요: Si tuviese tiempo, iría.

## 자주 하는 실수
- 조건절에 조건법: ✗ Si tendría dinero, viajaría. → ✓ Si **tuviera** dinero, viajaría.
- 조건절에 접속법 현재·미래: ✗ Si tenga tiempo / ✗ Si tendré tiempo → ✓ Si **tengo** / Si **tuviera**
- 짝 어긋남: ✗ Si tuviera dinero, viajaré. → ✓ … **viajaría**.

## 확인 문제
?? '내가 너라면 그 제안을 받아들이겠어'는? :: Si yo fuera tú, aceptaría la oferta.
?? Si tengo tiempo, iré.와 Si tuviera tiempo, iría.의 차이는? :: 앞은 시간이 생길 수 있다고 보고, 뒤는 지금 시간이 없다(가능성이 낮다)고 본다.
?? No sé si vendrá.의 si 뒤에 미래형이 되는 이유는? :: 조건의 si가 아니라 '~인지'라는 간접 의문의 si라서.

## 요약
| 무엇 | 모양 | 예 |
| 비현실 조건 | si + 접속법 과거 | Si tuviera tiempo… |
| 귀결절 | 조건법 | …iría. |
| 가능성 낮은 미래 | 같은 틀 | Si me tocara la lotería… |
| 내가 너라면 | si yo fuera tú = yo que tú | Si yo fuera tú, iría. |
| si 뒤 금지 | 조건법, 미래형, 접속법 현재 | ✗ Si tendría |
| 간접 의문 si | 미래·조건법 가능 | No sé si vendrá. |`,
items: `si tuviera|(만약) ~가 있다면 (실제로는 없음)|Si tuviera tiempo, te llamaría.|시간이 있다면 전화할 텐데.
si yo fuera tú|내가 너라면|Si yo fuera tú, no se lo diría.|내가 너라면 그에게 말하지 않겠어.
si no fuera por|~가 없다면|Si no fuera por ti, estaría perdido.|네가 없다면 난 어쩔 줄 모를 거야.
tocar la lotería|복권에 당첨되다|Si me tocara la lotería, dejaría de trabajar.|복권에 당첨된다면 일을 그만둘 텐데.
dejar de trabajar|일을 그만두다|Mi padre dejó de trabajar a los sesenta.|아버지는 예순에 일을 그만두셨어요.
no sé si|~인지 모르겠다|No sé si podré ir.|갈 수 있을지 모르겠어요.`,
ex: `Si tuviera más tiempo, aprendería a tocar el piano.|시간이 더 있다면 피아노를 배울 텐데.|si + 접속법 과거, 조건법
Si yo fuera tú, aceptaría la oferta.|내가 너라면 그 제안을 받아들이겠어.|si yo fuera tú
Si yo fuera tú, aceptaría la oferta sin pensarlo.|내가 너라면 생각할 것도 없이 그 제안을 받아들일 거야.|
Si tuviera más dinero, viajaría por todo el mundo.|돈이 더 있다면 세계를 여행할 텐데.|
Si llueve mañana, nos quedamos en casa.|내일 비가 오면 우리는 집에 있을 거야.|현실 조건: 직설법 현재
Si tengo tiempo esta tarde, paso por tu casa.|오늘 오후에 시간이 나면 너희 집에 들를게.|현실 조건
Si no lloviera, saldríamos a dar un paseo.|비가 안 온다면 산책하러 나갈 텐데.|지금 비가 옴
Si de niño llovía, nos quedábamos jugando en casa.|어릴 때 비가 오면 우리는 집에서 놀곤 했다.|과거의 현실 조건: 직설법 과거
Si viviera más cerca, vendría a verte más a menudo.|더 가까이 산다면 더 자주 보러 올 텐데.|
Si no fuera por ti, estaría perdido.|네가 없다면 난 어쩔 줄 모를 거야.|
Si me tocara la lotería, dejaría de trabajar.|복권에 당첨된다면 일을 그만둘 텐데.|가능성 낮은 미래
Si me ofrecieran ese puesto, lo aceptaría.|그 자리를 제안받는다면 받아들일 텐데.|
No sé si podré ir a la reunión.|회의에 갈 수 있을지 모르겠어요.|간접 의문의 si + 미래
Me preguntó si podría ayudarle.|그는 내가 자기를 도와줄 수 있는지 물었다.|간접 의문의 si + 조건법
Si tuviera dinero, me compraba un coche.|돈이 있으면 차를 살 텐데.|스페인 구어: 귀결절에 불완료과거`,
quiz: `Si ___ rico, compraría una casa. (yo, ser)|fuera|sería|soy|sea >> 지금 사실과 반대: si + 접속법 과거.
Si ___ más dinero, me compraría una casa. (yo, tener)|tuviera|tendría|tengo|tenga >> 비현실 조건 → 접속법 과거.
Si ___ tiempo mañana, iré. (yo, tener)|tengo|tendré|tenga|tuviera >> 귀결절이 미래(iré)인 현실 조건: si + 직설법 현재.
Si ___ buen tiempo mañana, iremos a la playa. (hacer)|hace|hiciera|hará|haga >> 실현 가능 → 직설법 현재.
Si tuviera tiempo, ___ más. (leer)|leería|leeré|leyera|leo >> 비현실 조건의 귀결절은 조건법.
다음 중 틀린 문장은?|Si tendré tiempo, iré.|Si tengo tiempo, iré.|No sé si tendré tiempo.|Si tuviera tiempo, iría. >> 조건의 si 뒤에 미래형은 올 수 없습니다. '~인지'의 si는 괜찮아요.` },

{ id: 'g10c', lv: 4, t: 'grammar', u: '① 고급 문법', o: 100.6, title: `접속법 과거 ③ 바람과 공손: Ojalá tuviera, ¡Quién pudiera!, Quisiera`, sub: `ojalá + 접속법 과거(이루기 어려운 바람) · ¡Quién + 접속법 과거! · 가장 공손한 quisiera`, body: `
## 이 과에서 할 수 있게 되는 말
- **Ojalá pudiera ir contigo.** — 너랑 같이 갈 수 있으면 좋을 텐데.
- **¡Quién pudiera volver a tener veinte años!** — 스무 살로 돌아갈 수만 있다면!
- **Quisiera hablar con el director, por favor.** — 부장님과 이야기하고 싶습니다만.

중급 '바람을 한마디로' 과에서 Ojalá haga buen tiempo처럼 ojalá + 접속법 현재를 배우면서, Ojalá tuviera más tiempo는 통째로 알아 두기만 했어요. 이제 그 모양을 정식으로 배워요. 또 조건법 과에서 배운 공손한 querría, ¿podría…? 보다 한 단계 더 공손한 quisiera도 익혀요.

## 왜 과거 모양으로 바라고 부탁할까요
앞 과에서 접속법 과거는 '현실에서 한 걸음 떨어진' 모양이라고 했어요. 바람에 쓰면 '이루어지기 어렵다'는 거리가 생기고, 부탁에 쓰면 '조심스럽게'라는 거리가 생겨요. 한국어도 '-면 좋겠다'보다 '-면 좋을 텐데'가 더 아쉽게 들리고, '주세요'보다 '주셨으면 하는데요'가 더 조심스럽죠. 같은 원리예요.

## 규칙 1: ojalá + 접속법 과거 = 이루기 어려운 바람
- Ojalá **llueva** mañana. — 내일 비가 오면 좋겠다. (충분히 있을 법함)
- Ojalá **tuviera** más tiempo. — 시간이 더 있으면 좋을 텐데. (지금 없음)
- Ojalá **estuvieras** aquí. — 네가 여기 있으면 좋을 텐데.
- Ojalá **pudiera** ir contigo, pero tengo que trabajar. — 같이 갈 수 있으면 좋겠지만 일해야 해.
- Ojalá **fuera** verdad. — 그게 사실이라면 좋을 텐데.

## 규칙 2: ¡Quién + 접속법 과거! = 나도 ~할 수 있다면
'누가 ~할 수 있을까' 같은 모양이지만, 실제 뜻은 '나도 그럴 수 있으면 좋겠다'는 탄식이에요.
- **¡Quién pudiera!** — 그럴 수만 있다면!
- **¡Quién pudiera** volver a tener veinte años! — 스무 살로 돌아갈 수만 있다면!
- **¡Quién tuviera** tu energía! — 네 에너지가 부럽다!
- 귀결절을 빼고 si만 남겨도 같은 탄식이 돼요: **¡Si yo tuviera** tu edad! — 내가 네 나이라면!

## 규칙 3: 공손의 quisiera
querer의 접속법 과거 quisiera는 '~하고 싶습니다만'이라는 아주 공손한 부탁이에요.
- **Quisiera** un café, por favor. — 커피 한 잔 부탁드립니다.
- **Quisiera** hacerle una pregunta. — 질문 하나 드리고 싶습니다.
- 조건법 주절 뒤에도 접속법 과거가 와요: ¿Le importaría que **abriera** la ventana? — 창문을 열어도 괜찮으시겠어요?
- 글말에는 **debiera**(~해야 할 텐데), **pudiera ser**(그럴 수도 있겠지)도 나와요.

## 비슷한 표현과의 차이: 바람의 거리, 부탁의 단계
| 표현 | 느낌 |
| Espero que venga. | 오기를 바라 (보통) |
| Ojalá venga. | 제발 왔으면 (가능성 있음) |
| Ojalá viniera. | 오면 좋을 텐데 (어려움) |
| ¡Quién pudiera venir! | 나도 올 수 있다면! (탄식) |
| Quiero un café. | 커피 원해요 (직접적) |
| Querría un café. | 커피 주셨으면 해요 (공손) |
| Quisiera un café. | 커피 부탁드립니다 (가장 공손) |

## 문체와 격식
- quisiera는 가게, 관공서, 격식 있는 이메일에 두루 써요. 친구 사이에서는 조금 딱딱해요.
- 공손의 quisiera, debiera는 -ra형만 써요. ✗ Quisiese un café는 어색해요.
- ¡Quién pudiera!는 말과 글 모두에 쓰지만, 조금 감성적이고 문학적인 울림이 있어요.

## 자주 하는 실수
- ojalá 뒤 조건법: ✗ Ojalá tendría más tiempo. → ✓ Ojalá **tuviera** más tiempo.
- 조건법 주절 뒤 직설법: ✗ ¿Le importaría que abro la ventana? → ✓ … que **abriera** …
- quién 뒤 직설법: ✗ ¡Quién podía! → ✓ ¡Quién **pudiera**!

## 확인 문제
?? '네가 여기 있으면 좋을 텐데'는? :: Ojalá estuvieras aquí.
?? ¡Quién pudiera volar!의 실제 뜻은? :: 나도 날 수 있으면 좋겠다(그럴 수만 있다면)는 탄식.
?? Quiero, querría, quisiera 중 가장 공손한 것은? :: quisiera

## 요약
| 틀 | 뜻 | 예 |
| ojalá + 접속법 현재 | 제발 ~했으면 (가능) | Ojalá llueva. |
| ojalá + 접속법 과거 | ~면 좋을 텐데 (어려움) | Ojalá tuviera tiempo. |
| ¡Quién + 접속법 과거! | 나도 ~할 수 있다면 | ¡Quién pudiera! |
| ¡Si + 접속법 과거! | ~라면! (탄식) | ¡Si yo tuviera tu edad! |
| quisiera | 가장 공손한 부탁 | Quisiera un café. |
| 조건법 + que + 접속법 과거 | 공손한 허락 구하기 | ¿Le importaría que abriera…? |`,
items: `ojalá tuviera|~가 있으면 좋을 텐데|Ojalá tuviera más tiempo.|시간이 더 있으면 좋을 텐데.
ojalá estuvieras aquí|네가 여기 있으면 좋을 텐데|Te echo de menos. Ojalá estuvieras aquí.|보고 싶어. 네가 여기 있으면 좋을 텐데.
¡quién pudiera!|그럴 수만 있다면!|¡Quién pudiera vivir junto al mar!|바닷가에 살 수만 있다면!
quisiera|~하고 싶습니다만 (공손)|Quisiera hacerle una pregunta.|질문 하나 드리고 싶습니다.
¿le importaría que…?|~해도 괜찮으시겠어요?|¿Le importaría que abriera la ventana?|창문을 열어도 괜찮으시겠어요?
pudiera ser|그럴 수도 있겠지 (문어)|—¿Llegará tarde? —Pudiera ser.|— 늦을까요? — 그럴 수도 있겠지요.`,
ex: `Ojalá pudiera ir contigo.|너와 함께 갈 수 있다면 좋을 텐데.|ojalá + 접속법 과거
Ojalá pudiera ir contigo, pero tengo que trabajar.|너랑 같이 갈 수 있으면 좋을 텐데 일해야 해.|
Ojalá tuviera más tiempo para leer.|책 읽을 시간이 더 있으면 좋을 텐데.|
Ojalá estuvieras aquí.|네가 여기 있으면 좋을 텐데.|
Ojalá llueva mañana; los campos lo necesitan.|내일 비가 오면 좋겠다. 밭에 비가 필요해.|ojalá + 접속법 현재: 가능
¡Quién pudiera volver a tener veinte años!|스무 살로 돌아갈 수만 있다면!|¡Quién + 접속법 과거!
¡Quién tuviera tu energía!|네 에너지가 부럽다!|
¡Si yo tuviera tu edad!|내가 네 나이라면!|귀결절 생략
Quisiera hablar con el director, por favor.|부장님과 이야기하고 싶습니다만.|공손의 quisiera
Quisiera hacerle una pregunta.|질문 하나 드리고 싶습니다.|
¿Le importaría que abriera la ventana?|창문을 열어도 괜찮으시겠어요?|조건법 + 접속법 과거`,
quiz: `"Quisiera un café"의 quisiera는?|공손한 요청|과거의 바람|불가능한 가정|명령 >> 공손의 접속법 과거.
Ojalá ___ más tiempo. (지금은 시간이 없음)|tuviera|tendría|tengo|tendré >> 이루기 어려운 바람: ojalá + 접속법 과거.
¡Quién ___ volar como un pájaro!|pudiera|podía|podría|puede >> ¡Quién + 접속법 과거!
¿Le importaría que ___ la ventana? (yo, abrir)|abriera|abro|abriré|abra >> 조건법 주절 뒤에는 접속법 과거.
가장 공손하게 '질문 하나 드리고 싶습니다'는?|Quisiera hacerle una pregunta.|Quiero hacerle una pregunta.|Quise hacerle una pregunta.|Querré hacerle una pregunta. >> quisiera가 가장 공손해요.` },
]);
