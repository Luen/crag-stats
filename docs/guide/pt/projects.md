# Projetos

O Crag Stats lista vias outdoor como **projetos em aberto** após tentativas não encadeadas em **pelo menos dois dias de escalada distintos** no livro de ascensões. Várias tentativas apenas num único dia não criam um projeto em aberto. Projetos em aberto desaparecem após um ano sem atividade.

Um **projeto concluído** é uma via encadeada após trabalho ao longo de pelo menos dois dias, ou após **pelo menos duas tentativas sem sucesso no dia da encadeamento** (três ou mais tentativas incluindo a encadeamento). As tentativas podem ser registos separados ou gravadas na contagem de tentativas da própria encadeamento. Registos separados e a contagem da encadeamento não são somados, para evitar a contagem dupla das mesmas tentativas. Os encadeamentos à primeira e as vias encadeadas no mesmo dia após uma única tentativa falhada não contam como projetos. Apenas conta o trabalho até à primeira encadeamento; repetições posteriores não transformam uma encadeamento anterior num projeto. Datas em falta ou inválidas não estabelecem sessões. Projetos concluídos aparecem na prateleira **Encadeados recentemente** durante os últimos seis meses civis.

Quando a tentativa e o primeiro encadeamento têm hora registada, as tentativas posteriores a esse encadeamento ficam fora da classificação. Registos que apenas contêm a data no dia da encadeamento são tratados como trabalho prévio, uma vez que a sua ordem dentro do dia é desconhecida. Múltiplos encadeamentos na mesma data sem horas utilizáveis usam a ordem de ascensão armazenada, pelo que uma repetição posterior não substitui a primeira encadeamento registada. Os totais de sessões nos cartões e no painel utilizam os mesmos dias civis válidos que o classificador.

**Encadeados recentemente** abrange os últimos seis meses civis em UTC, incluindo o dia limite para encadeamentos apenas com data. No final do mês, o limite ajusta-se ao último dia válido (31 de outubro retrocede até 30 de abril). Datas futuras são excluídas. Encadeamentos com timestamp preservam o relógio de referência no limite. O painel utiliza a mesma janela ao preencher espaços vazios de projetos com encadeamentos recentes.

## Escolher os seus próprios projetos

O proprietário vê botões compactos de projeto ao lado dos controlos FA/FFA no livro de ascensões e nos cartões/detalhes de projeto:

- **Marcar projeto** seleciona uma via outdoor registada, mesmo após apenas uma sessão ou um ano sem atividade.
- **Não é um projeto** / **Desmarcar projeto** remove-o de Projetos, do painel e da contagem de projetos ativos até que o proprietário o marque novamente ou restaure a deteção.
- **Usar automático** remove a escolha manual e restaura as regras acima.

Cada botão guarda diretamente. Os botões do livro de ascensões mantêm-no na mesma página filtrada; os botões de cartão/detalhe de projeto regressam à lista de projetos. A etiqueta Projeto / Não é um projeto mostra uma escolha manual sem depender da cor.

As seleções são metadados locais e sobrevivem a sincronizações, reconstruções de cache e até à remoção de uma via na origem e ao seu posterior retorno. Estas não alteram o livro de ascensões do theCrag nem a sua etiqueta pública de Projeto. Apenas uma encadeamento real registada faz com que um projeto selecionado passe a encadeado. Encadeamentos selecionados fora da janela de seis meses aparecem em **Encadeamentos selecionados anteriores** em vez de Encadeados recentemente. Definições → Limpar limpa as seleções. Os visitantes podem ver os projetos resultantes, mas não podem alterar as escolhas. Vias indoor e não registadas não podem ser incluídas manualmente.

## Detalhes do projeto, progressão e estimativas

Clique no nome de um projeto na página Projetos ou no painel para abrir a sua página de detalhes. Mostra a via, excertos do guia público quando em cache, progressão da sessão datada e tentativas/encadeamentos anteriores (incluindo etiquetas de lances escalados). O link inferior abre todos os registos do livro de ascensões para essa via exata, incluindo repetições mais antigas. As notas de ascensão privadas permanecem no livro de ascensões sob a definição de visibilidade existente apenas para o proprietário.

A barra de **prontidão aproximada** segue a abordagem de prontidão de objetivos: mede as evidências de apoio, não uma percentagem de um grau ou a probabilidade de encadear. Apenas um encadeamento registado nesta via completa a barra. Outra via no mesmo grau não pode fazer isso. Sessões anteriores usam apenas evidências disponíveis até esse dia de escalada, pelo que uma encadeamento posterior não reescreve a sua prontidão.

Para cada dia de referência, o modelo utiliza os 365 dias precedentes (incluindo esse dia) de encadeamentos outdoor na mesma disciplina e escala de graus, utilizando graus escalados efetivos. As contagens da pirâmide de apoio utilizam vias distintas; repetições não preenchem a pirâmide novamente. A via alvo é excluída das evidências de apoio.

- Melhor encadeamento recente no alvo ou acima: 60 pontos; um grau abaixo: 35; dois graus abaixo: 10; caso contrário, zero.
- Duas vias distintas um grau abaixo somam 20 pontos, e quatro vias dois graus abaixo somam 25 pontos.
- Tentativas sem sucesso no alvo somam até 15 pontos, face a um objetivo flexível de 15, 35 ou 75 tentativas. O horizonte é de **Curto prazo** quando a diferença para o seu melhor recente é de no máximo um grau, **Médio** para dois, caso contrário é de **Longo curso** (também quando não se conhece nenhum encadeamento recente).
- O modelo base atinge o limite de 94%, ganhando depois um ponto por cada dia de escalada válido adicional nesta via (o primeiro dia estabelece a linha de base), até 99% até que este projeto tenha um encadeamento registado. Graus desconhecidos não têm estimativa. Graus zero/negativos da escala V são suportados e nunca misturados com graus de vias.

A prática pode subir esta barra sem provar que um movimento específico foi resolvido. Os graus e o esforço registado não podem revelar o beta, as condições, as lesões ou a confiança, pelo que esta é uma heurística explicável e não um modelo validado cientificamente.

**Trabalho restante estimado** compara o seu histórico de projetos outdoor concluídos na mesma disciplina e escala, dentro de um intervalo de um grau numérico. Encadeamentos à primeira não entram nesta coorte; encadeamentos de lances parciais abaixo do grau da via não substituem encadeamentos da via completa. Para cada métrica separadamente, pelo menos três projetos concluídos devem ter levado mais sessões/tentativas do que as que registou até agora. O intervalo apresentado é a metade central (percentil 25–75, utilizando classificações observadas envolventes) desses totais menos o seu trabalho registado; as tentativas restantes incluem a eventual encadeamento. Quando excede esse histórico ou existem poucas comparações, a estimativa é omitida em vez de se inventar um prazo. As coortes incluem todos os anos registados, enquanto a prontidão utiliza encadeamentos recentes.

Estas estimativas descrevem apenas projetos concluídos: projetos não encadeados e tentativas não registadas estão ausentes, e a capacidade muda com o tempo. São comparações pessoais aproximadas, não um esforço restante garantido. Os totais de sessões contam dias civis escritos válidos. Datas em falta, inválidas e futuras são listadas no histórico, mas excluídas da progressão/estimativas. As contagens de tentativas no registo da encadeamento incluem a tentativa bem-sucedida e podem sobrepor-se a registos de falha separados; os resumos utilizam o total de falhas maior em vez de somar ambos. Uma repetição posterior permanece visível sem alterar qual a encadeamento que completou primeiro o projeto.

## Nova via?

Quando um projeto **não tem grau** no theCrag (ou está literalmente graduado como “Project” / “Proj”), os cartões mostram um selo **Nova via?** — geralmente uma nova linha que está a equipar ou ainda a trabalhar. O mesmo selo também aparece para **intervalos provisórios amplos**, tais como `21-23` ou `V1-3`, o que geralmente significa que o grau ainda está a ser definido. Meios-graus adjacentes como `V1/2` permanecem como graus publicados normais e não recebem o selo. O chip de grau continua a mostrar o ponto médio analisado quando este existe; apenas o selo muda. Uma etiqueta definitiva de **Projeto** do theCrag (da importação de informações da via) mostra, em vez disso, o selo de Projeto separado.

## Texto do guia nos cartões de projeto

Quando a **importação de dados da via** tem dados de guias públicos em cache para uma via, os cartões de projeto podem mostrar:

- Um pequeno excerto da **descrição**
- Um aviso de **acesso** quando o guia lista problemas de acesso (por exemplo, falésias fechadas ou toleradas)

Esse texto provém das páginas de vias públicas do theCrag (campos `beta` como Descrição e Problemas de acesso). **Não** são as suas notas privadas do livro de ascensões.

### Privacidade

- **Notas de ascensão privadas** (`ascents.comment`) permanecem separadas. Estas apenas aparecem no livro de ascensões quando ativa a opção em Definições, e nunca nos cartões de projeto ou nas estatísticas do painel.
- O **beta do guia** é conteúdo público da comunidade. O Crag Stats armazena pequenos excertos em `routes.beta_json` durante a mesma importação de vias opcional que o histórico de FA — nunca misturados com as notas.

### Licenciamento e atribuição

theCrag pode disponibilizar conteúdos do guia sob licenças como a [Creative Commons BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). As páginas das vias creditam frequentemente os contribuidores (por exemplo, clubes locais). O Crag Stats mostra apenas **pequenos excertos**, inclui links para a **página da via no theCrag** e identifica a fonte (CC BY-SA). Para obter a descrição completa, ética, aproximação e estado de acesso atual, utilize o link no cartão.

A importação de vias está **desativada por defeito** (`ROUTE_DATA_IMPORT`). Defina `ROUTE_DATA_IMPORT=true` no servidor e reinicie se pretender excertos do guia e dicas automáticas de FA; consulte [Primeiras ascensões](/docs/first-ascents) para saber os limites de privacidade e de ritmo.
