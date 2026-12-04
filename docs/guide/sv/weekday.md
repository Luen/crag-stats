# Veckodag

Kortet **Veckodag** visar vilka dagar i veckan du klättrar på, inspirerat av [Dreeve](https://dreeve.app/)s veckodagsdiagram för Strava. Fördelningen är ett **donutdiagram (tårtdiagram)** med en förklaring för mån–sön. Som standard ligger det till vänster om **Pass per vecka** (halvbredd), på raden under **Månatlig** / **Årlig** statistik. Anpassa instrumentpanelen kan flytta vilket som helst av korten.

## Vad som räknas

- **Pass** (standard) — en kalenderdag med minst en matchande bestigning (samma idé som [Pass per vecka](/docs/sessions-per-week))
- **Bestigningar** — varje matchande tick den veckodagen

Veckodag hämtas från bestigningens `YYYY-MM-DD`-datum i UTC — rader i loggboken är datumstämplade utan klockslag.

## Filter

- **Alla tider** / **Senaste 12 veckorna** — inkluderande 84-dagarsintervall som slutar idag för det korta intervallet
- **Pass** / **Bestigningar** — vad tårtbitens storlek innebär
- **Alla** / **Sport** / **Trad** / **Bouldering** — stilknapparna använder samma disciplinfärger som resten av appen och matchar loggbokens stilfilter (klättrad stil **eller** ledstil). Topprep och andra stilar visas endast under **Alla**.

Valen sparas i webbläsaren (`cs_weekday_range`, `cs_weekday_metric`, `cs_weekday_style`).

## Mest aktiva dag

Mitten av donutdiagrammet och rubrikraden anger den veckodag som har högst värde för det aktuella mätvärdet (vid oavgjort avgör det andra mätvärdet). Den veckodagens tårtbit och förklaringsrad framhävs. **Visa veckodagsvärden** under diagrammet listar exakta pass, bestigningar och andel för skärmläsare och tangentbordsanvändare.
