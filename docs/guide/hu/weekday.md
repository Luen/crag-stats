# A hét napjai

**A hét napjai** kártya megmutatja, hogy a hét mely napjain mászol; a funkciót a [Dreeve](https://dreeve.app/) Stravához készült heti diagramja ihlette. Az eloszlás egy **fánk- (torta-) diagram**, H–V jelmagyarázattal. Alapértelmezés szerint a **Heti alkalmak** (Sessions per week) kártyától balra helyezkedik el (fél szélességben), a **Havi** / **Éves** statisztikák alatti sorban; az Irányítópult testreszabása funkcióval bármelyik kártya áthelyezhető.

## Mi számít

- **Alkalmak** (alapértelmezett) – egy naptári nap, amelyen legalább egy egyező megmászás történt (ugyanaz a logika, mint a [Heti alkalmak](/docs/sessions-per-week) esetében)
- **Megmászások** – minden egyező tick a hét adott napján

A hét napját a megmászás UTC szerinti `YYYY-MM-DD` dátuma határozza meg – a mászónapló bejegyzései dátumbélyegzővel rendelkeznek, pontos időpont nélkül.

## Szűrők

- **Mindenkori** / **Elmúlt 12 hét** – a rövidebb tartomány egy mával záruló, 84 napos időszakot foglal magában
- **Alkalmak** / **Megmászások** – mit fejez ki a szelet mérete
- **Összes** / **Sport** / **Trad** / **Boulder** – a stíluschipek az alkalmazás többi részével megegyező szakágszíneket használnak, és megegyeznek a mászónapló stílusszűrőivel (mászási stílus **vagy** útstílus). A top-rope és az egyéb stílusok csak az **Összes** alatt jelennek meg.

A kiválasztott beállításokat a böngésző tárolja (`cs_weekday_range`, `cs_weekday_metric`, `cs_weekday_style`).

## Legaktívabb nap

A fánkdiagram közepe és a mutatóvonal azt a napot jelöli meg, amely a legmagasabb értékkel bír az aktuális mérőszám szerint (holtverseny esetén a másik mérőszám dönt). A hét adott napjának szelete és a jelmagyarázat sora kiemelve jelenik meg. A diagram alatti **Napi értékek megtekintése** opció felsorolja a pontos alkalmakat, megmászásokat és a megoszlást a képernyőolvasót és billentyűzetet használók számára.
