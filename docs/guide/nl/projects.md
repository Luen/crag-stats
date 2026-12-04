# Projecten

Crag Stats geeft outdoorroutes weer als **open projecten** na pogingen zonder top op **minstens twee afzonderlijke klimdagen** in het logboek. Meerdere pogingen op één enkele dag volstaan niet om een open project aan te maken. Open projecten verdwijnen na een jaar zonder activiteit.

Een **voltooid project** is een route die is getopt na werk over minstens twee dagen, of na **minstens twee mislukte pogingen op de topdag** (drie of meer pogingen inclusief de top). Pogingen kunnen afzonderlijke logboekinvoer zijn of worden geregistreerd in het aantal pogingen van de top. Afzonderlijke invoer en het aantal pogingen bij de top worden niet bij elkaar opgeteld, om te vermijden dat dezelfde pogingen dubbel worden geteld. Tops in de eerste poging en één mislukte poging gevolgd door een top op dezelfde dag worden niet als projecten beschouwd. Enkel het werk tot aan de eerste top telt; latere herhalingen maken van een eerdere top geen project. Ontbrekende of ongeldige datums leggen geen sessies vast. Voltooide projecten verschijnen op de plank **Recent getopt** voor de afgelopen zes kalendermanden.

Wanneer zowel een poging als de eerste top een tijdstempel bevatten, worden pogingen na die top uitgesloten van de classificatie. Invoer met enkel een datum op de topdag wordt behandeld als voorbereidend werk, omdat de volgorde binnen de dag onbekend is. Wanneer meerdere tops op dezelfde datum geen bruikbare tijdstippen hebben, gebruiken ze hun opgeslagen beklimmingsvolgorde, zodat een latere herhaling de eerst geregistreerde top niet vervangt. Sessietotalen op kaarten en het dashboard gebruiken dezelfde geldige kalenderdagen als de classifier.

**Recent getopt** omvat de afgelopen zes kalendermanden in UTC, inclusief de grens-dag voor tops met enkel een datum. Op het einde van de maand wordt de grens begrensd op de laatste geldige dag (31 oktober kijkt terug naar 30 april). Toekomstige datums worden uitgesloten. Tops met tijdstempel behouden de referentieklok aan de grens. Het dashboard gebruikt hetzelfde venster wanneer het vrije projectslots opvult met recente tops.

## Je eigen projecten kiezen

De eigenaar ziet compacte projectpills naast de FA/FFA-knoppen in het logboek en op projectkaarten/details:

- **Markeren als project** selecteert een gelogde outdoorroute, zelfs na slechts één sessie of een jaar zonder activiteit.
- **Geen project** / **Project demarkeren** verwijdert het uit Projecten, het dashboard en het aantal actieve projecten totdat de eigenaar het opnieuw markeert of de detectie herstelt.
- **Automatisch gebruiken** verwijdert de handmatige keuze en herstelt de bovenstaande regels.

Elke pill slaat rechtstreeks op. Logboekpills houden je op dezelfde gefilterde pagina; projectkaart-/detailpills keren terug naar de projectenlijst. De tag Project / Geen project toont een handmatige keuze zonder afhankelijk te zijn van kleur.

Selecties zijn lokale metadata en overleven synchronisaties, cache-rebuilds en zelfs het stroomopwaarts verwijderen en later terugkeren van een route. Ze veranderen het logboek van theCrag of de openbare Project-vlag niet. Alleen een echte gelogde top maakt een geselecteerd project getopt. Geselecteerde tops buiten het venster van zes maanden verschijnen onder **Eerder geselecteerde tops** in plaats van Recent getopt. Instellingen → Wissen verwijdert selecties. Bezoekers kunnen de resulterende projecten lezen, maar kunnen de keuzes niet wijzigen. Indoor- en niet-gelogde routes kunnen niet handmatig worden opgenomen.

## Projectdetails, progressie en schattingen

Klik op een projectnaam op de pagina Projecten of het dashboard om de detailpagina te openen. Het toont de route, openbare klimgidsfragmenten indien gecached, de gedateerde sessieprogressie en eerdere pogingen/tops (inclusief labels van geklommen lengtes). De onderste link opent elke logboekinvoer voor exact die route, inclusief oudere herhalingen. Privé-klimnotities blijven in het logboek onder de bestaande zichtbaarheidsinstelling voor de eigenaar alleen.

De balk **geschatte paraatheid** volgt de benadering van doelenparaatheid: hij meet ondersteunend bewijs, niet een percentage van een graad of de waarschijnlijkheid van toppen. Alleen een gelogde top op deze route maakt de balk compleet. Een andere route van dezelfde graad kan dat niet. Eerdere sessies gebruiken alleen bewijs dat beschikbaar was tot op die klimdag, zodat een latere top hun paraatheid niet herschrijft.

Voor elke referentiedag gebruikt het model de voorafgaande 365 dagen (inclusief die dag) aan outdoor tops in dezelfde discipline en graadschaal, gebruikmakend van effectief geklommen graden. Ondersteunende piramideaantallen gebruiken unieke routes; herhalingen vullen de piramide niet opnieuw. De doelroute is uitgesloten van ondersteunend bewijs.

- Beste recente top op/boven doel: 60 punten; één stap eronder: 35; twee stappen eronder: 10; anders nul.
- Twee unieke routes één stap eronder leveren samen 20 punten op, en vier twee stappen eronder leveren samen 25 punten op.
- Mislukte pogingen op het doel leveren samen maximaal 15 punten op, tegen een indicatief doel van 15, 35 of 75 pogingen. De horizon is **Kortetermijn** wanneer het verschil met je recente beste maximaal één stap is, **Middellang** voor twee, anders **Langetermijn** (ook wanneer er geen recente top bekend is).
- Het basismodel heeft een maximum van 94% en krijgt vervolgens één punt per extra geldige klimdag op deze route (de eerste dag bepaalt de basislijn), tot maximaal 99% totdat dit project een gelogde top heeft. Onbekende graden hebben geen schatting. Nul- en negatieve graden in de V-schaal worden ondersteund en worden nooit gemengd met routegraden.

Oefening kan deze balk verhogen zonder te bewijzen dat een specifieke pas is opgelost. Graden en gelogde inspanning kunnen geen beta, condities, blessures of zelfvertrouwen onthullen, dus dit is een verklaarbare heuristiek, geen wetenschappelijk gevalideerd model.

**Geschat resterend werk** vergelijkt je geschiedenis van voltooide outdoorprojecten in dezelfde discipline en schaal, binnen één numerieke graadstap. Tops in de eerste poging vallen niet binnen dit cohort; tops van gedeeltelijke lengtes onder de routegraad vervangen de tops van de volledige route niet. Voor elke metriek afzonderlijk moeten minstens drie voltooide projecten meer sessies/pogingen hebben gekost dan je tot nu toe hebt gelogd. Het weergegeven bereik is de middelste helft (25ste–75ste percentiel, met gebruik van de insluitende waargenomen rangen) van die totalen minus je gelogde werk; resterende pogingen omvatten de uiteindelijke top. Wanneer je die geschiedenis overschrijdt of er te weinig vergelijkingen zijn, wordt de schatting ingehouden in plaats van een willekeurige deadline te verzinnen. Cohorten omvatten alle geregistreerde jaren, terwijl paraatheid recente tops gebruikt.

Deze schattingen beschrijven uitsluitend voltooide projecten: projecten zonder top en niet-gelogde pogingen ontbreken, en niveau verandert in de loop der tijd. Het zijn ruwe persoonlijke vergelijkingen, geen gegarandeerde resterende inspanning. Sessietotalen tellen geldige geschreven kalenderdagen. Ontbrekende, ongeldige en toekomstige datums worden in de geschiedenis vermeld, maar uitgesloten van progressie/schattingen. Pogingsaantallen bij de topinvoer omvatten de succesvolle poging en kunnen overlappen met afzonderlijke mislukkingsinvoer; samenvattingen gebruiken het grotere mislukkingstotaal in plaats van beide op te tellen. Een latere herhaling blijft zichtbaar zonder te veranderen welke top het project het eerst heeft voltooid.

## Nieuwe route?

Wanneer een project **geen graad** heeft op theCrag (of letterlijk de graad “Project” / “Proj” heeft), tonen kaarten een badge **Nieuwe route?** — meestal een nieuwe lijn die je aan het behaken bent of nog aan het uitwerken bent. Dezelfde badge verschijnt ook bij **brede voorlopige bereiken** zoals `21-23` of `V1-3`, wat vaak betekent dat de graad nog wordt bepaald. Aangrenzende halve graden zoals `V1/2` blijven gewone gepubliceerde graden en krijgen de badge niet. De graadchip toont nog steeds het verwerkte middelpunt wanneer dat bestaat; alleen de badge verandert. Een definitieve theCrag **Project**-vlag (uit de route-info-import) toont in plaats daarvan de afzonderlijke Project-badge.

## Klimgidstekst op projectkaarten

Wanneer **routedata-import** openbare klimgidsgegevens voor een route heeft gecached, kunnen projectkaarten het volgende tonen:

- Een kort fragment uit de **beschrijving**
- Een **toegankelijkheidswaarschuwing** wanneer de klimgids toegankelijkheidsproblemen vermeldt (bijvoorbeeld gesloten of getolereerde klimgebieden)

Die tekst is afkomstig van de openbare routepagina's van theCrag (`beta`-velden zoals Description en Access issues). Het zijn **niet** je privé-logboeknotities.

### Privacy

- **Privé-klimnotities** (`ascents.comment`) blijven gescheiden. Ze verschijnen alleen in het logboek als je je daarvoor aanmeldt onder Instellingen, en nooit op projectkaarten of dashboardstatistieken.
- **Klimgids-beta** is openbare community-inhoud. Crag Stats slaat korte fragmenten op in `routes.beta_json` tijdens dezelfde opt-in route-import als FA-geschiedenis — nooit gemengd met notities.

### Licenties & naamsvermelding

theCrag-klimgidsinhoud kan gelicentieerd zijn onder voorwaarden zoals [Creative Commons BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). Routepagina's vermelden vaak bijdragers (bijvoorbeeld lokale clubs). Crag Stats toont alleen **korte fragmenten**, linkt terug naar de **routepagina op theCrag** en vermeldt de bron (CC BY-SA). Gebruik de link op de kaart voor de volledige beschrijving, ethiek, benadering en huidige toegankelijkheidsstatus.

Route-import staat **standaard uit** (`ROUTE_DATA_IMPORT`). Stel `ROUTE_DATA_IMPORT=true` in op de server en herstart als je klimgidsfragmenten en automatische FA-hints wilt; zie [Eerste beklimmingen](/docs/first-ascents) voor privacy- en tempobeperkingen.
