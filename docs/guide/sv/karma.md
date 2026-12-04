# Karma

theCrag delar ut **Karma** för bidrag till klätterregistret — att logga bestigningar och redigera förardata. Se [Karma på theCrag](https://www.thecrag.com/article/cragkarma).

## Vad Crag Stats kan visa

Kontoobjektet i supporter-API:et för **loggbok** innehåller **inte** din personliga totala karma eller en uppdelning mellan bestigningar och redigeringar. Områdesslutpunkterna `/karma` är topplistor över bidragsgivare för en klippa, inte en ersättning för din kontopoäng.

Tills theCrag exponerar personlig karma (eller avtalad åtkomst) är kortet på översikten endast en **uppskattning av bestigningsdelen**:

| Källa                                                      | Poäng                                                                                |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Logga bestigning                                           | **1** en gång per led (nod), i enlighet med theCrags regel om en gång per bidragstyp |
| Redigeringar av förare (beskrivningar, topon, historik, …) | **Ej tillgänglig** — kan inte återskapas från loggbokscachen                         |

När ditt synkroniserade konto innehåller `routesTicked` och den siffran är minst lika stor som den lokala ledcachen använder kortet den för det totala antalet bestigningar (det motsvarar ”routes you’ve logged” på theCrag). Annars räknar det unika leder i din lokala SQLite-cache.

Rutan **lokalt loggade leder** visar alltid antalet unika leder som är kopplade till dina cachade bestigningar, även när uppskattningen av bestigningar använder kontots högre räknare. Upprepade tick räknas en gång; ledmetadata utan bestigning räknas inte.

## Vad det inte är

- Inte en exakt kopia av poängen på din theCrag-profil.
- Riktig karma ligger i en **granskningskö** i ungefär en vecka innan den hamnar på ditt konto.
- Att radera eller redigera bestigningar, privata konton och historiska importer kan göra att lokala antal och theCrag hamnar ur synk.
- Vi hittar **inte** på redigeringspoäng utifrån FA-markeringar eller erkännanden som ledbyggare — dessa aktiviteter kan ge karma på theCrag, men poängreglerna är en per nod och bidragstyp och vi har inte din redigeringshistorik.

## När detta kan förbättras

Om theCrag lägger till karma (eller totaler för bestigningar/redigeringar) i loggbokskontots payload eller i en dokumenterad klättrarslutpunkt som vi kan synkronisera säkert, kan Crag Stats ersätta uppskattningen med de riktiga siffrorna och fylla i rutan för redigeringar.
