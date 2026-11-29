# CPR (Climber Performance Rating)

O **CPR** é a classificação do theCrag para a sua capacidade de escalada. O Crag Stats mostra uma cronologia do CPR para **desportiva**, **tradicional** e **boulder** separadamente, tal como o theCrag faz, porque as três modalidades são classificadas de forma muito diferente.

## Como o theCrag calcula o CPR

theCrag desenvolveu o CPR através de uma análise estatística de cerca de um milhão de registos. As ideias principais:

- **Cada grau é cerca de 5× mais difícil do que o anterior** (fator de potência _P_ = 5 na escala Ewbank). Cada via única que completou adiciona aproximadamente _P_ elevado à potência do seu grau a um total. O total é convertido novamente num grau através de um logaritmo de base 5. Assim, cinco ascensões de um determinado grau valem sensivelmente o mesmo que uma ascensão do grau seguinte.
- **Ajustes de registo.** A forma como escalou é importante. Antes de calcular a pontuação, aplica-se um ajuste de grau a cada registo. Por exemplo, na escalada desportiva os escaladores fazem red point cerca de **2.1 graus** acima do seu nível à vista, e em tradicional um pink point é cerca de **0.8 graus** mais fácil que um red point. Os desvios são calculados separadamente para desportiva, tradicional e boulder.
- **Solidificar um grau.** Um único registo num novo grau pode ser uma via generosa ou sorte. O seu _grau_ sobe apenas após cerca de **três** registos no mesmo, mas cada ascensão continua a somar para a classificação.
- **Declínio.** Se parar de escalar, o CPR desce cerca de **0.7 graus Ewbank por ano** (aproximadamente três quartos de um grau).
- As **repetições** de uma via contam apenas uma vez (o melhor registo), e é utilizado o grau atribuído à via em vez da sua opinião pessoal.

theCrag mantém duas classificações para escalada desportiva, tradicional e boulder: uma que diminui com o tempo e outra que se mantém.

## De onde o Crag Stats obtém os dados

- **Da API do theCrag (preferencial).** Quando sincroniza com uma chave de API de apoiante, cada ascensão pode conter os valores de CPR do próprio theCrag. Se um número suficiente das suas ascensões numa modalidade os tiver (pelo menos 3, e pelo menos 20% das ascensões dessa modalidade), a cronologia utiliza o **CPR com declínio do theCrag**, identificado como _theCrag CPR_.
- **Modelo aproximado (alternativa).** Caso contrário, o Crag Stats calcula o seu próprio CPR, identificado como _Aprox._ Utiliza os mesmos princípios: _P_ = 5, o melhor registo por via, ajustes de registo e um declínio de 0.7 graus/ano. Os ajustes de registo são estimativas, por exemplo: desportiva à vista +2.1, flash +1.4, red point 0, pink point −0.5, tentativas −3. **Não é uma cópia da implementação proprietária do theCrag**, por isso conte com pequenas diferenças.

## Como ler a cronologia

- Cada **coluna** representa um trimestre.
- As **velas** mostram o intervalo de graus escalados nesse trimestre para cada tipo de registo. Tal como no theCrag, o registo mais puro fica no topo: à vista verde, flash amarelo, red point vermelho, pink point rosa, encadeado/limpo azul, tentativas cinzento.
- A **linha preta** representa o seu CPR ao longo do tempo. Um círculo marca o seu **pico** e um ponto vazio a sua classificação **atual**.
- O **fundo colorido** mostra as faixas de nível (Iniciante → Elite) nos seus limites de grau reais.
- As **barras** por baixo mostram quantas ascensões registou nesse trimestre. Clique numa delas para abrir essas ascensões na caderneta.
- Uma **divisória tracejada** com **⋯** no eixo do tempo marca um intervalo de mais de um trimestre.
- **Mostrar trimestres vazios** atribui a cada trimestre a sua própria coluna entre o seu primeiro e o seu último registo. Os trimestres sem ascensões permanecem vazios e **quebram a linha preta**, para que uma paragem longa não seja interpretada como um progresso constante. O gráfico desliza lateralmente quando as colunas extra precisam de mais espaço. Deixe a opção desmarcada para manter a vista compacta, onde apenas os trimestres com ascensões têm uma coluna.

theCrag observa que um **topo cinzento** acima da linha (tentativas falhadas num grau superior) aparece muitas vezes pouco antes de uma subida de grau.

## Fontes

- theCrag: [Climber Performance Rating (CPR)](https://www.thecrag.com/en/article/cpr)
- theCrag: [Explicação da cronologia do CPR](https://www.thecrag.com/en/article/cprtimeline)
