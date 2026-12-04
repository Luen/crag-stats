# Heti sessionök

A **Heti sessionök** kártya azt számolja, hogy a kiválasztott évben hetente hány mászó **sessiont** rögzítettél.

## Mi az a session?

A session egy olyan **naptári nap**, amelyhez legalább egy megmászás tartozik a naplódban – ugyanaz az elv, mint a projektkártyák „session” számlálója. Két tick ugyanazon a napon továbbra is egy sessionnek számít. A bejegyzés nélküli napok üres oszlopok.

## Átlag

Az **Átlagos session / hét** az év összes sessionjének száma elosztva az adott évre megjelenített hetek számával (körülbelül 52–53 ISO-hét, amely átfedi a naptári évet). A csendes telek lehúzzák az átlagot, egy sűrű mászótúra-időszak pedig felfelé húzza.

A hetek hétfővel kezdődnek (a megmászás UTC-dátuma szerint). Koppints egy oszlopra az adott hét naplójának megnyitásához.

A session-analitika szigorú UTC naptári napos validációt alkalmaz: a helykitöltők (`2018-00-00`), a lehetetlen dátumok (`2024-02-31`) és a hiányzó dátumok nem számítanak sessionnek. A szökőnapok csak szökőévekben érvényesek. Az azonos beírt dátumhoz tartozó ismételt tickek vagy időbélyegek továbbra is csak egyszer számítanak, függetlenül a böngésző vagy a szerver időzónájától. Ez a szabály közös a Partnerek, a Hét napja, a vezérlőpult aktív napjai és az Időjárás funkciókkal.
