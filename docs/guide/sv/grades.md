# Grader och gradband

Crag Stats visar grader på samma sätt som [theCrag](https://www.thecrag.com/en/article/grades). Varje gradsystem konverteras till en intern skala, och den skalan delas in i fem färgkodade **band**.

## De fem banden

<!-- component:grade-bands -->

De här färgerna används i varje pyramid, gradbricka, CPR-diagram och bandfördelning. De motsvarar theCrag, så en grad ser likadan ut här som där.

## Hur grader jämförs

- **En intern skala per klättertyp.** Leder (sport, trad, topprep, alpint…) poängsätts enligt **Ewbank**-skalan (de australiska siffrorna). Boulderproblem poängsätts enligt **V-skalan**. De blandas aldrig i samma lista: en V5-boulder och en led i grad 21 hamnar i olika pyramider.
- **Graden avgör skalan, inte stilen.** Djupvattensolo (DWS) och highballs får ofta V-grader även om de inte är vanliga boulderproblem. De stannar på V-skalan: de räknas tillsammans med boulder i hårdaste bestigningar och gradindex, och får en egen pyramid (till exempel **DWS · V**), aldrig en Ewbank-pyramid.
- **Dina visningssystem** väljs under **Inställningar → Visning och synlighet**, ett för varje klättertyp. **Ledgrader** (Ewbank, fransk eller YDS; Ewbank som standard) gäller sport, trad, topprep och annan repklättring. **Bouldergrader** (V-skalan (Hueco) eller Fontainebleau; V-skalan som standard) gäller boulder och V-graderade highballs. De två är oberoende av varandra, så du kan visa franska leder tillsammans med Font-boulder. En delad länk kan åsidosätta dem en gång med `?system=` (ett led- eller bouldersystem) och `?boulderSystem=`.
- **Tilldelad grad vs din grad.** theCrag lagrar både ledens konsensusgrad och den grad du själv gav den. Crag Stats föredrar graden på bestigningen när den är i rätt system, och faller annars tillbaka på ledens grad.
- **Läsa enskilda klättringar.** Projekt, projekthistorik och Loggbok visar din valda grad först. När den ursprungliga ledgraden på theCrag skiljer sig följer den inom parentes, till exempel `6b (20)`. För en delvis multipitch-bestigning beskriver den första graden fortfarande de replängder du klättrade; parentesen visar ledens ursprungliga grad. Grader utan poäng behåller sin ursprungliga text i stället för att gissa en konvertering.
- **Multipitch:** den effektiva graden för en bestigning är den hårdaste replängden _du_ klättrade, inte den hårdaste replängden på leden. För system som texttolkaren inte kan läsa, såsom UIAA, använder en komplett bestigning eller en matchande replängdsgrad bestigningens universella poäng. Övriga replängder använder mittpunkten i sitt svårighetsband när det är tillgängligt.
- **Tvetydiga bouldersiffror:** leverantörens gradsystemskontext avgör om en ensam siffra betyder V-skalan eller Ewbank. Land ensamt ändrar aldrig en grad på API-rader. Reparationer bevarar den ursprungliga API-datan. CSV-exporter har ingen kolumn för gradsystem, så australiska boulderrader med enbart siffror (`9`, `1`) får en AU-ledtråd från Country / Crag Path / australia-URL-segment; uttryckliga `V5` / `VB` förblir V-skalan. Precis som vid API-importer åsidosätter en härledd AU-bestigningsgrad inte en uttrycklig ledgrad på V-skalan.
- **Intervall** som `V1/2` räknas som mittpunkten (V1.5).
- **theCrags universella poäng.** theCrag poängsätter varje grad, i varje gradsystem, på en gemensam svårighetsskala. Synkade bestigningar bär med sig den poängen, så Crag Stats kan rangordna grader i alla system som theCrag stöder (UIAA, sachsisk, nordisk, polsk, brasiliansk med flera), även sådana som inte kan läsas som text. Ensamma siffror i dessa system (en UIAA `7`) blandas aldrig ihop med Ewbank.
- **Mellanliggande grader.** Konverteringar för franska grader, YDS och Fontainebleau använder också theCrags poäng, så grader utan en hel Ewbank- eller V-motsvarighet (franska `5c+`, `6a` och `7a+`, Font `6A+` och `7C+`) rangordnas ändå strikt mellan sina grannar (`7a` < `7a+` < `7b`). Pyramider för franska grader, YDS och Font grupperas efter närmaste grad i det visningssystemet, där oavgjorda mittpunkter går till den hårdare graden. Varje rad länkar till sitt eget gradintervall i loggboken. Pyramider för Ewbank och V-skalan behåller rader med hela grader. Deras band kommer också från theCrags poäng, så en fransk `6a` förblir Medel och en `7a+` förblir Erfaren.
- **CSV-uppladdningar** har ingen poängkolumn, så deras grader läses från texten. Franska grader, YDS, Ewbank, V och Font konverteras som ovan; grader i andra system kan visas okonverterade.

## Konverteringstabeller

Konverteringar mellan system är ungefärliga: grader är kulturella, och en "6c" på en klippa är inte alltid en "23" på en annan. Tabellerna nedan genereras från samma kod som översikten använder.

### Leder (Ewbank ↔ Fransk ↔ YDS)

<!-- component:route-conversions -->

### Boulder (V-skalan ↔ Fontainebleau)

<!-- component:boulder-conversions -->

## Källor

- theCrag: [Grades and grade conversions](https://www.thecrag.com/en/article/grades)
- theCrag: [Grades on theCrag](https://www.thecrag.com/en/article/gradesonthecrag)

## Gradrekord i översikten

Översikten börjar med **Hårdaste bestigning** och **Hårdaste onsight / flash**. De visar din högsta klarade grad genom tiderna och din högsta klarade grad på första försöket, i dina valda system. Försök och klättringar utan poäng kvalificerar inte. Leder och boulder har separata resultat; V-graderade DWS och highballs räknas med boulder. Delvisa multipitch-bestigningar använder den hårdaste replängden du klättrade. Varje resultat anger sitt tick och länkar till den kvalificerande bestigningen. När rekord för onsight och flash är lika visas onsight. Ett saknat rekord visar ett tankstreck och en förklaring.
