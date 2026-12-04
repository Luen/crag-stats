# Gesteentesoorten

theCrag slaat de geologie van veel routes op als een gestructureerde **Gesteentesoort**-tag (bijvoorbeeld Graniet of Zandsteen). Crag Stats leest die tag uit het gesynchroniseerde logboek / route-cache — de app scrapet nooit pagina's en raadt het gesteente nooit op basis van de naam van het klimgebied.

## Kaart Gesteentesoorten

De dashboardkaart **Gesteentesoorten** telt beklimmingen waarvan de route een Gesteentesoort-tag heeft en toont het aandeel van elke naam. Het dominante type kan een korte geologische beschrijving tonen. Elke naam linkt naar het logboek gefilterd met `?rock=`.

Routes zonder Gesteentesoort-tag worden weggelaten uit de grafiek, zodat de percentages alleen getagde beklimmingen beschrijven.

## Kaart Gesteente & prestaties

Zodra **20 of meer** klimdagen minstens één top of poging bevatten op een route met een Gesteentesoort-tag, vergelijkt de kaart **Gesteente & prestaties** hoe die beklimmingen verliepen per gesteente. Daarvoor toont de kaart hoeveel getagde dagen je tot nu toe hebt. De kaart blijft verborgen zolang er geen getagde top of poging is, en kan worden verplaatst of verborgen via Instellingen → Dashboard.

**Wat er geteld wordt.** Tops en pogingen (dezelfde tick-classificatie als elders) op routes met een Gesteentesoort-tag. Ongetagde beklimmingen worden alleen gemeld als dekking (“Nog N … hebben geen gesteentesoort-tag”).

**Metrieken** (dezelfde ideeën als [Weer & prestaties](/docs/weather)):

- **Top-percentage:** tops als aandeel van de tops en pogingen op dat gesteente.
- **Nabij de limiet:** het aandeel gewaardeerde tops binnen 2 waarderingen (1 V-graad op de V-schaal) van je moeilijkste top in de **zelfde stijl en waarderingsschaal** in de 365 dagen vóór die dag. V-schaal en routewaarderingen worden nooit gemengd.
- **Onsight/flash:** onsights en flashes als aandeel van de tops op dat gesteente.

**Het eerlijk interpreteren.**

- Een gesteente heeft minstens **10** beklimmingen nodig (voor de noemer van die metriek) over minstens **3** dagen voordat het een percentage toont.
- **Hoger** / **Lager** gebruikt dezelfde cluster-robuuste test als weerprestaties: elke gesteente-en-dag-groep is één eenheid, zodat één grote sessie niet op zichzelf een patroon kan creëren.
- Keuze van klimgebied, reizen en projecten kunnen het effect van de gesteentesoort beïnvloeden. Beschouw verschillen als correlatie, niet als oorzaak.
- Wanneer je veel verschillende gesteentenamen hebt, worden de minst frequente samengevouwen in **Overige** (geen logboeklink). Benoemde balken linken naar `/logbook?rock=…` met dezelfde hoofdletterongevoelige match als de kaart Gesteentesoorten.

Het bekijken van de kaart activeert nooit een providerverzoek, en privé-notities worden nooit gebruikt.

De referentie voor 'nabij de limiet' bevat je tops van dezelfde stijl en schaal, zelfs wanneer
die referentieroutes geen gesteentetag hebben. Het gebruikt de moeilijkste geklommen touwlengtewaardering
indien beschikbaar, omvat de 365ste voorafgaande dag, en sluit alle tops uit op de dag
die wordt vergeleken. Gesteente- en weerprestaties delen deze referentieberekening;
weer beperkt de referentietops bovendien tot buitenklimmen.
