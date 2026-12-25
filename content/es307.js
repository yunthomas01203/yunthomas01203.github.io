/* 스페인어 307 — 초급 재설계 ②: 형용사 일치와 위치 · 지시사 · 소유사 */
LL.replace('es', [
{ id: 'g30', lv: 2, t: 'grammar', u: '① 주어와 명사', o: 104, title: '형용사 ① 명사 뒤에서 성·수를 맞춰요: una casa blanca', sub: 'rojo·roja·rojos·rojas — 꾸미는 말은 뒤에, 모양은 명사에 맞춰', body: `
## 이 과에서 할 수 있게 되는 말
- **un coche rojo** [운 **꼬**체 ㄹ**로**호] — 빨간 자동차
- **una casa blanca** [**우**나 **까**사 블**랑**까] — 하얀 집
- **Las casas son pequeñas.** [라스 **까**사스 손 뻬**께**냐스] — 그 집들은 작아요.

입문 단계에서 cansado / cansada처럼 말하는 사람의 성에 따라 끝이 바뀌는 것을 봤어요. 오늘은 물건이나 사람을 꾸미는 **형용사**(모양·성질을 나타내는 말) 전체의 규칙을 배워요.

## 왜 뒤에 오고, 왜 모양이 바뀔까요
- 한국어는 '빨간 차'처럼 꾸미는 말이 앞에 오지만, 스페인어는 보통 **명사 뒤**에 와요: coche rojo = 차 + 빨간.
- 그리고 형용사는 꾸미는 명사의 성과 수에 모양을 맞춰요. 이것을 **일치**라고 해요. 관사·명사·형용사가 한 팀처럼 같은 옷을 입는다고 생각하면 쉬워요: **la** cas**a** blanc**a**, **los** coche**s** roj**os**.

## 규칙 1: -o로 끝나는 형용사는 네 모양
| | 단수 | 복수 |
| 남성 | roj**o** | roj**os** |
| 여성 | roj**a** | roj**as** |
- un coche roj**o**, una casa roj**a**, unos coches roj**os**, unas casas roj**as**
- 같은 무리: blanco 하얀, negro 검은, pequeño 작은, bonito 예쁜, alto 키가 큰·높은, nuevo 새로운, viejo 낡은·늙은, simpático 상냥한

## 규칙 2: -e·자음으로 끝나는 형용사는 수만 바뀌어요
- **grande** 큰 → grandes / **interesante** 재미있는 → interesantes / **verde** 초록색의 → verdes
- **azul** [아**술**] 파란 → azules / **fácil** → fáciles
- 남성·여성 모양이 같아요: un coche grande, una casa grande.
- 예외: 국적은 자음으로 끝나도 여성형이 있어요: español → español**a**, inglés → ingles**a** (부호가 사라져요).

## 규칙 3: ser 뒤에서도, 여럿을 한꺼번에 꾸밀 때도 맞춰요
- La casa es pequeñ**a**. / Los coches son car**os**.
- 남성과 여성이 섞이면 **남성 복수**: Ana y Miguel son alt**os**.
- 숫자는 명사 앞에 와요: **dos** coches rojos.

## 자주 하는 실수
- 한국어 순서대로 ✗ un rojo coche → ✓ un coche rojo
- 일치를 잊기: ✗ una casa blanco, ✗ los libros interesante → ✓ una casa blanc**a**, los libros interesant**es**

## 확인 문제
?? '하얀 집들'을 스페인어로? :: unas casas blancas (그 집들이면 las casas blancas)
?? 빈칸: La ciudad es ___ (grande). :: grande. -e로 끝나 여성도 같은 모양이에요.
?? Ana와 Miguel이 키가 크다고 하면? :: Ana y Miguel son altos.

## 요약
| 형용사 끝 | 바뀌는 것 | 예 |
| -o | 성과 수 (4가지) | rojo, roja, rojos, rojas |
| -e | 수만 | grande, grandes |
| 자음 | 수만 (+es) | azul, azules |
| 국적 (자음 끝) | 성과 수 | español, española, españoles |
| 위치 | 명사 뒤 (숫자는 앞) | dos coches rojos |
| 남녀가 섞이면 | 남성 복수 | Ana y Miguel son altos. |`,
items: `rojo|빨간 [ㄹ로호]|un coche rojo|빨간 자동차
blanco|하얀 [블랑꼬]|una casa blanca|하얀 집
negro|검은 [네그로]|un perro negro|검은 개
azul|파란 (남녀 같음) [아술]|el mar azul|파란 바다
verde|초록색의 (남녀 같음) [베르데]|una mesa verde|초록색 탁자
grande|큰 (남녀 같음) [그란데]|una ciudad grande|큰 도시
pequeño|작은 [뻬께뇨]|Las casas son pequeñas.|그 집들은 작아요.
bonito|예쁜 [보니또]|una plaza bonita|예쁜 광장
alto|키가 큰, 높은 [알또]|Miguel es alto.|미겔은 키가 커요.
bajo|키가 작은, 낮은 [바호]|Ana es baja.|아나는 키가 작아요.
nuevo|새로운 [누에보]|un coche nuevo|새 자동차
viejo|낡은, 늙은 [비에호]|un libro viejo|낡은 책
interesante|재미있는, 흥미로운 (남녀 같음) [인떼레산떼]|unos libros interesantes|재미있는 책 몇 권
simpático|상냥한, 호감 가는 [심빠띠꼬]|Ella es muy simpática.|그녀는 아주 상냥해요.
inglesa|영국 사람(여자) [잉글레사]|Es inglesa.|그녀는 영국 사람이에요.`,
ex: `un coche rojo|빨간 자동차|형용사는 명사 뒤
una casa blanca|하얀 집|여성 명사 → -a
Los coches son caros.|그 자동차들은 비싸요.|남성 복수 → -os
Las casas son pequeñas.|그 집들은 작아요.|여성 복수 → -as
Es una ciudad grande.|큰 도시예요.|-e 형용사는 남녀 같은 모양
Hay unos libros interesantes.|재미있는 책이 몇 권 있어요.|-e 형용사의 복수 → -es
Es un perro negro y blanco.|검고 하얀 개예요.|
Ana y Miguel son altos.|아나와 미겔은 키가 커요.|남녀가 섞이면 남성 복수
Ella es muy simpática.|그녀는 아주 상냥해요.|ser 뒤에서도 일치
Hay dos coches azules.|파란 자동차가 두 대 있어요.|숫자는 앞, 형용사는 뒤
Es una chica inglesa.|영국 여자아이예요.|inglés → inglesa (부호가 사라져요)
Es un hotel nuevo y bonito.|새롭고 예쁜 호텔이에요.|형용사 두 개는 y로 이어요`,
quiz: `'하얀 집'은?|una casa blanca|una blanca casa|una casa blanco|un casa blanca >> 형용사는 명사 뒤, 여성 명사에 맞춰 -a.
빈칸에 알맞은 말은? Los libros son ___. (재미있는)|interesantes|interesante|interesantas|interesantos >> -e 형용사는 수만 바뀌어요.
빈칸에 알맞은 말은? Las casas son ___. (작은)|pequeñas|pequeños|pequeña|pequeño >> 여성 복수.
'파란 자동차들'은?|coches azules|coches azuls|coches azulos|azules coches >> 자음 끝 형용사의 복수는 -es.
Ana와 Miguel이 상냥하다고 할 때는?|Ana y Miguel son simpáticos.|Ana y Miguel son simpáticas.|Ana y Miguel son simpático.|Ana y Miguel es simpáticos. >> 남녀가 섞이면 남성 복수.` },

{ id: 'g21', lv: 2, t: 'grammar', u: '① 주어와 명사', o: 105, title: '"이·그·저": este, ese, aquel', sub: '한국어처럼 세 단계의 거리 — 모양은 명사의 성·수에 맞춰', body: `
## 이 과에서 할 수 있게 되는 말
- **este libro** [**에**스떼 **리**브로] — 이 책
- **esa chica** [**에**사 **치**까] — 그 여자아이
- **aquella casa** [아**께**야 **까**사] — 저 집

앞 과에서 형용사가 명사의 성·수에 맞춰 모양을 바꾸는 것을 배웠어요. 오늘 배울 '이·그·저'(**지시사**)도 똑같이 명사에 맞춰 모양을 바꿔요.

## 한국어와 같은 세 단계
- **este**: 말하는 나에게 가까운 것 — 이
- **ese**: 듣는 상대에게 가깝거나 조금 떨어진 것 — 그
- **aquel**: 둘 다에게서 먼 것 — 저
한국어 '이·그·저'와 거리 감각이 거의 같아서 쉬워요. 다른 점은 **명사 앞에 와서 성·수를 맞춘다**는 것뿐이에요.

## 규칙 1: 네 가지 모양
| | 남성 단수 | 여성 단수 | 남성 복수 | 여성 복수 |
| 이 | este | esta | estos | estas |
| 그 | ese | esa | esos | esas |
| 저 | aquel | aquella | aquellos | aquellas |
- 남성 단수는 -o가 아니라 **este, ese, aquel**이에요.
- **este** libro, **esta** casa, **estos** libros, **estas** casas

## 규칙 2: 명사 없이 '이것·그것'으로
- 무엇을 가리키는지 알면 명사를 빼요: Quiero **este**. (이걸로 할게요.) / ¿**Esa**? — No, **aquella**. (그거? — 아니, 저거.)
- 무엇인지 모르거나 상황 전체를 가리킬 때는 성이 없는 **esto, eso**를 써요. 입문에서 배운 ¿Qué es **esto**?가 이것이에요.
- **Eso** es. (바로 그거예요.) / **Eso** no es verdad. (그건 사실이 아니에요.)
- esto·eso는 명사 앞에 쓰지 않아요: ✗ esto libro → ✓ este libro

## 규칙 3: 짝이 되는 장소의 말
- **aquí** 여기 — **ahí** [아**이**] 거기 — **allí** [아**이**] 저기
- Este libro está aquí. / Ese libro está ahí. / Aquel libro está allí.
- ahí와 allí는 소리가 비슷하니 문맥으로 들어요.

## 자주 하는 실수
- ✗ esto coche → ✓ **este** coche. 명사 앞에는 este.
- 성 맞추기를 잊기: ✗ este casa → ✓ **esta** casa

## 확인 문제
?? '이 맥주'는? :: esta cerveza
?? '저 자동차들'은? :: aquellos coches
?? 이름을 모르는 물건을 가리키며 '이게 뭐예요?'는? :: ¿Qué es esto?

## 요약
| 거리 | 남성 | 여성 | 장소 |
| 이 (나 가까이) | este / estos | esta / estas | aquí |
| 그 (상대 가까이) | ese / esos | esa / esas | ahí |
| 저 (둘 다 멀리) | aquel / aquellos | aquella / aquellas | allí |
| 무엇인지 모를 때 | esto, eso | | |`,
items: `este|이 (남성 단수) [에스떼]|este libro|이 책
esta|이 (여성 단수) [에스따]|esta casa|이 집
estos|이 (남성 복수) [에스또스]|estos zapatos|이 신발
estas|이 (여성 복수) [에스따스]|estas fotos|이 사진들
ese|그 (남성 단수) [에세]|ese perro|그 개
esa|그 (여성 단수) [에사]|esa chica|그 여자아이
aquel|저 (남성 단수) [아껠]|aquel hotel|저 호텔
aquella|저 (여성 단수) [아께야]|aquella casa|저 집
eso|그것 (무엇인지 모를 때, 상황 전체) [에소]|Eso es.|바로 그거예요.
ahí|거기 [아이]|Ese libro está ahí.|그 책은 거기 있어요.
allí|저기 [아이]|Aquel hotel está allí.|저 호텔은 저기 있어요.`,
ex: `Este libro es interesante.|이 책은 재미있어요.|남성 단수 este
Esta casa es muy bonita.|이 집은 아주 예뻐요.|여성 단수 esta
¿Quién es esa chica?|그 여자아이는 누구예요?|esa = 그 (여성)
Aquella casa es blanca.|저 집은 하얀색이에요.|aquella = 저 (여성)
Estos zapatos son caros.|이 신발은 비싸요.|zapatos는 남성 복수
Quiero este.|이걸로 할게요.|명사를 빼고 este만
¿Esa? — No, aquella.|그거요? — 아니요, 저거요.|
¿Qué es esto? — Es un regalo.|이게 뭐예요? — 선물이에요.|무엇인지 모를 때 esto
Eso no es verdad.|그건 사실이 아니에요.|eso = 상대의 말 전체
Aquel hotel está allí.|저 호텔은 저기 있어요.|aquel ↔ allí
Ese café está ahí.|그 커피는 거기 있어요.|ese ↔ ahí`,
quiz: `'이 책'은?|este libro|esto libro|esta libro|este libra >> 명사 앞 남성 단수는 este.
'그 여자아이'는?|esa chica|ese chica|eso chica|esta chica >> chica는 여성이라 esa.
'저 집들'은?|aquellas casas|aquellos casas|aquella casas|aquel casas >> 여성 복수.
이름을 모르는 물건을 가리키며 '이게 뭐예요?'는?|¿Qué es esto?|¿Qué es este?|¿Qué es esta?|¿Qué es estos? >> 무엇인지 모를 때는 esto.
aquel과 짝이 되는 장소의 말은?|allí|aquí|ahí|cerca >> 이-aquí, 그-ahí, 저-allí.` },
]);

LL.add('es', [
{ id: 'g21b', lv: 2, t: 'grammar', u: '① 주어와 명사', o: 106, title: '"나의·너의": mi, tu, su, nuestro', sub: '소유사는 주인이 아니라 가진 물건의 수에 맞춰요', body: `
## 이 과에서 할 수 있게 되는 말
- **mi familia** [미 파**밀**리아] — 우리 가족 (나의 가족)
- **mis padres** [미스 **빠**드레스] — 우리 부모님 (나의 부모님)
- **¿Es su coche?** — 당신(그·그녀) 차예요?

앞 과까지 명사 앞의 관사·지시사가 성·수를 맞추는 것을 배웠어요. 오늘은 '나의·너의' 같은 **소유사**예요. 이것도 명사 앞에 와서 모양을 맞추는데, 맞추는 기준에 주의해야 해요.

## 핵심: 주인이 아니라 '가진 것'에 맞춰요
- **mis** libros = 나의 책**들**. 내가 여럿이라서가 아니라 책이 여럿이라서 mis예요.
- **nuestra** casa = 우리 집. 우리 중에 남자가 있어도 casa가 여성이라 nuestra예요.
- 한국어에는 이런 맞춤이 없어서 처음에 자주 틀려요. '뒤의 명사를 보라'고 기억하세요.

## 규칙 1: mi · tu · su — 수만 맞춰요
| 주인 | 하나 앞 | 여럿 앞 |
| 나 | mi | mis |
| 너 | tu | tus |
| 그·그녀·당신·그들·여러분 | su | sus |
- **mi** hermano, **mis** hermanos / **tu** casa, **tus** amigos / **su** padre, **sus** padres
- tu(너의)에는 부호가 없어요. tú(너)와 구별해요(강세 ② 과).

## 규칙 2: nuestro · vuestro — 성과 수를 맞춰요
- **nuestro** padre, **nuestra** madre, **nuestros** amigos, **nuestras** fotos (우리의)
- **vuestro, vuestra, vuestros, vuestras** (너희의) — 스페인에서 vosotros와 짝. 중남미에서는 su를 써요.

## 규칙 3: su가 헷갈리면 de + 사람
su는 '그의, 그녀의, 당신의, 그들의, 여러분의'를 모두 뜻해요. 문맥으로 알 수 없으면 **명사 + de + 사람**으로 풀어요.
- **su** coche → el coche **de él** / **de ella** / **de usted**
- 이름이 있으면 언제나 de: el coche **de** Ana (아나의 차). 영어의 's 같은 모양은 없어요.
- 누구 것인지 묻기: ¿**De quién** es este coche? (입문에서 배운 표현)

## 자주 하는 실수
- ✗ mi libros → ✓ **mis** libros (가진 것이 여럿)
- ✗ nuestro casa → ✓ **nuestra** casa (casa가 여성)
- ✗ Ana's coche식으로 이름 먼저 → ✓ el coche de Ana

## 확인 문제
?? '나의 친구들'은? :: mis amigos
?? '우리 집'은? :: nuestra casa
?? su libro가 '당신의 책'인지 분명히 하려면? :: el libro de usted

## 요약
| 주인 | 단수 명사 앞 | 복수 명사 앞 |
| 나 | mi | mis |
| 너 | tu | tus |
| 그·그녀·당신 / 그들·여러분 | su | sus |
| 우리 | nuestro / nuestra | nuestros / nuestras |
| 너희 (스페인) | vuestro / vuestra | vuestros / vuestras |
| 분명히 할 때 | el coche de él / de ella / de usted | |`,
items: `mi|나의 (복수 명사 앞 mis) [미]|mi familia|우리 가족
tu|너의 (복수 명사 앞 tus) [뚜]|¿Es tu perro?|너의 개야?
su|그의·그녀의·당신의·그들의 (복수 명사 앞 sus) [수]|su coche|그(그녀·당신)의 차
nuestro|우리의 (여성 nuestra) [누에스뜨로]|nuestra casa|우리 집
vuestro|너희의 (스페인, 여성 vuestra) [부에스뜨로]|vuestros amigos|너희 친구들
familia|가족 [파밀리아]|Mi familia es grande.|우리 가족은 대가족이에요.
padre|아버지 [빠드레]|Mi padre es médico.|우리 아버지는 의사예요.
madre|어머니 [마드레]|Su madre es profesora.|그의 어머니는 선생님이에요.
padres|부모님 [빠드레스]|Mis padres son de Busan.|우리 부모님은 부산 출신이에요.
hijo|아들 [이호]|Nuestro hijo es estudiante.|우리 아들은 학생이에요.
hija|딸 [이하]|Su hija está en Madrid.|그분의 딸은 마드리드에 있어요.
novio|남자 친구, 애인 (여자는 novia) [노비오]|¿Es tu novio?|네 남자 친구야?`,
ex: `Mi familia es grande.|우리 가족은 대가족이에요.|mi + 단수
Mis padres son de Busan.|우리 부모님은 부산 출신이에요.|가진 것이 여럿 → mis
¿Es tu perro?|너의 개야?|tu(너의)는 부호 없음
Tus amigos son muy simpáticos.|네 친구들은 아주 상냥해.|tus + 복수
Nuestra casa está cerca.|우리 집은 가까워요.|casa가 여성 → nuestra
Nuestros hijos son estudiantes.|우리 아이들은 학생이에요.|hijos가 남성 복수 → nuestros
¿Es su coche, señor?|선생님 차예요?|usted의 소유 = su
Ana y su hermano están en casa.|아나와 그녀의 남동생은 집에 있어요.|su = 그녀의
Es el coche de ella, no de él.|그건 그녀의 차지 그의 차가 아니에요.|su가 헷갈리면 de + 사람
el libro de Ana|아나의 책|이름 + 's 같은 모양은 없어요
¿De quién es esta foto? — Es de mi madre.|이 사진은 누구 거예요? — 우리 어머니 거예요.|
¿Vuestros padres son de aquí?|너희 부모님은 여기 출신이야?|스페인: vosotros의 소유 vuestros`,
quiz: `'나의 친구들'은?|mis amigos|mi amigos|míos amigos|mis amigo >> 가진 것(amigos)이 여럿이라 mis.
'우리 집'은?|nuestra casa|nuestro casa|nuestras casa|nos casa >> casa가 여성 단수.
'그들의 자동차'(한 대)는?|su coche|sus coche|suyo coche|ellos coche >> 가진 것이 하나라 su.
'아나의 자동차'는?|el coche de Ana|Ana coche|el Ana coche|de Ana coche >> 명사 + de + 사람.
'너의 부모님'은?|tus padres|tu padres|tú padres|tús padres >> 가진 것이 여럿이라 tus, '너의'는 부호 없음.` },
]);
