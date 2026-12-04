# Väder

Crag Stats kan cachelagra **dagligt utomhusväder** för leder som har ledkoordinater och sedan använda det för märken, ytor i översikten och loggboken samt en jämförelse av hur din klättring gick i olika väder.

## Tillval

Inaktiverat som standard. Serverägaren anger `WEATHER_IMPORT=true` i `.env` och startar om. Efter varje lyckad loggbokssynkronisering eller CSV-uppladdning, enligt bakgrundsimportens schema (`IMPORT_CRON`, dagligen som standard) samt från **Inställningar → Importera väder**, hämtar Crag Stats upp till **50** saknade utomhusdagar per körning från [Open-Meteo](https://open-meteo.com/):s API för historiskt väder, med de äldsta klätterdagarna först och minst **1,1 sekunder** mellan anropen. Åtgärden i inställningarna startar körningen i bakgrunden så att sidan inte behöver vänta på hela batchen. Wipe rensar cachen.

Open-Meteos kostnadsfria icke-kommersiella nivå är avsedd för personliga, självhostade installationer. Aktivera inte detta för en kommersiell fleranvändartjänst utan att granska deras villkor och betalda alternativ.

## Vad som hämtas

- **Endast utomhus** – leder som sannolikt är inomhus/på gym hoppas över (samma heuristik som för mål).
- **Koordinater krävs** – leden måste ha latitud och longitud (från theCrag-synkronisering eller från import av leddetaljer för CSV-loggböcker).
- **Tidigare dagar** – dagens UTC-datum hoppas över; arkivet är ofta ofullständigt för den aktuella dagen.
- **Delad cachenyckel** – lat/lon avrundas till **en decimal**, så närliggande leder vid samma klippa delar samma dagsrad.

Lagrade fält: daglig max-/mintemperatur (°C), nederbörd (mm), WMO-väderkod, medelluftfuktighet och max-/medelvind vid 10 m (km/h). Visningsenheter för temperatur (°C eller °F), vind (km/h eller mph) och nederbörd (mm eller in) kan väljas i **Inställningar → Visning och synlighet**.

## Märken

När en dag har cachelagrats kan dessa märken låsas upp från valfri loggad **utomhusbestigning** den dagen på den platsen (försök räknas; rader för inomhus/gym hoppas över även om de delar en cachelagrad lat/lon):

| Märke                    | Regel                                                                         |
| ------------------------ | ----------------------------------------------------------------------------- |
| **Heat Wave**            | Dagens maxtemperatur ≥ 35 °C                                                  |
| **Freeze Frame**         | Dagens lägstatemperatur ≤ 0 °C                                                |
| **Rain Check**           | ≥ 1 mm nederbörd och inte klassificerat som snö                               |
| **Climbing in the Snow** | WMO-snökoder (71–77, 85–86), eller ≥ 1 mm nederbörd med maxtemperatur ≤ 1 °C  |
| **Blown Away**           | Dagens maxvind vid 10 m ≥ 50 km/h                                             |
| **Bluebird**             | Maxtemperatur 15–25 °C, uppmätt nederbörd < 0,1 mm, inte snö/åska enligt WMO  |
| **Sticky**               | Medelluftfuktighet ≥ 85 %                                                     |
| **Storm Send**           | En **send** en dag med ≥ 10 mm nederbörd som inte är snö                      |
| **Four Seasons**         | Få Heat Wave, Freeze Frame, Rain Check och Climbing in the Snow minst en gång |

Utan `WEATHER_IMPORT` (eller innan kön av tidigare data har hämtats) förblir dessa märken låsta även om du har klättrat under de förhållandena. En ”värmeböljesvit” (många heta dagar under en vecka) har skjutits upp.

## Detaljsida för väder

Öppna [Väder](/weather) från analyssidofältet eller från titeln på något av översiktens väderkort. Översikten visar kompakta förhållanden och en sammanfattning av daglig maxtemperatur/send-frekvens när det finns en tydlig signal. Om ingen tydlig signal finns behåller prestation sina detaljerade intervall och kontroller; detaljsidan erbjuder alltid hela vyn. Sparad synlighet och placering för översiktskort gäller fortfarande.

På detaljsidan sparas prestationsgruppering och mått i webbadressen (`group=temperature|conditions`, `measure=sendRate|nearLimit|onsightFlash`), så att du kan bokmärka en vy och använda Bakåt/Framåt. Vädermönster beskriver korrelationer, inte rekommendationer eller orsakssamband.

**Täckning och platskvalitet** skiljer på användbara cachelagrade platsdagar, kontrollerade dagar med otillgängligt väder och dagar som ännu inte kontrollerats (inklusive dagens och framtida datum). Utomhusbestigningar med giltiga datum men utan fastställd plats räknas separat: de kan inte tilldelas en platsdag och utesluts från den nämnaren. Förhållanden räknar alla utomhustick; prestation räknar endast sends och försök. Import- och platskontroller finns kvar i Inställningar, länkade från Väder för den inloggade ägaren.

Utan cachelagrat utomhusväder förklarar sidan hur importen fungerar. Glesa cacher visar fortfarande förhållanden medan prestation väntar på sitt befintliga minsta urval. Att visa Väder begär aldrig data från leverantören.

## Väderförhållanden

Översiktskortet **Väderförhållanden** visas så snart minst en utomhusklätterdag har en cachelagrad väderrad; utan `WEATHER_IMPORT` (eller innan den första hämtningen är klar) förblir det dolt. Det kan visas, döljas eller flyttas från Inställningar → Översikt precis som vilket annat kort som helst.

- **Dagar** är _platsdagar_: en kalenderdag på en cachelagrad plats (lat/lon avrundat till en decimal). En dag uppdelad på två klippor räknas två gånger; gym- och andra sannolika inomhusleder räknas aldrig.
- **Täckning** jämför dagar som har en cachelagrad väderrad med alla utomhusdagar som har ledkoordinater. Dagar utan en användbar cachelagrad rad (inklusive okontrollerade och kontrollerade men otillgängliga dagar) listas som ”utan användbart väder” och utelämnas från alla andra siffror i vyn för förhållanden.
- **Varmaste/kallaste klättring** använder dagens max- och mintemperatur. Länken går till den tidigast loggade bestigningen den dagen på theCrag.
- **Andel dagar** visar perfekta, regniga, snöiga, kalla och heta dagar som en andel av dagarna med cachelagrat väder, enligt samma regler som för märkena ovan (regn ≥ 1 mm och inte snö, snökoder, lägstatemperatur ≤ 0 °C, maxtemperatur ≥ 35 °C). En dag kan förekomma på mer än en rad, till exempel en kall och snöig dag.
- En **Perfekt** dag är en fin dag (maxtemperatur 15–25 °C, torrt, ingen snö eller åska) som även är lugn (maxvind under 25 km/h), inte fuktig (medelluftfuktighet under 85 %) och som höll sig på plussidan över natten. Om vind, luftfuktighet eller lägstatemperatur saknas för en dag räknas den inte som perfekt.
- **Daglig maxtemperatur** är ett litet histogram över varje dags högsta temperatur i 5 °C-intervall, märkt med din valda temperaturenhet. Intervallen inkluderar den undre gränsen och exkluderar den övre (till exempel 0–<5 °C eller 32–<41 °F).

Dessa är modellvärden för närmaste rutnätsruta, inte officiella klimatnormaler eller en mätning vid klippan.

## Väder och prestation

När **20 eller fler** utomhusplatsdagar har cachelagrat väder jämför detaljvyn **Väder och prestation** hur din utomhusklättring gick i olika väder. Innan dess visar den hur många behöriga platsdagar som har cachelagrats hittills. Översiktssammanfattningen förblir dold så länge inget väder har cachelagrats och kan flyttas eller döljas från Inställningar → Översikt; detaljsidan förblir tillgänglig med en förklaring av tomt läge.

**Vad som räknas.** Utomhussends och försök (samma tick-klassificering som överallt annars) vars platsdag har cachelagrat väder. Gymleder, ticks som varken är en send eller ett försök, och bestigningar utan en väderplats utelämnas. Bestigningar vars väder kommer från en ungefärlig närliggande plats eller områdespolygon inkluderas, och vyn anger hur många sådana det finns.

Den kompakta sammanfattningen i översikten visar daglig maxtemperatur/send-frekvens. Dess reservvy vid utebliven signal och detaljsidan erbjuder båda kontrollerna nedan.

**Gruppera efter:**

- **Daglig maxtemperatur:** under 10°, 10–17°, 18–24°, 25–29° och 30°+. Varje intervall inkluderar sin nedre gräns och slutar precis under nästa, precis som loggbokens temperaturintervall.
- **Förhållanden:** Fint, Torrt (uppmätt nederbörd under 1 mm och ingen snö; saknat regn är okänt, inte torrt), Regnigt, Snöigt, Hett, Minusgrader, Lugnt (maxvind under 25 km/h) och Blåsigt (≥ 50 km/h), enligt reglerna för märken/loggbok ovan. En dag kan ingå i flera förhållanden. Uppmätt vind från 25 till under 50 km/h räknas varken som Lugnt eller Blåsigt.

**Mått:**

- **Send-frekvens:** sends som en andel av sends och försök.
- **Nära gränsen:** andelen graderade sends inom 2 grader (1 V-grad på V-skalan) från din hårdaste utomhussend av **samma stil och gradskala** under de 365 dagarna före den dagen. Trad jämförs med trad och sport med sport, och V-skala och ledgrader blandas aldrig. Att använda ditt senaste personbästa i stället för ditt personbästa genom tiderna innebär att det faktum att du blivit starkare med åren inte får det senaste vädret att se bättre ut. Sends utan en tidigare send i samma stil det året, samt ograderade sends, utelämnas från detta mått.
- **Onsight/flash:** onsights och flashes som en andel av alla sends.

**Att tolka informationen ärligt.**

- Varje stapel visar intervallets andel; linjen markerar din totala andel. Ett intervall behöver minst **10** bestigningar (för det måttets nämnare) under minst **3** dagar innan det visar en andel. Mindre intervall visar ”Inte tillräckligt med data”.
- Ett intervall markeras med **Högre** eller **Lägre** endast när det skiljer sig från alla dina _andra_ väderdagar mer än vad variation från dag till dag förklarar (ett tvåsidigt test vid cirka 95 %), med minst 5 dagar på varje sida. Bestigningar samma dag delar samma väder och oftast samma klippa och replagskamrat, så testet behandlar varje platsdag som en enhet i stället för varje bestigning. En enda stor klätterdag kan inte på egen hand skapa ett mönster.
- Sammanfattningen på en rad anger det intervall som sticker ut mest för det valda måttet, eller anger att inget sticker ut ännu.
- Detta är en **korrelation, inte ett orsakssamband**. Säsong, klippa, replagskamrater och var du befinner dig i ett projekt förändras alla med vädret. Med många intervall och mått kan ett enstaka ”Högre” eller ”Lägre” uppstå av en slump.

Varje maxtemperaturintervall samt förhållandena fint, regn, snö, hetta, minusgrader, lugnt och blåsigt länkar till loggboken filtrerad på dessa bestigningar. Torrt har inget loggboksfilter. En värdetabell under detaljsidans staplar listar varje intervall med antal för alla tre måtten. Att visa kortet utlöser aldrig en väderförfrågan, och privata anteckningar används aldrig.

När översiktens jämförelse mellan daglig maxtemperatur och send-frekvens saknar en tydlig signal behåller kortet Väder och prestation sina detaljerade intervall, lokala kontroller för gruppering/mått samt värdetabell. Dessa kontroller lämnar översiktens webbadress oförändrad. En tydlig signal behåller den kompakta sammanfattningen; båda versionerna länkar till vädersidan. Tröskelvärden för minsta urvalsstorlek är oförändrade.

## Loggboksfilter och brickor

Referenser för nära gränsen använder samma beräkning för stil och gradskala som
[Klippa och prestation](/docs/rock-types), och använder den klättrade replängdens grad när det finns tillgängligt.
Väderreferensen inkluderar utomhussends utan cachelagrat väder, inkluderar
den 365:e föregående dagen och utesluter sends samma dag som den som jämförs.

När något väder har cachelagrats får loggboken filtret **Dagens väder** (`?weather=`): `fair`, `perfect`, `heat`, `freeze`, `rain`, `snow`, `wind` eller `calm`. **Blåsig dag** matchar daglig maxvind vid 10 m **≥ 50 km/h**, samma tröskelvärde som **Blown Away**. **Lugn/vindstilla dag** matchar uppmätt maxvind **under 25 km/h**, samma tröskelvärde för lugnt väder som används av **Perfekt dag**, utan krav på behagliga temperaturer, torrt väder eller låg luftfuktighet. Saknade vindmätningar matchar inget av alternativen; dagar från 25 till under 50 km/h matchar ingetdera vindfiltret. De andra alternativen använder samma regler som märkena. Det matchar endast **utomhusbestigningar** med ledkoordinater och en cachelagrad dag för den platsen; gymleder, bestigningar utan koordinater och dagar som inte har hämtats matchar aldrig.

Rader på cachelagrade dagar visar även små textbrickor (till exempel ”Varmt 36 °C”, ”Minusgrader -2 °C”, ”Regn 4 mm”, ”Snö”, ”Blåsigt 55 km/h”, ”Fint 21 °C”). Vanliga dagar visar ingenting.

Den inloggade ägaren får även **Inget väder cachelagrat** (`?missing=weather`), som listar utomhusbestigningar med koordinater och ett tidigare datum som fortfarande saknar cachelagrat väder, så att du kan se vad kommande importer kommer att hämta. Besökare ser aldrig detta alternativ.

Kön för saknat väder exkluderar dagar som leverantören redan har kontrollerat men inte kunde tillhandahålla. Dessa negativa cacheposter skapar inga väderbrickor och läggs inte automatiskt i kö igen. Ogiltiga kalenderdatum exkluderas från både importverktyget och kön.

## Senaste aktiviteter

Översiktskortet **Senaste aktiviteter** visar samma textbrickor under en utomhusklättring när dess dag är cachelagrad. De läses som en kort lista märkt ”Dagens väder”, aldrig enbart med färg, och raden utelämnas för gymleder, icke cachelagrade dagar och vanligt väder.

## Klätterberättelse

Procentsatser i berättelsen beskriver cachelagrade platsdagar utomhus, inte dagar vars väder fortfarande är okänt.

När cachen täcker minst 20 utomhusdagar och hälften eller mer av dina utomhusdagar kan [Klätterberättelsen](/docs/climbing-story) lägga till en kort rad om vilka förhållanden du klättrar i (snö, kyla, hetta, regn eller stor temperaturspridning). Den beskriver vad du faktiskt klättrar i, aldrig vad du undviker, och utelämnas från berättelsen om täckningen är gles.

## Bestigningskalender

[Bestigningskalendern](/docs/ascent-calendar) har ett **Väder**-färgläge (visas först när väder har cachelagrats). Den delar reglerna för märken; se den sidan för färgförklaringen.

## Sektorer: klimat vid dina besök

På sidan **Sektorer** visar en klippa med minst **5** cachelagrade besöksdagar utomhus en sammanfattning på en rad: genomsnittlig daglig max- och lägstatemperatur samt andelen av dessa dagar med regn, snö, minusgrader eller hett väder (snö, minusgrader och hetta endast när det överstiger 0 %). Den beskriver de dagar du faktiskt klättrade där, så den lutar åt de årstider du brukar besöka den. Det är **inte** officiella klimatnormaler eller en prognos, och det döljs för klippor under tröskelvärdet, för gymleder och när inget väder har cachelagrats.

## Andel vackert väder

När **20 eller fler** utomhusdagar har cachelagrat väder lägger kortet Väderförhållanden till en **Andel vackert väder**: andelen av dessa dagar som hade _vackert väder_ (maxtemperatur 15–25 °C, torrt, ingen snö eller åska – samma regel som för **Bluebird**). Den rapporterar även andelen _tuffa_ dagar (hett, minusgrader, blött, snöigt eller mycket blåsigt). Dagar däremellan, som en torr dag med 29 °C, räknas inte till någon av grupperna.

Etiketten är beskrivande, inte en gradering: **Vackertvädersinriktad** vid 60 % vackert väder eller mer, **Allvädersklättrare** vid 50 % tufft väder eller mer, annars **Lite av varje**. Grupperna kan överlappa: en mild, torr dag kan fortfarande vara mycket blåsig eller ha minusgrader under natten. När båda tröskelvärdena uppfylls har **Allvädersklättrare** företräde. Under 20 dagar visas ingenting, så en gles cache sätter aldrig någon etikett på dig. Länken öppnar loggboken filtrerad på dagar med fint väder.
För säsongsrekommendationer utifrån ledmetadata, se [Bästa månader](/docs/best-months); dessa rekommendationer är åtskilda från det väder som registrerats under dina loggade besök.

Etiketter för vackert väder använder det exakta antalet dagar för sina tröskelvärden; visade andelar avrundas till en decimal. Avrundning vid visning ändrar aldrig din etikett på egen hand.

### Från väderdetaljer till din loggbok

Varje rad för förhållanden och varje stapel för daglig maxtemperatur i detaljvyn **Väderförhållanden** öppnar loggboken filtrerad på dessa dagar. En temperaturstapel inkluderar sin nedre gräns och slutar precis under nästa stapel (till exempel täcker 20–24° från 20,0 °C upp till, men inte inklusive, 25 °C). Intervallet förblir tillämpat medan du sorterar, bläddrar eller lägger till andra filter; använd **Rensa väderintervall** för att ta bort enbart det intervallet.

Kortet räknar utomhus_dagar_ på varje plats, medan loggboken listar varje matchande _bestigning_, så de två siffrorna kan skilja sig åt. På breda skärmar visar loggboken en Väder-kolumn med cachelagrad daglig max- och lägstatemperatur samt regn; på mindre skärmar visas brickorna för förhållanden bredvid leden i stället. Bestigningar inomhus eller utan cache visar ett tankstreck. Att visa dessa sidor utlöser aldrig en väderförfrågan.

## Väderplatser när ledkoordinater saknas

CSV-exporter innehåller inte koordinater. Med både väderimport och leddataimport aktiverade (`WEATHER_IMPORT=true` och `ROUTE_DATA_IMPORT=true`) kan den konfigurerade supporter-API-nyckeln även slå upp platser för klipp-/sektor-ID:n som hittas i cachelagrad leddata. Detta importerar inte den nyckelägarens loggbok eller profil. Både nyckelbaserade överordnade nivåer i loggboken och matriser med överordnade nivåer från ledens API stöds.

Områdesuppslag delar ledimportens budget på tio förfrågningar och taktbegränsning på en sekund. Ledkontroller använder budgeten först; återstående förfrågningar kontrollerar upp till tio områden vardera. Inställningar visar **väderområden väntar** och erbjuder **Kontrollera väderplatser nu** när alla leder har kontrollerats. Befintliga CSV-installationer kan fylla i saknade områdesplatser utan att använda **Uppdatera alla leder**. Nästa importkörning kontrollerar även kön. När platskontrollerna är klara startar en väderbatch i bakgrunden om det finns behöriga dagar.

Områdessvar (inklusive saknade platser) cachelagras en gång per områdes-ID från leverantören. `ROUTE_DATA_REFRESH_DAYS` styr även deras valfria uppdateringsintervall, och **Uppdatera alla leder** gör områdesuppslag behöriga igen. Åtkomstfel stoppar importen och använder dess befintliga backoff; en nyckel som kan läsa ledhistorik garanteras inte åtkomst till områdesplatser. Om API:et inte tillhandahåller någon plats som stöds, använd den explicita reservlösningen med närliggande plats nedan. Inga API-anrop görs när du visar vädersidor.

Väder föredrar en explicit ledpunkt, därefter dess punkt för huvudklippan (TLC), och därefter dess direkta sektorpunkt från cachelagrad leverantörsdata. Den ignorerar geometri som enbart anger land eller godtyckliga överordnade nivåer. Äldre cachelagrade punkter utan ursprunglig geometri från leverantören förblir användbara och märks med ”Cachelagrad punkt”; deras ursprungliga precision kan inte återskapas enbart utifrån den punkten. Inomhusleder förblir exkluderade.

Inställningar → Importera väder → **Granska väderplatser** listar utomhusområden och antalet oidentifierade leder. För en saknad plats söker du efter en närliggande ort med dess namn/region och en tvåställig landskod, och väljer sedan uttryckligen rätt resultat. Sökningen skickar endast den angivna texten och landskoden till [Open-Meteo geokodning](https://open-meteo.com/en/docs/geocoding-api), vars platsdata kommer från GeoNames. Den skickar inte leder, bestigningsdatum, privata anteckningar eller API-nycklar. Sökningar sker först när formuläret skickats, cachelagras i 30 dagar, taktbegränsas och tillämpar backoff vid fel.

En vald ort är en **reservlösning med ungefärlig närliggande plats**, som endast delas av samma områdes-ID från leverantören (eller ledidentitet om inget områdes-ID finns). Den skriver inte över ledkoordinater, ändrar inte ledkartor och gör inte anspråk på att vara den närmaste orten. En giltig punkt för led/sektor/klippa har alltid företräde. Vädret i en ort kan skilja sig från en klippa på grund av avstånd, höjd och terräng, så ortsbaserad data visas i vädervyer och -filter men **låser inte upp vädermärken**. Du kan när som helst ta bort reservlösningen.

Loggboken och senaste aktivitet visar väderplatsens källa. Importverktyget, kön, kalendern, kortet för förhållanden, sammanfattningar av klippbesök och loggboken använder samma nyckel för fastställd plats/dag. Att ändra eller ta bort en reservlösning innebär att dess gamla nyckel omedelbart slutar att användas; tidigare väder förblir cachelagrat och kan fortfarande användas av andra klättringar på den platsen. Hämta nästa väderbatch för att fylla i en nyvald plats. Wipe rensar fastställda platser, ortsval och sökresultat samt avbryter pågående sökningar.

När dessa punkter saknas kan explicit angiven GeoJSON Polygon/MultiPolygon-geometri på en identifierad klippa eller sektor tillhandahålla koordinaten för dess första yttre gräns direkt; ingen mittpunkt eller centroid beräknas. Detta märks som **Ungefärlig områdespolygon** och låser inte upp vädermärken eller Summer Sun Face-märken. Led- och klippunkter har alltid företräde. Lands- och regiongränser, felaktiga former, stora områden (över en konservativ omslutande diagonal på 15 km) och former som korsar datumgränsen exkluderas. Otypade gränsarrayer och odokumenterade Fence-format stöds fortfarande inte; ingen insamlad polygonfixtur från leverantören finns tillgänglig ännu. En vald ort används endast om dessa reservmetoder för geometri också misslyckas. Väderimport måste fortfarande vara aktiverad för att hämta saknade dagar. Summer Sun Face använder separat verifierade bevis från ledtaggar; se [Märken](/docs/badges).
