# Dia da semana

O cartão **Dia da semana** mostra em que dias da semana escala. Foi inspirado no gráfico por dia da semana do [Dreeve](https://dreeve.app/) para o Strava. A distribuição é apresentada num **gráfico de rosca (circular)** com uma legenda de segunda-feira a domingo. Por predefinição, o cartão está à esquerda de **Sessões por semana** (meia largura), na linha por baixo das estatísticas **Mensais** e **Anuais**. Pode mover os dois cartões ao personalizar o painel.

## O que conta

- **Sessões** (predefinição) — um dia com pelo menos uma ascensão que corresponda aos filtros (como em [Sessões por semana](/docs/sessions-per-week))
- **Ascensões** — todos os registos desse dia da semana que correspondam aos filtros

O dia da semana vem da data `YYYY-MM-DD` da ascensão em UTC. As entradas do registo de escalada têm dia, mas não hora.

## Filtros

- **Todo o período** / **Últimas 12 semanas** — o intervalo mais curto abrange 84 dias, incluindo o dia de hoje
- **Sessões** / **Ascensões** — define o que representa o tamanho da fatia
- **Tudo** / **Desportiva** / **Tradicional** / **Boulder** — as opções de estilo usam as cores das modalidades da aplicação e correspondem aos filtros do registo de escalada (estilo escalado **ou** estilo da via). Top rope e outros estilos só aparecem em **Tudo**.

O navegador guarda as opções (`cs_weekday_range`, `cs_weekday_metric`, `cs_weekday_style`).

## Dia mais ativo

O centro do gráfico e a linha de resumo indicam o dia da semana com o valor mais alto da métrica escolhida (em caso de empate, decide a outra métrica). A fatia desse dia da semana e a linha correspondente da legenda ficam realçadas. **Ver valores por dia da semana**, por baixo do gráfico, lista o número exato de sessões, o número de ascensões e a proporção para quem usa um leitor de ecrã ou o teclado.
