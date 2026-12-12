# Mappa arrampicata

La pagina Mappa e settori mostra dove hai arrampicato nel mondo. I segnaposto luminosi crescono con il numero di salite registrate, incluse le ripetizioni, e brillano più intensamente per i conteggi più elevati. I conteggi non indicano le vie uniche; la tabella dei valori elenca entrambe le misurazioni.

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. Ingrandisci per separarli, oppure seleziona un segnaposto per vedere i singoli luoghi e i conteggi esatti. Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). I limiti di data includono entrambi i giorni estremi; le date incomplete vengono saltate quando è presente un limite di data. Lo stile corrisponde allo stile di salita o allo stile della via, come nel logbook. Ogni luogo rimanda a una query esatta e filtrata del logbook che si conserva dopo l'ordinamento, la paginazione e l'invio del modulo. I cluster elencano i luoghi che li costituiscono anziché costruire un filtro per nome combinato fuorviante.

Gli ID di area stabili del provider mantengono unite le aree rinominate e separate le falesie con lo stesso nome. Senza un ID area, il raggruppamento utilizza il provider, il paese/nome normalizzato e le coordinate arrotondate; i luoghi senza nome utilizzano l'identità della via. L'area temporanea a monte chiamata "To be deleted" è esclusa dai luoghi sulla mappa e dall'elenco delle falesie; le sue salite rimangono nel logbook e vengono conteggiate come non mappate. Le coordinate mancanti o non valide vengono conteggiate separatamente, senza mai essere spostate a 0,0. Una posizione legittima a 0,0 rimane comunque valida. Le coordinate delle falesie in cache possono essere approssimative. I dati meteo di riserva vengono risolti separatamente dalle coordinate della mappa e non spostano questi segnaposto; vedi [Meteo](/docs/weather).

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. Si applica l'autenticazione esistente per l'intera applicazione. The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

Sotto la mappa, espandi una falesia per esplorare i suoi settori e aprire i relativi link al logbook. Questo elenco include tutte le salite registrate, indipendentemente dai filtri della mappa. Le catene gerarchiche in cache forniscono settori annidati; in caso contrario le vie utilizzano il settore padre diretto. Il meteo memorizzato in cache per la visita viene mostrato quando disponibile.
