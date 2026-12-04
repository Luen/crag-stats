# Első megmászások

Az **Első megmászások** kártya azokat az utakat és bouldereket számolja, ahol te tetted az első megmászást (**FA**) vagy az első szabadmegmászást (**FFA**). Ha az út története gyorsítótárazva van, azt is mutatja, hány útnál szerepelsz **útépítőként** (nittelés / építés).

## Mire van szükséged

- **Tulajdonosi bejelentkezés** — Ha az `APP_PASSWORD` be van állítva, jelentkezz be, hogy megnyithasd a Beállításokat, és használhasd a **Mark FA** / **FFA** (FA/FFA megjelölése) funkciót a naplóban. A látogatók akkor látják a kártyát és a jelvényeket, ha legalább egy út meg van jelölve, de ők maguk nem adhatnak hozzá jelöléseket.
- **Opcionális útadat-importálás** — Állítsd a `ROUTE_DATA_IMPORT=true` értéket a szerveren, ha szeretnéd, hogy a Crag Stats automatikusan megjelölje az FA-kat és FFA-kat a theCrag nyilvános úttörténetéből (lásd alább). A kézi jelölések és az importálás is ugyanabba a `first_ascents` táblába íródik; egyik sem függ a privát jegyzetektől.
- **A privát jegyzetek nem kapcsolódnak ehhez** — A **Beállítások → Privát jegyzetek megjelenítése** csak azt szabályozza, hogy a **megmászási megjegyzéseid** megjelenjenek-e a `/logbook` oldalon (és a keresőben). Ez nem korlátozza az Első megmászások kártyát, az FA/FFA jelvényeket, a mérföldköveket vagy az útadat-importálást.

## Első megmászás megjelölése

A theCrag az első megmászásokat minden út **történetében** rögzíti (az FA / FFA bejegyzések az út oldalán), nem pedig mászási stílusként. A napló API-ja nem küldi vissza az út történetét, így a normál szinkronizálás nem látja őket. Megjelölheted őket manuálisan, vagy bekapcsolhatod az alábbi opcionális importálást.

### Jelöld meg magad

1. Nyisd meg a **Naplót**, és keresd meg az út bármelyik megmászását.
2. Húzd az egeret a sor fölé (vagy navigálj rá), és nyomd meg a **Mark FA** vagy **FFA** gombot.
3. Nyomd meg az **Unmark** gombot a visszavonáshoz.

Csak az jelölhet meg FA-kat, aki meg tudja nyitni a Beállításokat: bárki, ha nincs `APP_PASSWORD` beállítva, egyébként csak bejelentkezés után. A látogatók látják az FA jelvényt és a kártyát, de a gombokat nem.

A jelölés a theCrag útazonosítójához (ID) van rögzítve, így a szinkronizálások során megmarad. Eltűnik a kártyáról, ha az út összes megmászását törlik a theCrag-en, és visszatér, ha újra naplózod az utat. A **Beállítások → Wipe** minden jelölést eltávolít.

### Napló szűrése

A **Naplóban** használd az **Első megmászás jelölése** vezérlőt, hogy csak az FA-kat, FFA-kat, bármelyiket, vagy a még nem jelölt megmászásokat jelenítsd meg (`?fa=FA|FFA|any|none`). Ha az útadat-importálás engedélyezve van, a tulajdonos látja a **History not checked yet** (`?history=pending`) opciót is, amely azokat a mászásokat listázza, amelyeket az importáló még nem hívott le.

### Importálás az úttörténetből (opcionális, alapértelmezés szerint ki van kapcsolva)

Ha a szerver tulajdonosa bekapcsolja (`ROUTE_DATA_IMPORT=true`; a régebbi verziók ezt `ROUTE_HISTORY_IMPORT`-nak hívták, amit már nem olvas be a rendszer, ezért nevezd át és indítsd újra), a Crag Stats a háttérben beolvassa minden naplózott út nyilvános történetét a theCrag-ről, és megjelöli azokat az FA-kat és FFA-kat, amelyeknél a te neved szerepel.

- **Csak a theCrag felhasználónevedet** (`@yourlogin`) tartalmazó bejegyzések számítanak. A sima szöveges neveket figyelmen kívül hagyjuk, mert túl könnyen összetéveszthetők. Az API-szinkronizálás menti ezt a bejelentkezést; ha a naplód CSV-feltöltésből származik, állítsd be a `THECRAG_USERNAME` változót, hogy az importáló tudja, mely bejegyzések a tieid.
- **A te döntésed dönt.** Az általad beállított jelölések megmaradnak, és az eltávolított jelölések is jelöletlenek maradnak. A **Beállítások → Útadatok importálása → Re-apply** felülbírálhatja bármelyiket a már elmentett történet alapján, anélkül, hogy újra lekérdezné a theCrag-et.
- **Kíméletes a theCrag-gel.** Alapértelmezés szerint minden út **egyszer** kerül ellenőrzésre (az opcionális időszakos frissítéseket alább ismertetjük), futásonként legfeljebb **100 út**, másodpercenként egy kéréssel. Az ellenőrzés naplószinkronizálás vagy CSV-feltöltés után, a háttérimport ütemezése szerint (`IMPORT_CRON`, alapértelmezés szerint naponta), valamint akkor indul, ha az alkalmazás újraindul és maradtak várakozó utak (például egy frissítés után), vagy ha megnyomod a **Következő 100 út ellenőrzése most** gombot. Ha a theCrag visszautasítja a kérést, az importálás legalább egy napra szünetel.
- A Beállítások megmutatja, hány utat ellenőriztek eddig. A napi szinkronizálással néhány száz út ellenőrzése pár hétig tart; a gomb megnyomása felgyorsítja ezt.

Csak a nyilvános úttörténet kerül mentésre, a privát megmászási jegyzeteid soha. A **Beállítások → Wipe** a jelöléseiddel együtt ezt is eltávolítja.

## Mit mutat a kártya

Ha a kártya importált FA/FFA vagy útépítői adatokat tartalmaz, a lábléc hivatkozik a theCrag úttörténetére. Ez követi a mentett adatokat akkor is, ha az importálást később kikapcsolják. A kézi jelölésekhez nem szükséges forrásmegjelölés; a vegyes gyűjtemények megtartják az úttörténeti hivatkozást.

- **Szám:** hány út van FA-ként vagy FFA-ként megjelölve, kézi jelölések vagy az útadat-importálás (nyilvános úttörténet) alapján. Ha vannak FFA-id, az FA / FFA megoszlást is mutatja.
- **Épített utak:** azok a különböző utak, amelyeknek gyorsítótárazott története téged tüntet fel útépítőként (`@yourlogin`). Ugyanaz az `@login` szabály érvényes, mint az FA importálásnál; a szabad szöveges nevek nem számítanak. Útadat-importálás szükséges (`ROUTE_DATA_IMPORT=true`), hogy ezek a sorok helyben elmentődjenek.
- **Közösségi megmászások (becsült):** az általad létrehozott utakon (FA/FFA jelölések **vagy** útépítői adatok) lévő gyorsítótárazott pipák, levonva a saját naplód ugyanazon lekéréskor rögzített pipáit. Egy második csempe különválasztja a **sport / nittelt** utakat (Sport stílus, vagy bármely út, ahol nittek vannak rögzítve). A későbbi tulajdonosi ismétlések vagy törlések nem változtatják meg a régi pillanatképet. Ezek a megmászások összességének becslései, nem egyedi mászók vagy élő számlálók; a láthatósági különbségek és a hiányos tulajdonosi napló befolyásolhatja őket.
- **Közösségi lefedettség:** a kártya megmutatja, hogy az összes jogosult út közül hány megjelölt naplózott úthoz tartozik párosított számlálási pillanatkép. Az ismert nulla értékek nullaként jelennek meg; a nem elérhető számlálásokat kihagyjuk ahelyett, hogy nullának tekintenénk. A részleges lefedettséget külön jelezzük. Teljesen hiányzó gyorsítótár esetén 'nem elérhető' üzenet jelenik meg.
- **Évek:** az első FA-d évétől a legutóbbiig. Minden FA dátuma az adott út **első naplózott sikeres megmászása** (lásd alább).
- **Nehézségi tartomány:** a legkönnyebb és legnehezebb FA-d, az út nehézsége (nem egyetlen hossza) alapján. Az utak és a boulderek külön vannak felsorolva, mert az Ewbank és a V-skálák nem hasonlíthatók össze. A nehézségi fokok az általad beállított út- és boulder-rendszerekben jelennek meg.
- **Stílusok:** hogyan oszlanak meg az FA-id sport, trad, boulder stb. között, a theCrag-en megadott stílus alapján.
- **Legutóbbiak:** a három legutóbbi FA-d a műszerfalon (a teljes lista a naplón keresztül érhető el).
- **Közösségi megmászások útonként:** a három legtöbbet mászott út a műszerfalon (a lista alatt továbbiak is szerepelnek).
- **Közösségi megmászások útonként:** legfeljebb nyolc megjelölt út, a közösségi becslés alapján rangsorolva. Minden sor mutatja az FA, FFA és/vagy útépítői adatot, egy stílusjelvényt (Sport/nittelt, Trad, Boulder, vagy más ismert stílus a gyorsítótárazott útinfóból), a becslést (vagy a 'Nem elérhető' feliratot), és azt, hogy mikor lett lekérve ez az adat. A számlálás frissessége külön tárolódik a többi útinfó mezőtől, így ha csak a bétát vagy a minőséget frissíted, a számláló nem fog újnak tűnni.

A kártya csak akkor jelenik meg a látogatóknak, ha legalább egy FA meg van jelölve. Addig a tulajdonos egy rövid útmutatót lát helyette.

Az útadat-importálást engedélyezni kell (`ROUTE_DATA_IMPORT=true`) a számlálási pillanatképek kitöltéséhez. A közösségi összesítések és a tulajdonosi számlálási pillanatképek az út API-ból származnak a háttérben történő importálás során (futásonként 100 út, ütemezési és visszalépési szabályokkal). Az összesítések és egyéb útadatok automatikus frissítéséhez állítsd a `ROUTE_DATA_REFRESH_DAYS` értéket egy egész napra 30 és 3650 között (pl. a `90` javasolt, vagy a `180` körülbelül fél évre) a `ROUTE_DATA_IMPORT=true` mellett. Az utak ennyi nap után válnak jogosulttá a frissítésre egy sikeres naplószinkronizálás után, megosztva a 100 utas keretet az új utakkal. Az új utak kerülnek előre, majd a legrégebbi elavult adatok; nagy elmaradás esetén több szinkronizálásra is szükség lehet. Ha nincs beállítva, `0`, 30 alatti vagy 3650 feletti érték esetén marad az egyszeri lekérdezés; a **Refresh all** (Összes frissítése) a Beállításokban továbbra is manuális alaphelyzetbe állítási lehetőség marad. A kézi jelölések és azok eltávolítása védve marad.

A Beállításokban az úttörténet-ellenőrző gomb visszaszámol a következő engedélyezett futásig, majd automatikusan elérhetővé válik. A futások között legalább egy percnek el kell telnie; blokkolás vagy hiba esetén hosszabb várakozás is szükséges lehet. JavaScript nélkül frissítsd a Beállítások oldalt az elérhetőség frissítéséhez.

## Mikor számít egy FA, és mi a dátuma

Az első megmászás sikeres teljesítés, ezért a dátuma a megjelölt út **első rögzített sikeres megmászásának** dátuma. A korábbi próbák és beleülések (hang-dog) nem számítanak, ahogy a későbbi ismétlések sem. Ha eddig csak próbákat naplóztál, az út továbbra is megjelenik a kártyán (a legkorábbi mászásod dátumával), de nem kapsz érte jelvényt vagy mérföldkövet, amíg nem naplózol egy sikeres megmászást (send).

## Jelvények és mérföldkövek

Ezek a tulajdonos által megjelölt FA/FFA adatokból (és minden megjelölt út első sikeres megmászásából) válnak elérhetővé, nem a privát jegyzetek bekapcsolásától. A Mérföldkövek kártya és a jelvénykatalógus ugyanazokat a küszöbértékeket használja – nem egy sort utanként.

- **First Ascent** (Első megmászás) és **First Free Ascent** (Első szabadmegmászás): az első sikeres megmászásod egy általad FA-ként vagy FFA-ként megjelölt úton.
- **Összesített első megmászások száma** (5, 10 / Úttörő, 20, 50, 100): ennyi különböző, FA-ként vagy FFA-ként megjelölt út.
- **Első szabadmegmászások száma** (5, 10, 20, 50, 100): csak az FFA jelölések.
- **Stílus szerinti első megmászások száma** (10, 20, 50 Sport, Trad és Boulder esetén): FA vagy FFA jelölések az adott stílusban.
- **Útépítő**, **Útfejlesztő** (5), **Falépítő** (10), **Sziklaépítész** (25): útépítői adatok a gyorsítótárazott úttörténetből, az egyes utakon a `@login` nevedet tartalmazó legkorábbi útépítői bejegyzés dátuma szerint (nem a naplózott megmászások alapján).
- **Közös szikla** (10), **Közönségkedvenc** (50), **Száz kéz** (100), **Helyi klasszikus** (500): becsült közösségi megmászások az általad létrehozott utakon (FA/FFA vagy útépítő), a párosított számlálási pillanatképek alapján. A számok a megmászásokat jelentik, nem az egyedi mászókat. A hiányos lefedettséget a jelvény részleteinél jelezzük.
- **Nittelt zsongás** (10), **Sportmágnes** (50), **Akasztós klasszikus** (100): ugyanez a becslés, de csak a Sport stílusú vagy nittelt utakra korlátozva.

Minden küszöbérték dátuma az azt elérő út első sikeres megmászása; a részleteknél szerepel a mérföldkövet feloldó út neve.

Az érvényes történeti dátum nélküli útépítői adatok továbbra is beleszámítanak az útépítői jelvényekbe, de a megszerzés dátuma ismeretlen marad. A közösségi megmászási jelvények megszerzésének dátuma szintén ismeretlen marad – az összesítések gyorsítótárazott adatok, nem pedig egy konkrét esemény napja.
