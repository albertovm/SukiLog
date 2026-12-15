# SukiLog

Aplicação web para análise de lutas de Kendo/Iaido, baseada no fluxo do SukiLog original: cadastro de evento, atletas e lutas e marcações de golpe (waza), movimento e distância.

## Executar

Requer Node.js 18 ou mais recente. No diretório do projeto:

```sh
npm start
```

Abra http://localhost:3000. O servidor cria e atualiza `data/SukiLog.xml` automaticamente. A tela inicial lista os projetos XML existentes; use **Escolher arquivo** para abrir o seletor da pasta `data/`, importe um XML externo para essa mesma pasta ou digite um nome para criar outro arquivo. O projeto ativo é lembrado ao recarregar a página.

## Vídeos do YouTube

Cadastre os atletas na aba Cadastros e crie uma luta com um endereço `youtube.com/watch?v=...`, `youtu.be/...`, `youtube.com/shorts/...` ou link de incorporação. O player incorporado fornece o tempo corrente para registrar as marcações. Alguns vídeos desativam incorporação ou exigem login e não podem ser reproduzidos em players externos. A API de incorporação do YouTube é carregada da internet. Câmera lenta e velocidade de reprodução variam conforme o vídeo e as capacidades expostas pelo player; o SukiLog não armazena cópias dos vídeos, apenas o link, os tempos e os dados de análise.

## Recursos

- Player web com reprodução, pausa, salto de cinco segundos e atalho de espaço.
- Cadastro de evento, local, atletas, academias, idade e gênero.
- Cadastro de lutas, fase, data, atletas e URL do YouTube.
- Botão **Salvar momento** registra somente o instante do vídeo (com precisão de milissegundos) e cria um item pendente, sem interromper a reprodução nem abrir formulário.
- Depois, clique em qualquer momento da lista para classificá-lo como golpe, movimento ou distância e, se desejar, preencher atleta, técnica e resultado.
- Revisão com velocidade reduzida, saltos curtos aproximados, loop local de 2 segundos e retomar no tempo do momento selecionado. O player do YouTube não garante avanço exato por quadro; o controle de 1/30 s é apenas uma busca aproximada.
- Filtros de momentos por golpe/movimento/distância, atleta e estado pendente/revisado.
- Comparação sequencial de dois momentos no mesmo player do YouTube.
- Setas, círculos e linhas sobre o vídeo, persistidos como coordenadas no XML. Medições em metros exigem calibrar uma distância conhecida no mesmo plano da imagem; sem calibração, o sistema mostra pixels.
- Exclusão de marcações, atletas e lutas; edição de lutas.
- Persistência XML no servidor e download de cópia pelo botão de exportação.

Os controles de edição avançada do VLC (equalizador, codecs, dispositivos nativos e logs LibVLC) não têm equivalente no player de navegador e ficam fora desta versão.
