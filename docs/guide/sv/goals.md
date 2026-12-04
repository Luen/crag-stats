# Mål

Mål omvandlar ett uppsatt mål i din loggbok på theCrag till en förloppsindikator på översikten och sidan **Mål**. Höjd- och klätterdagsmål fylls på linjärt. **Gradmål** använder en ungefärlig modell för **pyramidberedskap** så att det inte längre ser ut som att du nästan är klar bara för att du ligger en grad under målet.

## Måltyper

| Typ                   | Vad ”klar” innebär                                 | Förloppsindikator                    |
| --------------------- | -------------------------------------------------- | ------------------------------------ |
| **Grad i år**         | En sänd på eller över målpoängen under målåret     | Pyramidberedskap (nedan)             |
| **Höjd i år**         | Klättrade meter under det året                     | Linjär: meter ÷ mål                  |
| **Dagar denna månad** | Unika klätterdagar under innevarande kalendermånad | Linjär: dagar ÷ mål                  |
| **Anpassat**          | Du markerar det som klart                          | Manuell (ingen automatisk ifyllning) |

Platsomfång (utomhus / inomhus / alla) filtrerar vilka bestigningar som räknas. Gradmål är som standard inställda på **utomhus**.

Höjdmål **lagrar alltid meter**. Formuläret för att skapa mål frågar efter målet i din valda höjdenhet (meter eller fot) och omvandlar fot innan det sparas, och etiketterna för framsteg och mål följer också den enheten. Om du byter enhet senare uppdateras målets etikett utan att det lagrade målvärdet ändras. Se [Visningsinställningar](/docs/display-settings).

Gradmål behåller sin skala för **Leder** eller **Boulder**. Mål- och framstegsetiketter följer motsvarande graderingssystem i Inställningar; att byta visningssystem ändrar inte målet eller procentsatsen. Titlar för föreslagna mål följer också Inställningar, medan egna titlar behålls som de skrevs in. I ett måls **Gradinställningar** kan du välja dess skala och om en automatisk titel ska användas.

Om det står **Gradskala krävs** på ett mål är dess framsteg otillgängliga tills ägaren väljer **Leder** eller **Boulder**. Titeln och det sparade målet bevaras; en titel som nämner en grad avgör inte dess skala.

## Gradberedskap

Ett gradmål kräver en **sänd ≥ målet** (kanonisk poäng, vanligtvis Ewbank för leder eller V-skala för boulder) under målåret. Stapeln är **inte** `bästa sänd ÷ mål` – det fick 22→23 att se ut som ~96 % när du fortfarande behövde en sänd på 23.

I stället tittar modellen på hur välbyggd din pyramid är under målet **N**, och därefter hur mycket du har jobbat nära det:

1. **Klart (100 %)** när din bästa kvalificerande sänd redan är ≥ N.
2. **Bas** när du har en sänd på N−1 (~35 %) eller bara på N−2 (~10 %).
3. **Pyramidfyllnad** från unika leder med en sänd i de nivåerna – ett riktvärde på omkring **2 leder på N−1** och **4 på N−2** (upp till cirka +20 % respektive +25 %).
4. **Försöksfyllnad** från arbetande ticks (ej sända) med effektiv poäng **≥ N−1** – upp till cirka +20 %, med ett **horisontanpassat** riktvärde så att kortsiktiga projekt rör sig snabbare per försök än långsiktiga.
5. **Tak på 94 % för basmodellen.** Det första kvalificerande passet sätter basnivån; varje ytterligare unik klätterdag med arbetande ticks på ≥ N−1 ger en beredskapspoäng, upp till 99 %. Endast en kvalificerande sänd når 100 %. Flera leder eller försök samma dag ger ett pass; saknade, ogiltiga och framtida datum ger inga. Passberäkningen följer målåret och platsen, och ändrar inte kvoterna för höjd- eller klätterdagsmål.

Underlag för sänd använder samma års- och platsfilter som slutförande: **effektiv grad** (svåraste klättrade replängd på flerlängdsled) och **unika leder** per pyramidnivå (upprepade sänd på samma led räknas en gång). Försök räknar varje kvalificerande arbetande tick (upprepningar på samma led flyttar ändå stapeln framåt).

Framstegsraden visar din bästa sänd, antalet leder på N−1 / N−2, försöksunderlag när det finns och en kort hint om tidshorisont:

| Avstånd till mål           | Hint        | Riktvärde för försök (≈ fylla försöksdelen) |
| -------------------------- | ----------- | ------------------------------------------- |
| 1 grad                     | Kortsiktigt | ~15 försök                                  |
| 2 grader                   | Medellångt  | ~35 försök                                  |
| Större gap / ingen sänd än | Långsiktigt | ~75 försök                                  |

## Föreslagen nästa grad

På sidan **Mål**, när du har utomhussänd under de senaste **två åren**, kan Crag Stats ge ett mjukt förslag: ta din svåraste utomhussänd (led och/eller boulder, hålls åtskilda) och sikta på **nästa gradsteg** i år (V5 → V6, 25 → 26). Förslag sparar aldrig ett mål förrän du klickar på **Lägg till mål**. Om du redan följer det utomhusmålet för året står det **Följs redan** på brickan.

## Vad du ser

- **Översikt**, kortet ”Aktiva mål”: upp till ett fåtal pågående mål med samma procentsatser och etiketter.
- Sidan **Mål**: valfria förslagsbrickor för nästa grad, fullständiga listor över Aktiva / Uppnådda, skapa/redigera och samma beredskapstext för gradmål.

## Förbehåll

- **Ungefärligt.** Pyramidens riktvärden är en tumregel för träning, inte en förutsägelse om att du kommer att sända N.
- **Poäng i samma system.** Stödnivåerna är poängintervallen [N−1, N) och [N−2, N−1), så sänd med delgrader under ett mål bidrar ändå till det. Poängen använder målets kanoniska poäng; blandade graderingssystem konverteras inte inuti stapeln.
- **Skala, år och plats.** Underlag för leder och V-skala blandas aldrig. Äldre ticks utanför målåret, eller från fel plats, bidrar inte till beredskapen. V-graderad DWS och highballs räknas till bouldermål, baserat på graderingssystemet snarare än säkringsstilen.
- **Försök är ungefärliga.** Vi ser bara loggade icke-sända försök med en grad på ≥ N−1 – inte varje försök på ett ograderat projekt.
- **Anpassade mål** fylls aldrig i automatiskt från loggboken.

Höjd- och dagsmål förblir enkla linjära kvoter så att en halvfärdig kilometer eller månad fortfarande visas som halvvägs.
