# Partnerek

A **Partnerek** oldal (és az irányítópult kártyája) a mászónaplód `with` / partnerek mezőjében megjelölt személyeket rangsorolja. Kattints egy névre a mászónapló megnyitásához a pontos partner-egyezések szűrésével.

## Mutatók (`/partners`)

Használd a jobb felső kapcsolót:

- **Mászások** (alapértelmezett) — minden rögzített mászás, amelynél meg van adva az adott partner
- **Alkalmak** — egyedi naptári napok legalább egy közös mászással (ugyanaz a „session = nap” elv, mint a [Heti alkalmak](/docs/sessions-per-week) esetében; az érvénytelen helyőrzőket, mint a `2018-00-00`, a rendszer kihagyja, ahogy a Hét napjai funkciónál is)
- **Területek** — az adott partnerrel mászott különböző sziklák, az elérhető tárolt szolgáltatói terület-azonosítók (ID) használatával. Az átnevezések megtartják az azonosságot, míg az azonos nevű, de eltérő azonosítóval rendelkező sziklák külön maradnak. Azonosító nélkül a nevek egyeztetése kis- és nagybetűre nem érzékeny; az üres és az „Ismeretlen” neveket a rendszer kihagyja. A csak nevet tartalmazó sor akkor kapcsolódik egy ismert azonosítóhoz, ha az adott név pontosan egy azonosítóhoz tartozik

A választásodat a böngésző tárolja (`cs_partners_metric`).

## Megjegyzések

- A felhasználónevek normalizálva vannak (a kezdő `@` jel törölve); ugyanaz a személy különböző kis- és nagybetűs írásmóddal egy sávban jelenik meg.
- A sok rögzített mászással járó többkötélhosszas napok jobban növelik a **Mászások** számát, mint az **Alkalmakat**.
- Valaki, akivel csak egyetlen sziklánál mászol, alacsonyabb helyezést ér el a **Területek** között, mint egy utazó partner, akivel kevesebb rögzített mászásod van.

Az irányítópult előnézete és a teljes oldal ugyanazokat a naplózott mászásokat használja, beleértve azokat a korábbi mászásokat is, amelyeknél az út adatai nem érhetők el. A hiányzó útadatok nem törlik a partneri mászásokat vagy az érvényes napokat; ismert helyszín hiányában azonban nem adódnak hozzá a területekhez. Egyéb út-alapú statisztikák az irányítópulton továbbra is igénylik az út adatainak meglétét.

Az irányítópult kártyája megosztja a kiválasztott mutatót ezzel az oldallal, és megjeleníti az adott mutató szerinti legjobb hét partnert. Kattints a Partnerek címre a teljes lista megtekintéséhez.

A jelvények, a legnehezebb megmászások, a figyelemre méltó teljesítések, a legutóbbi tevékenységek, valamint a nehézségi fokozathoz vagy FA-hoz kötődő mérföldkövek is megjelenítik a rögzített társakat. A hozzárendelés a kiválasztott mászást követi, nem az út összes ismétlését. Az út-szintű fejlesztési/közösségi kártyák és az összesített mérföldkövek nem következtetnek a társakra. A nevek kis- és nagybetűtől függetlenül de-duplikálva vannak; a hiányzó neveket a rendszer kihagyja, és soha nem tekinti a szólómászás bizonyítékának.
