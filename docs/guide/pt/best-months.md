# Melhores meses

O cartão **Melhores meses** compara a [sazonalidade do theCrag](https://www.thecrag.com/article/Seasonality) das zonas onde mais escala com a altura do ano em que **escalou nessas zonas**.

## De onde vêm os dados

theCrag guarda uma **curva de sazonalidade de 12 valores** para cada via (um valor por mês do calendário). O Crag Stats a armazena em cache em cada via durante a importação opcional de dados de vias (`ROUTE_DATA_IMPORT`, desativada por predefinição). Até que uma via tenha sido buscada pelo menos uma vez, não há sazonalidade para exibir.

## Como os agregamos

Para cada falésia em seu livro de ascensões:

1. **Seu volume** — conta suas ascensões por mês do calendário (todos os anos combinados).
2. **Sazonalidade do theCrag** — para cada via registada nessa zona, usa a curva de 12 meses em cache e pondera-a pelo **número de vezes que escalou essa via**. Vias com mais registos seus influenciam mais a média da falésia.

Exibimos até **seis** falésias classificadas pelo seu total de ascensões nelas, mas apenas falésias onde pelo menos uma via escalada tenha a sazonalidade em cache.

## Lendo o gráfico

- **Barras laranjas** — média ponderada da sazonalidade (mais alto = mais popular no theCrag naquele mês).
- **Barras cinzentas** — as suas ascensões nesse mês, nessa zona.

Se o pico das barras cinzentas cair em meses diferentes da faixa laranja, poderá estar a escalar fora da época de maior atividade ou ter uma amostra pequena.

## Atualizando a sazonalidade

Execute **Sincronizar** em Definições. Com a importação de dados de vias ativada, a sazonalidade é preenchida em segundo plano (com limite de taxa, até 100 vias por execução).

A página de Setores também pode mostrar o [clima nos seus dias de visita em cache](/docs/weather). Isto descreve as condições nos seus dias registados, independentemente da sazonalidade da via usada aqui.

## Pesquisar por mês

Abra a [Pesquisa de sazonalidade](/seasonality) a partir do cartão Melhores meses para navegar por todas as falésias e vias em seu livro de ascensões sincronizado com dados mensais em cache. Escolha um mês (por predefinição, o mês atual no fuso horário de apresentação), pesquise pelo nome de uma falésia, zona ou via e alterne entre **Falésias** e **Vias**. As pesquisas, o mês escolhido, a ordenação e as páginas ficam guardados no URL para poder guardar a pesquisa nos favoritos ou partilhá-la. Escolha **Ver vias** para restringir a uma falésia, ou **Pesquisar todas as falésias** para sair desse escopo.

Os resultados são classificados pelo valor do mês selecionado dividido pelo valor mais alto na curva anual desse resultado. Por exemplo, um valor de 5 com um pico anual de 10 mostra **50% do pico anual**. Os nomes servem como critério de desempate; também pode ordenar por nome. Não há um limite para o que é considerado “na temporada”. Uma curva apenas com zeros tem **Sem sinal sazonal** e é ordenada após curvas com um pico positivo. A faixa de meses e a tabela de valores expansível mostram todos os doze meses.

As curvas das falésias usam a mesma média ponderada por ascensão que o painel: vias com mais ascensões registadas têm mais influência; curvas de vias ausentes não entram na média. Pesquisar o nome de uma via pode encontrar sua falésia, mas não altera a curva completa dessa falésia. As falésias são mantidas separadas pela identidade da área do fornecedor, quando disponível. Cada falésia mostra quantas de suas vias registadas têm dados; a página também informa a cobertura entre as vias correspondentes. Curvas ausentes ou malformadas permanecem como desconhecidas e são omitidas dos resultados classificados.

Os resultados das vias levam a todos os seus registos no livro de ascensões para aquela via exata e para a página do guia no theCrag. O botão Voltar do seu navegador retorna à pesquisa. A pesquisa lê apenas o cache local e não aciona uma busca no fornecedor nem pesquisa em todo o catálogo do theCrag. Ative a importação opcional de dados de vias e a sincronização para aumentar a cobertura.

A sazonalidade descreve **padrões de escalada da comunidade**, não a previsão do tempo ou as condições medidas em suas visitas registadas. Consulte [Clima](/docs/weather) para essas observações dos dias de visita.
