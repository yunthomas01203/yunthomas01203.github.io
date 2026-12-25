/* 스페인어 501 — 트랙 B ①: 용어 · (lv2) lo·la 도입 g37 · (lv3) 목적격 대명사 g6 · g6b · g6c */
LL.terms('es', `
목적격 대명사|'~을/를'(직접)이나 '~에게'(간접) 자리의 명사를 대신하는 짧은 말. lo, la, los, las, le, les, me, te, nos, os. ¿El libro? Lo compro(그 책? 그거 사요).
선행사|관계절이 뒤에서 꾸며 주는 앞의 명사. el libro que compré(내가 산 책)의 el libro.
비인칭 se|주어를 밝히지 않고 '사람들은 (일반적으로) ~한다'를 나타내는 se + 3인칭 단수. Se come bien aquí(여기는 음식이 맛있어요).
se 수동|사물을 주어로 삼아 '~이 ~된다'를 나타내는 se + 3인칭 동사. 동사는 사물의 수에 맞춘다. Se venden pisos(아파트 팝니다).
무의지의 se|일부러 한 일이 아님을 나타내는 se + me·te·le + 동사. Se me olvidó(깜빡했어요).
과거완료|había + 과거분사. 과거의 어느 때보다 더 앞서 일어난 일을 말한다. Cuando llegué, ya había salido(내가 도착했을 때 그는 이미 나간 뒤였어요).
미래형|원형에 -é, -ás, -á… 를 붙인 시제. 약속·예측·현재에 대한 추측을 말한다. hablaré(말할 것이다), estará(있겠지).
미래완료|habré·habrás… + 과거분사. 미래의 어느 때까지 끝나 있을 일, 또는 이미 일어났을 일에 대한 추측. Habrá salido(나갔겠지).
조건완료|habría·habrías… + 과거분사. '~했을 텐데'. Yo habría hecho lo mismo(나라도 똑같이 했을 거예요).
직접 화법|남의 말을 들은 그대로 옮기는 것. «Estoy cansado», dijo.
간접 화법|남의 말을 내 문장 속에 넣어 바꿔 전하는 것. Dijo que estaba cansado(피곤하다고 했어요).
주절|que나 접속사로 이어진 문장에서 중심이 되는 앞부분. Quiero que vengas의 Quiero.
명사절|que로 시작해 문장 안에서 '~것'처럼 명사 자리에 들어가는 절. Quiero que vengas의 que vengas.
부사절|para que, cuando, aunque 등으로 시작해 때·목적·조건·양보를 덧붙이는 절.
지각 동사|보다·듣다·느끼다처럼 감각으로 받아들이는 동사. ver, oír, sentir. Te vi salir(네가 나가는 걸 봤어).
사역 동사|남에게 어떤 일을 하게 하거나 하도록 두는 동사. hacer(시키다), dejar(허락하다). Me hizo esperar(나를 기다리게 했어요).
분사 구문|현재분사나 과거분사로 시작하는 짧은 덩어리로 이유·때·조건을 나타내는 것. Terminada la clase, …(수업이 끝나자).
축소사|명사·형용사·부사 끝에 붙여 '작음·귀여움·친근함'을 나타내는 어미. -ito, -ita. casita(작은 집).
증대사|끝에 붙여 '큼·대단함·투박함'을 나타내는 어미. -ón, -azo, -ote. golazo(멋진 골).
거짓 친구|영어 낱말과 생김새가 비슷하지만 뜻이 다른 낱말. librería(서점, library가 아님).
`);

LL.replace('es', [
{ id: 'g37', lv: 2, t: 'grammar', u: '④ 동사로 더 말하기', o: 171, title: '"그것을 사요": lo, la, los, las — 이미 말한 것을 짧게', sub: '¿El libro? Lo compro. · ¿Conoces a Ana? — Sí, la conozco. · No lo sé.', body: `
## 이 과에서 할 수 있게 되는 말
- **¿El libro? Lo compro.** [로 **꼼**쁘로] — 그 책이요? (그거) 살게요.
- **¿Conoces a Ana? — Sí, la conozco.** [라 꼬**노**스꼬] — 아나 알아? — 응, (그녀를) 알아.
- **No lo sé.** [노 로 **세**] — (그건) 모르겠어요.

gustar 과에서 '~에게' 자리의 me·te·le를, 재귀동사 과에서 me·te·se를 배웠어요. 오늘은 '~을/를' 자리에 들어가는 대명사를 배워요. 처음부터 통째로 외운 Lo siento(미안해요)와 No lo sé의 lo가 바로 이것이에요.

## 왜 필요할까요: 한국어는 빼고, 스페인어는 짧게 남겨요
한국어는 "그 책? 살게요"처럼 이미 말한 것을 그냥 빼도 돼요. 스페인어는 '사다(comprar)' 같은 동사가 '무엇을'을 꼭 요구해서 빼면 문장이 어색해요. 그렇다고 el libro를 되풀이하면 길고 답답하죠. 그래서 **짧은 대명사**로 바꿔 남겨요. 이렇게 '~을/를' 자리를 대신하는 말을 **목적격 대명사**라고 해요.

## 규칙 1: 물건은 성·수에 맞춰 lo, la, los, las
대명사는 가리키는 명사의 성(남성·여성)과 수(하나·여럿)를 따라가요.
| 가리키는 것 | 대명사 | 예 |
| 남성 하나: el libro | **lo** | ¿El libro? **Lo** compro. |
| 여성 하나: la casa | **la** | ¿La casa? **La** veo. |
| 남성 여럿: los zapatos | **los** | ¿Los zapatos? **Los** quiero. |
| 여성 여럿: las llaves | **las** | ¿Las llaves? **Las** tengo. |
- ¿Tienes el pasaporte? — Sí, **lo** tengo. — 여권 있어? — 응, 있어.
- ¿Dónde compras la fruta? — **La** compro en el mercado. — 과일은 어디서 사? — 시장에서 사.
- 관사 el·la·los·las와 모양이 닮았지만, 대명사는 명사 없이 **동사 앞**에 혼자 와요.

## 규칙 2: 사람도 같아요 — 그리고 me, te, nos, os는 이미 아는 모양
- ¿Conoces a Ana? — Sí, **la** conozco. — 아나 알아? — 응, 알아.
- ¿Ves a tus padres? — Sí, **los** veo los domingos. — 부모님 자주 봬? — 응, 일요일마다 봬.
- **Te** quiero. — 너를 사랑해. / ¿**Me** ayudas? — 나 좀 도와줄래?
- **Nos** invitan a la fiesta. — 그들이 우리를 파티에 초대해요.
- '나를·너를·우리를·너희를'은 '~에게'와 모양이 같아서(me, te, nos, os) 새로 외울 것이 없어요. 새 모양은 '그·그녀·그것'의 **lo, la, los, las** 넷뿐이에요.
- 정해진 사람 앞에 붙는 a(a Ana)는 전치사 단원의 '사람 앞의 a'에서 자세히 배워요. 대명사로 바꾸면 a는 사라져요.

## 규칙 3: 자리는 활용된 동사 바로 앞
- **Lo** compro. ✗ Compro lo
- 부정의 no는 대명사보다 더 앞: **No lo** sé. / **No la** conozco.
- 동사가 원형으로 끝나면 원형 **끝에 붙여도** 돼요. 두 자리 모두 맞아요.
  - Voy a comprar**lo**. = **Lo** voy a comprar. — 그거 살 거예요.
  - Quiero ver**la**. = **La** quiero ver. — 그녀를(그걸) 보고 싶어요.

## 비슷한 것과의 차이: lo와 le
- **lo·la**는 '~을/를': **La** veo. (그녀를 봐요)
- **le**는 '~에게': **Le** gusta el café. (그녀에게 커피가 좋아요)
- 둘을 고르는 법은 중급 단계의 '목적격 대명사 ②' 과에서 더 연습해요.

## 자주 하는 실수
- ✗ Compro lo. → ✓ **Lo** compro.
- 대명사를 빼기: ¿El libro? ✗ Sí, compro. → ✓ Sí, **lo** compro.
- 성을 안 맞추기: ¿La pizza? ✗ Lo quiero. → ✓ **La** quiero.

## 확인 문제
?? ¿Tienes las llaves? 에 '응, 있어'라고 대명사로 대답하면? :: Sí, las tengo.
?? '그를 알아요'(남자)를 스페인어로? :: Lo conozco.
?? '그거 살 거예요'를 두 가지로 말하면? :: Voy a comprarlo. = Lo voy a comprar.

## 요약
| 무엇을 | 대명사 | 예 |
| 그를·그것을 (남성) | lo | Lo compro. Lo conozco. |
| 그녀를·그것을 (여성) | la | La veo. |
| 그들을·그것들을 | los / las | Los quiero. Las tengo. |
| 나를·너를·우리를·너희를 | me / te / nos / os | Te quiero. ¿Me ayudas? |
| 자리 | 활용된 동사 앞, no는 그 앞 | No lo sé. |
| 원형이 있으면 | 원형 끝에 붙여도 됨 | Voy a comprarlo. |`,
items: `lo|그를, 그것을 (남성) [로]|¿El libro? Lo compro.|그 책이요? 살게요.
la|그녀를, 그것을 (여성) [라]|¿La conoces? — Sí, la conozco.|그녀 알아? — 응, 알아.
los|그들을, 그것들을 (남성) [로스]|¿Los zapatos? Los quiero.|그 신발? 그거 갖고 싶어.
las|그것들을, 그녀들을 (여성) [라스]|¿Las llaves? Las tengo yo.|열쇠? 내가 가지고 있어.
no lo sé|(그건) 모르겠어요 [노 로 세]|¿Dónde está Ana? — No lo sé.|아나 어디 있어? — 모르겠어.
lo siento|미안해요 (직역: 그것을 느껴요) [로 시엔또]|Lo siento mucho.|정말 미안해요.
invitar|초대하다 [인비따르]|Nos invitan a la fiesta.|그들이 우리를 파티에 초대해요.`,
ex: `¿El libro? Lo compro.|그 책이요? 살게요.|el libro → lo
¿Tienes el pasaporte? — Sí, lo tengo.|여권 있어? — 응, 있어.|
¿Dónde compras la fruta? — La compro en el mercado.|과일은 어디서 사? — 시장에서 사.|la fruta → la
¿Las llaves? Las tengo yo.|열쇠? 내가 가지고 있어.|여성 여럿 → las
¿Conoces a Ana? — Sí, la conozco.|아나 알아? — 응, 알아.|사람에도 la
¿Ves a tus padres? — Sí, los veo los domingos.|부모님 자주 봬? — 응, 일요일마다 봬.|
Te quiero mucho.|너를 많이 사랑해.|te = 너를
¿Me ayudas, por favor?|나 좀 도와줄래?|me = 나를
No lo sé.|모르겠어요.|no는 대명사 앞
No la conozco.|그녀를 몰라요.|
Voy a comprarlo.|그거 살 거예요.|원형 끝에 붙이기
Lo voy a comprar.|그거 살 거예요.|동사 앞에 두기 (뜻은 같음)`,
quiz: `¿El café? ___ quiero. (그거 원해요)|Lo|La|Le|Los >> el café는 남성 하나 → lo.
¿La pizza? Sí, ___ quiero.|la|lo|le|las >> la pizza는 여성 하나 → la.
'그를 알아요'(남자)는?|Lo conozco.|Conozco lo.|Le gusta.|Lo conozco a. >> 대명사는 활용된 동사 앞.
'모르겠어요'는?|No lo sé.|Lo no sé.|No sé lo.|No le sé. >> no → 대명사 → 동사 순서.
'그거 살 거예요'로 맞는 것은?|Voy a comprarlo.|Voy lo a comprar.|Voy a lo comprar.|Comprarlo voy a. >> 원형 끝에 붙이거나 voy 앞에 둬요.` },

{ id: 'g6', lv: 3, t: 'grammar', u: '① 대명사·명령·구문', o: 100, title: '목적격 대명사 ② lo인가 le인가: "~을"과 "~에게" 고르기', sub: 'La ayudo. · Le digo la verdad. · Le di el libro a Juan.', body: `
## 이 과에서 할 수 있게 되는 말
- **¿Ana? La ayudo mañana.** — 아나? 내일 (그녀를) 도와줄 거야.
- **Le digo la verdad.** — 그에게 사실을 말해요.
- **Le di el libro a Juan.** — 후안에게 책을 줬어요.

초급에서 '~에게'의 me·te·le(gustar 과)와 '~을/를'의 lo·la·los·las를 따로 배웠어요. 중급에서는 한 문장 안에서 둘 중 무엇을 써야 하는지 빠르게 골라야 해요. 이 과는 그 고르는 법에 집중해요.

## 왜 헷갈릴까요: 한국어 조사와 짝이 다른 동사가 있어요
한국어로 '~를 돕다', '~에게 전화하다', '~에게 묻다'라고 하니까 스페인어도 같을 것 같지만, 스페인어는 **동사마다 정해진 짝**이 있어요. ayudar(돕다)는 한국어처럼 '~을'이지만, llamar(전화하다)는 한국어와 달리 '~을'이에요. 그래서 조사로 짐작하지 말고 **동사와 함께** 외워야 해요.

## 규칙 1: 구별은 3인칭에서만
| 누구 | ~을 (직접) | ~에게 (간접) |
| 나 / 너 | me / te | me / te |
| 우리 / 너희 | nos / os | nos / os |
| 그·그녀·당신·그것 | **lo / la** | **le** |
| 그들·여러분·그것들 | **los / las** | **les** |
- me, te, nos, os는 두 자리가 같아서 고민할 필요가 없어요.
- 3인칭에서 '~을'은 성을 구별하고(lo/la), '~에게'는 성을 구별하지 않아요(le).
  - ¿Y María? — **La** veo mañana. — 마리아? 내일 (그녀를) 만나.
  - ¿Y María? — **Le** escribo mañana. — 마리아? 내일 (그녀에게) 편지 써.
  - ¿Tu hermano? — **Lo** llamo luego. — 네 동생? 나중에 (그에게) 전화할게.
  - ¿Tus padres? — **Les** pregunto esta noche. — 부모님? 오늘 밤 여쭤볼게.

## 규칙 2: 동사별 짝
| '~을'(lo·la)을 쓰는 동사 | '~에게'(le)를 쓰는 동사 |
| ayudar 돕다 | decir 말하다 |
| llamar 부르다·전화하다 | preguntar 묻다 |
| invitar 초대하다 | escribir (편지를) 쓰다 |
| esperar 기다리다 | dar 주다 / regalar 선물하다 |
| visitar 방문하다 / ver 보다 | explicar 설명하다 / enviar 보내다 |
- **La** ayudo con los deberes. — 그녀의 숙제를 도와줘요.
- **Lo** espero en la puerta. — 문에서 그를 기다려요.
- **Le** pregunto la hora. — 그에게 시간을 물어요.
- **Les** explico el problema. — 그들에게 문제를 설명해요.
- 요령: '~에게' 동사는 대개 **무엇을**(la verdad, la hora, un regalo)이 따로 있어요. 그 '무엇'이 직접 목적어이고 사람은 '~에게'가 돼요.

## 규칙 3: 사람 이름이 있어도 le를 함께 써요
'~에게' 자리에 명사(a Juan)가 있어도 스페인어는 보통 le·les를 **겹쳐** 써요. 빼면 어색하게 들려요.
- **Le** di el libro **a Juan**. — 후안에게 책을 줬어요.
- **Les** escribí **a mis padres**. — 부모님께 편지를 썼어요.
- **Le** regalé flores **a mi madre**. — 엄마께 꽃을 선물했어요.
- '~을' 자리의 명사는 보통 겹치지 않아요: Veo a Juan. (Lo veo a Juan처럼 겹치는 것은 아르헨티나 등 일부 지역의 말투예요)

## 비슷한 것과의 차이: 스페인의 le (leísmo)
스페인 중북부에서는 **남자 사람**을 가리키는 '~을'에도 lo 대신 le를 자주 써요. **Le** vi ayer = **Lo** vi ayer(어제 그를 봤어요). 학술원도 이것은 허용해요. 하지만 중남미는 lo·la를 일관되게 써요. 학습자는 **lo·la를 기본**으로 쓰면 어디서나 통해요.

## 자주 하는 실수
- ✗ Le ayudo a María. → ✓ **La** ayudo. (ayudar는 '~을' 동사)
- ✗ Lo digo la verdad. → ✓ **Le** digo la verdad. (decir는 '~에게' 동사)

## 확인 문제
?? '그녀를 기다려요'를 대명사로? :: La espero.
?? '그에게 시간을 물어요'는? :: Le pregunto la hora.
?? Di el libro a Juan. 을 더 자연스럽게 고치면? :: Le di el libro a Juan.

## 요약
| 무엇 | 형태 | 예 |
| 1·2인칭 | me, te, nos, os (두 자리 같음) | Te ayudo. Te digo. |
| 3인칭 '~을' | lo, la, los, las | La espero. |
| 3인칭 '~에게' | le, les | Le pregunto. |
| '~을' 동사 | ayudar, llamar, invitar, esperar, ver | Lo llamo. |
| '~에게' 동사 | decir, preguntar, escribir, dar, explicar | Les explico. |
| 겹쳐 쓰기 | le + a 사람 | Le di el libro a Juan. |`,
items: `ayudar|돕다 (~을)|¿Tu hermana? La ayudo con los deberes.|네 여동생? 숙제를 도와줘.
llamar|부르다, 전화하다 (~을)|¿Tu hermano? Lo llamo luego.|네 동생? 나중에 전화할게.
esperar|기다리다 (~을)|Lo espero en la puerta.|문에서 그를 기다려요.
preguntar|묻다 (~에게)|Le pregunto la hora.|그에게 시간을 물어요.
explicar|설명하다 (~에게)|Les explico el problema.|그들에게 문제를 설명해요.
regalar|선물하다 (~에게)|Le regalé flores a mi madre.|엄마께 꽃을 선물했어요.
enviar|보내다 (~에게)|Le envío un mensaje.|그에게 메시지를 보내요.`,
ex: `¿Ana? La ayudo mañana.|아나? 내일 도와줄 거야.|ayudar → la
Le digo la verdad.|그에게 사실을 말해요.|decir → le
¿Y María? — La veo mañana.|마리아는? — 내일 만나.|ver → la
¿Y María? — Le escribo mañana.|마리아는? — 내일 편지 써.|escribir → le
¿Tu hermano? Lo llamo luego.|네 동생? 나중에 전화할게.|llamar → lo
Lo espero en la puerta.|문에서 그를 기다려요.|esperar → lo
¿Tus padres? Les pregunto esta noche.|부모님? 오늘 밤 여쭤볼게.|preguntar → les
Les explico el problema.|그들에게 문제를 설명해요.|
Le di el libro a Juan.|후안에게 책을 줬어요.|le + a Juan 겹쳐 쓰기
Les escribí a mis padres.|부모님께 편지를 썼어요.|
Le regalé flores a mi madre.|엄마께 꽃을 선물했어요.|
¿Me ayudas? — Claro, te ayudo ahora mismo.|도와줄래? — 물론, 지금 바로 도와줄게.|1·2인칭은 구별 없음`,
quiz: `'그녀를 도와줘요'는?|La ayudo.|Le ayudo a.|Ayudo la.|La ayudo le. >> ayudar는 '~을' 동사 → la.
'그에게 사실을 말해요'는?|Le digo la verdad.|Lo digo la verdad.|La digo la verdad.|Digo le la verdad. >> decir는 '~에게' 동사 → le.
¿Tus padres? ___ pregunto esta noche.|Les|Los|Las|Se >> preguntar는 '~에게' → les.
¿Tu hermano? ___ llamo luego.|Lo|Le es|La|Les >> llamar는 '~을' 동사 → lo (스페인에서는 le도 들려요).
가장 자연스러운 문장은?|Le di el libro a Juan.|Di le el libro a Juan.|Lo di el libro a Juan.|Le lo di a Juan el libro. >> '~에게' 명사가 있어도 le를 겹쳐 써요.` },

{ id: 'g6b', lv: 3, t: 'grammar', u: '① 대명사·명령·구문', o: 101, title: '대명사 두 개: me lo, te la, se lo', sub: 'Te lo explico. · ¿Me lo dejas? · Se lo di.', body: `
## 이 과에서 할 수 있게 되는 말
- **Te lo explico.** — 너에게 그걸 설명해 줄게.
- **¿Me lo dejas?** — 그거 나한테 빌려줄래?
- **Se lo di.** — 그에게 그걸 줬어요.

앞 과에서 '~을'(lo·la)과 '~에게'(le·me·te)를 골랐어요. 실제 대화에서는 둘이 **한꺼번에** 나오는 일이 아주 많아요. "그 책? 응, 너한테 그거 빌려줄게"처럼요. 오늘은 대명사 두 개를 붙이는 순서와, le가 se로 바뀌는 규칙을 배워요.

## 왜 순서를 외워야 할까요
한국어는 '그걸 너한테'도 '너한테 그걸'도 괜찮아요. 스페인어는 대명사 두 개의 순서가 **하나로 고정**돼 있어요. 언제나 **사람(~에게) → 물건(~을)**이에요. 순서가 정해져 있으니 오히려 쉬워요.

## 규칙 1: '~에게' + '~을' 순서
- **Me lo** das. — 그걸 나에게 줘. / (너는) 그걸 나에게 주는구나.
- **Te la** envío mañana. — 내일 너에게 그걸 보내 줄게. (la = la foto)
- **Nos los** compró mi padre. — 아빠가 우리에게 그것들을 사 주셨어요.
- ¿El coche? Mi hermano **me lo** deja. — 차? 형이 나한테 빌려줘.
- no는 두 대명사 앞에 와요: **No te lo** digo. — 너한테 그거 말 안 할래.

## 규칙 2: le·les + lo·la → se lo, se la
'~에게'가 le·les이고 그 뒤에 lo·la·los·las가 오면, le·les를 **se**로 바꿔요. le lo처럼 l 소리가 연달아 나는 것을 피하려고 생긴 규칙이에요.
- Le doy el libro. → ✗ Le lo doy → ✓ **Se lo** doy. — 그에게 그걸 줘요.
- Les envié las fotos. → ✓ **Se las** envié. — 그들에게 사진들을 보냈어요.
- Le dije la verdad. → ✓ **Se la** dije. — 그에게 사실을 말했어요.
- ¿Le has dicho lo de la fiesta? — Sí, ya **se lo** he dicho. — 그에게 파티 얘기 했어? — 응, 벌써 했어.
- lo de la fiesta는 '파티 일, 파티에 관한 것'이라는 뜻의 굳은 표현이에요.

## 규칙 3: se가 누구인지 모호하면 a + 사람
이 se는 '그에게, 그녀에게, 당신에게, 그들에게'를 모두 뜻할 수 있어요. 문맥으로 알 수 없을 때는 뒤에 **a + 사람**을 붙여요.
- **Se lo** doy **a ella**. — 그걸 그녀에게 줘요.
- **Se lo** dije **a mi jefe**. — 그걸 상사에게 말했어요.
- ¿**Se lo** explico **a usted** o **a su hijo**? — 그걸 당신께 설명할까요, 아드님께 설명할까요?
- a + 사람이 있어도 se는 빼지 않아요.

## 비슷한 것과의 차이: 재귀의 se와 다른 se
초급에서 배운 재귀동사의 se(Se levanta — 그는 일어나요)와 오늘의 se(Se lo doy — 그에게 그걸 줘요)는 모양만 같고 하는 일이 달라요. 오늘의 se는 **언제나 lo·la·los·las 바로 앞**에 나오니, 그 짝을 보면 구별할 수 있어요.

## 자주 하는 실수
- ✗ Le lo doy. / ✗ Les las envié. → ✓ **Se lo** doy. / **Se las** envié.
- 순서 뒤집기: ✗ Lo te explico. → ✓ **Te lo** explico.

## 확인 문제
?? Le doy el regalo a Ana. 를 대명사 두 개로? :: Se lo doy.
?? '그걸 너한테 설명해 줄게'는? :: Te lo explico.
?? Les envié las fotos. 를 대명사 두 개로? :: Se las envié.

## 요약
| 규칙 | 예 |
| 순서: ~에게 → ~을 | Me lo das. Te la envío. |
| no는 맨 앞 | No te lo digo. |
| le·les + lo·la → se | Se lo doy. Se las envié. |
| se가 모호하면 | Se lo doy a ella. |
| 재귀의 se와 구별 | 이 se 뒤에는 늘 lo·la·los·las |`,
items: `me lo|그걸 나에게|¿Me lo dejas?|그거 나한테 빌려줄래?
te lo|그걸 너에게|Te lo explico.|너한테 그걸 설명해 줄게.
se lo|그걸 그에게·그녀에게·당신에게·그들에게|Se lo di.|그에게 그걸 줬어요.
dejar|빌려주다; 두다|Mi hermano me deja el coche.|형이 나한테 차를 빌려줘요.
lo de|~에 관한 일 (굳은 표현)|¿Sabes lo de la fiesta?|파티 얘기 알아?`,
ex: `Te lo explico.|너한테 그걸 설명해 줄게.|~에게 → ~을
¿Me lo dejas?|그거 나한테 빌려줄래?|
Te la envío mañana.|내일 너에게 그걸 보내 줄게.|la = la foto
Nos los compró mi padre.|아빠가 우리에게 그것들을 사 주셨어요.|
No te lo digo.|너한테 그거 말 안 할래.|no는 맨 앞
Se lo doy.|그에게 그걸 줘요.|le lo → se lo
Se las envié ayer.|어제 그들에게 그것들을 보냈어요.|les las → se las
Se lo dije a mi jefe.|그걸 상사에게 말했어요.|a + 사람으로 분명히
¿Le has dicho lo de la fiesta? — Sí, ya se lo he dicho.|그에게 파티 얘기 했어? — 응, 벌써 했어.|
Se lo doy a ella, no a él.|그걸 그녀에게 주지, 그에게 주는 게 아니에요.|
¿Las fotos? Te las mando esta noche.|사진? 오늘 밤에 보내 줄게.|mandar = 보내다`,
quiz: `Le doy el regalo a Ana. → ___ doy.|Se lo|Le lo|Lo le|Se le >> le + lo → se lo.
Les envié las fotos. → ___ envié.|Se las|Les las|Las les|Se les >> les + las → se las.
'그걸 너한테 설명해 줄게'는?|Te lo explico.|Lo te explico.|Te le explico.|Explico te lo. >> ~에게(te) → ~을(lo).
'너한테 그거 말 안 할래'는?|No te lo digo.|Te no lo digo.|Te lo no digo.|No lo te digo. >> no는 두 대명사 앞.
Se lo doy a ella. 에서 a ella를 붙이는 이유는?|se가 누구인지 분명히 하려고|se를 강조하려고 반드시 붙여야 해서|재귀동사라서|과거라서 >> se는 그·그녀·당신·그들 모두일 수 있어요.` },

{ id: 'g6c', lv: 3, t: 'grammar', u: '① 대명사·명령·구문', o: 102, title: '대명사의 자리: comprarlo, lo he visto, el libro lo compré', sub: '원형·현재분사 뒤에 붙이기 · 완료형 · 목적어를 앞으로 꺼낼 때', body: `
## 이 과에서 할 수 있게 되는 말
- **Quiero explicártelo.** — 너한테 그걸 설명하고 싶어.
- **No lo he visto.** — 그건(그는) 못 봤어요.
- **El libro lo compré ayer.** — 그 책은 어제 샀어요.

대명사는 '활용된 동사 바로 앞'에 온다고 배웠어요. 그런데 문장에 원형이나 현재분사, 완료형이 섞이면 자리가 달라질 수 있어요. 또 말하는 사람이 목적어를 문장 맨 앞으로 꺼내는 경우도 있어요. 이 과는 대명사의 자리를 한 번에 정리해요. 명령형에서의 자리는 이어지는 명령형 과에서 배워요.

## 왜 자리가 여러 개일까요
스페인어 대명사는 혼자 서지 못하고 **동사에 기대어** 붙는 말이에요. 동사가 두 개(활용된 동사 + 원형)면 어느 쪽에 기대도 돼요. 한국어 조사가 명사에 붙어 다니듯, 스페인어 대명사는 동사에 붙어 다닌다고 생각하면 돼요.

## 규칙 1: 완료형은 haber 앞 — 사이에 끼우지 않아요
- **Lo he** visto. — 그걸 봤어요. ✗ He lo visto
- **No lo he** visto. — 못 봤어요.
- ¿Las entradas? Ya **las he** comprado. — 입장권? 벌써 샀어.
- **Se lo he** dicho. — 그에게 그걸 말했어요.
- haber와 과거분사는 한 덩어리라서 그 사이에는 아무것도 들어가지 않아요.

## 규칙 2: 원형·현재분사가 있으면 두 자리 중 하나
| 동사 앞에 | 원형·현재분사 끝에 붙여서 |
| **Lo** voy a comprar. | Voy a comprar**lo**. |
| **Te lo** quiero explicar. | Quiero explicár**telo**. |
| **Lo** estoy leyendo. | Estoy leyéndo**lo**. |
| **Se lo** tengo que decir. | Tengo que decír**selo**. |
- 뜻은 똑같아요. 어느 자리든 하나만 골라요.
- 붙였을 때 강세 자리가 뒤에서 셋째 음절 이상으로 밀리면 악센트 부호를 찍어요: explicar → explic**á**rtelo, leyendo → ley**é**ndolo.
- 원형 하나만 있을 때(전치사 뒤 등)는 붙이는 자리뿐이에요: antes de comprar**lo**, sin decír**selo**.

## 규칙 3: 목적어를 앞으로 꺼내면 대명사를 다시 써요
한국어로 "그 책은 어제 샀어"처럼 화제를 먼저 꺼내고 싶을 때, 스페인어도 목적어를 맨 앞에 둘 수 있어요. 이때는 동사 앞에 **대명사를 반드시 다시** 써요.
- **El libro lo** compré ayer. — 그 책은 어제 샀어요.
- **A María la** vi en el metro. — 마리아는 지하철에서 봤어요.
- **Esta camisa me la** regaló mi madre. — 이 셔츠는 엄마가 나한테 선물해 줬어요.
- **Las llaves**, ¿dónde **las** has puesto? — 열쇠는 어디에 뒀어? (puesto는 poner의 과거분사)
- 대명사를 빼면(✗ El libro compré ayer) 틀린 문장이 돼요.

## 비슷한 것과의 차이
- Compré el libro ayer. — 어제 책을 샀어요. (보통 순서, 대명사 없음)
- El libro lo compré ayer. — 그 책은 어제 샀어요. (책을 화제로 꺼냄, 대명사 필수)

## 자주 하는 실수
- 두 번 쓰기: ✗ Lo voy a comprarlo. → ✓ **Lo** voy a comprar. / Voy a comprar**lo**.
- 사이에 끼우기: ✗ He lo visto. → ✓ **Lo** he visto.

## 확인 문제
?? Voy a comprarlo. 를 대명사를 앞으로 옮겨 말하면? :: Lo voy a comprar.
?? '그건 아직 못 봤어요'(lo, todavía)는? :: Todavía no lo he visto.
?? El libro compré ayer. 를 바르게 고치면? :: El libro lo compré ayer.

## 요약
| 경우 | 자리 | 예 |
| 활용된 동사 하나 | 동사 앞 | Lo compro. |
| 완료형 | haber 앞 | No lo he visto. |
| 동사 + 원형 | 앞 또는 원형 끝 | Lo quiero ver. = Quiero verlo. |
| estar + 현재분사 | 앞 또는 분사 끝 (부호) | Lo estoy leyendo. = Estoy leyéndolo. |
| 원형 혼자 | 끝에 붙임 | antes de comprarlo |
| 목적어를 앞으로 | 대명사 다시 씀 | El libro lo compré ayer. |`,
items: `explicártelo|너에게 그걸 설명하는 것|Quiero explicártelo con calma.|너한테 그걸 차분히 설명하고 싶어.
leyéndolo|그것을 읽는 중|Estoy leyéndolo ahora.|지금 그걸 읽고 있어요.
decírselo|그에게 그걸 말하는 것|Tengo que decírselo hoy.|오늘 그에게 그걸 말해야 해요.
puesto|놓은, 둔 (poner의 과거분사)|¿Dónde has puesto las llaves?|열쇠 어디에 뒀어?
con calma|차분히|Te lo explico con calma.|차분히 설명해 줄게.`,
ex: `No lo he visto.|못 봤어요.|haber 앞
¿Las entradas? Ya las he comprado.|입장권? 벌써 샀어.|
Se lo he dicho esta mañana.|오늘 아침에 그에게 그걸 말했어요.|
Voy a comprarlo mañana.|내일 그걸 살 거예요.|원형 끝에 붙이기
Lo voy a comprar mañana.|내일 그걸 살 거예요.|동사 앞에 두기
Quiero explicártelo con calma.|너한테 그걸 차분히 설명하고 싶어.|부호로 강세 지키기
Te lo quiero explicar con calma.|너한테 그걸 차분히 설명하고 싶어.|
Estoy leyéndolo ahora.|지금 그걸 읽고 있어요.|
Tengo que decírselo hoy.|오늘 그에게 그걸 말해야 해요.|
El libro lo compré ayer.|그 책은 어제 샀어요.|목적어를 앞으로 → 대명사 필수
A María la vi en el metro.|마리아는 지하철에서 봤어요.|
Esta camisa me la regaló mi madre.|이 셔츠는 엄마가 나한테 선물해 줬어요.|
Las llaves, ¿dónde las has puesto?|열쇠는 어디에 뒀어?|puesto = poner의 과거분사`,
quiz: `'그건 못 봤어요'는?|No lo he visto.|No he lo visto.|No he visto lo.|Lo no he visto. >> 대명사는 haber 앞, no는 그 앞.
'그걸 살 거예요'로 틀린 것은?|Lo voy a comprarlo.|Lo voy a comprar.|Voy a comprarlo.|Voy a comprarlo mañana. >> 대명사는 한 번만.
'너한테 그걸 설명하고 싶어'로 맞는 것은?|Quiero explicártelo.|Quiero explicarlo te.|Quiero te lo explicar a.|Quiero explicartelo te. >> 원형 끝에 te + lo, 부호로 강세 표시.
El libro ___ compré ayer. (그 책은 어제 샀어요)|lo|le|la|— (아무것도 넣지 않음) >> 목적어를 앞으로 꺼내면 대명사를 다시 써요.
Estoy leyéndolo. 에 부호를 찍는 이유는?|대명사를 붙여도 원래 강세(yen)를 지키려고|과거라서|여성형이라서|의문문이라서 >> le-yén-do-lo: 뒤에서 셋째 음절에 강세.` },
]);
