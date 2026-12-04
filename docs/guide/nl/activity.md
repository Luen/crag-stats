# Activiteit

De kaarten **Maandelijkse statistieken** en **Jaarlijkse statistieken** op het dashboard vatten het volume in één oogopslag samen. **Activiteit** (`/activity`) is de detailpagina voor wanneer je meer wilt dan enkel de grafieken: een volledige tabel per maand (beklimmingen, sends, hoogte, stijlmix) and de jaarlijkse vergelijking op jaarbasis.

## Wat er telt

- **Beklimmingen** — elke gelogde tick die dag/maand/jaar (inclusief pogingen).
- **Sends** — ticks die als send geclassificeerd zijn (zie [Tick-types](/docs/tick-types)).
- **Hoogte** — meters van beklimming of routehoogte indien aanwezig.
- **Stijlen** — Sport / Trad / Boulder op basis van materiaalstijl; al het andere wordt samengevoegd onder **Overige** in de tabel.

Links van de maand openen het logboek voor die kalendermaand. Links van het jaar (op de jaarlijkse kaart/tabel) openen `/logbook?year=`.

## Waarom een aparte pagina

Enkel dezelfde twee grafieken herhalen zou zorgen voor overbodige vulling in de zijbalk. Activiteit verdient zijn eigen route door de **maandelijkse overzichtstabel** te bevatten en YoY-verschillen gemakkelijk scanbaar te maken — dezelfde standaard die gesteld werd om verder te gaan dan magere kaarten.

## Reeksen

De kaart Streaks toont je huidige dag-, week- en maandstreaks naast je allerlangste
**dagstreak** aller tijden (vier tegels met statistieken). De start- en einddatum van de langste reeks
staan onder de tegels. Wanneer er even lange records bestaan, wordt de vroegste periode getoond.
Eén enkele klimdag toont één datum; een lege geschiedenis heeft geen recorddatums.

De voettekst toont ook je laatste klimdag, hoeveel volledige dagen er sindsdien
zijn verstreken wanneer de huidige dagstreak onderbroken is, en **actieve dagen** over je gehele levensduur
(unieke klimdagen). Dagen zijn gebaseerd op geldige ingevoerde beklimmingsdatums; pogingen en
sends, indoor en outdoor, tellen evenzwaar mee, en meerdere beklimmingen op één dag tellen
één keer. Zie [Badges](/docs/badges) voor de mijlpalen van 7, 10 en 30 dagen.

De huidige dagstreak eindigt vandaag, of gisteren als je vandaag nog niet hebt geklommen.
Vergelijkingen op basis van kalenderdagen gebruiken UTC, zodat de tijdzone van de server en overgangen naar de zomertijd
geen gelogde dag kunnen verschuiven. Invoeren met een toekomstige datum verlengen de huidige streak niet.

Huidige week- en maandstreaks volgen dezelfde uitstelregel: tel opeenvolgende
periodes die eindigen in de huidige periode, of de direct voorafgaande als er
in deze periode nog niet geklommen is. Na een volledige lege week of maand staat die teller
op nul. Weken beginnen op maandag en kalendergrenzen gebruiken UTC, ook over
ISO-week 53 en het nieuwe jaar heen. Invoeren met een toekomstige datum tellen niet mee voor deze tellers.

## Recente activiteiten

Het dashboard toont de meest recente **klimdag** eerst. Binnen elke dag komt de meest recent **gelogde** beklimming eerst,
waarbij de tijdstempel van aanmaak van de provider wordt gebruikt.
De getoonde datum blijft de klimdatum: het vandaag loggen van een oudere beklimming
plaatst deze niet boven beklimmingen van een latere klimdag. De logvolgorde dient als benadering voor de
klimvolgorde wanneer je beklimmingen opeenvolgend invoert, en is geen vastgelegd tijdstip van beklimming.

Invoeren zonder of met ongeldige logtijden komen na getimede invoeren op dezelfde dag.
Bij gelijke of onbeschikbare logtijden wordt het opgeslagen beklimmings-ID gebruikt, de nieuwste eerst, om de
volgorde stabiel te houden. Tijdstempels voor bewerken/synchroniseren worden niet gebruikt als log-aanmaaktijden.

Recente activiteiten tonen ook dezelfde klimstijl-badges als het logboek: routediscipline, een andere vastgelegde zekeringstijl voor beklimmingen indien van toepassing, en expliciete solo-varianten zoals Lead solo of Top-rope solo. Het ontbreken van klimpartners houdt nooit in dat het om een solo gaat.
