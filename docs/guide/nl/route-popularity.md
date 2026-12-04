# Routepopulariteit

De kaart **Routepopulariteit** gebruikt communitystatistieken die theCrag voor elke route in de cache opslaat: **aantal beklimmingen**, **populariteit** en **relatieve populariteit** (0–100). Crag Stats slaat deze op wanneer de import van routedata wordt uitgevoerd (`ROUTE_DATA_IMPORT=true` op de server, daarna herstarten en synchroniseren).

## Gebaande paden vs. buiten de gebaande paden

Voor elke beklimming waarvoor populariteitsgegevens bestaan, vergelijken we de **relatieve populariteit** indien aanwezig, en anders de **globale populariteit**:

| Categorie                    | Regel         |
| ---------------------------- | ------------- |
| **Gebaande paden**           | Score ≥ 50    |
| **Buiten de gebaande paden** | Score &lt; 50 |

De kaart toont welk **aandeel van die ticks** in elke categorie valt. Beklimmingen van routes zonder opgeslagen statistieken in de cache worden uitgesloten van de percentages.

## Verborgen parels

**Verborgen parels** zijn **sends** op routes die zowel goed gewaardeerd zijn (`qualityScore` ≥ 70, of ten minste ★★★, of een sterk kwaliteitslabel op je tick) als rustig (community **aantal beklimmingen** ≤ 100 en populariteitsscore &lt; 50). Er worden maximaal drie verschillende routes weergegeven, gerangschikt op kwaliteit.

## Logboek

Sorteer op **Pop.** om ticks te ordenen op routepopulariteit (standaard hoogste eerst). Rijen zonder statistieken in de cache worden onderaan gesorteerd.

## Bron

Cijfers komen van de route-API van theCrag (`show=info`). Ze weerspiegelen de hele community, niet alleen je logboek.

Populariteit gebruikt relatieve populariteit indien beschikbaar, en daarna globale populariteit. Het aantal beklimmingen van de community wordt afzonderlijk getoond en wordt nooit numeriek vergeleken met populariteitsscores.

Om de beklimmingstotalen, populariteit en waarderingen van de community actueel te houden, kan de servereigenaar `ROUTE_DATA_REFRESH_DAYS` instellen op een geheel aantal dagen van 30 tot en met 3650 (bijv. `90` aanbevolen, of `180` voor ongeveer een half jaar), met `ROUTE_DATA_IMPORT=true`. Dit zijn voortschrijdende dagintervallen. Na succesvolle logboeksynchronisaties krijgen nieuwe routes prioriteit, waarna de oudste verouderde gegevens worden vernieuwd binnen dezelfde limiet van 100 routes en hetzelfde tempo. Een achterstand kan meerdere synchronisaties in beslag nemen. Niet ingesteld, `0`, onder 30 of boven 3650 behoudt de standaard eenmalige cache; **Alles vernieuwen** blijft beschikbaar in de Instellingen.
