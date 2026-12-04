# Beste maanden

De kaart **Beste maanden** vergelijkt [de seizoensgebondenheid van theCrag](https://www.thecrag.com/article/Seasonality) voor de klimgebieden waar je het meest klimt met **wanneer je er daadwerkelijk klimt**.

## Waar de gegevens vandaan komen

theCrag slaat per route een **seizoenscurve met 12 waarden** op (één waarde per kalendermaand). Crag Stats slaat deze op in de cache voor elke route tijdens de optionele import van routedata (`ROUTE_DATA_IMPORT`, standaard uitgeschakeld). Zolang een route niet ten minste één keer is opgehaald, is er geen seizoensgebondenheid om te tonen.

## Hoe we dit aggregeren

Voor elk klimgebied in je logboek:

1. **Jouw volume** — tel je beklimmingen per kalendermaand (alle jaren gecombineerd).
2. **theCrag-seizoensgebondenheid** — neem voor elke route die je in dat klimgebied hebt afgevinkt de gecachete 12-maanden-curve en weeg deze volgens **hoe vaak je die route hebt geklommen**. Routes met meer van jouw ticks beïnvloeden het gemiddelde van het klimgebied meer.

We tonen tot **zes** klimgebieden gerangschikt op je totale aantal beklimmingen daar, maar alleen klimgebieden waar voor ten minste één geklommen route de seizoensgebondenheid in de cache staat.

## De grafiek lezen

- **Oranje staven** — gewogen gemiddelde seizoensgebondenheid (hoger = populairder op theCrag in die maand).
- **Grijze staven** — jouw beklimmingen die maand in dat klimgebied.

Wanneer de grijze staven in andere maanden pieken dan de oranje strook, klim je mogelijk buiten het hoogseizoen — of is je steekproef klein.

## Seizoensgebondenheid vernieuwen

Voer **Sync** uit vanuit Instellingen. Wanneer de import van routedata is ingeschakeld, wordt de seizoensgebondenheid op de achtergrond aangevuld (snelheidsbeperkt, tot 100 routes per sessie).

De pagina Sectoren kan ook het [weer op je gecachete bezoekdagen](/docs/weather) tonen. Dit beschrijft de omstandigheden op je gelogde dagen, los van de routeseizoensgebondenheid die hier wordt gebruikt.

## Zoeken op maand

Open [Zoeken op seizoensgebondenheid](/seasonality) via de kaart Beste maanden om te bladeren door alle klimgebieden en routes in je gesynchroniseerde logboek met gecachete maandelijkse gegevens. Kies een maand (standaard de huidige maand in je weergavetijdzone), zoek een klimgebied, regio of routenaam, en schakel tussen **Klimgebieden** en **Routes**. Zoekopdrachten, maandselectie, sortering en pagina's worden opgeslagen in de URL zodat je ze kunt bewaren als bladwijzer of kunt delen. Kies **Routes bekijken** om te verfijnen tot één klimgebied, of **Alle klimgebieden doorzoeken** om dat bereik te verlaten.

Resultaten worden gerangschikt op de waarde van de geselecteerde maand gedeeld door de hoogste waarde in de jaarcurve van dat resultaat. Een waarde van 5 met een jaarlijkse piek van 10 toont bijvoorbeeld **50% van jaarlijkse piek**. Namen geven de doorslag bij een gelijke stand; je kunt ook sorteren op naam. Er is geen drempelwaarde voor “in het seizoen”. Een curve met alleen nullen heeft **Geen seizoenssignaal** en wordt gesorteerd na curves met een positieve piek. De maandstrook en de uitvouwbare tabel met waarden tonen alle twaalf maanden.

Curves voor klimgebieden gebruiken hetzelfde naar beklimming gewogen gemiddelde als het dashboard: routes met meer van jouw gelogde beklimmingen hebben meer invloed; ontbrekende routecurves tellen niet mee in het gemiddelde. Wanneer je zoekt op de naam van een route, kan het klimgebied worden gevonden, maar dit verandert de volledige curve van dat klimgebied niet. Klimgebieden worden gescheiden gehouden op basis van de regio-identiteit van de provider waar deze beschikbaar is. Elk klimgebied toont voor hoeveel van de gelogde routes gegevens beschikbaar zijn; de pagina meldt ook de dekking onder overeenkomende routes. Ontbrekende of ongeldige curves blijven onbekend en worden weggelaten uit de gerangschikte resultaten.

Routeresultaten linken naar al je logboekitems voor die exacte route en naar de bijbehorende klimgids-pagina op theCrag. De knop Terug van je browser keert terug naar de zoekopdracht. Zoeken leest alleen de lokale cache en activeert geen ophaalverzoek bij de provider of een zoekopdracht in de volledige catalogus van theCrag. Schakel de optionele import van routedata in en synchroniseer om de dekking op te bouwen.

Seizoensgebondenheid beschrijft **klimpatronen van de community**, niet de weersverwachting of gemeten omstandigheden tijdens je gelogde bezoeken. Zie [Weer](/docs/weather) voor die waarnemingen op bezoekdagen.
