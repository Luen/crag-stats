# Visningsinställningar

**Inställningar → Visning och synlighet** anger hur datum och måttenheter visas på hela webbplatsen. Valen gäller för alla besökare, inte bara ägarens webbläsare, och de träder i kraft vid nästa sidladdning.

## Datumformat

| Alternativ     | Exempel     |
| -------------- | ----------- |
| **Auto**       | 27 okt 2026 |
| **DD/MM/YYYY** | 27/10/2026  |
| **MM/DD/YYYY** | 10/27/2026  |
| **YYYY-MM-DD** | 2026-10-27  |

**Auto** följer webbplatsens visningsspråk (`DISPLAY_LOCALE`), så att det ser naturligt ut för de flesta besökare utan extra konfiguration.

Formatet ändrar synliga kalenderdagar på översikten, i loggboken, på vädersidorna, för märken, mål, milstolpar och i diagram. Filterlänkar, `datetime`-attribut, diagramdata och URL-parametrar behåller sina ISO `YYYY-MM-DD`-värden, så att en delad länk alltid pekar på samma dag.

## Måttenheter

Varje mått har en egen inställning, så du kan kombinera fritt:

| Mått           | Alternativ                    |
| -------------- | ----------------------------- |
| **Höjd**       | Meter (m), fot (ft)           |
| **Distans**    | Kilometer (km), miles (mi)    |
| **Temperatur** | Celsius (°C), Fahrenheit (°F) |
| **Vind**       | km/h, mph                     |
| **Nederbörd**  | Millimeter (mm), tum (in)     |

Förinställningarna anger alla fem på en gång:

- **Metrisk**: meter, kilometer, Celsius, km/h och millimeter.
- **Imperial (USA)**: fot, miles, Fahrenheit, mph och tum.
- **UK (blandat)**: meter, miles, Celsius, mph och millimeter.

Förinställningar är bara en genväg: ändrar du en enskild enhet efteråt får du en anpassad kombination, och formuläret under Inställningar visar vilka värden som sparas.

## Vad som förblir metriskt

Databasen lagrar alltid höjd i meter, distans i kilometer, temperatur i °C, vind i km/h och nederbörd i millimeter. Konvertering sker först när en sida renderas, så att byta enheter skriver aldrig om din loggbok, dina mål eller importer.

- **CSV-export** behåller sina kanoniska metriska kolumner.
- **Tröskelvärden för märken** (höjdgränser, värme, frost, regn, vind och så vidare) definieras metriskt. Endast formuleringen konverteras, till exempel visas **Heat Wave** som "35°C or hotter" i metriska enheter och "95°F or hotter" i Fahrenheit. Samma bestigningar ger samma märken oavsett vilket.
- **Väderfilter** som loggbokens filter för värme, frost, regn, snö och vind behåller sina metriska tröskelvärden.
- **Konverteringar avrundas** för visning, så ett värde som visas i fot, miles eller tum är ungefärligt snarare än en separat lagrad mätning.

## Tillfälliga överstyrningar

Översikten stöder `?units=metric`, `?units=imperial` eller `?units=uk` för att förhandsgranska en förinställning utan att spara den. Individuella parametrar åsidosätter ett mått i taget: `unitHeight`, `unitDistance`, `unitTemp`, `unitWind` och `unitPrecip` (till exempel `?unitTemp=fahrenheit&unitWind=mph`). Dessa gäller endast för den sidladdningen och ändrar inte Inställningar.

## Var inställningarna visas

Val av datum och enheter slår igenom på översikten, i loggboken, aktivitetskalendern, träningsbelastningen, på vädersidorna, för sektorer, på klätterkartan, för mål, märken, milstolpar, inbäddningskort och offline-ögonblicksbilden. Graderingssystem är separata: se [Grader](/docs/grades).
