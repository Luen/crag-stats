# Tick-types

Een **tick-type** legt vast _hoe_ je iets geklommen hebt, niet enkel of je de top hebt bereikt. Een onsight is meer waard dan een redpoint van dezelfde route. Dat is waarom theCrag (en Crag Stats) ze gescheiden houden.

In de onderstaande tabellen betekent **Send** dat Crag Stats de tick telt als een succesvolle (cleane) beklimming, bijvoorbeeld in "succesvolle beklimmingen", send-percentages en piramides. **Attempt** betekent dat het is gelogd als een poging: het verschijnt in het grijs in grafieken, telt nog steeds mee als klimvolume en kan een route als een project markeren.

<!-- component:tick-types -->

## Hoe ticks hier worden gebruikt

- **Piramides en grafieken** kleuren elk tick-type consistent: onsight groen, flash geel, redpoint rood, pinkpoint roze, send/clean blauw, pogingen grijs.
- **CPR** verschuift elke tick met een graadoffset (een onsight telt als moeilijker dan een redpoint); zie [CPR](/docs/cpr).
- **Projecten** zijn routes met pogingen maar nog geen send. Een route die je bij de eerste poging hebt gesend (onsight of flash) is nooit een project.
- **Trainingsbelasting** telt pogingen als 0.8× een send, omdat het uitwerken van een route nog steeds hard werken is; zie [Trainingsbelasting](/docs/training-load).

## Meegetelde tick-types in analyses

Op theCrag worden niet-gesende pogingen (zoals `Working`, `Attempt`, `Hang dog` of `Retreat`) gelogd als beklimmingen. Als je veel werkpogingen logt tijdens het projecteren, kan het meetellen van elke poging in de dashboardtotalen je totaal aantal beklimmingen, stijlverdeling en klimmerstype vertekenen.

In **Instellingen → Weergave & zichtbaarheid → Meegetelde tick-types** kun je configureren hoe elk tick-type wordt behandeld binnen Crag Stats:

- **Inschakelen (Overal meerekenen):** Opgenomen in totaal aantal beklimmingen, disciplineverdeling, gebieden en sectoren, piramides, kaarttotalen, Eddington-getallen, route-herhalingen, de assen van het klimmersprofiel, activiteits-heatmaps, trainingsbelasting, badges, projecten en doelen.
- **Alleen projecten & doelen (Buiten totalen):** Uitgesloten van totaal aantal beklimmingen, disciplineverdeling, gebieden, sectoren, piramides, kaarttotalen, Eddington-getallen, route-herhalingen en de assen van het klimmersprofiel, maar telt nog steeds mee voor projectdetectie, sessie-activiteit (heatmap, streaks, sessies per week en weekdaggrafieken), vermoeidheid door trainingsbelasting, badges en graaddoelen.
- **Verbergen (Volledig uitsluiten):** Uitgesloten in alle analyses, projecten, doelen en badges.

Het logboek bewaart en toont altijd al je gelogde beklimmingen met volledige filteropties, ongeacht deze instelling. Zie [Badges](/docs/badges) om te zien welke badges elke keuze volgen.

Wanneer een geconfigureerd tick-type sommige van je gelogde beklimmingen uitsluit, herberekent het dashboard ook de profielcijfers die normaal gesproken van theCrag komen (outdoor- en indoorbeklimmingen, getickte routes, totale hoogte en klimmerstype) op basis van je meegetelde beklimmingen, zodat elk totaal op de pagina dezelfde set ticks beschrijft. Wis de configuratie met de voorinstelling **Alle gelogde ticks** om terug te keren naar de eigen totalen van theCrag.

## Bron

Definities zijn geparafraseerd uit het artikel [Tick types](https://www.thecrag.com/en/article/ticktypes) van theCrag. Niet elk tick-type is van toepassing op elke materiaalstijl.
