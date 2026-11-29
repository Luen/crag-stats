# Tipos de rocha

o theCrag armazena a geologia de muitas vias como uma etiqueta estruturada de **Tipo de rocha** (por exemplo, Granito ou Arenito). O Crag Stats lê essa etiqueta a partir do logbook sincronizado / cache de vias — nunca faz scraping de páginas nem adivinha a rocha a partir do nome da falesia.

## Cartão de tipos de rocha

O cartão **Tipos de rocha** do painel contabiliza as ascensões cuja via possui uma etiqueta de Tipo de rocha e mostra a quota de cada nome. O tipo dominante pode exibir um pequeno texto explicativo sobre a geologia. Cada nome liga ao logbook filtrado com `?rock=`.

Vias sem etiqueta de Tipo de rocha são excluídas do gráfico, pelo que as percentagens descrevem apenas as escaladas etiquetadas.

## Cartão de Rocha e desempenho

Assim que **20 ou mais** dias de escalada incluam pelo menos um encadeamento ou tentativa numa via com etiqueta de Tipo de rocha, o cartão **Rocha e desempenho** compara o resultado dessas escaladas por tipo de rocha. Antes disso, mostra quantos dias etiquetados tens até ao momento. O cartão permanece oculto enquanto não existirem encadeamentos ou tentativas etiquetadas, e pode ser movido ou ocultado em Definições → Painel.

**O que é contabilizado.** Encadeamentos e tentativas (a mesma classificação de ticks que em qualquer outro lugar) em vias com uma etiqueta de Tipo de rocha. Escaladas sem etiqueta são reportadas apenas como cobertura (“mais N … não têm etiqueta de tipo de rocha”).

**Métricas** (os mesmos conceitos que em [Clima e desempenho](/docs/weather)):

- **Taxa de encadeamento:** encadeamentos como uma quota do total de encadeamentos e tentativas nessa rocha.
- **Próximo do limite:** a quota de encadeamentos graduados dentro de 2 graus (1 grau-V na escala V) do teu encadeamento mais difícil no **mesmo estilo e escala de graduação** nos 365 dias anteriores a esse dia. A escala V e os graus de via nunca são misturados.
- **Onsight/flash:** onsights e flashes como uma quota dos encadeamentos nessa rocha.

**Ler os dados com honestidade.**

- Uma rocha precisa de pelo menos **10** ascensões (para o denominador dessa métrica) ao longo de pelo menos **3** dias antes de mostrar uma taxa.
- **Mais Alto** / **Mais Baixo** utiliza o mesmo teste de robustez por agrupamento cluster-robust que o desempenho meteorológico: cada grupo de rocha e dia é uma unidade, pelo que uma única sessão grande não pode inventar um padrão sozinha.
- A escolha da falesia, viagens e projetos podem confundir os dados do tipo de rocha. Trata as diferenças como correlação, não como causa.
- Quando tens muitos nomes de rocha distintos, os menos frequentes são agrupados em **Outros** (sem link para o logbook). As faixas nomeadas ligam a `/logbook?rock=…` com a mesma correspondência insensível a maiúsculas que o cartão de Tipos de rocha.

A visualização do cartão nunca aciona um pedido ao fornecedor, e as notas privadas nunca são utilizadas.

A referência "próximo do limite" inclui os teus encadeamentos do mesmo estilo e mesma escala, mesmo quando essas vias de referência não têm etiqueta de rocha. Quando está disponível, usa o grau da enfiada mais difícil que foi escalada. Inclui o dia que fica 365 dias antes da data em análise e exclui todos os encadeamentos da própria data em análise. O desempenho por rocha e por clima partilham este cálculo de referência; o clima restringe adicionalmente as suas referências de encadeamento a escaladas ao ar livre.
