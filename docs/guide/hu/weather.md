# Időjárás

A Crag Stats képes gyorsítótárazni a **napi szabadtéri időjárást** azoknál a mászásoknál, amelyek rendelkeznek koordinátákkal, majd ezt jelvényekhez, az irányítópulton és a mászónaplóban, valamint a különböző időjárási körülmények közötti mászóteljesítményed összehasonlítására használja.

## Bekapcsolás

Alapértelmezés szerint kikapcsolva. A szerver tulajdonosa beállítja a `WEATHER_IMPORT=true` értéket a `.env` fájlban, majd újraindítja a rendszert. Minden sikeres mászókönyv-szinkronizálás vagy CSV-feltöltés után, a háttérben futó importálási ütemterv szerint (`IMPORT_CRON`, alapértelmezés szerint naponta), valamint a **Settings → Import weather** (Beállítások → Időjárás importálása) menüpontból a Crag Stats futtatásonként legfeljebb **50** hiányzó kültéri napot kér le az [Open-Meteo](https://open-meteo.com/) történelmi időjárási API-jából, a legrégebbi mászónapokkal kezdve, a lekérések között legalább **1,1 másodperc** várakozási idővel. A Beállítások művelet a háttérben indítja el a futtatást, így az oldalnak nem kell megvárnia a teljes köteget. A törlés (Wipe) üríti a gyorsítótárat.

Az Open-Meteo ingyenes, nem kereskedelmi szintje személyes, saját tárhelyen futtatott telepítésekhez készült. Kereskedelmi, több ügyfelet kiszolgáló szolgáltatásnál csak a feltételek és a fizetős lehetőségek áttekintése után engedélyezd.

## Milyen adatok kerülnek lekérésre

- **Csak szabadtéri** — a valószínűleg teremi / műfalas utak kimaradnak (ugyanaz a heurisztika, mint a céloknál).
- **Koordináták szükségesek** — az útnak rendelkeznie kell szélességi és hosszúsági fokkal (a theCrag szinkronizálásból vagy CSV mászónaplók esetén az útadat-importálásból).
- **Múltbeli napok** — a mai UTC szerinti dátum kimarad; az archívum gyakran hiányos az aktuális napra vonatkozóan.
- **Közös gyorsítótár-kulcs** — a szélesség/hosszúság **egy tizedesjegyre** kerekítve szerepel, így az egy mászóhelyen (crag) található közeli utak osztoznak egy napi soron.

Tárolt mezők: napi max/min hőmérséklet (°C), csapadék (mm), WMO időjárás-kód, átlagos páratartalom, valamint max/átlagos 10 m-es szél (km/h). A hőmérséklet (°C vagy °F), a szél (km/h vagy mph) és a csapadék (mm vagy in) kijelzési egységei a **Beállítások → Megjelenítés és láthatóság** menüpontban választhatók ki.

## Jelvények

Amint egy nap adatai bekerülnek a gyorsítótárba, ezek a jelvények feloldhatók bármely aznapi, az adott helyszínen történt **szabadtéri** megmászással (a kísérletek is számítanak; a teremi/műfalas sorok kimaradnak, még ha azonos koordinátákon is osztoznak):

| Jelvény               | Szabály                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------- |
| **Hőhullám**          | Napi csúcshőmérséklet ≥ 35°C                                                                  |
| **Fagyott pillanat**  | Napi minimumhőmérséklet ≤ 0°C                                                                 |
| **Esőnap**            | ≥ 1 mm csapadék, ami nem hóként van osztályozva                                               |
| **Mászás hóban**      | WMO hó-kódok (71–77, 85–86), vagy ≥ 1 mm csapadék ≤ 1°C-os csúcshőmérséklettel                |
| **Elfújta a szél**    | Napi max 10 m-es szél ≥ 50 km/h                                                               |
| **Szikrázó napsütés** | Csúcshőmérséklet 15–25°C, mért csapadék < 0,1 mm, nem hó/vihar WMO-kód                        |
| **Párás**             | Átlagos páratartalom ≥ 85%                                                                    |
| **Viharmászás**       | Egy **megmászás** (send) egy olyan napon, amikor ≥ 10 mm nem hó jellegű csapadék hullott      |
| **Négy évszak**       | Szerezd meg a Hőhullám, Fagyott pillanat, Esőnap és Mászás hóban jelvényeket legalább egyszer |

`WEATHER_IMPORT` nélkül (vagy amíg a korábbi adatok nincsenek lekérve) ezek a jelvények zárolva maradnak akkor is, ha ilyen körülmények között másztál. A „hőségsorozat” (sok forró nap egy héten belül) későbbre van halasztva.

## Időjárás részletei oldal

Nyisd meg az [Időjárást](/weather) az elemzési oldalsávról vagy az irányítópult bármelyik időjárás-kártyájának címére kattintva. Az irányítópult tömör formában mutatja a körülményeket és a napi csúcshőmérséklet/megmászási arány összefoglalót, ha egyértelmű jelzés érkezik. Ha nincs egyértelmű jelzés, a teljesítmény megőrzi a részletes sávokat és vezérlőket; a részletező oldal mindig a teljes nézetet kínálja. A mentett irányítópult-kártyák láthatósága és elhelyezkedése továbbra is érvényben marad.

A részletező oldal csoportosításai és mérőszámai mentésre kerülnek az URL-ben (`group=temperature|conditions`, `measure=sendRate|nearLimit|onsightFlash`), így könyvjelzőzhetsz egy nézetet, és használhatod a Vissza/Előre gombokat. Az időjárási mintázatok összefüggéseket mutatnak. Belőlük sem ajánlások, sem ok-okozati kapcsolatok nem következnek.

A **Lefedettség és helyszínminőség** elkülöníti a használható gyorsítótárazott helyszín-napokat, az ellenőrzött, de nem elérhető időjárású napokat és a még nem ellenőrzött napokat (beleértve a mait és a jövőbeli dátumokat). A valid dátummal, de beazonosított helyszín nélkül rendelkező szabadtéri megmászások külön kerülnek elszámolásra: ezekhez nem rendelhető helyszín-nap, és kimaradnak az adott nevezőből. A körülményeknél minden szabadtéri bejegyzés számít. A teljesítménynél csak a sikeres megmászások és a kísérletek számítanak. Az importálási és helyszín-vezérlők a Beállításokban maradnak, de a bejelentkezett tulajdonos számára az Időjárás oldalról is elérhető rájuk egy hivatkozás.

Gyorsítótárazott szabadtéri időjárási adatok hiányában az oldal elmagyarázza az importálás működését. A kevés adattal rendelkező gyorsítótárak még mutatják a körülményeket, miközben a teljesítmény a minimális minta meglétére vár. Az Időjárás megtekintése soha nem indít adatlekérést a szolgáltatótól.

## Időjárási körülmények

Az irányítópulton az **Időjárási körülmények** kártya akkor jelenik meg, ha legalább egy szabadtéri mászónaphoz van gyorsítótárazott időjárási adat; `WEATHER_IMPORT` nélkül (vagy az első lekérés befejezése előtt) rejtve marad. Mint bármely más kártya, ez is megjeleníthető, elrejthető vagy áthelyezhető a Beállítások → Irányítópult menüpontban.

- A **Napok** valójában _helyszín-napok_: egy naptári nap egy adott gyorsítótárazott helyszínen (egy tizedesjegyre kerekített szélesség/hosszúság). A két különböző mászóhelyen töltött nap kétszer számít; a műfalas és egyéb valószínűleg teremben végzett utak soha nem számítanak bele.
- A **Lefedettség** összehasonlítja a gyorsítótárazott időjárással rendelkező napokat az összes olyan szabadtéri nappal, amelyhez tartoznak útkoordináták. A használható gyorsítótárazott adatok nélküli napok (beleértve a nem ellenőrzött és az ellenőrzött, de nem elérhető napokat) „használható időjárás nélküli” napként szerepelnek, és kimaradnak a körülmények nézet minden más statisztikájából.
- A **Legforróbb / leghidegebb mászás** a nap maximális és minimális hőmérsékletét veszi alapul. A hivatkozás az adott napi legkorábban naplózott theCrag megmászáshoz vezet.
- A **Napok megoszlása** a tökéletes, esős, havas, fagyos és forró napokat mutatja a gyorsítótárazott időjárással rendelkező napok arányában, ugyanazokat a szabályokat használva, mint a fenti jelvények (eső ≥ 1 mm és nem hó, hó-kódok, minimum ≤ 0°C, maximum ≥ 35°C). Egy nap több sorban is szerepelhet, például egy fagyos, havas nap.
- A **Tökéletes** nap egy ideális nap (csúcs 15–25°C, száraz, nincs hó vagy vihar), ami egyúttal szélcsendes is (max szél 25 km/h alatt), nem párás (átlagos páratartalom 85% alatt), és éjszaka is fagypont felett maradt. Ha a szél, a páratartalom vagy a minimumhőmérséklet hiányzik egy napnál, az nem számít tökéletesnek.
- A **Napi csúcs** egy kis hisztogram az egyes napok maximális hőmérsékletéről 5°C-os egységekbe sorolva, a választott hőmérsékleti egységgel felcímkézve. A tartományok tartalmazzák az alsó értéket, de nem tartalmazzák a felsőt (például 0–<5°C vagy 32–<41°F).

Ezek a legközelebbi rácscellára vonatkozó modellértékek, nem hivatalos éghajlati normák vagy a falnál mért adatok.

## Időjárás és teljesítmény

Amint legalább **20** szabadtéri helyszín-nap rendelkezik gyorsítótárazott időjárással, az **Időjárás és teljesítmény** részletes nézet összehasonlítja, hogyan alakult a szabadtéri mászásod a különböző időjárási körülmények között. Ezt megelőzően azt mutatja, hogy eddig hány alkalmas helyszín-nap került gyorsítótárazásra. Az irányítópult összefoglalója rejtve marad, amíg nincs gyorsítótárazott időjárás, és a Beállítások → Irányítópult menüpontban mozgatható vagy elrejthető; a részletező oldal továbbra is elérhető marad egy magyarázó szöveggel az adatok hiányáról.

**Mi kerül elszámolásra.** Azok a szabadtéri megmászások (send) és kísérletek (attempt) (ugyanaz a tick-osztályozás, mint bárhol máshol), amelyek helyszín-napjához van gyorsítótárazott időjárás. A műfalas utak, a nem megmászásnak vagy kísérletnek minősülő bejegyzések (tick), valamint az időjárási helyszín nélküli megmászások kimaradnak. Azon megmászások is beletartoznak, amelyek időjárási adatai egy közeli helyszínről vagy területpoligonból származnak; a nézet jelzi is, hány ilyen van.

A tömör irányítópult-összefoglaló a napi csúcs/megmászási arányt mutatja. A jelzés nélküli alapértelmezett nézet és a részletező oldal is kínálja az alábbi két vezérlőt.

**Csoportosítás:**

- **Napi csúcs:** 10° alatt, 10–17°, 18–24°, 25–29° és 30°+. Minden sáv tartalmazza az alsó értékét, és közvetlenül a következő előtt ér véget, hasonlóan a mászónapló hőmérsékleti tartományaihoz.
- **Körülmények:** Ideális, Száraz (mért csapadék 1 mm alatt és nincs hó; a hiányzó csapadékadat ismeretlennek számít, nem száraznak), Esős, Havas, Forró, Fagyos, Szélcsendes (max szél 25 km/h alatt) és Szeles (≥ 50 km/h), a fenti jelvény/mászónapló szabályok szerint. Egy nap több körülményhez is tartozhat. A 25 és 50 km/h közötti mért szél sem a Szélcsendes, sem a Szeles kategóriába nem tartozik bele.

**Mérőszámok:**

- **Sikerarány:** a sikeres megmászások aránya az összes sikeres megmászás és kísérlet között.
- **Limit közeli:** a fokozattal rendelkező megmászások aránya, amelyek 2 fokozaton belül vannak (1 V-fokozat a V-skálán) az aznapot megelőző 365 nap **azonos stílusú és nehézségi skálájú** legnehezebb szabadtéri megmászásához képest. A trad mászást a traddal, a sportmászást a sporttal hasonlítjuk össze, a V-skálát és az utak nehézségi fokozatait pedig soha nem keverjük. Mivel a legutóbbi legjobb teljesítményedet használjuk az örökös legjobb helyett, az évek alatti fejlődésed nem fogja a közelmúltbeli időjárást jobbnak feltüntetni. Azok a megmászások, amelyeknél nincs korábbi azonos stílusú mászás abban az évben, valamint a fokozat nélküli mászások kimaradnak ebből a mérőszámból.
- **Onsight/flash:** az onsight és flash mászások aránya a megmászásokon belül.

**Hogyan értelmezzük őszintén?**

- Minden oszlop az adott sáv arányát mutatja; a vonal az összteljesítményed arányát jelzi. Egy sávnak legalább **10** megmászásra (az adott mérőszám nevezőjeként) és legalább **3** napra van szüksége az arány megjelenítéséhez. A kisebb sávoknál a „Nincs elég adat” felirat jelenik meg.
- Egy sáv csak akkor kap **Magasabb** vagy **Alacsonyabb** jelzést, ha annyira eltér az összes _többi_ időjárási naptól, amit a napi ingadozás már nem magyaráz (kétoldalú próba kb. 95%-os megbízhatósággal), és mindkét oldalon legalább 5 nap áll rendelkezésre. Mivel az azonos napon történt mászások azonos időjáráson, és általában azonos mászóhelyen és partneren osztoznak, a teszt minden helyszín-napot egy egységként kezel, nem pedig minden egyes megmászást külön. Egyetlen kiemelkedő mászónap önmagában nem hozhat létre mintázatot.
- Az egysoros összefoglaló megnevezi azt a sávot, amely a leginkább kiemelkedik a választott mérőszám alapján, vagy jelzi, hogy még semmi nem emelkedik ki.
- Ez **összefüggés, nem ok-okozati kapcsolat**. Az évszak, a mászóhely, a partnerek és az, hogy hol tartasz egy projektben, mind változnak az időjárással együtt. A sok sáv és mérőszám miatt néha a véletlen folytán is megjelenhet egy-egy „Magasabb” vagy „Alacsonyabb” jelzés.

Minden napi csúcsérték-sáv, valamint az ideális, esős, havas, forró, fagyos, szélcsendes és szeles körülmények a mászónaplóra mutatnak, az adott mászásokra szűrve. A „Száraz” kategóriához nincs külön mászónapló-szűrő. A részletező oldal oszlopai alatti értéktáblázat minden sávot felsorol mindhárom mérőszám adataival. A kártya megtekintése soha nem indít időjárás-lekérést, és a privát megjegyzések soha nem kerülnek felhasználásra.

Ha az irányítópult napi csúcs/megmászási arány összehasonlításának nincs egyértelmű jelzése, az Időjárás és teljesítmény kártya megtartja a részletes sávokat, a helyi csoportosítási/mérőszám-vezérlőket és az értéktáblázatot. Ezek a vezérlők nem változtatják meg az irányítópult URL-jét. Egyértelmű jelzés esetén megmarad a tömör összefoglaló; mindkét verzió az időjárás oldalra mutat. A minimális mintavételi küszöbértékek változatlanok.

## Mászónapló szűrők és címkék

A limit közeli hivatkozások ugyanazt a stílus- és nehézségi skála-számítást használják, mint a
[Kőzettípusok és teljesítmény](/docs/rock-types), lehetőség szerint a mászott hosszak nehézségét alapul véve.
Az időjárási referencia tartalmazza a gyorsítótárazott időjárás nélküli szabadtéri megmászásokat, tartalmazza a
365 nappal korábbi napot, és kizárja az összehasonlított napon történt megmászásokat.

Ha van gyorsítótárazott időjárás, a mászónapló egy **Időjárás az adott napon** szűrőt kap (`?weather=`): `fair` (ideális), `perfect` (tökéletes), `heat` (forró), `freeze` (fagyos), `rain` (esős), `snow` (havas), `wind` (szeles) vagy `calm` (szélcsendes). **Szeles nap** a napi maximum 10 m-es **≥ 50 km/h** szélsebességnek felel meg, ami megegyezik az **Elfújta a szél** küszöbértékével. **Szélcsendes / nyugodt nap** a mért maximum **25 km/h alatti** szélnek felel meg, ami a **Tökéletes nap** szélcsendes küszöbértéke, de nem igényli az ideális hőmérsékletet, a száraz időt vagy az alacsony páratartalmat. A hiányzó széladatok egyik opciónak sem felelnek meg; a 25 és 50 km/h közötti napok egyik szélszűrőnek sem felelnek meg. A többi opció ugyanazokat a szabályokat használja, mint a jelvények. Csak azokat a **szabadtéri** megmászásokat szűri, amelyek rendelkeznek koordinátákkal és gyorsítótárazott nappal az adott helyszínhez; a műfalas utak, a koordináták nélküli megmászások és a még le nem kért napok soha nem felelnek meg a szűrésnek.

A gyorsítótárazott napokon a sorok kis szöveges címkéket is megjelenítenek (például „Forró 36°C”, „Fagyos -2°C”, „Eső 4 mm”, „Hó”, „Szeles 55 km/h”, „Ideális 21°C”). Az átlagos napokon semmi sem látható.

A bejelentkezett tulajdonos láthatja a **Nincs gyorsítótárazott időjárás** (`?missing=weather`) opciót is, amely felsorolja azokat a koordinátákkal és múltbeli dátummal rendelkező szabadtéri megmászásokat, amelyekhez még nincs időjárási adat, így látható, mit fognak lekérni a következő importálások. A látogatók soha nem látják ezt az opciót.

A hiányzó időjárási adatok listája nem tartalmazza azokat a napokat, amelyeket a szolgáltató már ellenőrzött, de nem tudott adatot szolgáltatni. Ezek a negatív gyorsítótár-bejegyzések nem hoznak létre időjárás-címkéket, és nem kerülnek automatikusan újra a sorba. Az érvénytelen naptári dátumok mind az importálóból, mind a várakozási listából kimaradnak.

## Legutóbbi tevékenységek

Az irányítópult **Legutóbbi tevékenységek** kártyája ugyanazokat a szöveges címkéket mutatja egy szabadtéri mászás alatt, ha az adott nap adatai gyorsítótárazva vannak. Ezek egy rövid, „Időjárás az adott napon” feliratú listaként jelennek meg, soha nem csak színnel jelölve, és a sáv hiányzik a műfalas utaknál, a gyorsítótárazatlan napoknál és az átlagos időjárás esetén.

## Mászótörténet

A történetben szereplő százalékok a gyorsítótárazott szabadtéri helyszín-napokra vonatkoznak, nem pedig azokra, amelyek időjárása még ismeretlen.

Ha a gyorsítótár legalább 20 szabadtéri napot lefed, és ez kiteszi a szabadtéri napjaid legalább felét, a [Mászótörténet](/docs/climbing-story) kiegészülhet egy rövid sorral azokról a körülményekről, amelyek között mászol (hó, hideg, hőség, eső vagy tág hőmérsékleti tartomány). Azt írja le, amiben mászol, soha nem azt, amit elkerülsz, és kimarad a történetből, ha kevés az adat.

## Megmászási naptár

A [Megmászási naptár](/docs/ascent-calendar) rendelkezik egy **Időjárás** színmóddal (csak akkor jelenik meg, ha van gyorsítótárazott időjárás). Ugyanazokat a szabályokat használja, mint a jelvények; a színmagyarázatot lásd azon az oldalon.

## Szektorok: a látogatásaid éghajlata

A **Szektorok** oldalon egy olyan mászóhely, amely legalább **5** gyorsítótárazott szabadtéri látogatási nappal rendelkezik, egy egysoros összefoglalót mutat: az átlagos napi csúcs- és minimumhőmérsékletet, valamint az esős, havas, fagyos vagy forró napok arányát (hó, fagy és hőség csak 0% felett jelenik meg). Azokat a napokat írja le, amikor ténylegesen ott másztál, így azokra az évszakokra összpontosít, amikor látogatást tettél. Ez **nem** hivatalos éghajlati norma vagy előrejelzés; rejtve marad a küszöbérték alatti mászóhelyeknél, a műfalas utaknál, és ha nincs gyorsítótárazott időjárás.

## Ideális időjárási arány

Amint legalább **20** szabadtéri nap rendelkezik gyorsítótárazott időjárással, az Időjárási körülmények kártya kiegészül egy **Ideális időjárási aránnyal**: az olyan napok részarányával, amelyek _ideálisak_ voltak (csúcs 15-25°C, száraz, nincs hó vagy vihar – ugyanaz a szabály, mint a **Szikrázó napsütésnél**). Jelenti továbbá a _kemény_ napok arányát is (forró, fagyos, esős, havas vagy nagyon szeles). A kettő közé eső napok, például egy száraz 29°C-os nap, egyik csoportba sem számítanak bele.

A címke leíró jellegű, nem fokozat: **Ideális idő kedvelő** 60% vagy több ideális nap esetén, **Mindenidő-mászó** 50% vagy több kemény nap esetén, egyébként pedig **Mindkettőből egy kicsi**. A csoportok átfedésben lehetnek: egy enyhe, száraz nap még lehet nagyon szeles, vagy fagyhat éjszaka. Ha mindkét címke küszöbértéke teljesül, a **Mindenidő-mászó** élvez prioritást. 20 nap alatt semmi sem jelenik meg, így a kevés adatot tartalmazó gyorsítótár soha nem címkéz meg téged. A hivatkozás az ideális napokra szűrt mászónaplót nyitja meg.
Az út-metaadatokból származó szezonális javaslatokhoz lásd: [Legjobb hónapok](/docs/best-months); ezek a javaslatok függetlenek a naplózott látogatásaid során tapasztalt időjárástól.

Az ideális időjárás címkéi a küszöbértékekhez a pontos napszámot használják; a megjelenített arányok egy tizedesjegyre vannak kerekítve. A megjelenítés során alkalmazott kerekítés önmagában soha nem változtatja meg a címkédet.

### Az időjárási részletektől a mászónaplódhoz

Az **Időjárási körülmények** részletes nézet minden körülmény-sora és minden napi csúcsérték-oszlopa az adott napokra szűrt mászónaplót nyitja meg. Egy hőmérsékleti oszlop tartalmazza az alsó határát, és közvetlenül a következő oszlop előtt ér véget (például a 20–24° sáv a 20,0 °C-tól a 25 °C-ig terjed, de az utóbbit már nem tartalmazza). A tartomány érvényben marad rendezés, lapozás vagy további szűrők hozzáadása közben is; az adott tartomány eltávolításához használd az **Időjárási tartomány törlése** opciót.

A kártya a szabadtéri _napokat_ számolja minden helyszínen, míg a mászónapló minden egyező _megmászást_ felsorol, így a két szám eltérhet. Széles képernyőn a mászónapló egy Időjárás oszlopot mutat a gyorsítótárazott napi csúcs-, minimumhőmérséklettel és esővel; kisebb képernyőn a körülmény-címkék az út mellett jelennek meg. A teremi vagy gyorsítótárazatlan megmászásoknál egy kötőjel látható. Ezen oldalak megtekintése soha nem indít időjárás-lekérést.

## Időjárási helyszínek hiányzó útkoordináták esetén

A CSV exportfájlok nem tartalmaznak koordinátákat. Ha az időjárás-importálás és az útadat-importálás is engedélyezve van (`WEATHER_IMPORT=true` és `ROUTE_DATA_IMPORT=true`), a beállított támogatói API-kulcs képes lekérdezni a gyorsítótárazott útadatokban talált crag/szektor azonosítókhoz tartozó helyszíneket is. Ez nem importálja az adott kulcs tulajdonosának mászónaplóját vagy profilját. Mind a kulccsal rendelkező mászónapló-szülők, mind az út-API szülő-tömbjei támogatottak.

A terület-lekérdezések osztoznak az út-importálás tíz kéréses keretén és az egy másodperces ütemezésén. Az útellenőrzések használják fel először a keretet; a fennmaradó kérések egyenként legfeljebb tíz területet ellenőriznek. A Beállítások mutatja a **függőben lévő időjárási területeket**, és felajánlja az **Időjárási helyszínek ellenőrzése most** lehetőséget, miután minden út ellenőrzésre került. A meglévő CSV-telepítések a **Minden út frissítése** nélkül is kitölthetik a hiányzó területi helyszíneket. A következő importálási futtatás a várakozási listát is ellenőrzi. A helyszínellenőrzések befejezése után egy háttérben futó időjárási köteg indul el, ha vannak alkalmas napok.

A területi válaszok (beleértve a hiányzó helyszíneket is) egyszer kerülnek gyorsítótárazásra a szolgáltató terület-azonosítója szerint. A `ROUTE_DATA_REFRESH_DAYS` szabályozza a választható frissítési időközt is, a **Minden út frissítése** pedig ismét esedékessé teszi a terület-lekérdezéseket. A hozzáférési hibák leállítják az importálást és a meglévő visszaléptetést használják; az olyan kulcs, amely tudja olvasni az útelőzményeket, nem feltétlenül fér hozzá a területi helyszínekhez. Ha az API nem szolgáltat támogatott helyszínt, használd az alábbi, kifejezetten megadott közeli helyszín-pótmegoldást (fallback). Az időjárási oldalak megtekintése közben nem futnak API-hívások.

Az időjárás elsősorban egy kifejezett útpontot keres, majd a legfelsőbb szintű mászóhely (TLC) pontját, végül pedig a közvetlen szektor pontját a gyorsítótárazott szolgáltatói adatokból. Figyelmen kívül hagyja a csak országra vonatkozó és az önkényes szülő-geometriákat. A régebbi, eredeti szolgáltatói geometria nélküli gyorsítótárazott pontok használhatók maradnak „Gyorsítótárazott pont” címkével; eredeti pontosságuk ebből az adatból már nem állítható vissza. A teremi utak továbbra is ki vannak zárva.

A Beállítások → Időjárás importálása → **Időjárási helyszínek áttekintése** felsorolja a szabadtéri területeket és a fel nem oldott utak számát. Hiányzó helyszín esetén keress egy közeli várost a neve/régiója és egy kétbetűs országkód alapján, majd válaszd ki a megfelelő találatot. A keresés csak a megadott szöveget és országkódot küldi el az [Open-Meteo geocoding](https://open-meteo.com/en/docs/geocoding-api) rendszerébe, amelynek helyszínadatai a GeoNames-től származnak. Nem küldi el az utakat, a megmászási dátumokat, a privát megjegyzéseket vagy az API-kulcsokat. A keresések csak az űrlap beküldése után történnek meg, 30 napig gyorsítótárazva vannak, ütemezettek, és hiba esetén visszalépnek.

A kiválasztott város egy **hozzávetőleges közeli helyszín-pótmegoldás**, amelyen csak az azonos szolgáltatói terület-azonosítóval (vagy ha ilyen nincs, az útazonosítóval) rendelkező elemek osztoznak. Nem írja felül az útkoordinátákat, nem módosítja az úttérképeket, és nem állítja magáról, hogy ez a legközelebbi település. Egy érvényes út-, szektor- vagy crag-pont mindig prioritást élvez. A városi időjárás a távolság, a tengerszint feletti magasság és a domborzat miatt eltérhet a sziklától, ezért a városalapú adatok ugyan megjelennek az időjárási nézetekben és szűrőkben, de **nem oldják fel az időjárás-jelvényeket**. Bármikor törölheted az alapértelmezés helyett megadott helyet.

A mászónapló és a legutóbbi tevékenységek mutatják az időjárási helyszín forrását. Az importáló, a várakozási lista, a naptár, a körülmények kártya, a látogatási összefoglalók és a mászónapló ugyanazt a feloldott helyszín/nap kulcsot használják. Egy pótmegoldás módosítása vagy eltávolítása azonnal megszünteti a régi kulcs használatát; a régi időjárási adatok a gyorsítótárban maradnak, és az adott helyszínen történt más mászások továbbra is használhatják. Kérd le a következő időjárási köteget az újonnan kiválasztott helyszín adatainak kitöltéséhez. A törlés (Wipe) törli a feloldásokat, a kiválasztott helyeket és a keresési eredményeket, valamint megszakítja a folyamatban lévő kereséseket.

Ha ezek a pontok hiányoznak, egy beazonosított craghez vagy szektorhoz tartozó, kifejezetten megadott GeoJSON Polygon/MultiPolygon geometria közvetlenül szolgáltathatja az első külső határkoordinátáját; középpont vagy centroid számítása nem történik. Ez **Hozzávetőleges területpoligon** felirattal szerepel, és nem oldja fel az időjárás- vagy Summer Sun Face-jelvényeket. Az út- és crag-pontok mindig prioritást élveznek. Az országhatárok/régióhatárok, a hibás alakzatok, a nagy területek (óvatos becsléssel 15 km feletti befoglaló átló) és a dátumválasztó vonalat keresztező alakzatok ki vannak zárva. A típus nélküli határtömbök és a nem dokumentált Fence-formátumok továbbra sem támogatottak; még nem érhető el rögzített szolgáltatói poligon-fixture. A kiválasztott település csak akkor kerül felhasználásra, ha ezek a geometriai tartalékmegoldások is sikertelenek. Az időjárás-importálásnak továbbra is engedélyezve kell lennie a hiányzó napok lekéréséhez. A Summer Sun Face külön ellenőrzött út-címke (route-tag) bizonyítékokat használ; lásd: [Badges](/docs/badges).
