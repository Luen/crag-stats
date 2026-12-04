# Klimpartners

De **Partners**-pagina (en de dashboardkaart) rangschikt mensen die getagd zijn in het `with` / partners-veld van je logboek. Klik op een naam om het logboek te openen met een exacte partner-match.

## Statistieken (`/partners`)

Gebruik de schakelaar rechtsboven:

- **Beklimmingen** (standaard) — elke gelogde beklimming die die partner vermeldt
- **Sessies** — unieke kalenderdagen met minstens één gedeelde beklimming (hetzelfde “sessie = dag” idee als [Sessies per week](/docs/sessions-per-week); ongeldige tijdelijke aanduidingen zoals `2018-00-00` worden overgeslagen, zoals bij Weekdag)
- **Gebieden** — verschillende crags beklommen met die partner, gebruikmakend van gecachte provider gebied-ID's indien beschikbaar. Naamswijzigingen behouden één identiteit en crags met dezelfde naam maar verschillende ID's blijven gescheiden. Zonder ID worden namen hoofdletterongevoelig gematcht; lege en “Onbekende” namen worden overgeslagen. Een rij met enkel een naam wordt alleen aan een gekend ID gekoppeld wanneer die naam naar exact één ID verwijst

Je keuze wordt opgeslagen in de browser (`cs_partners_metric`).

## Opmerkingen

- Handles worden genormaliseerd (voorafgaande `@` wordt verwijderd); dezelfde persoon met verschillend hoofdlettergebruik deelt één balk.
- Multi-pitch dagen met veel ticks doen het aantal **Beklimmingen** sterker stijgen dan het aantal **Sessies**.
- Iemand met wie je alleen bij één crag klimt, staat lager bij **Gebieden** dan een reizende partner met minder ticks.

De dashboard-voorvertoning en de volledige pagina gebruiken dezelfde gelogde beklimmingen, inclusief legacy-beklimmingen waarvan de routegegevens niet beschikbaar zijn. Ontbrekende routedetails wissen partnerbeklimmingen of geldige sessiedagen niet; ze dragen niet bij aan een gebied zonder een bekende locatie. Andere op routes gebaseerde dashboard-statistieken vereisen nog steeds routegegevens.

De dashboardkaart deelt je geselecteerde statistiek met deze pagina en toont de top zeven partners voor die statistiek. Klik op de titel Partners om de volledige lijst te zien.

Badges, zwaarste sends, opmerkelijke beklimmingen, recente activiteiten en klimspecifieke graad/FA-mijlpalen tonen ook geregistreerde metgezellen. Toeschrijving volgt de geselecteerde beklimming, niet elke herhaling van de route. Ontwikkelings-/communitykaarten op routeniveau en geaggregeerde mijlpalen leiden geen metgezellen af. Namen worden ontdubbeld ongeacht hoofdletters; ontbrekende namen worden weggelaten en nooit beschouwd als bewijs van solo klimmen.
