# Objetivos

Os Objetivos transformam uma meta no teu logbook do theCrag numa barra de progresso no painel e na página de **Objetivos**. Objetivos de altura e de dias de escalada preenchem-se linearmente. Os objetivos de **Grau** utilizam um modelo aproximado de **preparação por pirâmide**, para que estar um grau abaixo da meta já não pareça quase concluído.

## Tipos de objetivos

| Tipo                | O que significa "concluído"                                  | Barra de progresso                    |
| ------------------- | ------------------------------------------------------------ | ------------------------------------- |
| **Grau este ano**   | Um encadeamento no grau da meta ou acima, no ano do objetivo | Preparação por pirâmide (abaixo)      |
| **Altura este ano** | Metros escalados nesse ano                                   | Linear: metros ÷ meta                 |
| **Dias este mês**   | Dias de escalada distintos no mês civil atual                | Linear: dias ÷ meta                   |
| **Personalizado**   | Tu marcas como concluído                                     | Manual (sem preenchimento automático) |

O âmbito do local (exterior / interior / qualquer) filtra quais as ascensões contabilizadas. Os objetivos de grau têm como predefinição **exterior**.

Os objetivos de altura **armazenam sempre metros**. O formulário de criação solicita a meta na tua unidade de altura selecionada (metros ou pés) e converte pés antes de guardar; os rótulos de progresso e da meta também seguem essa unidade. Alterar as unidades mais tarde volta a rotular o objetivo sem alterar a meta guardada. Vê as [Definições de visualização](/docs/display-settings).

Os objetivos de grau mantêm a sua escala de **Vias** ou **Boulders**. As metas e os rótulos de progresso seguem o sistema de graus correspondente nas Definições; alterar o sistema de visualização não altera a meta ou a percentagem. Os títulos de objetivos sugeridos também seguem as Definições, enquanto os títulos personalizados permanecem como foram inseridos. Nas **Preferências de grau** de um objetivo, podes escolher a sua escala e se queres utilizar um título automático.

Se um objetivo indicar **Escala de grau necessária**, o seu progresso estará indisponível até que o proprietário escolha **Vias** ou **Boulders**. O seu título e a meta guardada são preservados; um título que mencione um grau não decide a sua escala.

## Preparação de grau

Um objetivo de grau exige um **encadeamento ≥ meta** (pontuação canónica, geralmente Ewbank para vias ou escala-V para boulders) no ano do objetivo. A barra **não** é `melhor encadeamento ÷ meta` — isso fazia com que 22→23 parecesse ~96% quando ainda precisavas do encadeamento a 23.

Em vez disso, o modelo avalia quão construída está a tua pirâmide abaixo da meta **N**, e depois quanto trabalhaste perto dela:

1. **Concluído (100%)** quando o teu melhor encadeamento qualificado já é ≥ N.
2. **Base** quando tens um encadeamento a N−1 (~35%) ou apenas a N−2 (~10%).
3. **Preenchimento da pirâmide** a partir de vias distintas com um encadeamento nesses patamares — necessidade aproximada de cerca de **2 vias a N−1** e **4 a N−2** (até cerca de +20% e +25%).
4. **Preenchimento por tentativas** de registos sem encadeamento (projetos) com pontuação efetiva **≥ N−1** — até cerca de +20%, com uma necessidade aproximada **ajustada ao horizonte** para que os projetos a curto prazo avancem mais depressa por tentativa do que os de longo curso.
5. **Limite do modelo base em 94%.** A primeira sessão qualificada estabelece a linha de base; cada dia de escalada distinto adicional com registos de trabalho a ≥ N−1 adiciona um ponto de preparação, até 99%. Apenas um encadeamento qualificado atinge os 100%. Múltiplas vias ou tentativas no mesmo dia contam como uma sessão; datas em falta, inválidas ou futuras não contam. O crédito da sessão segue o ano e o local do objetivo, e não altera os rácios dos objetivos de altura ou de dias de escalada.

A evidência de encadeamento utiliza o mesmo filtro de ano e local que a conclusão: **grau efetivo** (enfiada mais difícil escalada numa via de várias enfiadas) e **vias distintas** por patamar da pirâmide (encadeamentos repetidos numa via contam apenas uma vez). As tentativas contam cada registo de trabalho qualificado (repetições na mesma via continuam a fazer avançar a barra).

A linha de progresso mostra o teu melhor encadeamento, as contagens de vias N−1 / N−2, evidência de tentativas quando presente e uma breve dica de horizonte:

| Distância para a meta               | Dica        | Necessidade aproximada de tentativas (≈ preencher a faixa de tentativas) |
| ----------------------------------- | ----------- | ------------------------------------------------------------------------ |
| 1 grau                              | Curto prazo | ~15 tentativas                                                           |
| 2 graus                             | Médio       | ~35 tentativas                                                           |
| Mais amplo / ainda sem encadeamento | Longo curso | ~75 tentativas                                                           |

## Próximo grau sugerido

Na página de **Objetivos**, quando tens encadeamentos outdoor nos últimos **dois anos**, o Crag Stats pode oferecer uma sugestão aproximada: pega no teu encadeamento outdoor mais difícil (via e/ou boulder, mantidos separados) e foca-te no **próximo passo de grau** este ano (V5 → V6, 25 → 26). As sugestões nunca criam um objetivo até clicares em **Adicionar objetivo**. Se já estiveres a acompanhar essa meta outdoor para o ano, o marcador indica **Já a acompanhar**.

## O que vês

- Cartão "Objetivos ativos" do **Painel**: até alguns objetivos em aberto com as mesmas percentagens e rótulos.
- Página de **Objetivos**: marcadores opcionais de próximo grau sugerido, listas completas de Ativos / Alcançados, criar/editar e o mesmo texto de preparação para objetivos de grau.

## Ressalvas

- **Aproximado.** Os números da pirâmide são uma regra geral de treino, não uma previsão de que irás encadear N.
- **Pontuações do mesmo sistema.** Os patamares de suporte são os intervalos de pontuação [N−1, N) e [N−2, N−1), pelo que encadeamentos fracionários abaixo de uma meta ainda a suportam. As pontuações utilizam a pontuação canónica do objetivo; sistemas de graduação mistos não são convertidos dentro da barra.
- **Escala, ano e local.** Evidências de via e de escala-V nunca se misturam. Registos mais antigos fora do ano do objetivo, ou no local errado, não contribuem para a preparação. DWS e highballs com graduação-V contam para objetivos de boulder, utilizando o sistema de graduação em vez do estilo de equipamento.
- **As tentativas são aproximadas.** Apenas vemos registos sem encadeamento com um grau ≥ N−1 — não cada entrada num projeto sem graduação.
- **Objetivos personalizados** nunca são preenchidos automaticamente a partir do logbook.

Os objetivos de altura e de dias permanecem como rácios lineares simples, para que um quilómetro ou um mês a meio pareça estar a metade.
