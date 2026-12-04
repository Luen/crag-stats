# Weergave-instellingen

**Instellingen → Weergave & zichtbaarheid** bepaalt hoe datums en metingen op de hele site worden weergegeven. De keuzes gelden voor elke bezoeker, niet alleen voor de browser van de eigenaar, en ze worden van kracht bij het laden van de volgende pagina.

## Datumindeling

| Optie          | Voorbeeld    |
| -------------- | ------------ |
| **Auto**       | 27 okt. 2026 |
| **DD/MM/YYYY** | 27/10/2026   |
| **MM/DD/YYYY** | 10/27/2026   |
| **YYYY-MM-DD** | 2026-10-27   |

**Auto** volgt de weergavelocale van de site (`DISPLAY_LOCALE`), zodat het voor de meeste bezoekers natuurlijk leest zonder extra configuratie.

De indeling wijzigt zichtbare kalenderdagen op het dashboard, in het logboek, op weerpagina's, badges, doelen, mijlpalen en grafieken. Filterlinks, `datetime`-attributen, grafiekgegevens en URL-parameters behouden hun ISO `YYYY-MM-DD`-waarden, zodat een gedeelde link altijd naar dezelfde dag verwijst.

## Meeteenheden

Elke meting heeft een eigen instelling, dus je kunt naar wens combineren:

| Meting          | Opties                        |
| --------------- | ----------------------------- |
| **Hoogte**      | Meter (m), voet (ft)          |
| **Afstand**     | Kilometer (km), mijl (mi)     |
| **Temperatuur** | Celsius (°C), Fahrenheit (°F) |
| **Wind**        | km/u, mph                     |
| **Neerslag**    | Millimeter (mm), inch (in)    |

De voorinstellingen vullen ze alle vijf tegelijk in:

- **Metrisch**: meter, kilometer, Celsius, km/u en millimeter.
- **Imperiaal (VS)**: voet, mijl, Fahrenheit, mph en inch.
- **VK (Gemengd)**: meter, mijl, Celsius, mph en millimeter.

Voorinstellingen zijn enkel een snelkoppeling: wanneer je achteraf een individuele eenheid aanpast, krijg je een aangepaste combinatie. Het Instellingenformulier toont welke waarden worden opgeslagen.

## Wat metrisch blijft

De database slaat hoogtes altijd op in meter, afstanden in kilometer, temperaturen in °C, wind in km/u en neerslag in millimeter. Conversie gebeurt pas wanneer een pagina wordt gerenderd, dus het wisselen van eenheden overschrijft nooit je logboek, doelen of imports.

- **CSV-export** behoudt zijn canonieke metrische kolommen.
- **Badgedrempels** (hoogtemarkeringen, hitte, vorst, regen, wind enzovoort) zijn gedefinieerd in het metrisch stelsel. Alleen de formulering verandert; zo wordt **Hittegolf** bijvoorbeeld weergegeven als "35°C of warmer" in het metrisch stelsel en "95°F of warmer" in Fahrenheit. Dezelfde beklimmingen leveren in beide gevallen dezelfde badges op.
- **Weerfilters** zoals de filters voor hitte, vorst, regen, sneeuw en wind in het logboek behouden hun metrische drempelwaarden.
- **Conversies worden afgerond** voor de weergave, dus een waarde in voet, mijl of inch is een benadering en geen tweede opgeslagen meting.

## Eenmalige overschrijvingen

Het dashboard accepteert `?units=metric`, `?units=imperial` of `?units=uk` om een voorbeeld van een voorinstelling te bekijken zonder deze op te slaan. Individuele parameters overschrijven één meting per keer: `unitHeight`, `unitDistance`, `unitTemp`, `unitWind` en `unitPrecip` (bijvoorbeeld `?unitTemp=fahrenheit&unitWind=mph`). Deze gelden alleen voor die specifieke paginaweergave en wijzigen de Instellingen niet.

## Waar de instellingen verschijnen

De keuzes voor datum en eenheden zijn van toepassing op het dashboard, het logboek, de activiteitskalender, trainingsbelasting, weerpagina's, sectoren, de klimkaart, doelen, badges, mijlpalen, embed-kaarten en de offline snapshot. Waarderingssystemen staan hier los van: zie [Waarderingen](/docs/grades).
