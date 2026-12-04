# Megjelenítési beállítások

A **Beállítások → Megjelenítés és láthatóság** szabályozza, hogyan jelenjenek meg a dátumok és a mértékegységek az egész oldalon. A választott beállítások minden látogatóra vonatkoznak, nem csak a tulajdonos böngészőjére, és a következő oldalbetöltéskor lépnek életbe.

## Dátumformátum

| Opció           | Példa          |
| --------------- | -------------- |
| **Automatikus** | 2026. okt. 27. |
| **NN/HH/ÉÉÉÉ**  | 27/10/2026     |
| **HH/NN/ÉÉÉÉ**  | 10/27/2026     |
| **ÉÉÉÉ-HH-NN**  | 2026-10-27     |

Az **Automatikus** beállítás az oldal megjelenítési nyelvét (`DISPLAY_LOCALE`) követi, így a legtöbb látogató számára természetes módon jelenik meg külön konfiguráció nélkül.

A formátum módosítja a látható naptári napokat az irányítópulton, a mászónaplóban, az időjárás oldalakon, a jelvényeknél, a céloknál, a mérföldköveknél és a grafikonokon. A szűrőlinkek, a `datetime` attribútumok, a grafikonadatok és az URL-paraméterek megőrzik ISO `YYYY-MM-DD` értékeiket, így egy megosztott link mindig ugyanarra a napra mutat.

## Mértékegységek

Minden mérésnek saját beállítása van, így tetszőlegesen kombinálhatod őket:

| Mérés           | Opciók                        |
| --------------- | ----------------------------- |
| **Magasság**    | Méter (m), láb (ft)           |
| **Távolság**    | Kilométer (km), mérföld (mi)  |
| **Hőmérséklet** | Celsius (°C), Fahrenheit (°F) |
| **Szél**        | km/h, mph                     |
| **Csapadék**    | Milliméter (mm), hüvelyk (in) |

Az előbeállítások mind az ötöt egyszerre kitöltik:

- **Metrikus**: méter, kilométer, Celsius, km/h és milliméter.
- **Imperiális (USA)**: láb, mérföld, Fahrenheit, mph és hüvelyk.
- **UK (Vegyes)**: méter, mérföld, Celsius, mph és milliméter.

Az előbeállítások csak gyorsmódot kínálnak: egy egyedi egység utólagos módosítása egyéni kombinációt hoz létre, a Beállítások űrlap pedig mutatja, mely értékek vannak tárolva.

## Mi marad metrikus

Az adatbázis mindig méterben tárolja a magasságot, kilométerben a távolságot, °C-ban a hőmérsékletet, km/h-ban a szelet és milliméterben a csapadékot. Az átváltás csak az oldal megjelenítésekor történik, így az egységek váltása soha nem írja át a mászónaplódat, a céljaidat vagy az importált adataidat.

- A **CSV export** megőrzi a kanonikus metrikus oszlopait.
- A **jelvényküszöbök** (magassági pontok, hőség, fagy, eső, szél stb.) metrikus egységekben vannak meghatározva. Csak a megfogalmazás módosul, például a **Hőhullám** metrikus rendszerben „35°C vagy melegebb”, Fahrenheitben pedig „95°F vagy melegebb” szöveggel jelenik meg. Ugyanazok a mászások ugyanazokat a jelvényeket érdemlik ki mindkét esetben.
- Az **időjárási szűrők**, mint például a mászónapló hőség, fagy, eső, hó és szél szűrői, megőrzik metrikus küszöbértékeiket.
- A **konverziók kerekítve jelennek meg**, így a lábban, mérföldben vagy hüvelykben megadott érték hozzávetőleges, nem pedig egy második tárolt adat.

## Egyszeri felülbírálások

Az irányítópult elfogadja a `?units=metric`, `?units=imperial` vagy `?units=uk` paramétereket egy előbeállítás megtekintéséhez annak mentése nélkül. Az egyedi paraméterek egyszerre egy mérést bírálnak felül: `unitHeight`, `unitDistance`, `unitTemp`, `unitWind` és `unitPrecip` (például `?unitTemp=fahrenheit&unitWind=mph`). Ezek csak az adott oldalbetöltésre vonatkoznak, és nem módosítják a Beállításokat.

## Hol jelennek meg a beállítások

A dátum- és egységválasztások érvényesek az irányítópultra, a mászónaplóra, a tevékenységi naptárra, az edzésterhelésre, az időjárási oldalakra, a szektorokra, a mászótérképre, a célokra, a jelvényekre, a mérföldkövekre, a beágyazott kártyákra és az offline pillanatképre. A nehézségi skálák rendszerei különállók: lásd [Nehézségi fokozatok](/docs/grades).
