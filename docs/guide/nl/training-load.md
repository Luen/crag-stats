# Trainingsbelasting

De **Trainingsbelasting**-kaart (en de specifieke [`/training-load`](/training-load)-pagina) schat in hoe hard je de voorbije tijd hebt geklommen in vergelijking met wat je lichaam gewoon is. Bij een snelle toename ontstaan vinger- en schouderblessures het vaakst. De dashboardkaart vat de meest recente 12 weken samen; de pagina toont 26 weken plus een strook met de dagelijkse belasting over 28 dagen.

## 1. Belasting per beklimming

Elke beklimming krijgt een belastingsscore:

> **belasting = 10 × intensiteit × stijlfactor**

**Intensiteit** vergelijkt de graad van de beklimming met je **zwaarste send van de afgelopen 12 maanden** in dezelfde discipline. Routes worden vergeleken volgens Ewbank en bouldering volgens de V-schaal.

| Graad vergeleken met je maximum van 12 maanden                          | Intensiteit |
| ----------------------------------------------------------------------- | ----------- |
| Op je maximum                                                           | 1.0         |
| 2 Ewbank-graden (1 V-graad) eronder                                     | 0.5         |
| 4 Ewbank-graden (2 V-graden) eronder                                    | 0.25        |
| Boven je maximum (een nieuw record)                                     | tot 1.5     |
| Werken in een route zonder graad of een theCrag Project (zie hieronder) | 1.0         |
| Send zonder graad, of geen sends in 12 maanden                          | 0.3         |

Klimmen nabij je limiet telt veel zwaarder mee dan veel meters maken ver daaronder. Een dag met tien gemakkelijke routes en een dag doorgebracht op één project kunnen op hetzelfde neerkomen.

**Routes zonder graad en aangeduide projecten:** een poging, hangdog of andere niet-geslaagde tick op een route **zonder graad**, of op een route die theCrag als **Project** aanduidt (via de optionele route-info-import), wordt beschouwd als klimmen **op je maximum**. Routes zonder graad waar je in blijft werken, zijn meestal nieuwe lijnen nabij je limiet; als het label aanwezig is, geeft dat uitsluitsel. Diezelfde pogingen tellen ook mee voor het aandeel nabij de limiet. Als je de tick op theCrag zelf een graad hebt gegeven, wordt die graad in de plaats gebruikt. Een _send_ zonder graad telt nog steeds als licht (0.3), omdat een naamloze gemakkelijke route er niet mag uitzien als een dag op je limiet.

**Stijlfactor:** een voorklim-send is 1.0. Pogingen en hangdogs tellen als 0.8, omdat werken in een route nog steeds een echte inspanning is. Toprope of naklimmen is daar nog eens 0.8× op.

## 2. Vermoeidheid en conditie

Dagelijkse belastingen worden op twee manieren gemiddeld, beide zwaarder gewogen voor recente dagen:

- **Vermoeidheid (acuut):** een exponentieel gewogen gemiddelde over 7 dagen.
- **Conditie (chronisch):** een exponentieel gewogen gemiddelde over 28 dagen.

## 3. Verhouding acuut : chronisch

**verhouding = vermoeidheid ÷ conditie**

| Verhouding | Status            | Betekenis                                                                      |
| ---------- | ----------------- | ------------------------------------------------------------------------------ |
| —          | Rust              | Niets recent gelogd                                                            |
| < 0.8      | Lager dan normaal | Lichter dan normaal: fris, afbouwend of conditieverlies                        |
| 0.8 – 1.3  | Sweet spot        | In lijn met wat je gewoon bent                                                 |
| 1.3 – 1.5  | Opbouwen          | Meer klimmen dan normaal; hou je herstel in het oog                            |
| > 1.5      | Piek              | Een grote sprong; de zone die het meest gelinkt is aan overbelastingsblessures |

Deze zones zijn gebaseerd op de acute-chronische werkbelastingsratio die gebruikt wordt in de sportwetenschap en klimcoaching. Beschouw ze als een richtlijn, niet als een diagnose.

## Ook op de kaart / pagina

- **Wekelijkse belasting:** de totale belasting voor elke week (12 op de kaart, 26 op de pagina). De huidige week is de uitgelichte staaf.
- **Dagelijkse belasting (pagina):** de laatste 28 dagen van intensiteitgewogen belasting, inclusief rustdagen.
- **Sends nabij limiet · 28d:** sends in de afgelopen 28 dagen binnen 2 Ewbank-graden (1 V-graad) van je maximum van 12 maanden.
- **Aandeel nabij limiet:** het percentage van de beklimmingen met graad van de afgelopen 28 dagen dat nabij je limiet lag. Een hoog aandeel gedurende meerdere weken betekent veel klimmen op je limiet; overweeg deload-weken.
- **Laatste 7 / 28 dagen:** beklimmingen, sends, actieve en rustdagen, geklommen hoogte en sendpercentage.

## Aandachtspunten

- **Alleen wat je logt telt.** Zaalsessies, hangboarden en andere trainingen die je niet logt, zijn onzichtbaar.
- **Graden zijn variabel**, en een zachte of ondergewaardeerde route vertekent de intensiteit.
- **De verhouding heeft geschiedenis nodig.** Met minder dan een paar weken aan logs is de "conditie" laag en schommelt de verhouding sterk.

Voor Project-routes moet een persoonlijke graad afkomstig zijn van de beklimming of een geklommen lengte (of het CSV Ascent Grade-veld). Een effectieve graad overgenomen van de route is slechts een terugvaloptie, waardoor het uitgangspunt dat een Project op je maximum is niet vervalt.
