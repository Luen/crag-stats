# Weekdag

De **Weekdag**-kaart toont op welke dagen van de week je klimt, geïnspireerd op de weekdaggrafiek van [Dreeve](https://dreeve.app/) voor Strava. De verdeling is een **donutdiagram (taartdiagram)** met een legende van ma–zo. Standaard staat deze kaart links van **Sessies per week** (halve breedte), op de rij onder de statistieken van **Maandelijks** / **Jaarlijks**; via Dashboard aanpassen kun je elke kaart verplaatsen.

## Wat meetelt

- **Sessies** (standaard) — een kalenderdag met minstens één overeenkomende beklimming (hetzelfde idee als [Sessies per week](/docs/sessions-per-week))
- **Beklimmingen** — elke overeenkomende tick op die weekdag

De weekdag wordt afgeleid van de `YYYY-MM-DD`-datum van de beklimming in UTC — logboekrijen krijgen een datumstempel zonder tijdstip.

## Filteropties

- **Alle tijden** / **Laatste 12 weken** — inclusief venster van 84 dagen dat vandaag eindigt voor het korte bereik
- **Sessies** / **Beklimmingen** — wat de grootte van het segment betekent
- **Alles** / **Sport** / **Trad** / **Boulder** — stijlchips gebruiken dezelfde disciplinekleuren als de rest van de app en komen overeen met de stijlfilters in het logboek (geklommen stijl **of** routestijl). Top-rope en andere stijlen verschijnen alleen onder **Alles**.

Keuzes worden opgeslagen in de browser (`cs_weekday_range`, `cs_weekday_metric`, `cs_weekday_style`).

## Meest actieve dag

Het midden van de donut en de verwijslijn vermelden de weekdag met de hoogste waarde voor de huidige metriek (bij een gelijke stand geeft de andere metriek de doorslag). Het segment en de legenderij van die weekdag worden geaccentueerd. **Bekijk weekdagwaarden** onder het diagram toont het exacte aantal sessies, beklimmingen en het aandeel voor schermlezers en toetsenbordgebruikers.
