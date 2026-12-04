# Ticktyper

En **ticktyp** registrerar _hur_ du klättrade något, inte bara om du nådde toppen. En onsight är värd mer än en rödpunkt på samma led. Det är därför theCrag (och Crag Stats) håller dem isär.

I tabellerna nedan innebär **Send** att Crag Stats räknar ticken som en framgångsrik (ren) bestigning, till exempel i "framgångsrika bestigningar", send-frekvenser och pyramider. **Attempt** innebär att det loggas som ett försök: det visas som grått i diagram, räknas fortfarande som klättervolym och kan markera en led som ett projekt.

<!-- component:tick-types -->

## Hur ticks används här

- **Pyramider och diagram** färgsätter varje ticktyp konsekvent: onsight grön, flash gul, rödpunkt röd, pinkpoint rosa, send/ren blå, försök grå.
- **CPR** förskjuter varje tick med en gradjustering (en onsight räknas som svårare än en rödpunkt); se [CPR](/docs/cpr).
- **Projekt** är leder med försök men ännu inget send. En led du sände på första försöket (onsight eller flash) blir aldrig ett projekt.
- **Träningsbelastning** räknar försök som 0,8× ett send, eftersom att inarbeta en led fortfarande är hårt arbete; se [Träningsbelastning](/docs/training-load).

## Inräknade ticktyper i analyserna

På theCrag loggas försök utan send (som `Working`, `Attempt`, `Hang dog` eller `Retreat`) som bestigningar. Om du loggar många inarbetningsförsök när du projekterar kan inräkningen av varje försök i översikten snedvrida ditt totala antal bestigningar, stilfördelning och klättertyp.

Under **Inställningar → Visning och synlighet → Inräknade ticktyper** kan du konfigurera hur varje ticktyp hanteras i Crag Stats:

- **Aktivera (Räkna överallt):** Inkluderas i huvudbestigningar, uppdelning per disciplin, klippor och sektorer, pyramider, karttotaler, Eddington-tal, ledrepetitioner, klätterprofilens axlar, aktivites-heatmaps, träningsbelastning, badges, projekt och mål.
- **Endast projekt och mål (Exkludera från totaler):** Exkluderas från huvudbestigningar, fördelning per disciplin, klippor, sektorer, pyramider, karttotaler, Eddington-tal, ledrepetitioner och klätterprofilens axlar, men räknas fortfarande gentemot projektdetektering, sessionsaktivitet (heatmap, sviter, sessioner per vecka och veckodagsdiagram), utmattning i träningsbelastning, badges och gradmål.
- **Dölj (Exkludera helt):** Exkluderas i alla analyser, projekt, mål och badges.

Loggboken bevarar och visar alltid alla dina loggade bestigningar med fullständig filtrering, oavsett denna inställning. För information om vilka badges som följer varje val, se [Badges](/docs/badges).

När en konfigurerad ticktyp exkluderar några av dina loggade bestigningar, beräknar översikten också om de profilsiffror som normalt kommer från theCrag (utomhus- och inomhusbestigningar, tickade leder, total höjd och klättertyp) utifrån dina inräknade bestigningar, så att varje total på sidan beskriver samma uppsättning ticks. Rensa konfigurationen med förinställningen **Alla loggade ticks** för att återgå till theCrags egna totaler.

## Källa

Definitionerna är parafraserade från theCrags artikel om [Ticktyper](https://www.thecrag.com/en/article/ticktypes). Alla ticktyper gäller inte för alla säkringsstilar.
