# Mapa wspinaczkowa

Strona Mapa i sektory pokazuje miejsca na całym świecie, w których się wspinałeś. Świecące znaczniki rosną wraz z liczbą zarejestrowanych przejść, w tym powtórzeń, i świecą mocniej przy wyższych wartościach. Liczba przejść nie oznacza unikalnych dróg; tabela wartości zawiera obie te miary.

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. Przybliż widok, aby je rozdzielić, lub wybierz znacznik, aby zobaczyć poszczególne miejsca i dokładne liczby. Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). Zakresy dat obejmują oba dni krańcowe; niepełne daty są pomijane, gdy określony jest zakres dat. Styl odpowiada stylowi przejścia lub stylowi drogi, podobnie jak w wykazie przejść. Każde miejsce prowadzi do dokładnego przefiltrowanego zapytania w wykazie przejść, które zachowuje stan po sortowaniu, stronicowaniu i wysłaniu formularza. Klastry wyświetlają tworzące je miejsca, zamiast tworzyć wprowadzający w błąd połączony filtr nazw.

Stabilne identyfikatory obszarów dostawcy pozwalają zachować spójność zmienionych nazw obszarów i rozdzielają rejony wspinaczkowe o tej samej nazwie. Bez identyfikatora obszaru grupowanie wykorzystuje dostawcę, znormalizowany kraj/nazwę i zaokrąglone współrzędne; nienazwane miejsca zastępczo korzystają z tożsamości drogi. Tymczasowy obszar nadrzędny o nazwie „To be deleted” jest wykluczony z miejsc na mapie i z listy rejonów; zawarte w nim przejścia pozostają w wykazie przejść i są zaliczane jako niezmapowane. Brakujące lub nieprawidłowe współrzędne są liczone osobno i nigdy nie są przenoszone do punktu 0,0. Prawidłowa lokalizacja w punkcie 0,0 nadal pozostaje ważna. Zapisane w pamięci podręcznej współrzędne rejonów mogą być przybliżone. Dane zastępcze pogody są ustalane niezależnie od współrzędnych mapy i nie przesuwają tych znaczników; zobacz [Pogoda](/docs/weather).

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. Obowiązuje istniejąca autoryzacja całej aplikacji. The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

Poniżej mapy rozwiń rejon, aby przeglądać jego sektory i otwierać odnośniki do wykazu przejść. Ta lista zawiera wszystkie zarejestrowane przejścia, niezależnie od filtrów mapy. Zapisane w pamięci podręcznej łańcuchy nadrzędne tworzą sektory zagnieżdżone; w przeciwnym razie drogi korzystają z bezpośrednio nadrzędnego sektora. Zapisana w pamięci podręcznej pogoda z wizyty pojawia się, gdy jest dostępna.
