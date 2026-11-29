# Sincronização do logbook

O Crag Stats obtém o teu logbook de uma de duas formas:

- **Sincronização por API** com uma chave de API de apoiante do theCrag. Esta corre de acordo com o agendamento existente (`SYNC_CRON`, diariamente por predefinição), a partir de **Definições → Sincronizar agora** (abre **`/settings`**, ou **`/login`** primeiro se `APP_PASSWORD` estiver definida), e a partir do worker do Docker. Uma nova instalação sincroniza ao iniciar quando uma chave está configurada.
- **Upload manual de CSV**. Exporta o teu logbook no theCrag e faz o upload do ficheiro em **Definições → Importação de CSV** sempre que quiseres atualizar.

## Backup: manter uma cópia local

A tua conta theCrag continua a ser a fonte de verdade para o logbook ativo. O Crag Stats armazena ascensões sincronizadas, definições, objetivos, cache de histórico de vias, dias meteorológicos e estados relacionados em **SQLite** (`DATABASE_PATH`, normalmente `./data/crag-stats.sqlite` ou `/data/crag-stats.sqlite` no Docker). Faz backup do **volume de dados** do Docker (ou do diretório do host que montares em `/data`) com os restantes backups do teu homelab. Para um backup de ficheiro consistente, para todas as aplicações e workers que utilizam essa base de dados, copia o volume incluindo quaisquer ficheiros auxiliares `-wal` / `-shm`, e em seguida reinicia-os. Copiar estes ficheiros um a um enquanto os processos de escrita estão a correr pode produzir um backup inconsistente; utiliza uma ferramenta de backup online compatível com SQLite se precisares de manter a aplicação em execução. O Compose já persiste o volume entre atualizações de imagem.

Para uma cópia portátil em estilo folha de cálculo, abre **Definições → Privacidade e controlo de dados** e utiliza **Descarregar CSV do logbook** (a mesma ação que `/settings/export`). O ficheiro é um CSV semelhante ao do theCrag do logbook local: vias, ticks, parceiros, qualidade, datas e comentários/notas. As notas são sempre incluídas neste download porque este é o teu backup; trata o ficheiro como dados pessoais. Podes reimportá-lo mais tarde com **Definições → Importação de CSV** (apenas upsert — não remove ascensões que não constem no ficheiro). Descarrega um CSV antes de **Limpar todos os dados locais** se quiseres uma alternativa enquanto reconstróis a partir do theCrag — um backup do volume continua a ser o caminho completo para o restauro.

O CSV das Definições é do Crag Stats, não uma extração direta do theCrag. Para um backup a montante do próprio logbook, utiliza também a opção do próprio theCrag **Ação → Exportar logbook como CSV** no teu logbook online.

## O que uma sincronização manual importou

Após o sucesso de **Sincronizar agora** ou **Sincronização total**, as Definições mostram ascensões processadas, novas ascensões, ascensões existentes atualizadas, novas vias e ascensões/vias removidas.
Uma via partilhada por várias ascensões conta como uma nova via. “Atualizado” significa que uma ascensão existente foi processada novamente; não significa que o seu conteúdo tenha mudado.
Um logbook sem alterações mostra, portanto, zero adições/remoções e as ascensões existentes como atualizadas. Execuções ignoradas e erros mostram as suas próprias mensagens, não um resumo de sucesso.

Os uploads manuais de CSV também mostram contagens de processados/novos/atualizados, mas nunca removem entradas em falta. O enriquecimento de dados de vias e meteorologia são importações separadas em segundo plano: quando ativados, iniciam-se após cada sincronização ou upload de CSV bem-sucedido (incluindo uploads para `POST /api/logbook/csv`), e não estão incluídos nestas contagens de logbook. O resumo descreve a ação do botão concluída; não é um histórico de sincronização persistente.

## Sincronização por API

Define `THECRAG_API_KEY` com a tua chave de leitura de logbook de apoiante. Cada sincronização lê o logbook completo e reconcilia as ascensões locais, incluindo eliminações. Este modo fornece dados mais completos sobre as vias, o perfil e as vias de várias enfiadas. É o único modo em que o Crag Stats contacta automaticamente o theCrag para obter os registos de escalada.

### Se a sincronização por API falhar

As Definições mostram a falha e retêm a hora da última sincronização bem-sucedida. A mensagem indica a causa quando o theCrag reporta uma, seguida do código de erro curto do theCrag (por exemplo, `invalid-api-key`):

- **Chave inválida:** o theCrag rejeitou a `THECRAG_API_KEY`. Verifica se existem erros tipográficos ou substitui-a se tiver expirado ou tiver sido revogada, e depois reinicia o servidor.
- **Acesso negado:** a chave não tem acesso de leitura ao logbook. Verifica a tua chave de apoiante ou, em alternativa, faz o upload manual da tua exportação CSV (abaixo).
- **Limite de utilização:** a chave atingiu o limite de pedidos do theCrag. Aguarda que o limite seja reposto e sincroniza novamente.

Se uma página posterior falhar, as atualizações das páginas anteriores permanecem em cache, mas nenhuma ascensão em falta é eliminada e a execução não é marcada como bem-sucedida. A próxima execução agendada (diariamente por predefinição) ou **Sincronizar agora** tenta novamente o logbook completo a partir da página 1. As falhas de API não interrompem o agendamento.

## Upload manual de CSV

Sem chave de apoiante? No theCrag, abre o teu logbook e escolhe **Ação → Exportar logbook como CSV**, e depois faz o upload do ficheiro em **Definições → Importação de CSV**. Repete sempre que quiseres importar novos ticks.

Os uploads manuais adicionam e atualizam ascensões, mas nunca removem ascensões que não constem no ficheiro. Para descartar ticks eliminados, seleciona **Limpar todos os dados locais** e faz o upload de uma nova exportação. O CSV tem menos campos do que a API, incluindo menos dados de perfil, metadados de vias e informações de várias enfiadas, e não inclui as notas de ascensão privadas do theCrag (`privateMarkdown`); apenas a coluna pública de comentários é importada. Os dígitos simples de boulder australianos utilizam o País / caminho como uma dica de AU para que não se tornem graus V falsos.

A importação de dados de vias faz corresponder os créditos de FA/FFA ao teu nome de utilizador do theCrag. A sincronização por API guarda-o do teu perfil, e o `THECRAG_USERNAME` é ignorado nesse modo; uma instalação apenas com CSV define-o manualmente. Sem um login, a importação para antes de obter qualquer informação, por isso define-o (ou marca as primeiras ascensões manualmente no logbook).

## Logbook em CSV com dados de vias

Podes manter o logbook em CSV e continuar a ter dados de vias (popularidade, contagem de ascensões, qualidade, sazonalidade, enfiadas) e marcações automáticas de FA/FFA. Define:

- `CSV_INGEST_TOKEN`: um valor aleatório longo. É o que permite que um contentor ou script te envie uma exportação CSV, por isso também informa o Crag Stats de que os uploads são a fonte do logbook: não correm sincronizações por API, portanto as ascensões carregadas nunca são removidas, e a sincronização nunca escreve o perfil de escalador do titular da chave.
- `THECRAG_API_KEY`: a tua chave de leitura de logbook de apoiante, agora utilizada apenas para dados de vias e consultas de localização de falésias/setores.
- `THECRAG_USERNAME`: o teu nome de utilizador do theCrag, para que o histórico de FA/FFA coincida contigo (as exportações CSV não o incluem).

Esta é toda a configuração: três valores, sem troca de modo. Sem o `CSV_INGEST_TOKEN`, o `THECRAG_API_KEY` sincroniza o logbook e os dados das vias partilham a mesma chave. As importações de vias e meteorologia em segundo plano iniciam-se após cada sincronização ou upload de CSV bem-sucedido, e também seguem o `IMPORT_CRON` (diariamente por predefinição) em vez do agendamento do logbook, para que um `SYNC_CRON` semanal ou mensal continue a obter dados de vias diariamente. Definições → **Importar dados de vias** mostra o progresso e inicia uma execução manual.

## Fazer upload de um CSV a partir de outro contentor

Fazer o upload manual é adequado para atualizações ocasionais. Se mantiveres a tua exportação algures onde a tua rede possa ler — uma pasta partilhada, uma partilha Nextcloud ou Dropbox, ou um pequeno contentor auxiliar que faça o upload de cada nova exportação — o Crag Stats pode aceitá-la através de HTTP. Define `CSV_INGEST_TOKEN` com um valor aleatório longo, reinicia e, em seguida, envia o ficheiro via `POST`:

```bash
curl -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" \
  --data-binary @thecrag-logbook.csv
```

Um upload multipart com o ficheiro num campo `file` também funciona. Pedidos sem o token são rejeitados, e uma resposta bem-sucedida indica quantas ascensões foram processadas e quantas eram novas:

```json
{ "ok": true, "imported": 412, "created": { "routes": 318, "ascents": 412 } }
```

Para verificar uma instalação sem importar nada, envia um corpo que não seja uma exportação:

```bash
curl -s -o /dev/null -w '%{http_code}\n' -X POST https://cragstats.example.com/api/logbook/csv \
  -H "Authorization: Bearer $CSV_INGEST_TOKEN" \
  -H "Content-Type: text/csv" --data-binary 'x'
```

`400` significa que o endpoint está acessível e o token foi aceite: este rejeitou o corpo, pelo que nada foi escrito. `401` significa que o token não coincidiu, enquanto `404` significa que a imagem é anterior a este endpoint. Numa instalação com acesso restrito a toda a interface (`AUTH_SCOPE=all`), uma imagem mais antiga responde `401` para qualquer caminho `/api/` desconhecido, por isso interpreta o `401` como "token ou imagem".

Um ficheiro vazio, uma página de login guardada por engano ou qualquer ficheiro com mais de 25 MB é rejeitado em vez de ser importado. Este endpoint faz a mesma importação de apenas upsert que o formulário das Definições, pelo que nunca remove ascensões que não constem no ficheiro. Este não faz pedidos ao theCrag: a exportação tem de vir do teu próprio navegador ou de outra ferramenta que controles.

## Por que razão não existem downloads automáticos de CSV

O Crag Stats nunca inicia sessão no site do theCrag nem descarrega exportações por ti. theCrag exige nos seus [termos](https://www.thecrag.com/terms#ownership-and-licenses) que todo o acesso automatizado passe pela API. Cada exportação descarrega todo o registo de escalada, o que sobrecarrega os servidores. Exportar e carregar o CSV tu mesmo não tem problema.
