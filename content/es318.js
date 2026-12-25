/* 스페인어 318 — 초급 재설계 ⑬: 비교 ① · 비교 ② 최상급 · 부사 muy·mucho·bien·-mente */
LL.replace('es', [
{ id: 'g28', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 186, title: '비교 ① más … que, tan … como: "~보다 더", "~만큼"', sub: 'Ana es más alta que Luis. · Es tan caro como el otro.', body: `
## 이 과에서 할 수 있게 되는 말
- **Ana es más alta que Luis.** [**마**스 **알**따 께] — 아나는 루이스보다 키가 커요.
- **El tren es menos caro que el avión.** [**메**노스] — 기차는 비행기보다 덜 비싸요.
- **Madrid es tan bonita como Barcelona.** [**딴** — **꼬**모] — 마드리드는 바르셀로나만큼 예뻐요.

형용사(alto, caro, bonito)를 배웠으니 이제 둘을 비교해 봐요. 영어처럼 -er를 붙이지 않고, 형용사 앞에 **más**(더)나 **menos**(덜)를 놓기만 하면 돼요.

## 왜 쉬울까요
- 영어: tall → tall**er**, beautiful → **more** beautiful (두 가지 방법)
- 스페인어: 언제나 **más** + 형용사. alto → más alto, bonito → más bonito
- 형용사는 지금까지처럼 주어의 성·수에 맞춰요: Ana es más alt**a**. / Los coches son más car**os**.

## 규칙 1: más / menos + 형용사 + que = ~보다 더 / 덜 ~하다
- Ana es **más** alta **que** Luis. — 아나는 루이스보다 키가 커요.
- El tren es **menos** caro **que** el avión. — 기차는 비행기보다 덜 비싸요.
- 부사도 같아요: Hablas **más** rápido **que** yo. (너는 나보다 빨리 말해.)
- que 뒤의 대명사는 주어 모양: más alto que **yo**, que **tú** (✗ que mí)

## 규칙 2: tan + 형용사 + como = ~만큼 ~하다
- Madrid es **tan** bonita **como** Barcelona. — 마드리드는 바르셀로나만큼 예뻐요.
- No es **tan** caro **como** el otro. — 다른 것만큼 비싸지는 않아요.
- 짝을 바꾸지 않도록: más … **que**, tan … **como**

## 규칙 3: 명사와 동사도 비교해요
- 명사: Tengo **más** libros **que** tú. / Tengo **menos** tiempo **que** antes.
- '~만큼 많은 명사'는 **tanto**를 명사에 맞춰요: Tengo **tantos** libros **como** tú. / **tanta** paciencia [빠시**엔**시아]
- 동사: Trabajo **más que** tú. / Estudio **tanto como** ella.
- 숫자 앞에서는 que 대신 **de**: Hay **más de** cien personas. (100명 넘게 있어요.)

## 자주 하는 실수
- 짝 섞기: ✗ tan alto que → ✓ tan alto **como** / ✗ más alto como → ✓ más alto **que**
- 일치 잊기: ✗ Ana es más alto → ✓ Ana es más alt**a**
- ✗ más que cien → ✓ más **de** cien

## 확인 문제
?? '나는 형보다 키가 작아요'를 menos로 말하면? :: Soy menos alto que mi hermano.
?? '이 집은 저 집만큼 커요'는? :: Esta casa es tan grande como aquella.
?? '50유로 넘게 들어요'는? :: Cuesta más de cincuenta euros.

## 요약
| 하고 싶은 말 | 형태 | 예 |
| ~보다 더 ~ | más + 형용사 + que | más alta que Luis |
| ~보다 덜 ~ | menos + 형용사 + que | menos caro que el avión |
| ~만큼 ~ | tan + 형용사 + como | tan bonita como Barcelona |
| 더 많은 명사 | más + 명사 + que | más libros que tú |
| 같은 수의 명사 | tanto/a/os/as + 명사 + como | tantos libros como tú |
| 숫자 앞 | más de / menos de | más de cien |`,
items: `más|더 [마스]|Ana es más alta que Luis.|아나는 루이스보다 키가 커요.
menos|덜 [메노스]|Es menos caro.|덜 비싸요.
que|(비교) ~보다 [께]|más alto que yo|나보다 키가 큰
tan|그만큼 [딴]|tan bonita como Barcelona|바르셀로나만큼 예쁜
como|(비교) ~만큼, ~처럼 [꼬모]|tan grande como aquella|저것만큼 큰
tanto|그만큼 많은 (tanta, tantos, tantas) [딴또]|Tengo tantos libros como tú.|나도 너만큼 책이 많아.
más de|(숫자) ~ 넘게, ~ 이상 [마스 데]|Hay más de cien personas.|100명 넘게 있어요.
antes|전에, 예전에 [안떼스]|Tengo menos tiempo que antes.|예전보다 시간이 없어요.
paciencia|인내심 [빠시엔시아]|No tengo tanta paciencia como tú.|나는 너만큼 참을성이 없어.
otro|다른 (것) [오뜨로]|Este es más barato que el otro.|이게 다른 것보다 싸요.`,
ex: `Ana es más alta que Luis.|아나는 루이스보다 키가 커요.|más + 형용사 + que
El tren es menos caro que el avión.|기차는 비행기보다 덜 비싸요.|menos + 형용사 + que
Mi hermana es más joven que yo.|제 여동생은 저보다 어려요.|que 뒤 대명사는 yo
Este hotel es más barato que el otro.|이 호텔이 다른 데보다 싸요.|
Madrid es tan bonita como Barcelona.|마드리드는 바르셀로나만큼 예뻐요.|tan + 형용사 + como
No es tan caro como el otro.|다른 것만큼 비싸지는 않아요.|
Hablas más rápido que yo.|너는 나보다 빨리 말해.|부사도 más
Tengo más libros que tú.|나는 너보다 책이 많아.|명사 비교
Tengo menos tiempo que antes.|예전보다 시간이 없어요.|
Tengo tantos amigos como tú.|나도 너만큼 친구가 많아.|tantos + 남성 복수 명사
Trabajo más que tú.|나는 너보다 일을 많이 해.|동사 비교
Hay más de cien personas.|100명 넘게 있어요.|숫자 앞에서는 de`,
quiz: `'아나는 루이스보다 키가 커요'는?|Ana es más alta que Luis.|Ana es más alta como Luis.|Ana es más alto que Luis.|Ana es alta más que Luis. >> más + 형용사(일치) + que.
'마드리드는 바르셀로나만큼 예뻐요'는?|Madrid es tan bonita como Barcelona.|Madrid es tan bonita que Barcelona.|Madrid es más bonita como Barcelona.|Madrid es tanto bonita como Barcelona. >> tan … como.
빈칸에 알맞은 말은? Hay más ___ cien personas.|de|que|como|tan >> 숫자 앞에서는 de.
빈칸에 알맞은 말은? Tengo ___ amigos como tú.|tantos|tan|tanto|tantas >> 명사(amigos, 남성 복수)에 맞춰 tantos.
'너는 나보다 키가 커'의 바른 끝은?|más alto que yo|más alto que mí|más alto que me|más alto de yo >> que 뒤의 대명사는 주어 모양.` },
]);

LL.add('es', [
{ id: 'g28b', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 187, title: '비교 ② mejor·peor·mayor·menor, "가장 ~한", -ísimo', sub: 'Es la mejor paella. · la ciudad más bonita de España · carísimo', body: `
## 이 과에서 할 수 있게 되는 말
- **Esta paella es mejor que la otra.** [메**호**르] — 이 빠에야가 저것보다 나아요.
- **Es la ciudad más bonita de España.** — 스페인에서 가장 예쁜 도시예요.
- **¡Es carísimo!** [까**리**시모] — 엄청 비싸요!

앞 과에서 más … que로 비교했어요. 오늘은 모양이 따로 있는 비교 네 개, '가장 ~한'을 말하는 법, 그리고 비교 없이 '엄청 ~한'을 말하는 -ísimo를 배워요.

## 왜 따로 외울까요
영어에도 good → better, bad → worse처럼 따로 외우는 비교가 있죠. 스페인어도 자주 쓰는 몇 개는 más를 붙이지 않고 다른 단어를 써요. 딱 네 개예요.

## 규칙 1: 모양이 따로 있는 비교 넷
| 원래 말 | 비교 | 뜻 |
| bueno, bien | **mejor** | 더 좋은, 더 잘 |
| malo, mal | **peor** [뻬**오**르] | 더 나쁜, 더 못 |
| (나이가) 많은 | **mayor** [마**요**르] | 나이가 더 많은 |
| (나이가) 적은 | **menor** [메**노**르] | 나이가 더 적은 |
- Esta paella es **mejor** que la otra. / Hoy estoy **peor**. (오늘은 더 안 좋아요.)
- Mi hermano **mayor** (형·오빠) / mi hermana **menor** (여동생). Soy **mayor** que tú. (내가 너보다 나이가 많아.)
- 크기는 그냥 más grande, más pequeño: Mi casa es **más grande** que la tuya.
- 성은 바뀌지 않고 복수만 -es: mejor**es**, mayor**es**. ✗ más mejor

## 규칙 2: 가장 ~한 = el/la (+ 명사) + más + 형용사 + de
- Es **la** ciudad **más** bonita **de** España. — 스페인에서 가장 예쁜 도시예요.
- Es **el más** alto **de** la clase. — 반에서 키가 제일 커요.
- 범위는 **de**로 말해요. 영어 in에 끌려 en을 쓰지 않아요. ✗ más bonita en España
- 넷은 el/la만 붙여요: Es **la mejor** paella **de** Valencia. / Es **el mayor de** los hermanos. (형제 중 맏이예요.)

## 규칙 3: 비교 없이 '엄청 ~한' = -ísimo
비교 대상 없이 아주 정도가 높을 때 형용사 끝에 **-ísimo**를 붙여요(**절대 최상급**). muy보다 강해요.
- 모음으로 끝나면 모음을 떼고: caro → car**ísimo**, bueno → buen**ísimo**, grande → grand**ísimo**
- 자음으로 끝나면 그대로: fácil → facil**ísimo**, difícil → dificil**ísimo** (원래 부호는 사라져요)
- 성·수 일치: Es car**ísima**. / Son buen**ísimos**.
- 소리를 지키는 철자: rico → ri**qu**ísimo
- ✗ muy carísimo (muy와 겹쳐 쓰지 않아요)

## 자주 하는 실수
- ✗ más bueno, ✗ más mejor → ✓ **mejor**
- ✗ la ciudad más bonita en España → ✓ … **de** España
- 나이에 grande: ✗ mi hermano más grande(형 뜻으로) → ✓ mi hermano **mayor**

## 확인 문제
?? '이 커피가 저것보다 나아요'를 스페인어로? :: Este café es mejor que ese.
?? '세계에서 가장 큰 도시'는? :: la ciudad más grande del mundo
?? fácil에 -ísimo를 붙이면? :: facilísimo

## 요약
| 하고 싶은 말 | 형태 | 예 |
| 더 좋은 / 더 나쁜 | mejor / peor | Es mejor que el otro. |
| 나이가 많은 / 적은 | mayor / menor | mi hermano mayor |
| 가장 ~한 | el/la + 명사 + más + 형용사 + de | la ciudad más bonita de España |
| 가장 좋은 | el/la mejor + 명사 + de | la mejor paella de Valencia |
| 엄청 ~한 | 형용사 + -ísimo | carísimo, facilísimo |
| 하지 않는 말 | más mejor, muy carísimo | |`,
items: `mejor|더 좋은, 더 잘 [메호르]|Esta paella es mejor.|이 빠에야가 더 나아요.
peor|더 나쁜, 더 못 [뻬오르]|Hoy estoy peor.|오늘은 더 안 좋아요.
mayor|나이가 더 많은; 가장 나이 많은 [마요르]|mi hermano mayor|우리 형 (오빠)
menor|나이가 더 적은 [메노르]|mi hermana menor|제 여동생
el más|가장 ~한 (남성) [엘 마스]|Es el más alto de la clase.|반에서 키가 제일 커요.
la mejor|가장 좋은 (여성) [라 메호르]|la mejor paella de Valencia|발렌시아에서 제일 맛있는 빠에야
carísimo|엄청 비싼 [까리시모]|¡Es carísimo!|엄청 비싸요!
buenísimo|엄청 좋은, 엄청 맛있는 [부에니시모]|Este café está buenísimo.|이 커피 정말 맛있어요.
facilísimo|아주 쉬운 [파실리시모]|Es facilísimo.|정말 쉬워요.
riquísimo|정말 맛있는 [ㄹ리끼시모]|La paella está riquísima.|빠에야가 정말 맛있어요.
mundo|세계, 세상 [문도]|la ciudad más grande del mundo|세계에서 가장 큰 도시`,
ex: `Esta paella es mejor que la otra.|이 빠에야가 저것보다 나아요.|bueno → mejor
Hoy estoy peor que ayer.|오늘은 어제보다 더 안 좋아요.|mal → peor
Mi hermano mayor vive en Madrid.|우리 형은 마드리드에 살아요.|mayor = 나이가 더 많은
Soy menor que mi hermana.|저는 언니보다 어려요.|
Mi casa es más grande que la de Ana.|우리 집이 아나네 집보다 커요.|크기는 más grande (la de Ana = 아나의 것)
Es la ciudad más bonita de España.|스페인에서 가장 예쁜 도시예요.|범위는 de
Es el más alto de la clase.|반에서 키가 제일 커요.|
Es la mejor paella de Valencia.|발렌시아에서 제일 맛있는 빠에야예요.|el/la mejor
¡Es carísimo!|엄청 비싸요!|caro → carísimo
La paella está riquísima.|빠에야가 정말 맛있어요.|rico → riquísimo
El examen es facilísimo.|시험이 정말 쉬워요.|fácil → facilísimo
Son buenísimos.|정말 좋아요.|성·수 일치`,
quiz: `'이게 저것보다 나아요'는?|Este es mejor que ese.|Este es más bueno mejor que ese.|Este es más mejor que ese.|Este es mejor como ese. >> bueno의 비교는 mejor.
'스페인에서 가장 예쁜 도시'는?|la ciudad más bonita de España|la ciudad más bonita en España|la más ciudad bonita de España|la ciudad bonitísima de España >> 범위는 de.
'우리 형(오빠)'은?|mi hermano mayor|mi hermano más grande|mi hermano menor|mi mayor hermano más >> 나이는 mayor.
caro에 -ísimo를 붙이면?|carísimo|caroísimo|muy carísimo|carisímo >> 모음을 떼고 -ísimo.
'반에서 키가 제일 커요'는?|Es el más alto de la clase.|Es más alto de la clase.|Es el más alto en la clase que.|Es altísimo que la clase. >> el + más + 형용사 + de.` },

{ id: 'g30b', lv: 2, t: 'grammar', u: '⑤ 장소·시간·비교', o: 188, title: '부사: muy와 mucho, bien과 bueno, -mente', sub: 'Es muy bueno. · Trabajo mucho. · Hablas muy bien. · normalmente', body: `
## 이 과에서 할 수 있게 되는 말
- **Hablas muy bien español.** [**무**이 비**엔**] — 스페인어 정말 잘하네요.
- **Trabajo mucho.** [뜨라**바**호 **무**초] — 일을 많이 해요.
- **Normalmente como en casa.** [노르말**멘**떼] — 보통 집에서 먹어요.

형용사는 명사를 꾸몄죠(una casa bonita). 오늘은 동사나 형용사를 꾸며 '얼마나, 어떻게'를 더하는 **부사**를 배워요. 한국인이 자주 헷갈리는 두 쌍(muy와 mucho, bien과 bueno)이 핵심이에요.

## 왜 헷갈릴까요
한국어는 '많이 좋아요', '아주 좋아요'를 섞어 써도 되지만, 스페인어는 꾸미는 대상에 따라 단어가 정해져요.
- **형용사·부사**를 꾸미면 → **muy** (아주)
- **동사·명사**를 꾸미면 → **mucho** (많이, 많은)

## 규칙 1: muy + 형용사·부사, mucho + 동사·명사
- muy: Es **muy** bonito. / Hablas **muy** rápido. / **Muy** bien.
- mucho (동사 뒤, 모양 그대로): Trabajo **mucho**. / Te quiero **mucho**.
- mucho (명사 앞, 명사에 맞춰): **mucho** tiempo, **mucha** gente, **muchos** amigos
- ✗ muy mucho, ✗ Trabajo muy → ✓ Trabajo **muchísimo** / Trabajo **mucho**

## 규칙 2: bien(잘) / bueno(좋은)
- **bueno**는 형용사: 명사를 꾸미고 성·수를 맞춰요. un libro **bueno**, una idea **buena**
- **bien**은 부사: 동사를 꾸미고 모양이 그대로예요. Hablas **bien**. Estoy **bien**.
- 같은 짝: **malo**(나쁜, 형용사) / **mal**(나쁘게, 부사)
- bueno·malo는 남성 단수 명사 **앞**에 오면 -o가 떨어져요: un **buen** libro, **buen** día, **mal** tiempo. 여성 앞은 그대로: una **buena** idea

## 규칙 3: 형용사 여성형 + -mente = ~하게
영어 -ly처럼 형용사로 부사를 만들어요.
- -o 형용사는 **여성형**에 붙여요: rápida → rápida**mente** (빠르게), tranquila → tranquila**mente** (조용히)
- -e·자음 형용사는 그대로: fácil → fácil**mente**, normal → normal**mente** (보통), general → general**mente** (대개)
- 원래 부호는 그대로 남아요: rápidamente, fácilmente
- 회화에서는 짧은 형용사를 부사처럼 쓰기도 해요: Habla **rápido**. (= rápidamente)

## 자주 하는 실수
- ✗ Es mucho bonito → ✓ Es **muy** bonito / ✗ Como muy → ✓ Como **mucho**
- ✗ Hablas bueno → ✓ Hablas **bien** / ✗ un bueno libro → ✓ un **buen** libro

## 확인 문제
?? '그는 일을 많이 해요'를 스페인어로? :: Trabaja mucho.
?? '좋은 날 되세요'의 '좋은 날'(día, 남성)은? :: buen día
?? tranquilo로 '조용히'를 만들면? :: tranquilamente

## 요약
| 꾸미는 대상 | 쓰는 말 | 예 |
| 형용사·부사 | muy | muy bonito, muy bien |
| 동사 | mucho (그대로) | Trabajo mucho. |
| 명사 | mucho/a/os/as | mucha gente |
| 명사 (좋은·나쁜) | bueno/malo (남성 단수 앞 buen/mal) | un buen libro |
| 동사 (잘·못) | bien/mal | Hablas bien. |
| ~하게 | 여성형 + -mente | rápidamente, normalmente |`,
items: `muy|아주, 매우 (형용사·부사 앞) [무이]|Es muy bonito.|아주 예뻐요.
mucho|많이 (동사 뒤) [무초]|Trabajo mucho.|일을 많이 해요.
bien|잘 (부사) [비엔]|Hablas muy bien.|정말 잘하네요.
buen|좋은 (남성 단수 명사 앞) [부엔]|Es un buen libro.|좋은 책이에요.
mal|나쁘게, 못 (부사); 나쁜 (남성 단수 명사 앞) [말]|Hace mal tiempo.|날씨가 나빠요.
idea|생각, 아이디어 [이데아]|¡Buena idea!|좋은 생각이야!
rápidamente|빠르게 [ㄹ라삐다멘떼]|Come rápidamente.|그는 빨리 먹어요.
tranquilamente|조용히, 편안히 [뜨랑낄라멘떼]|Hablamos tranquilamente.|우리는 차분히 이야기해요.
normalmente|보통 [노르말멘떼]|Normalmente como en casa.|보통 집에서 먹어요.
fácilmente|쉽게 [파실멘떼]|Lo entiendo fácilmente.|그건 쉽게 이해돼요.
tranquilo|조용한, 차분한 [뜨랑낄로]|Es un barrio tranquilo.|조용한 동네예요.`,
ex: `Hablas muy bien español.|스페인어 정말 잘하네요.|muy + 부사
Es muy bonito.|아주 예뻐요.|muy + 형용사
Trabajo mucho.|일을 많이 해요.|동사 + mucho
Hay mucha gente.|사람이 많아요.|명사 앞 mucho는 일치
Te quiero mucho.|너를 많이 사랑해.|te = 너를
Es un buen libro.|좋은 책이에요.|남성 단수 명사 앞 bueno → buen
¡Buena idea!|좋은 생각이야!|여성 명사 앞은 buena
Hace mal tiempo hoy.|오늘은 날씨가 나빠요.|malo → mal
No estoy bien.|몸이 안 좋아요.|estar + bien (부사)
Normalmente como en casa.|보통 집에서 먹어요.|normal + mente
Come rápidamente.|그는 빨리 먹어요.|rápida + mente
Hablamos tranquilamente.|우리는 차분히 이야기해요.|`,
quiz: `'아주 예뻐요'는?|Es muy bonito.|Es mucho bonito.|Es muy mucho bonito.|Es bonito muy. >> 형용사 앞에는 muy.
'일을 많이 해요'는?|Trabajo mucho.|Trabajo muy.|Trabajo muy mucho.|Mucho trabajo yo. >> 동사를 꾸밀 때는 mucho.
'스페인어 잘하네요'는?|Hablas bien español.|Hablas bueno español.|Hablas buena español.|Hablas buen español. >> 동사를 꾸미는 '잘'은 bien.
'좋은 책'은?|un buen libro|un bueno libro|un bien libro|un buena libro >> 남성 단수 명사 앞 bueno → buen.
rápido로 '빠르게'를 만들면?|rápidamente|rápidomente|rapidmente|rápidomento >> 여성형 rápida + -mente.` },
]);
