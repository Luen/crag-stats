# Mászóstílusok

A **mászóstílus** (tick type) azt rögzíti, hogy _hogyan_ másztál meg valamit, nem csak azt, hogy felértél-e a tetejére. Egy onsight többet ér, mint egy azonos nehézségű úton elért red point. Ezért kezeli őket külön a theCrag (és a Crag Stats).

Az alábbi táblázatokban a **Send** azt jelenti, hogy a Crag Stats sikeres (tiszta) mászásként számolja el a bejegyzést, például a „sikeres mászásoknál”, a sikerrátáknál és a piramisoknál. Az **Attempt** azt jelenti, hogy próbálkozásként van rögzítve: szürkével jelenik meg a grafikonokon, beleszámít a mászási volumenbe, és projektként jelölhet meg egy utat.

<!-- component:tick-types -->

## Hogyan használjuk itt a bejegyzéseket

- A **piramisok és grafikonok** minden mászóstílust egységesen színeznek: onsight zöld, flash sárga, red point piros, pink point rózsaszín, send/tiszta kék, próbálkozások szürke.
- A **CPR** minden bejegyzést eltol egy nehézségi fokozattal (egy onsight nehezebbnek számít, mint egy red point); lásd: [CPR](/docs/cpr).
- A **projektek** olyan utak, amelyeknél vannak próbálkozások, de még nincs sikeres mászás. Egy elsőre teljesített út (onsight vagy flash) sosem projekt.
- Az **edzési terhelés** a próbálkozásokat a sikeres mászás 0,8-szorosával számolja, mivel egy út próbálgatása is kemény munka; lásd: [Training load](/docs/training-load).

## Számításba vett mászóstílusok az elemzésekben

A theCrag oldalon a nem sikeres próbálkozások (mint például a `Working`, `Attempt`, `Hang dog` vagy `Retreat`) is mászásként kerülnek rögzítésre. Ha projektelés közben számos gyakorló próbát (working burn) rögzítesz, az összes kísérlet beszámítása a műszerfal összesítéseibe eltorzíthatja a fő mászásszámodat, a stílusmegoszlást és a mászótípusodat.

A **Settings → Display & visibility → Counted tick types** menüpontban beállíthatod, hogyan kezelje a Crag Stats az egyes mászóstílusokat:

- **Enable (Mindenhol számol):** Szerepel a fő mászásszámban, a szakág szerinti felosztásban, a szikláknál és szektoroknál, a piramisokban, a térképes összesítőkben, az Eddington-számokban, az útismétléseknél, a mászói profil tengelyein, az aktivitási hőtérképeken, az edzési terhelésnél, a jelvényeknél, a projekteknél és a céloknál.
- **Projects & goals only (Összesítésen kívül):** Kimarad a fő mászásszámból, a szakágak megoszlásából, a sziklákból, szektorokból, piramisokból, térképes összesítőkből, Eddington-számokból, útismétlésekből és a mászói profil tengelyeiből, de továbbra is számít a projektfelismerésnél, a session aktivitásnál (hőtérkép, sorozatok, heti sessionök és napi grafikonok), az edzési terhelésnél, a jelvényeknél és a nehézségi céloknál.
- **Hide (Teljes kizárás):** Kimarad minden elemzésből, projektből, célból és jelvényből.

A logbook ettől a beállítástól függetlenül mindig megőrzi és megjeleníti az összes rögzített mászásodat teljes szűrési lehetőséggel. Arról, hogy melyik beállítás mely jelvényekre van hatással, lásd a [Badges](/docs/badges) oldalt.

Ha egy beállított mászóstílus kizár néhányat a rögzített mászásaid közül, a műszerfal újraszámolja a profiladatokat is, amelyek alapvetően a theCrag-ről származnak (kültéri és beltéri mászások, kipipált utak, összmagasság és mászótípus) a számításba vett mászásaid alapján, így az oldalon található összes adat ugyanarra a bejegyzéshalmazra vonatkozik. A beállítások törléséhez használd az **All logged ticks** előbeállítást, ha vissza szeretnél térni a theCrag saját összesítéseihez.

## Forrás

A meghatározások a theCrag [Tick types](https://www.thecrag.com/en/article/ticktypes) szócikke alapján készültek. Nem minden mászóstílus alkalmazható minden biztosítási módra.
