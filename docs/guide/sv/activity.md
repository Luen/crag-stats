# Aktivitet

Korten **Månadsstatistik** och **Årsstatistik** på översikten sammanfattar din klättervolym i korthet. **Aktivitet** (`/activity`) är detaljsidan när du vill se mer än bara diagrammen: en komplett tabell per månad (bestigningar, klarade bestigningar, höjdmeter, stilfördelning) samt en år-för-år-uppdelning.

## Vad som räknas

- **Bestigningar** — varje loggad klättring den dagen/månaden/året (inklusive försök).
- **Klarade bestigningar** — loggningar som klassas som klarade bestigningar (se [Ticktyper](/docs/tick-types)).
- **Höjd** — meter från bestigningens eller ledens höjd när detta finns angivet.
- **Stilar** — Sport / Trad / Boulder baserat på säkringsstil; allt annat hamnar under **Övrigt** i tabellen.

Månadslänkar öppnar loggboken för den kalendermånaden. Årslänkar (på årskortet eller i årstabellen) öppnar `/logbook?year=`.

## Varför en separat sida

Att bara upprepa samma två diagram skulle bara fylla upp sidomenyn i onödan. Aktivitet förtjänar sin egen sida genom att visa den **uppdelade månadstabellen** och göra förändringar år för år lätta att överblicka — samma kravnivå som sattes för att komma förbi innehållsfattiga kort.

## Sviter

Kortet Sviter visar din nuvarande dags-, vecko- och månadssvit bredvid din **längsta** dagssvit någonsin (fyra mätvärdesrutor). Start- och slutdatum för den längsta sviten visas under rutorna. Om det finns flera lika långa rekord visas det tidigaste intervallet.
En enstaka klätterdag visar ett datum; en tom historik har inga rekorddatum.

Sidfoten visar också din senaste klätterdag, hur många hela dagar som har gått sedan dess när den aktuella dagssviten har brutits samt totalt antal **aktiva dagar** (unika klätterdagar). Dagar hämtas från giltiga angivna bestigningsdatum; försök och klarade bestigningar, både inomhus och utomhus, räknas lika, och flera klättringar samma dag räknas som en dag. Se [Märken](/docs/badges) för milstolparna på 7, 10 och 30 dagar.

Den aktuella dagssviten slutar idag, eller igår så länge du inte har klättrat idag.
Jämförelser av kalenderdagar använder UTC, så serverns tidszon och omställningar till sommar- eller vintertid kan inte förskjuta en loggad dag. Framtidsdaterade poster förlänger inte den aktuella sviten.

Nuvarande vecko- och månadssviter följer samma respitregel: de räknar sammanhängande perioder som slutar i den aktuella perioden, eller den närmast föregående om du inte har loggat någon klättring denna period ännu. Efter en helt tom vecka eller månad återställs den räknaren till noll. Veckor börjar på måndag och kalendergränser använder UTC, inklusive över ISO-vecka 53 och årsskiften. Framtidsdaterade poster räknas inte med i dessa räknare.

## Senaste aktiviteter

Översikten listar den senaste **klätterdagen** först. Inom varje dag visas den senast **loggade** bestigningen först, baserat på leverantörens tidsstämpel för när loggen skapades.
Det visade datumet är fortfarande klätterdatumet: att logga en äldre klättring idag flyttar inte upp den ovanför klättringar från en senare klätterdag. Loggningsordningen fungerar som en uppskattning av klätterordningen när du matar in klättringar i följd, inte som en faktisk tidpunkt för bestigningen.

Poster som saknar loggtid eller har en ogiltig loggtid visas efter tidsatta poster samma dag.
Vid lika eller otillgängliga loggtider används det lagrade bestignings-ID:t, nyast först, för att hålla ordningen stabil. Tidsstämplar för redigering eller synkronisering används inte som skapandetid för loggen.

Senaste aktiviteter visar även samma stilmärken som loggboken: ledens disciplin, en avvikande säkringsstil för den enskilda bestigningen när det är aktuellt samt uttryckliga solovarianter som Ledsolo eller Topprepssolo. Att klätterpartner saknas innebär aldrig att det räknas som solo.
