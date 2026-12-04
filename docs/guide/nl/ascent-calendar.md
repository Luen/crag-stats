# Beklimmingenkalender

De **Beklimmingenkalender** is een heatmap over een volledig jaar van dagen waarop je beklimmingen hebt gelogd. Cellen linken naar `/logbook?day=` voor die datum.

## Intensiteit

Kleuren schalen mee met hoeveel beklimmingen je die dag hebt gelogd (leeg → weinig → veel), met hetzelfde groene kleurverloop. Pogingen tellen mee voor de intensiteit; de tooltip houdt het aantal sends nog steeds apart.

## Graad

Elke dag krijgt de kleur van de **moeilijkste geslaagde send** die dag, met hetzelfde kleurenpalet van Beginner → Elite als bij de graadlabels elders in de app. Dagen met enkel pogingen (geen send) gebruiken een gedempte opvulling voor “poging”. Wanneer een dag boulder- en routegraden combineert, kiest de kalender het hoogste niveauband-id — niveaubanden zijn niet perfect vergelijkbaar tussen systemen.

Je voorkeur voor Intensiteit / Graad wordt opgeslagen in de browser (`cs_heatmap_mode`).

## Weer

Wanneer de opt-in [weercache](/docs/weather) gegevens bevat voor een van je klimdagen, verschijnt er een derde modus **Weer**. Elke klimdag wordt gekleurd volgens de weersomstandigheden bij de eerste buitenbeklimming met gecachete weergegevens: sneeuw, regen, heet (35°C+), vrieskou, aangenaam (15–25°C en droog) of zacht, volgens dezelfde regels als de badges. Dagen zonder gecachete weergegevens (klimzaal, geen coördinaten, nog niet opgehaald) blijven gedempt grijs. Tooltips tonen de maximumtemperatuur, minimumtemperatuur en neerslag, en een tabel **Weerwaarden bekijken** onder de kalender geeft dezelfde cijfers als tekst voor het geselecteerde jaar.

Kalendercellen behouden de gelogde kalenderdatum in elke browsertijdzone, ook bij de overgang tussen zomer- en wintertijd. Ze zetten klimdagen niet om naar lokale tijdstempels.
