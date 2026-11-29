# Tipos de registo

O **tipo de registo** descreve _como_ escalou, para além de indicar se chegou ao topo. Um onsight vale mais do que um red point na mesma via. Por isso, o theCrag (e o Crag Stats) distinguem os dois tipos.

Nas tabelas abaixo, **Encadeamento** significa que o Crag Stats contabiliza o registo como uma ascensão bem-sucedida (clean), por exemplo nas ascensões bem-sucedidas, nas taxas de encadeamento e nas pirâmides. **Tentativa** significa que a ascensão ficou registada como tentativa. Aparece a cinzento nos gráficos, continua a contar para o volume de escalada e pode identificar uma via como projeto.

<!-- component:tick-types -->

## Como são usados os registos

- As **pirâmides e os gráficos** usam cores consistentes: onsight a verde, flash a amarelo, red point a vermelho, pink point a rosa, encadeamento/clean a azul e tentativas a cinzento.
- O **CPR** ajusta o grau consoante o tipo de registo (um onsight conta como mais difícil do que um red point). Consulte [CPR](/docs/cpr).
- Os **projetos** são vias com tentativas e ainda sem encadeamento. Uma via encadeada à primeira (onsight ou flash) nunca é um projeto.
- A **carga de treino** atribui a uma tentativa 0,8× o valor de um encadeamento, porque trabalhar uma via também exige esforço. Consulte [Carga de treino](/docs/training-load).

## Tipos de registo contabilizados nas análises

No theCrag, as tentativas sem encadeamento (como `Working`, `Attempt`, `Hang dog` ou `Retreat`) ficam registadas como ascensões. Se registar muitas tentativas durante um projeto, incluir todas nos totais do painel pode alterar a contagem principal de ascensões, a proporção por estilo e o tipo de escalador.

Em **Definições → Exibição e visibilidade → Tipos de registo contados**, pode escolher como o Crag Stats trata cada tipo de registo:

- **Ativar (Contar em todo o lado):** Incluído na contagem principal de ascensões, na distribuição por modalidade, nas zonas e setores, nas pirâmides, nos totais do mapa, nos números de Eddington, nas repetições, nos eixos do perfil do escalador, nos mapas de calor da atividade, na carga de treino, nos emblemas, nos projetos e nos objetivos.
- **Apenas projetos e objetivos (Fora dos totais):** Excluído da contagem principal de ascensões, das proporções por modalidade, das zonas, dos setores, das pirâmides, dos totais do mapa, dos números de Eddington, das repetições e dos eixos do perfil do escalador. Continua a contar para detetar projetos, medir a atividade das sessões (mapa de calor, sequências, sessões por semana e gráficos por dia da semana), calcular a fadiga da carga de treino, atribuir emblemas e avaliar objetivos de grau.
- **Ocultar (Excluir completamente):** Excluído de todas as análises, dos projetos, dos objetivos e dos emblemas.

O registo de escalada conserva e apresenta todas as ascensões registadas, com todos os filtros disponíveis, independentemente desta definição. Para saber que emblemas seguem cada opção, consulte [Emblemas](/docs/badges).

Se esta configuração excluir algumas ascensões, o painel também recalcula os valores de perfil normalmente fornecidos pelo theCrag (ascensões ao ar livre e em espaços interiores, vias registadas, altura total e tipo de escalador). Assim, todos os totais da página descrevem o mesmo conjunto de registos. Para voltar aos totais do theCrag, reponha a configuração com a predefinição **Todos os registos**.

## Fonte

As definições foram adaptadas do artigo [Tipos de registo](https://www.thecrag.com/en/article/ticktypes) do theCrag. Os tipos de registo disponíveis variam consoante o estilo de escalada.
