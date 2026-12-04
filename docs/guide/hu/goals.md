# Célok

A célok a theCrag mászónaplód egyik kitűzött célját alakítják át egy folyamatjelző sávvá a műszerfalon és a **Célok** oldalon. A magassági és a mászónap-célok lineárisan töltődnek. A **Nehézségi** célok egy közelítő **piramis-felkészültségi** modellt használnak, így ha egy fokozattal a cél alatt vagy, az már nem tűnik majd majdnem késznek.

## Céltípusok

| Típus                      | Mit jelent a „kész”                                  | Folyamatjelző                     |
| -------------------------- | ---------------------------------------------------- | --------------------------------- |
| **Nehézség idén**          | Egy átmászás a célpontszámon vagy felette a célévben | Piramis-felkészültség (lentebb)   |
| **Magasság idén**          | Az adott évben mászott méterek                       | Lineáris: méter ÷ cél             |
| **Napok ebben a hónapban** | Különálló mászónapok az aktuális naptári hónapban    | Lineáris: napok ÷ cél             |
| **Egyedi**                 | Te jelölöd késznek                                   | Kézi (nincs automatikus kitöltés) |

A helyszín köre (szikla / terem / bármelyik) szűri, hogy mely mászások számítanak. A nehézségi célok alapértelmezés szerint a **sziklára** vonatkoznak.

A magassági célok mindig **méterben tárolódnak**. A létrehozási űrlap a választott mértékegységben (méter vagy láb) kéri a célt, és mentés előtt átváltja a lábat; a folyamatjelző és a célfeliratok is ezt az egységet követik. A mértékegység későbbi megváltoztatása átnevezi a célt a tárolt célérték módosítása nélkül. Lásd: [Megjelenítési beállítások](/docs/display-settings).

A nehézségi célok megtartják az **Utak** vagy **Boulderek** skáláját. A célok és a folyamatjelző feliratai a Beállításokban megadott nehézségi rendszert követik; a megjelenítési rendszer módosítása nem változtatja meg a célt vagy a százalékot. A javasolt célok címei szintén a Beállításokat követik, míg az egyedi címek változatlanok maradnak. Egy cél **Nehézségi beállításaiban** kiválaszthatod a skálát, és azt, hogy automatikus címet használj-e.

Ha egy célnál az áll, hogy **Nehézségi skála szükséges**, a folyamat nem látható, amíg a tulajdonos nem választ az **Utak** vagy **Boulderek** közül. A címe és a mentett célja megmarad; a címben szereplő nehézségi fok nem dönti el a skálát.

## Nehézségi felkészültség

A nehézségi cél egy **átmászást ≥ cél** igényel (kanonikus pontszám, utaknál általában Ewbank, bouldernél V-skála) a célévben. A sáv **nem** `legjobb átmászás ÷ cél` — ez a 22→23-at ~96%-nak mutatná, pedig még hiányzik a 23-as átmászás.

Ehelyett a modell azt vizsgálja, mennyire épült fel a piramisod az **N** cél alatt, majd azt, mennyit dolgoztál a közelében:

1. **Kész (100%)**, ha a legjobb érvényes átmászásod már ≥ N.
2. **Alap**, ha van átmászásod N−1 szinten (~35%) vagy csak N−2 szinten (~10%).
3. **Piramis-kitöltés** az adott szinteken belüli különböző utak átmászásaiból — rugalmas elvárás kb. **2 út N−1-en** és **4 út N−2-n** (kb. +20% és +25%-ig).
4. **Próbálkozás-kitöltés** a nem sikerült (projekt) rögzítésekből **≥ N−1** effektív pontszámmal — kb. +20%-ig, egy **távlat-skálázott** rugalmas elvárással, így a rövid távú projektek próbálkozásonként gyorsabban haladnak, mint a hosszú távúak.
5. **Az alapmodell maximuma 94%.** Az első érvényes alkalom adja az alapot; minden további különálló mászónap ≥ N−1 projekteléssel egy-egy felkészültségi pontot ad, 99%-ig. Csak egy érvényes átmászás éri el a 100%-ot. Több út vagy próbálkozás ugyanazon a napon egy alkalomnak számít; a hiányzó, érvénytelen és jövőbeli dátumok nem számítanak. Az alkalmak jóváírása a célévhez és a helyszínhez igazodik, és nem változtatja meg a magassági vagy mászónap-célok arányait.

Az átmászás igazolása ugyanazt az év- és helyszínszűrőt használja, mint a teljesítés: **effektív nehézség** (a legnehezebb mászott hossz többhosszas utaknál), és **különböző utak** piramis-szintenként (egy út ismételt átmászása egyszer számít). A próbálkozások minden érvényes projekt rögzítést számolnak (ugyanazon az úton végzett ismétlések is mozdítják a sávot).

A folyamatjelző sor mutatja a legjobb átmászásodat, az N−1 / N−2 útszámlálókat, a próbálkozások igazolását (ha van), és egy rövid távlat-tippet:

| Távolság a céltól              | Tipp        | Rugalmas próbálkozás-igény (≈ a próbálkozási sáv kitöltése) |
| ------------------------------ | ----------- | ----------------------------------------------------------- |
| 1 fokozat                      | Rövid távú  | ~15 próbálkozás                                             |
| 2 fokozat                      | Közepes     | ~35 próbálkozás                                             |
| Szélesebb / még nincs átmászás | Hosszú távú | ~75 próbálkozás                                             |

## Javasolt következő nehézség

A **Célok** oldalon, ha az elmúlt **két évben** voltak sziklás átmászásaid, a Crag Stats javasolhat egy célt: vedd a legnehezebb sziklás átmászásodat (út és/vagy boulder, külön kezelve), és tűzd ki célul a **következő nehézségi fokozatot** idén (V5 → V6, 25 → 26). A javaslatok nem hoznak létre célt, amíg rá nem kattintasz a **Cél hozzáadása** gombra. Ha már követed azt a sziklás célt az adott évre, a címke azt jelzi: **Már követve**.

## Amit látsz

- **Műszerfal** „Aktív célok” kártya: néhány nyitott cél ugyanolyan százalékokkal és feliratokkal.
- **Célok** oldal: választható „következő nehézség” javaslatok, teljes Aktív / Teljesített listák, létrehozás/szerkesztés, és ugyanaz a felkészültségi szöveg a nehézségi célokhoz.

## Megjegyzések

- **Közelítő érték.** A rugalmas piramis-számok edzői ökölszabályok, nem pedig jóslatok arra, hogy át fogod mászni az N szintet.
- **Azonos rendszerű pontszámok.** A támogató szintek az [N−1, N) és [N−2, N−1) tartományok, így a cél alatti tört átmászások is támogatják azt. A pontszámok a cél kanonikus pontszámát használják; a kevert nehézségi rendszerek nincsenek átváltva a sávon belül.
- **Skála, év és helyszín.** Az utak és a V-skála eredményei soha nem keverednek. A célévnél régebbi rögzítések vagy a nem megfelelő helyszín nem segítik a felkészültséget. A V-skálával értékelt DWS és highball mászások a boulder célokhoz számítanak, a felszerelés típusa helyett a nehézségi rendszert használva.
- **A próbálkozások közelítőek.** Csak a rögzített, nehézséggel ellátott, ≥ N−1 szintű nem sikeres mászásokat látjuk — nem minden egyes próbát egy nehézség nélküli projekten.
- Az **egyedi célok** soha nem töltődnek ki automatikusan a mászónaplóból.

A magassági és nap-célok egyszerű lineáris arányok maradnak, így egy félig kész kilométer vagy hónap félútként jelenik meg.
