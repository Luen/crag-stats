# Ledpopularitet

Kortet **Ledpopularitet** använder community-statistik som theCrag sparar i cache för varje led: **antal bestigningar**, **popularitet** och **relativ popularitet** (0–100). Crag Stats sparar dessa när import av leddatan körs (`ROUTE_DATA_IMPORT=true` på servern, följt av omstart och synk).

## Vältrampat kontra bortom allfarvägarna

För varje bestigning där det finns popularitetsdata jämför vi **relativ popularitet** om sådan finns, annars **global popularitet**:

| Kategori                 | Regel         |
| ------------------------ | ------------- |
| **Vältrampat**           | Poäng ≥ 50    |
| **Bortom allfarvägarna** | Poäng &lt; 50 |

Kortet visar vilken **andel av dessa ticks** som hamnar i varje kategori. Bestigningar på leder utan cachad statistik räknas inte med i procentsatserna.

## Dolda pärlor

**Dolda pärlor** är **sänd** på leder som både är uppskattade (`qualityScore` ≥ 70, minst ★★★ eller ett starkt kvalitetsomdöme på ditt tick) och lugna (communityns **antal bestigningar** ≤ 100 och en popularitetspoäng &lt; 50). Upp till tre olika leder listas, rangordnade efter kvalitet.

## Loggbok

Sortera efter **Pop.** för att ordna ticks efter ledens popularitet (högst först som standard). Rader utan cachad statistik sorteras längst ner.

## Källa

Siffrorna kommer från theCrags led-API (`show=info`). De speglar hela communityn, inte bara din loggbok.

Popularitet använder relativ popularitet när den finns tillgänglig, annars global popularitet. Communityns antal bestigningar visas separat och jämförs aldrig numeriskt med popularitetspoäng.

För att hålla communityns totala antal bestigningar, popularitet och betyg uppdaterade kan serverägaren sätta `ROUTE_DATA_REFRESH_DAYS` till ett heltal dagar från 30 till 3650 (t.ex. rekommenderas `90`, eller `180` för ungefär ett halvår), med `ROUTE_DATA_IMPORT=true`. Dessa är rullande dagsintervall. Efter lyckade loggbokssynkningar prioriteras nya leder, och därefter uppdateras de äldsta inaktuella hämtningarna inom samma gräns på 100 leder och samma hastighetsbegränsning. En eftersläpning kan ta flera synkningar att beta av. Odefinierat, `0`, under 30 eller över 3650 behåller standardinställningen att hämta cachen en gång; **Uppdatera alla** förblir tillgängligt under Inställningar.
