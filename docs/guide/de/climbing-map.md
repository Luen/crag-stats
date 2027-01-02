# Kletterkarte

Die Seite „Karte & Sektoren“ zeigt dir, wo auf der Welt du bereits geklettert bist. Leuchtende Markierungen wachsen mit der Anzahl der getätigten Begehungen, einschließlich Wiederholungsbegehungen, und leuchten bei höheren Zahlen intensiver. Die Anzahl entspricht nicht den eindeutigen Routen; die Wertetabelle führt beide Maße auf.

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. Zoome hinein, um sie zu trennen, oder wähle eine Markierung aus, um einzelne Orte und genaue Zahlen zu sehen. Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). Datumsbereiche schließen beide Endtage ein; unvollständige Daten werden übersprungen, wenn eine Datumsgrenze vorhanden ist. Der Stil entspricht entweder dem Begehungsstil oder dem Routenstil, genau wie im Tourenbuch. Jeder Ort verlinkt auf eine exakt gefilterte Tourenbuch-Abfrage, die beim Sortieren, Paginieren und Absenden von Formularen erhalten bleibt. Cluster listen ihre enthaltenen Orte auf, anstatt einen irreführenden kombinierten Namensfilter zu erstellen.

Stabile Gebiets-IDs des Anbieters halten umbenannte Gebiete zusammen und gleichnamige Klettergebiete getrennt. Ohne Gebiets-ID nutzt die Gruppierung den Anbieter, normalisiertes Land/Namen und gerundete Koordinaten; unbenannte Kletterorte greifen auf die Routenidentität zurück. Das vorgelagerte Sammelgebiet namens „To be deleted“ ist von Kartenorten und der Klettergebietsliste ausgeschlossen; seine Begehungen verbleiben im Tourenbuch und gelten als nicht kartiert. Fehlende oder ungültige Koordinaten werden separat gezählt und niemals nach 0,0 verschoben. Ein legitimer Standort bei 0,0 bleibt weiterhin gültig. Zwischengespeicherte Klettergebiets-Koordinaten können ungenau sein. Wetter-Fallbacks werden getrennt von Kartenkoordinaten aufgelöst und verschieben diese Markierungen nicht; siehe [Wetter](/docs/weather).

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. Es gilt die bestehende Authentifizierung der gesamten App. The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

Klappe unterhalb der Karte ein Klettergebiet auf, um seine Sektoren zu durchsuchen und deren Tourenbuch-Links zu öffnen. Diese Liste enthält alle eingetragenen Begehungen, unabhängig von den Kartenfiltern. Zwischengespeicherte Hierarchieketten liefern verschachtelte Sektoren; andernfalls nutzen Routen ihren direkt übergeordneten Sektor. Zwischengespeichertes Wetter zum Zeitpunkt des Besuchs wird angezeigt, sofern verfügbar.
