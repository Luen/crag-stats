# Aktivitás

Az irányítópulton található **Havi statisztikák** és **Éves statisztikák** kártyák egy pillantással összefoglalják a mászási mennyiséget. Az **Aktivitás** (`/activity`) a részletes oldal, ha a grafikonoknál többre vágysz: egy teljes havi bontású táblázat (mászások, sikeres mászások, magasság, stílusok megoszlása) és az évről évre történő összehasonlítás.

## Mi számít bele

- **Mászások** — minden rögzített bejegyzés az adott napon/hónapban/évben (a kísérleteket is beleértve).
- **Sikeres mászások** — a sikeresként rögzített bejegyzések (lásd: [Bejegyzéstípusok](/docs/tick-types)).
- **Magasság** — a mászásból vagy az út megadott magasságából számított méterek.
- **Stílusok** — Sport / Trad / Boulder a stílus alapján; minden más az **Egyéb** kategóriába kerül a táblázatban.

A hónapokra mutató linkek megnyitják az adott naptári hónap mászónaplóját. Az évekre mutató linkek (az éves kártyán/táblázatban) a `/logbook?year=` oldalt nyitják meg.

## A külön oldal szerepe

Ugyanannak a két grafikonnak az ismétlése önmagában csak az oldalsáv felesleges zsúfoltságát okozná. Az Aktivitás oldal **havi bontású táblázatot** ad, és segít az évek közötti változások gyors áttekintésében. Ezek indokolták, hogy az adatok a kisebb kártyák helyett külön oldalra kerüljenek.

## Sorozatok

A Sorozatok kártya mutatja az aktuális napi, heti és havi sorozatodat a mindenkori **leghosszabb** napi sorozatod mellett (négy metrikus csempe). A leghosszabb sorozat kezdő és záró dátuma a csempék alatt látható. Ha több egyformán hosszú rekord létezik, a legkorábbi időszak jelenik meg.
Egyetlen mászónap esetén egyetlen dátum látható; ha nincs előzmény, nem jelennek meg dátumok.

A lábléc mutatja az utolsó mászónapodat is, azt, hogy azóta hány teljes nap telt el (ha az aktuális napi sorozat megszakadt), valamint az összes **aktív napot** (különálló mászónapok száma). A napok az érvényes, rögzített mászási dátumokból származnak; a kísérletek és sikeres mászások, a beltéri és kültéri mászások egyaránt számítanak, és az egy napon belüli több mászás egynek minősül. Lásd a [Jelvények](/docs/badges) oldalt a 7, 10 és 30 napos mérföldkövekért.

Az aktuális napi sorozat ma ér véget, vagy tegnap, ha ma még nem másztál.
A naptári napok összehasonlítása UTC-t használ, így a szerver időzónája és a nyári időszámítás váltásai nem mozdíthatják el a rögzített napot. A jövőbeli dátummal ellátott bejegyzések nem hosszabbítják meg az aktuális sorozatot.

Az aktuális heti és havi sorozatok ugyanezt a türelmi szabályt követik: az aktuális időszakkal véget érő egymást követő időszakokat számolják, vagy a közvetlenül megelőzőt, ha az aktuális időszakban még nem volt mászás. Egy teljes üres hét vagy hónap után az a számláló nulla. A hetek hétfőn kezdődnek, és a naptári határok UTC-t használnak, beleértve az ISO 53. hetet és az újévet is. A jövőbeli dátummal ellátott bejegyzések nem számítanak bele ezekbe a számlálókba.

## Legutóbbi aktivitások

Az irányítópult a legfrissebb **mászónapot** listázza elöl. Egy adott napon belül a legutóbb **rögzített** mászás kerül az élre, a szolgáltató naplóbejegyzés-létrehozási időbélyegzője alapján.
A megjelenített dátum a mászás dátuma marad: egy régebbi mászás mai rögzítése nem helyezi azt egy későbbi mászónap mászásai elé. A rögzítés sorrendje a mászási sorrendet helyettesíti, ha a mászásokat egymás után viszed fel, nem pedig egy rögzített mászási időpontot jelent.

A hiányzó vagy érvénytelen naplózási idővel rendelkező bejegyzések az aznapi időponttal ellátott bejegyzések után következnek.
Azonos vagy nem elérhető naplózási idők esetén a tárolt mászás-azonosítót (ID) használjuk, a legújabbat előre véve, hogy a sorrend stabil maradjon. A szerkesztési/szinkronizálási időbélyegek nem használatosak naplólétrehozási időként.

A legutóbbi aktivitások ugyanazokat a stílus-jelvényeket mutatják, mint a mászónapló: az út típusát, az eltérő rögzített biztosítási módot, ha alkalmazható, és az olyan egyértelmű szóló variációkat, mint a Lead solo vagy a Top-rope solo. A hiányzó partnerek soha nem jelentik azt, hogy a mászás szóló volt.
