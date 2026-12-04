# Partner

Sidan **Partner** (och kortet på översikten) rankar personer som taggats i din loggboks fält `with` / partners. Klicka på ett namn för att öppna loggboken med en exakt partner-matchning.

## Mätvärden (`/partners`)

Använd växlingsknappen längst upp till höger:

- **Bestigningar** (standard) — varje loggad bestigning där den partnern nämns
- **Pass** — unika kalenderdagar med minst en delad bestigning (samma ”pass = dag”-idé som i [Pass per vecka](/docs/sessions-per-week); ogiltiga platshållare som `2018-00-00` hoppas över, precis som på Veckodag)
- **Områden** — unika klippor som klättrats med den partnern, med användning av cachade områdes-ID:n från leverantören när de finns tillgängliga. Namnändringar behåller en identitet, och klippor med samma namn men olika ID:n hålls åtskilda. Utan ett ID matchas namn utan hänsyn till gemener och versaler; tomma namn och ”Unknown” hoppas över. En rad med enbart namn slås ihop med ett känt ID endast när det namnet mappar till exakt ett ID

Ditt val sparas i webbläsaren (`cs_partners_metric`).

## Anteckningar

- Användarnamn normaliseras (inledande `@` tas bort); samma person med olika stora och små bokstäver delar samma stapel.
- Flerreplängdsdagar med många registreringar blåser upp **Bestigningar** mer än **Pass**.
- Någon du bara klättrar med på en enda klippa rankas lägre under **Områden** än en resande partner med färre registreringar.

Förhandsvisningen på översikten och den fullständiga sidan använder samma loggade bestigningar, inklusive äldre bestigningar vars ledpost saknas. Saknade leduppgifter raderar inte partnerbestigningar eller giltiga passdagar; de bidrar inte till något område om klippa saknas. Annan ledbaserad statistik på översikten kräver fortfarande en ledpost.

Kortet på översikten delar ditt valda mätvärde med den här sidan och visar de sju främsta partnerna för det mätvärdet. Klicka på dess Partner-rubrik för att se hela listan.

Utmärkelser, hårdaste bestigningar, anmärkningsvärda bestigningar, senaste aktiviteter och ledspecifika grad-/FA-milstolpar visar också registrerade sällskap. Tillskrivningen följer den valda bestigningen, inte varje repetition av leden. Kort på lednivå för utveckling/community och aggregerade milstolpar härleder inte sällskap. Namn avdubbleras oavsett gemener och versaler; saknade namn utelämnas och behandlas aldrig som bevis på soloklättring.
