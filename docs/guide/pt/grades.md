# Graus e faixas de grau

O Crag Stats mostra os graus da mesma forma que o [theCrag](https://www.thecrag.com/en/article/grades). Cada sistema de graduação é convertido numa escala interna única, e essa escala é dividida em cinco **faixas** codificadas por cores.

## As cinco faixas

<!-- component:grade-bands -->

Estas cores aparecem em cada pirâmide, chip de grau, gráfico CPR e detalhamento de faixas. Elas correspondem ao theCrag, para que um grau tenha a mesma aparência aqui e lá.

## Como os graus são comparados

- **Uma escala interna por tipo de escalada.** Vias (desportiva, tradicional, top rope, alpina…) são pontuadas na escala **Ewbank** (os números australianos). Os boulders são pontuados na **escala V**. Eles nunca são misturados numa única lista: um boulder V5 e uma via de grau 21 ficam em pirâmides diferentes.
- **O grau decide a escala, não o estilo.** Deep water solos e highballs recebem frequentemente graus V, mesmo que não sejam boulders. Esses permanecem na escala V: são contabilizados com os boulders nas ascensões mais difíceis e nos índices de grau, e recebem a sua própria pirâmide (por exemplo **DWS · V**), nunca uma de Ewbank.
- **Os seus sistemas de visualização** são escolhidos em **Definições → Visualização e visibilidade**, um para cada tipo de escalada. **Graus de via** (Ewbank, Francês ou YDS; Ewbank por predefinição) abrangem escalada desportiva, tradicional, top rope e outras modalidades com corda. **Graus de boulder** (escala V (Hueco) ou Fontainebleau; escala V por predefinição) abrangem boulders e highballs com graduação V. Os dois são independentes, pelo que pode mostrar vias em Francês com boulders em Font. Um link partilhado pode substituí-los uma vez com `?system=` (um sistema de via ou boulder) e `?boulderSystem=`.
- **Grau atribuído vs seu grau.** O theCrag armazena tanto o grau de consenso da via como o grau que lhe atribuiu. O Crag Stats prefere o grau na ascensão quando este se encontra no sistema correto, e recorre ao grau da via em caso contrário.
- **Leitura de escaladas individuais.** Projetos, histórico de projetos e o Logbook mostram primeiro o seu grau selecionado. Quando o grau original da via no theCrag difere, este aparece entre parênteses, por exemplo `6b (20)`. Para uma ascensão parcial de multi-pitch, o primeiro grau descreve as enfiadas que escalou; os parênteses mostram o grau original da via. Graus sem pontuação mantêm o seu texto original em vez de se tentar uma conversão.
- **Vias de várias enfiadas:** o grau efetivo de uma ascensão é o da enfiada mais difícil que escalou, mesmo que a via tenha uma enfiada mais difícil. Para sistemas que o processador de texto não consegue ler, como o UIAA, uma escalada completa ou um grau de enfiada correspondente utiliza a pontuação universal da ascensão. Outras enfiadas utilizam o ponto médio da sua faixa de dificuldade, quando disponível.
- **Números de boulder ambíguos:** o contexto do sistema de graus do fornecedor decide se um número simples significa escala V ou Ewbank. O país por si só nunca altera um grau nas linhas da API. As reparações preservam a evidência original da API. As exportações CSV não têm coluna de sistema de graus, pelo que as linhas de boulder australianas com dígitos simples (`9`, `1`) recebem uma sugestão de AU a partir do País / Caminho do Crag / fragmentos de URL australia; `V5` / `VB` explícitos permanecem na escala V. Tal como acontece com as importações de API, um grau de ascensão AU inferido não substitui um grau de via explícito na escala V.
- **Intervalos** como `V1/2` contam como o ponto médio (V1.5).
- **Pontuação universal do theCrag.** O theCrag pontua todos os graus, em cada sistema de graduação, numa única escala de dificuldade. As ascensões sincronizadas carregam essa pontuação, para que o Crag Stats possa classificar graus em qualquer sistema suportado pelo theCrag (UIAA, Saxónico, Nórdico, Polaco, Brasileiro e outros), mesmo aqueles que não consegue ler como texto. Números simples nesses sistemas (um UIAA `7`) nunca são confundidos com Ewbanks.
- **Graus intermédios.** As conversões de Francês, YDS e Fontainebleau também utilizam as pontuações do theCrag, pelo que os graus sem um equivalente Ewbank ou V exato (Francês `5c+`, `6a` e `7a+`, Font `6A+` e `7C+`) continuam a ser classificados estritamente entre os seus vizinhos (`7a` < `7a+` < `7b`). As pirâmides de Francês, YDS e Font agrupam pelo grau mais próximo nesse sistema de visualização, sendo que os empates no ponto médio vão para o grau mais difícil. Cada linha liga ao seu próprio intervalo de graus no logbook. As pirâmides de Ewbank e escala V mantêm as linhas de graus inteiros. A sua faixa também provém da pontuação do theCrag, pelo que um `6a` Francês permanece Intermédio e um `7a+` permanece Experiente.
- **Uploads de CSV** não têm coluna de pontuação, pelo que os seus graus são lidos a partir do texto. Graus em Francês, YDS, Ewbank, V e Font são convertidos como descrito acima; graus noutros sistemas podem aparecer sem conversão.

## Tabelas de conversão

As conversões entre sistemas são aproximadas: os graus são culturais, e um "6c" num crag nem sempre é um "23" noutro. As tabelas abaixo são geradas a partir do mesmo código que o painel utiliza.

### Vias (Ewbank ↔ Francês ↔ YDS)

<!-- component:route-conversions -->

### Boulders (Escala V ↔ Fontainebleau)

<!-- component:boulder-conversions -->

## Fontes

- theCrag: [Graus e conversões de graus](https://www.thecrag.com/en/article/grades)
- theCrag: [Graus no theCrag](https://www.thecrag.com/en/article/gradesonthecrag)

## Registos de graus do painel

O painel começa com **Ascensão mais difícil** e **À vista / flash mais difícil**. Eles mostram o seu grau de sucesso mais elevado de sempre e o grau de sucesso mais elevado à primeira tentativa, nos seus sistemas selecionados. Tentativas e escaladas sem pontuação não são qualificadas. Vias e boulders têm resultados separados; DWS e highballs com graduação V contam juntamente com os boulders. Ascensões parciais de multi-pitch utilizam a enfiada mais difícil que escalou. Cada resultado nomeia o seu registo e liga à ascensão qualificada. Quando os recordes de à vista e flash empatam, o à vista é mostrado. Um registo em falta mostra um traço e uma explicação.
