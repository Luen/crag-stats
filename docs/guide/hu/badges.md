# Jelvények

A legtöbb jelvény a mászó mérföldköveket ünnepli: az első edzésedet vagy megmászásodat, az összesített mászásszámodat, a fokozatokat és még sok mást. Ezek a mászónaplódban szereplő megfelelő mászások dátumait használják. Egy korábbi mászás importálása így korábbra mozdíthatja el az adott mászó mérföldkövet.

A **First Moves** azt ünnepli, hogy importáltad a mászónaplódat a Crag Statsba. A dátuma az első olyan sikeres importálás vagy szinkronizálás, amely legalább egy mászást tartalmaz, a számlálója pedig ezzel az importálással kerül mentésre. A későbbi szinkronizálások és az importált korábbi mászások már nem mozdítják el. Nincs kapcsolódó egyedi mászása. Az importálási időbélyegek az oldal megjelenítési időzónáját használják.

Ha egy régebbi adatbázis nem tartalmaz mentett importálási dátumot, a következő sikeres, nem üres importálás biztosítja azt. A már meglévő mentett dátumok megmaradnak.

A helyi adatok törlése a mászónaplóval együtt ezt a mérföldkövet is visszaállítja; a következő sikeres, nem üres importálás újat indít.

## Sorrend

A megszerzett jelvények azon mászás szerint vannak listázva, amellyel megszerezted őket, a legfrissebbel kezdve. A vezérlőpult kártyája a legutóbbi nyolcat mutatja. Az ugyanazon a napon megszerzett jelvények megőrzik a galériabeli sorrendjüket. A First Moves és a közösségi mászások becslései nincsenek egy konkrét mászáshoz kötve, így az összes dátumozott mászásjelvény után következnek.

## Beszámított bejegyzéstípusok

A Beállítások → Megjelenítés és láthatóság menüpontban található **Counted tick types** beállítás határozza meg, hogy mely naplózott mászásaid alapján számolódnak az egyes jelvények. Magáról a beállításról lásd a [Bejegyzéstípusok](/docs/tick-types) oldalt.

- A **Projects & goals only** beállításra állított bejegyzéstípusok kimaradnak a fő mászási adatokból és a vezérlőpult összesítéseiből, de továbbra is jelvényeket érnek: a **Persistence Pays**, az egymást követő napok sorozatai, a **Multipitch Day**, a **Travel Week**, a magassági mérföldkövek és egyéb aktivitási jelvények mind számolják őket. A magassági mérföldkövek így a próbázásokból is tovább növekednek, még akkor is, ha a sikeres mászásaid összesített száma nem változik.
- A **Hide** beállításra állított bejegyzéstípusok után nem jár semmi: ezek a mászások kimaradnak a jelvényekből és az összes többi elemzésből is.

A megkülönböztetés szándékos. A fő összesítések a sikeres megmászásaidat szűrik, míg a jelvények azt írják le, amit csináltál — egy próbázós nap is a sziklán töltött nap, és továbbra is beleszámít az ezt ünneplő jelvényekbe. Ha egy elvárt jelvény nem jelent meg, ellenőrizd, hogy a hozzá tartozó bejegyzéstípus nem rejtett-e, ahelyett hogy csupán kimaradna az összesítésekből.

## Mászott távolság

A magassági jelvények a naplózott mászásaid összesített magasságát számolják: 1, 5, 10, 20, 50, 100 és 150 km. Mindegyik dátuma az a mászás, amellyel az összesített magasságod átlépi a megadott értéket. A **250m Day** ehelyett az egyetlen naptári napon mászott magasságot adja össze.

A jelvények határértékei méterrendszerben vannak meghatározva, és soha nem változnak meg a kijelzési mértékegység beállításával. Csak a megfogalmazás konvertálódik: birodalmi mértékegységek kiválasztásakor az **1 km climbed** mérföldben, a **250m Day** pedig lábban jelenik meg. Ugyanazok a mászások hajszálpontosan ugyanazokat a jelvényeket érik el bármelyik mértékegység-rendszerben. Lásd a [Megjelenítési beállítások](/docs/display-settings) oldalt.

## Időjárás

A **Heat Wave**, **Freeze Frame**, **Rain Check**, **Climbing in the Snow**, **Blown Away**, **Bluebird**, **Sticky**, **Storm Send** és **Four Seasons** jelvényekhez szükség van az opcionális szabadtéri időjárási gyorsítótárra (`WEATHER_IMPORT`). Lásd az [Időjárás](/docs/weather) oldalt. Amíg ezek a napok nem kerülnek lekérésre, a jelvények zárolva maradnak. A **Storm Send** heves esős napon elért sikeres megmászást igényel; a próbázások önmagukban nem számítanak.

## Majdnem kész

A teljes **[Jelvények](/badges)** oldalon a **Majdnem kész** szakasz legfeljebb három olyan zárolt jelvényt sorol fel, amelyek a legközelebb állnak a megszerzéshez. Csak a **számlálható** határértékek számítanak (összesített mászások, magasság, adott nehézségi tartománybeli megmászások, FA/FFA számlálók, kiépített utak és hasonlók). Az egyszeri jelvények, mint az ünnepnapok, időjárási napok vagy a First Moves, ki vannak zárva. A haladás a cél százalékos aránya alapján rangsorolódik (a megszerzésig 100% alatt korlátozva), egyenlő százalékok esetén pedig a kisebb célok élveznek elsőbbséget. A vezérlőpult jelvénykártyája továbbra is csak a legutóbb megszerzett jelvényeket mutatja.

## Társak, többkötélhossz és utazás

Ez a négy jelvény a mászónaplódban már meglévő mezőket használja, és a dátumuk az a mászás, amelyik teljessé teszi őket:

| Jelvény              | Szabály                                                                                                                                                                                                                                                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Crowded Belay**    | Egy mászás 3 vagy több különböző társat tüntet fel (a nevek párosítása a kis- és nagybetűk figyelmen kívül hagyásával történik).                                                                                                                                                                                                                  |
| **Multipitch Day**   | Legalább 3 kötélhosszt mászol meg egy naptári napon: a kötélhossz-tartományok és -listák útonként/naponként kibővítésre és szűrésre kerülnek. A teljes útról és az egyedi kötélhosszokról szóló bejegyzések nem számítódnak duplán. Ha léteznek gyorsítótárazott API kötélhossz-bejegyzések, csak a sikeresen megmászott kötélhosszok számítanak. |
| **Travel Week**      | Bármely 7 egymást követő napon belül 4 különböző szabadtéri sziklán naplózol mászásokat. A műfalak és az ismeretlen mászóhelyek nem számítanak.                                                                                                                                                                                                   |
| **Persistence Pays** | Először mászol meg sikeresen egy utat, miután 4 vagy több különböző napon is naplóztad (beleértve a próbákat is). Egy már megmászott út ismételt megmászása nem számít.                                                                                                                                                                           |

Ezek egyszeri jelvények, így nem jelennek meg a **Majdnem kész** szakaszban.

## Ismétlések és új utak

Ezek a jelvények az [Ismétlések vs. új utak](/docs/repeats) kártya szabályait követik. Az utak a theCrag útazonosítóik alapján kerülnek párosításra, a próbázások számítanak, és az egyes jelvények dátuma az a mászás, amely teljessé teszi őket.

| Jelvény                | Szabály                                                                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Explorer**           | 50 különböző úton naplózott mászások.                                                                                              |
| **Wanderer**           | 100 különböző úton naplózott mászások.                                                                                             |
| **Route Collector**    | 250 különböző úton naplózott mászások.                                                                                             |
| **Guidebook Explorer** | 500 különböző úton naplózott mászások.                                                                                             |
| **Old Faithful**       | Egyetlen út 10 különböző napon megmászva. Az egy napon belüli több mászás egynek számít.                                           |
| **Home Turf**          | 25 ismételt mászás (az út első naplózott napja utáni bármely napon) egyetlen mászóhely útjain. Az első látogatások nem számítanak. |

Mind a hat számlálható, így megjelenhetnek a **Majdnem kész** szakaszban.

## Summer Sun Face

Naplózz egy szabadtéri mászást egy egyenlítő felé néző úton a helyi meteorológiai nyár folyamán: É/ÉK/ÉNY a déli féltekén december és február között, vagy D/DK/DNY az északi féltekén június és augusztus között. Ez a konzervatív változat a 25°-tól 60°-ig terjedő abszolút földrajzi szélességeket fedi le (a felső határ nélkül). A próbák naplózott mászásnak számítanak, akárcsak az időjárási napok jelvényeinél. A jelvény egyszer oldódik fel a legkorábbi megfelelő napon, és nincs Majdnem kész számlálója.

Először az út saját napsütés/fekvés címkéit használja. Ha az útnak nincsenek saját fekvési címkéi, a **közvetlen szülőjétől** (például szektorától, sziklájától vagy tömbjétől) örökölt címkék helyettesíthetik azokat. A gyorsítótárazott címke forrásazonosítójának pontosan meg kell egyeznie az adott szülővel. A magasabb szintű szülőktől, ismeretlen forrásokból és tágabb földrajzi területekről származó címkék soha nem helyettesíthetik. Az út saját fekvési címkéi elsőbbséget élveznek még akkor is, ha a szülő mást mond; az ismeretlen vagy ellentmondásos útirányok nem váltanak ki szülői tartalékot.

A kiválasztott szinten az **All day sun** fekvési irány nélkül is érvényes lehet. Az **Always shady** megakadályozza a jelvény megszerzését. Egyébként a fekvésnek a fent leírtak szerint az Egyenlítő felé kell néznie; a csak reggeli/déli/délutáni napsütés címkék önmagukban nem érvényesek. Nincs szükség a napsütési és a fekvési címkék együttes jelenlétére.

A teremmaszások, az érvénytelen dátumok, a trópusi/magas szélességi körökön lévő helyszínek, az ismeretlen pontosságú régi koordináták és a közeli városok alapján megadott közelítések nem érvényesek. A gyorsítótárazott adatok frissítései újabb szinkronizálás vagy külső kérés nélkül állítják helyre az út/szülő/magasabb szülő származási adatait.

Ez a szolgáltató által leírt fekvészetet és egy évszakos heurisztikát rögzít. Nem határozza meg a mászás pontos idejét, a tényleges napsütést, az áthajlások árnyékát vagy a szikla hőmérsékletét, és nem igényel Open-Meteo gyorsítótárat. A különálló hőségjelvény a gyorsítótárazott magas levegőhőmérsékletet írja le. A minimálisra csökkentett valós API-címketesztek és azok származása a tárhelyen van dokumentálva.

## Greenpoint

A **Greenpoint** egy egyszeri jelvény egy nittelt sportút saját tradicionális biztosítóeszközökkel (trad) történő elölmászásáért. Akkor oldódik fel először, ha a következők egyikét teszed:

- olyan theCrag **Green point**, **Green point onsight** vagy **Green point flash** bejegyzést naplózol, amely sikeres megmászásnak számít, vagy
- egy **Sport** kategóriásként megadott utat **Trad** mászásként teljesítesz tiszta elölmászási bejegyzéssel (onsight, flash, red point, pink point, ground-up red point vagy Lead).

Az általános Tick/Send/Clean bejegyzések, próbák, felsőbiztosításos (top-rope) mászások és másodmászások nem számítanak a második lehetőségnél, mert nem igazolják, hogy saját biztosítási pontokkal másztál elöl. A fenti jelvényekhez hasonlóan nem jelenik meg a **Majdnem kész** szakaszban. Lásd a theCrag [bejegyzéstípusok](https://www.thecrag.com/en/article/ticktypes) oldalát a Green point bejegyzések meghatározásáról.

## Első kötél-szóló mászások

A **First Lead Rope Solo** az első olyan sikeres mászásodkor oldódik fel, amelyet kifejezetten elölmászó szólóként (Lead solo) naplóztál. A **First Top-Rope Solo** külön oldódik fel az első sikeres Roped Solo / Top rope solo mászásodkor. Mindegyik a legkorábbi megfelelő mászáshoz kapcsolódik (az azonos napon belüli döntetlen feloldásához a mászásazonosítót használva), és egyik sem jelenik meg a Majdnem kész szakaszban.

A besorolás megegyezik a Szólómászás kártyáéval. A [szolgáltató API-ja](https://www.thecrag.com/en/article/api) a `leadsolo` és `ropedsolo` értékeket dokumentálja; a megjelenített címkék és azok kis-/nagybetűs, szóközös vagy elválasztós változatai az eredeti bejegyzésszöveg módosítása nélkül kerülnek felismerésre. A gyorsítótárazott adatok frissítése csak akkor javítja a régi teljesítési jelzőket, ha a tárolt szolgáltatói válasz megerősíti ugyanazt a kifejezett szóló módszert. Az út szakága és a mászás stílusa különálló marad.

A kísérletek, a kötélbe ülve végzett próbák, a visszafordulások, a szabad szólók, a mélyvízi szólók, a mesterséges szólók, a szokásos felsőbiztosításos mászások és az ismeretlen eredményű bejegyzések nem számítanak. A kifejezetten Bouldernek vagy Másodmászásnak rögzített mászás szintén ellentmond bármelyik kötél-szóló módszernek, így nem oldhatja fel ezeket a jelvényeket. A hiányzó mászótársak önmagukban nem jelentik azt, hogy szólómászásról van szó. Ezek a mérföldkövek a terem- és szabadtéri mászásokra egyaránt vonatkoznak, és sem koordinátákat, sem időjárási importálást nem igényelnek.

## Egymást követő napok sorozatai

A **7-Day Streak**, **10-Day Streak** és **30-Day Streak** azt ünnepli, hogy minden egymást követő naptári napon naplózol legalább egy mászást. A próbák számítanak, és a terem-, valamint a szabadtéri mászások egyaránt számítanak, megegyezve a Sorozatok kártyával. Egy napon belüli több mászás egynek számít; a hiányzó vagy érvénytelen dátumok nem képeznek napot. A mászás dátumai határozzák meg a sorozatot, nem a naplózási idők, anélkül, hogy az írott dátumok eltolódnának az időzónák között.

Mindegyik jelvény dátuma az a legkorábbi nap, amikor elérte a határértéket. Egy szünet tartása nem törli a mérföldkövet a rögzített előzményeidből. Ezek egyszeri elismerések, és nem jelennek meg a Majdnem kész szakaszban.

## Akikkel együtt másztál

A megfelelő mászással megszerzett jelvények megmutatják annak rögzített társait. A „Társak ennél a mászásnál” kifejezés csak a kapcsolódó mászásra vonatkozik, beleértve a több kötélhosszon, napon vagy úton keresztül megszerzett jelvényeket is. Ez nem az összes olyan ember listája, aki hozzájárult a teljes teljesítményhez. A hiányzó nevek nem jelentik azt, hogy a mászás szóló volt.
