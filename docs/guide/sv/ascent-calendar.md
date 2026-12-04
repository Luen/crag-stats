# Bestigningskalender

**Bestigningskalendern** är en årslång värmekarta över dagar då du har loggat klättringar. Cellerna länkar till `/logbook?day=` för det datumet.

## Intensitet

Färgerna skalas efter hur många bestigningar du loggade den dagen (tom → få → många), med samma gröna färgskala. Försök räknas in i intensiteten; verktygstipset visar fortfarande antalet klarade bestigningar separat.

## Grad

Varje dag färgsätts efter dagens **svåraste klarade bestigning**, med samma färgpalett från Nybörjare → Elit som används för gradbrickor på andra ställen. Dagar med endast försök (ingen klarad bestigning) får en dämpad fyllning för ”försök”. När en dag blandar boulder- och ledgrader väljer kalendern det högre band-id:t – banden är inte helt jämförbara mellan olika graderingssystem.

Ditt val av Intensitet / Grad sparas i webbläsaren (`cs_heatmap_mode`).

## Väder

När den valfria [vädercachen](/docs/weather) innehåller någon av dina klätterdagar visas ett tredje läge, **Väder**. Varje klätterdag färgsätts efter förhållandena vid dagens första utomhusbestigning med cachat väder: snö, regn, varmt (35°C+), minusgrader, fint väder (15–25°C och torrt) eller milt, enligt samma regler som för märkena. Dagar utan cachat väder (inomhusgym, inga koordinater eller ännu inte hämtat) förblir dämpat grå. Verktygstipsen visar högsta och lägsta temperatur samt nederbörd, och en tabell under **Visa vädervärden** nedanför kalendern ger samma siffror i textform för det valda året.

Kalendercellerna behåller det loggade kalenderdatumet i alla webbläsares tidszoner, även vid övergångar mellan sommar- och vintertid. De konverterar inte klätterdagar till lokala tidsstämplar.
