# EP.06 — Relatório de auditoria da US-07

- **Projeto:** ORÁCULO PAF · **Série:** Do Zero ao Produto / Papo de Gerente
- **Papel:** PMO / Project Manager Agent
- **Data da auditoria:** 09/12/2026
- **Branch:** `feat/ep06-us07-share`
- **HEAD auditado:** `58ee6a682cc3320e1db1afcd2d7b815e4ccded6b`
- **Base de comparação:** `main` = `origin/main` = `d8c17d477e37528c20abdb40c6e05cdbadf2b139` (`app.version` 5.0, tag `ep05-v5.0`)
- **Versão documental ao fim desta auditoria:** `5.0` (6.0 proposta, não gravada)
- **Versão técnica do app:** `1.0.0` em `app/package.json` e `app/app.json`, inalterada

Este relatório registra o que está no Git, no código e nas capturas. Handoff de agente não foi tratado como execução quando o artefato ou a prova faltavam.

---

## 1. Resumo executivo

A US-07 saiu do papel. O repositório tem `shareService`, `ShareButton`, a `ref` do `MessageCard`, `react-native-view-shot@6.1.1` e `expo-sharing@~58.0.24`. No Android Emulator, a sheet nativa abriu com a imagem do card para `msg-015` e para `msg-001`. O Google Lens, no mesmo emulador, leu a imagem de `msg-015`.

O responsável pelo produto declarou, no commit `58ee6a6`, que o compartilhamento e o fallback funcionaram e que o Android físico não seria testado por falta de dispositivo (DEC-027). As oito imagens não mostram o ramo textual.

A US-07 está implementada, verificada estaticamente e observada em parte no emulador. Não está validada em Android físico e não teve aceite formal contra `docs/QA_CHECKLIST.md`. US-09 e US-13 continuam sem código. O MVP permanece incompleto.

Nesta auditoria não houve commit, tag, push nem alteração de `app.version`.

---

## 2. Revisão do Git

Working tree limpa no início da auditoria. Depois dela, só entram os documentos desta consolidação.

| Commit | Data | Autor | Conteúdo |
|---|---|---|---|
| `d8c17d4` | 12/11/2026 15:05 -0300 | Carlos Eugenio | Oito linhas em `docs/DIARY.md`. Nenhuma imagem. Mensagem: "Add first run evidences on Diary" |
| `96ea4a2` | 08/12/2026 20:16 -0300 | Carlos Eugenio | Código da US-07: 5 arquivos, +391/−8 |
| `fc46ebd` | 08/12/2026 20:21 -0300 | Carlos Eugenio | Dependências, plugin, handoffs, modelo de QA com todos os casos `NOT RUN` e as oito imagens. Publicado em `origin/feat/ep06-us07-share` |
| `58ee6a6` | 09/12/2026 15:45 -0300 | Carlos Eugenio | Reescrita de `docs/EP06_QA_RESULTS.md`. Local, um commit à frente do remoto. Sem push |

Tag existente: `ep05-v5.0` → `2ce3ffa`. Não existe tag do EP.06.

Diff `d8c17d4..58ee6a6`: 20 arquivos, +823/−24, mais os binários das capturas. Fora do app ficaram `messages.json`, navegação, `app.version` e as versões `1.0.0`.

`app/app.json` ganhou apenas:

```json
"plugins": ["expo-sharing"]
```

Isso configura a biblioteca de compartilhamento. Não há intent filter para o app receber compartilhamentos de outros aplicativos.

---

## 3. Execução de cada agente

### 3.1 Software Architect

Artefato: `docs/EP06_ARC_HANDOFF.md`.

O texto abre dizendo que a arquitetura foi proposta e que nenhuma implementação ou teste foi feito naquela análise. A referência era `main` em `d8c17d4`.

O que o código posterior cumpre: captura só da view do card, `collapsable={false}`, botão fora da captura, `captureRef` em PNG `tmpfile`, `Sharing.shareAsync` com `mimeType: "image/png"`, fallback por `Share.share`, trava síncrona, snapshot da mensagem, restauração da UI no `finally`, resultado `invoked | cancelled | failed`. `useOracleMessage` recebeu `showMessageById`, restrito a `__DEV__`, para o QA escolher mensagem. O Architect preferia não mexer no hook sem necessidade; a alteração existe e está limitada ao desenvolvimento.

O handoff pedia para não declarar a US-07 validada antes dos critérios. Esse limite foi respeitado pelo próprio Architect e permanece válido.

### 3.2 Frontend Mobile

Artefato: `docs/EP06_FE_HANDOFF.md`, mais os commits `96ea4a2` e `fc46ebd`.

O handoff marca a US-07 como implementada e verificada estaticamente, e diz que emulador e `adb` estavam indisponíveis naquela sessão, com todos os cenários `NOT RUN`.

A auditoria confirma o código e as dependências. Confirma também as verificações estáticas, repetidas em 09/12/2026 (seção 5). Não confirma a frase sobre o emulador: o mesmo commit `fc46ebd` que versiona o handoff versiona oito capturas do Android Emulator, tiradas minutos antes. O handoff ficou como registro da sessão de código, não como descrição do que as imagens mostram.

### 3.3 QA Planner

Artefato: `docs/EP06_QA_SHARE_PLAN.md`, de 08/12/2026.

Foi escrito contra a `main`, onde não havia `ShareButton`, `shareService` nem as dependências. O próprio plano diz que todos os resultados empíricos nasciam `NOT RUN` e que a US-07 não estava validada. Esse arquivo é protocolo. Não é resultado.

### 3.4 QA Auditor

Artefato atual: `docs/EP06_QA_RESULTS.md` no commit `58ee6a6`.

No commit anterior, `fc46ebd`, o mesmo caminho era um modelo vazio: "nenhum teste executado, sem evidências anexadas", embora as imagens já estivessem no commit. A reescrita de 09/12/2026 é o documento que passa a olhar as imagens.

O auditor declara que não executou testes próprios. Classificação que o PMO manteve depois de ver os PNGs:

| Classe | Quantidade | Casos |
|---|---|---|
| PASS visual | 1 | US07-Q03, sheet de imagem |
| PASS (PO) | 1 | US07-Q12, fallback, por declaração |
| BLOCKED | 5 | Q01, Q02, Q05, Q06, Q14 |
| NOT RUN | 10 | Q04, Q07, Q08, Q09, Q10, Q11, Q13, Q15, Q16, Q17 |
| FAIL | 0 | — |

Há uma homologação transversal, separada do Q04: compartilhamento de imagem no emulador, aprovado pelo responsável. Ela não promove o Android físico.

### 3.5 Responsável pelo produto

A aprovação humana está dentro de `docs/EP06_QA_RESULTS.md`, commit `58ee6a6`, autor Carlos Eugenio. Não há outro transcript no repositório. O teor registrado: o Android físico não aconteceria por falta de dispositivo; o compartilhamento funcionou; o fallback também; as imagens talvez não mostrassem isso; esses testes deviam ser considerados funcionais e validados por ele.

DEC-027 guarda essa frase no escopo em que foi dita: compartilhamento e fallback no ambiente disponível. A frase não enumera Q07, Q15, modo avião, fonte ampliada nem entrega a uma pessoa.

### 3.6 PMO

Leu os quatro handoffs, o código, o Git e as imagens. Repetiu typecheck, `check:messages`, export Android, `expo install --check`, `expo-doctor` e `npm audit`. Não abriu o emulador: `adb` não está instalado nesta máquina. Não alterou código de produto.

---

## 4. Matriz história → tarefa → arquivo → evidência → status

| História | Tarefa | Arquivo | Evidência | Status |
|---|---|---|---|---|
| US-07 | TASK-US07-01 | `docs/adr/ADR-005-compartilhamento-card.md`, `docs/EP06_ARC_HANDOFF.md` | Estratégia imagem + texto desde 30/07/2026; mecanismo nomeado no handoff | Documentado. A tarefa não é código |
| US-07 | TASK-US07-02 | `app/src/services/shareService.ts`, `app/src/components/ShareButton.tsx`, `app/src/components/MessageCard.tsx`, `app/src/screens/HomeScreen.tsx`, `app/src/hooks/useOracleMessage.ts`, `app/package.json`, `app/package-lock.json`, `app/app.json` | Commits `96ea4a2` e `fc46ebd`; typecheck, script e export de 09/12/2026 | Implementado e verificado estaticamente |
| US-07 | TASK-US07-02, caminho de imagem | os mesmos, em execução | `EP06-S01.png`, `S02.png`, `S03A.png`, `S03B.png`, `S05.png`, `S06.png` | Observado no emulador |
| US-07 | TASK-US07-02, fallback textual | `shareCurrentCard` em `shareService.ts` | Declaração no commit `58ee6a6`. Nenhuma imagem de sheet de texto | Declarado pelo responsável. Sem prova independente |
| US-07 | TASK-US07-03 | `docs/EP06_QA_RESULTS.md`, `docs/evidences/` | Janela "Android Emulator". Nenhum aparelho físico | Não validado em Android físico |
| US-06 | TASK-US06-02 | `MessageCard.tsx` | `forwardRef` e `collapsable={false}` no `96ea4a2` | Implementado. Fonte ampliada e Android físico pendentes |
| US-01 / US-02 | — | `HomeScreen.tsx` | Home com Consultar e card nas capturas de 08/12; diário de 12/11 sem arquivo de imagem | Observado no emulador. Checklist US01/US02 não executado item a item |
| US-09 | TASK-US09-02 | `historyService.ts` ausente | Busca sem arquivo; AsyncStorage ausente do `package.json` | Pendente |
| US-13 | TASK-US13-02/03 | `app/eas.json` ausente | Sem build, sem seção 9 preenchida | Pendente |

---

## 5. Verificação estática do PMO

Ambiente: Node v24.13.0, npm 11.6.2, diretório `app/`. O export foi para `/tmp/oraculo-ep06-export` e não entrou no Git.

| Comando | Exit | Resultado |
|---|---|---|
| `npm run typecheck` | 0 | PASS |
| `npm run check:messages` | 0 | 17/17. 18 registros, 18 válidos, 6 por tom, `shareable=false`: 0. Aviso de módulo sem `"type"` no `package.json`; as checagens passaram |
| `npx expo export --platform android` | 0 | "Android Bundled", 643 módulos, bundle de 1,6 MB. O binário contém, em UTF-8 ou UTF-16, "Compartilhar", o aviso "Não foi possível compartilhar agora.", `image/png`, `captureRef`, `view-shot` e os textos de `msg-001`, `msg-013` e `msg-015`. Não contém `__ORACULO_SHARE_QA__` nem as strings de falha forçada |
| `npx expo install --check` | 1 | Espera `expo ~58.1.2`, `expo-status-bar ~58.0.6`, `react-native` 0.88.2. Instalados: 58.0.23, 58.0.4, 0.88.1 |
| `npx expo-doctor` | 1 | 19/20. A falha é a mesma defasagem |
| `npm audit` | 1 | 8 vulnerabilidades: 1 critical (`cross-spawn`), 1 high (`ws`), 6 moderate. `npm audit fix --force` instalaria `expo@52.0.49`. Não executado |
| `adb` | — | comando inexistente |

O handoff do Frontend, em 08/12, dizia que o check esperava `expo ~58.1.1` e `expo-status-bar ~58.0.5`. Em 09/12 a expectativa do registro já é outra, e inclui o React Native. Nada foi atualizado.

`npm run check:messages` emite um aviso `MODULE_TYPELESS_PACKAGE_JSON`. Não foi tratado: mudar `"type"` no `package.json` fica fora da US-07.

---

## 6. Cenários, prova e pendência

Ambiente visível nas imagens: janela "Android Emulator - Medium_Phone_API_3..." (o nível de API fica cortado). Software do arquivo: `gnome-screenshot`. Tamanho: 522×1195, moldura do emulador incluída. Relógio desenhado no aparelho: 8:04–8:08. `Creation Time` do PNG, host: 08/12/2026, 20:06:44 a 20:10:28. Há ícone de Wi-Fi. Há uma engrenagem no canto superior direito da área do app; o arquivo não diz se a sessão era Expo Go ou build de desenvolvimento.

Os textos batem com `messages.json`:

- `msg-015`: "A sorte está a caminho. Pegou trânsito, aparentemente."
- `msg-001`: "Até a janela fechada guarda um pedaço de céu."
- `msg-013`: "Pedi uma resposta ao universo. Ele mandou um 'visualizado'."

`msg-009` não aparece.

| Cenário | Prova | Situação |
|---|---|---|
| US07-P01 / Q03 — sheet nativa | `EP06-S02.png` (20:07:16, "Sharing image", card de `msg-015`); `EP06-S06.png` (20:09:30, "Sharing image", card de `msg-001`) | Observado no emulador |
| US07-P02 / Q04 — destino recebe | `EP06-S03A.png` e `S03B.png`: Google Lens abre a imagem e transcreve `msg-015`. Alvos visíveis na sheet, sem envio concluído: em S02, Quick Share, Drive, Print, Gemini e Maps; em S06, Quick Share, um alvo Google com rótulo truncado "Search ima", Bluetooth, Drive e Print. As duas sheets dizem "No recommended people to share with" | Interpretação no emulador. Entrega a pessoa e Android físico: NOT RUN |
| US07-P03 — conteúdo é o da mensagem atual | Prévia de S02 igual ao card de S01; prévia de S06 igual ao card de S05; OCR do Lens igual a `msg-015` | Correspondência visual. O PNG temporário não foi arquivado. Q02 permanece BLOCKED |
| US07-P04 — sem login | Nenhuma das oito imagens mostra conta do ORÁCULO | Apoio visual no trecho capturado |
| US07-N01 / Q05 — cancelar | `EP06-S04.png` (20:09:08): Home usável, mesma `msg-015`, sem aviso de erro visível | Prova insuficiente. Pode ser retorno do Lens. BLOCKED |
| US07-N02 / Q12 — fallback | Nenhuma sheet de texto. Declaração do responsável no `58ee6a6` | PASS (PO) no documento de QA. Sem procedimento, destino ou arquivo |
| US07-E01 / Q16 — modo avião | Wi-Fi visível | NOT RUN |
| US07-E02 / Q17 — share imediato | Sem cronometragem | NOT RUN |
| US07-E03 / Q06 — mensagem nova | S01/S02 são `msg-015`; S05/S06 são `msg-001` | Indício visual de que a segunda prévia não reaproveitou o card anterior. Sem vídeo nem `messageId` na UI. BLOCKED |
| US07-T01 — Android físico | Título da janela é emulador | NOT RUN. Adiado por falta de dispositivo, não marcado FAIL |
| Q07 duplo toque, Q08 consultar durante o share, Q09–Q11 e Q13 falhas injetadas | Sem log, sem contador, sem vídeo | NOT RUN |
| Q14 mensagens longas | `EP06-S08.png` (20:10:28): `msg-013` legível na Home. Sem sheet e sem `msg-009` | BLOCKED |
| Q15 fonte 130%/150% | Escala do sistema não identificada nas imagens | NOT RUN |

Não existe `docs/evidences/EP06-S07.png`. O intervalo entre S06 (20:09:30) e S08 (20:10:28) não tem arquivo. O conteúdo desse intervalo é desconhecido.

As capturas são anteriores ao commit do código (20:16). A interface combina com o que foi commitado. O hash que estava em execução não está escrito na imagem.

---

## 7. Observação de código, sem falha reproduzida

Em `shareCurrentCard`, quando `isAvailableAsync()` é falso, o serviço chama o compartilhamento de texto dentro do `try`. Se essa chamada lança erro, o `catch` pode chamar o texto de novo. O QA Auditor já tinha apontado esse caminho. O PMO confirmou a leitura do fonte. Nenhum teste o exerceu. Não entra como FAIL.

No Android, `expo-sharing` devolve sucesso sem distinguir envio e dispensa. O código devolve `invoked` nesse caso. Isso cumpre o contrato do Architect e impede tratar a sheet como recibo de entrega.

---

## 8. Decisões

Efetivas e registradas em `docs/DECISIONS.md`:

- **DEC-026** — bibliotecas da ADR-005: `react-native-view-shot@6.1.1`, `expo-sharing@~58.0.24`, `Share` do React Native. Não é ADR novo e não é aceite da US-07.
- **DEC-027** — homologação humana do compartilhamento e do fallback no ambiente disponível; Android físico adiado por falta de aparelho.

Não registradas como aprovação:

- alinhar os patches do SDK;
- rodar `npm audit fix` ou `--force`;
- identidade visual (DEC-024) e IDs duplicados (DEC-021);
- promover `app.version` para 6.0.

Documentos deixados como estavam, de propósito: `ARCHITECTURE.md`, `IMPLEMENTATION_MAP.md`, `BACKLOG.md`, `PROJECT_CONTEXT.md`, o plano de QA e o handoff do Frontend. Os dois últimos descrevem o momento em que foram escritos. Atualizá-los apagaria a contradição que a auditoria precisa conservar.

---

## 9. Riscos avaliados

| Risco | Fato desta rodada | Status depois da auditoria |
|---|---|---|
| RISK-001 | Um template, marca discreta, botão fora da captura. Sem tela nova | Ativo. Fonte ampliada e aparelho físico seguem abertos |
| RISK-009 | Sheet de imagem no emulador. Fallback só por declaração. Zero aparelhos físicos | Ativo. Impacto alto, probabilidade média |
| RISK-014 | Diário de 12/11 fala em Expo Go SDK 58 sem imagem. As capturas de 08/12 não identificam o cliente nem um aparelho | Ativo |
| RISK-015 | 8 vulnerabilidades; `--force` levaria a `expo@52.0.49`; patches pedidos agora são 58.1.2 / 58.0.6 / RN 0.88.2 | Ativo, monitorado. Nada instalado |
| RISK-016 | A Home e a sheet foram vistas | Mitigado parcialmente. Não encerrado |
| RISK-018 | `msg-013` legível na Home do emulador. Sem captura dessa mensagem, sem `msg-009`, sem 130% ou 150% | Ativo |

RISK-017 não estava na lista pedida e segue ativo: a US-09 continua sem código. Nenhum risco foi encerrado por intenção.

---

## 10. Pendências

1. Android físico (US07-T01), quando houver dispositivo.
2. Prova independente do fallback: falha provocada, sheet de texto, destino e comparação literal.
3. PNG original inspecionado, separado do screenshot da janela.
4. Q01 (estado inicial), Q05 (cancelamento contínuo), Q06 (vídeo ou log de id), Q07, Q08, Q09–Q11, Q13, Q15, Q16, Q17.
5. `msg-009` e captura de `msg-013`.
6. US-09 e US-13. Sem as duas, o MVP não fecha.
7. Decisões humanas ainda abertas: patches do SDK, `npm audit`, DEC-024, DEC-021 e a versão 6.0.
8. Teste direcionado do segundo fallback textual, sem tratar isso como bug já visto.

---

## 11. Versionamento proposto, não aplicado

`app.version` permanece:

```text
version: 5.0
```

Depois da revisão humana, a gravação sugerida é `version: 6.0`, com uma decisão no estilo da DEC-025 dizendo, com todas as letras:

- 6.0 marca o encerramento auditável da rodada EP.06;
- a US-07 foi implementada e o caminho de imagem foi visto no emulador;
- a funcionalidade não foi aprovada como aceite formal;
- o Android físico não foi executado;
- o MVP segue incompleto por causa de US-09 e US-13;
- `app/package.json` e `app/app.json` permanecem `1.0.0`.

Tag sugerida, só depois dessa revisão e de um commit autorizado: `ep06-v6.0`.

Não criar a tag, o commit nem o push nesta auditoria.

---

## 12. Arquivos alterados por esta consolidação

- `docs/TASKS.md` — seção 21, com as cinco dimensões de TASK-US07-01/02/03.
- `docs/QA_CHECKLIST.md` — seção 14, só com o que teve execução, declaração ou ausência comprovada.
- `docs/DECISIONS.md` — DEC-026 e DEC-027.
- `docs/RISKS.md` — RISK-001, RISK-009, RISK-014, RISK-015, RISK-016, RISK-018.
- `docs/DIARY.md` — cronologia de 08/12 e 09/12.
- `README.md` — estado técnico atual, com US-07 implementada e não aprovada, MVP incompleto.
- `docs/EP06_EXECUTION_REPORT.md` — este arquivo.
- `docs/EP06_EDITORIAL_HANDOFF.md` — insumo do capítulo 6.

Código de produto, `messages.json`, `app.version`, `package.json` e `app.json` não foram modificados nesta consolidação.
