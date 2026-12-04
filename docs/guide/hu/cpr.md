# CPR (Climber Performance Rating)

A **CPR** a theCrag értékelése a mászóteljesítményedről. A Crag Stats külön jeleníti meg a **sport**, **trad** és **boulder** CPR idővonalakat, ahogy a theCrag is teszi, mivel a három szakág értékelése jelentősen eltér.

## Hogyan számítja ki a theCrag a CPR-t

A theCrag a CPR-t körülbelül egymillió megmászás statisztikai elemzéséből hozta létre. A fő elvek:

- **Minden fokozat körülbelül 5-ször nehezebb az alatta lévőnél** (teljesítménytényező _P_ = 5 az Ewbank-skálán). Minden egyedi út, amit teljesítettél, hozzávetőlegesen a fokozatának _P_-edik hatványát adja hozzá a végösszeghez. Az összeget egy 5-ös alapú logaritmussal alakítják vissza fokozattá. Így egy fokozat öt megmászása körülbelül ugyanannyit ér, mint a következő nehezebb fokozat egyetlen megmászása.
- **Eltolások.** Számít, hogyan másztál. A megmászásokat a pontozás előtt egy fokozat-eltolással módosítják. Például a sportmászók körülbelül **2.1 fokozattal** nehezebbet másznak redpointban, mint onsightban, trad mászásnál pedig egy pinkpoint körülbelül **0.8 fokozattal** könnyebb egy redpointnál. Az eltolásokat külön számolják a sport, trad és boulder szakágakra.
- **Egy fokozat megerősítése.** Egyetlen megmászás egy új fokozatban lehet egy könnyű út vagy véletlen szerencse is. A _fokozatod_ csak körülbelül **három** megmászás után emelkedik, de minden megmászás továbbra is növeli az értékelést.
- **Csökkenés.** Ha abbahagyod a mászást, a CPR évente körülbelül **0.7 Ewbank fokozattal** csökken (nagyjából a fokozat háromnegyedével).
- Egy út **ismétlései** csak egyszer számítanak (a legjobb megmászás), és az út hivatalos fokozatát veszik alapul a saját véleményed helyett.

A theCrag minden szakághoz (sport, trad és boulder) vezet egy csökkentett és egy csökkenés nélküli értékelést.

## Honnan veszi a Crag Stats

- **A theCrag API-jából (ajánlott).** Amikor támogatói API kulccsal szinkronizálsz, minden megmászás tartalmazhatja a theCrag saját CPR értékeit. Ha egy szakágon belül elegendő megmászásod rendelkezik ilyennel (legalább 3, és az adott szakág megmászásainak legalább 20%-a), az idővonal a **theCrag csökkentett CPR-jét** használja, _theCrag CPR_ néven.
- **Hozzávetőleges modell (tartalék).** Ellenkező esetben a Crag Stats saját CPR-t számol, _Approx._ jelöléssel. Ugyanazokat az elveket használja: _P_ = 5, útonkénti legjobb megmászás, eltolások és évi 0.7 fokozatnyi csökkenés. Az eltolások becslések, például sport onsight +2.1, flash +1.4, redpoint 0, pinkpoint −0.5, kísérletek −3. **Ez nem a theCrag saját fejlesztésű megvalósításának másolata**, ezért számíts kisebb eltérésekre.

## Az idővonal értelmezése

- Minden **oszlop** egy negyedévet jelent.
- A **gyertyák** mutatják az adott negyedévben az egyes stílusokkal mászott fokozatok tartományát. Ahogy a theCrag-en is, a legtisztább megmászás van legfelül: onsight zöld, flash sárga, redpoint piros, pinkpoint rózsaszín, send/clean kék, kísérletek szürke.
- A **fekete vonal** a CPR-ed időbeli alakulását mutatja. Egy gyűrű jelzi a **csúcsot**, egy üres kör pedig a **jelenlegi** értékelésedet.
- A **színes háttér** a fokozati szinteket mutatja (Kezdő → Elit) a valós fokozathatároknál.
- Az alul lévő **oszlopok** azt mutatják, hány megmászást rögzítettél abban a negyedévben. Kattints az egyikre a megmászások megnyitásához a mászónaplóban.
- Az időtengelyen egy **szaggatott elválasztó** **⋯** jellel egynél több negyedévnyi kihagyást jelöl.
- Az **Üres negyedévek megjelenítése** opció minden negyedévnek saját oszlopot ad az első és az utolsó rögzített megmászásod között. A megmászás nélküli negyedévek üresek maradnak és **megszakítják a fekete vonalat**, így egy hosszú kihagyás már nem tűnik folyamatos fejlődésnek. A grafikon oldalirányban görgethető, ha a plusz oszlopoknak több helyre van szükségük. Hagyd bejelöletlenül a kompakt nézethez, ahol csak a megmászásokat tartalmazó negyedévek kapnak oszlopot.

A theCrag megjegyzi, hogy a vonal feletti **szürke sáv** (sikertelen kísérletek egy magasabb fokozaton) gyakran közvetlenül egy fokozatugrás előtt jelenik meg.

## Források

- theCrag: [Climber Performance Rating (CPR)](https://www.thecrag.com/en/article/cpr)
- theCrag: [Az idővonal magyarázata](https://www.thecrag.com/en/article/cprtimeline)
