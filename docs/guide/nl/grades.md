# Graden & gradenbanden

Crag Stats toont graden op dezelfde manier als [theCrag](https://www.thecrag.com/en/article/grades). Elk gradensysteem wordt omgezet naar één interne schaal, en die schaal is onderverdeeld in vijf kleurgecodeerde **banden**.

## De vijf banden

<!-- component:grade-bands -->

Deze kleuren verschijnen in elke piramide, gradenchip, CPR-grafiek en bandenoverzicht. Ze komen overeen met theCrag, dus een graad ziet er hier hetzelfde uit als daar.

## Hoe graden vergeleken worden

- **Eén interne schaal per klimstijl.** Routes (sport, trad, toprope, alpien…) krijgen een score op de **Ewbank**-schaal (de Australische nummers). Boulders krijgen een score op de **V-schaal**. Ze worden nooit in één lijst gemengd: een V5-boulder en een route van graad 21 staan in verschillende piramides.
- **De graad bepaalt de schaal, niet de stijl.** Deep water solos en highballs krijgen vaak V-graden, ook al zijn het geen boulders. Die blijven op de V-schaal: ze worden meegeteld bij boulders in zwaarste sends en gradenindexen, en krijgen hun eigen piramide (bijvoorbeeld **DWS · V**), nooit een Ewbank-piramide.
- **Je weergavesystemen** kies je in **Instellingen → Weergave & zichtbaarheid**, één voor elk type klimmen. **Routegraden** (Ewbank, Frans of YDS; standaard Ewbank) omvatten sport, trad, toprope en ander touwklimmen. **Bouldergraden** (V-schaal (Hueco) of Fontainebleau; standaard V-schaal) omvatten boulders en highballs met een V-graad. De twee zijn onafhankelijk, dus je kunt Franse routes tonen met Font-boulders. Een gedeelde link kan ze één keer overschrijven met `?system=` (een route- of bouldersysteem) en `?boulderSystem=`.
- **Toegewezen vs. jouw graad.** theCrag slaat zowel de consensusgraad van de route op als de graad die jij eraan hebt gegeven. Crag Stats geeft de voorkeur aan de graad op de beklimming wanneer deze in het juiste systeem staat, en valt anders terug op de graad van de route.
- **Individuele klimmen lezen.** Projecten, projectgeschiedenis en Logboek tonen eerst je geselecteerde graad. Wanneer de oorspronkelijke routegraad op theCrag verschilt, volgt deze tussen haakjes, bijvoorbeeld `6b (20)`. Bij een gedeeltelijke multipitch-beklimming beschrijft de eerste graad nog steeds de lengtes die je hebt geklommen; de haakjes tonen de oorspronkelijke graad van de route. Ongewaardeerde graden behouden hun oorspronkelijke tekst in plaats van een gissing te maken naar een omzetting.
- **Multipitch:** de effectieve graad van een beklimming is de zwaarste lengte die _jij_ hebt geklommen, niet de zwaarste lengte op de route. Voor systemen die de tekstparser niet kan lezen, zoals UIAA, gebruikt een volledige klim of een overeenkomende pitch-graad de universele score van de beklimming. Andere lengtes gebruiken het middelpunt van hun moeilijkheidsband wanneer beschikbaar.
- **Dubbelzinnige bouldernummers:** de context van het gradensysteem van de provider bepaalt of een los nummer V-schaal of Ewbank betekent. Land alleen verandert nooit een graad op API-rijen. Herstellingen behouden het oorspronkelijke API-bewijs. CSV-exports hebben geen kolom voor het gradensysteem, dus Australische boulderrijen met enkel cijfers (`9`, `1`) krijgen een AU-hint van Country / Crag Path / australia URL-stubs; expliciete `V5` / `VB` blijven V-schaal. Net als bij API-imports overschrijft een afgeleide AU-beklimmingsgraad geen expliciete V-schaal-routegraad.
- **Bereiken** zoals `V1/2` tellen als het middelpunt (V1.5).
- **De universele score van theCrag.** theCrag kent aan elke graad, in elk gradensysteem, een score toe op één moeilijkheidsschaal. Gesynchroniseerde beklimmingen dragen die score, zodat Crag Stats graden kan rangschikken in elk systeem dat theCrag ondersteunt (UIAA, Saksisch, Noords, Pools, Braziliaans en meer), zelfs systemen die het niet als tekst kan lezen. Losse nummers in die systemen (een UIAA `7`) worden nooit verward met Ewbanks.
- **Tussengraden.** Franse, YDS- en Fontainebleau-conversies gebruiken ook de scores van theCrag, dus graden zonder een heel Ewbank- of V-equivalent (Frans `5c+`, `6a` en `7a+`, Font `6A+` en `7C+`) worden nog steeds strikt tussen hun buren gerangschikt (`7a` < `7a+` < `7b`). Franse, YDS- en Font-piramides groeperen volgens de dichtstbijzijnde graad in dat weergavesysteem, waarbij een gelijke stand in het midden naar de zwaardere graad gaat. Elke rij linkt naar zijn eigen gradenbereik in het logboek. Ewbank- en V-schaal-piramides behouden rijen met gehele graden. Hun band komt eveneens van de score op theCrag, dus een Franse `6a` blijft Intermediate en een `7a+` blijft Experienced.
- **CSV-uploads** hebben geen kolom voor de score, dus hun graden worden uit de tekst gelezen. Franse, YDS-, Ewbank-, V- en Font-graden worden zoals hierboven omgezet; graden in andere systemen worden mogelijk ongeconverteerd weergegeven.

## Conversietabellen

Conversies tussen systemen zijn benaderend: graden zijn cultureel bepaald, en een "6c" in het ene klimgebied is niet altijd een "23" in het andere. De onderstaande tabellen worden gegenereerd met dezelfde code als het dashboard.

### Routes (Ewbank ↔ Frans ↔ YDS)

<!-- component:route-conversions -->

### Boulders (V-schaal ↔ Fontainebleau)

<!-- component:boulder-conversions -->

## Bronnen

- theCrag: [Graden en gradenconversies](https://www.thecrag.com/en/article/grades)
- theCrag: [Graden op theCrag](https://www.thecrag.com/en/article/gradesonthecrag)

## Gradenrecords op het dashboard

Het dashboard begint met **Zwaarste send** en **Zwaarste onsight / flash**. Ze tonen je hoogste succesvolle graad aller tijden en je hoogste succesvolle graad bij de eerste poging, in je geselecteerde systemen. Pogingen en ongewaardeerde klimmen komen niet in aanmerking. Routes en boulders hebben afzonderlijke resultaten; DWS en highballs met een V-graad tellen mee bij boulders. Gedeeltelijke multipitch-beklimmingen gebruiken de zwaarste lengte die je hebt geklommen. Elk resultaat vermeldt zijn tick en linkt naar de kwalificerende beklimming. Wanneer onsight- en flash-records gelijk eindigen, wordt de onsight getoond. Een ontbrekend record toont een streepje en een uitleg.
