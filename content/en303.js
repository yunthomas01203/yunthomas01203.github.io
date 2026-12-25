/* 영어 303 — 완전 초보용 재설계 ③: not과 질문 · 자음 TH·Z·SH와 끝소리 · There is · I want/like/have */
LL.add('en', [
{ id: 'b6', lv: 1, t: 'grammar', u: '② 소리와 기본 문장', o: 90, title: '아니에요·~예요?: not과 질문 만들기', sub: "I'm not ~ · Are you ~? · 짧은 대답 Yes, I am.", body: `
## 이 과에서 할 수 있게 되는 말
- **I'm not hungry.** [아임 낫 헝그리] — 배 안 고파요.
- **Are you a student?** [아r 유 어 스튜던트] — 학생이세요? — **Yes, I am.** / **No, I'm not.**
- **Is this your bag?** [이즈 디스 유어r 백] — 이거 당신 가방이에요? — **Yes, it is.** / **No, it isn't.**

앞에서 I'm, You're, This is, It's로 '~예요'를 말했어요. 이번에는 같은 문장을 '~가 아니에요'와 '~예요?'로 바꿔요. 새 단어는 거의 없고, **자리를 옮기는 법** 두 가지만 배우면 돼요.

## 왜 이렇게 할까요: 한국어는 끝을, 영어는 순서를 바꿔요
한국어는 '학생이에요 → 학생이에요?'처럼 문장 끝을 올리거나 '-니, -까' 같은 어미를 붙여 질문을 만들어요. 부정도 끝에 '아니에요'를 붙이죠. 영어는 문장 끝 대신 **be동사 주변**을 바꿔요.
- 부정: be동사 **뒤에** not을 넣어요.
- 질문: be동사를 주어 **앞으로** 옮겨요.

## 규칙 1: be동사 + not = ~가 아니에요
- **I'm not** busy. [아임 낫 비지] — 바쁘지 않아요.
- **You're not** late. = **You aren't** late. [유 안트 레잇] — 안 늦었어요.
- **It's not** cold. = **It isn't** cold. [잇 이즌트 코울드] — 춥지 않아요.
- **That's not** my bag. — 그건 제 가방이 아니에요.
- is not은 **isn't**, are not은 **aren't**로 줄여요. am not은 줄이는 모양이 없어서 **I'm not**만 써요.

## 규칙 2: be동사를 앞으로 = ~예요?
| 평소 문장 | 질문 |
| You are a student. | **Are you** a student? |
| It is hot. | **Is it** hot? |
| This is your bag. | **Is this** your bag? |
| I am late. | **Am I** late? (제가 늦었나요?) |

- 질문의 끝은 살짝 올려요 ↗.
- 순서를 바꾸지 않고 You're a student? 하고 끝만 올리면 '학생이라고요?'처럼 놀라거나 되묻는 느낌이 돼요. 보통 질문은 순서를 바꿔요.

## 규칙 3: 짧은 대답 — 주어 + be동사로 끝내요
'네'나 '아니요'만 말해도 되지만, 영어에서는 Yes/No 뒤에 주어와 be동사를 붙인 **짧은 대답**을 많이 써요.
- Are you tired? — **Yes, I am.** / **No, I'm not.**
- Is it cold? — **Yes, it is.** / **No, it isn't.**
- **this, that으로 물으면 it으로 대답**해요: Is this your phone? — **Yes, it is.**
- Yes 쪽 짧은 대답은 줄이지 않아요. 문장 끝의 be동사는 세게 말해야 해서 줄일 수 없거든요.

## 자주 하는 실수
- ✗ Yes, I'm. / ✗ Yes, it's. → ✓ **Yes, I am.** / **Yes, it is.**
- be동사 문장에 don't 쓰기: ✗ I don't hungry. → ✓ **I'm not hungry.** (don't는 다른 종류의 동사에 쓰는데, 초급 단계에서 배워요.)

## 확인 문제
?? You are tired. 를 질문으로 바꾸면? :: Are you tired?
?? Is this your phone? 에 '아니요'라고 짧게 대답하면? :: No, it isn't. (No, it's not.도 돼요.)
?? '저는 바쁘지 않아요'를 영어로? :: I'm not busy.

## 요약
| 하고 싶은 말 | 방법 | 예 |
| ~가 아니에요 | be동사 + not | I'm not busy. / It isn't cold. |
| 줄임 | is not → isn't, are not → aren't | You aren't late. |
| ~예요? | be동사 + 주어 ~? | Are you OK? / Is it hot? |
| 짧은 대답 | Yes, 주어 + be. / No, 주어 + be + not. | Yes, I am. / No, it isn't. |
| this·that 질문 | it으로 대답 | Is this yours? — Yes, it is. |`,
items: `not|~이 아닌, ~하지 않은|I'm not hungry.|배 안 고파요.
isn't|is not의 줄임말 [이즌트]|It isn't cold.|춥지 않아요.
aren't|are not의 줄임말 [안트]|You aren't late.|안 늦었어요.
late|늦은 [레잇]|Am I late?|제가 늦었나요?
OK|괜찮은 [오우케이]|Are you OK?|괜찮아요?
yes|네, 응|Yes, I am.|네, 그래요.
no|아니요, 아니|No, I'm not.|아니요, 안 그래요.`,
ex: `I'm not hungry.|배 안 고파요.|be동사 뒤에 not
I'm not a teacher. I'm a student.|저는 선생님이 아니에요. 학생이에요.|[아임 낫 어 티-처r]
It isn't cold.|춥지 않아요.|isn't = is not
That's not my bag.|그건 제 가방이 아니에요.|that's not
Are you a student? — Yes, I am.|학생이세요? — 네, 학생이에요.|Yes 쪽 짧은 대답은 줄이지 않아요
Are you tired? — No, I'm not.|피곤해요? — 아니요, 안 피곤해요.|[아r 유 타이어r드]
Is this your bag? — Yes, it is.|이거 당신 가방이에요? — 네, 맞아요.|this로 물으면 it으로 대답
Is it hot? — No, it isn't.|더워요? — 아니요, 안 더워요.|[이즈 잇 핫]
Am I late?|제가 늦었나요?|[앰 아이 레잇]
Are you OK?|괜찮아요?|[아r 유 오우케이]
Is this seat taken?|이 자리 주인 있어요?|통째로 외우는 표현`,
quiz: `"학생이세요?"|Are you a student?|Is you a student?|Do you a student?|Are a student you? >> be동사 are를 주어 앞으로.
"Are you a student?"에 대한 긍정 짧은 대답은?|Yes, I am.|Yes, I'm.|Yes, I are.|Yes, am I. >> Yes 쪽 짧은 대답은 줄이지 않아요.
"그건 제 가방이 아니에요"|That's not my bag.|That's no my bag.|That don't my bag.|That not is my bag. >> be동사 뒤에 not.
"Is this your phone?"에 '아니요'라고 짧게 대답하면?|No, it isn't.|No, this isn't phone.|No, I'm not.|No, it not. >> this로 물으면 it으로 대답해요.
"배 안 고파요"|I'm not hungry.|I don't hungry.|I'm no hungry.|Not I'm hungry. >> be동사 문장의 부정은 be + not.` },
]);

LL.replace('en', [
{ id: 's2b', lv: 1, t: 'script', u: '② 소리와 기본 문장', o: 100, title: '자음 ② TH·Z·SH, 그리고 끝소리 살리기', sub: 'think와 sink, see와 she — 끝에 "으"를 붙이지 않기', body: `
## 이 과에서 할 수 있게 되는 말
- **Thank you.** [땡큐] — 혀끝을 윗니에 대고 바람을 내서 제대로 말해요.
- **This is my mother.** [디스 이즈 마이 머더r] — 이분은 저희 어머니예요.
- **bus** [버s], **desk** [데s크] — 끝에 '으'를 붙이지 않고 한 음절로.

앞 과에서 R·L, F·P, V·B를 연습했어요. 이번 과는 한국어에 없는 소리 세 가지(TH, Z, SH와 S의 구별)와, 한국어 화자가 가장 자주 놓치는 **끝소리**를 다뤄요. 지금까지 [디스], [땡큐]처럼 대충 적었던 소리를 여기서 바로잡아요.

## 규칙 1: 한국어에 없는 세 소리
- **바람 TH** (think, thank, three, math): 혀끝을 윗니 끝에 살짝 대거나 윗니와 아랫니 사이로 조금 내밀고, 그 틈으로 바람을 '쓰-' 내보내요. 혀를 잇몸에 붙이면 sink(가라앉다)의 S가 돼요. **think** [씽크] 생각하다 / **sink** [씽크] 가라앉다 — 한글로는 같지만 혀 위치가 달라요.
- **울리는 TH** (this, that, the, they, mother): 같은 자리에서 목을 울려요. ㄷ처럼 들리지만 혀가 이 사이에 있어요. **they** [데이] 그들 / **day** [데이] 날.
- **Z** (zoo, is, busy, easy, music): S 자세(혀끝을 윗잇몸 가까이)에서 목을 울리는 벌 소리 '즈-'예요. 한국어 ㅈ처럼 혀를 붙이면 안 돼요. 그동안 [이즈]로 적은 is의 s도 사실 이 소리예요.
- **SH와 S**: 한국어 '시'는 영어 she [쉬]에 가까워요. 그래서 see를 '시'로 말하면 she로 들려요. **S**는 입꼬리를 옆으로 펴고 '스-', **SH**는 입술을 앞으로 내밀고 '쉬-'. **see** [씨-] 보다 / **she** [쉬-] 그녀, **seat** [씨-트] 좌석 / **sheet** [쉬-트] 시트.
- **sit** [씻] 앉다는 입꼬리를 펴서 말하세요. [쉿]처럼 입술을 내밀면 전혀 다른 무례한 단어로 들릴 수 있어요.

## 규칙 2: 끝소리에 '으'를 붙이지 않아요
한국어는 받침 뒤에 '으'를 붙여 소리를 하나 더 만들기 쉬워요. 외래어 '버스, 데스크, 스트리트'가 그 예예요. 영어에서는 **모음이 없는 곳에 모음을 넣지 않아요.**
- **bus** [버s] 1음절 — '버스'처럼 두 음절이 아니에요.
- **desk** [데s크] 1음절, **milk** [미얼크] 1음절
- **street** [스트리-트] 1음절 — s, t, r을 모음 없이 한 번에 이어요.
- 끝 자음이 울리는 소리(b, d, g, z)면 앞 모음을 조금 길게, 울리지 않는 소리(p, t, k, s)면 짧게 말해요. **bag** [배-ㄱ] 가방 / **back** [백] 등. 원어민은 이 길이로 끝소리를 알아들어요.

## 자주 하는 실수
- Thank you를 [쌩큐]로 혀를 잇몸에 붙여 말하기 → 혀끝을 윗니 끝에!
- desk를 [데스크] 세 박자로 또박또박 → 한 덩어리 [데s크].

## 확인 문제
?? think와 sink의 차이는? :: 혀끝 위치예요. think는 혀끝이 윗니 끝에, sink는 윗잇몸 가까이.
?? see를 [쉬]처럼 말하면 어떤 단어로 들릴까요? :: she. 입꼬리를 옆으로 펴고 [씨-].
?? bus는 몇 음절일까요? :: 1음절 [버s]. '으'를 넣지 않아요.

## 요약
| 소리 | 입 모양 | 예 |
| 바람 TH | 혀끝을 윗니 끝에, 바람 | think, thank, three |
| 울리는 TH | 같은 자리, 목 울림 | this, that, mother |
| Z | S 자세 + 목 울림 (벌 소리) | zoo, is, easy |
| S | 입꼬리를 옆으로 '스-' | see, seat, sit |
| SH | 입술을 내밀고 '쉬-' | she, sheet |
| 끝소리 | '으'를 넣지 않음 | bus, desk, street |`,
items: `think|생각하다 [씽크] — 혀끝을 윗니 끝에
sink|가라앉다, 싱크대 [씽크] — 혀끝은 잇몸 쪽
thank|감사하다 [땡크] — 바람 TH
this|이것 [디스] — 울리는 TH
mother|어머니 [머더r] — 울리는 TH
zoo|동물원 [주-] — 벌 소리 Z
music|음악 [뮤-직] — s가 Z 소리
easy|쉬운 [이-지] — s가 Z 소리
see|보다 [씨-] — 입꼬리를 옆으로
she|그녀 [쉬-] — 입술을 내밀고
seat|자리, 좌석 [씨-트]
sheet|시트, (종이) 한 장 [쉬-트]
street|거리 [스트리-트] — 1음절
desk|책상 [데s크] — '으' 없이
back|등, 뒤로 [백] — 짧은 모음`,
ex: `Thank you very much.|정말 고마워요.|[땡큐 베리 머치] 혀끝을 윗니에
This is my mother.|이분은 저희 어머니예요.|this, mother: 울리는 TH
I think so.|그런 것 같아요.|[아이 씽크 쏘우] 통째로 외우는 표현
This is my seat.|여기는 제 자리예요.|seat: 입꼬리를 옆으로 [씨-트]
It's easy.|쉬워요.|easy의 s는 Z 소리
Is it busy?|붐벼요? / 바빠요?|is, busy의 s는 Z 소리
See you!|또 봐요!|see [씨-], she [쉬-]와 구별
It's a big zoo.|큰 동물원이에요.|zoo: 벌 소리 Z
Not this, that.|이거 말고 저거요.|[낫 디스, 댓]`,
quiz: `think와 sink를 가르는 것은?|혀끝이 윗니 끝에 닿는가|입술을 둥글게 하는가|목을 울리는가|모음의 길이 >> 바람 TH는 혀끝을 윗니 끝에 대요.
"this"의 th를 바르게 내는 법은?|혀끝을 윗니에 대고 목을 울린다|혀끝을 윗잇몸에 붙이고 ㄷ처럼 튕긴다|윗니를 아랫입술에 댄다|소리 내지 않는다 >> 울리는 TH.
see를 말할 때 조심할 점은?|입꼬리를 옆으로 펴고 [씨-]|입술을 앞으로 내밀어 [쉬-]|혀끝을 윗니 사이에 넣음|목을 울려 [지-] >> 입술을 내밀면 she로 들려요.
zoo의 z는 어떤 소리일까요?|S 자세에서 목을 울리는 벌 소리|한국어 ㅈ과 같은 소리|소리 나지 않음|S와 같은 소리 >> 혀를 붙이는 ㅈ과 달라요.
bus를 바르게 발음한 것은?|끝에 '으' 없이 [버s] 1음절|[버스] 2음절로 또박또박|[버]만 말하고 s는 생략|[버쓰으] >> 모음이 없는 곳에 모음을 넣지 않아요.
bag과 back을 원어민이 구별하는 큰 단서는?|모음의 길이 (bag이 더 길다)|첫소리|강세|억양 >> 울리는 끝소리 앞의 모음이 더 길어요.` },
]);

LL.add('en', [
{ id: 'b7', lv: 1, t: 'grammar', u: '② 소리와 기본 문장', o: 110, title: '있어요·없어요: There is, There are', sub: '"근처에 은행이 있어요" — 어딘가에 있다는 there is', body: `
## 이 과에서 할 수 있게 되는 말
- **There's a bank near here.** [데어r즈 어 뱅크 니어r 히어r] — 이 근처에 은행이 있어요.
- **Is there a restroom here?** [이즈 데어r 어 레스트룸 히어r] — 여기 화장실 있어요?
- **There are two cafés.** [데어r 아r 투- 캐페이즈] — 카페가 두 개 있어요.

앞 과에서 be동사 문장을 not으로 부정하고, be동사를 앞으로 옮겨 질문하는 법을 배웠어요. 오늘 배우는 '있어요' 문장도 be동사 문장이라서, 그 방법을 그대로 써요.

## 왜 there일까요: 한국어 '있다'는 두 가지예요
한국어 '있다'에는 두 가지 뜻이 있어요.
- 어딘가에 존재한다: '근처에 은행이 **있어요**.'
- 가지고 있다: '저는 차가 **있어요**.'

영어는 이 둘을 다르게 말해요. 첫째는 **there is**, 둘째는 다음 과에서 배울 **have**예요. there는 원래 '거기'라는 뜻이지만, 이 문장에서는 뜻 없이 '~이 있다'는 문장을 여는 신호예요. 영어는 주어 자리를 비울 수 없어서 there가 그 자리를 채운다고 생각하면 쉬워요.

## 규칙 1: There is + 하나 — ~이 (하나) 있어요
- **There's** [데어r즈] = There is. 말할 때는 대부분 줄여요.
- **There's a bank** near here. — 이 근처에 은행이 있어요.
- **There's a problem.** [데어r즈 어 프라블럼] — 문제가 있어요.
- **There's a cat** in my bag! — 제 가방에 고양이가 있어요! (in = ~ 안에)

## 규칙 2: There are + 여럿 — ~이 (여러 개) 있어요
둘 이상이면 is 대신 **are**를 쓰고, 명사 끝에 보통 **-s**를 붙여요. 이렇게 여럿을 나타내는 모양을 **복수**라고 해요. (복수형 만드는 규칙은 초급 단계에서 자세히 배워요.)
- **There are two cafés** here. — 여기 카페가 두 개 있어요.
- **There are three bags.** — 가방이 세 개 있어요.

## 규칙 3: 없어요·있어요? — 앞 과의 방법 그대로
- 부정: **There isn't** a bus now. — 지금은 버스가 없어요.
- 질문: **Is there** a restroom here? — 여기 화장실 있어요?
- 짧은 대답: **Yes, there is.** / **No, there isn't.**
- 여럿을 물을 때: **Are there** two banks? — 은행이 두 개 있어요?

## 자주 하는 실수
- 한국어를 그대로 옮겨 '근처가 은행을 가지고 있다'처럼 말하기: ✗ Near here has a bank. → ✓ **There's a bank near here.**
- 여럿인데 is 쓰기: ✗ There is two cafés. → ✓ **There are** two cafés. 원어민도 빠르게 말할 때 There's two…라고 하기도 하지만, 글이나 정확한 말에서는 are가 맞아요.

## 확인 문제
?? '이 근처에 카페 있어요?'를 영어로? :: Is there a café near here?
?? There are 뒤에는 하나와 여럿 중 무엇이 올까요? :: 여럿(복수). 하나면 There is.
?? Is there a bank here? 에 '아니요'라고 짧게 대답하면? :: No, there isn't.

## 요약
| 하고 싶은 말 | 영어 |
| (하나) 있어요 | There's a + 명사. |
| (여럿) 있어요 | There are + 숫자 + 명사-s. |
| 없어요 | There isn't a + 명사. |
| 있어요? | Is there a + 명사? |
| 짧은 대답 | Yes, there is. / No, there isn't. |
| 가지고 있어요 | have (다음 과) |`,
items: `there is|~이 있다 (하나)|There's a bank near here.|이 근처에 은행이 있어요.
there are|~이 있다 (여럿)|There are two cafés here.|여기 카페가 두 개 있어요.
here|여기|Is there a restroom here?|여기 화장실 있어요?
near here|이 근처에|Is there a café near here?|이 근처에 카페 있어요?
bank|은행 [뱅크]|There's a bank near here.|이 근처에 은행이 있어요.
restroom|화장실 (미국, 공공장소)|Is there a restroom here?|여기 화장실 있어요?
café|카페 [캐페이]|There are two cafés here.|여기 카페가 두 개 있어요.
problem|문제 [프라블럼]|There's a problem.|문제가 있어요.
restaurant|식당 [레스터런트]|Is there a good Korean restaurant near here?|이 근처에 괜찮은 한식당 있어요?
pharmacy|약국 [파r머시]|Is there a pharmacy near here?|이 근처에 약국 있어요?
in|~ 안에|There's a cat in my bag!|제 가방 안에 고양이가 있어요!`,
ex: `There's a bank near here.|이 근처에 은행이 있어요.|there is → there's
Is there a restroom here? — Yes, there is.|여기 화장실 있어요? — 네, 있어요.|질문은 is를 앞으로
Is there a café near here? — No, there isn't.|이 근처에 카페 있어요? — 아니요, 없어요.|짧은 대답
There are two cafés here.|여기 카페가 두 개 있어요.|여럿이면 are
There are three bags.|가방이 세 개 있어요.|여럿은 명사 끝에 -s
There isn't a bus now.|지금은 버스가 없어요.|없어요 = there isn't
There's a problem.|문제가 있어요.|[데어r즈 어 프라블럼]
Is there a good Korean restaurant near here?|이 근처에 괜찮은 한식당 있어요?|good = 좋은, 괜찮은
There's a cat in my bag!|제 가방 안에 고양이가 있어요!|in = ~ 안에`,
quiz: `"이 근처에 약국 있어요?"|Is there a pharmacy near here?|Do have a pharmacy near here?|Is a pharmacy near here there?|Have there a pharmacy? >> 어딘가에 있는지 물을 때는 Is there ~?
"여기 카페가 두 개 있어요"|There are two cafés here.|There is two café here.|There are two café here.|Here has two cafés. >> 여럿이면 are + 명사-s.
"Is there a bank near here?"에 '아니요'라고 짧게 대답하면?|No, there isn't.|No, it isn't there.|No, I'm not.|No, there aren't bank. >> 물은 모양 그대로 there isn't.
'어딘가에 있다'를 말하는 영어의 틀은?|There is/are + 명사|I have + 명사|It is + 명사|명사 + have >> 가지고 있다는 have, 어딘가에 있다는 there is.
"There's"는 무엇을 줄인 말일까요?|There is|There are|There has|Their is >> There is → There's.` },

{ id: 'b8', lv: 1, t: 'grammar', u: '② 소리와 기본 문장', o: 120, title: '좋아해요·원해요·있어요: I like, I want, I have', sub: '"~을/를"의 자리(목적어)와 공손한 부탁 Can I have ~?', body: `
## 이 과에서 할 수 있게 되는 말
- **I like coffee.** [아이 라익 커-피] — 저는 커피를 좋아해요.
- **I have a question.** [아이 해브 어 퀘스천] — 질문이 있어요.
- **Can I have a coffee, please?** [캔 아이 해브 어 커-피 플리즈] — 커피 한 잔 주시겠어요?

지금까지 문장의 동사는 am, are, is(be동사)뿐이었어요. 이번 과에서 처음으로 마음이나 동작을 나타내는 동사 like(좋아하다), want(원하다), have(가지고 있다)를 써요. 이렇게 be동사가 아닌 동사를 **일반동사**라고 해요. 앞 과에서 미뤄 둔 '가지고 있다'의 '있다'도 여기서 배워요.

## 왜 순서가 중요할까요: 영어에는 '을/를'이 없어요
한국어는 '커피를'의 **를**이 역할을 알려 줘서 '커피를 저는 좋아해요'처럼 순서를 바꿔도 뜻이 통해요. 영어에는 이런 **조사**가 없어서 **자리**가 역할을 정해요.

| 한국어 | 저는 | 커피를 | 좋아해요 |
| 영어 | I | like | coffee |

- 동작이나 마음이 향하는 대상, 곧 '~을/를'에 해당하는 말을 **목적어**라고 해요.
- 영어의 순서는 **주어 → 동사 → 목적어**예요. 목적어는 언제나 동사 **뒤**에 와요.
- 순서를 바꾸면 뜻이 무너져요. Coffee likes me. 는 '커피가 나를 좋아한다'는 엉뚱한 말이 돼요.

## 규칙 1: I + 일반동사 + 목적어
- **I like** music. [아이 라익 뮤-직] — 저는 음악을 좋아해요.
- **I want** a new phone. [아이 원트 어 뉴- 포운] — 새 휴대폰을 갖고 싶어요.
- **I have** a car. [아이 해브 어 카-r] — 저는 차가 있어요. (가지고 있다)
- **I have** a brother. — 저는 남자 형제가 한 명 있어요.
- **You have** a nice bag. — 가방이 멋지네요. (직역: 당신은 멋진 가방을 가지고 있어요)
- 지금은 주어가 I와 you일 때만 써요. 주어가 '그, 그녀'일 때는 동사 모양이 바뀌는데, 초급 단계에서 배워요.

## 규칙 2: 일반동사 앞에는 am을 쓰지 않아요
be동사와 일반동사는 둘 다 '동사'라서 한 문장에 함께 쓰지 않아요. '저는 ~를 좋아해요'의 '~요'를 am으로 옮기고 싶어지지만 참으세요.
- ✗ I'm like coffee. → ✓ **I like** coffee.
- ✗ I'm want water. → ✓ **I want** water.

## 규칙 3: 주세요 — Can I have ~, please?
I want ~는 '나는 ~을 원한다'는 직설적인 말이라 주문할 때는 조금 퉁명스럽게 들릴 수 있어요. 가게에서는 다음 표현을 **통째로** 쓰세요. can은 '~해도 되나요?'라는 뜻으로, 초급 단계에서 자세히 배워요.
- **Can I have** a coffee, **please**? — 커피 한 잔 주시겠어요?
- **Can I have** a menu, **please**? — 메뉴판 좀 주시겠어요?
- 커피·물처럼 보통 세지 않는 것도 주문할 때 '한 잔'이라는 뜻으로 a coffee라고 해요.

## 자주 하는 실수
- ✗ I'm like coffee. → be동사 am을 빼요: **I like coffee.**
- 한국어 순서대로: ✗ I coffee like. → 동사가 둘째 자리: **I like coffee.**

## 확인 문제
?? '저는 음악을 좋아해요'를 영어로? :: I like music.
?? I'm want water. 에서 틀린 곳은? :: 'm(am)이에요. 일반동사 want와 be동사를 함께 쓰지 않아요. I want water.
?? 카페에서 '커피 한 잔 주시겠어요?'를 공손하게 말하면? :: Can I have a coffee, please?

## 요약
| 무엇 | 규칙 | 예 |
| 순서 | 주어 → 동사 → 목적어 | I like coffee. |
| 목적어 | '~을/를'에 해당, 동사 뒤 | I want a new phone. |
| 가지고 있다 | have | I have a car. |
| be동사와 함께? | 쓰지 않음 | ✗ I'm like… |
| 공손한 주문 | Can I have ~, please? | Can I have a menu, please? |`,
items: `like|좋아하다|I like coffee.|저는 커피를 좋아해요.
want|원하다, 갖고 싶다|I want a new phone.|새 휴대폰을 갖고 싶어요.
have|가지고 있다, (가족·친구가) 있다|I have a car.|저는 차가 있어요.
question|질문 [퀘스천]|I have a question.|질문이 있어요.
water|물 [워-러r]|I want water.|물을 원해요.
tea|차 (마시는 것) [티-]|I like tea.|저는 차를 좋아해요.
car|자동차 [카-r]|I have a car.|저는 차가 있어요.
brother|남자 형제 [브라더r]|I have a brother.|저는 남자 형제가 한 명 있어요.
new|새로운 [뉴-]|I want a new bag.|새 가방을 갖고 싶어요.
nice|멋진, 좋은 [나이스]|You have a nice bag.|가방이 멋지네요.
menu|메뉴판 [메뉴-]|Can I have a menu, please?|메뉴판 좀 주시겠어요?
can I have|~ 주시겠어요? (공손한 부탁)|Can I have a coffee, please?|커피 한 잔 주시겠어요?`,
ex: `I like coffee.|저는 커피를 좋아해요.|주어 + 동사 + 목적어
I like music.|저는 음악을 좋아해요.|[아이 라익 뮤-직]
I want a new phone.|새 휴대폰을 갖고 싶어요.|want = 원하다
I want coffee, not tea.|차 말고 커피를 원해요.|not tea = 차 말고
I have a car.|저는 차가 있어요.|가지고 있다 = have
I have a brother.|저는 남자 형제가 한 명 있어요.|가족이 있다도 have
I have a question.|질문이 있어요.|[아이 해브 어 퀘스천]
You have a nice bag.|가방이 멋지네요.|직역: 당신은 멋진 가방을 가지고 있어요
Can I have a coffee, please?|커피 한 잔 주시겠어요?|통째로: Can I have ~?
Can I have a menu, please?|메뉴판 좀 주시겠어요?|식당에서`,
quiz: `"저는 커피를 좋아해요"|I like coffee.|I'm like coffee.|I coffee like.|Coffee like I. >> 주어 → 동사 → 목적어, be동사는 쓰지 않아요.
"질문이 있어요"|I have a question.|There is I question.|I'm have a question.|I question have. >> 가지고 있다는 have.
영어 문장에서 목적어(~을/를)의 자리는?|동사 바로 뒤|주어 앞|문장 맨 앞|동사 앞 >> 주어 → 동사 → 목적어.
카페에서 공손하게 주문하는 말은?|Can I have a coffee, please?|Give me coffee.|I'm want coffee.|Coffee you have? >> Give me…는 명령처럼 들려요.
"I'm want water."를 바르게 고치면?|I want water.|I'm wants water.|Am I want water.|I water want. >> 일반동사 앞에 am을 쓰지 않아요.` },
]);
