# Badges

De meeste badges vieren klimmijlpalen: je eerste sessie of send, totale aantallen beklimmingen, graden en meer. Deze gebruiken de datums van de relevante beklimmingen in je logboek. Het importeren van een oudere beklimming kan een klimmijlpaal dus naar een vroegere datum verschuiven.

**First Moves** viert het importeren van je logboek in Crag Stats. De datum ervan is de eerste succesvolle import of synchronisatie met ten minste één beklimming, en het aantal wordt opgeslagen bij die import. Laters synchronisaties en geïmporteerde oudere beklimmingen verschuiven deze niet. Het heeft geen link met een individuele beklimming. Tijdstempels van de import gebruiken de weergegeven tijdzone van de site.

Als een oudere database geen opgeslagen importdatum heeft, levert de volgende succesvolle niet-lege import deze aan. Bestaande opgeslagen datums blijven behouden.

Het wissen van lokale gegevens reset deze mijlpaal samen met het logboek; de volgende succesvolle niet-lege import start een nieuwe.

## Volgorde

Behaalde badges worden opgelijst volgens de beklimming waarmee ze verdiend zijn, met de meest recente eerst. De dashboardkaart toont de laatste acht. Badges die op dezelfde dag zijn behaald, behouden hun galerijvolgorde. First Moves en de schattingen voor communitybeklimmingen zijn niet gekoppeld aan een beklimming, dus ze komen na elke badge met een klimdatum.

## Meegetelde tick-types

De instelling **Meegetelde tick-types** in Instellingen → Weergave & zichtbaarheid bepaalt welke van je gelogde beklimmingen door elke badge worden gevolgd. Zie [Tick-types](/docs/tick-types) voor de instelling zelf.

- Tick-types die zijn ingesteld op **Alleen projecten & doelen** vallen buiten de algemene beklimmingen en dashboardtotalen, maar ze leveren nog steeds badges op: **Persistence Pays**, de opeenvolgende-dagen-streaks, **Multipitch Day**, **Travel Week**, de hoogtemijlpalen en andere activiteitsbadges blijven ze allemaal meetellen. Hoogtemijlpalen blijven daarom groeien door werkpogingen, zelfs als je totale aantal beklimmingen laag blijft.
- Tick-types die zijn ingesteld op **Verbergen** leveren niets op: die beklimmingen worden zowel uitgesloten van badges als van alle andere analyses.

Het onderscheid is bewust gemaakt. Algemene totalen filteren wat je topt, terwijl badges beschrijven wat je hebt gedaan — een werkpoging is nog steeds een dag op de rotsen, en telt nog steeds mee voor de badges die dat vieren. Als een badge die je verwacht niet is verschenen, controleer dan of het tick-type verborgen is in plaats van louter buiten de totalen gehouden.

## Geklommen afstand

Hoogtebadges tellen de totale hoogte van je gelogde beklimmingen: 1, 5, 10, 20, 50, 100 en 150 km. Elke badge krijgt de datum van de beklimming waarmee je lopende totaal de kaap rondt. **250m Day** telt in de plaats daarvan de geklommen hoogte op een enkele kalenderdag op.

Badge-drempels zijn gedefinieerd in het metrieke stelsel en veranderen nooit met de instelling voor weergave-eenheden. Alleen de formulering verandert: wanneer imperiale eenheden zijn geselecteerd, wordt **1 km geklommen** weergegeven in mijlen en **250m Day** in voet. Dezelfde beklimmingen leveren in beide eenhedenstelsels exact dezelfde badges op. Zie [Weergave-instellingen](/docs/display-settings).

## Weer

**Heat Wave**, **Freeze Frame**, **Rain Check**, **Climbing in the Snow**, **Blown Away**, **Bluebird**, **Sticky**, **Storm Send** en **Four Seasons** hebben de optionele outdoor weercache (`WEATHER_IMPORT`) nodig. Zie [Weer](/docs/weather). Zolang die dagen niet zijn opgehaald, blijven de badges vergrendeld. **Storm Send** vereist een succesvolle send op een dag met hevige regen; pogingen alleen tellen niet mee.

## Bijna daar

Op de volledige pagina **[Badges](/badges)** geeft **Bijna daar** maximaal drie vergrendelde badges weer die het dichtst bij voltooiing zijn. Alleen **telbare** drempels komen in aanmerking (totalen van beklimmingen, hoogte, sends per graadklasse, aantallen FA/FFA, gebouwde routes en dergelijke). Eenmalige badges zoals vakantiedagen, weerdagen of First Moves zijn uitgesloten. Voortgang wordt gerangschikt op het percentage van het doel (geplafonneerd onder 100% totdat het behaald is), en vervolgens op kleinere doelen bij een gelijke stand in percentages. De badgekaart op het dashboard toont nog steeds alleen recent behaalde badges.

## Klimpartners, multipitch en reizen

Deze vier badges gebruiken velden die al in je logboek staan en krijgen de datum van de beklimming die ze voltooit:

| Badge                | Regel                                                                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Crowded Belay**    | Eén beklimming vermeldt 3 of meer verschillende partners (geen onderscheid tussen hoofd- en kleine letters bij namen).                                                                                                                                                               |
| **Multipitch Day**   | Je topt 3 of meer lengtes op één kalenderdag: lengtereeksen en -lijsten worden uitgebreid en ontdubbeld per route/dag. Logs van volledige routes en afzonderlijke lengtes worden niet dubbel geteld. Wanneer er gecachte API pitch-ticks bestaan, tellen alleen getopte lengtes mee. |
| **Travel Week**      | Je logt beklimmingen op 4 verschillende outdoor massieven binnen een periode van 7 opeenvolgende dagen. Klimzalen en onbekende massieven tellen niet mee.                                                                                                                            |
| **Persistence Pays** | Je topt een route voor de eerste keer nadat je deze op 4 of meer verschillende dagen hebt gelogd (pogingen inbegrepen). Het herhalen van een route die je al getopt hebt, telt niet mee.                                                                                             |

Het zijn eenmalige badges, dus verschijnen ze niet in **Bijna daar**.

## Herhalingen en nieuwe routes

Deze badges delen de regels van de kaart [Herhalingen vs. nieuwe routes](/docs/repeats). Routes worden gekoppeld op basis van hun theCrag-route-ID, pogingen tellen mee, en elke badge krijgt de datum van de beklimming die deze voltooit.

| Badge                  | Regel                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Explorer**           | Beklimmingen gelogd op 50 verschillende routes.                                                                                        |
| **Wanderer**           | Beklimmingen gelogd op 100 verschillende routes.                                                                                       |
| **Route Collector**    | Beklimmingen gelogd op 250 verschillende routes.                                                                                       |
| **Guidebook Explorer** | Beklimmingen gelogd op 500 verschillende routes.                                                                                       |
| **Old Faithful**       | Eén route geklommen op 10 verschillende dagen. Meerdere beklimmingen op één dag tellen als één.                                        |
| **Home Turf**          | 25 herhalingsbeklimmingen (elke dag na de eerste gelogde dag van een route) op routes op één massief. Eerste bezoeken tellen niet mee. |

Alle zes zijn telbaar, dus kunnen ze verschijnen in **Bijna daar**.

## Summer Sun Face

Log een outdoorbeklimming op een route die naar de evenaar is gericht tijdens de lokale meteorologische zomer: N/NO/NW van december tot februari op het zuidelijk halfrond, of Z/ZO/ZW van juni tot augustus op het noordelijk halfrond. Deze conservatieve versie omvat absolute breedtegraden van 25° tot (maar niet inclusief) 60°. Pogingen tellen als gelogde beklimmingen, net zoals bij weerdag-badges. De badge wordt eenmalig ontgrendeld op de vroegste dag die in aanmerking komt en heeft geen teller voor Bijna daar.

Gebruik eerst de eigen zon-/expositietags van de route. Wanneer de route zelf geen expositietags heeft, kunnen overgeërfde tags van het **direct bovenliggende niveau** (bijvoorbeeld de sector, rotswand of boulder) deze aanvullen. De bron-ID van de gecachte tag moet exact overeenkomen met dat bovenliggende niveau. Tags van hogere niveaus, onbekende bronnen en brede geografische gebieden worden nooit gebruikt om aan te vullen. De eigen expositietags van een route hebben prioriteit, zelfs als het bovenliggende niveau iets anders vermeldt; onbekende of strijdige routerichtingen leiden niet tot een terugval op het bovenliggende niveau.

Op het gekozen niveau kan **All day sun** in aanmerking komen zonder een oriëntatierichting. **Always shady** voorkomt de toekenning. Anders moet de expositie naar de evenaar gericht zijn zoals hierboven beschreven; tags voor alleen ochtend-/middag-/namiddagzon komen op zichzelf niet in aanmerking. Het is niet vereist dat zowel zon- als expositietags samen aanwezig zijn.

Indoorbeklimmingen, ongeldige datums, tropische locaties of locaties op hoge breedtegraden, verouderde punten met onbekende precisie en benaderingen van nabijgelegen steden komen niet in aanmerking. Upgrades van gecachte gegevens herstellen de herkomst van route/bovenliggend niveau/hogere niveaus zonder een nieuwe synchronisatie of extern verzoek.

Dit legt de door de provider beschreven expositie plus een seizoensgebonden heuristiek vast. Het stelt niet vast op welk tijdstip je hebt geklommen, wat de daadwerkelijke zonneschijn, de schaduw van overhangen of de rotstemperatuur was, en vereist geen Open-Meteo-cache. De afzonderlijke hitte-badge beschrijft gecachte hoge luchttemperaturen. Geminimaliseerde echte API-tagfixtures en hun herkomst zijn gedocumenteerd in de repository.

## Greenpoint

**Greenpoint** is een eenmalige badge voor het voorklimmen van een behaakte sportroute op je eigen trad-materiaal. Deze wordt de eerste keer ontgrendeld wanneer je:

- een theCrag **Green point**-, **Green point onsight**- of **Green point flash**-tick logt die telt als een send, of
- een route getopt hebt die vermeld staat als **Sport** waarbij je beklimming is geregistreerd als **Trad**, met een cleane voorklimtick (onsight, flash, red point, pink point, ground-up red point of Lead).

Generieke Tick/Send/Clean-invoeren, pogingen, top-rope en naklimmen tellen niet mee voor het tweede pad, omdat ze niet aantonen dat je hebt voorgeklommen op mobiele zekeringen. Net als de bovenstaande badges verschijnt deze niet in **Bijna daar**. Zie de [tick-types](https://www.thecrag.com/en/article/ticktypes) van theCrag voor informatie over hoe Green point-ticks gedefinieerd zijn.

## Eerste rope-solo-beklimmingen

**First Lead Rope Solo** wordt ontgrendeld bij je eerste succesvolle beklimming die expliciet is gelogd als Lead solo. **First Top-Rope Solo** wordt afzonderlijk ontgrendeld bij je eerste succesvolle beklimming als Roped Solo / Top rope solo. Elk verwijst naar de vroegste beklimming die in aanmerking komt, waarbij de beklimmings-ID wordt gebruikt om een gelijke stand op dezelfde dag te doorbreken, en geen van beide verschijnt in Bijna daar.

De classificatie komt overeen met de kaart Solo-klimmen. De [provider-API](https://www.thecrag.com/en/article/api) documenteert `leadsolo` en `ropedsolo`; weergegeven labels en hun varianten qua hoofdletters/spatiering/scheidingstekens worden herkend zonder de oorspronkelijke tick-tekst te wijzigen. Een upgrade van gecachte gegevens herstelt oude voltooiingsvlaggen alleen wanneer de opgeslagen provider-payload dezelfde expliciete solo-methode bevestigt. Routediscipline en beklimmingsstijl blijven gescheiden.

Pogingen, hangdogs, retreats, free solo's, deep-water solo's, aid solo's, gewone top-rope-beklimmingen en invoeren met een onbekende voltooiing komen niet in aanmerking. Een beklimming die expliciet is geregistreerd als Boulder of Second spreekt eveneens een van de rope-solo-methoden tegen en kan deze badges niet ontgrendelen. Het ontbreken van partners alleen volstaat niet om te concluderen dat er solo geklommen is. Deze mijlpalen zijn van toepassing op indoor- en outdoorbeklimmingen en hebben noch coördinaten noch weerimports nodig.

## Opeenvolgende-dagen-streaks

**7-Day Streak**, **10-Day Streak** en **30-Day Streak** vieren het loggen van ten minste één beklimming op elke opeenvolgende kalenderdag. Pogingen tellen mee, en zowel indoor- als outdoorbeklimmingen tellen mee, overeenkomstig de kaart Streaks. Meerdere beklimmingen op één dag tellen als één; ontbrekende of ongeldige datums gelden niet als een dag. Klimdatums, niet het tijdstip van loggen, bepalen de streak zonder dat de geschreven datums tussen tijdzones worden verschoven.

Elke badge krijgt de datum van de vroegste dag waarop de drempel werd bereikt. Een pauze nemen wist een mijlpaal in je vastgelegde geschiedenis niet uit. Dit zijn eenmalige toegekende badges en ze verschijnen niet in Bijna daar.

## Met wie je hebt geklommen

Behaalde badges met een kwalificerende beklimming tonen de geregistreerde klimpartners. “Partners bij deze beklimming” verwijst alleen naar de gekoppelde beklimming, inclusief badges die zijn behaald over meerdere lengtes, dagen of routes. Het is geen lijst van iedereen die heeft bijgedragen aan de gehele prestatie. Ontbrekende namen houden geen solo-beklimming in.
