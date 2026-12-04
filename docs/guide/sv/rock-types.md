# Bergarter

theCrag lagrar geologi för många leder som en strukturerad **Bergart**-tagg (till exempel Granit eller Sandsten). Crag Stats läser den taggen från den synkade loggboken / ledcachen — den skrapar aldrig sidor och gissar aldrig bergart utifrån klippans namn.

## Kortet Bergarter

Översiktens kort för **Bergarter** räknar bestigningar vars led har en Bergart-tagg och visar varje namns andel. Den dominerande bergarten kan visa en kort geologisk beskrivning. Varje namn länkar till loggboken filtrerad med `?rock=`.

Leder utan Bergart-tagg utelämnas från diagrammet, så procentsatserna beskriver endast taggad klättring.

## Kortet Bergart & prestation

När **20 eller fler** klätterdagar innehåller minst en send eller ett försök på en led med Bergart-tagg, jämför kortet **Bergart & prestation** hur dessa klättringar gick beroende på bergart. Dessförinnan visar det hur många taggade dagar du har hittills. Kortet förblir dolt så länge det inte finns några taggade sends eller försök, och kan flyttas eller döljas från Inställningar → Översikt.

**Vad som räknas.** Sends och försök (samma tick-klassificering som överallt annars) på leder med en Bergart-tagg. Otaggad klättring rapporteras endast som täckning (”N fler … saknar bergartstagg”).

**Mätvärden** (samma idéer som [Väder & prestation](/docs/weather)):

- **Send-frekvens:** sends som en andel av sends och försök på den bergarten.
- **Nära max:** andelen graderade sends inom 2 grader (1 V-grad på V-skalan) från din svåraste send i **samma stil och gradskala** under de 365 dagarna före den dagen. V-skalan och ledgrader blandas aldrig.
- **Onsight/flash:** onsights och flashes som en andel av sends på den bergarten.

**Att tolka det ärligt.**

- En bergart behöver minst **10** bestigningar (för det mätvärdets nämnare) under minst **3** dagar innan den visar ett värde.
- **Högre** / **Lägre** använder samma klusterrobusta test som väderprestation: varje bergart-och-dag-grupp är en enhet, så ett enda stort pass kan inte skapa ett mönster på egen hand.
- Val av klippa, resor och projekt snedvrider bergartens påverkan. Behandla skillnader som korrelation, inte orsakssamband.
- När du har många olika bergartssorter fälls de minst förekommande ihop till **Övrigt** (ingen loggbokslänk). Namngivna staplar länkar till `/logbook?rock=…` med samma skiftlägesoberoende matchning som kortet Bergarter.

Att visa kortet utlöser aldrig något anrop till en leverantör, och privata anteckningar används aldrig.

Referensen för nära max inkluderar dina sends i samma stil och samma skala även när
dessa referensleder saknar bergartstagg. Den använder den svåraste klättrade replängdsgraden
när den finns tillgänglig, inkluderar den 365:e tidigare dagen och exkluderar alla sends från den dag
som jämförs. Bergarts- och väderprestation delar denna referensberäkning;
väder begränsar dessutom sina referens-sends till utomhusklättring.
