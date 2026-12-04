# Projektek

A Crag Stats a kültéri utakat akkor listázza **nyitott projektként**, ha a mászónaplóban **legalább két külön mászónapon** szerepel sikertelen próbálkozás. Önmagában egyetlen nap több próbálkozása még nem hoz létre nyitott projektet. A nyitott projektek egy év aktivitás nélküli időszak után eltűnnek.

A **befejezett projekt** egy olyan út, amelyet legalább kétnapnyi munka után sikerült megmászni, vagy amelynél a **megmászás napján legalább két sikertelen próbálkozás** történt (tehát összesen legalább három kísérlet a sikeres megmászással együtt). A próbálkozások lehetnek külön naplóbejegyzések, vagy rögzíthetők a sikeres megmászás próbálkozásszámában is. A külön bejegyzéseket és a megmászásnál megadott számot nem adjuk össze, elkerülve ugyanazon próbálkozások kétszeri számolását. Az elsőre történő megmászások, illetve az egyetlen sikertelen próbálkozást követő aznapi megmászások nem minősülnek projektnek. Csak az első sikeres megmászásig tartó munka számít; a későbbi ismétlések nem változtatják projekté a korábbi megmászást. Hiányzó vagy érvénytelen dátumból nem képződik mászónap. A befejezett projektek a **Recently sent** sávban jelennek meg az elmúlt hat naptári hónapra vonatkozóan.

Ha egy próbálkozás és az első sikeres megmászás is rendelkezik időbélyeggel, a megmászás utáni próbálkozások kikerülnek a besorolásból. A megmászás napján tett, csak dátummal rendelkező bejegyzéseket a megmászáshoz vezető munkaként kezeljük, mivel a napon belüli sorrendjük ismeretlen. Ha ugyanazon a napon több megmászás történt használható időpontok nélkül, a tárolt sorrendet vesszük alapul, így a későbbi ismétlés nem váltja fel az elsőként rögzített megmászást. A kártyákon és a műszerfalon megjelenő mászónap-összesítések ugyanazokat az érvényes naptári napokat használják, mint az osztályozó.

A **Recently sent** az elmúlt hat naptári hónapot fedi le UTC-ben, beleértve a csak dátummal megadott megmászások határnapját is. Hónapok végén a határ az utolsó érvényes naphoz igazodik (például október 31. visszamutat április 30-ig). A jövőbeli dátumok ki vannak zárva. Az időbélyeggel ellátott megmászások megőrzik a referenciaidőt a határon. A műszerfal ugyanezt az időablakot használja, amikor a szabad projekthelyeket a legutóbbi megmászásokkal tölti fel.

## Saját projektek kiválasztása

A tulajdonos a mászónaplóban az FA/FFA vezérlők mellett, valamint a projektkártyákon és a részleteknél látja a projektjelöléseket:

- A **Mark project** opcióval egy naplózott kültéri út akkor is kiválasztható, ha csak egyetlen alkalommal próbáltad, vagy ha már egy éve nem volt rajta aktivitás.
- A **Not a project** / **Unmark project** eltávolítja az utat a Projektek közül, a műszerfalról és az aktív projektek számából, amíg a tulajdonos újra meg nem jelöli, vagy vissza nem állítja az automatikus észlelést.
- A **Use automatic** törli a kézi választást, és visszaállítja a fenti szabályokat.

Minden jelölő közvetlenül mentődik. A mászónapló jelölői ugyanazon a szűrt oldalon tartanak; a projektkártya/részletek jelölői visszavisznek a projektlistához. A Project / Not a project címke a színektől függetlenül jelzi a kézi választást.

A kiválasztások helyi metaadatok, így túlélik a szinkronizálást, a gyorsítótár újraépítését, sőt azt is, ha az utat törlik a theCrag-en, majd később visszakerül. Ezek nem módosítják a theCrag mászónaplóját vagy annak nyilvános Project jelzőjét. Csak egy ténylegesen naplózott sikeres megmászás teszi a kiválasztott projektet befejezetté. A hat hónapos időablakon kívüli kiválasztott megmászások az **Earlier selected sends** alatt jelennek meg a Recently sent helyett. A Settings → Wipe törli a kiválasztásokat. A látogatók láthatják az eredményül kapott projekteket, de nem módosíthatják a választásokat. Beltéri és naplózatlan utakat nem lehet kézzel hozzáadni.

## Projekt részletei, haladás és becslések

Kattints egy projekt nevére a Projektek oldalon vagy a műszerfalon a részletes oldal megnyitásához. Megmutatja az utat, a gyorsítótárban tárolt nyilvános kalauz-részleteket, a dátummal ellátott mászónapokat, valamint a korábbi próbálkozásokat/megmászásokat (beleértve a mászott kötélhosszok címkéit). Az alsó link megnyitja az adott út összes naplóbejegyzését, beleértve a korábbi ismétlésekét is. A privát megmászási megjegyzések a mászónaplóban maradnak a meglévő, csak a tulajdonos által látható beállítás szerint.

A **becsült felkészültség** sáv a célok felkészültségi megközelítését követi: az alátámasztó bizonyítékokat méri, nem a nehézségi fok százalékát vagy a megmászás valószínűségét. Csak az ezen az úton történő naplózott megmászás tölti ki teljesen a sávot. Egy másik, azonos nehézségű út erre nem képes. A korábbi alkalmak csak az adott mászónapig rendelkezésre álló bizonyítékokat használják, így egy későbbi sikeres megmászás nem írja felül a korábbi felkészültségi szintjüket.

A modell minden referencia-naphoz az azt megelőző 365 nap (beleértve az adott napot is) kültéri megmászásait használja ugyanabban a szakágban és nehézségi skálán, a tényleges mászott fokozatokat alapul véve. Az alátámasztó piramis-számításokhoz különböző utakat használunk; az ismétlések nem töltik ki újra a piramist. A célút nem számít bele az alátámasztó bizonyítékokba.

- Legjobb friss megmászás a cél szintjén vagy felette: 60 pont; egy fokozattal alatta: 35; két fokozattal alatta: 10; egyébként nulla.
- Két különböző út egy fokozattal alatta összesen 20 pontot ér, négy út két fokozattal alatta pedig 25 pontot ad hozzá.
- A célúton tett sikertelen próbálkozások összesen 15 pontot érhetnek, 15, 35 vagy 75 próbálkozásos célértékekhez viszonyítva. Az időtáv **Short-term**, ha a különbség a legutóbbi legjobbadhoz képest legfeljebb egy fokozat, **Medium** kettő esetén, egyébként **Long-haul** (akkor is, ha nincs ismert friss megmászásod).
- Az alapmodell 94%-nál áll meg, majd minden egyes további érvényes mászónap után egy pontot ad (az első nap adja az alapvonalat), egészen 99%-ig, amíg az adott projekthez nem kerül be naplózott megmászás. Ismeretlen nehézségű utakhoz nem készül becslés. A V-skálás nulla/negatív fokozatok támogatottak, és soha nem keverednek a köteles utak nehézségeivel.

A gyakorlás növelheti ezt a sávot anélkül, hogy bizonyítaná egy adott kunszt megoldását. A nehézségi fokok és a naplózott erőfeszítés nem árulják el a bétát, a körülményeket, a sérüléseket vagy az önbizalmat, így ez egy megmagyarázható heurisztika, nem pedig tudományosan hitelesített modell.

Az **Estimated work remaining** összeveti a korábbi, befejezett kültéri projektjeid történetét ugyanabban a szakágban és skálán, egy számértékes nehézségi fokozaton belül. Az elsőre történő megmászások nem kerülnek ebbe a csoportba; az út nehézsége alatti rész-kötélhossz megmászások nem helyettesítik a teljes út megmászását. Minden egyes mutatónál külön-külön legalább három befejezett projektnek több alkalmat/próbálkozást kellett igénybe vennie, mint amennyit eddig naplóztál. A megjelenített tartomány a középső fele (25.–75. percentilis, a megfigyelt rangsor alapján) ezeknek az összesítéseknek, levonva belőlük a már naplózott munkádat; a hátralévő próbálkozások tartalmazzák a későbbi sikeres megmászást is. Ha túlléped ezt a korábbi történetet, vagy túl kevés az összehasonlítási alap, a rendszer inkább visszatartja a becslést ahelyett, hogy kitalálna egy határidőt. A csoportok az összes rögzített évet tartalmazzák, míg a felkészültség a friss megmászásokat használja.

Ezek a becslések csak a befejezett projekteket írják le: a befejezetlen projektek és a nem naplózott próbálkozások nem szerepelnek bennük, a képességek pedig változnak az idővel. Ezek durva személyes összehasonlítások, nem pedig garantált hátralévő erőfeszítés. A mászónapok száma az érvényes dátummal rögzített különböző naptári napok száma. A hiányzó, érvénytelen és jövőbeli dátumok szerepelnek az előzményekben, de ki vannak zárva a haladásból és a becslésekből. A megmászási bejegyzés próbálkozásszáma tartalmazza a sikeres kísérletet is, és átfedésben lehet a különálló sikertelen bejegyzésekkel; az összesítések a nagyobb hibaértéket használják a kettő összeadása helyett. Egy későbbi ismétlés látható marad anélkül, hogy megváltoztatná, melyik megmászás fejezte be először a projektet.

## Új út?

Ha egy projektnek **nincs nehézsége** a theCrag-en (vagy szó szerint „Project” / „Proj” a besorolása), a kártyák egy **New route?** jelvényt mutatnak – ez általában egy új út, amelyet éppen nittelsz vagy amin még dolgozol. Ugyanez a jelvény jelenik meg a **széles ideiglenes tartományoknál** is, mint például a `21-23` vagy a `V1-3`, ami gyakran azt jelenti, hogy a nehézség még pontosítás alatt áll. A szomszédos félfokozatok, mint a `V1/2`, normál publikált nehézségek maradnak, és nem kapják meg a jelvényt. A nehézségi jelző továbbra is a feldolgozott középpontot mutatja, ha létezik ilyen; csak a jelvény változik. A theCrag egyértelmű **Project** jelzője (az útadatok importálásából) ehelyett a külön Project jelvényt jeleníti meg.

## Kalauzszöveg a projektkártyákon

Ha az **útadatok importálása** során nyilvános kalauzadatok kerültek a gyorsítótárba egy úthoz, a projektkártyák megjeleníthetik a következőket:

- Egy rövid részlet a **leírásból**
- Egy **hozzáférési** figyelmeztetés, ha a kalauz hozzáférési problémákat sorol fel (például lezárt vagy tűrt mászóhelyek)

Ez a szöveg a theCrag nyilvános útoldalairól származik (`beta` mezőkből, mint például a Description és az Access issues). Ez **nem** a te privát mászónaplód bejegyzése.

### Adatvédelem

- A **privát megmászási megjegyzések** (`ascents.comment`) külön maradnak. Csak akkor jelennek meg a mászónaplóban, ha azt a Settings menüpontban engedélyezed, és soha nem láthatók a projektkártyákon vagy a műszerfal statisztikáiban.
- A **kalauz béta** nyilvános közösségi tartalom. A Crag Stats rövid részleteket tárol a `routes.beta_json` fájlban ugyanazon engedélyezéshez kötött útimportálás során, mint az FA-előzményeket – soha nem keverve a megjegyzésekkel.

### Licencelés és forrásmegjelölés

A theCrag kalauz tartalma olyan feltételek szerint lehet licencelve, mint például a [Creative Commons BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). Az útoldalak gyakran megnevezik a közreműködőket (például helyi klubokat). A Crag Stats csak **rövid részleteket** mutat, visszalinkeli a **theCrag útoldalára**, és megjelöli a forrást (CC BY-SA). A teljes leírásért, az etikáért, a megközelítésért és az aktuális hozzáférési státuszért használd a kártyán található linket.

Az útimportálás **alapértelmezés szerint ki van kapcsolva** (`ROUTE_DATA_IMPORT`). Állítsd a `ROUTE_DATA_IMPORT=true` értéket a szerveren és indítsd újra, ha kalauz-részleteket és automatikus FA-tippeket szeretnél; az adatvédelmi és ütemezési korlátokról lásd az [Első megmászások](/docs/first-ascents) oldalt.
