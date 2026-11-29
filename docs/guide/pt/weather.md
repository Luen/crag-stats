# Clima

O Crag Stats pode guardar a **meteorologia diária ao ar livre** dos locais de escalada com coordenadas. Usa estes dados nos emblemas, no painel, no registo de escalada e nas comparações de desempenho em diferentes condições meteorológicas.

## Ativação opcional

Desativado por predefinição. O proprietário do servidor define `WEATHER_IMPORT=true` no ficheiro `.env` e reinicia. Após cada sincronização bem-sucedida do registo de escalada ou carregamento de CSV, de acordo com o agendamento de importação em segundo plano (`IMPORT_CRON`, diário por predefinição), e a partir de **Definições → Importar meteorologia**, o Crag Stats obtém até **50** dias de escalada ao ar livre em falta por execução na API de meteorologia histórica do [Open-Meteo](https://open-meteo.com/). Começa pelos dias mais antigos e espera pelo menos **1,1 segundos** entre pedidos. A ação nas Definições inicia esse processo em segundo plano para que a página não fique à espera de todo o lote. Apagar os dados locais também limpa a cache.

O nível gratuito não comercial do Open-Meteo destina-se a instalações pessoais auto-hospedadas. Não atives esta opção para um serviço comercial multi-inquilino sem rever os seus termos e opções pagas.

## O que é recolhido

- **Apenas exterior** — vias provavelmente interiores / de ginásio são ignoradas (mesma heurística dos objetivos).
- **Coordenadas necessárias** — a via deve ter latitude e longitude (da sincronização com o theCrag ou da importação de dados de via para logbooks CSV).
- **Dias passados** — a data UTC de hoje é ignorada; o ficheiro está frequentemente incompleto para o dia atual.
- **Chave de cache partilhada** — a lat/lon são arredondadas para **uma casa decimal**, para que vias próximas numa mesma falésia partilhem a mesma linha de dia.

Campos armazenados: temperatura máxima/mínima diária (°C), precipitação (mm), código meteorológico WMO, humidade média e vento máximo/médio a 10 m (km/h). As unidades de exibição para temperatura (°C ou °F), vento (km/h ou mph) e precipitação (mm ou in) podem ser escolhidas em **Definições → Exibição e visibilidade**.

## Badges

Assim que um dia é armazenado no cache, estes badges podem ser desbloqueados a partir de qualquer ascensão registada **ao ar livre** nesse dia e local (as tentativas contam; as linhas de interior/ginásio são ignoradas, mesmo que partilhem uma lat/lon em cache):

| Badge                          | Regra                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| **Onda de Calor**              | Máxima do dia ≥ 35°C                                                                       |
| **Congelamento**               | Mínima do dia ≤ 0°C                                                                        |
| **Pausa pela Chuva**           | ≥ 1 mm de precipitação e não classificado como neve                                        |
| **Escalada na Neve**           | Códigos de neve WMO (71–77, 85–86), ou ≥ 1 mm de precipitação com máxima ≤ 1°C             |
| **Levado pelo Vento**          | Vento máximo a 10 m no dia ≥ 50 km/h                                                       |
| **Céu Limpo**                  | Máxima entre 15–25°C, precipitação medida < 0,1 mm, sem código WMO de neve/trovoada        |
| **Pegajoso**                   | Humidade média ≥ 85%                                                                       |
| **Encadeamento na Tempestade** | Um **encadeamento** num dia com ≥ 10 mm de precipitação que não seja neve                  |
| **Quatro Estações**            | Ganhar Onda de Calor, Congelamento, Pausa pela Chuva e Escalada na Neve pelo menos uma vez |

Sem `WEATHER_IMPORT` (ou antes de o histórico ser recolhido), estes badges permanecem bloqueados mesmo que tenhas escalado nessas condições. Uma “sequência escaldante” (muitos dias de calor numa semana) está pendente.

## Página de detalhes do clima

Abre o [Clima](/weather) a partir da barra lateral de análises ou de qualquer um dos títulos dos cartões de clima do painel. O painel mantém as condições compactas e um resumo da máxima diária/taxa de encadeamento quando existe um sinal claro. Sem um sinal claro, o desempenho mantém as suas bandas e controlos detalhados; a página de detalhes oferece sempre a visualização completa. A visibilidade e as posições dos cartões guardadas no painel continuam a aplicar-se.

Na página de detalhes, o agrupamento e a métrica de desempenho são guardados no URL (`group=temperature|conditions`, `measure=sendRate|nearLimit|onsightFlash`), para que possas marcar uma vista nos favoritos e utilizar o Retroceder/Avançar. Os padrões meteorológicos descrevem correlações, não recomendações ou causas.

**Qualidade de cobertura e localização** separa as localizações-dias em cache utilizáveis, os dias verificados com clima indisponível e os dias ainda não verificados (incluindo hoje e datas futuras). As ascensões ao ar livre com datas válidas mas sem localização resolvida são contadas separadamente: não podem ser atribuídas a uma localização-dia e são excluídas desse denominador. As condições contabilizam todos os registos ao ar livre. O desempenho contabiliza apenas encadeamentos e tentativas. Os controlos de importação e localização permanecem nas Definições, ligados a partir do Clima para o proprietário com sessão iniciada.

Sem clima ao ar livre em cache, a página explica como funciona a importação. Caches limitados continuam a mostrar condições enquanto o desempenho aguarda pela sua amostra mínima existente. A visualização do Clima nunca solicita dados ao fornecedor.

## Condições meteorológicas

O cartão **Condições meteorológicas** do painel aparece assim que pelo menos um dia de escalada ao ar livre tiver uma linha de clima em cache; sem `WEATHER_IMPORT` (ou antes de a primeira recolha terminar), este permanece oculto. Pode ser mostrado, ocultado ou movido em Definições → Painel, como qualquer outro cartão.

- **Dias** são _localizações-dias_: um dia civil numa localização em cache (lat/lon arredondada a uma casa decimal). Um dia dividido entre duas falésias conta duas vezes; vias de ginásio e outras provavelmente interiores nunca contam.
- **Cobertura** compara os dias que têm uma linha de clima em cache com todos os dias ao ar livre que têm coordenadas de via. Os dias sem uma linha em cache utilizável (incluindo dias não verificados e verificados mas indisponíveis) são listados como "sem clima utilizável" e ficam de fora de todos os outros números na vista de condições.
- **Escalada mais quente / mais fria** utilizam a temperatura máxima e mínima do dia. O link remete para a ascensão registada mais cedo nesse dia no theCrag.
- **Percentagem de dias** mostra dias perfeitos, chuvosos, com neve, gélidos e quentes como uma percentagem dos dias com clima em cache, utilizando as mesmas regras dos badges acima (chuva ≥ 1 mm e não neve, códigos de neve, mínima ≤ 0°C, máxima ≥ 35°C). Um dia pode aparecer em mais de uma linha, por exemplo, um dia gélido e com neve.
- Um dia **Perfeito** é um dia ameno (máxima 15–25°C, seco, sem neve ou trovoada) que também esteja calmo (vento máximo abaixo de 25 km/h), não húmido (humidade média abaixo de 85%) e que se tenha mantido acima de zero durante a noite. Se faltarem os dados de vento, humidade ou a mínima para um dia, este não é contado como perfeito.
- **Máxima diária** é um pequeno histograma da temperatura máxima de cada dia em intervalos de 5°C, legendado na tua unidade de temperatura escolhida. Os intervalos incluem o limite inferior e excluem o limite superior (por exemplo, 0–<5°C ou 32–<41°F).

Estes são valores de modelo para a célula de grelha mais próxima, não normais climáticas oficiais ou uma medição na parede da rocha.

## Clima e desempenho

Assim que **20 ou mais** localizações-dias ao ar livre tiverem clima em cache, a vista de detalhes **Clima e desempenho** compara como correu a tua escalada ao ar livre em diferentes condições meteorológicas. Antes disso, mostra quantas localizações-dias elegíveis foram armazenadas em cache até ao momento. O resumo do painel permanece oculto enquanto não houver clima em cache e pode ser movido ou ocultado em Definições → Painel; a página de detalhes permanece acessível com uma explicação de estado vazio.

**O que é contado.** Encadeamentos e tentativas ao ar livre (a mesma classificação de registos de todos os outros locais) cuja localização-dia tem clima em cache. Vias de ginásio, registos que não são nem um encadeamento nem uma tentativa, e ascensões sem uma localização meteorológica ficam de fora. Ascensões cujo clima provém de um local próximo aproximado ou de um polígono de área são incluídas, e a vista indica quantas existem.

O resumo compacto do painel mostra a máxima diária/taxa de encadeamento. A sua alternativa para quando não há sinal e a página de detalhes oferecem ambos os controlos abaixo.

**Agrupar por:**

- **Máxima diária:** abaixo de 10°, 10–17°, 18–24°, 25–29° e 30°+. Cada banda inclui o seu limite inferior e termina logo abaixo da seguinte, tal como o intervalo de temperatura do logbook.
- **Condições:** Ameno, Seco (precipitação medida abaixo de 1 mm e sem neve; chuva em falta é desconhecida, não seco), Chuvoso, Com Neve, Quente, Gélido, Calmo (vento máximo abaixo de 25 km/h) e Ventoso (≥ 50 km/h), utilizando as regras dos badges / logbook acima. Um dia pode estar em várias condições. Vento medido de 25 a menos de 50 km/h não é nem Calmo nem Ventoso.

**Métricas:**

- **Taxa de encadeamento:** encadeamentos como uma percentagem de encadeamentos e tentativas.
- **Perto do limite:** a percentagem de encadeamentos graduados dentro de 2 graus (1 grau V na escala V) do teu encadeamento ao ar livre mais difícil do **mesmo estilo e escala de graduação** nos 365 dias anteriores a esse dia. Tradicional é comparado com tradicional e desportiva com desportiva, e a escala V e os graus de via nunca são misturados. Utilizar o teu melhor desempenho recente em vez do melhor de sempre significa que tornar-te mais forte ao longo dos anos não faz com que o clima recente pareça melhor. Encadeamentos sem um encadeamento anterior do mesmo estilo nesse ano, e encadeamentos sem graduação, ficam de fora desta métrica.
- **À vista/flash:** à vista e flashes como uma percentagem dos encadeamentos.

**Lendo honestamente.**

- Cada barra mostra a taxa da banda; a linha marca a tua taxa global. Uma banda precisa de pelo menos **10** ascensões (para o denominador dessa métrica) ao longo de pelo menos **3** dias antes de mostrar uma taxa. Bandas mais pequenas mostram "Dados insuficientes".
- Uma banda é marcada como **Superior** ou **Inferior** apenas quando difere de todos os teus _outros_ dias meteorológicos mais do que a variação diária explica (um teste bilateral a cerca de 95%), com pelo menos 5 dias de cada lado. As ascensões no mesmo dia partilham o mesmo clima e, geralmente, a mesma falésia e parceiro, pelo que o teste trata cada localização-dia como uma unidade, em vez de cada ascensão. Um único grande dia de escalada não pode criar um padrão por si só.
- O resumo de uma linha nomeia a banda que mais se destaca para a métrica selecionada, ou indica que nada se destaca ainda.
- Isto é uma **correlação, não uma causa**. A estação, a falésia, os parceiros e o ponto em que te encontras num projeto mudam todos com o clima. Com muitas bandas e métricas, pode aparecer ocasionalmente um "Superior" ou "Inferior" por acaso.

Cada banda de máxima diária e as condições ameno, chuva, neve, calor, congelamento, calmo e ventoso ligam ao logbook filtrado por essas ascensões. O estado Seco não tem filtro de logbook. Uma tabela de valores sob as barras da página de detalhes lista todas as bandas com contagens para as três métricas. A visualização do cartão nunca desencadeia um pedido de clima e as notas privadas nunca são utilizadas.

Quando a comparação de máxima diária/taxa de encadeamento do painel não tem um sinal claro, o cartão Clima e desempenho mantém as suas bandas detalhadas, controlos locais de agrupamento/métrica e tabela de valores. Estes controlos deixam o URL do painel inalterado. Um sinal claro retém o resumo compacto; ambas as versões ligam à página de clima. Os limiares mínimos de amostra não foram alterados.

## Filtros e etiquetas do logbook

As referências de perto do limite utilizam o mesmo cálculo de estilo e escala de graduação que [Rocha e desempenho](/docs/rock-types), utilizando graus de lances escalados quando disponíveis.
A referência meteorológica inclui encadeamentos ao ar livre sem clima em cache, inclui o 365º dia anterior e exclui encadeamentos no dia que está a ser comparado.

Quando existem dados meteorológicos em cache, o registo de escalada ganha o filtro **Meteorologia do dia** (`?weather=`): `fair`, `perfect`, `heat`, `freeze`, `rain`, `snow`, `wind` ou `calm`. **Dia ventoso** corresponde a vento máximo diário a 10 m **≥ 50 km/h**, o mesmo limiar que **Levado pelo Vento**. **Dia calmo / sem vento** corresponde a vento máximo medido **abaixo de 25 km/h**, o limiar de calma utilizado pelo **Dia perfeito**, sem exigir temperaturas amenas, tempo seco ou humidade baixa. Leituras de vento em falta não correspondem a nenhuma das opções; dias de 25 a menos de 50 km/h não correspondem a nenhum filtro de vento. As outras opções utilizam as mesmas regras dos badges. Apenas corresponde a ascensões **ao ar livre** com coordenadas de via e um dia em cache para essa localização; vias de ginásio, ascensões sem coordenadas e dias que não foram recolhidos nunca correspondem.

As linhas em dias com cache também mostram pequenas etiquetas de texto (por exemplo, "Quente 36°C", "Gélido -2°C", "Chuva 4 mm", "Neve", "Ventoso 55 km/h", "Ameno 21°C"). Dias comuns não mostram nada.

O proprietário com sessão iniciada também tem acesso a **Sem clima em cache** (`?missing=weather`), que lista ascensões ao ar livre com coordenadas e uma data passada que ainda não têm clima em cache, para que possas ver o que as próximas importações irão recolher. Os visitantes nunca veem esta opção.

O histórico de clima em falta exclui dias que o fornecedor já verificou mas não conseguiu fornecer. Estas entradas de cache negativas não produzem etiquetas de clima e não são colocadas automaticamente na fila de novo. Datas de calendário inválidas são excluídas tanto do importador como do histórico.

## Atividades recentes

O cartão **Atividades recentes** do painel mostra as mesmas etiquetas de texto sob uma escalada ao ar livre quando o seu dia está em cache. Estas são lidas como uma pequena lista com a legenda "Clima no dia", nunca apenas por cores, e a faixa é omitida para vias de ginásio, dias sem cache e clima comum.

## História de escalada

As percentagens da história descrevem localizações-dias ao ar livre em cache, não dias cujo clima ainda é desconhecido.

Quando o cache cobre pelo menos 20 dias ao ar livre e metade ou mais dos teus dias ao ar livre, a [História de escalada](/docs/climbing-story) pode adicionar uma pequena linha sobre as condições em que escalas (neve, frio, calor, chuva ou uma grande amplitude térmica). Descreve em que condições realmente escalas, nunca o que evitas, e fica fora da história quando a cobertura é reduzida.

## Calendário de ascensões

O [Calendário de ascensões](/docs/ascent-calendar) tem um modo de cor **Clima** (apenas mostrado quando o clima está em cache). Partilha as regras dos badges; consulta essa página para a legenda de cores.

## Setores: clima nas tuas visitas

Na página **Setores**, uma falésia com pelo menos **5** dias de visita ao ar livre em cache mostra um resumo de uma linha: média da máxima e mínima diária, e a percentagem desses dias com chuva, neve, frio ou calor (neve, frio e calor apenas quando acima de 0%). Descreve os dias em que realmente escalaste lá, por isso tende para as estações em que visitas o local. **Não** são normais climáticas oficiais nem uma previsão, e está oculto para falésias abaixo do limiar, para vias de ginásio e quando não há clima em cache.

## Taxa de bom tempo

Assim que **20 ou mais** dias ao ar livre tiverem clima em cache, o cartão de Condições meteorológicas adiciona uma **Taxa de bom tempo**: a percentagem desses dias que foram _amenos_ (máxima 15-25°C, seco, sem neve ou trovoada — a mesma regra que **Céu Limpo**). Também reporta a percentagem de dias _difíceis_ (quentes, gélidos, húmidos, com neve ou muito ventosos). Dias intermédios, como um dia seco de 29°C, não são contados em nenhum grupo.

A etiqueta é descritiva, não uma nota: **Tendência para bom tempo** com 60% de dias amenos ou mais, **Escalador de todo o terreno** com 50% de dias difíceis ou mais, caso contrário **Um pouco de ambos**. Os grupos podem sobrepor-se: um dia seco e ameno pode ainda ser muito ventoso ou gélido durante a noite. Quando ambos os limiares de etiqueta são atingidos, **Escalador de todo o terreno** tem prioridade. Abaixo de 20 dias nada é mostrado, para que um cache reduzido nunca te rotule. O link abre o logbook filtrado por dias amenos.
Para recomendações sazonais a partir dos metadados da via, consulta [Melhores meses](/docs/best-months); essas recomendações são separadas do clima amostrado nas tuas visitas registadas.

As etiquetas de bom tempo utilizam a contagem exata de dias para os seus limiares; as taxas exibidas são arredondadas a uma casa decimal. O arredondamento da exibição por si só nunca altera a tua etiqueta.

### Dos detalhes do clima para o teu logbook

Cada linha de condição e cada barra de máxima diária na vista detalhada de **Condições meteorológicas** abre o logbook filtrado por esses dias. Uma barra de temperatura inclui o seu limite inferior e termina logo abaixo da barra seguinte (por exemplo, 20–24° cobre de 20,0 °C até, mas não incluindo, 25 °C). O intervalo permanece aplicado enquanto ordenas, paginas ou adicionas outros filtros; utiliza **Limpar intervalo de clima** para remover apenas esse intervalo.

O cartão contabiliza _dias_ ao ar livre em cada localização, enquanto o logbook lista cada _ascensão_ correspondente, pelo que os dois números podem diferir. Em ecrãs largos, o logbook mostra uma coluna de Clima com a máxima, mínima e chuva diária em cache; em ecrãs mais pequenos, as etiquetas de condição aparecem junto à via. Ascensões em interior ou sem cache mostram um traço. A visualização destas páginas nunca desencadeia um pedido de clima.

## Localizações meteorológicas quando faltam as coordenadas da via

As exportações CSV não incluem coordenadas. Com a importação de clima e de dados de via ativadas (`WEATHER_IMPORT=true` e `ROUTE_DATA_IMPORT=true`), a chave de API de apoiante configurada também pode procurar localizações para os IDs de falésia/setor encontrados nos dados de via em cache. Isto não importa o logbook ou perfil do proprietário dessa chave. São suportados tanto antepassados de logbook com chave como arrays de antepassados da API de via.

As procuras de área partilham o orçamento de dez pedidos e o ritmo de um segundo da importação de via. As verificações de via utilizam o orçamento primeiro; os pedidos restantes verificam até dez áreas cada. As Definições mostram **áreas meteorológicas pendentes** e oferecem **Verificar localizações meteorológicas agora** quando todas as vias estiverem verificadas. Instalações CSV existentes podem preencher localizações de área em falta sem precisar de **Atualizar todas as vias**. A próxima execução da importação também verifica o histórico. Assim que as verificações de localização terminam, um lote de clima em segundo plano é iniciado quando existem dias elegíveis.

As respostas de área (incluindo localizações em falta) são armazenadas uma vez em cache pelo ID de área do fornecedor. `ROUTE_DATA_REFRESH_DAYS` também controla a idade de atualização opcional e **Atualizar todas as vias** torna as procuras de área elegíveis novamente. Falhas de acesso param a importação e utilizam o seu tempo de espera existente; uma chave que pode ler o histórico de vias não tem acesso garantido às localizações das áreas. Se a API não fornecer nenhuma localização suportada, utiliza o recurso explícito de local próximo abaixo. Não são efetuadas chamadas de API enquanto visualizas as páginas de clima.

O Clima prefere um ponto de via explícito, depois o ponto da sua falésia de nível superior (TLC) e, por fim, o seu ponto de setor imediato dos dados do fornecedor em cache. Ignora a geometria de antepassados arbitrários ou apenas de país. Pontos em cache mais antigos sem a geometria original do fornecedor permanecem utilizáveis e são legendados como “Ponto em cache”; a sua precisão original não pode ser recuperada apenas a partir desse ponto. As vias interiores continuam excluídas.

Definições → Importar clima → **Rever localizações meteorológicas** lista áreas ao ar livre e contagens de vias não resolvidas. Para uma localização em falta, pesquisa uma cidade próxima utilizando o seu nome/região e um código de país de duas letras e, em seguida, escolhe explicitamente o resultado correto. A pesquisa envia apenas o texto introduzido e o código do país para a [geocodificação Open-Meteo](https://open-meteo.com/en/docs/geocoding-api), cujos dados de localização provêm do GeoNames. Não envia vias, datas de ascensão, notas privadas ou chaves de API. As pesquisas ocorrem apenas após a submissão do formulário, são armazenadas em cache por 30 dias, ritmadas e interrompidas em caso de erro.

Uma cidade escolhida é um **recurso aproximado de local próximo**, partilhado apenas pelo mesmo ID de área do fornecedor (ou identidade de via se não existir ID de área). Não substitui as coordenadas da via, não altera os mapas de via nem afirma ser o assentamento mais próximo. Um ponto válido de via/setor/falésia tem sempre prioridade. O clima da cidade pode diferir de uma falésia devido à distância, elevação e terreno, por isso os dados baseados na cidade aparecem nas vistas de clima e filtros, mas **não desbloqueiam badges de clima**. Podes remover o recurso a qualquer momento.

O logbook e a atividade recente mostram a fonte da localização meteorológica. O importador, o histórico, o calendário, o cartão de condições, os resumos de visitas a falésias e o logbook utilizam todos a mesma chave de localização/dia resolvida. Alterar ou remover um recurso interrompe imediatamente a utilização da sua chave antiga; o clima antigo permanece em cache e ainda pode ser utilizado por outras escaladas nessa localização. Recolhe o próximo lote de clima para preencher uma localização recém-escolhida. Apagar os dados locais elimina as correspondências de locais, as escolhas guardadas e os resultados das pesquisas, além de cancelar as pesquisas em curso.

Quando esses pontos faltam, a geometria explicitamente digitada de Polígono/MultiPolígono GeoJSON numa falésia ou setor identificado pode fornecer diretamente a sua primeira coordenada de limite exterior; nenhum centro ou centroide é calculado. Isto é legendado como **Polígono de área aproximada** e não desbloqueia badges de clima ou de Face de Sol de Verão. Os pontos de via e falésia têm sempre prioridade. Excluem-se as fronteiras de países ou regiões, as formas inválidas, as áreas grandes (com uma diagonal da caixa delimitadora superior ao limite conservador de 15 km) e as formas que cruzam a linha internacional de mudança de data. As listas de limites sem indicação de tipo e os formatos Fence não documentados continuam sem suporte. Ainda não há uma amostra de polígonos do fornecedor para testar. Só se recorre à localidade selecionada se estas alternativas geométricas também falharem. A importação de meteorologia tem de estar ativa para obter os dias em falta. O emblema Summer Sun Face usa dados das etiquetas das vias verificados em separado. Consulte [Emblemas](/docs/badges).
