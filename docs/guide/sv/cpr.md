# CPR (Klättrarens prestationsbetyg)

**CPR** är theCrags bedömning av din klätterförmåga. Crag Stats visar en CPR-tidslinje för **sport**, **trad** och **boulder** separat, precis som theCrag gör, eftersom de tre disciplinerna värderas väldigt olika.

## Hur theCrag beräknar CPR

theCrag byggde CPR utifrån en statistisk analys av omkring en miljon ticks. Huvudidéerna:

- **Varje grad är cirka 5× svårare än den under** (potensfaktor _P_ = 5 på Ewbank-skalan). Varje unik led du har gjort lägger till ungefär _P_ upphöjt till sin grad till en totalsumma. Totalsumman omvandlas tillbaka till en grad med en bas 5-logaritm. Så fem bestigningar på en grad är värda ungefär lika mycket som en bestigning på nästa grad upp.
- **Tick-skift.** Hur du klättrade spelar roll. Ticks förskjuts med en gradjustering innan de poängsätts. Till exempel klättrar sportklättrare rödpunkt ungefär **2.1 grader** svårare än de gör onsight, och inom trad är en pinkpoint ungefär **0.8 grader** lättare än en rödpunkt. Justeringarna räknas ut separat för sport, trad och boulder.
- **Att konsolidera en grad.** Ett tick på en ny grad kan vara en lättutdelad led eller en ren tur. Din _grad_ stiger först efter cirka **tre** ticks på den, men varje bestigning läggs ändå till i din rating.
- **Minskning.** Om du slutar klättra sjunker CPR med cirka **0.7 Ewbank-grader per år** (ungefär tre fjärdedels grad).
- **Repetitioner** av en led räknas bara en gång (det bästa tacket), och ledens angivna grad används i stället för din personliga åsikt.

theCrag sparar en tidsminskad och en icke-tidsminskad rating för var och en av sport, trad och boulder.

## Varifrån Crag Stats hämtar det

- **Från theCrags API (föredras).** När du synkar med en supporter-API-nyckel kan varje bestigning innehålla theCrags egna CPR-värden. Om tillräckligt många av dina bestigningar i en disciplin har dem (minst 3, och minst 20 % av disciplinens bestigningar), använder tidslinjen **theCrags minskade CPR**, märkt _theCrag CPR_.
- **Ungefärlig modell (reserv).** Annars beräknar Crag Stats sitt eget CPR, märkt _Approx._ Det använder samma idéer: _P_ = 5, det bästa tacket per led, tick-skift och 0.7 grader/år i minskning. Tick-skiften är uppskattningar, till exempel sport onsight +2.1, flash +1.4, rödpunkt 0, pinkpoint −0.5, försök −3. **Det är inte en kopia av theCrags proprietära implementering**, så förvänta dig små skillnader.

## Att läsa tidslinjen

- Varje **kolumn** är ett kvartal.
- **Candlesticks** visar spannet av grader du klättrade med varje tick-typ under det kvartalet. Precis som på theCrag ligger det renaste tacket överst: onsight grön, flash gul, rödpunkt röd, pinkpoint rosa, sänd/ren blå, försök grå.
- Den **svarta linjen** är ditt CPR över tid. En ring markerar din **topp**, och en tom punkt din **nuvarande** rating.
- Den **färgade bakgrunden** visar gradintervallen (Nybörjare → Elit) vid deras verkliga gradgränser.
- **Staplar** undertill visar hur många bestigningar du loggade det kvartalet. Klicka på en för att öppna de bestigningarna i loggboken.
- En **streckad avdelare** med **⋯** på tidsaxeln markerar ett uppehåll på mer än ett kvartal.
- **Visa tomma kvartal** ger varje kvartal en egen kolumn mellan ditt första och sista loggade kvartal. Kvartal utan bestigningar förblir tomma och **bryter den svarta linjen**, så att ett långt uppehåll inte längre ser ut som en stadig framgång. Diagrammet rullar i sidled när de extra kolumnerna behöver mer plats. Lämna den omarkerad för att behålla den kompakta vyn, där endast kvartal med bestigningar får en kolumn.

theCrag noterar att en **grå topp** ovanför linjen (misslyckade försök på en högre grad) ofta kommer precis före ett hopp upp i grad.

## Källor

- theCrag: [Klättrarens prestationsbetyg (CPR)](https://www.thecrag.com/en/article/cpr)
- theCrag: [CPR-tidslinjen förklarad](https://www.thecrag.com/en/article/cprtimeline)
