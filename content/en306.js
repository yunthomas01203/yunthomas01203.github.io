/* 영어 306 — 초급 재설계 ①: be동사 정리 · 목적격과 소유격 · 3인칭 단수 -s · don't와 Do you ~? */
LL.replace('en', [
{ id: 'g10', lv: 2, t: 'grammar', u: '① be동사와 현재형', o: 100, title: 'be동사 정리: 나·너·그·그녀·우리·그들', sub: 'he, she, we, they와 am·is·are — 축약·부정·질문까지 한 표로', body: `
## 이 과에서 할 수 있게 되는 말
- **She's my sister.** [쉬즈 마이 씨스터r] — 그녀는 제 언니(여동생)예요.
- **We're from Korea.** [위어r 프럼 커리-어] — 우리는 한국에서 왔어요.
- **Are they your friends?** — 그 사람들 네 친구야? — **Yes, they are.**

입문 단계에서 I am, you are, this·that·it is와 not, 질문 만드는 법을 배웠어요. 이번 과에서는 남은 주어 he(그), she(그녀), we(우리), they(그들)를 더해서 be동사 표를 완성해요. 새로 외울 규칙은 거의 없고, **어떤 주어에 am·is·are 중 무엇을 쓰는지**만 정리하면 돼요.

## 왜 he, she를 자주 쓸까요
한국어는 말할 때 '그, 그녀'를 거의 쓰지 않고 이름이나 '그 사람'을 반복해요. 영어는 한 번 이름을 말한 뒤에는 **he, she로 바꿔 부르는 것**이 자연스럽고, 이름을 계속 반복하면 어색하게 들려요. 사람을 가리키는 이런 말을 **인칭대명사**라고 하고, 말하는 나는 1인칭, 듣는 너는 2인칭, 그 밖의 사람·물건은 3인칭이라고 불러요.

## 규칙 1: 주어 자리의 대명사 일곱 개
| 인칭 | 하나 | 여럿 |
| 1인칭 (말하는 사람) | I 나 | we 우리 |
| 2인칭 (듣는 사람) | you 너 | you 너희 |
| 3인칭 (그 밖) | he 그, she 그녀, it 그것 | they 그들, 그것들 |

- **he**는 남자 한 명, **she**는 여자 한 명, **it**은 물건·동물 하나예요.
- **they**는 사람이든 물건이든 여럿이면 다 써요.
- you는 한 명도 여럿도 같은 모양이에요.

## 규칙 2: 주어에 맞는 be동사
- **I** → **am**
- **he, she, it**, 그리고 한 사람·한 물건(Tom, my mom, this bag) → **is**
- **you, we, they**, 그리고 여럿(Tom and Jisu, my parents) → **are**
- be동사에는 '~이다' 말고 '**~에 있다**'라는 뜻도 있어요: He's **at home**. 그는 집에 있어요. / She isn't **at home** right now. 그녀는 지금 집에 없어요.

## 규칙 3: 줄임·부정·질문은 입문 때와 같아요
- 줄임: **he's, she's, it's, we're, they're** [히즈, 쉬즈, 잇츠, 위어r, 데어r]
- 부정: He **isn't** busy. / They **aren't** here.
- 질문과 짧은 대답: **Is he** your teacher? — **Yes, he is.** / **Are they** Korean? — **No, they aren't.**

## 자주 하는 실수
- he와 she 섞기: 한국어 '그'에는 성별 구별이 없어서 말할 때 자주 섞여요. 여자에게는 **she**, 남자에게는 **he**를 의식해서 연습하세요.
- 여럿인데 is: ✗ My parents is teachers. → ✓ My parents **are** teachers.

## 확인 문제
?? '우리는 학생이에요'를 영어로? :: We're students. 여럿이라 student 끝에 -s를 붙여요.
?? Tom and Jisu ___ my friends. 빈칸에 am, is, are 중 무엇? :: are. 두 사람이니까요.
?? Is she a doctor? 에 '아니요'라고 짧게 대답하면? :: No, she isn't.

## 요약
| 주어 | be동사 | 줄임 | 부정 |
| I | am | I'm | I'm not |
| he, she, it, 한 사람·물건 | is | he's, she's, it's | isn't |
| you, we, they, 여럿 | are | you're, we're, they're | aren't |
| 질문 | be동사를 주어 앞으로 | Is he…? / Are they…? | |`,
items: `he|그, 그 남자|He's my brother.|그는 우리 형이에요.
she|그녀, 그 여자|She's a doctor.|그녀는 의사예요.
we|우리|We're from Korea.|우리는 한국에서 왔어요.
they|그들, 그것들|They're my friends.|그들은 제 친구들이에요.
sister|여자 형제 (언니, 누나, 여동생)|She's my sister.|그녀는 제 언니예요.
doctor|의사|Is she a doctor?|그녀는 의사예요?
parents|부모님|My parents are very kind.|저희 부모님은 정말 친절하세요.
at home|집에 (있는)|She isn't at home right now.|그녀는 지금 집에 없어요.
ready|준비된|Are you ready?|준비됐어요?
right now|지금 당장, 바로 지금|He's busy right now.|그는 지금 바빠요.`,
ex: `I'm a student, and my sister is a nurse.|저는 학생이고, 우리 언니는 간호사예요.|and = 그리고
He's my brother.|그는 우리 형이에요.|he is → he's
She's a doctor.|그녀는 의사예요.|she is → she's
We're from Korea.|우리는 한국에서 왔어요.|we are → we're
They're my friends.|그들은 제 친구들이에요.|여럿이면 friends
She isn't at home right now.|그녀는 지금 집에 없어요.|be동사 = ~에 있다
Are you ready? — Yes, I am.|준비됐어요? — 네, 됐어요.|Yes 쪽 짧은 대답은 줄이지 않아요
Is he your teacher? — No, he isn't.|그분이 선생님이에요? — 아니요.|he로 물으면 he로 대답
Are they Korean? — Yes, they are.|그 사람들 한국인이에요? — 네.|they are
My parents are very kind.|저희 부모님은 정말 친절하세요.|parents = 여럿 → are
Tom and Jisu are in Busan now.|톰과 지수는 지금 부산에 있어요.|둘 이상이면 are`,
quiz: `"그녀는 의사예요"|She's a doctor.|She a doctor.|She are a doctor.|She's doctor a. >> she + is → she's.
"My parents ___ teachers."|are|is|am|be >> 여럿이면 are.
"Is he your brother?"에 '아니요'라고 짧게 대답하면?|No, he isn't.|No, he's not brother.|No, I'm not.|No, she isn't. >> he로 물으면 he로 대답해요.
'우리'에 해당하는 주어는?|we|us|our|they >> us, our는 다음 과에서 배우는 다른 자리의 모양이에요.
"그들은 지금 집에 없어요"|They aren't at home now.|They isn't at home now.|They don't at home now.|Them aren't at home now. >> they + are + not.` },

{ id: 'g10b', lv: 2, t: 'grammar', u: '① be동사와 현재형', o: 101, title: '대명사 ② "~을/를"과 "~의": me·him, my·his', sub: 'I → me → my — 자리에 따라 모양이 바뀌는 대명사', body: `
## 이 과에서 할 수 있게 되는 말
- **I like him.** [아이 라익 힘] — 저는 그 사람이 좋아요.
- **This is her bag.** [디스 이즈 허r 백] — 이건 그녀의 가방이에요.
- **Their house is big.** [데어r 하우스 이즈 빅] — 그들의 집은 커요.

앞 과에서 주어 자리에 쓰는 대명사(I, he, she, we, they)를 정리했어요. 그런데 '그를', '그녀의'처럼 주어가 아닌 자리에서는 같은 사람을 가리켜도 모양이 바뀌어요. 이번 과는 그 두 자리를 배워요.

## 왜 모양이 바뀔까요: 한국어는 조사를, 영어는 단어를 바꿔요
한국어는 '나는, 나를, 나의'처럼 '나'는 그대로 두고 뒤의 조사만 바꿔요. 영어 대명사는 조사가 없는 대신 **단어 모양 자체**가 바뀌어요.

| 한국어 | 나는 | 나를 | 나의 |
| 영어 | I | me | my |

입문 때 배운 my, your가 바로 '~의' 모양이었어요. 여기에 '~을/를' 모양이 더해지는 거예요.

## 규칙 1: 동사 뒤에는 '~을/를' 모양(목적격)
동사 뒤 목적어 자리, '~을/를, ~에게' 자리에 쓰는 모양을 **목적격**이라고 해요.
- **me** 나를, **you** 너를, **him** 그를, **her** 그녀를, **it** 그것을, **us** 우리를, **them** 그들을
- I like **him**. — 저는 그를 좋아해요. (✗ I like he.)
- This is my mom. I love **her**. — 이분이 저희 엄마예요. 저는 엄마를 사랑해요.
- with(~와 함께), for(~를 위해) 같은 짧은 말 뒤에도 이 모양을 써요: with **me**, for **you**, with **us**.

## 규칙 2: 명사 앞에는 '~의' 모양(소유격)
명사 앞에 붙어 '누구의 것인지' 나타내는 모양을 **소유격**이라고 해요.
- **my** 나의, **your** 너의, **his** 그의, **her** 그녀의, **its** 그것의, **our** 우리의, **their** 그들의
- **his** car 그의 차, **her** bag 그녀의 가방, **their** house 그들의 집
- **her**는 '그녀를'과 '그녀의'가 같은 모양이에요: I like **her**. / **her** bag
- **its**(그것의)와 **it's**(it is의 줄임)는 소리가 같아서 원어민도 자주 헷갈려요. 아포스트로피가 **없는** its가 '그것의'예요: I have a cat. **Its** name is Nabi.

## 한국어 '우리'와 영어 our
한국어는 '우리 엄마, 우리 회사, 우리 집'처럼 혼자의 것도 '우리'라고 해요. 영어는 **실제 주인**을 따져요. 내 엄마는 **my mom**, 내가 다니는 회사는 **my company**예요. our는 정말 여럿이 함께 가진 것에 써요. 같은 반 친구끼리 '우리 선생님'은 **our teacher**, 같이 사는 가족끼리 '우리 집'은 **our house**예요.

## 자주 하는 실수
- 동사 뒤에 주격: ✗ I love she. → ✓ I love **her**.
- 혼자의 엄마를 our로: ✗ Our mom is a nurse. (나 혼자 말할 때) → ✓ **My** mom is a nurse.

## 확인 문제
?? '저는 그녀를 좋아해요'를 영어로? :: I like her.
?? '그들의 차'를 영어로? :: their car
?? its와 it's 중 '그것의'는? :: its. it's는 it is의 줄임이에요.

## 요약
| 주격 (~은/는) | 목적격 (~을/를) | 소유격 (~의) |
| I | me | my |
| you | you | your |
| he | him | his |
| she | her | her |
| it | it | its |
| we | us | our |
| they | them | their |`,
items: `me|나를, 나에게|Call me later.|나중에 전화해.
him|그를, 그에게|I like him.|저는 그 사람이 좋아요.
her|그녀를; 그녀의|I love her.|저는 그녀를 사랑해요.
us|우리를, 우리에게|Come with us!|우리랑 같이 가요!
them|그들을, 그것들을|I know them.|저는 그 사람들을 알아요.
his|그의|Is that his car?|저게 그 사람 차예요?
its|그것의 (아포스트로피 없음)|Its name is Nabi.|그것의 이름은 나비예요.
our|우리의|Our teacher is very kind.|우리 선생님은 정말 친절하세요.
their|그들의|Their house is big.|그들의 집은 커요.
with|~와 함께|Come with me.|나랑 같이 가요.
for|~를 위한, ~에게 주는|Is this for me?|이거 저 주는 거예요?
house|집 (건물)|Their house is very old.|그들의 집은 아주 오래됐어요.`,
ex: `I like him.|저는 그 사람이 좋아요.|동사 뒤 → him
This is her bag.|이건 그녀의 가방이에요.|her = 그녀의
Is that his car?|저게 그 사람 차예요?|his = 그의
Our teacher is very kind.|우리 선생님은 정말 친절하세요.|우리 반 모두의 선생님 → our
Their house is big.|그들의 집은 커요.|their = 그들의
This is my mom. I love her.|이분이 저희 엄마예요. 저는 엄마를 사랑해요.|her = 그녀를
I have a cat. Its name is Nabi.|저는 고양이가 있어요. 이름이 나비예요.|its = 그것의
Is this for me?|이거 저 주는 거예요?|for 뒤 → me
Come with us!|우리랑 같이 가요!|with 뒤 → us (부탁·명령 문장은 다음 과에서)
My mom is a nurse.|저희 엄마는 간호사예요.|혼자의 엄마는 my mom`,
quiz: `"그 고양이 이름이 뭐예요?"|What's its name?|What's it's name?|What's it name?|What's his's name? >> its = 그것의. it's는 it is.
"저는 그녀를 좋아해요"|I like her.|I like she.|I like hers.|I like she's. >> 동사 뒤에는 목적격.
"그들의 집"|their house|they house|them house|there house >> their = 그들의. there(거기)와 소리가 같아요.
"우리 선생님은 친절해요"(같은 반 친구끼리)|Our teacher is kind.|Us teacher is kind.|We teacher is kind.|Ours teacher is kind. >> 명사 앞에는 소유격 our.
동사 바로 뒤에 오는 대명사 모양은?|목적격 (me, him)|주격 (I, he)|소유격 (my, his)|아무 모양이나 >> I like him.` },

{ id: 'g11', lv: 2, t: 'grammar', u: '① be동사와 현재형', o: 102, title: '일반동사 현재형: She likes — 3인칭 단수 -s', sub: '주어가 그·그녀·그것이면 동사 끝에 -s, have는 has', body: `
## 이 과에서 할 수 있게 되는 말
- **She works at a bank.** [쉬 웍스 앳 어 뱅크] — 그녀는 은행에서 일해요.
- **My brother lives in Busan.** [마이 브라더r 리브즈 인 부산] — 우리 형은 부산에 살아요.
- **He has two cats.** [히 해즈 투- 캣츠] — 그는 고양이가 두 마리 있어요.

입문 단계에서 I like, I want, I have처럼 주어가 I나 you인 문장을 만들었어요. 앞 과에서 he, she, they를 배웠으니, 이제 이 주어들과 일반동사를 함께 써 봐요. 이때 딱 하나 달라지는 점이 있어요.

## 왜 -s를 붙일까요
한국어 동사는 주어가 누구든 '일해요' 그대로예요. 영어도 대부분 그대로인데, **지금·평소의 일**을 말하는 동사 모양(**현재형**)에서 주어가 **3인칭 단수**일 때만 동사 끝에 -s를 붙여요. 3인칭 단수는 '나·너가 아닌 한 사람이나 한 물건'이에요. -s를 빼도 뜻은 통하지만 원어민 귀에는 바로 틀린 문장으로 들려요. 상급 학습자도 말할 때 자주 빠뜨리니 처음부터 입에 붙이세요.

## 규칙 1: 누가 3인칭 단수일까요
- **he, she, it**
- 한 사람의 이름이나 한 사람·한 물건: **Tom**, **my mom**, **this bag**
- 여럿(they, my parents, Tom and Jisu)과 I, you, we는 -s를 붙이지 않아요.
- **everyone**(모두), **everybody**는 뜻은 여럿이지만 문법에서는 한 명으로 취급해요: Everyone **knows** him.

| 주어 | 동사 |
| I, you, we, they, 여럿 | work, live, like, have |
| he, she, it, 한 사람·물건 | work**s**, live**s**, like**s**, **has** |

## 규칙 2: -s 붙이는 법
- 대부분 **+s**: work → work**s**, play → play**s**, like → like**s**
- -s, -sh, -ch, -x, -o로 끝나면 **+es**: watch → watch**es**, go → go**es**, do → do**es**, fix → fix**es**
- 자음 + y로 끝나면 **y를 i로 바꾸고 +es**: study → stud**ies**, try → tr**ies**. 모음 + y는 그대로 +s: play → plays
- **have**만 특별히 **has**예요. ✗ haves

## 규칙 3: -s의 세 가지 소리
- [스]: 울리지 않는 소리(p, t, k, f) 뒤 — works [웍스], likes [라익스]
- [즈]: 울리는 소리와 모음 뒤 — plays [플레이즈], lives [리브즈], goes [고우즈]
- [이즈]: s, sh, ch, x 소리 뒤 — watches [와치즈], fixes [픽시즈]

## 자주 하는 실수
- -s 빠뜨리기: ✗ She work here. → ✓ She **works** here.
- 여럿에 -s 붙이기: ✗ My parents lives in Daegu. → ✓ My parents **live** in Daegu.

## 확인 문제
?? She ___ in Busan. (live) :: lives
?? watch의 3인칭 단수형은? :: watches
?? have를 주어 he와 쓰면? :: has (He has two cats.)

## 요약
| 무엇 | 규칙 | 예 |
| 언제 -s | 현재형 + 3인칭 단수 주어 | She works. |
| 기본 | +s | likes, plays |
| -s·-sh·-ch·-x·-o | +es | watches, goes |
| 자음 + y | -ies | studies |
| 특별 | have → has | He has a car. |
| 여럿·I·you | 그대로 | They work. |`,
items: `work|일하다|She works at a bank.|그녀는 은행에서 일해요.
live|살다|My brother lives in Busan.|우리 형은 부산에 살아요.
has|have의 3인칭 단수형 (가지고 있다)|He has two cats.|그는 고양이가 두 마리 있어요.
watch|보다 (TV, 경기 등)|She watches TV every evening.|그녀는 매일 저녁 TV를 봐요.
go|가다|He goes to school by bus.|그는 버스로 학교에 다녀요.
study|공부하다|My sister studies English.|우리 언니는 영어를 공부해요.
know|알다|Everyone knows him.|모두가 그를 알아요.
everyone|모두 (단수 취급)|Everyone likes her.|모두가 그녀를 좋아해요.
speak|말하다 (언어를)|She speaks Korean.|그녀는 한국어를 해요.
by bus|버스로|I go to work by bus.|저는 버스로 출근해요.`,
ex: `My father works at a bank.|우리 아버지는 은행에서 일하세요.|3인칭 단수 + -s
She watches TV every evening.|그녀는 매일 저녁 TV를 봐요.|-ch로 끝나면 + es
He has two brothers.|그는 형제가 둘 있어요.|have → has
My sister studies English.|우리 언니는 영어를 공부해요.|study → studies
Jisu likes coffee.|지수는 커피를 좋아해요.|한 사람의 이름도 3인칭 단수
I live in Seoul, but my brother lives in Busan.|저는 서울에 살지만 형은 부산에 살아요.|I live / he lives
My parents live in Daegu.|부모님은 대구에 사세요.|여럿이면 -s 없음
Everyone knows him.|모두가 그를 알아요.|everyone = 한 명 취급
He goes to school by bus.|그는 버스로 학교에 다녀요.|go → goes
She speaks Korean and English.|그녀는 한국어와 영어를 해요.|speak → speaks`,
quiz: `"She ___ in Busan." (live)|lives|live|living|is live >> 3인칭 단수 주어 + 동사-s.
"watch"의 3인칭 단수형은?|watches|watchs|watchies|watch >> -ch로 끝나면 + es.
"He ___ two sisters." (have)|has|haves|have|is have >> have의 3인칭 단수형은 has.
"study"의 3인칭 단수형은?|studies|studys|studyes|studis >> 자음 + y → ies.
"Everyone ___ him." (know)|knows|know|knowing|are knowing >> everyone은 한 명으로 취급해요.
"My parents ___ in Daegu." (live)|live|lives|living|is live >> 여럿이면 -s를 붙이지 않아요.` },

{ id: 'g11b', lv: 2, t: 'grammar', u: '① be동사와 현재형', o: 103, title: "don't와 Do you ~?: 일반동사의 부정과 질문", sub: "도우미 do/does — Does she work here? · 명령문과 Don't ~!", body: `
## 이 과에서 할 수 있게 되는 말
- **I don't eat meat.** [아이 돈트 잇- 미-트] — 저는 고기를 안 먹어요.
- **Do you like spicy food?** — **Yes, I do.** — 매운 음식 좋아해요? — 네.
- **Does she work here?** — **No, she doesn't.** — 그녀가 여기서 일해요? — 아니요.
- **Don't worry.** [돈트 워-리] — 걱정 마세요.

be동사 문장은 not을 be 뒤에 넣고, 질문은 be를 앞으로 옮겼죠(I'm not…, Are you…?). 그런데 like, work 같은 일반동사는 그렇게 할 수 없어요. ✗ I like not coffee. ✗ Like you coffee? 이번 과에서는 일반동사의 부정과 질문을 배워요.

## 왜 do가 필요할까요
일반동사는 스스로 not을 달거나 주어 앞으로 나가지 못해요. 그래서 **do**라는 도우미가 대신 not을 달고 앞으로 나가요. 이렇게 다른 동사를 돕는 동사를 **조동사**라고 해요. do가 일을 맡으면 원래 동사는 아무것도 붙지 않은 **동사원형**으로 돌아가요. 3인칭 단수의 -s도 도우미가 가져가서 **does**가 돼요.

## 규칙 1: 부정 — don't / doesn't + 동사원형
- I **don't** eat meat. — don't = do not
- He **doesn't** drink coffee. — doesn't = does not. ✗ He doesn't drinks.
- We **don't** have a car. / She **doesn't** live here.

## 규칙 2: 질문 — Do / Does + 주어 + 동사원형?
| 평소 문장 | 질문 | 짧은 대답 |
| You like coffee. | **Do** you like coffee? | Yes, I **do**. / No, I **don't**. |
| She works here. | **Does** she **work** here? | Yes, she **does**. / No, she **doesn't**. |
| They speak English. | **Do** they speak English? | Yes, they **do**. |

- 짧은 대답에는 do, does를 써요. ✗ Yes, I like.

## 규칙 3: 명령문 — 동사원형으로 시작
'~하세요, ~해'라고 시킬 때는 주어 없이 **동사원형**으로 문장을 시작해요. 하지 말라고 할 때는 앞에 **Don't**를 붙여요. 끝에 please를 붙이면 부탁이 돼요.
- **Sit down, please.** 앉으세요. / **Wait a minute!** 잠깐만요!
- **Don't worry.** 걱정 마세요. / **Don't be late.** 늦지 마세요. (be동사도 명령문에서는 Don't be ~)

## 자주 하는 실수
- be동사로 부정하기: ✗ I'm not like coffee. → ✓ I **don't like** coffee. 한국어 '안'을 not으로 옮기고 싶어지지만, 일반동사에는 don't예요.
- does 뒤에 -s 또 붙이기: ✗ Does she works here? → ✓ Does she **work** here?

## 확인 문제
?? He drinks coffee. 를 부정문으로 바꾸면? :: He doesn't drink coffee.
?? You like cats. 를 질문으로 바꾸면? :: Do you like cats?
?? '걱정하지 마세요'를 영어로? :: Don't worry.

## 요약
| 하고 싶은 말 | 형태 | 예 |
| ~하지 않아요 | don't / doesn't + 원형 | He doesn't eat meat. |
| ~해요? | Do / Does + 주어 + 원형? | Does she work here? |
| 짧은 대답 | Yes, 주어 + do/does. | No, she doesn't. |
| ~하세요 | 동사원형 ~ (please) | Sit down, please. |
| ~하지 마세요 | Don't + 원형 | Don't worry. |
| be동사 문장은? | 그대로 be + not / be 앞으로 | I'm not busy. |`,
items: `don't|do not의 줄임 (~하지 않다, ~하지 마)|I don't eat meat.|저는 고기를 안 먹어요.
doesn't|does not의 줄임|He doesn't drink coffee.|그는 커피를 안 마셔요.
eat|먹다|I don't eat breakfast.|저는 아침을 안 먹어요.
drink|마시다|Do you drink coffee?|커피 마셔요?
meat|고기|She doesn't eat meat.|그녀는 고기를 안 먹어요.
spicy|매운|Do you like spicy food?|매운 음식 좋아해요?
breakfast|아침 식사|He doesn't eat breakfast.|그는 아침을 안 먹어요.
worry|걱정하다|Don't worry.|걱정 마세요.
sit down|앉다|Sit down, please.|앉으세요.
wait|기다리다|Wait a minute!|잠깐만요!
English|영어|Do they speak English?|그 사람들 영어 해요?`,
ex: `I don't eat meat.|저는 고기를 안 먹어요.|don't + 동사원형
He doesn't eat breakfast.|그는 아침을 안 먹어요.|doesn't + 동사원형
I don't drink coffee in the evening.|저는 저녁에는 커피를 안 마셔요.|in the evening = 저녁에
Do you like spicy food? — Yes, I do.|매운 음식 좋아해요? — 네, 좋아해요.|짧은 대답은 do로
Does your sister live in Seoul? — No, she doesn't.|언니가 서울에 살아요? — 아니요.|does + 동사원형
Do they speak English? — Yes, they do.|그 사람들 영어 해요? — 네.|they → do
Does it work? — Yes, it does.|그거 작동해요? — 네.|it → does
Don't worry.|걱정 마세요.|명령문의 부정
Sit down, please.|앉으세요.|동사원형으로 시작
Wait a minute!|잠깐만요!|명령문
Don't be late.|늦지 마세요.|be동사 명령문의 부정`,
quiz: `"그는 커피를 안 마셔요"|He doesn't drink coffee.|He doesn't drinks coffee.|He don't drink coffee.|He not drinks coffee. >> doesn't + 동사원형.
"Does she ___ English?" (speak)|speak|speaks|speaking|spoke >> does가 -s를 가져가요.
"Do you like cats?"에 '네'라고 짧게 대답하면?|Yes, I do.|Yes, I like.|Yes, I am.|Yes, I do like cats do. >> 짧은 대답은 do로 끝내요.
"저는 고기를 안 먹어요"|I don't eat meat.|I'm not eat meat.|I no eat meat.|I eat not meat. >> 일반동사의 부정은 don't.
"걱정하지 마세요"|Don't worry.|Not worry.|You don't worry.|No worry you. >> 하지 말라는 명령은 Don't + 동사원형.` },
]);
