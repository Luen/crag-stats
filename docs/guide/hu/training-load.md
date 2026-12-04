# Edzésterhelés

Az **Edzésterhelés** kártya (és a dedikált [`/training-load`](/training-load) oldal) megbecsüli, mennyire keményen másztál mostanában ahhoz képest, amihez a tested hozzá van szokva. A hirtelen növekedés az az időszak, amikor az ujj- és vállsérülések a leggyakrabban előfordulnak. A műszerfal kártyája a legutóbbi 12 hetet foglalja össze; az oldal 26 hetet mutat, plusz egy 28 napos napi terhelési sávot.

## 1. Mászásonkénti terhelés

Minden mászás kap egy terhelési pontszámot:

> **terhelés = 10 × intenzitás × stílus szorzó**

Az **Intenzitás** összehasonlítja a mászás nehézségi fokát az **elmúlt 12 hónap legnehezebb sikeres mászásával** ugyanabban a szakágban. Az utakat Ewbank-skálán, a bouldereket pedig V-skálán hasonlítjuk össze.

| Nehézség a 12 havi maximumodhoz képest                                          | Intenzitás |
| ------------------------------------------------------------------------------- | ---------- |
| Maximumon                                                                       | 1,0        |
| 2 Ewbank fokozattal (1 V-fokozattal) alatta                                     | 0,5        |
| 4 Ewbank fokozattal (2 V-fokozattal) alatta                                     | 0,25       |
| A maximumod felett (új egyéni csúcs)                                            | akár 1,5   |
| Egy nehézségi fok nélküli út vagy egy theCrag Projekt (lásd alább) próbálgatása | 1,0        |
| Fokozat nélküli sikeres mászás, vagy nem volt sikeres mászás 12 hónapon belül   | 0,3        |

A határaid közelében történő mászás sokkal többet számít, mint a jóval alatta lévő kilométergyűjtés. Tíz könnyű út napja és egy egyetlen projekten töltött nap hasonló eredményt adhat.

**Fokozat nélküli és megjelölt projektek:** a kísérlet, a kötélbe ülve végzett próba vagy bármely más sikertelen bejegyzés **a saját maximumodon végzett mászásnak** számít, ha az útnak **nincs fokozata**, vagy ha a theCrag **Project** jelöléssel látta el (ezt az opcionális útadatimport hozza be). A fokozat nélküli utak, amiket próbálgatsz, általában a határaid közeli új vonalak; a zászló a biztos eset, ha rendelkezésre áll. Ugyanezek a próbálkozások a határhoz közeli részarányba is beleszámítanak. Ha te magad adtál nehézségi fokot a rögzítéshez a theCrag-en, akkor azt a fokozatot használjuk helyette. Egy fokozat nélküli _sikeres mászás_ továbbra is könnyűnek (0,3) számít, mivel egy névtelen könnyű út nem tűnhet határon lévő napnak.

**Stílus szorzó:** egy elölmászással történő teljesítés 1,0. A próbálkozások és a hang-dogok 0,8-at érnek, mert egy út próbálgatása is valódi erőfeszítés. A felsőbiztosítás vagy a másodmászás ezen felül további 0,8× szorzót kap.

## 2. Fáradtság és edzettség

A napi terhelést kétféleképpen átlagoljuk, mindkettőt a közelmúltbeli napok felé súlyozva:

- **Fáradtság (akut):** 7 napos exponenciálisan súlyozott átlag.
- **Edzettség (krónikus):** 28 napos exponenciálisan súlyozott átlag.

## 3. Akut : krónikus arány

**arány = fáradtság ÷ edzettség**

| Arány     | Állapot           | Jelentés                                                                        |
| --------- | ----------------- | ------------------------------------------------------------------------------- |
| —         | Pihenés           | Nincs mostani naplózás                                                          |
| < 0,8     | Szokásos alatt    | A szokásosnál könnyebb: friss, formaélesítés (tapering) vagy csökkenő edzettség |
| 0,8 – 1,3 | Ideális tartomány | Összhangban azzal, amihez hozzá vagy szokva                                     |
| 1,3 – 1,5 | Növekvő terhelés  | A szokásosnál több mászás; figyelj oda a regenerációra                          |
| > 1,5     | Hirtelen ugrás    | Nagy ugrás; a túlerőltetésből eredő sérülésekkel leginkább összefüggő zóna      |

Ezek a tartományok a sporttudományban és a mászóedzésben használt akut:krónikus terhelési arányból származnak. Tekintsd őket figyelmeztetésnek, ne diagnózisnak.

## Szintén a kártyán / oldalon

- **Heti terhelés:** az egyes hetek összterhelése (12 a kártyán, 26 az oldalon). Az aktuális hetet a kiemelt sáv jelzi.
- **Napi terhelés (oldal):** az elmúlt 28 nap intenzitással súlyozott terhelése, a pihenőnapokat is beleértve.
- **Határközeli teljesítések · 28 nap:** az elmúlt 28 nap sikeres mászásai a 12 havi maximumod 2 Ewbank fokozatán (1 V-fokozatán) belül.
- **Határközeli részarány:** az elmúlt 28 nap nehézségi fokkal rendelkező mászásainak százalékos aránya, amelyek a határod közelében voltak. A több héten át tartó magas részarány sok határon történő mászást jelent; fontold meg a pihenőheteket.
- **Utolsó 7 / 28 nap:** mászások, sikeres teljesítések, aktív és pihenőnapok, megmászott magasság és teljesítési arány.

## Megjegyzések

- **Csak az számít, amit naplózol.** A teremedzések, a fingerboard-ozás és egyéb nem naplózott edzések láthatatlanok.
- **A fokozatok pontatlanok lehetnek**, egy túl értékelt (soft) vagy alul értékelt (sandbagged) út pedig torzítja az intenzitást.
- **Az arányhoz előzmények kellenek.** Kevesebb mint pár hétnyi naplózás mellett az „edzettség” alacsony, és az arány ugrándozik.

Projekt utak esetén a személyes nehézségi foknak a mászásból vagy egy megmászott hosszból (vagy a CSV Ascent Grade mezőből) kell származnia. Az útról másolt tényleges nehézségi fok csak végső megoldás, így nem bírálja felül a maximumon történő Projekt-feltételezést.
