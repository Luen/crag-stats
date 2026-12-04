# Weer

Crag Stats kan het **dagelijkse buitenweer** cachen voor beklimmingen met routecoördinaten en dit vervolgens gebruiken voor badges, dashboard- en logboekweergaven, en een vergelijking van hoe je klimprestaties waren bij verschillende weersomstandigheden.

## Aanmelding

Standaard uitgeschakeld. De serverbeheerder stelt `WEATHER_IMPORT=true` in in `.env` en herstart de server. Na elke succesvolle logboeksynchronisatie of CSV-upload, volgens het achtergrondimportschema (`IMPORT_CRON`, standaard dagelijks), en via **Instellingen → Weer importeren**, haalt Crag Stats per uitvoering tot **50** ontbrekende buitendagen op via de historische weer-API van [Open-Meteo](https://open-meteo.com/), de oudste klimdagen eerst, met minstens **1,1 seconden** tussen verzoeken. De actie in de Instellingen start die run op de achtergrond, zodat de pagina niet hoeft te wachten op de volledige batch. Wipe wist de cache.

Het gratis niet-commerciële niveau van Open-Meteo is bedoeld voor persoonlijke self-hosted installaties. Schakel dit niet in voor een commerciële multi-tenant service zonder hun voorwaarden en betaalde opties te bekijken.

## Wat er wordt opgehaald

- **Alleen buiten** — vermoedelijke indoor-/zaalroutes worden overgeslagen (dezelfde heuristiek als voor doelen).
- **Coördinaten vereist** — de route moet een breedtegraad en lengtegraad hebben (via theCrag-synchronisatie of via de import van routedata voor CSV-logboeken).
- **Verleden dagen** — de UTC-datum van vandaag wordt overgeslagen; het archief is vaak onvolledig voor de huidige dag.
- **Gedeelde cache-sleutel** — breedte- en lengtegraad worden afgerond op **één decimaal**, zodat nabijgelegen routes in dezelfde crag een dagrij delen.

Opgeslagen velden: dagelijkse max/min temperatuur (°C), neerslag (mm), WMO-weercode, gemiddelde luchtvochtigheid en max/gemiddelde wind op 10 m (km/u). Weergave-eenheden voor temperatuur (°C of °F), wind (km/u of mph) en neerslag (mm of in) kunnen worden gekozen in **Instellingen → Weergave & zichtbaarheid**.

## Badges

Zodra een dag is gecachet, kunnen deze badges worden ontgrendeld voor elke gelogde **buitenbeklimming** op die dag op die locatie (pogingen tellen mee; indoor-/zaalrijen worden overgeslagen, zelfs als ze een gecachete breedte/lengtegraad delen):

| Badge                    | Regel                                                                                   |
| ------------------------ | --------------------------------------------------------------------------------------- |
| **Hittegolf**            | Maximumtemperatuur van de dag ≥ 35°C                                                    |
| **Vriespunt**            | Minimumtemperatuur van de dag ≤ 0°C                                                     |
| **Regencheck**           | ≥ 1 mm neerslag en niet geclassificeerd als sneeuw                                      |
| **Klimmen in de sneeuw** | WMO-sneeuwcodes (71–77, 85–86), of ≥ 1 mm neerslag met een maximumtemperatuur van ≤ 1°C |
| **Weggewaaid**           | Maximale wind op 10 m van de dag ≥ 50 km/u                                              |
| **Bluebird**             | Maximum 15–25°C, gemeten neerslag < 0,1 mm, geen sneeuw/onweer WMO                      |
| **Sticky**               | Gemiddelde luchtvochtigheid ≥ 85%                                                       |
| **Storm-send**           | Een **send** op een dag met ≥ 10 mm neerslag zonder sneeuw                              |
| **Vier seizoenen**       | Verdien Hittegolf, Vriespunt, Rain Check en Klimmen in de sneeuw elk minstens één keer  |

Zonder `WEATHER_IMPORT` (of voordat de backlog is opgehaald) blijven deze badges vergrendeld, zelfs als je in die omstandigheden hebt geklommen. Een “scorcher streak” (veel warme dagen in één week) is uitgesteld.

## Pagina met weersdetails

Open [Weer](/weather) via de zijbalk voor analyse of via de titel van een van de weerkaarten op het dashboard. Het dashboard toont compacte condities en een overzicht van de maximumtemperatuur/send-ratio wanneer er een duidelijk signaal is. Zonder duidelijk signaal behoudt prestaties de gedetailleerde banden en instellingen; de detailpagina biedt altijd de volledige weergave. Opgeslagen zichtbaarheid en posities van dashboardkaarten blijven van kracht.

Op de detailpagina worden de prestatiegroepering en maatstaf opgeslagen in de URL (`group=temperature|conditions`, `measure=sendRate|nearLimit|onsightFlash`), zodat je een weergave kunt markeren als bladwijzer en de Vorige/Volgende-knoppen kunt gebruiken. Weerpatronen beschrijven correlaties, geen aanbevelingen of oorzaken.

**Dekkings- & locatiekwaliteit** maakt een onderscheid tussen bruikbare gecachete locatiedagen, gecontroleerde dagen zonder beschikbaar weer en dagen die nog niet zijn gecontroleerd (inclusief vandaag en toekomstige data). Buitenbeklimmingen met geldige data maar zonder vastgestelde locatie worden apart geteld: ze kunnen niet aan een locatiedag worden toegewezen en worden uitgesloten van die noemer. Condities telt alle buitenticks; prestaties telt alleen sends en pogingen. Knoppen voor import en locatie blijven in de Instellingen staan, gelinkt vanuit Weer voor de ingelogde beheerder.

Zonder gecachet buitenweer legt de pagina uit hoe de import werkt. Beperkte caches tonen nog steeds condities terwijl prestaties wacht op de vereiste minimale steekproef. Het bekijken van Weer vraagt nooit gegevens op bij de provider.

## Weersomstandigheden

De kaart **Weersomstandigheden** op het dashboard verschijnt zodra er voor minstens één buitenklimdag een gecachete weerrij is; zonder `WEATHER_IMPORT` (of voordat de eerste ophaalactie is voltooid) blijft deze verborgen. Het kan worden getoond, verborgen of verplaatst via Instellingen → Dashboard, net als elke andere kaart.

- **Dagen** zijn _locatiedagen_: één kalenderdag op één gecachete locatie (breedte/lengtegraad afgerond op één decimaal). Een dag verdeeld over twee crags telt dubbel; zaalroutes en andere vermoedelijke indoorroutes tellen nooit mee.
- **Dekking** vergelijkt dagen met een gecachete weerrij met alle buitendagen die routecoördinaten hebben. Dagen zonder een bruikbare gecachete rij (inclusief niet-gecontroleerde en gecontroleerde-maar-niet-beschikbare dagen) worden vermeld als "zonder bruikbaar weer" en worden weggelaten bij elk ander getal in de conditieweergave.
- **Warmste / koudste beklimming** gebruikt de maximum- en minimumtemperatuur van de dag. De link gaat naar de vroegst gelogde beklimming op die dag op theCrag.
- **Aandeel dagen** toont perfecte, regenachtige, sneeuwachtige, vries- en warme dagen als een aandeel van de dagen met gecachet weer, volgens dezelfde regels als de badges hierboven (regen ≥ 1 mm en geen sneeuw, sneeuwcodes, minimum ≤ 0°C, maximum ≥ 35°C). Eén dag kan in meer dan één rij voorkomen, bijvoorbeeld een ijskoude, sneeuwachtige dag.
- Een **Perfecte** dag is een aangename dag (maximum 15–25°C, droog, geen sneeuw of onweer) die ook rustig is (max. wind onder 25 km/u), niet vochtig (gemiddelde luchtvochtigheid onder 85%) en waarbij het 's nachts niet vroor. Als de wind, luchtvochtigheid of minimumtemperatuur voor een dag ontbreekt, wordt deze niet als perfect geteld.
- **Dagelijks maximum** is een klein histogram van de maximumtemperatuur van elke dag in blokken van 5°C, gelabeld in de door jou gekozen temperatuureenheid. Bereiken zijn inclusief de ondergrens en exclusief de bovengrens (bijvoorbeeld 0–<5°C of 32–<41°F).

Dit zijn modelwaarden voor de dichtstbijzijnde rastercel, geen officiële klimaatnormalen of een meting aan de rotswand zelf.

## Weer & prestaties

Zodra **20 of meer** buitenlocatiedagen gecachet weer hebben, vergelijkt de detailweergave **Weer & prestaties** hoe je buitenbeklimmingen verliepen in verschillende weersomstandigheden. Daarvoor toont het hoeveel in aanmerking komende locatiedagen er tot nu toe zijn gecachet. Het dashboardoverzicht blijft verborgen zolang er geen weer is gecachet en kan worden verplaatst of verborgen via Instellingen → Dashboard; de detailpagina blijft toegankelijk met een uitleg over de lege staat.

**Wat wordt geteld.** Buitensends en -pogingen (dezelfde tick-classificatie als elders) waarvan de locatiedag gecachet weer heeft. Zaalroutes, ticks die geen send of poging zijn, en beklimmingen zonder weerslocatie worden weggelaten. Beklimmingen waarvan het weer afkomstig is van een geschatte nabijgelegen plaats of gebiedspolygon worden meegeteld, en de weergave vermeldt hoeveel dat er zijn.

Het compacte dashboardoverzicht toont het dagelijkse maximum/de send-ratio. De fallback bij gebrek aan signaal en de detailpagina bieden beide onderstaande opties.

**Groeperen op:**

- **Dagelijks maximum:** onder 10°, 10–17°, 18–24°, 25–29° en 30°+. Elke band is inclusief de ondergrens en stopt vlak voor de volgende, net als het temperatuurbereik in het logboek.
- **Condities:** Aangenaam, Droog (gemeten neerslag onder 1 mm en geen sneeuw; ontbrekende neerslag is onbekend, niet droog), Regenachtig, Sneeuwachtig, Warm, Vriespunt, Rustig (max. wind onder 25 km/u) en Winderig (≥ 50 km/u), volgens de bovenstaande badge-/logboekregels. Eén dag kan aan meerdere condities voldoen. Gemeten wind van 25 tot minder dan 50 km/u is noch Rustig noch Winderig.

**Maatstaven:**

- **Send-ratio:** sends als aandeel van het totaal aantal sends en pogingen.
- **Near-limit:** het aandeel van de gewaardeerde sends binnen 2 graden (1 V-graad op de V-schaal) van je moeilijkste buitensend in **dezelfde stijl en waarderingsschaal** in de 365 dagen voorafgaand aan die dag. Trad wordt vergeleken met trad en sport met sport, en de V-schaal en routegradaties worden nooit gemengd. Door je recente beste prestatie te gebruiken in plaats van je allerbeste ooit, zorgt sterker worden door de jaren heen er niet voor dat het recente weer gunstiger lijkt. Sends zonder eerdere send in dezelfde stijl in dat jaar, en ongewaardeerde sends, worden weggelaten uit deze maatstaf.
- **Onsight/flash:** onsights en flashes als aandeel van de sends.

**Eerlijk interpreteren.**

- Elke balk toont de ratio van de band; de lijn markeert je algemene ratio. Een band heeft minstens **10** beklimmingen nodig (voor de noemer van die maatstaf) over minstens **3** dagen voordat er een ratio wordt getoond. Kleinere banden tonen "Onvoldoende gegevens".
- Een band wordt alleen als **Hoger** of **Lager** gemarkeerd als deze meer verschilt van al je _andere_ weerdagen dan door dagelijkse variatie verklaard kan worden (een tweezijdige toets met ongeveer 95% betrouwbaarheid), met minstens 5 dagen aan elke kant. Beklimmingen op dezelfde dag delen hetzelfde weer en meestal dezelfde crag en partner, dus de toets behandelt elke locatiedag als één eenheid in plaats van elke beklimming. Eén uitzonderlijke dag kan op zichzelf geen patroon creëren.
- De samenvatting van één regel noemt de band die het meest opvalt voor de geselecteerde maatstaf, of geeft aan dat er nog niets opvalt.
- Dit is een **correlatie, geen oorzaak**. Seizoen, crag, partners en hoever je gevorderd bent in een project veranderen allemaal met het weer. Bij veel banden en maatstaven kan er af en toe toevallig een "Hoger" of "Lager" verschijnen.

Elke band voor dagelijks maximum en de condities aangenaam, regen, sneeuw, hitte, vorst, rustig en winderig linken naar het logboek gefilterd op die beklimmingen. Droog heeft geen logboekfilter. Een tabel met waarden onder de balken van de detailpagina vermeldt elke band met de aantallen voor alle drie de maatstaven. Het bekijken van de kaart activeert nooit een weeraanvraag en privé-notities worden nooit gebruikt.

Wanneer de vergelijking van het dagelijkse maximum/de send-ratio op het dashboard geen duidelijk signaal geeft, behoudt de kaart Weer & prestaties zijn gedetailleerde banden, lokale groeperings-/maatstafinstellingen en de tabel met waarden. Deze instellingen laten de dashboard-URL ongewijzigd. Een duidelijk signaal behoudt de compacte samenvatting; beide versies linken naar de weerpagina. Minimale steekproefdrempels zijn ongewijzigd.

## Logboekfilters en -chips

Near-limit referenties gebruiken dezelfde stijl-en-waarderingsschaal berekening als [Rots & prestaties](/docs/rock-types), waarbij gradaties van geklommen pitches worden gebruikt indien beschikbaar.
De weer-referentie bevat buitensends zonder gecachet weer, inclusief de 365e voorgaande dag, en exclusief sends op de dag die wordt vergeleken.

Wanneer er weer is gecachet, krijgt het logboek een filter **Weer op de dag** (`?weather=`): `fair`, `perfect`, `heat`, `freeze`, `rain`, `snow`, `wind` of `calm`. **Winderige dag** komt overeen met een maximale wind op 10 m van **≥ 50 km/u**, dezelfde drempel als **Weggewaaid**. **Rustige / windstille dag** komt overeen met een gemeten maximale wind **onder 25 km/u**, de drempel voor rustig weer gebruikt door **Perfecte dag**, zonder dat aangename temperaturen, droog weer of een lage luchtvochtigheid vereist zijn. Ontbrekende windmetingen komen met geen van beide opties overeen; dagen van 25 tot minder dan 50 km/u komen met geen van beide windfilters overeen. De andere opties gebruiken dezelfde regels als de badges. Het komt alleen overeen met **buitenbeklimmingen** met routecoördinaten en een gecachete dag voor die locatie; zaalroutes, beklimmingen zonder coördinaten en dagen die nog niet zijn opgehaald, komen nooit overeen.

Rijen op gecachete dagen tonen ook kleine tekstchips (bijvoorbeeld "Warm 36°C", "Vorst -2°C", "Regen 4 mm", "Sneeuw", "Winderig 55 km/u", "Aangenaam 21°C"). Gewone dagen tonen niets.

De ingelogde beheerder krijgt ook de optie **Geen weer gecachet** (`?missing=weather`), die buitenbeklimmingen met coördinaten en een datum in het verleden opsomt die nog geen gecachet weer hebben, zodat je kunt zien wat de volgende imports zullen ophalen. Bezoekers zien deze optie nooit.

De backlog van ontbrekend weer sluit dagen uit die de provider al heeft gecontroleerd maar niet kon leveren. Deze negatieve cache-items produceren geen weerchips en worden niet automatisch opnieuw in de wachtrij geplaatst. Ongeldige kalenderdata worden uitgesloten van zowel de importer als de backlog.

## Recente activiteiten

De kaart **Recente activiteiten** op het dashboard toont dezelfde tekstchips onder een buitenbeklimming wanneer die dag is gecachet. Ze worden weergegeven als een korte lijst met het label "Weer op de dag", nooit alleen met kleur, en de strip wordt weggelaten voor zaalroutes, niet-gecachete dagen en gewoon weer.

## Klimverhaal

Percentages in het verhaal beschrijven gecachete buitenlocatiedagen, niet dagen waarvan het weer nog onbekend is.

Wanneer de cache minstens 20 buitendagen beslaat en de helft of meer van je buitendagen dekt, kan het [Klimverhaal](/docs/climbing-story) één korte regel toevoegen over de omstandigheden waarin je klimt (sneeuw, kou, hitte, regen of een grote temperatuurspreiding). Het beschrijft waarin je wel klimt, nooit wat je vermijdt, en wordt weggelaten uit het verhaal wanneer de dekking beperkt is.

## Kalender van beklimmingen

De [Kalender van beklimmingen](/docs/ascent-calendar) heeft een kleurmodus **Weer** (alleen zichtbaar zodra er weer is gecachet). Het deelt de badgeregels; zie die pagina voor de kleursleutel.

## Sectoren: klimaat tijdens je bezoeken

Op de pagina **Sectoren** toont een crag met minstens **5** gecachete buitenbezoekdagen een samenvatting van één regel: gemiddelde dagelijkse maximum- en minimumtemperatuur, en het aandeel van die dagen met regen, sneeuw, vrieskou of warm weer (sneeuw, vrieskou en warm alleen wanneer boven 0%). Het beschrijft de dagen waarop je er daadwerkelijk hebt geklommen, dus het neigt naar de seizoenen waarin je bezoeken vallen. Het zijn **geen** officiële klimaatnormalen of een voorspelling, en het is verborgen voor crags onder de drempel, voor zaalroutes en wanneer er geen weer is gecachet.

## Aandeel aangenaam weer

Zodra **20 of meer** buitendagen gecachet weer hebben, voegt de kaart Weersomstandigheden een **Aandeel aangenaam weer** toe: het aandeel van die dagen die _aangenaam_ waren (maximum 15-25°C, droog, geen sneeuw of onweer - dezelfde regel als **Bluebird**). Het rapporteert ook het aandeel van _zware_ dagen (warm, vrieskou, nat, sneeuwachtig of zeer winderig). Tussengelegen dagen, zoals een droge dag van 29°C, worden in geen van beide groepen geteld.

Het label is beschrijvend, geen waardering: **Liefhebber van aangenaam weer** bij 60% aangenaam of meer, **Doorweerklimmer** bij 50% zwaar weer of meer, anders **Van beide wat**. De groepen kunnen overlappen: een milde droge dag kan nog steeds erg winderig zijn of 's nachts vriezen. Wanneer aan beide labeldrempels wordt voldaan, krijgt **Doorweerklimmer** voorrang. Onder de 20 dagen wordt er niets getoond, dus een beperkte cache geeft je nooit een label. De link opent het logboek gefilterd op aangename dagen.
Voor seizoensgebonden aanbevelingen op basis van routedata, zie [Beste maanden](/docs/best-months); die aanbevelingen staan los van het weer dat tijdens je gelogde bezoeken is gemeten.

Labels voor aangenaam weer gebruiken de exacte dagentellingen voor hun drempels; getoonde ratio's worden afgerond op één decimaal. Afronding van de weergave alleen verandert je label nooit.

### Van weersdetails naar je logboek

Elke conditierij en elke balk voor dagelijks maximum in de detailweergave **Weersomstandigheden** opent het logboek gefilterd op die dagen. Een temperatuurbalk is inclusief de ondergrens en stopt vlak voor de volgende balk (bijvoorbeeld 20–24° omvat 20,0 °C tot, maar niet inclusief, 25 °C). Het bereik blijft toegepast terwijl je sorteert, door pagina's bladert of andere filters toevoegt; gebruik **Weerbereik wissen** om alleen dat bereik te verwijderen.

De kaart telt buiten_dagen_ op elke locatie, terwijl het logboek elke overeenkomstige _beklimming_ opsomt, dus de twee getallen kunnen verschillen. Op brede schermen toont het logboek een kolom Weer met de gecachete dagelijkse maximum- en minimumtemperatuur en neerslag; op kleinere schermen verschijnen de conditiechips in de plaats daarvan naast de route. Indoor- of niet-gecachete beklimmingen tonen een streepje. Het bekijken van deze pagina's activeert nooit een weeraanvraag.

## Weerlocaties wanneer routecoördinaten ontbreken

CSV-exports bevatten geen coördinaten. Wanneer zowel weerimport als routedata-import zijn ingeschakeld (`WEATHER_IMPORT=true` en `ROUTE_DATA_IMPORT=true`), kan de geconfigureerde supporter-API-sleutel ook locaties opzoeken voor de crag/sector-ID's die in de gecachete routedata zijn gevonden. Dit importeert niet het logboek of profiel van de eigenaar van die sleutel. Zowel 'ancestors' in het logboek als 'ancestor arrays' in de route-API worden ondersteund.

Gebiedsopzoekingen delen het budget van tien aanvragen en het tempo van één seconde van de route-import. Routecontroles gebruiken eerst het budget; de resterende aanvragen controleren elk tot tien gebieden. Instellingen toont **weergebieden in afwachting** en biedt **Controleer weerlocaties nu** aan wanneer alle routes zijn gecontroleerd. Bestaande CSV-installaties kunnen ontbrekende gebiedslocaties invullen zonder **Alle routes vernieuwen**. De volgende import-run controleert ook de backlog. Zodra de locatiecontroles klaar zijn, start er een weersbatch op de achtergrond wanneer er in aanmerking komende dagen zijn.

Gebiedsreacties (inclusief ontbrekende locaties) worden één keer gecachet per gebied-ID van de provider. `ROUTE_DATA_REFRESH_DAYS` bepaalt ook hun optionele vernieuwingsleeftijd, en **Alle routes vernieuwen** zorgt ervoor dat gebiedsopzoekingen opnieuw in aanmerking komen. Toegangsfouten stoppen de import en maken gebruik van de bestaande back-off; een sleutel die de routegeschiedenis kan lezen, heeft niet gegarandeerd toegang tot gebiedslocaties. Als de API geen ondersteunde locatie levert, gebruik dan de expliciete fallback voor nabijgelegen plaatsen hieronder. Er worden geen API-aanvragen uitgevoerd tijdens het bekijken van weerpagina's.

Weer geeft de voorkeur aan een expliciet routepunt, dan aan het punt van de overkoepelende crag (TLC), en vervolgens aan het directe sectorpunt uit gecachete providergegevens. Het negeert geometrie die alleen op landniveau is of willekeurige 'ancestor'-geometrie. Oudere gecachete punten zonder originele providergeometrie blijven bruikbaar en krijgen het label “Gecachet punt”; hun oorspronkelijke precisie kan niet worden hersteld op basis van dat punt alleen. Indoorroutes blijven uitgesloten.

Instellingen → Weer importeren → **Weerlocaties controleren** geeft een lijst van buitengebieden en het aantal niet-vastgestelde routes. Zoek voor een ontbrekende locatie een nabijgelegen stad met de naam/regio en een landcode van twee letters, en kies vervolgens expliciet het juiste resultaat. De zoekopdracht verzendt alleen de ingevoerde tekst en landcode naar [Open-Meteo geocoding](https://open-meteo.com/en/docs/geocoding-api), waarvan de locatiegegevens afkomstig zijn van GeoNames. Het verstuurt geen routes, data van beklimmingen, privé-notities of API-sleutels. Zoekopdrachten vinden pas plaats na het verzenden van het formulier, worden 30 dagen gecachet, gedoseerd uitgevoerd en stoppen tijdelijk bij fouten.

Een gekozen stad is een **geschatte fallback voor nabijgelegen plaatsen**, die alleen wordt gedeeld door hetzelfde gebied-ID van de provider (of route-identiteit als er geen gebied-ID bestaat). Het overschrijft geen routecoördinaten, wijzigt geen routekaarten en claimt niet de dichtstbijzijnde nederzetting te zijn. Een geldig route-/sector-/crag-punt wint altijd. Het weer in de stad kan afwijken van dat aan een rotswand vanwege afstand, hoogte en terrein, dus op stad gebaseerde gegevens verschijnen in weergaven en filters, maar **ontgrendelen geen weerbadges**. Je kunt de fallback op elk moment verwijderen.

Het logboek en de recente activiteit tonen de bron van de weerslocatie. De importer, backlog, kalender, conditiekaart, samenvattingen van cragbezoeken en het logboek gebruiken dezelfde vastgestelde locatie/dag-sleutel. Het wijzigen of verwijderen van een fallback stopt onmiddellijk het gebruik van de oude sleutel; oud weer blijft gecachet en kan nog steeds worden gebruikt voor andere beklimmingen op die locatie. Haal de volgende weersbatch op om een nieuw gekozen locatie in te vullen. Wipe wist vaststellingen, plaatstkeuzes en zoekresultaten, en annuleert lopende zoekopdrachten.

Wanneer die punten ontbreken, kan expliciet ingevoerde GeoJSON Polygon/MultiPolygon-geometrie op een geïdentificeerde crag of sector direct de eerste coördinaat van de buitengrens leveren; er wordt geen centrum of middelpunt berekend. Dit krijgt het label **Geschatte gebiedspolygon** en ontgrendelt geen weer- of Summer Sun Face-badges. Route- en crag-punten krijgen altijd voorrang. Grenzen van landen/regio's, ongeldige vormen, grote gebieden (groter dan een conservatieve diagonaal van 15 km) en vormen die de datumgrens overschrijden, worden uitgesloten. Typloze grens-arrays en ongedocumenteerde Fence-indelingen blijven niet ondersteund; er is nog geen vastgelegde polygon fixture van een provider beschikbaar. Een geselecteerde stad wordt alleen gebruikt als deze geometrie-fallbacks ook mislukken. Het importeren van het weer moet nog steeds ingeschakeld zijn om ontbrekende dagen op te halen. Summer Sun Face gebruikt afzonderlijk geverifieerd bewijs van route-tags; zie [Badges](/docs/badges).
