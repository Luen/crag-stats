# Förstabestigningar

Kortet **Förstabestigningar** räknar de leder och boulderproblem där du gjorde förstabestigningen (**FA**) eller den första fribestigningen (**FFA**). När ledhistorik är cachad visar det också hur många leder som anger dig som **ledbyggare** (bultning / ledbyggnad).

## Vad du behöver

- **Ägarinloggning** — Om `APP_PASSWORD` är inställt behöver du logga in för att kunna öppna Inställningar och använda **Markera FA** / **FFA** i loggboken. Besökare ser kortet och utmärkelserna så fort minst en led har markerats, men kan inte lägga till markeringar själva.
- **Valfri import av leddata** — Ange `ROUTE_DATA_IMPORT=true` på servern om du vill att Crag Stats automatiskt ska markera FA och FFA från offentlig ledhistorik på theCrag (se nedan). Manuella markeringar och import skriver båda till samma tabell `first_ascents`; ingen av dem är beroende av privata anteckningar.
- **Privata anteckningar är orelaterade** — **Inställningar → Visa privata anteckningar** styr endast om dina **bestigningskommentarer** visas på `/logbook` (och i sökningen). Det påverkar inte kortet Förstabestigningar, FA/FFA-utmärkelser, milstolpar eller import av leddata.

## Markera en förstabestigning

theCrag sparar förstabestigningar i varje leds **historik** (FA-/FFA-posterna på ledsidan), inte som en tick-typ. Dess loggboks-API returnerar inte ledhistorik, så en vanlig synkronisering kan inte se dem. Du kan markera dem själv, eller aktivera den valfria importen nedan.

### Markera en själv

1. Öppna **Loggbok** och leta upp valfri bestigning av leden.
2. Hovra över raden (eller tabba till den) och tryck på **Markera FA** eller **FFA**.
3. Tryck på **Avmarkera** för att ångra.

Endast någon som kan öppna Inställningar kan markera FA: vem som helst om `APP_PASSWORD` inte är inställt, annars bara när du är inloggad. Besökare ser FA-utmärkelsen och kortet, men inte knapparna.

Markeringen sparas kopplad till theCrags led-ID, så den finns kvar efter omsynkroniseringar. Den försvinner från kortet om varje bestigning av leden tas bort på theCrag, och kommer tillbaka om du loggar leden igen. **Inställningar → Rensa** tar bort alla markeringar.

### Filtrera loggboken

I **Loggbok** använder du reglaget **Markering av förstabestigning** för att bara visa dina FA, FFA, endera eller klättringar utan markering ännu (`?fa=FA|FFA|any|none`). Om import av leddata är aktiverad får ägaren också **Historik inte kontrollerad ännu** (`?history=pending`), som listar klättringar som importören ännu inte har hämtat.

### Importera dem från ledhistorik (valfritt, avstängt som standard)

Om din serverägare aktiverar det (`ROUTE_DATA_IMPORT=true`; äldre versioner kallade detta `ROUTE_HISTORY_IMPORT`, som inte längre läses av, så byt namn på den och starta om) läser Crag Stats varje loggbokleds offentliga historik från theCrag i bakgrunden och markerar de FA och FFA som nämner dig.

- **Endast poster som nämner ditt användarnamn på theCrag** (`@yourlogin`) räknas. Namn i ren text ignoreras eftersom de är för lätta att blanda ihop. API-synkronisering sparar det användarnamnet; om din loggbok kommer från CSV-uppladdningar ställer du in `THECRAG_USERNAME` så att importen vet vilka poster som är dina.
- **Dina val vinner.** Markeringar du gjort förblir som de är, och leder du avmarkerat förblir avmarkerade. **Inställningar → Importera leddata → Tillämpa igen** kan åsidosätta båda genom att använda historik som redan sparats, utan att fråga theCrag igen.
- **Skonsam mot theCrag.** Varje led kontrolleras **en gång** som standard (valfria regelbundna datauppdateringar beskrivs nedan), högst **100 leder per körning** och ett anrop i sekunden. En körning sker efter varje loggbokssynkronisering eller CSV-uppladdning, enligt schemat för bakgrundsimport (`IMPORT_CRON`, dagligen som standard), när appen startar om med leder som fortfarande väntar (till exempel efter en uppgradering), eller när du trycker på **Kontrollera nästa 100 leder nu**. Om theCrag begränsar trafiken pausas importen i minst ett dygn.
- Inställningar visar hur många av dina leder som har kontrollerats hittills. Med den dagliga synkroniseringen tar några hundra leder ett par veckor; att trycka på knappen snabbar upp det.

Endast offentlig ledhistorik sparas, aldrig dina privata bestigningsanteckningar. **Inställningar → Rensa** tar bort den tillsammans med dina markeringar.

## Vad kortet visar

När kortet inkluderar importerade FA/FFA eller ledbyggarkrediteringar anges theCrags ledhistorik som källa i sidfoten. Detta följer de sparade krediteringarna, även om importen senare inaktiveras. Manuella markeringar behöver ingen källhänvisning; blandade samlingar behåller hänvisningen till ledhistoriken.

- **Antal:** hur många leder som anges som FA eller FFA, från manuella markeringar eller import av leddata (offentlig ledhistorik). När du har FFA visas även fördelningen mellan FA och FFA.
- **Byggda leder:** unika leder vars cachade historik listar dig som ledbyggare (`@yourlogin`). Samma `@login`-regel som för FA-import; namn i fritext räknas inte. Kräver import av leddata (`ROUTE_DATA_IMPORT=true`) så att dessa rader sparas lokalt.
- **Andras bestigningar (uppskattning):** cachade ticks på leder du har satt upp (FA/FFA-markeringar **eller** ledbyggarkrediteringar), minus dina egna loggboksticks som registrerades vid samma hämtning. En andra ruta skiljer ut **sport / bultade** leder (utrustningsstilen Sport, eller valfri led med bultar registrerade). Senare repetitioner eller raderingar av ägaren ändrar inte den gamla ögonblicksbilden. Detta är uppskattningar av totalt antal bestigningar, inte unika klättrare eller realtidsräknare; skillnader i synlighet och en ofullständig ägarloggbok kan påverka dem.
- **Täckning av bestigningsdata:** kortet visar hur många krediterade loggboksleder som har parade antalsögonblicksbilder, av alla berättigade leder. Kända nollsummor visas som noll; otillgängliga antal utelämnas i stället för att behandlas som noll. Partiell täckning märks ut tydligt. En helt saknad cache visar ett meddelande om att data inte är tillgänglig.
- **År:** från året för din första FA till din senaste. Varje FA dateras efter ditt **första loggade sänd** av leden (se nedan).
- **Gradspann:** din lättaste och svåraste FA, baserat på ledens grad (inte en enskild repa). Leder och boulderproblem listas separat, eftersom Ewbank- och V-grader inte kan jämföras. Grader visas i dina valda gradsystem för leder och boulder.
- **Stilar:** hur dina FA fördelar sig mellan sport, trad, boulder och så vidare, baserat på ledens stil på theCrag.
- **Senaste:** dina tre senaste FA på översiktskortet (fullständig lista via loggboken).
- **Bestigningar per led:** topp tre krediterade leder på översikten (fler räknas under listan).
- **Bestigningar per led:** upp till åtta krediterade leder, rankade efter uppskattat antal bestigningar. Varje rad visar FA, FFA och/eller ledbyggarkreditering, en stilbricka (Sport/bultad, Trad, Boulder eller annan känd utrustningsstil från cachad ledinfo), uppskattningen (eller Otillgänglig) och när det antalet hämtades. Uppdateringsstatus för antalet sparas separat från andra fält för ledinfo, så en uppdatering av enbart beta eller kvalitet får inte räknaren att verka ny.

Kortet visas bara för besökare när minst en FA är markerad. Fram till dess ser ägaren en kort guide i stället.

Import av leddata måste vara aktiverad (`ROUTE_DATA_IMPORT=true`) för att fylla på antalsögonblicksbilder. Det totala antalet bestigningar för alla klättrare och ögonblicksbilder av dina egna antal hämtas via API:et för leder under bakgrundsimporten (100 leder per körning, med begränsad anropstakt och väntetid vid fel). För att hålla summor och annan leddata uppdaterad automatiskt ställer du in `ROUTE_DATA_REFRESH_DAYS` på ett heltal dagar från 30 till 3650 (t.ex. rekommenderas `90`, eller `180` för ungefär ett halvår) tillsammans med `ROUTE_DATA_IMPORT=true`. Leder blir aktuella efter så många dagar och uppdateras efter en lyckad loggbokssynkronisering, och delar budgeten på 100 leder med nya leder. Nya leder går först, sedan den äldsta inaktuella datan; stora köer kan ta flera synkroniseringar. Oangivet, `0`, under 30 eller över 3650 behåller beteendet att hämta en gång; **Uppdatera alla** i Inställningar kvarstår som en valfri manuell återställning. Manuella markeringar och avmarkeringar förblir skyddade.

I Inställningar räknar knappen för kontroll av ledhistorik ner tills nästa körning tillåts och blir tillgänglig automatiskt. Körningar har ett minsta intervall på en minut; en blockering eller ett fel kan kräva längre väntetid. Utan JavaScript laddar du om Inställningar för att uppdatera tillgängligheten.

## När en FA räknas och dess datum

En förstabestigning är en lyckad bestigning, så datumet hämtas från din **första loggade lyckade bestigning** av den markerade leden. Tidigare försök och vilor i repet medan du arbetade in den räknas inte, och inte heller senare repetitioner. Om du bara har loggat försök hittills visas leden ändå på kortet (daterad efter din tidigaste loggning), men den ger inga utmärkelser eller milstolpar förrän du loggar ett sänd.

## Utmärkelser och milstolpar

Dessa låses upp från ägarmarkerade FA/FFA (och ditt första sänd av varje markerad led), inte genom att aktivera privata anteckningar. Kortet Milstolpar och utmärkelsekatalogen använder samma tröskelvärden — inte en rad per led.

- **Förstabestigning** och **Första fribestigning:** ditt första sänd av en led du markerat som FA eller FFA.
- **Sammanlagt antal förstabestigningar** (5, 10 / Pionjär, 20, 50, 100): så många olika leder markerade som FA eller FFA.
- **Antal första fribestigningar** (5, 10, 20, 50, 100): endast FFA-markeringar.
- **Antal förstabestigningar per stil** (10, 20, 50 för Sport, Trad och Boulder): FA- eller FFA-markeringar i den utrustningsstilen.
- **Ledbyggare**, **Ledutvecklare** (5), **Väggbyggare** (10), **Klipparkitekt** (25): ledbyggarkrediteringar från cachad ledhistorik, daterade efter den tidigaste ledbyggarposten som nämner ditt `@login` på varje led (inte efter sänd i loggboken).
- **Delad klippa** (10), **Publikfavorit** (50), **Hundra händer** (100), **Lokal klassiker** (500): ungefärligt antal bestigningar av andra på leder du har satt upp (FA/FFA eller ledbyggare), från parade antalsögonblicksbilder. Antalen avser bestigningar, inte unika klättrare. Ofullständig täckning anges i utmärkelsens detaljvy.
- **Bultsurr** (10), **Sportmagnet** (50), **Klippklassiker** (100): samma uppskattning begränsad till utrustningsstilen Sport eller bultade leder.

Varje tröskelvärde dateras efter det första sändet av leden som passerade det; detaljvyn anger den upplåsande leden.

Ledbyggarkrediteringar utan giltigt historikdatum räknas ändå mot ledbyggarutmärkelser, men datumet då de uppnåddes lämnas okänt. Utmärkelser för andras bestigningar lämnar på samma sätt datumet okänt — summorna är cachade sammanställningar, inte en händelsedag.
