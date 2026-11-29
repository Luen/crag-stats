# Definições de visualização

**Definições → Visualização e visibilidade** definem como as datas e as medições aparecem em todo o site. As escolhas aplicam-se a todos os visitantes, não apenas ao navegador do proprietário, e entram em vigor no próximo carregamento da página.

## Formato da data

| Opção          | Exemplo     |
| -------------- | ----------- |
| **Auto**       | 27 out 2026 |
| **DD/MM/AAAA** | 27/10/2026  |
| **MM/DD/AAAA** | 10/27/2026  |
| **AAAA-MM-DD** | 2026-10-27  |

**Auto** segue o idioma de apresentação do site (`DISPLAY_LOCALE`), para que a leitura seja natural para a maioria dos visitantes sem configuração extra.

O formato altera os dias de calendário visíveis no painel, no livro de ascensões, nas páginas meteorológicas, nos emblemas, nos objetivos, nos marcos e nos gráficos. Os links de filtros, os atributos `datetime`, os dados dos gráficos e os parâmetros de URL mantêm os seus valores ISO `YYYY-MM-DD`, para que um link partilhado aponte sempre para o mesmo dia.

## Unidades de medida

Cada medição tem a sua própria definição, para que possas combiná-las livremente:

| Medição          | Opções                          |
| ---------------- | ------------------------------- |
| **Altura**       | Metros (m), pés (ft)            |
| **Distância**    | Quilómetros (km), milhas (mi)   |
| **Temperatura**  | Celsius (°C), Fahrenheit (°F)   |
| **Vento**        | km/h, mph                       |
| **Precipitação** | Milímetros (mm), polegadas (in) |

As predefinições preenchem as cinco opções de uma só vez:

- **Métrico**: metros, quilómetros, Celsius, km/h e milímetros.
- **Imperial (EUA)**: pés, milhas, Fahrenheit, mph e polegadas.
- **RU (Misto)**: metros, milhas, Celsius, mph e milímetros.

As predefinições são apenas um atalho: alterar uma unidade individual posteriormente resulta numa combinação personalizada, e o formulário de Definições mostra quais os valores que estão armazenados.

## O que permanece métrico

A base de dados armazena sempre as alturas em metros, as distâncias em quilómetros, as temperaturas em °C, o vento em km/h e a precipitação em milímetros. A conversão ocorre apenas quando uma página é renderizada, pelo que a alteração de unidades nunca reescreve o teu livro de ascensões, objetivos ou importações.

- A **exportação de CSV** mantém as suas colunas métricas canónicas.
- Os **limiares dos emblemas** (marcas de altura, calor, geada, chuva, vento, etc.) são definidos no sistema métrico. Apenas o texto é convertido; por exemplo, **Onda de Calor** lê-se "35°C ou mais quente" em métrico e "95°F ou mais quente" em Fahrenheit. As mesmas escaladas ganham os mesmos emblemas de qualquer forma.
- Os **filtros meteorológicos**, tais como os filtros de calor, geada, chuva, neve e vento do livro de ascensões, mantêm os seus limiares métricos.
- As **conversões são arredondadas** para visualização, pelo que um valor apresentado em pés, milhas ou polegadas é aproximado, em vez de ser uma segunda leitura armazenada.

## Substituições pontuais

O painel aceita `?units=metric`, `?units=imperial` ou `?units=uk` para pré-visualizar uma predefinição sem a guardar. Parâmetros individuais substituem uma medição de cada vez: `unitHeight`, `unitDistance`, `unitTemp`, `unitWind` e `unitPrecip` (por exemplo, `?unitTemp=fahrenheit&unitWind=mph`). Estes aplicam-se apenas ao carregamento dessa página e não alteram as Definições.

## Onde as definições aparecem

As escolhas de data e unidade aplicam-se ao painel, ao livro de ascensões, ao calendário de atividades, à carga de treino, às páginas meteorológicas, aos setores, ao mapa de escalada, aos objetivos, aos emblemas, aos marcos, aos cartões incorporados e ao instantâneo offline. Os sistemas de graus são independentes: vê [Graus](/docs/grades).
