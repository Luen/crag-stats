# Klätterkarta

Sidan Karta & sektorer visar var i världen du har klättrat. Lysande markörer växer i takt med antalet loggade bestigningar, inklusive upprepade bestigningar, och lyser starkare vid högre antal. Antalen avser inte unika leder; värdetabellen visar båda måtten.

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. Zooma in för att separera dem, eller välj en markör för att se enskilda platser och exakta antal. Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). Datumgränser inkluderar båda änddagarna; ofullständiga datum hoppas över när en datumgräns är angiven. Stil matchar antingen bestigningsstil eller ledstil, precis som i loggboken. Varje plats länkar till en exakt filtrerad loggboksfråga som bevaras vid sortering, sidindelning och formulärskickning. Kluster listar sina ingående platser i stället för att skapa ett vilseledande kombinerat namnfilter.

Stabila områdes-ID:n från leverantören håller ihop omdöpta områden och håller isär klippor med samma namn. Utan ett områdes-ID använder grupperingen leverantör, normaliserat land/namn och avrundade koordinater; namnlösa platser faller tillbaka på ledens identitet. Uppströms uppsamlingsområde med namnet "To be deleted" undantas från kartplatser och klipplistan; dess bestigningar finns kvar i loggboken och räknas som ej kartlagda. Saknade eller ogiltiga koordinater räknas separat och flyttas aldrig till 0,0. En faktisk plats vid 0,0 är fortfarande giltig. Cachade koordinater för klippor kan vara ungefärliga. Reservlösningar för väder bestäms separat från kartkoordinater och flyttar inte dessa markörer; se [Väder](/docs/weather).

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. Befintlig autentisering för hela appen gäller. The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

Under kartan kan du expandera en klippa för att bläddra bland dess sektorer och öppna deras loggbokslänkar. Den här listan innehåller alla loggade klättringar, oberoende av kartfiltren. Cachade överordnade kedjor ger nästlade sektorer; annars använder leder sin närmaste överordnade sektor. Cachat besöksväder visas när det finns tillgängligt.
