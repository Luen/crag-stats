# Märken

De flesta märken firar klättermilstolpar: ditt första pass eller din första bestigning, totalt antal bestigningar, grader och mer. Dessa använder datumen för de aktuella klättringarna i din loggbok. Att importera en äldre klättring kan därför flytta en klättermilstolpe bakåt i tiden.

**Första stegen** firar att du har fört in din loggbok i Crag Stats. Dess datum är den första lyckade importen eller synkroniseringen som innehåller minst en bestigning, och antalet sparas med den importen. Senare synkroniseringar och importerade äldre klättringar flyttar inte datumet. Det har ingen länk till en enskild klättring. Importtidsstämplar använder webbplatsens visningstidszon.

Om en äldre databas saknar sparat importdatum kommer nästa lyckade import som inte är tom att ange det. Befintliga sparade datum bevaras.

Att rensa lokal data återställer denna milstolpe tillsammans med loggboken; nästa lyckade import som inte är tom startar en ny.

## Ordning

Intjänade märken listas efter den klättring som gav dem, med den senaste först. Kortet på översiktssidan visar de åtta senaste. Märken som tjänats in samma dag behåller sin ordning i galleriet. Första stegen och uppskattningarna av andra klättrares bestigningar är inte knutna till en klättring, så de kommer efter alla märken med klätterdatum.

## Räknade ticktyper

Inställningen **Räknade ticktyper** under Inställningar → Visning och synlighet avgör vilka av dina loggade bestigningar som varje märke följer. Se [Ticktyper](/docs/tick-types) för själva inställningen.

- Ticktyper som är inställda på **Endast projekt och mål** exkluderas från huvudantalet bestigningar och översiktssummor, men de ger ändå märken: **Envishet lönar sig**, sviter av dagar i följd, **Multipitchdag**, **Resevecka**, höjdmilstolparna och andra aktivitetsmärken fortsätter alla att räkna dem. Höjdmilstolparna fortsätter därför att växa av arbetsförsök även om ditt totala antal bestigningar hålls nere.
- Ticktyper som är inställda på **Dölj** ger ingenting: de bestigningarna utesluts från både märken och all annan statistik.

Skillnaden är avsiktlig. Huvudsummorna filtrerar vad du klarar, medan märken beskriver vad du har gjort — ett arbetsförsök är fortfarande en dag på klippan och räknas fortfarande mot de märken som firar det. Om ett märke du förväntar dig inte har dykt upp, kontrollera om dess ticktyp är dold snarare än bara borträknad från summorna.

## Klättrad sträcka

Höjdmärken räknar den totala höjden av dina loggade klättringar: 1, 5, 10, 20, 50, 100 och 150 km. Varje märke dateras med den klättring som tar din löpande totalsumma förbi gränsen. **250 m-dag** summerar i stället den klättrade höjden under en enskild kalenderdag.

Märkesgränserna definieras i metriska enheter och ändras aldrig med inställningen för visningsenheter. Endast texten konverteras: med brittiska/amerikanska enheter valda visas **1 km klättrat** i miles och **250 m-dag** i fot. Samma klättringar ger exakt samma märken i båda enhetssystemen. Se [Visningsinställningar](/docs/display-settings).

## Väder

**Värmebölja**, **Minusgrader**, **Regndag**, **Klättring i snö**, **Bortblåst**, **Strålande sol**, **Klibbigt**, **Stormbestigning** och **Fyra årstider** kräver den valfria utomhusvädercachen (`WEATHER_IMPORT`). Se [Väder](/docs/weather). Tills de dagarna har hämtats förblir märkena låsta. **Stormbestigning** kräver en lyckad bestigning under en dag med kraftigt regn; enbart försök räknas inte.

## Nästan där

På den fullständiga sidan **[Märken](/badges)** listar **Nästan där** upp till tre låsta märken som är närmast att slutföras. Endast **räknebara** gränsvärden kvalificerar sig (totalt antal bestigningar, höjd, bestigningar inom gradspann, antal FA/FFA, skruvade leder och liknande). Engångsmärken som helgdagar, väderdagar eller Första stegen är uteslutna. Framstegen rangordnas efter procent av målet (begränsat under 100 % tills det är intjänat) och därefter efter lägre målvärde vid oavgjord procent. Märkeskortet på översiktssidan visar fortfarande bara nyligen intjänade märken.

## Partners, multipitch och resor

Dessa fyra märken använder fält som redan finns i din loggbok och dateras av den klättring som fullbordar dem:

| Märke                  | Regel                                                                                                                                                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Trång standplats**   | En bestigning anger 3 eller fler olika partners (namn matchas utan hänsyn till skiftläge).                                                                                                                                                  |
| **Multipitchdag**      | Du klarar 3 eller fler repor på en kalenderdag: repintervaller och listor expanderas och dedupliceras per led/dag. Loggar för hela leder och enskilda repor dubbelräknas inte. När cachade API-reptickar finns räknas endast klarade repor. |
| **Resevecka**          | Du loggar klättringar på 4 olika utomhusklippor inom valfria 7 dagar i följd. Klättergym och okända klippor räknas inte.                                                                                                                    |
| **Envishet lönar sig** | Du klarar en led för första gången efter att ha loggat den på 4 eller fler olika dagar (inklusive försök). Att repetera en led du redan klarat räknas inte.                                                                                 |

De är engångsmärken, så de visas inte under **Nästan där**.

## Repetitioner och nya leder

Dessa märken delar reglerna med kortet [Repetitioner mot nya leder](/docs/repeats). Leder matchas via sitt theCrag-led-ID, försök räknas, och varje märke dateras av den klättring som fullbordar det.

| Märke                 | Regel                                                                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Utforskare**        | Bestigningar loggade på 50 olika leder.                                                                                                        |
| **Vandrare**          | Bestigningar loggade på 100 olika leder.                                                                                                       |
| **Ledsamlare**        | Bestigningar loggade på 250 olika leder.                                                                                                       |
| **Förarutforskare**   | Bestigningar loggade på 500 olika leder.                                                                                                       |
| **Gammal trotjänare** | En led klättrad på 10 olika dagar. Flera bestigningar på samma dag räknas som en.                                                              |
| **Hemmaplan**         | 25 repetitionsbestigningar (vilken dag som helst efter en leds första loggade dag) på leder vid en och samma klippa. Första besök räknas inte. |

Alla sex är räknebara, så de kan visas under **Nästan där**.

## Sommarsolvägg

Logga en utomhusklättring på en ekvatorvänd led under lokal meteorologisk sommar: N/NO/NV under december–februari på södra halvklotet, eller S/SO/SV under juni–augusti på norra halvklotet. Denna restriktiva version omfattar absoluta latituder från 25° upp till (men exklusive) 60°. Försök räknas som loggade klättringar, precis som med väderdagsmärken. Märket låses upp en gång på den tidigaste kvalificerande dagen och har ingen räknare för Nästan där.

Använd ledens egna sol-/väderstreckstaggar först. När den saknar egna exponeringstaggar kan taggar som ärvts från dess **närmaste överordnade enhet** (till exempel dess sektor, klippa eller boulderblock) fylla i. Den cachade taggens käll-ID måste matcha exakt den överordnade enheten. Taggar från högre överordnade nivåer, okända källor och breda geografiska områden fyller aldrig i. En leds egna exponeringstaggar har prioritet även när den överordnade enheten anger något annat; okända eller motstridiga ledriktningar utlöser inte någon reservhämtning från överordnad enhet.

På den valda nivån kan **Sol hela dagen** kvalificera sig utan en angiven väderstrecksriktning. **Alltid i skugga** förhindrar märket. Annars måste väggen vara vänd mot ekvatorn enligt beskrivningen ovan; soltaggar som endast anger morgon/middag/eftermiddag kvalificerar sig inte på egen hand. Det krävs inte att både sol- och väderstreckstaggar finns samtidigt.

Inomhusklättringar, ogiltiga datum, tropiska platser eller platser på hög latitud, äldre punkter med okänd precision och ungefärliga positioner via närliggande orter kvalificerar sig inte. Uppgraderingar av cachad data återställer ursprung för led/närmaste överordnad/högre nivåer utan en ny synkronisering eller extern begäran.

Detta registrerar leverantörsbeskriven exponering plus en säsongsbaserad heuristik. Den fastställer inte vilken tid på dagen du klättrade, verkligt solsken, skugga från överhäng eller klipptemperatur, och kräver ingen Open-Meteo-cache. Det separata värmemärket beskriver cachad hög lufttemperatur. Minimerade verkliga API-taggfixturer och deras ursprung finns dokumenterade i kodarkivet.

## Greenpoint

**Greenpoint** är ett engångsmärke för att ha ledklättrat en bultad sportled på egna trad-säkringar. Det låses upp första gången du antingen:

- loggar en theCrag-tick av typen **Green point**, **Green point onsight** eller **Green point flash** som räknas som en lyckad bestigning, eller
- klarar en led listad som **Sport** med din bestigning registrerad som **Trad**, genom en ren led-tick (onsight, flash, red point, pink point, ground-up red point eller Lead).

Allmänna Tick/Send/Clean-registreringar, försök, topprep och andreman räknas inte för det andra alternativet, eftersom de inte visar att du ledde på egna säkringar. Precis som märkena ovan visas det inte under **Nästan där**. Se theCrags [ticktyper](https://www.thecrag.com/en/article/ticktypes) för hur Green point-tickar definieras.

## Första repsolobestigningarna

**Första led-repsolo** låses upp vid din första lyckade bestigning som uttryckligen loggats som Lead solo. **Första topprepssolo** låses upp separat vid din första lyckade bestigning med Roped Solo / Top rope solo. Var och en länkar till den tidigaste kvalificerande klättringen, där bestignings-ID används för att skilja klättringar från samma dag åt, och inget av dem visas under Nästan där.

Klassificeringen matchar kortet Soloklättring. [Leverantörens API](https://www.thecrag.com/en/article/api) dokumenterar `leadsolo` och `ropedsolo`; visningsetiketter och deras varianter av skiftläge/mellanslag/avgränsare känns igen utan att den ursprungliga ticktexten ändras. En uppgradering av cachad data reparerar gamla slutförandeflaggor endast när den lagrade leverantörsdatan bekräftar samma uttryckliga solometod. Leddisciplin och bestigningsstil förblir separata.

Försök, hangdogs, reträtter, frisolo, deep water solo, aidsolo, vanliga topprepsbestigningar och poster med okänt slutförande kvalificerar sig inte. En bestigning som uttryckligen registrerats som Boulder eller Second motsäger också båda repsolometoderna och kan inte låsa upp dessa märken. Enbart avsaknad av klätterpartners bevisar inte soloklättring. Dessa milstolpar gäller både inomhus- och utomhusklättring och kräver varken koordinater eller väderimporter.

## Sviter av dagar i följd

**7-dagarssvit**, **10-dagarssvit** och **30-dagarssvit** firar att du har loggat minst en klättring varje kalenderdag i följd. Försök räknas, och både inomhus- och utomhusklättringar räknas, vilket matchar kortet Sviter. Flera bestigningar på en dag räknas en gång; saknade eller ogiltiga datum räknas inte som en dag. Klätterdatum, inte loggningstider, avgör sviten utan att deras skrivna datum flyttas mellan tidszoner.

Varje märke dateras till den tidigaste dag då gränsvärdet nåddes. Att ta en paus raderar inte en milstolpe i din registrerade historik. Dessa är engångsmärken och visas inte under Nästan där.

## Vem du klättrade med

Intjänade märken med en kvalificerande klättring visar dess registrerade klätterpartners. ”Partners på denna bestigning” avser endast den länkade klättringen, inklusive märken som tjänats in över flera repor, dagar eller leder. Det är inte en lista över alla som bidragit till hela prestationen. Saknade namn innebär inte en solobestigning.
