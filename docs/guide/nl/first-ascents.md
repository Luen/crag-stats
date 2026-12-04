# Eerste beklimmingen

De kaart **Eerste beklimmingen** telt de routes en boulders waarvan jij de eerste beklimming (**FA**) of de eerste vrije beklimming (**FFA**) hebt gedaan. Wanneer de routegeschiedenis in de cache zit, toont de kaart ook op hoeveel routes jij vermeld staat als **routebouwer** (behaken / openen).

## Wat je nodig hebt

- **Aanmelden als eigenaar** — Als `APP_PASSWORD` is ingesteld, meld je dan aan zodat je Instellingen kunt openen en **Markeer FA** / **FFA** in het logboek kunt gebruiken. Bezoekers zien de kaart en badges zodra minstens één route is gemarkeerd, maar kunnen zelf geen markeringen toevoegen.
- **Optionele import van routegegevens** — Stel `ROUTE_DATA_IMPORT=true` in op de server als je wilt dat Crag Stats automatisch FA's en FFA's markeert op basis van de openbare routegeschiedenis van theCrag (zie hieronder). Handmatige markeringen en de import schrijven beide naar dezelfde tabel `first_ascents`; geen van beide is afhankelijk van privénotities.
- **Privénotities staan hier los van** — **Instellingen → Privénotities tonen** bepaalt alleen of je **opmerkingen bij beklimmingen** verschijnen op `/logbook` (en in de zoekfunctie). Het blokkeert de kaart Eerste beklimmingen, FA/FFA-badges, mijlpalen of de import van routegegevens niet.

## Een eerste beklimming markeren

theCrag legt eerste beklimmingen vast in de **geschiedenis** van elke route (de FA- / FFA-vermeldingen op de routepagina), niet als ticktype. De logboek-API geeft geen routegeschiedenis terug, dus een normale synchronisatie ziet ze niet. Je kunt ze zelf markeren of de optionele import hieronder inschakelen.

### Zelf een route markeren

1. Open het **Logboek** en zoek een beklimming van de route.
2. Beweeg over de rij (of navigeer ernaartoe met Tab) en druk op **Markeer FA** of **FFA**.
3. Druk op **Markering verwijderen** om dit ongedaan te maken.

Alleen wie Instellingen kan openen, kan FA's markeren: iedereen als `APP_PASSWORD` niet is ingesteld, en anders alleen wanneer je bent aangemeld. Bezoekers zien de FA-badge en de kaart, maar niet de knoppen.

De markering wordt opgeslagen op basis van de route-ID van theCrag en blijft dus bewaard bij nieuwe synchronisaties. Ze verdwijnt van de kaart als elke beklimming van de route op theCrag wordt verwijderd, en komt terug als je de route opnieuw logt. **Instellingen → Wissen** verwijdert alle markeringen.

### Het logboek filteren

Gebruik in het **Logboek** het filter **Markering eerste beklimming** om alleen je FA's, FFA's, een van beide of beklimmingen zonder markering te tonen (`?fa=FA|FFA|any|none`). Als de import van routegegevens is ingeschakeld, krijgt de eigenaar ook **Geschiedenis nog niet gecontroleerd** (`?history=pending`), met een overzicht van beklimmingen die de importer nog niet heeft opgehaald.

### Importeren uit de routegeschiedenis (optioneel, standaard uitgeschakeld)

Als je servereigenaar dit inschakelt (`ROUTE_DATA_IMPORT=true`; oudere versies noemden dit `ROUTE_HISTORY_IMPORT`, wat niet meer wordt gelezen, dus hernoem het en herstart), leest Crag Stats op de achtergrond de openbare geschiedenis van elke logboekroute op theCrag en markeert de FA's en FFA's waarin jij genoemd wordt.

- **Alleen vermeldingen met je theCrag-gebruikersnaam** (`@yourlogin`) tellen mee. Namen in platte tekst worden genegeerd omdat ze te gemakkelijk door elkaar gehaald worden. De API-synchronisatie slaat die gebruikersnaam op; als je logboek afkomstig is van CSV-uploads, stel dan `THECRAG_USERNAME` in zodat de import weet welke vermeldingen van jou zijn.
- **Jouw keuzes hebben voorrang.** Markeringen die je zelf hebt ingesteld blijven behouden, en routes waarvan je de markering hebt verwijderd blijven ongemarkeerd. **Instellingen → Routegegevens importeren → Opnieuw toepassen** kan beide overschrijven op basis van reeds opgeslagen geschiedenis, zonder theCrag opnieuw te bevragen.
- **Sparend voor theCrag.** Elke route wordt standaard **één keer** gecontroleerd (optionele periodieke vernieuwingen van gegevens worden hieronder beschreven), met hoogstens **100 routes per run** en één verzoek per seconde. Een run vindt plaats na elke logboeksynchronisatie of CSV-upload, volgens het achtergrondimportschema (`IMPORT_CRON`, standaard dagelijks), wanneer de app opnieuw opstart terwijl er nog routes wachten (bijvoorbeeld na een upgrade), of wanneer je op **Volgende 100 routes nu controleren** drukt. Als theCrag verzoeken weigert, pauzeert de import minstens een dag.
- Bij Instellingen zie je hoeveel van je routes tot nu toe zijn gecontroleerd. Met de dagelijkse synchronisatie duren enkele honderden routes een paar weken; op de knop drukken versnelt dat.

Alleen de openbare routegeschiedenis wordt opgeslagen, nooit je privénotities bij beklimmingen. **Instellingen → Wissen** verwijdert deze samen met je markeringen.

## Wat de kaart toont

Wanneer de kaart geïmporteerde FA/FFA- of routebouwervermeldingen bevat, vermeldt de voettekst de routegeschiedenis van theCrag als bron. Dit volgt de opgeslagen vermeldingen, zelfs als de import later wordt uitgeschakeld. Handmatige markeringen hebben geen bronvermelding nodig; gemengde verzamelingen behouden de bronvermelding voor routegeschiedenis.

- **Aantal:** hoeveel routes als FA of FFA zijn toegekend, via handmatige markeringen of de import van routegegevens (openbare routegeschiedenis). Als je FFA's hebt, wordt ook de verdeling tussen FA en FFA getoond.
- **Gebouwde routes:** unieke routes waarvan de gecachete geschiedenis jou als routebouwer vermeldt (`@yourlogin`). Zelfde `@login`-regel als bij de FA-import; namen in vrije tekst tellen niet mee. Vereist import van routegegevens (`ROUTE_DATA_IMPORT=true`) zodat die rijen lokaal worden opgeslagen.
- **Beklimmingen door de community (schatting):** gecachete ticks op routes die jij hebt geopend (FA/FFA-markeringen **of** routebouwervermeldingen), min je eigen logboekticks die bij datzelfde ophalen zijn geregistreerd. Een tweede tegel splitst **sport- / behaakte** routes uit (stijl Sport, of elke route waarbij haken zijn geregistreerd). Latere herhalingen of verwijderingen door de eigenaar veranderen de oude momentopname niet. Dit zijn schattingen van het totale aantal beklimmingen, geen unieke klimmers of live tellers; verschillen in zichtbaarheid en een onvolledig logboek van de eigenaar kunnen ze beïnvloeden.
- **Communitydekking:** de kaart toont hoeveel toegeschreven logboekroutes gekoppelde momentopnamen van aantallen hebben, op het totaal aantal in aanmerking komende routes. Bekende nulwaarden worden als nul weergegeven; niet-beschikbare aantallen worden uitgesloten in plaats van als nul te worden behandeld. Gedeeltelijke dekking wordt expliciet gelabeld. Als de cache volledig ontbreekt, verschijnt een melding dat de gegevens niet beschikbaar zijn.
- **Jaren:** van het jaar van je eerste FA tot je meest recente. Elke FA wordt gedateerd op basis van je **eerste gelogde send** van de route (zie hieronder).
- **Graadbereik:** je makkelijkste en zwaarste FA, op basis van de graad van de route (niet van één touwlengte). Routes en boulders worden apart vermeld, omdat Ewbank- en V-graden niet met elkaar vergeleken kunnen worden. Graden worden getoond in jouw weergavesystemen voor routes en boulders.
- **Stijlen:** hoe je FA's verdeeld zijn over sport, trad, boulder enzovoort, volgens de stijl van de route op theCrag.
- **Meest recent:** je drie meest recente FA's op de dashboardkaart (volledige lijst via het logboek).
- **Community per route:** top drie van toegeschreven routes op het dashboard (verdere aantallen worden onder de lijst getoond).
- **Community per route:** tot acht toegeschreven routes, gerangschikt volgens de communityschatting. Elke rij toont de FA-, FFA- en/of routebouwervermelding, een stijlbadge (Sport/behaakt, Trad, Boulder of een andere bekende stijl uit de gecachete route-info), de schatting (of Niet beschikbaar) en wanneer dat aantal is opgehaald. De actualiteit van het aantal wordt apart opgeslagen van andere route-infovelden, zodat alleen het vernieuwen van beta of kwaliteit niet doet lijken alsof de teller nieuw is.

De kaart verschijnt voor bezoekers pas zodra minstens één FA is gemarkeerd. Tot die tijd ziet de eigenaar in plaats daarvan een korte uitleg.

De import van routegegevens moet ingeschakeld zijn (`ROUTE_DATA_IMPORT=true`) om momentopnamen van aantallen te vullen. Communitytotalen en momentopnamen van de eigenaarsaantallen komen uit de route-API tijdens de achtergrondimport (100 routes per run, met snelheidsbeperking en wachttijd). Om totalen en andere routegegevens automatisch actueel te houden, stel je `ROUTE_DATA_REFRESH_DAYS` in op een geheel aantal dagen van 30 tot en met 3650 (bv. `90` aanbevolen, of `180` voor ongeveer een half jaar) naast `ROUTE_DATA_IMPORT=true`. Routes komen na dat aantal dagen in aanmerking en worden vernieuwd na een geslaagde logboeksynchronisatie, waarbij ze het budget van 100 routes delen met nieuwe routes. Nieuwe routes gaan eerst, daarna de oudste verouderde gegevens; grote achterstanden kunnen meerdere synchronisaties vergen. Niet ingesteld, `0`, minder dan 30 of meer dan 3650 behoudt het gedrag waarbij gegevens eenmalig worden opgehaald; **Alles vernieuwen** bij Instellingen blijft een optionele handmatige reset. Handmatige markeringen en verwijderde markeringen blijven beschermd.

Bij Instellingen telt de knop voor het controleren van routegeschiedenis af tot de volgende run is toegestaan en wordt deze automatisch weer beschikbaar. Runs hebben een minimuminterval van één minuut; een blokkering of fout kan een langere wachttijd vereisen. Zonder JavaScript moet je Instellingen herladen om de beschikbaarheid bij te werken.

## Wanneer een FA meetelt, en de datum ervan

Een eerste beklimming telt pas bij een geslaagde beklimming. De datum is die van je **eerste gelogde send** op de gemarkeerde route. Eerdere pogingen en hang-dogs tijdens het uitwerken tellen niet mee, en latere herhalingen evenmin. Als je tot nu toe alleen pogingen hebt gelogd, verschijnt de route wel op de kaart (gedateerd op je vroegste beklimming), maar verdient ze geen badges of een mijlpaal totdat je de send logt.

## Badges en mijlpalen

Deze worden ontgrendeld door FA's/FFA's die door de eigenaar zijn gemarkeerd (en je eerste send van elke gemarkeerde route), niet door privénotities in te schakelen. De kaart Mijlpalen en de badgecatalogus gebruiken dezelfde drempels — niet één rij per route.

- **Eerste beklimming** en **Eerste vrije beklimming:** je eerste send van een route die je als FA of FFA hebt gemarkeerd.
- **Gecombineerde aantallen eerste beklimmingen** (5, 10 / Pionier, 20, 50, 100): dat aantal verschillende routes gemarkeerd als FA of FFA.
- **Aantallen eerste vrije beklimmingen** (5, 10, 20, 50, 100): alleen FFA-markeringen.
- **Aantallen eerste beklimmingen per stijl** (10, 20, 50 voor Sport, Trad en Boulder): FA- of FFA-markeringen voor die klimstijl.
- **Routebouwer**, **Routeontwikkelaar** (5), **Wandbouwer** (10), **Rotsarchitect** (25): routebouwervermeldingen uit de gecachete routegeschiedenis, gedateerd op basis van de vroegste routebouwervermelding die jouw `@login` op elke route noemt (niet op basis van logboeksends).
- **Gedeeld massief** (10), **Publiekslieveling** (50), **Honderd handen** (100), **Lokale klassieker** (500): geschatte communitybeklimmingen op routes die jij hebt geopend (FA/FFA of routebouwer), uit gekoppelde momentopnamen van aantallen. Aantallen zijn beklimmingen, geen unieke klimmers. Onvolledige dekking wordt vermeld bij de details van de badge.
- **Behaakte trekpleister** (10), **Sportmagneet** (50), **Sportklassieker** (100): dezelfde schatting, maar beperkt tot de stijl Sport of behaakte routes.

Elke drempel wordt gedateerd op basis van de eerste send van de route die de grens overschreed; de details noemen die ontgrendelende route.

Routebouwervermeldingen zonder geldige geschiedenisdatum tellen nog steeds mee voor routebouwerbadges, maar de behaalde datum blijft onbekend. Badges voor communitybeklimmingen laten de behaalde datum eveneens onbekend — de totalen zijn gecachete verzamelwaarden, geen gebeurtenisdag.
