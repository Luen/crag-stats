# Klimkaart

De pagina 'Kaart & sectoren' toont waar je ter wereld hebt geklommen. De markeringen worden groter naarmate er meer beklimmingen zijn gelogd, ook herhalingen, en lichten feller op bij hogere aantallen. Aantallen zijn geen unieke routes; de waardentabel vermeldt beide metingen.

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. Zoom in om ze te scheiden, of selecteer een markering om individuele plaatsen en exacte aantallen te zien. Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). Datumbegrenzingen omvatten beide einddagen; onvolledige datums worden overgeslagen wanneer er een datumbegrenzing aanwezig is. Stijl komt overeen met ofwel de beklimmingsstijl ofwel de routestijl, net zoals in het logboek. Elke plaats linkt naar een exacte gefilterde logboekzoekopdracht die behouden blijft bij sorteren, paginering en het verzenden van formulieren. Clusters tonen hun afzonderlijke plaatsen in plaats van een misleidende gecombineerde naamfilter te maken.

Stabiele gebied-ID's van de provider houden hernoemde gebieden samen en scheiden klimgebieden met dezelfde naam. Zonder gebieds-ID groepeert de app op basis van de aanbieder, het gestandaardiseerde land en de naam, en de afgeronde coördinaten. Locaties zonder naam worden per route gegroepeerd. Het upstream-opvanggebied genaamd "To be deleted" is uitgesloten van kaartplaatsen en de lijst met klimgebieden; de beklimmingen ervan blijven in het logboek en tellen als niet-in-kaart-gebracht. Ontbrekende of ongeldige coördinaten worden afzonderlijk geteld en nooit verplaatst naar 0,0. Een legitieme locatie op 0,0 blijft geldig. Gecachte coördinaten van klimgebieden kunnen benaderend zijn. Weer-fallbacks worden afzonderlijk van kaartcoördinaten opgelost en verplaatsen deze markeringen niet; zie [Weer](/docs/weather).

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. De bestaande authenticatie van de volledige app is van toepassing. The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

Vouw onder de kaart een klimgebied uit om de sectoren te bekijken en de bijbehorende logboeklinks te openen. Deze lijst bevat alle gelogde beklimmingen, onafhankelijk van de kaartfilters. Gecachte hiërarchieën bieden geneste sectoren; anders gebruiken routes hun directe bovenliggende sector. Gecacht weer voor het bezoek verschijnt wanneer dit beschikbaar is.
