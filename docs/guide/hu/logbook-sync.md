# Mászónapló szinkronizálása

A Crag Stats kétféleképpen juthat hozzá a mászónaplódhoz:

- **API szinkronizálás** egy theCrag támogatói API kulccsal. A meglévő ütemezés szerint fut (`SYNC_CRON`, alapértelmezés szerint naponta), a **Beállítások → Szinkronizálás most** menüpontból (nyisd meg a **`/settings`**-t, vagy előbb a **`/login`**-t, ha az `APP_PASSWORD` be van állítva), valamint a Docker workerből. Új telepítés esetén a rendszer induláskor szinkronizál, ha a kulcs konfigurálva van.
- **Manuális CSV feltöltés**. Exportáld a mászónaplódat a theCrag-en, és töltsd fel a fájlt a **Beállítások → CSV importálás** menüpontban, amikor frissíteni szeretnél.

## Mentés: helyi másolat megőrzése

Az élő mászónapló tekintetében továbbra is a theCrag fiókod a hiteles forrás. A Crag Stats a szinkronizált megmászásokat, beállításokat, célokat, az útvonal-előtörténeti gyorsítótárat, az időjárási adatokat és a kapcsolódó állapotokat **SQLite**-ban tárolja (`DATABASE_PATH`, általában `./data/crag-stats.sqlite` vagy Dockerben `/data/crag-stats.sqlite`). Készíts biztonsági mentést a Docker **adatkötetéről** (vagy arról a gazdagép-könyvtárról, amelyet a `/data` ponthoz csatoltál) a többi homelab mentéseddel együtt. A konzisztens fájlmentés érdekében állíts le minden alkalmazást és workert, amely ezt az adatbázist használja, másold le a kötetet (beleértve a `-wal` / `-shm` kiterjesztésű fájlokat is), majd indítsd újra őket. Ha ezeket a fájlokat egyenként másolod, miközben az író folyamatok futnak, inkonzisztens mentés jöhet létre; használj SQLite-ot ismerő online mentési eszközt, ha futva szeretnéd hagyni az alkalmazást. A Compose az image-frissítések során is megőrzi a kötetet.

Ha hordozható, táblázatkezelő-stílusú másolatot szeretnél, nyisd meg a **Beállítások → Adatvédelem és adatkezelés** menüpontot, és használd a **Mászónapló letöltése CSV-ként** opciót (ugyanaz a művelet, mint a `/settings/export`). A fájl a theCrag-éhez hasonló CSV formátumú a helyi mászónaplóról: utak, tickek, partnerek, minőség, dátumok és megjegyzések/jegyzetek. A jegyzetek mindig szerepelnek ebben a letöltésben, mivel ez a te biztonsági mentésed; kezeld a fájlt személyes adatként. Később újra importálhatod a **Beállítások → CSV importálás** menüpontban (csak upsert – nem távolítja el azokat a megmászásokat, amelyek hiányoznak a fájlból). A **Minden helyi adat törlése** előtt tölts le egy CSV-t, ha tartalék megoldást szeretnél a theCrag-ről való újjáépítés idejére – bár a teljes visszaállítási útvonalat továbbra is a kötetmentés jelenti.

A Beállításoknál lévő CSV a Crag Stats-ból származik, nem pedig egy élő lekérés a theCrag-ről. Ha magáról a mászónaplóról szeretnél külső mentést, használd a theCrag saját **Művelet → Mászónapló exportálása CSV-ként** funkcióját is az online mászónaplódban.

## Mit importált a manuális szinkronizálás

A **Szinkronizálás most** vagy a **Teljes újraszinkronizálás** sikeres befejezése után a Beállítások mutatja a feldolgozott megmászásokat,
új megmászásokat, a frissített meglévő megmászásokat, az új utakat, valamint az eltávolított megmászásokat/utakat.
A több megmászás által közösen használt út egyetlen új útnak számít. A „Frissítve” azt jelenti, hogy egy
meglévő megmászás újra feldolgozásra került; ez nem jelenti azt, hogy a tartalma is megváltozott.
Egy változatlan mászónapló esetén tehát nulla hozzáadás/eltávolítás és a meglévő megmászások
frissítése látszik. A kihagyott futások és a hibák saját üzeneteket jelenítenek meg, nem pedig egy sikeres összegzést.

A manuális CSV-feltöltések szintén mutatják a feldolgozott/új/frissített számokat, de soha nem távolítják el
a hiányzó bejegyzéseket. Az útadatok és az időjárási adatokkal való bővítés külön háttér-importálások: ha engedélyezve vannak, minden sikeres szinkronizálás vagy CSV-feltöltés után elindulnak (beleértve a `POST /api/logbook/csv` hívással történő feltöltéseket is), és nem szerepelnek ezekben a mászónapló-számokban. Az összegzés a
befejezett gombnyomásos műveletet írja le; ez nem egy tartós szinkronizálási előzmény.

## API szinkronizálás

Állítsd a `THECRAG_API_KEY` értékét a támogatói mászónapló-olvasási kulcsodra. Minden szinkronizálás beolvassa a teljes mászónaplót, és egyezteti a helyi megmászásokat, beleértve a törléseket is. Ez a mód részletesebb út-, profil- és többhosszas adatokat biztosít, és ez az egyetlen módja annak, hogy a Crag Stats automatikusan kapcsolatba lépjen a theCrag-gel a mászónaplódért.

### Ha az API szinkronizálás sikertelen

A Beállítások mutatja a hibát, és megőrzi az utolsó sikeres szinkronizálás időpontját. Az üzenet megnevezi az okot, ha a theCrag jelent ilyet, amelyet a theCrag rövid hibakódja követ (például `invalid-api-key`):

- **Érvénytelen kulcs:** a theCrag elutasította a `THECRAG_API_KEY`-t. Ellenőrizd az elírásokat, vagy cseréld le, ha lejárt vagy visszavonták, majd indítsd újra a szervert.
- **Hozzáférés megtagadva:** a kulcsnak nincs mászónapló-olvasási jogosultsága. Ellenőrizd a támogatói kulcsodat, vagy töltsd fel manuálisan a CSV-exportodat (lásd lentebb).
- **Használati korlát:** a kulcs elérte a theCrag kéréshatárát. Várd meg, amíg alaphelyzetbe áll, majd próbáld újra a szinkronizálást.

Ha egy későbbi oldal sikertelen, a korábbi oldalak frissítései a gyorsítótárban maradnak, de a hiányzó megmászások nem törlődnek, és a futás nem lesz sikeresnek jelölve. A következő ütemezett futás (alapértelmezés szerint naponta) vagy a **Szinkronizálás most** újrapróbálja a teljes mászónaplót az 1. oldaltól. Az API hibák nem szüneteltetik az ütemezést.

## Manuális CSV feltöltés

Nincs támogatói kulcsod? A theCrag-en nyisd meg a mászónaplódat, és válaszd a **Művelet → Mászónapló exportálása CSV-ként** lehetőséget, majd töltsd fel a fájlt a **Beállítások → CSV importálás** menüpontban. Ismételd meg bármikor, amikor új tickeket szeretnél beolvasni.

A manuális feltöltések hozzáadják és frissítik a megmászásokat, de soha nem távolítják el azokat a megmászásokat, amelyek hiányoznak a fájlból. A törölt tickek eltávolításához használd a **Minden helyi adat törlése** opciót, és tölts fel egy friss exportot. A CSV kevesebb mezőt tartalmaz, mint az API (beleértve a kevesebb profil-, út-metaadatot és többhosszas információt), és nem tartalmazza a theCrag privát megmászási jegyzeteit (`privateMarkdown`); csak a nyilvános Comment oszlop kerül importálásra. Az ausztrál boulder-szintek az országot/elérési utat használják AU jelzésként, így nem válnak tévesen V-fokozatokká.

Az útadatok importálása az FA/FFA krediteket a theCrag felhasználóneveddel veti össze. Az API szinkronizálás a profilodból menti ezt, és a `THECRAG_USERNAME` ebben a módban figyelmen kívül marad; a csak CSV-t használó telepítésnél ehelyett ez az érték kerül beállításra. Bejelentkezés nélkül az importálás leáll, mielőtt bármit is lekérne, ezért állítsd be (vagy jelöld be manuálisan az első megmászásokat a mászónaplóban).

## CSV mászónapló útadatokkal

Megtarthatod a mászónaplót CSV formátumban úgy, hogy továbbra is legyenek útadataid (népszerűség, megmászások száma, minőség, szezonalitás, hosszak) és automatikus FA/FFA jelöléseid. Állítsd be:

- `CSV_INGEST_TOKEN`: egy hosszú, véletlenszerű érték. Ez teszi lehetővé, hogy egy konténer vagy szkript CSV-exportot küldjön neked, így ez jelzi a Crag Stats-nak is, hogy a feltöltések a mászónapló forrásai: nem fut API szinkronizálás, így a feltöltött megmászások soha nem törlődnek, és a szinkronizálás soha nem írja felül a kulcstulajdonos mászóprofilját.
- `THECRAG_API_KEY`: a támogatói mászónapló-olvasási kulcsod, amely mostantól csak az útadatok és a szikla/szektor helymeghatározásához használatos.
- `THECRAG_USERNAME`: a theCrag felhasználóneved, hogy az FA/FFA előzmények egyezzenek veled (a CSV exportok ezt nem tartalmazzák).

Ez a teljes konfiguráció: három érték, nincs módváltó kapcsoló. `CSV_INGEST_TOKEN` nélkül a `THECRAG_API_KEY` szinkronizálja a mászónaplót, és az útadatok is ugyanazt a kulcsot használják. A háttérben futó út- és időjárás-importálások minden sikeres szinkronizálás vagy CSV-feltöltés után elindulnak, és követik az `IMPORT_CRON` ütemezést is (alapértelmezés szerint naponta), nem pedig a mászónapló ütemezését, így egy heti vagy havi `SYNC_CRON` mellett is naponta frissülnek az útadatok. Beállítások → **Útadatok importálása** mutatja a haladást, és manuálisan elindít egy futást.

## CSV feltöltése egy másik konténerből

Az alkalmi frissítésekhez a manuális feltöltés is megfelelő. Ha az exportodat olyan helyen tárolod, amelyet a hálózatod el tud érni – egy megosztott mappában, Nextcloud vagy Dropbox megosztáson, vagy egy kis kísérő konténerben, amely feltölt minden új exportot –, a Crag Stats HTTP-n keresztül is képes fogadni azt. Állítsd a `CSV_INGEST_TOKEN`-t egy hosszú, véletlenszerű értékre, indítsd újra, majd küldd el a fájlt `POST` kéréssel:

```bash
curl -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" \
  --data-binary @thecrag-logbook.csv
```

A multipart feltöltés is működik, ahol a fájl egy `file` mezőben van. A token nélküli kérések elutasításra kerülnek, a sikeres válasz pedig jelzi, hány megmászás került feldolgozásra és mennyi volt új:

```json
{ "ok": true, "imported": 412, "created": { "routes": 318, "ascents": 412 } }
```

Ha importálás nélkül szeretnéd ellenőrizni a telepítést, küldj egy olyan törzset, amely nem export:

```bash
curl -s -o /dev/null -w '%{http_code}\n' -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" --data-binary 'x'
```

A `400` azt jelenti, hogy a végpont elérhető és a tokent elfogadta: elutasította a törzset, így semmi nem került mentésre. A `401` azt jelenti, hogy a token nem egyezett, míg a `404` azt, hogy az image régebbi, mint ez a végpont. Egy teljesen UI-korlátozott telepítésnél (`AUTH_SCOPE=all`), egy régebbi image `401`-es hibát ad bármely ismeretlen `/api/` útvonalra, ezért a `401`-et „token vagy image” hibaként értelmezd.

Az üres fájlok, a véletlenül elmentett bejelentkezési oldalak, vagy bármi, ami meghaladja a 25 MB-ot, importálás helyett elutasításra kerül. Ez a végpont ugyanazt a „csak upsert” importálást végzi, mint a Beállítások űrlapja, így soha nem távolítja el azokat a megmászásokat, amelyek hiányoznak a fájlból. Nem küld kérést a theCrag-nek: az exportnak továbbra is a saját böngésződből vagy egy általad vezérelt másik eszközből kell származnia.

## Miért nincs automatikus CSV letöltés

A Crag Stats soha nem jelentkezik be a theCrag weboldalára, és nem tölt le exportokat helyetted. A theCrag [feltételei](https://www.thecrag.com/terms#ownership-and-licenses) megkövetelik, hogy minden programozott hozzáférés az API-n keresztül történjen, és minden export egy teljes mászónapló-dump, ami megterhelő a szervereiknek. Ha saját magad exportálod és töltöd fel a CSV-t, az rendben van.
