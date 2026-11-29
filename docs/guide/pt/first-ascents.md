# Primeiras ascensões

O cartão **Primeiras ascensões** conta as vias e blocos onde tu fizeste a primeira ascensão (**FA**) ou a primeira ascensão em livre (**FFA**). Quando o histórico da via está em cache, também mostra quantas vias te creditam como **equipador** (abertura / equipagem).

## O que precisas

- **Login de proprietário** — Se `APP_PASSWORD` estiver definido, inicia sessão para que possas abrir as Definições e usar **Marcar FA** / **FFA** no livro de vias. Os visitantes veem o cartão e os emblemas assim que pelo menos uma via for marcada, mas não podem adicionar marcações.
- **Importação opcional de dados de vias** — Define `ROUTE_DATA_IMPORT=true` no servidor se quiseres que o Crag Stats marque automaticamente FAs e FFAs a partir do histórico público de vias do theCrag (vê abaixo). As marcações manuais e a importação escrevem ambas na mesma tabela `first_ascents`; nenhuma depende de notas privadas.
- **As notas privadas não estão relacionadas** — **Definições → Mostrar notas privadas** apenas controla se os teus **comentários de ascensão** aparecem em `/logbook` (e na pesquisa). Isso não bloqueia o cartão de Primeiras ascensões, emblemas de FA/FFA, marcos ou a importação de dados de vias.

## Marcar uma primeira ascensão

theCrag regista as primeiras ascensões no **histórico** de cada via (as entradas FA / FFA na página da via), em vez de usar um tipo de registo próprio. A sua API do logbook não devolve o histórico da via, por isso uma sincronização normal não consegue vê-las. Podes marcá-las tu mesmo, ou ativar a importação opcional abaixo.

### Marca uma tu mesmo

1. Abre o **Livro de vias** e encontra qualquer ascensão da via.
2. Passa o rato sobre a linha (ou usa o tab) e pressiona **Marcar FA** ou **FFA**.
3. Pressiona **Desmarcar** para anular.

Apenas alguém que consiga abrir as Definições pode marcar FAs: qualquer pessoa se não houver `APP_PASSWORD` definido, caso contrário apenas quando tiver iniciado sessão. Os visitantes veem o emblema de FA e o cartão, mas não os botões.

A marcação é guardada associada ao ID da via no theCrag, por isso sobrevive a sincronizações. Desaparece do cartão se todas as ascensões da via forem eliminadas no theCrag, e reaparece se registares a via novamente. **Definições → Limpar** remove todas as marcações.

### Filtrar o livro de vias

No **Livro de vias**, usa o controlo **Marcação de primeira ascensão** para mostrar apenas as tuas FAs, FFAs, ambas, ou escaladas sem marcação (`?fa=FA|FFA|any|none`). Se a importação de dados de vias estiver ativada, o proprietário também terá **Histórico ainda não verificado** (`?history=pending`), que lista escaladas que o importador ainda não obteve.

### Importar a partir do histórico da via (opcional, desativado por defeito)

Se o proprietário do servidor a ativar (`ROUTE_DATA_IMPORT=true`; versões antigas chamavam a isto `ROUTE_HISTORY_IMPORT`, que já não é lido, por isso renomeia-o e reinicia), o Crag Stats lê o histórico público de cada via do livro de vias no theCrag em segundo plano e marca as FAs e FFAs que te nomeiam.

- **Apenas as entradas que nomeiam o teu utilizador do theCrag** (`@yourlogin`) contam. Nomes em texto simples são ignorados porque são fáceis de confundir. A sincronização por API guarda esse login; se o teu livro de vias vier de uploads de CSV, define `THECRAG_USERNAME` para que a importação saiba quais as entradas que são tuas.
- **As tuas escolhas vencem.** As marcações que definiste mantêm-se como estão, e as vias que desmarcaste permanecem desmarcadas. **Definições → Importar dados de vias → Reaplicar** pode substituir qualquer uma, usando o histórico já guardado, sem perguntar novamente ao theCrag.
- **Suave com o theCrag.** Cada via é verificada **uma vez** por defeito (as atualizações periódicas opcionais são descritas abaixo), no máximo **100 vias por execução** e um pedido por segundo. Uma execução acontece após cada sincronização do livro de vias ou upload de CSV, no agendamento de importação em segundo plano (`IMPORT_CRON`, diariamente por defeito), quando a app reinicia com vias ainda em espera (por exemplo, após uma atualização), ou quando pressionas **Verificar as próximas 100 vias agora**. Se o theCrag restringir o acesso, a importação pausa durante pelo menos um dia.
- As Definições mostram quantas das tuas vias foram verificadas até agora. Com a sincronização diária, algumas centenas de vias demoram algumas semanas; pressionar o botão acelera o processo.

Apenas o histórico público da via é guardado, nunca as tuas notas privadas de ascensão. **Definições → Limpar** remove-o juntamente com as tuas marcações.

## O que o cartão mostra

Quando o cartão inclui créditos de FA/FFA ou de equipador importados, o rodapé credita o histórico de vias do theCrag. Isto segue os créditos guardados, mesmo que a importação seja desativada mais tarde. Marcações manuais não precisam de rótulo de atribuição; coleções mistas mantêm o crédito do histórico da via.

- **Contagem:** quantas vias são creditadas como FA ou FFA, a partir de marcações manuais ou da importação de dados de vias (histórico público de vias). Quando tens FFAs, também mostra a divisão entre FA / FFA.
- **Vias equipadas:** vias distintas cujo histórico em cache te lista como equipador (`@yourlogin`). A mesma regra de `@login` da importação de FA; nomes em texto livre não contam. Necessita da importação de dados de vias (`ROUTE_DATA_IMPORT=true`) para que essas linhas sejam guardadas localmente.
- **Ascensões da comunidade (estimativa):** registos em cache em vias que abriste (marcações FA/FFA **ou** créditos de equipador), menos os teus próprios registos no livro de vias obtidos na mesma recolha. Um segundo mosaico separa as vias **desportivas / equipadas** (estilo de material Sport, ou qualquer via com pernos registados). Repetições ou eliminações posteriores do proprietário não alteram o snapshot antigo. Estas são estimativas de totais de ascensões, não escaladores únicos ou contadores em tempo real; diferenças de visibilidade e um livro de vias incompleto do proprietário podem afetá-las.
- **Cobertura da comunidade:** o cartão mostra quantas vias creditadas no livro de vias têm snapshots de contagem emparelhados, de todas as vias elegíveis. Totais zero conhecidos são exibidos como zero; contagens indisponíveis são excluídas em vez de serem tratadas como zero. A cobertura parcial é assinalada explicitamente. Uma cache inteiramente em falta mostra uma mensagem de indisponibilidade.
- **Anos:** desde o ano da tua primeira FA até à última. Cada FA é datada pela tua **primeira ascensão registada** da via (vê abaixo).
- **Gama de graus:** a tua FA mais fácil e a mais difícil, usando o grau da via (não apenas de uma enfiada). Vias e blocos são listados separadamente, porque os graus Ewbank e V não podem ser comparados. Os graus são mostrados nos teus sistemas de exibição de vias e blocos.
- **Estilos:** como as tuas FAs se dividem entre desportiva, tradicional, bloco e assim por diante, usando o estilo da via no theCrag.
- **Mais recentes:** as tuas três FAs mais recentes no cartão do painel (lista completa através do livro de vias).
- **Comunidade por via:** as três melhores vias creditadas no painel (mais contadas abaixo da lista).
- **Comunidade por via:** até oito vias creditadas, classificadas pela estimativa da comunidade. Cada linha mostra FA, FFA e/ou crédito de equipador, um emblema de estilo (Desportiva/equipada, Tradicional, Bloco, ou outro estilo de material conhecido da info da via em cache), a estimativa (ou Indisponível), e quando essa contagem foi obtida. A frescura da contagem é guardada separadamente de outros campos de info da via, para que a atualização da beta ou da qualidade por si só não finja que o contador é novo.

O cartão apenas aparece para visitantes assim que pelo menos uma FA for marcada. Até lá, o proprietário vê um pequeno guia em substituição.

A importação de dados de vias tem de estar ativada (`ROUTE_DATA_IMPORT=true`) para preencher os snapshots de contagem. Os totais da comunidade e os snapshots de contagem do proprietário vêm da API de vias durante a importação em segundo plano (100 vias por execução, aplicam-se ritmos e tempos de espera). Para manter os totais e outros dados de vias atualizados automaticamente, define `ROUTE_DATA_REFRESH_DAYS` para um número inteiro de dias entre 30 e 3650 (ex: `90` recomendado, ou `180` para cerca de meio ano) juntamente com `ROUTE_DATA_IMPORT=true`. As vias tornam-se elegíveis após esse número de dias e atualizam-se após uma sincronização bem-sucedida do livro de vias, partilhando a quota de 100 vias com as novas vias. As vias novas vão primeiro, depois os dados obsoletos mais antigos; grandes acumulações podem demorar várias sincronizações. Não definido, `0`, abaixo de 30, ou acima de 3650 mantém o comportamento de obtenção única; **Atualizar tudo** nas Definições continua a ser uma reposição manual opcional. As marcações e desmarcações manuais permanecem protegidas.

Nas Definições, o botão de verificação do histórico de vias faz a contagem decrescente até que a próxima execução seja permitida e fica disponível automaticamente. As execuções têm um intervalo mínimo de um minuto; um bloqueio ou erro pode exigir uma espera mais longa. Sem JavaScript, recarrega as Definições para atualizar a disponibilidade.

## Quando uma FA conta, e a sua data

Uma primeira ascensão é a encadeamento, por isso cada uma é datada pela tua **primeira ascensão registada** da via marcada. Tentativas anteriores e hang-dogs enquanto estavas a trabalhar a via não contam, assim como repetições posteriores. Se até agora apenas registaste tentativas, a via continua a aparecer no cartão (datada pela tua ascensão mais antiga), mas não ganha emblemas nem um marco até registares a encadeamento.

## Emblemas e marcos

Estes desbloqueiam-se a partir de FAs/FFAs marcadas pelo proprietário (e da tua primeira ascensão de cada via marcada), não pela ativação das notas privadas. O cartão de Marcos e o catálogo de emblemas usam os mesmos limiares — não uma linha por via.

- **Primeira Ascensão** e **Primeira Ascensão em Livre:** a tua primeira encadeamento de uma via que marcaste como FA, ou FFA.
- **Contagens combinadas de primeiras ascensões** (5, 10 / Pioneiro, 20, 50, 100): esse número de vias diferentes marcadas como FA ou FFA.
- **Contagens de primeiras ascensões em livre** (5, 10, 20, 50, 100): apenas marcações FFA.
- **Contagens de primeiras ascensões por estilo** (10, 20, 50 para Desportiva, Tradicional e Bloco): marcações FA ou FFA nesse estilo de material.
- **Equipador de Vias**, **Desenvolvedor de Vias** (5), **Construtor de Paredes** (10), **Arquiteto de Falesias** (25): créditos de equipador do histórico de vias em cache, datados pela entrada de equipador mais antiga que nomeia o teu `@login` em cada via (não pelas ascensões do livro de vias).
- **Falesia Partilhada** (10), **Favorito do Público** (50), **Cem Mãos** (100), **Clássico Local** (500): ascensões aproximadas da comunidade em vias que abriste (FA/FFA ou equipador), a partir de snapshots de contagem emparelhados. As contagens são ascensões, não escaladores distintos. A cobertura incompleta é anotada nos detalhes do emblema.
- **Zumbido dos Pernos** (10), **Íman da Desportiva** (50), **Clássico da Express** (100): a mesma estimativa restrita ao estilo de material Sport ou vias equipadas.

Cada limiar é datado pela primeira encadeamento da via que o ultrapassou; os detalhes nomeiam essa via de desbloqueio.

Créditos de equipador sem uma data de histórico válida continuam a contar para os emblemas de equipador, mas a sua data de obtenção permanece desconhecida. Os emblemas de ascensão da comunidade também deixam a data de obtenção desconhecida — os totais são agregados em cache, não um dia de evento.
