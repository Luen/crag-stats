# Doelen

Doelen veranderen een doelstelling in je theCrag-logboek in een voortgangsbalk op het dashboard en op de **Doelen**-pagina. Doelen voor hoogtemeters en klimdagen vullen zich lineair. **Niveau**-doelen maken gebruik van een benaderend **piramide-gereedheidsmodel**, zodat een niveau onder de doelstelling niet langer lijkt alsof het bijna klaar is.

## Soorten doelen

| Soort                     | Wat “voltooid” betekent                                   | Voortgangsbalk                        |
| ------------------------- | --------------------------------------------------------- | ------------------------------------- |
| **Niveau dit jaar**       | Een send op of boven de doelscore in het betreffende jaar | Piramide-gereedheid (onderaan)        |
| **Hoogtemeters dit jaar** | Geklommen meters in dat jaar                              | Lineair: meters ÷ doelstelling        |
| **Dagen deze maand**      | Afzonderlijke klimdagen in de huidige kalendermaand       | Lineair: dagen ÷ doelstelling         |
| **Aangepast**             | Je markeert het zelf als voltooid                         | Handmatig (geen automatische vulling) |

De locatie-omvang (outdoor / indoor / eender) filtert welke beklimmingen meetellen. Niveau-doelen staan standaard op **outdoor**.

Hoogte-doelen slaan altijd **meters op**. Het aanmaakformulier vraagt om de doelstelling in de door jou geselecteerde hoogte-eenheid (meters of voet) en zet voet om vóór het opslaan; de voortgangs- en doellabels volgen ook die eenheid. Als je later van eenheid wisselt, krijgt het doel een nieuw label zonder de opgeslagen doelstelling te wijzigen. Zie [Weergave-instellingen](/docs/display-settings).

Niveau-doelen behouden hun **Routes**- of **Boulders**-schaal. Doelstellingen en voortgangslabels volgen het overeenkomstige niveausysteem in de Instellingen; het wijzigen van het weergavesysteem verandert de doelstelling of het percentage niet. Titels van voorgestelde doelen volgen ook de Instellingen, terwijl aangepaste titels blijven zoals ze zijn ingevoerd. In de **Niveau-voorkeuren** van een doel kun je de schaal kiezen en bepalen of je een automatische titel wilt gebruiken.

Als een doel de melding **Niveauschaal vereist** geeft, is de voortgang niet beschikbaar totdat de eigenaar **Routes** of **Boulders** kiest. De titel en de opgeslagen doelstelling blijven behouden; een titel waarin een niveau wordt genoemd, bepaalt niet de schaal.

## Niveau-gereedheid

Een niveau-doel vraagt om een **send ≥ doelstelling** (canonieke score, meestal Ewbank voor routes of V-scale voor boulders) in het betreffende jaar. De balk is **niet** `beste send ÷ doelstelling` — dat zorgde ervoor dat 22→23 eruitzag als ~96% terwijl je de send op 23 nog steeds moest halen.

In plaats daarvan kijkt het model naar hoe je piramide onder de doelstelling **N** is opgebouwd, en hoe hard je in de buurt ervan hebt gewerkt:

1. **Voltooid (100%)** wanneer je beste kwalificerende send al ≥ N is.
2. **Basis** wanneer je een send hebt op N−1 (~35%) of alleen op N−2 (~10%).
3. **Piramidevulling** van afzonderlijke routes met een send in die categorieën — een zachte behoefte van ongeveer **2 routes op N−1** en **4 op N−2** (tot ongeveer +20% en +25%).
4. **Pogingenvulling** van ticks zonder send (projecten) met een effectieve score **≥ N−1** — tot ongeveer +20%, met een **horizon-geschaalde** zachte behoefte zodat kortetermijnprojecten sneller per poging vooruitgaan dan langetermijnprojecten.
5. **Het basismodel is begrensd op 94%.** De eerste kwalificerende sessie bepaalt de basislijn; elke extra afzonderlijke klimdag met ticks voor projecten op ≥ N−1 voegt één gereedheidspunt toe, tot 99%. Alleen een kwalificerende send bereikt 100%. Meerdere routes of pogingen op dezelfde dag tellen als één sessie; ontbrekende, ongeldige en toekomstige data leveren niets op. Sessietegoed volgt het jaar en de locatie van het doel, en verandert de verhoudingen van doelen voor hoogte of klimdagen niet.

Bewijs voor een send gebruikt dezelfde jaar- en locatiefilter als voltooiing: **effectief niveau** (moeilijkste geklommen lengte op een multipitch) en **afzonderlijke routes** per piramidecategorie (herhaalde sends op één route tellen één keer). Pogingen tellen elke kwalificerende tick voor projecten mee (herhalingen op dezelfde route geven de balk nog steeds een duwtje).

De voortgangslijn toont je beste send, de aantallen routes op N−1 / N−2, bewijs van pogingen indien aanwezig, en een korte horizon-tip:

| Afstand tot doel       | Tip          | Zachte behoefte aan pogingen (≈ vul de pogingenband) |
| ---------------------- | ------------ | ---------------------------------------------------- |
| 1 niveau               | Kortetermijn | ~15 pogingen                                         |
| 2 niveaus              | Gemiddeld    | ~35 pogingen                                         |
| Breder / nog geen send | Langetermijn | ~75 pogingen                                         |

## Voorgesteld volgend niveau

Op de **Doelen**-pagina kan Crag Stats, wanneer je outdoor-sends hebt in de afgelopen **twee jaar**, een vrijblijvend voorstel doen: neem je moeilijkste outdoor-send (route en/of boulder, apart gehouden) en mik op de **volgende stap in niveau** dit jaar (V5 → V6, 25 → 26). Suggesties maken nooit een doel aan totdat je op **Doel toevoegen** klikt. Als je dat outdoor-doel voor dit jaar al bijhoudt, staat er op de chip **Wordt al bijgehouden**.

## Wat je ziet

- **Dashboard** kaart “Actieve doelen”: tot een paar openstaande doelen met dezelfde percentages en labels.
- **Doelen**-pagina: optionele chips voor voorgestelde volgende niveaus, volledige lijsten met Actieve / Behaalde doelen, aanmaken/bewerken, en dezelfde tekst over gereedheid voor niveau-doelen.

## Kanttekeningen

- **Benaderend.** Zachte piramidegetallen zijn een vuistregel voor coaching, geen voorspelling dat je N zult senden.
- **Scores binnen hetzelfde systeem.** Ondersteunende categorieën zijn de scorebereiken [N−1, N) en [N−2, N−1), zodat fractionele sends onder een doelstelling deze nog steeds ondersteunen. Scores gebruiken de canonieke score van het doel; gemengde niveausystemen worden niet omgezet binnen de balk.
- **Schaal, jaar en locatie.** Bewijs voor routes en de V-schaal worden nooit gemengd. Oudere ticks buiten het jaar van het doel, of de verkeerde locatie, dragen niet bij aan de gereedheid. DWS en highballs met een V-niveau tellen mee bij boulderdoelen, waarbij het niveausysteem wordt gebruikt in plaats van de stijl van de uitrusting.
- **Pogingen zijn bij benadering.** We zien alleen gelogde pogingen zonder send met een niveau van ≥ N−1 — niet elke burn op een project zonder niveau.
- **Aangepaste doelen** vullen zich nooit automatisch aan vanuit het logboek.

Doelen voor hoogte en dagen blijven eenvoudige lineaire verhoudingen, zodat een halfvoltooide kilometer of maand nog steeds als halverwege wordt weergegeven.
