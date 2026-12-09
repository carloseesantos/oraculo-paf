# EP.06 — Handoff editorial do capítulo 6

- **Projeto:** ORÁCULO PAF · **Série:** Do Zero ao Produto · **Newsletter:** Papo de Gerente
- **Episódio:** EP.06 — o primeiro compartilhamento
- **Preparado por:** PMO / Project Manager Agent, em 09/12/2026
- **Base:** branch `feat/ep06-us07-share`, HEAD `58ee6a6`, `app.version` ainda `5.0`
- **Uso:** material para outro chat escrever o capítulo. Este arquivo não é o artigo.

O relatório operacional está em `docs/EP06_EXECUTION_REPORT.md`. Decisões: DEC-026 e DEC-027. Provas: `docs/evidences/` e `docs/EP06_QA_RESULTS.md`.

---

## 1. Tese que os fatos suportam

O ORÁCULO PAF deixou de ser só um card na tela. Em 08/12/2026, num Android Emulator, Consultar mostrou uma mensagem e Compartilhar abriu a folha nativa do Android com a imagem daquele card. No dia seguinte, o responsável pelo produto disse que o compartilhamento e o fallback de texto tinham funcionado, e que não havia celular físico para continuar.

O capítulo pode contar essa passagem. O capítulo precisa carregar o recibo junto: a folha de compartilhamento foi fotografada; o arquivo recebido por uma pessoa, não. A vontade espontânea de compartilhar continua sendo a hipótese do MVP, e nenhuma dessas provas a confirma.

Título de trabalho, só sugestão: *A folha abriu. O celular físico, não.*

---

## 2. Linha do tempo

1. **30/07/2026** — ADR-005: compartilhar a imagem do card e, se a captura falhar, cair para texto. Sem nome de biblioteca.
2. **03/11/2026** — EP.05, versão documental 5.0. Home, consulta e card existem. Compartilhamento, não.
3. **12/11/2026, 15:05** — commit `d8c17d4` acrescenta um parágrafo ao diário: o app teria rodado no emulador com Expo Go SDK 58 e três consultas. O commit não traz imagem.
4. **08/12/2026, 20:06:44–20:10:28** — oito screenshots da janela do emulador, feitos com `gnome-screenshot` no host. O relógio desenhado no aparelho marca 8:04–8:08.
5. **08/12/2026, 20:16** — commit `96ea4a2` grava o código. As fotos são anteriores ao commit. A tela combina com esse código; o hash não está escrito na imagem.
6. **08/12/2026, 20:21** — commit `fc46ebd` grava dependências, handoffs e as fotos. O handoff do Frontend, nesse mesmo commit, diz que o emulador estava indisponível. O modelo de resultados diz que nada foi executado.
7. **09/12/2026, 15:45** — commit `58ee6a6`, ainda só local, substitui o modelo pela leitura das fotos e pela declaração do responsável. Autor: Carlos Eugenio.
8. **09/12/2026** — o PMO repetiu typecheck, checagem das mensagens e export Android, olhou as oito imagens e não abriu o emulador de novo. `adb` não existe na máquina da auditoria. Versão permanece 5.0.

---

## 3. O que cada agente fez

| Agente | Artefato | O que é seguro dizer |
|---|---|---|
| Architect | `docs/EP06_ARC_HANDOFF.md` | Propôs o mecanismo e avisou que não tinha implementado nem testado |
| Frontend | commits `96ea4a2` e `fc46ebd`; `docs/EP06_FE_HANDOFF.md` | Implementou o fluxo e passou nas checagens estáticas. A frase "emulador indisponível" não descreve as fotos do mesmo commit |
| QA Planner | `docs/EP06_QA_SHARE_PLAN.md` | Escreveu 17 cenários quando o código ainda não existia. Todos nasciam `NOT RUN` |
| QA Auditor | `docs/EP06_QA_RESULTS.md` | Não rodou os testes. Classificou as fotos e registrou a fala do responsável |
| Responsável pelo produto | declaração dentro do commit `58ee6a6` | Homologou compartilhamento e fallback no ambiente que tinha, e adiou o aparelho físico |
| PMO | este handoff e o relatório | Conferiu Git, código, comandos e pixels. Não promoveu a versão |

Quem capturou as imagens não está nomeado num roteiro de teste. O metadado diz `gnome-screenshot` e o horário do host.

---

## 4. Matriz para o capítulo

| História | Tarefa | Arquivo | Prova | Estado honesto |
|---|---|---|---|---|
| US-07, estratégia | TASK-US07-01 | ADR-005 e handoff do Architect | Documentos | Definida |
| US-07, código | TASK-US07-02 | `shareService.ts`, `ShareButton.tsx`, `MessageCard.tsx`, `HomeScreen.tsx` | Commits; typecheck; 643 módulos no export | Implementada |
| US-07, imagem na sheet | TASK-US07-02 | os mesmos, em execução | `EP06-S02.png`, `EP06-S06.png` | Vista no emulador |
| US-07, texto de reserva | TASK-US07-02 | `shareService.ts` | Frase do responsável. Nenhuma foto desse ramo | Declarada, não fotografada |
| US-07, aparelho real | TASK-US07-03 | — | A janela se chama Android Emulator | Não feita |
| US-09, histórico | TASK-US09-02 | arquivo ausente | — | Pendente |
| US-13, build | TASK-US13-02 | `eas.json` ausente | — | Pendente |

Enquanto US-09 e US-13 estiverem pendentes, o MVP está incompleto. O EP.06 não é o lançamento.

---

## 5. As fotos, com nome e hora exatos

Todas em `docs/evidences/`. Todas 522×1195. Todas com `Software=gnome-screenshot`. A barra da janela começa com "Android Emulator - Medium_Phone_API_3".

| Arquivo | Creation Time | Relógio na tela | O que se vê |
|---|---|---|---|
| `EP06-S01.png` | ter 08 dez 2026 20:06:44 | 8:04 | Home, card e botão Compartilhar. Texto de `msg-015`: "A sorte está a caminho. Pegou trânsito, aparentemente." |
| `EP06-S02.png` | 20:07:16 | 8:05 | Folha "Sharing image". A prévia é o card de `msg-015`, sem os botões da Home. Alvos: Quick Share, Drive, Print, Gemini, Maps. "No recommended people to share with" |
| `EP06-S03A.png` | 20:08:35 | 8:06 | Google Lens com a imagem do card e o texto de `msg-015` |
| `EP06-S03B.png` | 20:08:41 | 8:06 | O Lens traduz e comenta a frase. Aparecem também resultados de busca (Facebook, um anúncio). Isso é resposta do Lens, não conteúdo do app |
| `EP06-S04.png` | 20:09:08 | 8:07 | Home de novo, mesma `msg-015`, Compartilhar visível, sem aviso de erro |
| `EP06-S05.png` | 20:09:18 | 8:07 | Outra consulta. Texto de `msg-001`: "Até a janela fechada guarda um pedaço de céu." |
| `EP06-S06.png` | 20:09:30 | 8:07 | Nova folha "Sharing image" com o card de `msg-001`. Alvos: Quick Share, Google com rótulo cortado "Search ima", Bluetooth, Drive, Print |
| `EP06-S08.png` | 20:10:28 | 8:08 | Home com `msg-013`: "Pedi uma resposta ao universo. Ele mandou um 'visualizado'." Sem folha de compartilhamento |

Não há `EP06-S07.png`.

Sequência que as horas sustentam: card de `msg-015`, folha de imagem, Lens lendo essa imagem, volta à Home com a mesma frase, outra mensagem (`msg-001`), outra folha de imagem, e por fim `msg-013` só na Home.

---

## 6. Aprendizados que saem dos fatos

- Implementar, fotografar a folha e validar no aparelho de uma pessoa são três momentos. O EP.06 atravessou os dois primeiros no caminho da imagem e parou antes do terceiro.
- A prova do compartilhamento visual, nesta rodada, é a prévia dentro da folha e a leitura do Lens. A prova de entrega seria o arquivo dentro de outro aplicativo, conferido. Essa segunda prova não está no repositório.
- Um handoff pode dizer "não rodei" no mesmo commit em que as fotos entram. O capítulo fica mais verdadeiro se mostrar os dois documentos lado a lado do que se escolher um.
- O responsável preencheu com a própria palavra o que o screenshot não mostrou: o fallback. Essa palavra vale como homologação humana limitada. Vale menos como roteiro reproduzível, porque destino, mensagem e passo a passo não foram anotados.
- O critério antigo continua de pé: abrir a folha não mede vontade de compartilhar. A hipótese do MVP (DEC-002) segue em aberto.
- A versão 5.0 não foi mexida. Fechar o episódio editorial e aprovar a funcionalidade são atos separados. A proposta de 6.0, se for aceita, precisa dizer que a rodada terminou e que a US-07 não foi aprovada.

---

## 7. Afirmações com prova

- Existe código de compartilhamento na branch, com as duas bibliotecas e o plugin `expo-sharing`.
- Em 09/12/2026, typecheck passou, as 18 mensagens passaram nas 17 checagens e o export Android gerou 643 módulos.
- Duas folhas nativas de imagem foram fotografadas, uma para `msg-015` e outra para `msg-001`, e a prévia mostra o card sem o botão Compartilhar.
- O Google Lens, no emulador, recebeu a imagem de `msg-015` e leu o texto.
- O responsável pelo produto registrou que considerava o compartilhamento e o fallback funcionais, e que o teste em aparelho físico ficava para depois por falta de dispositivo.
- Não há `historyService` nem `eas.json`.
- `app.version` está em 5.0. As versões do pacote e do `app.json` estão em 1.0.0.

## 8. Afirmações sem prova no repositório

Use outra formulação, ou omita.

- "O compartilhamento foi validado em Android físico." A janela é um emulador. US07-T01 está `NOT RUN`.
- "O fallback foi demonstrado." Foi declarado. Nenhuma imagem mostra folha de texto.
- "A mensagem chegou no WhatsApp" ou em qualquer conversa. Os alvos fotografados não incluem um envio concluído a uma pessoa. O Lens interpreta imagem; não é o destinatário humano.
- "O usuário quer compartilhar." Isso é a hipótese. O teste foi dirigido.
- "Todos os cenários de QA passaram." Passaram, com prova visual, a abertura da folha. Um cenário passou por declaração. Cinco ficaram bloqueados por prova incompleta. Dez não rodaram. Nenhum foi marcado FAIL.
- "O cancelamento foi testado." S04 mostra a Home usável de novo. Não mostra o gesto de cancelar.
- "A captura aguenta fonte grande e a mensagem mais longa." `msg-013` está legível na Home. Não há PNG dessa mensagem nem teste a 130% ou 150%. `msg-009` não aparece.
- "Foi Expo Go" nas fotos de 08/12. A engrenagem está lá; o nome do cliente, não. A frase sobre Expo Go está no diário de 12/11, sem arquivo de imagem.
- "O app em execução era o commit `96ea4a2`." As fotos são de minutos antes. A UI combina. O hash não está na captura.
- "O MVP está pronto" ou "a versão 6.0 já foi publicada." Nem a versão foi gravada, nem US-09 e US-13 existem.
- Resultados de compra ou posts que o Lens mostrou debaixo da tradução. São resposta do Lens.

---

## 9. Voz sugerida para o artigo, sem escrevê-lo

Contar em ordem: o card que já existia; a decisão antiga de imagem com texto de reserva; o código que finalmente captura só o card; a fotografia da folha com a frase da sorte no trânsito; o Lens lendo essa frase em voz alta, por assim dizer; a segunda folha, já com a janela e o céu, para mostrar que o card trocado não ficou preso na imagem anterior — com a ressalva de que isso é sequência de fotos, não um vídeo contínuo; e a frase do responsável sobre o fallback e sobre o celular que não estava em cima da mesa.

Fechar no limite, não no anúncio. O episódio entregou o primeiro compartilhamento observável. Não entregou o teste da hipótese, nem o histórico, nem a build, nem o aparelho na mão.

Riscos que cabem numa frase, se o texto precisar deles: o compartilhamento ainda pode se comportar de outro jeito num Android físico (RISK-009); a fonte ampliada ainda não foi vista na imagem capturada (RISK-018); o SDK 58 segue com patches atrás do registro atual e com alertas de auditoria que ninguém corrigiu à força, porque a correção quebraria o SDK (RISK-015).

---

## 10. O que falta para uma frase de "aprovado"

Aparelho Android físico identificado, folha aberta nele, arquivo recebido num aplicativo destino e comparado com a mensagem da vez, cancelamento sem travar, fallback provocado e conferido, e pelo menos uma fonte ampliada sem corte. Até lá, a frase suportada é: implementado, visto no emulador, homologado pelo responsável dentro desse limite, e ainda não aprovado.
