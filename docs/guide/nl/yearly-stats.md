# Jaarlijkse statistieken

De tabel jaar op jaar toont verschillen in beklimmingen en onsights altijd als aantallen, en hoogteverschillen in je geselecteerde hoogte-eenheid, onafhankelijk van de metriek van de grafiek.

De dashboardkaart **Jaarlijkse statistieken** (en de grafieken op **[Activiteit](/activity)** wanneer die pagina is ingeschakeld) tonen hoe je volume van jaar tot jaar verandert.

## Per jaar

Balken (oudste → nieuwste) voor de geselecteerde metriek:

- **Beklimmingen** — elke gelogde tick dat jaar
- **Sends** — alleen succesvolle ticks (zie [Ticktypes](/docs/tick-types))
- **Hoogte** — som van de beklommen hoogte (in meter of voet, overeenkomstig je voorkeur voor hoogte-eenheid in Instellingen), met terugval op de routehoogte als de tick er geen heeft

Het kleine getal onder elke balk is het **verschil jaar op jaar** ten opzichte van het vorige kalenderjaar (of “—” voor je eerste jaar). Jaarbalken linken naar `/logbook?year=`.

## Cumulatief

Een dikke accentlijn is je **lopende carrièretotaal** voor de geselecteerde metriek. Dunne gekleurde overlappende lijnen (wanneer dagelijkse heatmapgegevens beschikbaar zijn) starten elk opnieuw op nul op 1 januari en stijgen dag per dag langs de gedeelde jan–dec-as, zodat je seizoenen naast elkaar kunt vergelijken. Na de laatste beklimming van een jaar loopt de dunne lijn **vlak door tot december** (geen verzonnen volume). Klik op een dag op een dunne lijn om `/logbook?day=` voor die datum te openen (wanneer je erover zweeft, zie je nog steeds het totaal binnen dat jaar). Onder de carrièrepunten is het getal tussen haakjes **de bijdrage van dat jaar**, geen nieuw verschil jaar op jaar.

Je voorkeur voor de grafiekmodus wordt opgeslagen in de browser (`cs_yearly_chart`).

## Tabel jaar op jaar

Vouw **Tabel jaar op jaar** uit op de kaart voor numerieke verschillen voor beklimmingen, hoogte en onsights voor elk jaar in het logboek.
