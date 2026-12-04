# Legjobb hónapok

A **Legjobb hónapok** kártya összehasonlítja a [theCrag szezonalitást](https://www.thecrag.com/article/Seasonality) a leggyakrabban látogatott sziklafalaidra vonatkozóan azzal, hogy **valójában mikor mászol ott**.

## Honnan származnak az adatok

A theCrag útonként egy **12 értékből álló szezonalitási görbét** tárol (naptári hónaponként egy értéket). A Crag Stats elmenti ezt az út adatai közé az opcionális útadat-importálás során (`ROUTE_DATA_IMPORT`, alapértelmezés szerint ki van kapcsolva). Amíg egy utat legalább egyszer nem kérdez le a rendszer, nincs megjeleníthető szezonalitási adat.

## Hogyan összesítjük az adatokat

A mászónaplód minden sziklafalához:

1. **Saját volumen** — a megmászásaid száma naptári hónaponként (az összes év összesítve).
2. **theCrag szezonalitás** — minden egyes úthoz, amit azon a sziklafalon naplóztál, vesszük a mentett 12 hónapos görbét, és súlyozzuk azzal, hogy **hányszor másztad meg az adott utat**. Azok az utak, amelyeknél több naplózott megmászásod van, nagyobb mértékben befolyásolják a sziklafal átlagát.

Legfeljebb **hat** sziklafalat jelenítünk meg az összes megmászásod alapján rangsorolva, de csak azokat, ahol legalább egy megmászott úthoz van elmentett szezonalitási adat.

## A grafikon értelmezése

- **Narancssárga oszlopok** — súlyozott átlagos szezonalitás (magasabb = népszerűbb a theCrag-en abban a hónapban).
- **Szürke oszlopok** — a te megmászásaid az adott hónapban azon a sziklafalon.

Ha a szürke oszlopok más hónapokban csúcsosodnak ki, mint a narancssárga sáv, akkor lehet, hogy szezonon kívül mászol — vagy kicsi a mintavételed.

## Szezonalitás frissítése

Indítsd el a **Sync** folyamatot a Beállításokból. Engedélyezett útadat-importálás mellett a szezonalitási adatok a háttérben töltődnek be (sebességkorlátozással, futtatásonként legfeljebb 100 út).

A Szektorok oldal az [eltárolt látogatási napjaid időjárását](/docs/weather) is meg tudja mutatni. Ez a naplózott napjaid körülményeit írja le, függetlenül az itt használt útszezonalitástól.

## Keresés hónap szerint

Nyisd meg a [Szezonalitás keresőt](/seasonality) a Legjobb hónapok kártyáról, hogy böngészhesd a szinkronizált mászónaplód összes sziklafalát és útját, amelyekhez van mentett havi adat. Válassz egy hónapot (alapértelmezés szerint az aktuális hónapot a megjelenítési időzónád szerint), keress rá egy sziklafalra, területre vagy út nevére, és válts a **Sziklafalak** és **Utak** között. A keresések, a hónapválasztás, a rendezés és az oldalak az URL-ben tárolódnak, így elmentheted őket a könyvjelzők közé, vagy megoszthatod őket. Válaszd az **Utak megtekintése** lehetőséget egy adott sziklafalra való szűkítéshez, vagy a **Keresés az összes sziklafalon** opciót a szűkítés feloldásához.

Az eredmények rangsorolása a kiválasztott hónap értékének és az adott eredmény éves görbéjének legmagasabb értékének hányadosa alapján történik. Például egy 5-ös érték 10-es éves csúcs mellett az **éves csúcs 50%-át** mutatja. Azonos értékek esetén a név dönt; név szerint is rendezheted a listát. Nincs meghatározott „szezonban” küszöbérték. A csak nullákból álló görbe **Nincs szezonalitási jele**, és a pozitív csúccsal rendelkező görbék után kerül a listába. A hónapsáv és a kibontható értéktáblázat mind a tizenkét hónapot mutatja.

A sziklafalak görbéi ugyanazt a megmászás-súlyozott átlagot használják, mint az irányítópult: a több naplózott megmászással rendelkező utak nagyobb hatással bírnak; a hiányzó útgörbék nem számítanak bele az átlagba. Egy út nevére keresve megtalálhatod a hozzá tartozó sziklafalat, de ez nem változtatja meg a sziklafal teljes görbéjét. A sziklafalakat a szolgáltató terület-azonosítója alapján tartjuk külön, ahol ez elérhető. Minden sziklafalnál látható, hogy hány naplózott útjához van adat; az oldal a találati listában szereplő utak lefedettségét is jelzi. A hiányzó vagy hibás görbék ismeretlenek maradnak, és kimaradnak a rangsorolt eredményekből.

Az út-eredmények hivatkoznak az adott út összes mászónaplós bejegyzésére és a theCrag-en található kalauzoldalára. A böngésződ Vissza gombjával visszatérhetsz a kereséshez. A keresés csak a helyi gyorsítótárból olvas, nem indít lekérdezést a szolgáltatótól, és nem keres a teljes theCrag katalógusban. A lefedettség növeléséhez engedélyezd az opcionális útadat-importálást és a szinkronizálást.

A szezonalitás a **közösségi mászási szokásokat** írja le, nem az előrejelzett időjárást vagy a naplózott látogatásaid során mért körülményeket. A látogatási napok megfigyeléseit lásd az [Időjárás](/docs/weather) menüpontban.
