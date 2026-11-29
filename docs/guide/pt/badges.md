# Badges

A maioria dos badges celebra marcos na escalada: o seu primeiro treino ou encadeamento, totais de ascensões, graus e muito mais. Estes utilizam as datas das escaladas relevantes no seu livro de registos. Importar uma escalada mais antiga pode, portanto, antecipar um marco de escalada.

**Primeiros Movimentos** celebra a integração do seu livro de registos no Crag Stats. A sua data corresponde à primeira importação ou sincronização bem-sucedida que contenha pelo menos uma ascensão, e a sua contagem é guardada com essa importação. Sincronizações posteriores e importações de escaladas mais antigas não a alteram. Não possui ligação a uma escalada individual. Os carimbos temporais de importação utilizam o fuso horário de exibição do site.

Se uma base de dados mais antiga não tiver uma data de importação guardada, a próxima importação bem-sucedida que não esteja vazia irá fornecê-la. As datas guardadas existentes são preservadas.

Limpar os dados locais redefine este marco juntamente com o livro de registos; a próxima importação bem-sucedida e não vazia iniciará um novo.

## Ordem

Os badges obtidos são listados pela escalada que os rendeu, começando pela mais recente. O cartão do painel mostra os últimos oito. Os badges obtidos no mesmo dia mantêm a sua ordem na galeria. O badge Primeiros Movimentos e as estimativas de ascensão da comunidade não estão associados a uma escalada, pelo que aparecem depois de todos os badges com data de escalada.

## Tipos de registos contabilizados

A definição **Tipos de registos contabilizados** em Definições → Visualização e visibilidade decide quais das suas ascensões registadas cada badge segue. Consulte [Tipos de registo](/docs/tick-types) para obter informações sobre a definição em si.

- Tipos de registos configurados como **Apenas projetos e objetivos** ficam fora das ascensões principais e dos totais do painel, mas continuam a ganhar badges: **A Persistência Compensa**, as sequências de dias consecutivos, **Dia de Várias Enfiadas**, **Semana de Viagem**, os marcos de altura e outros badges de atividade continuam a contabilizá-los. Os marcos de altura, portanto, continuam a crescer a partir de entradas de projeto, mesmo que os seus totais de ascensões permaneçam baixos.
- Tipos de registos configurados como **Ocultar** não ganham nada: essas ascensões são excluídas tanto dos badges como de qualquer outra análise.

A distinção é deliberada. Os totais principais filtram o que encadeou, enquanto os badges descrevem o que fez — uma entrada de projeto continua a ser um dia na rocha e continua a contar para os badges que celebram isso. Se um badge que espera não apareceu, verifique se o seu tipo de registo está oculto em vez de estar apenas fora dos totais.

## Distância escalada

Os badges de altura contam a altura total das suas escaladas registadas: 1, 5, 10, 20, 50, 100 e 150 km. Cada um é datado pela escalada que faz o seu total acumulado ultrapassar a marca. O badge **Dia de 250m**, em vez disso, soma a altura escalada num único dia do calendário.

Os limites dos badges são definidos no sistema métrico e nunca mudam com a definição da unidade de visualização. Apenas o texto é convertido: com as unidades imperiais selecionadas, **1 km escalado** lê-se em milhas e **Dia de 250m** lê-se em pés. As mesmas escaladas rendem exatamente os mesmos badges em qualquer sistema de unidades. Consulte [Definições de visualização](/docs/display-settings).

## Clima

**Onda de Calor**, **Quadro Congelado**, **Pausa pela Chuva**, **Escalar na Neve**, **Levado pelo Vento**, **Céu Azul**, **Aderência**, **Encadeamento na Tempestade** e **Quatro Estações** necessitam da cache opcional de meteorologia exterior (`WEATHER_IMPORT`). Consulte [Clima](/docs/weather). Até que esses dias sejam obtidos, os badges permanecem bloqueados. **Encadeamento na Tempestade** requer um encadeamento bem-sucedido num dia de chuva forte; apenas as tentativas não contam.

## Quase lá

Na página completa de **[Badges](/badges)**, a secção **Quase lá** lista até três badges bloqueados que estão mais próximos de serem concluídos. Apenas limites **contabilizáveis** se qualificam (totais de ascensões, altura, encadeamentos por faixa de grau, contagens de FA/FFA, rotas abertas e semelhantes). Badges de oportunidade única, como dias feriados, dias meteorológicos ou Primeiros Movimentos, estão excluídos. O progresso é classificado pela percentagem do objetivo (limitado a 100% até ser obtido) e, em seguida, por objetivos menores em caso de empate nas percentagens. O cartão de badges do painel continua a mostrar apenas os badges obtidos recentemente.

## Parceiros, várias enfiadas e viagens

Estes quatro badges utilizam campos que já constam no seu livro de registos e são datados pela escalada que os completa:

| Badge                       | Regra                                                                                                                                                                                                                                                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Parada Cheia**            | Uma ascensão lista 3 ou mais parceiros diferentes (os nomes são comparados ignorando maiúsculas e minúsculas).                                                                                                                                                                                                     |
| **Dia de Várias Enfiadas**  | Encadeia 3 ou mais enfiadas num dia do calendário: os intervalos e listas de enfiadas são expandidos e os duplicados removidos por rota/dia. Registos da rota completa e de enfiadas individuais não contam duas vezes. Quando existem registos de enfiadas da API em cache, apenas as enfiadas encadeadas contam. |
| **Semana de Viagem**        | Regista escaladas em 4 falésias naturais diferentes num período de 7 dias consecutivos. Ginásios e falésias desconhecidas não contam.                                                                                                                                                                              |
| **A Persistência Compensa** | Encadeia uma rota pela primeira vez após registá-la em 4 ou mais dias diferentes (tentativas incluídas). Repetir uma rota que já encadeou não conta.                                                                                                                                                               |

São badges de oportunidade única, por isso não aparecem em **Quase lá**.

## Repetições e novas rotas

Estes badges partilham as regras do cartão [Repetições vs novas rotas](/docs/repeats). As rotas são associadas pelo seu ID de rota do theCrag, as tentativas contam e cada badge é datado pela escalada que o completa.

| Badge                     | Regra                                                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Explorador**            | Ascensões registadas em 50 rotas diferentes.                                                                                                  |
| **Viajante**              | Ascensões registadas em 100 rotas diferentes.                                                                                                 |
| **Colecionador de Rotas** | Ascensões registadas em 250 rotas diferentes.                                                                                                 |
| **Explorador de Guia**    | Ascensões registadas em 500 rotas diferentes.                                                                                                 |
| **Velho Fiel**            | Uma rota escalada em 10 dias diferentes. Várias ascensões no mesmo dia contam como uma só.                                                    |
| **Território Conhecido**  | 25 ascensões repetidas (qualquer dia após o primeiro dia registado de uma rota) em rotas numa mesma falésia. As primeiras visitas não contam. |

Todos os seis são contabilizáveis, pelo que podem aparecer no **Quase lá**.

## Face ao Sol de Verão

Regista uma escalada no exterior numa rota voltada para o equador no verão meteorológico local: N/NE/NO durante dezembro–fevereiro no hemisfério sul, ou S/SE/SO durante junho–agosto no hemisfério norte. Esta versão conservadora cobre latitudes absolutas de 25° até (mas não incluindo) 60°. As tentativas contam como escaladas registadas, tal como nos badges de dias meteorológicos. O badge é desbloqueado uma vez no primeiro dia de qualificação e não possui contador no Quase lá.

Utilize primeiro as etiquetas de sol/orientação da própria rota. Quando não possui etiquetas de exposição próprias, as etiquetas herdadas do seu **pai imediato** (por exemplo, o seu setor, falésia ou bloco) podem preencher a lacuna. O ID de origem da etiqueta em cache deve corresponder exatamente a esse pai. Etiquetas de antepassados superiores, fontes desconhecidas e áreas geográficas amplas nunca são utilizadas. As etiquetas de exposição da própria rota têm prioridade, mesmo quando o pai indica algo diferente; direções de rota desconhecidas ou conflituosas não ativam a herança do pai.

No nível escolhido, **Sol o dia todo** pode qualificar-se sem uma direção frontal. **Sempre à sombra** impede a atribuição. Caso contrário, a orientação deve estar voltada para o equador, conforme descrito acima; as etiquetas de sol apenas de manhã/meio-dia/tarde não se qualificam por si só. Não é obrigatório que as etiquetas de sol e de orientação existam em conjunto.

Escaladas em pavilhão, datas inválidas, localizações tropicais ou de alta latitude, pontos antigos de precisão desconhecida e aproximações de cidades próximas não se qualificam. As atualizações de dados em cache recuperam a proveniência da rota/pai/antepassado superior sem necessidade de outra sincronização ou pedido externo.

Isto regista a exposição descrita pelo fornecedor mais uma heurística sazonal. Não estabelece a hora a que escalou, a exposição solar real, a sombra de teto ou a temperatura da rocha, e não requer a cache do Open-Meteo. O badge de calor separado descreve a temperatura máxima do ar em cache. Os registos de teste de etiquetas reais da API minimizados e a sua proveniência estão documentados no repositório.

## Greenpoint

**Greenpoint** é um badge de oportunidade única por guiar uma rota desportiva equipada com o seu próprio material de tradicional. O emblema é atribuído assim que cumprir uma destas condições:

- regista um registo do theCrag de **Green point**, **Green point onsight** ou **Green point flash** que conte como encadeamento, ou
- encadeia uma rota listada como **Sport** com a sua ascensão registada como **Trad**, utilizando um registo limpo de guia (à vista, flash, red point, pink point, red point do chão ou Guia).

Entradas genéricas de Registo/Encadeamento/Limpo, tentativas, top-rope e segundo não contam para o segundo caminho, porque não comprovam que guiou com material. Tal como os badges acima, não aparece no **Quase lá**. Consulte os [tipos de registo](https://www.thecrag.com/en/article/ticktypes) do theCrag para saber como os registos de Green point são definidos.

## Primeiras ascensões em solo com corda

**Primeiro Solo com Corda a Guiar** desbloqueia na sua primeira ascensão bem-sucedida explicitamente registada como Lead solo. **Primeiro Solo em Top-Rope** desbloqueia separadamente na sua primeira ascensão bem-sucedida em Roped Solo / Top rope solo. Cada um liga-se à escalada de qualificação mais antiga, utilizando o ID da ascensão para desempatar no mesmo dia, e nenhum aparece no Quase lá.

A classificação corresponde ao cartão de escalada a Solo. A [API do fornecedor](https://www.thecrag.com/en/article/api) documenta `leadsolo` e `ropedsolo`; as etiquetas de exibição e as suas variantes de maiúsculas/espaçamento/separadores são reconhecidas sem alterar o texto original do registo. Uma atualização de dados em cache repara indicadores de conclusão antigos apenas quando o payload guardado do fornecedor confirma o mesmo método solo explícito. A disciplina da rota e o estilo de ascensão permanecem separados.

Tentativas, hangdogs, desistências, free solos, deep-water solos, solos em artificial, ascensões comuns em top-rope e entradas com conclusão desconhecida não se qualificam. Uma ascensão explicitamente registada como Boulder ou Segundo também contradiz qualquer método de solo com corda e não pode desbloquear estes badges. Apenas a ausência de parceiros não estabelece uma escalada a solo. Estes marcos aplicam-se a escaladas em pavilhão e no exterior e não necessitam de coordenadas nem de importações meteorológicas.

## Sequências de dias consecutivos

**Sequência de 7 Dias**, **Sequência de 10 Dias** e **Sequência de 30 Dias** celebram o registo de pelo menos uma escalada em cada dia consecutivo do calendário. As tentativas contam, e tanto as escaladas em pavilhão como no exterior contam, correspondendo ao cartão de Sequências. Várias ascensões num único dia contam como uma; datas ausentes ou inválidas não estabelecem um dia. As datas das escaladas, e não os horários de registo, determinam a sequência sem alterar as suas datas escritas entre fusos horários.

Cada badge é datado no dia mais antigo em que o seu limite foi atingido. Fazer uma pausa não apaga um marco no seu histórico registado. Estes são prémios de oportunidade única e não aparecem no Quase lá.

## Com quem escalou

Os badges obtidos com uma escalada de qualificação mostram os companheiros registados. “Parceiros nesta ascensão” refere-se apenas à escalada vinculada, incluindo badges obtidos através de várias enfiadas, dias ou rotas. Não é uma lista de todas as pessoas que contribuíram para a conquista completa. A ausência de nomes não implica uma ascensão a solo.
