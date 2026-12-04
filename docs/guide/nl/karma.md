# Karma

theCrag kent **Karma** toe voor bijdragen aan de klimindex — het loggen van beklimmingen en het bewerken van gidsgegevens. Zie [Karma op theCrag](https://www.thecrag.com/article/cragkarma).

## Wat Crag Stats kan tonen

Het account-object van de supporter-**logboek**-API bevat **geen** persoonlijk karma-totaal of een opsplitsing tussen beklimmingen en bewerkingen. De `/karma`-endpoints voor gebieden zijn leaderboards van bijdragers voor een klimgebied, geen vervanging voor je accountscore.

Totdat theCrag persoonlijk karma vrijgeeft (of via onderhandelde toegang), is de dashboardkaart slechts een **benadering van alleen het gedeelte van de beklimmingen**:

| Bron                                                              | Punten                                                                                     |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Beklimming loggen                                                 | **1** eenmalig per route (node), volgens de 'één keer per type bijdrage'-regel van theCrag |
| Bewerkingen aan de gids (beschrijvingen, topo's, geschiedenis, …) | **Niet beschikbaar** — niet te reconstrueren uit de logboek-cache                          |

Wanneer je gesynchroniseerde account `routesTicked` bevat en dat cijfer minstens even groot is als de lokale route-cache, gebruikt de kaart dit voor het totaal aantal beklimmingen (het komt overeen met “routes die je hebt gelogd” op theCrag). Anders telt het de unieke routes in je lokale SQLite-cache.

De tegel **lokaal gelogde routes** toont altijd het aantal unieke routes gekoppeld aan je gecachte beklimmingen, zelfs wanneer de schatting van de beklimmingen de grotere teller van het account gebruikt. Herhaalde ticks tellen één keer; route-metadata zonder beklimming telt niet mee.

## Wat het niet is

- Geen exacte kopie van de score op je theCrag-profiel.
- Echt karma staat ongeveer een week in een **beoordelingswachtrij** voordat het op je account verschijnt.
- Het verwijderen of bewerken van beklimmingen, privé-accounts en historische imports kunnen ervoor zorgen dat de lokale tellingen en theCrag niet synchroon lopen.
- We verzinnen **geen** bewerkingspunten op basis van FA-markeringen of credits voor routebouwers — die activiteiten kunnen karma opleveren op theCrag, maar de scoreregels zijn één per node per type bijdrage en we beschikken niet over je bewerkingsgeschiedenis.

## Wanneer dit kan verbeteren

Als theCrag karma (of totalen van beklimmingen/bewerkingen) toevoegt aan de data van het logboek-account of aan een gedocumenteerd klimmers-endpoint dat we veilig kunnen synchroniseren, kan Crag Stats de schatting vervangen door de echte cijfers en de tegel met bewerkingen invullen.
