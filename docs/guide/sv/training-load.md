# Träningsbelastning

Kortet **Träningsbelastning** (och den särskilda sidan [`/training-load`](/training-load)) uppskattar hur hårt du har klättrat den senaste tiden jämfört med vad din kropp är van vid. En snabb ökning är när finger- och axelskador oftast inträffar. Kortet på översikten sammanfattar de senaste 12 veckorna; sidan visar 26 veckor samt ett 28-dagarsfält för daglig belastning.

## 1. Belastning per bestigning

Varje bestigning får ett belastningsvärde:

> **belastning = 10 × intensitet × stilfaktor**

**Intensitet** jämför bestigningens grad med din **hårdaste sändning under de senaste 12 månaderna** i samma disciplin. Leder jämförs enligt Ewbank och boulder enligt V-skalan.

| Grad jämfört med ditt 12-månadersmax                            | Intensitet   |
| --------------------------------------------------------------- | ------------ |
| På ditt max                                                     | 1.0          |
| 2 Ewbank-grader (1 V-grad) under                                | 0.5          |
| 4 Ewbank-grader (2 V-grader) under                              | 0.25         |
| Över ditt max (ett nytt rekord)                                 | upp till 1.5 |
| Arbeta på en ograderad led eller ett theCrag Project (se nedan) | 1.0          |
| Ograderad sändning, eller inga sändningar på 12 månader         | 0.3          |

Klättring nära din gräns räknas mycket mer än mängdträning långt under den. En dag med tio lätta leder och en dag på ett enda projekt kan ge ungefär samma värde.

**Ograderade och flaggade projekt:** ett försök, hang-dog eller annan icke-sänd loggning på en led utan **grad**, eller på en led som theCrag markerar med flaggan **Project** (från den valfria importen av ledinformation), behandlas som klättring **på ditt max**. Ograderade leder som du fortsätter att arbeta på är oftast nya linjer nära din gräns; flaggan är det säkra fallet när vi har den. Samma försök räknas också in i andelen nära gränsen. Om du själv gav loggningen en grad på theCrag används den graden istället. En ograderad _sändning_ räknas fortfarande som lätt (0.3), eftersom en namnlös lätt led inte bör se ut som en dag på gränsen.

**Stilfaktor:** att sända på led är 1.0. Försök och hang-dogs är 0.8, eftersom att arbeta på en led fortfarande är en rejäl ansträngning. Topprepsklättring eller att följa som andraman är 0.8× utöver det.

## 2. Utmattning och form

Dagliga belastningar beräknas som medelvärden på två sätt, båda viktade mot de senaste dagarna:

- **Utmattning (akut):** ett exponentiellt viktat medelvärde över 7 dagar.
- **Form (kronisk):** ett exponentiellt viktat medelvärde över 28 dagar.

## 3. Akut : kronisk-kvot

**kvot = utmattning ÷ form**

| Kvot      | Status            | Betydelse                                                               |
| --------- | ----------------- | ----------------------------------------------------------------------- |
| —         | Vila              | Inget loggat nyligen                                                    |
| < 0.8     | Under det vanliga | Lättare än normalt: utvilad, formtoppning eller tappar form             |
| 0.8 – 1.3 | Optimal zon       | I linje med vad du är van vid                                           |
| 1.3 – 1.5 | Trappar upp       | Klättrar mer än vanligt; håll koll på återhämtningen                    |
| > 1.5     | Belastningstopp   | Ett stort hopp; den zon som oftast förknippas med överbelastningsskador |

Dessa intervall kommer från kvoten mellan akut och kronisk arbetsbelastning (ACWR) som används inom idrottsvetenskap och klätterträning. Se dem som en vägledning, inte en diagnos.

## Också på kortet / sidan

- **Veckobelastning:** den totala belastningen för varje vecka (12 på kortet, 26 på sidan). Den innevarande veckan är den markerade stapeln.
- **Daglig belastning (sidan):** de senaste 28 dagarnas intensitetsviktade belastning, inklusive vilodagar.
- **Sändningar nära gränsen · 28d:** sändningar under de senaste 28 dagarna inom 2 Ewbank-grader (1 V-grad) från ditt 12-månadersmax.
- **Andel nära gränsen:** andelen i procent av de senaste 28 dagarnas graderade bestigningar som var nära din gräns. En hög andel under flera veckor innebär mycket klättring på gränsen; överväg avlastningsveckor.
- **Senaste 7 / 28 dagarna:** bestigningar, sändningar, aktiva dagar och vilodagar, klättrad höjd och sändningsfrekvens.

## Förbehåll

- **Endast det du loggar räknas.** Klättergympass, greppbräda och annan träning som du inte loggar syns inte.
- **Grader är ungefärliga**. Leder som är lättare eller svårare än graden antyder påverkar den uppmätta intensiteten.
- **Kvoten kräver historik.** Med färre än några veckors loggar är "formen" låg och kvoten hoppar upp och ner.

För Project-leder måste en personlig grad komma från bestigningen eller en klättrad replängd (eller fältet Ascent Grade i CSV-filen). En effektiv grad som kopieras från leden är bara en reservlösning, så den stänger inte av antagandet om att Project är på ditt max.
