# Mapa de escalada

A página Mapa e setores mostra onde escalaste pelo mundo fora. Marcadores brilhantes aumentam com a contagem de ascensões registadas, incluindo repetições, e brilham mais intensamente em contagens mais elevadas. As contagens não são vias únicas; a tabela de valores lista ambas as métricas.

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. Faz zoom para os separar, ou seleciona um marcador para veres locais individuais e contagens exatas. Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). Os limites de data incluem ambos os dias extremos; as datas incompletas são ignoradas quando existe um limite de data. O estilo corresponde ao estilo da ascensão ou ao estilo da via, tal como no logbook. Cada local liga a uma consulta filtrada exata do logbook que resiste à ordenação, paginação e submissão de formulários. Os agrupamentos listam os seus locais constituintes em vez de construírem um filtro de nome combinado enganador.

IDs de área de fornecedores estáveis mantêm áreas renomeadas juntas e falésias com o mesmo nome separadas. Sem um ID de área, o agrupamento utiliza o fornecedor, país/nome normalizado e coordenadas arredondadas; locais sem nome recorrem à identidade da via. A área de retenção a montante denominada "To be deleted" é excluída dos locais do mapa e da lista de falésias; as suas ascensões permanecem no logbook e contam como não mapeadas. Coordenadas em falta ou inválidas são contadas separadamente, nunca movidas para 0,0. Uma localização legítima em 0,0 continua a ser válida. As coordenadas em cache das falésias podem ser aproximadas. As alternativas meteorológicas são resolvidas separadamente das coordenadas do mapa e não movem estes marcadores; consulta [Weather](/docs/weather).

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. A autenticação existente de toda a aplicação é aplicável. The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

Abaixo do mapa, expande uma falésia para explorares os seus setores e abrir as respetivas ligações do logbook. Esta lista inclui todas as escaladas registadas, independentemente dos filtros do mapa. Cadeias de ancestrais em cache fornecem setores aninhados; caso contrário, as vias utilizam o seu setor pai imediato. A meteorologia da visita em cache aparece quando disponível.
