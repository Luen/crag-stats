# CPR (Climber Performance Rating)

**CPR** is de beoordeling van je klimniveau op theCrag. Crag Stats toont een CPR-tijdlijn voor **sport**, **trad** en **boulder** afzonderlijk, net als theCrag, omdat de drie disciplines heel anders worden gewaardeerd.

## Hoe theCrag CPR berekent

theCrag heeft CPR opgebouwd op basis van een statistische analyse van ongeveer een miljoen ticks. De belangrijkste principes:

- **Elke graad is ongeveer 5× moeilijker dan de graad eronder** (machtsfactor _P_ = 5 op de Ewbank-schaal). Elke unieke route die je hebt geklommen, voegt ongeveer _P_ tot de macht van haar graad toe aan een totaal. Het totaal wordt weer omgezet in een graad met een logaritme met grondtal 5. Dus vijf beklimmingen van een bepaalde graad zijn ongeveer evenveel waard als één beklimming van de volgende graad.
- **Tick-verschuivingen.** Hoe je geklommen hebt, maakt uit. Ticks worden voorafgaand aan de scoreberekening verschoven met een graad-offset. Sportklimmers klimmen bijvoorbeeld ongeveer **2.1 graden** moeilijker in redpoint dan in onsight, en bij trad is een pinkpoint ongeveer **0.8 graden** gemakkelijker dan een redpoint. Offsets worden afzonderlijk berekend voor sport, trad en boulder.
- **Een graad bevestigen.** Eén tick op een nieuwe graad kan een zachte route of een gelukstreffer zijn. Je _graad_ stijgt pas na ongeveer **drie** ticks op die graad, maar elke beklimming draagt nog steeds bij aan de beoordeling.
- **Afname.** Als je stopt met klimmen, daalt CPR met ongeveer **0.7 Ewbank-graden per jaar** (ongeveer driekwart graad).
- **Herhalingen** van een route tellen slechts één keer mee (de beste tick), en de toegewezen graad van de route wordt gebruikt in plaats van je persoonlijke mening.

theCrag houdt zowel een afgenomen als een niet-afgenomen beoordeling bij voor sport, trad en boulder.

## Waar Crag Stats het vandaan haalt

- **Van de API van theCrag (voorkeur).** Wanneer je synchroniseert met een supporter API-sleutel, kan elke beklimming de eigen CPR-waarden van theCrag bevatten. Als genoeg van je beklimmingen in een discipline die hebben (ten minste 3, en ten minste 20% van de beklimmingen in die discipline), gebruikt de tijdlijn **de afgenomen CPR van theCrag**, aangeduid als _theCrag CPR_.
- **Benaderingsmodel (fallback).** Anders berekent Crag Stats zijn eigen CPR, aangeduid als _Approx._ Het gebruikt dezelfde principes: _P_ = 5, de beste tick per route, tick-verschuivingen en een afname van 0.7 graden/jaar. De tick-verschuivingen zijn schattingen, bijvoorbeeld sport onsight +2.1, flash +1.4, redpoint 0, pinkpoint −0.5, pogingen −3. **Het is geen kopie van de eigen implementatie van theCrag**, dus verwacht kleine verschillen.

## De tijdlijn lezen

- Elke **kolom** is één kwartaal van een jaar.
- **Candles** tonen het bereik van de graden die je in dat kwartaal hebt geklommen met elk tick-type. Net als op theCrag staat de zuiverste tick bovenaan: onsight groen, flash geel, redpoint rood, pinkpoint roze, send/clean blauw, pogingen grijs.
- De **zwarte lijn** is je CPR doorheen de tijd. Een ring markeert je **piek**, en een leeg bolletje je **huidige** beoordeling.
- De **gekleurde achtergrond** toont de graad-categorieën (Beginner → Elite) op hun werkelijke graadgrenzen.
- **Balken** eronder tonen hoeveel beklimmingen je dat kwartaal hebt gelogd. Klik er op een om die beklimmingen in het logboek te openen.
- Een **gestippelde scheidingslijn** met **⋯** op de tijdas geeft een onderbreking aan van meer dan één kwartaal.
- **Lege kwartalen tonen** geeft elk kwartaal een eigen kolom tussen je eerste en laatste gelogde kwartaal. Kwartalen zonder beklimmingen blijven leeg en **onderbreken de zwarte lijn**, zodat een lange rustperiode niet langer overkomt als gestage vooruitgang. De grafiek scrolt zijwaarts wanneer de extra kolommen meer ruimte nodig hebben. Laat dit uitgevinkt om de compacte weergave te behouden, waarbij alleen kwartalen met beklimmingen een kolom krijgen.

theCrag merkt op dat een **grijze top** boven de lijn (mislukte pogingen op een hogere graad) vaak net voor een sprong naar een hogere graad komt.

## Bronnen

- theCrag: [Climber Performance Rating (CPR)](https://www.thecrag.com/en/article/cpr)
- theCrag: [CPR-tijdlijn uitgelegd](https://www.thecrag.com/en/article/cprtimeline)
