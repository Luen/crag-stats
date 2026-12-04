# Repetitioner vs nya leder

Kortet **Repetitioner vs nya leder** visar hur stor del av din klättring som går till leder du har loggat tidigare, jämfört med leder som är nya för dig. Det placeras efter **Ledpopularitet** som standard (halv bredd), och Anpassa instrumentpanelen kan flytta det.

## Vad som räknas

Varje loggad bestigning räknas, såväl sänd som försök, så länge den har ett giltigt kalenderdatum och ett led-ID från leverantören.

- Ett **första besök** är varje bestigning den första dagen du loggade den leden. Ett försök och en sänd samma första dag är båda första besök.
- En **repetition** är varje bestigning en senare dag på samma led.

Leder matchas via sitt theCrag-led-ID, aldrig efter namn, så två olika leder som heter "Arete" hålls isär. Dagar är de angivna klätterdatumen i din loggbok, utan någon tidszonsförskjutning.

## Filter

- **All tid** eller **Senaste 12 månaderna**. Det korta intervallet är de 365 dagarna som slutar idag. Huruvida en bestigning är en repetition beror alltid på hela din historik, så en led som du först klättrade för tre år sedan räknas som en repetition i år.
- **Alla**, **Sport**, **Trad** eller **Boulder**. Dessa matchar loggbokens stilfilter (klättrad stil **eller** ledstil). Top-rope och andra stilar visas endast under **Alla**.

Dina val sparas i den här webbläsaren (`cs_repeats_range`, `cs_repeats_style`).

## Etiketter

När den aktuella vyn har minst 20 bestigningar lägger kortet till en kort, beskrivande etikett:

| Etikett                  | Regel                                        |
| ------------------------ | -------------------------------------------- |
| **Utforskare**           | Minst 75 % av bestigningarna är första besök |
| **Repetitionsklättrare** | Minst 50 % av bestigningarna är repetitioner |
| **Lite av båda**         | Allt däremellan                              |

Tröskelvärdena använder exakta andelar; procenttalen på kortet är avrundade. Ingen stil är bättre än den andra: projektering, träningsvarv och favoritrundor visas alla som repetitioner.

## Mest repeterade

Upp till fem leder som du återvände mest till i den aktuella vyn, rankade efter antalet olika dagar du klättrade dem, därefter efter bestigningar och sedan efter den senaste dagen. Var och en länkar till sina loggboksposter.

## När det visas

Kortet förblir dolt tills du har minst 20 daterade bestigningar med ett led-ID.

## Relaterade märken

**Explorer**, **Wanderer**, **Route Collector**, **Guidebook Explorer**, **Old Faithful** och **Home Turf** använder samma regler för första besök och repetitioner. Se [Märken](/docs/badges).
