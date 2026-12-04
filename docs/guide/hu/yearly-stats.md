# Éves statisztikák

Az évről évre táblázat a mászások és onsightok különbségét mindig darabszámként, míg a magasságkülönbségeket a választott mértékegységben jeleníti meg, a diagram mérőszámától függetlenül.

Az **Éves statisztikák** vezérlőpulti kártya (és a diagramok az **[Aktivitás](/activity)** oldalon, ha az engedélyezve van) azt mutatják, hogyan változik a mászási volumen évről évre.

## Évenként

Oszlopok (legrégebbi → legújabb) a kiválasztott mérőszámhoz:

- **Mászások** — minden abban az évben naplózott tick
- **Sikeres mászások** — kizárólag a sikeres tickek (lásd: [Ticktípusok](/docs/tick-types))
- **Magasság** — a mászások összegzett magassága (méterben vagy lábban, a Beállításokban megadott mértékegység szerint), vagy ha a ticknél nincs megadva, az út magassága

Az egyes oszlopok alatti kis szám az előző naptári évhez viszonyított **évről évre mért változás** (vagy „—” az első évednél). Az évek oszlopai a `/logbook?year=` címre hivatkoznak.

## Halmozott

A vastag kiemelt vonal a kiválasztott mérőszám **folyamatos karrierösszesítését** mutatja. A vékony színes rétegek (amikor elérhetők a napi hőtérképadatok) mindegyike nulláról indul január 1-jén, és napról napra növekszik a közös január–december tengelyen, így közvetlenül összehasonlíthatod a szezonokat. Az év utolsó mászása után a vékony vonal **vízszintesen fut tovább decemberig** (nincs kitalált volumen). Kattints egy napra a vékony vonalon a dátumhoz tartozó `/logbook?day=` megnyitásához (az egér rávitele továbbra is az adott évösszesítést mutatja). A karrierpontok alatt a zárójeles szám **az adott év hozzájárulása**, nem pedig egy újabb évről évre mért változás.

A diagrammód beállítását a böngésző tárolja (`cs_yearly_chart`).

## Évről évre táblázat

Bontsd ki az **Évről évre táblázat** elemet a kártyán a mászások, a magasság és az onsightok számszerű változásaihoz a mászónapló minden évére vonatkozóan.
