# Logboeksynchronisatie

Crag Stats haalt je logboek op een van deze twee manieren op:

- **API-sync** met een supporter-API-sleutel van theCrag. Het draait volgens het bestaande schema (`SYNC_CRON`, standaard dagelijks), via **Instellingen → Nu synchroniseren** (open **`/settings`**, of eerst **`/login`** wanneer `APP_PASSWORD` ingesteld is), en vanuit de Docker-worker. Een nieuwe installatie synchroniseert bij het opstarten wanneer er een sleutel geconfigureerd is.
- **Handmatige CSV-upload**. Exporteer je logboek op theCrag en upload het bestand via **Instellingen → CSV-import** wanneer je wilt vernieuwen.

## Back-up: bewaar een lokale kopie

Je theCrag-account blijft de bron van de waarheid voor het live logboek. Crag Stats slaat gesynchroniseerde beklimmingen, instellingen, doelen, cache van de routegeschiedenis, weerdagen en gerelateerde status op in **SQLite** (`DATABASE_PATH`, doorgaans `./data/crag-stats.sqlite` of `/data/crag-stats.sqlite` in Docker). Maak een back-up van het Docker-**datavolume** (of de hostmap die je op `/data` koppelt) met de rest van je homelab-back-ups. Voor een consistente bestandskopie stop je elke app en worker die die database gebruikt, kopieer je het volume inclusief eventuele `-wal` / `-shm` sidecars, en herstart je ze daarna. Als je deze bestanden een voor een kopieert terwijl er schrijfactiviteit is, kan dat leiden tot een inconsistent bestand; gebruik een SQLite-bewuste online back-uptool als je de app wilt blijven uitvoeren. Compose behoudt het volume al bij het upgraden van images.

Voor een draagbare kopie in rekenbladformaat open je **Instellingen → Privacy & gegevensbeheer** en gebruik je **Logboek-CSV downloaden** (dezelfde actie als `/settings/export`). Het bestand is een theCrag-achtige CSV van het lokale logboek: routes, ticks, partners, kwaliteit, datums en opmerkingen/notities. Notities zijn altijd inbegrepen in deze download omdat het je back-up is; behandel het bestand als persoonlijke gegevens. Je kunt het later opnieuw importeren via **Instellingen → CSV-import** (enkel upsert — het verwijdert geen beklimmingen die ontbreken in het bestand). Download een CSV vóór **Alle lokale gegevens wissen** als je een fallback wilt bij het opnieuw opbouwen vanaf theCrag — een volumeback-up blijft de manier voor een volledig herstel.

De CSV in Instellingen komt van Crag Stats, niet van een live ophaalactie vanaf theCrag. Voor een upstream back-up van het logboek zelf gebruik je ook theCrag’s eigen **Actie → Logboek exporteren als CSV** in je online logboek.

## Wat een handmatige synchronisatie heeft geïmporteerd

Nadat **Nu synchroniseren** of **Volledige her-sync** is geslaagd, toont Instellingen verwerkte beklimmingen,
nieuwe beklimmingen, vernieuwde bestaande beklimmingen, nieuwe routes en verwijderde beklimmingen/routes.
Een route die door meerdere beklimmingen wordt gedeeld, telt als één nieuwe route. “Vernieuwd” betekent dat een
bestaande beklimming opnieuw is verwerkt; het betekent niet dat de inhoud ervan is gewijzigd.
Een ongewijzigd logboek toont daarom nul toevoegingen/verwijderingen en bestaande beklimmingen
vernieuwd. Overgeslagen uitvoeringen en fouten tonen hun eigen meldingen, geen overzicht van succesvolle uitvoeringen.

Handmatige CSV-uploads tonen ook aantallen verwerkt/nieuw/vernieuwd, maar verwijderen nooit
ontbrekende items. Verrijking van routedata en weergegevens zijn afzonderlijke achtergrond-imports:
wanneer ingeschakeld starten ze na elke succesvolle synchronisatie of CSV-upload
(inclusief uploads naar `POST /api/logbook/csv`), en ze zijn niet inbegrepen in deze
logboekaantallen. Het overzicht beschrijft de
voltooide knopactie; het is geen permanente synchronisatiegeschiedenis.

## API-sync

Stel `THECRAG_API_KEY` in op je leessleutel voor het supporter-logboek. Elke synchronisatie leest het volledige logboek en stemt lokale beklimmingen af, inclusief verwijderingen. Deze modus biedt rijkere route-, profiel- en multipitch-gegevens, en het is de enige manier waarop Crag Stats automatisch contact opneemt met theCrag voor je logboek.

### Als API-sync mislukt

Instellingen toont de fout en bewaart het tijdstip van de laatste succesvolle synchronisatie. Het bericht vermeldt de oorzaak wanneer theCrag er een meldt, gevolgd door de korte foutcode van theCrag (bijvoorbeeld `invalid-api-key`):

- **Ongeldige sleutel:** theCrag heeft `THECRAG_API_KEY` geweigerd. Controleer op typefouten, of vervang de sleutel als deze verlopen of ingetrokken is, en herstart daarna de server.
- **Toegang geweigerd:** de sleutel heeft geen leesrechten voor het logboek. Controleer je supporter-sleutel, of upload je CSV-export in de plaats daarvan handmatig (hieronder).
- **Gebruikslimiet:** de sleutel heeft de verzoeklimiet van theCrag bereikt. Wacht tot deze gereset is en synchroniseer opnieuw.

Als een latere pagina mislukt, blijven updates van eerdere pagina's gecachet, maar worden er geen ontbrekende beklimmingen verwijderd en wordt de uitvoering niet als succesvol gemarkeerd. De volgende geplande uitvoering (standaard dagelijks) of **Nu synchroniseren** probeert het volledige logboek opnieuw vanaf pagina 1. API-fouten onderbreken het schema niet.

## Handmatige CSV-upload

Geen supporter-sleutel? Open je logboek op theCrag en kies **Actie → Logboek exporteren als CSV**, upload daarna het bestand via **Instellingen → CSV-import**. Herhaal dit wanneer je nieuwe ticks wilt ophalen.

Handmatige uploads voegen beklimmingen toe en werken ze bij, maar verwijderen nooit beklimmingen die ontbreken in het bestand. Om verwijderde ticks te wissen, kies je **Alle lokale gegevens wissen** en upload je een verse export. De CSV bevat minder velden dan de API, waaronder minder profiel-, routemetadata- en multipitch-informatie, en bevat niet de privéklimnotities van theCrag (`privateMarkdown`); alleen de openbare kolom Opmerking wordt geïmporteerd. Australische niet-geprefikte bouldercijfers gebruiken Land / pad als AU-hint zodat ze geen valse V-graden worden.

Routedata-import vergelijkt FA/FFA-credits met je theCrag-gebruikersnaam. API-sync slaat dit op uit je profiel, en `THECRAG_USERNAME` wordt in die modus genegeerd; bij een installatie met alleen CSV stel je het in de plaats daarvan hiermee in. Zonder login stopt de import voordat er iets wordt opgehaald, dus stel deze in (of markeer eerste beklimmingen handmatig in het logboek).

## CSV-logboek met routedata

Je kunt het logboek in CSV houden en toch beschikken over routedata (populariteit, aantallen beklimmingen, kwaliteit, seizoensgebondenheid, touwlengtes) en automatische FA/FFA-markeringen. Stel in:

- `CSV_INGEST_TOKEN`: een lange willekeurige waarde. Hiermee kan een container of script je een CSV-export sturen, waardoor het ook aan Crag Stats laat weten dat uploads de bron van het logboek zijn: er draait geen API-sync, dus geüploade beklimmingen worden nooit verwijderd en de synchronisatie schrijft nooit het klimmersprofiel van de sleutelhouder.
- `THECRAG_API_KEY`: je leessleutel voor het supporter-logboek, nu enkel gebruikt voor routedata en locatie-zoekopdrachten van rotsmassieven/sectoren.
- `THECRAG_USERNAME`: je theCrag-gebruikersnaam, zodat FA/FFA-geschiedenis met jou overeenkomt (CSV-exports bevatten dit niet).

Dat is de hele configuratie: drie waarden, geen modusschakelaar. Zonder `CSV_INGEST_TOKEN` synchroniseert `THECRAG_API_KEY` het logboek en deelt de routedata dezelfde sleutel. Achtergrond-imports van routes en weer starten na elke succesvolle synchronisatie of CSV-upload, en volgen ook `IMPORT_CRON` (standaard dagelijks) in plaats van het logboekschema, zodat een wekelijkse of maandelijkse `SYNC_CRON` nog steeds dagelijks routedata ophaalt. Instellingen → **Routedata importeren** toont de voortgang en start handmatig een uitvoering.

## Een CSV uploaden vanuit een andere container

Handmatig uploaden is prima voor af en toe te vernieuwen. Als je je export ergens bewaart waar je netwerk deze kan lezen — een gedeelde map, een Nextcloud- of Dropbox-share, of een kleine bijbehorende container die elke nieuwe export uploadt — kan Crag Stats deze in de plaats daarvan via HTTP accepteren. Stel `CSV_INGEST_TOKEN` in op een lange willekeurige waarde, herstart en voer daarna een `POST` uit met het bestand:

```bash
curl -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" \
  --data-binary @thecrag-logbook.csv
```

Een multipart-upload met het bestand in een `file`-veld werkt ook. Verzoeken zonder het token worden geweigerd, en een succesvolle respons meldt hoeveel beklimmingen er verwerkt zijn en hoeveel er nieuw waren:

```json
{ "ok": true, "imported": 412, "created": { "routes": 318, "ascents": 412 } }
```

Om een installatie te controleren zonder iets te importeren, stuur je een body die geen export is:

```bash
curl -s -o /dev/null -w '%{http_code}\n' -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" --data-binary 'x'
```

`400` betekent dat het eindpunt bereikbaar is en het token geaccepteerd is: het heeft de body geweigerd, dus er werd niets geschreven. `401` betekent dat het token niet overeenkwam, terwijl `404` betekent dat die image van vóór dit eindpunt dateert. Op een installatie waar de volledige UI afgeschermd is (`AUTH_SCOPE=all`), antwoordt een oudere image met `401` voor elk onbekend `/api/`-pad, dus lees `401` als "token of image".

Een leeg bestand, een per ongeluk opgeslagen inlogpagina of alles groter dan 25 MB wordt geweigerd in plaats van geïmporteerd. Dit eindpunt voert dezelfde enkel-upsert-import uit als het Instellingen-formulier, dus het verwijdert nooit beklimmingen die ontbreken in het bestand. Het doet geen verzoek aan theCrag: de export moet nog steeds uit je eigen browser of een andere tool komen die je beheert.

## Waarom er geen automatische CSV-downloads zijn

Crag Stats meldt zich nooit aan op de website van theCrag en downloadt geen exports voor jou. theCrag vereist in zijn [voorwaarden](https://www.thecrag.com/terms#ownership-and-licenses) dat alle geautomatiseerde toegang via de API verloopt. Elke export bevat het volledige logboek en belast de servers. Zelf de CSV exporteren en uploaden is prima.
