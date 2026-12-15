# Manual do SukiLog

**Kendo Match & Tactical Analyzer**  
Versão web com projetos XML e vídeos do YouTube

Este manual explica como organizar uma sessão, registrar instantes importantes de uma luta e revisar cada marcação. O SukiLog é uma versão web aprimorada, baseada no projeto VideoK descrito na dissertação de Ian Renon Louzada. Mantém a proposta de apoiar a análise técnico-tática de vídeo no kendô e adapta a implementação ao navegador: o vídeo é acessado por link do YouTube, a primeira passada registra somente o tempo, a classificação é feita depois e os dados ficam em arquivos XML. O SukiLog preserva o conhecimento específico do VideoK como referência metodológica, ao mesmo tempo que atualiza o fluxo de trabalho e a tecnologia.

## 1. Iniciar o SukiLog

1. Abra o Terminal e entre na pasta do projeto:

   ```sh
   cd "/Users/alberto/Documents/ChatGPT/VideoK"
   ```

2. Inicie o servidor:

   ```sh
   npm start
   ```

3. No navegador, acesse [http://localhost:3000](http://localhost:3000).
4. Mantenha o Terminal e o servidor em execução enquanto usar o sistema. Para encerrar, volte ao Terminal e pressione `Ctrl+C`.

O aplicativo precisa de Node.js 18 ou mais recente. Na primeira vez, o computador precisa estar conectado à internet para carregar o player incorporado do YouTube.

## 2. Projetos e arquivos XML

Os projetos ficam na pasta `data/` dentro da instalação do SukiLog. Cada XML corresponde a um evento, atleta, treino ou conjunto de lutas. Use um projeto por unidade de trabalho que queira manter separada.

Na tela **Cadastros**, o cartão **Projetos XML** mostra o arquivo ativo.

- **Escolher arquivo** abre a janela com os XML que já estão na pasta `data/`. Selecione um item para carregar seus dados.
- **Criar projeto** cria um XML com o nome informado e passa a usá-lo. Evite reutilizar um nome existente: o sistema não deve sobrescrever um projeto existente.
- **Importar arquivo XML** copia um XML do computador para a pasta `data/` e abre esse projeto. A importação preserva o arquivo original de origem.
- **Baixar XML** salva uma cópia do projeto ativo no computador. Guarde cópias de segurança em outro local.

Ao recarregar a página, o projeto ativo é carregado pelo servidor. Para continuar outro trabalho, abra **Escolher arquivo** e selecione o XML correspondente. Arquivos XML guardados fora de `data/` só aparecem na lista depois de importados.

## 3. Preparar evento e atletas

Na aba **Cadastros**:

1. Preencha nome e local do evento e clique **Salvar evento**.
2. Cadastre os atletas, incluindo academia/dojo e os dados que forem úteis para a análise.
3. Na área **Lutas**, selecione os dois atletas, a data e a fase (por exemplo, preliminar, semifinal ou final).
4. Cole a URL do vídeo no YouTube e salve a luta.

Use links públicos ou não listados que permitam reprodução incorporada. Alguns vídeos bloqueiam a incorporação, requerem login ou têm restrições regionais; nesses casos, o player pode não funcionar. O SukiLog registra o link, não baixa nem armazena o arquivo de vídeo. Se o vídeo for removido ou o link mudar, o projeto XML não contém uma cópia substituta.

## 4. Primeira passada: marcar instantes

A primeira passada serve para criar uma lista cronológica de momentos para revisar. Ela não exige decidir imediatamente se o instante representa golpe, movimento ou distância.

1. Abra **Player/Marcador** e selecione a luta na lista lateral.
2. Reproduza o vídeo e pressione **Salvar momento** assim que identificar uma ocorrência relevante. O atalho `S` também salva o instante. A reprodução continua.
3. Repita durante toda a luta. Cada acionamento cria um registro separado com o tempo atual do player, em segundos com casas decimais, e estado **Pendente**.
4. Use os controles de reprodução para pausar, retomar e saltar. Os momentos salvos aparecem na tabela, ordenados pelo tempo.

O instante é lido da API do player do YouTube e gravado com resolução decimal de milissegundos. Isso descreve a resolução do registro, não garante precisão física de milissegundos: a busca e a reprodução dependem do vídeo, da rede, do navegador e do player. Os botões de avanço de aproximadamente 1/30 segundo não são avanço real quadro a quadro. Para análise de uma ação ambígua, reveja o trecho em câmera lenta quando disponível e registre a incerteza nas notas.

A tabela indica quantos momentos existem e permite filtrar por tipo, atleta ou estado de revisão. O filtro **Pendentes** ajuda a retomar a classificação depois.

## 5. Segunda passada: classificar os momentos

Depois de percorrer a luta, revise os itens pendentes um por um:

1. Clique no tempo da linha para buscar aquele instante no vídeo.
2. Dê duplo clique na linha para abrir **Análise do momento**.
3. Use as abas **Golpe · Waza**, **Movimento** ou **Distância · Ma-ai**, como a interface do VideoK organiza as categorias. Cada aba abre seus próprios seletores. Se ainda não for possível decidir, deixe sem categoria e retorne depois.
4. Para **Golpe**, selecione atleta, padrão técnico (*Shikake*, *Oji* ou *Hansoku*), waza e alvo/ocorrência (Men, Kote, Do, Tsuki ou Hansoku); registre também o resultado, inclusive *ippon*. As opções de waza dependem do padrão selecionado. A dissertação descreve Seme, Renzoku, Harai, Debana, Hiki, Katsugi e Maki como Shikake-waza; e Nuki, Suriage, Kaeshi, Uchiotoshi e Kiriotoshi como Oji-waza. O Kiriotoshi está descrito no texto da dissertação, embora não esteja na carga inicial do código legado; o Seme aparece na figura de classificação e na dissertação.
5. Para **Movimento**, registre família, movimento específico e direção. A família Ashi-sabaki inclui Okuri-ashi, Ayumi-ashi, Hiraki-ashi, Tsugi-ashi, Fumikomi-ashi e Suri-ashi. Tai-sabaki e Seme/transição oferecem campos complementares de ação corporal ou contexto tático.
6. Para **Distância**, registre faixa de ma-ai (Tō-ma, Issoku-ittō-no-ma-ai, Chika-ma ou Tsuba-zeriai) e dinâmica observada (aproximação, manutenção/controle, afastamento, ruptura/abertura ou transição). O ma-ai é relacional e muda durante a luta; avalie conforme o vídeo, não como medida fixa em metros.
7. Indique o atleta quando for possível atribuir uma ação individual. Em registros de distância, use a nota para esclarecer a relação entre os dois atletas. Preencha observação complementar e resultado quando forem pertinentes.
8. Marque **Momento revisado** quando tiver concluído a avaliação e salve.

Uma marcação é um ponto de referência no tempo. Em uma análise observacional, a categoria precisa ter um significado estável: combine previamente o que contará como golpe, movimento ou mudança de distância e aplique o mesmo critério a todas as lutas. Não transforme uma impressão retrospectiva em fato sem evidência suficiente no vídeo; use a nota para explicar casos duvidosos.

### Sugestão de protocolo de análise

- Defina antes da coleta quais lutas, atletas e situações serão observados e que pergunta a análise pretende responder.
- Escreva critérios operacionais simples para cada categoria e para os resultados. Por exemplo: quais sinais observáveis distinguem tentativa de golpe, golpe válido, defesa, deslocamento e mudança de ma-ai. Adapte os critérios ao objetivo e às regras do evento.
- Faça uma coleta piloto em uma luta. Ajuste as definições se duas situações parecidas levarem a decisões diferentes.
- Se a consistência for importante, reveja uma amostra mais tarde sem consultar as classificações anteriores e compare suas decisões. Outra pessoa pode classificar a mesma amostra independentemente. Registre divergências e resolva-as com critérios explícitos.
- Preserve o projeto original e use cópia/XML separado para uma nova rodada de codificação, se precisar comparar avaliações sem apagar o histórico.
- Ao relatar resultados, informe quais vídeos foram analisados, como as categorias foram definidas e quem realizou a codificação. O software organiza os dados; não prova por si só a confiabilidade da análise.

A Figura 5 da dissertação mostra as abas Waza, Movement e Distance e, em Waza, a sequência de classificação por padrão técnico, waza e alvo, além do indicador de Ippon. O código legado confirma esse fluxo de classificação dos golpes, mas as tabelas reservadas a movimentos e distâncias não tinham categorias preenchidas. Por isso, o SukiLog preserva o fluxo e a taxonomia de golpes documentados no VideoK e acrescenta listas próprias para detalhar movimento e ma-ai. Os termos e faixas de ma-ai e as classes de movimentação são referências de Kendô; ajuste as definições operacionais ao protocolo do seu dojo ou estudo.

A dissertação de referência avaliou repetibilidade intra-avaliador (duas coletas pelo mesmo avaliador) e concordância entre avaliadores. Essa é uma orientação metodológica possível para pesquisas e avaliações sistemáticas; o SukiLog não calcula automaticamente correlação, concordância ou validade estatística.

## 6. Revisar e comparar

- Clique no tempo para voltar ao momento correspondente.
- Use velocidade reduzida, quando oferecida pelo YouTube, para observar a sequência. A disponibilidade e as velocidades variam conforme o vídeo.
- **Loop ±1s** repete um trecho de aproximadamente dois segundos em torno do momento selecionado.
- Marque dois itens na coluna **Compare selecionados** e escolha **Comparar selecionados**. O player mostra um tempo por vez; use **Alternar momento** para alternar entre A e B. Não há reprodução simultânea sincronizada.
- Os filtros permitem concentrar a revisão em golpes, movimentos, distâncias, atletas ou estados pendentes/revisados.

## 7. Anotações visuais e medidas

Selecione um momento antes de usar as ferramentas de linha, seta, círculo ou medida. As formas ficam associadas à marcação selecionada e são guardadas no XML como coordenadas relativas da imagem.

A ferramenta **Calibrar** solicita que você trace uma distância conhecida visível no quadro e informe seu comprimento. Depois, medidas traçadas no vídeo serão estimadas com base nessa referência. Use essa estimativa apenas quando a referência e a distância observada estiverem aproximadamente no mesmo plano e sob perspectiva comparável. A câmera em ângulo, movimento, zoom, distorção e profundidade podem alterar a escala aparente; sem condições adequadas, prefira a medida em pixels e não trate o valor em metros como medição precisa.

## 8. Salvar e proteger os dados

Os cadastros, lutas, marcações, classificações e anotações são gravados no XML do projeto ativo dentro de `data/`. Não existe banco de dados necessário para esse fluxo. Mantenha a pasta `data/` e faça cópias periódicas pelo botão **Baixar XML** ou copiando os arquivos com o servidor parado.

Não edite o XML manualmente enquanto o projeto estiver aberto no aplicativo, pois uma gravação posterior pode substituir alterações externas. Para mover trabalho a outro computador, baixe ou copie o XML, transfira-o e use **Importar arquivo XML** no outro SukiLog.

## 9. Limites importantes

- É necessário internet para carregar e reproduzir vídeos do YouTube.
- Disponibilidade de vídeo, incorporação e controle de reprodução dependem do YouTube e das permissões do proprietário.
- A resolução decimal do tempo não significa precisão garantida ao quadro; o player incorporado não oferece controle confiável de quadro a quadro.
- A comparação é sequencial, não simultânea.
- O software não detecta técnicas, atletas, pontos, táticas ou distância automaticamente. A interpretação cabe ao avaliador.
- Medidas em metros são estimativas condicionadas à perspectiva e à calibração.

## Projeto de origem e referência metodológica

O SukiLog parte do **VideoK**, projeto de programa computacional para análise técnico-tática de vídeo no kendô desenvolvido no contexto da pesquisa abaixo. O manual e a interface atuais descrevem a versão web aprimorada: mantém o domínio de análise do projeto de origem e o reorganiza para trabalhar com links do YouTube, marcação em duas passadas e persistência XML. As categorias e conclusões continuam sob responsabilidade do analista; a adaptação de plataforma não substitui o método nem a avaliação especializada.

LOUZADA, Ian Renon. *Desenvolvimento de um programa computacional para análise técnico-tática de vídeo no kendô*. Dissertação (Mestrado em Educação Física) — Universidade Federal do Espírito Santo, 2019. [Acessar diretamente o PDF da dissertação](https://sappg.ufes.br/tese_drupal//tese_13352_Disserta%E7%E3o%20-%20final.pdf). A descrição do estudo registra o desenvolvimento de uma metodologia de análise técnico-tática, duas coletas pelo mesmo avaliador e comparação com coleta independente de um segundo avaliador em lutas do 15º Campeonato Japonês de Kendô. Este manual reaproveita a ênfase em critérios consistentes e verificação da reprodutibilidade, adaptando-a às funções do SukiLog.

### Referências terminológicas complementares

- [Kendo America — Japanese-English Dictionary](https://www.kendo-usa.org/reference/j_e_dictionary.htm): termos de distância como *tō-ma* e conceitos de movimentação corporal.
- [Kendo Club at the University of Michigan — Japanese pronunciations and definitions](https://michigankendo.com/resources/kendo-japanese-pronunciations-and-definitions): glossário de *ashi-sabaki*, deslocamentos e direções.
