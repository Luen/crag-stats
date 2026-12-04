# Projekt

Crag Stats listar utomhusleder som **öppna projekt** efter icke-sända försök under **minst två separata klätterdagar** i loggboken. Flera försök under enbart en dag skapar inte ett öppet projekt. Öppna projekt försvinner efter ett år utan aktivitet.

Ett **slutfört projekt** är en led som sänts efter arbete över minst två dagar, eller efter **minst två misslyckade försök under sänddagen** (tre eller fler försök inklusive sändet). Försök kan vara separata logginlägg eller registreras i sändets antal försök. Separata inlägg och sändets försöksantal läggs inte ihop, för att undvika att samma försök räknas två gånger. Sänd på första försöket och ett misslyckat försök följt av ett sänd samma dag räknas inte som projekt. Endast arbete fram till det första sändet räknas; senare repetitioner gör inte ett tidigare sänd till ett projekt. Saknade eller ogiltiga datum räknas inte som sessioner. Slutförda projekt visas på hyllan **Nyligen sända** under de senaste sex kalendermånaderna.

När både ett försök och det första sändet har tidsstämplar exkluderas försök efter det sändet från klassificeringen. Inlägg med enbart datum på sänddagen behandlas som arbete som ledde fram till det, eftersom den inbördes ordningen under dagen är okänd. Flera sänd på samma datum utan användbara klockslag använder sin sparade bestigningsordning, så att en senare repetition inte ersätter det först registrerade sändet. Sessionssummor på kort och i översikten använder samma giltiga kalenderdagar som klassificeraren.

**Nyligen sända** omfattar de senaste sex kalendermånaderna i UTC, inklusive gränsdagen för sänd med enbart datum. Vid månadsslut justeras gränsen till den sista giltiga dagen (31 oktober blickar tillbaka till 30 april). Framtida datum exkluderas. Sänd med tidsstämpel bevarar referensklockan vid gränsen. Översikten använder samma tidsfönster när lediga projektplatser fylls med nyligen gjorda sänd.

## Välj dina egna projekt

Ägaren ser kompakta projektknappar bredvid FA/FFA-kontrollerna i loggboken och på projektkort/detaljer:

- **Markera projekt** väljer en loggad utomhusled även efter bara en session eller ett år utan aktivitet.
- **Inte ett projekt** / **Avmarkera projekt** tar bort den från Projekt, översikten och antalet aktiva projekt tills ägaren markerar den igen eller återställer identifieringen.
- **Använd automatisk** tar bort det manuella valet och återställer reglerna ovan.

Varje knapp sparar direkt. Knapparna i loggboken håller dig kvar på samma filtrerade sida; knapparna på projektkort/detaljsidor återgår till projektlistan. Taggen Projekt / Inte ett projekt visar ett manuellt val utan att förlita sig på färg.

Valen är lokala metadata och bevaras vid synkningar, cache-ombyggnader och till och med om en led tas bort uppströms och senare återkommer. De ändrar inte theCrags loggbok eller dess offentliga Project-flagga. Endast ett verkligt loggat sänd gör att ett valt projekt räknas som sänt. Valda sänd utanför sexmånadersfönstret visas under **Tidigare valda sänd** istället för Nyligen sända. Inställningar → Rensa tar bort valen. Besökare kan se de resulterande projekten men kan inte ändra valen. Inomhusleder och ologgade leder kan inte inkluderas manuellt.

## Projektdetaljer, progression och uppskattningar

Klicka på ett projektnamn på projektsidan eller i översikten för att öppna dess detaljsida. Den visar leden, offentliga förarutdrag när de är cachade, daterad sessionsprogression och tidigare försök/sänd (inklusive etiketter för klättrade replängder). Länken längst ner öppnar varje loggboksinlägg för just den leden, inklusive äldre repetitioner. Privata bestigningsanteckningar stannar i loggboken under den befintliga synlighetsinställningen som endast är synlig för ägaren.

Mätaren för **ungefärlig beredskap** följer målberedskapsmetoden: den mäter stödjande underlag, inte en procentandel av en grad eller sannolikheten att sända. Endast ett loggat sänd på den här leden fyller mätaren helt. En annan led i samma grad kan inte göra det. Tidigare sessioner använder endast underlag som fanns tillgängligt vid den klätterdagen, så ett senare sänd skriver inte om deras beredskap.

För varje referensdag använder modellen de föregående 365 dagarna (inklusive den dagen) av utomhussänd i samma disciplin och gradskala, baserat på faktiskt klättrade grader. Stödjande pyramidantal räknar unika leder; repetitioner fyller inte pyramiden igen. Målleden exkluderas från det stödjande underlaget.

- Bästa nyligen gjorda sänd på/över målet: 60 poäng; ett steg under: 35; två steg under: 10; annars noll.
- Två unika leder ett steg under ger sammanlagt 20 poäng, och fyra två steg under ger sammanlagt 25 poäng.
- Misslyckade försök på målet ger upp till 15 poäng, mot ett mjukt mål på 15, 35 eller 75 försök. Horisonten är **Kort sikt** när avståndet till ditt senaste bästa resultat är högst ett steg, **Medellång sikt** vid två steg, annars **Lång sikt** (även när inget nyligen gjort sänd är känt).
- Basmodellen har ett tak på 94 % och ökar sedan med en poäng per ytterligare giltig klätterdag på den här leden (den första dagen etablerar baslinjen), upp till 99 % tills projektet har ett loggat sänd. Okända grader får ingen uppskattning. Noll- och minusgrader på V-skalan stöds och blandas aldrig ihop med ledgrader.

Övning kan höja den här mätaren utan att bevisa att ett specifikt flytt är löst. Grader och loggad ansträngning kan inte avslöja beta, förhållanden, skador eller självförtroende, så detta är en förklarbar heuristik, inte en vetenskapligt validerad modell.

**Uppskattat återstående arbete** jämför din historik av slutförda utomhusprojekt i samma disciplin och skala, inom ett numeriskt gradsteg. Sänd på första försöket inkluderas inte i den här kohorten; delreplängdssänd under ledens grad ersätter inte sänd av hela leden. För varje mätvärde separat måste minst tre slutförda projekt ha krävt fler sessioner/försök än du har loggat hittills. Det visade intervallet är den mellersta hälften (25:e–75:e percentilen, med hjälp av inneslutande observerade rangordningar) av dessa summor minus ditt loggade arbete; återstående försök inkluderar det slutgiltiga sändet. När du överskrider den historiken eller när det finns för få jämförelser utelämnas uppskattningen hellre än att en godtycklig tidsgräns hittas på. Kohorter inkluderar alla registrerade år, medan beredskap använder nyligen gjorda sänd.

Dessa uppskattningar beskriver endast slutförda projekt: icke-sända projekt och ologgade försök saknas, och förmågan förändras över tid. De är grova personliga jämförelser, inte en garanterad återstående ansträngning. Sessionssummor räknar giltiga angivna kalenderdagar. Saknade, ogiltiga och framtida datum listas i historiken men exkluderas från progression/uppskattningar. Försöksantal i sändinlägg inkluderar det lyckade försöket och kan överlappa separata misslyckade inlägg; sammanfattningar använder det större antalet misslyckade försök istället för att addera båda. En senare repetition förblir synlig utan att ändra vilket sänd som först slutförde projektet.

## Ny led?

När ett projekt har **ingen grad** på theCrag (eller bokstavligen är graderat som ”Project” / ”Proj”) visar korten märket **Ny led?** — oftast en ny linje som du bultar eller fortfarande arbetar på. Samma märke visas också för **breda preliminära intervall** som `21-23` eller `V1-3`, vilket ofta innebär att graden fortfarande håller på att sättas. Närliggande halvgrader som `V1/2` förblir vanliga publicerade grader och får inte märket. Gradbrickan visar fortfarande den tolkade mittpunkten om en sådan finns; endast märket ändras. En definitiv theCrag-**Project**-flagga (från ruttinfo-importen) visar det separata Project-märket istället.

## Förartext på projektkort

När **ruttdataimporten** har cachat offentliga förardata för en led kan projektkorten visa:

- Ett kort **beskrivningsutdrag**
- En **accessvarning** när föraren listar accessproblem (till exempel stängda eller tolererade klippor)

Den texten kommer från theCrags offentliga ledsidor (`beta`-fält såsom Description och Access issues). Det är **inte** dina privata loggboksanteckningar.

### Integritet

- **Privata bestigningsanteckningar** (`ascents.comment`) hålls åtskilda. De visas endast i loggboken om du väljer det under Inställningar, och aldrig på projektkort eller översiktsstatistik.
- **Förarbeta** är offentligt community-innehåll. Crag Stats sparar korta utdrag i `routes.beta_json` under samma valbara ruttimport som FA-historik — aldrig blandat med anteckningar.

### Licensiering och attribuering

theCrags förarinnehåll kan vara licensierat under villkor såsom [Creative Commons BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). Ledsidor krediterar ofta bidragsgivare (till exempel lokala klätterklubbar). Crag Stats visar endast **korta utdrag**, länkar tillbaka till **ledsidan på theCrag** och anger källan (CC BY-SA). För fullständig beskrivning, etik, anmarsch och aktuell access-status, använd länken på kortet.

Ruttimport är **inaktiverad som standard** (`ROUTE_DATA_IMPORT`). Sätt `ROUTE_DATA_IMPORT=true` på servern och starta om ifall du vill ha förarutdrag och automatiska FA-tips; se [Förstabestigningar](/docs/first-ascents) för integritets- och hastighetsbegränsningar.
