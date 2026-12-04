# Klättrartyp

Översikten ger dig en **klättrartyp**, till exempel _Sportklättrare_ eller _Klippklättrare_. Den visas längst upp i översikten och i kortet "Klättrartyp".

## Så avgörs den

1. **theCrag först, så länge alla ticktyper räknas.** Om ditt theCrag-konto har en inställd klättrartyp (som synkas via API:et) använder Crag Stats den rakt av. Så snart du ställer in någon ticktyp på _Endast projekt och mål_ eller _Dölj_ i Inställningar beräknas etiketten om utifrån dina räknade bestigningar i stället, så att projektförsök inte håller dig kvar i fel disciplin.
2. **Annars utifrån din loggbok.** Varje räknad bestigning räknas till sin disciplin (säkringsstil): Sport, Trad, Boulder, Topprep, Alpin, Aid, Djupvattensolo och så vidare. Som standard räknas även försök, men du kan konfigurera [räknade ticktyper](/docs/tick-types) i Inställningar för att förhindra att projektförsök (som att jobba på boulderproblem) snedvrider din klättrartyp.
3. **40 %-regeln.** Om en enskild disciplin utgör **minst 40 %** av alla dina räknade bestigningar, _och_ den disciplinen är **Sport, Trad eller Boulder**, blir du "Sportklättrare", "Tradklättrare" eller "Boulderklättrare".
4. **Allt annat** blir **Klippklättrare**. Det gäller när ingen disciplin når 40 %, eller när den största andelen är något som till exempel Topprep.

Den färgade stapeln i kortet visar varje disciplins andel med samma färger som överallt annars: Sport blå, Trad orange och Boulder röd.

## Varför 40 %?

De flesta klättrare blandar discipliner. En gräns klart under 50 % fångar ändå upp en tydlig inriktning (till exempel 47 % sport, 24 % boulder och 24 % trad) utan att tvinga in en allroundklättrare i ett enda fack. Klättrare som fördelar sin tid ganska jämnt förblir "Klippklättrare".

## Ändra den

- Ställ in en klättrartyp på din theCrag-profil och synka,
- justera dina räknade ticktyper i Inställningar om projektförsök snedvrider din disciplinfördelning, eller
- logga mer av den stil du identifierar dig med. Etiketten uppdateras vid nästa sidladdning.
