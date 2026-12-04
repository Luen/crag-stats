# Bästa månader

Kortet **Bästa månader** jämför [theCrags säsongsdata](https://www.thecrag.com/article/Seasonality) för de klippor du klättrar mest på med **när du faktiskt klättrar där**.

## Var datan kommer ifrån

theCrag lagrar en **säsongskurva med 12 värden** per led (ett värde per kalendermånad). Crag Stats cachar den på varje led vid den valfria importen av leddata (`ROUTE_DATA_IMPORT`, avstängd som standard). Innan en led har hämtats minst en gång finns det ingen säsongsdata att visa.

## Hur vi sammanställer den

För varje klippa i din loggbok:

1. **Din volym** — räkna dina bestigningar per kalendermånad (alla år sammanslagna).
2. **theCrags säsongsdata** — för varje led du har tickat på den klippan tas den cachade 12-månaderskurvan och viktas efter **hur många gånger du har klättrat den leden**. Leder med fler av dina ticks påverkar klippans genomsnitt mer.

Vi visar upp till **sex** klippor rangordnade efter ditt totala antal bestigningar där, men bara klippor där minst en klättrad led har cachad säsongsdata.

## Så läser du diagrammet

- **Orange staplar** — viktat säsongsgenomsnitt (högre = mer populärt på theCrag den månaden).
- **Grå staplar** — dina bestigningar den månaden på den klippan.

När de grå staplarna har sin topp under andra månader än det orange fältet kanske du klättrar utanför högsäsong — eller så är ditt underlag litet.

## Uppdatera säsongsdata

Kör **Synka** från Inställningar. När import av leddata är aktiverad fylls säsongsdata på i bakgrunden (hastighetsbegränsad, upp till 100 leder per körning).

Sidan Sektorer kan också visa [vädret under dina cachade besöksdagar](/docs/weather). Det beskriver förhållandena under dina loggade dagar, separat från ledernas säsongsdata som används här.

## Sök efter månad

Öppna [Säsongssökning](/seasonality) från kortet Bästa månader för att bläddra bland alla klippor och leder i din synkade loggbok som har cachad månadsdata. Välj en månad (som standard den aktuella månaden i din visningstidszon), sök på namn på klippa, område eller led och växla mellan **Klippor** och **Leder**. Sökningar, månadsval, sortering och sidor sparas i webbadressen så att du kan bokmärka eller dela dem. Välj **Visa leder** för att begränsa till en klippa, eller **Sök i alla klippor** för att lämna det urvalet.

Resultaten rangordnas efter den valda månadens värde dividerat med det högsta värdet i resultatets årskurva. Till exempel visar ett värde på 5 med en årlig topp på 10 **50 % av årlig topp**. Vid lika värde avgör namnet; du kan också sortera efter namn. Det finns ingen fast gräns för vad som räknas som ”i säsong”. En kurva med bara nollor har **Ingen säsongssignal** och sorteras efter kurvor med en positiv topp. Månadsraden och den expanderbara värdetabellen visar alla tolv månader.

Klippkurvor använder samma bestigningsviktade genomsnitt som översikten: leder med fler av dina loggade bestigningar har större påverkan; saknade ledkurvor ingår inte i genomsnittet. Att söka på ett lednamn kan hitta dess klippa, men ändrar inte klippans fullständiga kurva. Klippor hålls åtskilda med leverantörens områdes-ID där det finns tillgängligt. Varje klippa visar hur många av dess loggade leder som har data; sidan visar också täckningen bland matchande leder. Saknade eller felformaterade kurvor förblir okända och utelämnas från rangordnade resultat.

Ledresultat länkar till alla dina loggboksinlägg för just den leden och till dess förarsida på theCrag. Webbläsarens bakåtknapp tar dig tillbaka till sökningen. Sökningen läser bara från den lokala cachen och utlöser ingen hämtning från leverantören och söker inte heller igenom hela theCrags katalog. Aktivera den valfria importen av leddata och synka för att bygga upp täckningen.

Säsongsdata beskriver **communityns klättringsmönster**, inte väderprognoser eller uppmätta förhållanden under dina loggade besök. Se [Väder](/docs/weather) för dessa observationer från besöksdagar.
