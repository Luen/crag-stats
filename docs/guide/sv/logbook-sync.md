# Loggbokssynkronisering

Crag Stats hämtar din loggbok på ett av två sätt:

- **API-synkronisering** med en supporter-API-nyckel från theCrag. Den körs enligt det befintliga schemat (`SYNC_CRON`, dagligen som standard), via **Inställningar → Synkronisera nu** (öppna **`/settings`**, eller **`/login`** först när `APP_PASSWORD` är satt) samt från Docker-workern. En ny installation synkroniserar vid start när en nyckel är konfigurerad.
- **Manuell CSV-uppladdning**. Exportera din loggbok på theCrag och ladda upp filen under **Inställningar → CSV-import** när du vill uppdatera.

## Säkerhetskopiering: spara en lokal kopia

Ditt theCrag-konto fortsätter att vara källan för den aktuella loggboken. Crag Stats lagrar synkroniserade bestigningar, inställningar, mål, cache för ledhistorik, väderdagar och relaterad status i **SQLite** (`DATABASE_PATH`, vanligtvis `./data/crag-stats.sqlite` eller `/data/crag-stats.sqlite` i Docker). Säkerhetskopiera Dockers **datavolym** (eller värdkatalogen som du monterar på `/data`) tillsammans med resten av dina homelab-backuper. För en konsekvent filbackup bör du stoppa alla appar och workers som använder databasen, kopiera volymen inklusive eventuella `-wal`- och `-shm`-filer och sedan starta dem igen. Att kopiera dessa filer en i taget medan skrivningar pågår kan ge en inkonsekvent säkerhetskopia; använd ett SQLite-anpassat verktyg för onlinebackup om du måste hålla appen igång. Compose behåller redan volymen mellan uppgraderingar av avbildningen.

För en portabel kopia i kalkylbladsformat öppnar du **Inställningar → Integritet och datakontroll** och väljer **Ladda ner loggbok som CSV** (samma åtgärd som `/settings/export`). Filen är en theCrag-liknande CSV av den lokala loggboken: leder, ticks, klätterpartners, kvalitet, datum och kommentarer/anteckningar. Anteckningar inkluderas alltid i denna nedladdning eftersom det är din säkerhetskopia; hantera filen som personuppgifter. Du kan importera den igen senare via **Inställningar → CSV-import** (endast uppdatering och tillägg — den tar inte bort bestigningar som saknas i filen). Ladda ner en CSV innan du använder **Radera all lokal data** om du vill ha en reservkopia medan du bygger upp datan på nytt från theCrag — en volymbackup är fortfarande den fullständiga återställningsvägen.

CSV-filen från Inställningar kommer från Crag Stats, inte som en direkthämtning från theCrag. För en säkerhetskopia av själva grundloggboken bör du även använda theCrags egen **Action → Export logbook as CSV** i din onlineloggbok.

## Vad en manuell synkronisering importerade

När **Synkronisera nu** eller **Fullständig omsynkronisering** har lyckats visar Inställningar bearbetade bestigningar, nya bestigningar, uppdaterade befintliga bestigningar, nya leder samt borttagna bestigningar/leder.
En led som delas av flera bestigningar räknas som en ny led. ”Uppdaterad” betyder att en befintlig bestigning har bearbetats på nytt; det betyder inte att dess innehåll har ändrats.
En oförändrad loggbok visar därför noll tillägg/borttagningar och att befintliga bestigningar har uppdaterats. Överhoppade körningar och fel visar sina egna meddelanden, inte en sammanfattning av en lyckad körning.

Manuella CSV-uppladdningar visar också antal bearbetade/nya/uppdaterade poster, men tar aldrig bort poster som saknas. Leddata och väderdata är separata bakgrundsimporter: när de är aktiverade startar de efter varje lyckad synkronisering eller CSV-uppladdning (inklusive uppladdningar till `POST /api/logbook/csv`) och ingår inte i dessa loggboksantal. Sammanfattningen beskriver den slutförda knappåtgärden; det är inte en beständig synkroniseringshistorik.

## API-synkronisering

Sätt `THECRAG_API_KEY` till din supporter-API-nyckel för läsning av loggboken. Varje synkronisering läser hela loggboken och stämmer av lokala bestigningar, inklusive borttagningar. Det här läget ger rikare led-, profil- och multipitchdata, och det är det enda sättet Crag Stats automatiskt kontaktar theCrag för din loggbok.

### Om API-synkroniseringen misslyckas

Inställningar visar felet och behåller tidpunkten för den senaste lyckade synkroniseringen. Meddelandet anger orsaken när theCrag rapporterar en sådan, följt av theCrags korta felkod (till exempel `invalid-api-key`):

- **Ogiltig nyckel:** theCrag avvisade `THECRAG_API_KEY`. Kontrollera om den innehåller stavfel, eller byt ut den om den har löpt ut eller återkallats, och starta sedan om servern.
- **Åtkomst nekad:** nyckeln saknar läsbehörighet till loggboken. Kontrollera din supporternyckel, eller ladda upp din CSV-export manuellt i stället (nedan).
- **Användningsgräns:** nyckeln har nått theCrags begränsning för antal förfrågningar. Vänta tills den återställs och synkronisera sedan igen.

Om en senare sida misslyckas förblir uppdateringar från tidigare sidor cachade, men inga saknade bestigningar tas bort och körningen markeras inte som lyckad. Nästa schemalagda körning (dagligen som standard) eller **Synkronisera nu** försöker hämta hela loggboken igen från sida 1. API-fel pausar inte schemat.

## Manuell CSV-uppladdning

Ingen supporternyckel? Öppna din loggbok på theCrag och välj **Action → Export logbook as CSV**, och ladda sedan upp filen under **Inställningar → CSV-import**. Upprepa när du vill hämta in nya ticks.

Manuella uppladdningar lägger till och uppdaterar bestigningar, men tar aldrig bort bestigningar som saknas i filen. För att rensa borttagna ticks väljer du **Radera all lokal data** och laddar upp en ny export. CSV-filen innehåller färre fält än API:et, inklusive mindre profil-, ledmetadata- och multipitchinformation, och den inkluderar inte theCrags privata bestigningsanteckningar (`privateMarkdown`); endast den offentliga kolumnen Comment importeras. Australiska rena bouldersiffror använder Country / path som en AU-ledtråd så att de inte blir felaktiga V-grader.

Importen av leddata matchar FA/FFA-uppgifter mot ditt användarnamn på theCrag. API-synkroniseringen sparar det från din profil, och `THECRAG_USERNAME` ignoreras i det läget; en installation med enbart CSV ställer in det där i stället. Utan ett användarnamn avbryts importen innan något hämtas, så ange det (eller markera förstabestigningar manuellt i loggboken).

## CSV-loggbok med leddata

Du kan ha loggboken i CSV och ändå få leddata (popularitet, antal bestigningar, kvalitet, säsongsvariation, replängder) och automatiska FA/FFA-markeringar. Ange:

- `CSV_INGEST_TOKEN`: ett långt slumpmässigt värde. Det är detta som låter en container eller ett skript skicka en CSV-export till appen, så det talar även om för Crag Stats att uppladdningar är loggbokskällan: ingen API-synkronisering körs, så uppladdade bestigningar tas aldrig bort och synkroniseringen skriver aldrig över med nyckelinnehavarens klättrarprofil.
- `THECRAG_API_KEY`: din supporter-API-nyckel för läsning av loggboken, som nu endast används för leddata och platssökningar för klippa/sektor.
- `THECRAG_USERNAME`: ditt användarnamn på theCrag, så att FA/FFA-historik matchas mot dig (CSV-exporter inkluderar inte detta).

Det är hela konfigurationen: tre värden, ingen lägesväljare. Utan `CSV_INGEST_TOKEN` synkroniserar `THECRAG_API_KEY` loggboken och leddata delar samma nyckel. Bakgrundsimporter av led- och väderdata startar efter varje lyckad synkronisering eller CSV-uppladdning, och följer även `IMPORT_CRON` (dagligen som standard) i stället för loggboksschemat, så en `SYNC_CRON` som körs veckovis eller månadsvis hämtar ändå leddata dagligen. Inställningar → **Importera leddata** visar förloppet och startar en körning manuellt.

## Ladda upp en CSV från en annan container

Manuell uppladdning fungerar bra för enstaka uppdateringar. Om du sparar din export någonstans där ditt nätverk kan läsa den — en delad mapp, en Nextcloud- eller Dropbox-delning eller en liten hjälparcontainer som laddar upp varje ny export — kan Crag Stats ta emot den via HTTP i stället. Sätt `CSV_INGEST_TOKEN` till ett långt slumpmässigt värde, starta om och gör sedan en `POST` med filen:

```bash
curl -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" \
  --data-binary @thecrag-logbook.csv
```

En multipart-uppladdning med filen i fältet `file` fungerar också. Förfrågningar utan token avvisas, och ett lyckat svar rapporterar hur många bestigningar som bearbetades och hur många som var nya:

```json
{ "ok": true, "imported": 412, "created": { "routes": 318, "ascents": 412 } }
```

För att kontrollera en installation utan att importera något kan du skicka ett innehåll som inte är en export:

```bash
curl -s -o /dev/null -w '%{http_code}\n' -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" --data-binary 'x'
```

`400` betyder att slutpunkten går att nå och att token accepterades: den avvisade innehållet, så ingenting skrevs. `401` betyder att token inte stämde, medan `404` betyder att den aktuella avbildningen är äldre än den här slutpunkten. På en installation där hela gränssnittet är låst (`AUTH_SCOPE=all`) svarar en äldre avbildning `401` på alla okända `/api/`-sökvägar, så tolka `401` som "token eller avbildning".

En tom fil, en inloggningssida som sparats av misstag eller allt över 25 MB avvisas i stället för att importeras. Den här slutpunkten gör samma import (endast uppdatering och tillägg) som formuläret i Inställningar, så den tar aldrig bort bestigningar som saknas i filen. Den gör inga förfrågningar till theCrag: exporten måste fortfarande komma från din egen webbläsare eller ett annat verktyg som du kontrollerar.

## Varför det inte finns några automatiska CSV-nedladdningar

Crag Stats loggar aldrig in på theCrags webbplats och laddar aldrig ner exporter åt dig. theCrags [användarvillkor](https://www.thecrag.com/terms#ownership-and-licenses) kräver att all programmatisk åtkomst går via API:et, och varje export är en fullständig loggboksdump som är resurskrävande för deras servrar. Att exportera och ladda upp CSV-filen själv går däremot bra.
