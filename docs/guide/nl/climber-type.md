# Klimmerstype

Het dashboard geeft je een **klimmerstype**, zoals _Sportklimmer_ of _Rotsklimmer_. Het staat bovenaan het dashboard en op de kaart "Klimmerstype".

## Hoe dit wordt bepaald

1. **Eerst theCrag, zolang elk ticktype wordt meegeteld.** Als er op je theCrag-account een klimmerstype is ingesteld (gesynchroniseerd via de API), gebruikt Crag Stats dit zoals het is. Zodra je een ticktype in Instellingen instelt op _Alleen projecten & doelen_ of _Verbergen_, wordt het label in plaats daarvan herberekend op basis van je meegetelde beklimmingen. Zo zorgen projectpogingen er niet voor dat je in de verkeerde discipline blijft steken.
2. **Anders uit je logboek.** Elke meegetelde beklimming telt mee voor de bijbehorende discipline (materiaalstijl): Sport, Trad, Boulder, Toprope, Alpien, Aid, Deep-water solo enzovoort. Standaard tellen pogingen ook mee, maar je kunt [meegetelde ticktypes](/docs/tick-types) aanpassen in Instellingen om te voorkomen dat projectpogingen (zoals het uitwerken van boulders) je klimmerstype vertekenen.
3. **De 40%-regel.** Als één enkele discipline **minstens 40%** uitmaakt van al je meegetelde beklimmingen, _en_ die discipline is **Sport, Trad of Boulder**, dan ben je een "Sportklimmer", "Tradklimmer" of "Boulderklimmer".
4. **Al het andere** is een **Rotsklimmer**. Dat geldt wanneer geen enkele discipline 40% bereikt, of wanneer het grootste aandeel bijvoorbeeld Toprope is.

De gekleurde balk op de kaart toont het aandeel van elke discipline, met dezelfde kleuren als overal elders: Sport blauw, Trad oranje en Boulder rood.

## Waarom 40%?

De meeste klimmers combineren verschillende disciplines. Een drempelwaarde die ruim onder de 50% ligt, legt nog steeds een duidelijke voorkeur vast (bijvoorbeeld 47% sport, 24% boulder en 24% trad) zonder een allrounder in één enkel hokje te duwen. Klimmers bij wie de tijd vrij gelijkmatig verdeeld is, blijven "Rotsklimmer".

## Dit aanpassen

- Stel een klimmerstype in op je theCrag-profiel en synchroniseer,
- pas je meegetelde ticktypes aan in Instellingen als projectpogingen het aandeel van je disciplines vertekenen, of
- log meer beklimmingen in de stijl waarmee je je identificeert. Het label wordt bijgewerkt zodra de pagina opnieuw wordt geladen.
