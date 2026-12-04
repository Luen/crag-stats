# Megmászás naptár

A **Megmászás naptár** egy éves hőtérkép azokról a napokról, amikor mászásokat naplóztál. A cellák az adott dátumra vonatkozó `/logbook?day=` útvonalra mutatnak.

## Intenzitás

A színek az adott napon naplózott megmászások számával skálázódnak (üres → kevés → sok), ugyanazt a zöld hőtérkép-színskálát használva. A próbálkozások beleszámítanak az intenzitásba; a buboréksúgó továbbra is külön jelzi a sikeres megmászások számát.

## Nehézség

Minden nap az adott napi **legnehezebb sikeres megmászás** színeit kapja, ugyanazt a Kezdő → Elit sávpalettát használva, mint a másutt látható nehézségi jelzések. Azok a napok, amikor csak próbálkozások voltak (sikeres megmászás nélkül), visszafogott „próbálkozás” kitöltést kapnak. Ha egy napon vegyesen fordulnak elő boulder és út nehézségek, a naptár a magasabb sáv-azonosítót választja — a sávok nem tökéletesen összehasonlíthatóak a különböző rendszerek között.

Az Intenzitás / Nehézség beállításodat a böngésző tárolja (`cs_heatmap_mode`).

## Időjárás

Amikor a választható [időjárás-gyorsítótár](/docs/weather) tartalmazza bármelyik mászónapodat, megjelenik egy harmadik, **Időjárás** mód. Minden mászónap az első tárolt időjárással rendelkező szabadtéri megmászás körülményei szerint kap színt: hó, eső, forró (35°C+), fagyos, kellemes (15–25°C és száraz) vagy enyhe, ugyanazokat a szabályokat használva, mint a jelvények. Azok a napok, amelyekhez nincs tárolt időjárás (terem, nincsenek koordináták, még nincs lekérve), visszafogott szürkék maradnak. A buboréksúgók listázzák a maximumot, a minimumot és az esőt, a naptár alatti **Időjárási értékek megtekintése** táblázat pedig szövegesen is megjeleníti ugyanezeket a számokat a kiválasztott évre.

A naptár cellái minden böngésző-időzónában megőrzik a naplózott naptári dátumot, beleértve a nyári időszámítás átállásait is. Nem konvertálják a mászónapokat helyi időbélyegekké.
