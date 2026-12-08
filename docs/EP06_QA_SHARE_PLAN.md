# EP.06 — Plano de QA da US-07: compartilhamento do card

**Produto:** ORÁCULO PAF · **Agente:** QA Agent · **Data do plano:** 2026-12-08  
**Repositório:** `https://github.com/carloseesantos/oraculo-paf` · **Fonte:** `main` em `d8c17d477e37528c20abdb40c6e05cdbadf2b139` · **`app.version`:** `5.0`  
**Estado:** planejamento pré-execução. **Todos os resultados empíricos = `NOT RUN`; US-07 NÃO VALIDADA.**

## 1. Base documental e situação atual

Fontes lidas no GitHub: `docs/BACKLOG.md` (US-07 Must), `docs/QA_CHECKLIST.md` (US07-P01…P04, N01…N02, E01…E03, T01 e seção 9), `docs/ARCHITECTURE.md`, `docs/adr/ADR-005-compartilhamento-card.md` (aprovada), `docs/UX_UI_Especificacao_Minima.md`, `docs/TASKS.md` (TASK-US07-01/02/03), `docs/AGENTS.md` (QA), `docs/IMPLEMENTATION_MAP.md`, `docs/RISKS.md` (RISK-001, RISK-006, RISK-009), `docs/DECISIONS.md` (DEC-009, DEC-024), além de `app/package.json`, `HomeScreen.tsx` e `MessageCard.tsx`. A proposta do Architect/Tech Lead foi fornecida no chat do EP.06 e é tratada como **orientação proposta**, não como código implementado.

**Lacuna documental:** não existe um arquivo com nome `EP06_HANDOFF TÉCNICO.md` na árvore do `main` consultado. Sua orientação disponível é o handoff do Architect na conversa; integrá-lo ao Git futuramente é opcional e não bloqueia este plano.

No HEAD examinado, a Home já mostra `Consultar` e `MessageCard`; `MessageCard` contém `collapsable={false}` e `testID="message-card"`, mas não expõe `ref` de captura. O repositório **não contém** `ShareButton`, `shareService` ou dependências `react-native-view-shot`/`expo-sharing`. O SDK é Expo 58 (`expo ~58.0.23`). Nenhum cenário de compartilhamento foi executado. Não modificar US-09/US-10 nem requerer histórico para US-07.

**Objetivo de QA:** demonstrar cadeia observável `Consultar → mensagem exibida → captura PNG SOMENTE do card corrente → sheet nativa → aplicativo destino`, com fallback textual quando imagem falhar; sem login/backend. **Abrir a share sheet NÃO prova entrega** e **entregar uma imagem em teste roteirizado NÃO prova desejo espontâneo de compartilhar**.

## 2. Matriz de ambientes, níveis e evidências

| Camada | Ambiente | Uso legítimo | Limite |
|---|---|---|---|
| A — Desenvolvimento | Android Emulator + Expo Go SDK 58 e/ou build de desenvolvimento; logs `__DEV__` | Reproduzir fluxo, capturar PNG, injetar erros, inspecionar layout | Não substitui teste em Android físico |
| B — Integração | Emulador **com aplicativo destino compatível instalado/configurado** | Abrir sheet, escolher receptor e verificar artefato recebido | A presença de destino não é garantida; se não houver, registrar `BLOCKED/NOT RUN`, não `PASS` |
| C — Aceite | **Android físico**, modelo/versão/app/build registrados; destino real | Comprovar share imagem e fallback, cancelamento e integridade da entrega | Obrigatório por `US07-T01` e TASK-US07-03; não inferir comportamento de usuários reais |

**Evidência mínima por caso:** ID, data/hora, commit/build, aparelho/API level, Expo Go ou build, versão do app destino, passos realmente realizados, resultado `PASS`/`FAIL`/`NOT RUN`, link/nome de vídeo, captura, log ou arquivo recebido, e observações. O screenshot da Home **sozinho não comprova** abertura da sheet, envio, fallback ou recepção.

Para confirmar **captura isolada**, conferir o PNG gerado/recebido: somente fundo, marca `ORÁCULO PAF` e texto literal do `currentMessage`; sem botões Consultar/Compartilhar, status bar, Home, logs, margens externas ou card de consulta anterior. Verificar imagem integral (sem corte, fundo transparente não intencional, texto legível) e coerência com a mensagem anotada antes do share. Para comprovar **entrega**, verificar o arquivo/mensagem dentro do aplicativo receptor, preferencialmente salvando o anexo e comparando visualmente texto e card; registrar receptor e evidência da recepção. O retorno da API de share não é recibo de entrega.

**Severidade** (`QA_CHECKLIST.md`): `B` = bloqueador, `A` = alta, `M` = média. `NOT RUN` não equivale a `FAIL`; bloqueios de ambiente devem ser descritos em observações, mantendo `NOT RUN` quando nenhum resultado funcional puder ser observado.

## 3. Procedimento comum e dados controlados

**Pré-condições gerais de execução futura:** código da US-07 implementado na revisão testada; `npx expo install react-native-view-shot expo-sharing` executado pelo Frontend; aplicativo aberto sem crash; pool local válido; Android e destino disponíveis para a camada correspondente. Executar `npm run typecheck`, se aplicável, como **cheque estático auxiliar**, jamais como PASS de teste funcional.

**Mensagens-alvo da base aprovada:**

- `msg-001` — poética curta: `Até a janela fechada guarda um pedaço de céu.`
- `msg-009` — mística, 59 caracteres: `Se uma palavra insistir em aparecer, talvez mereça atenção.`
- `msg-013` — humorística, 59 caracteres: `Pedi uma resposta ao universo. Ele mandou um 'visualizado'.`

O sorteio normal é aleatório. **Para cenários que exigem ID determinado**, usar seleção controlada **somente em `__DEV__`**, injeção temporária de mensagens no hook ou stub no teste; remover/desativar antes de distribuição. Não tentar alcançar `msg-009`/`msg-013` à força por sorteio como pré-condição reproduzível. Registrar no vídeo/log `messageId`, texto exibido, horário da captura e resultado de share sem registrar dados sensíveis.

## 4. Casos de teste reproduzíveis — todos inicialmente `NOT RUN`

**US07-Q01 — Disponibilidade e CTA após consulta (referência US07-P01, P04).** **Pré:** Home iniciada, nenhuma consulta, pool válido. **Passos:** 1) Abrir Home; 2) observar estado inicial; 3) tocar Consultar; 4) observar card e Compartilhar. **Dado:** mensagem sorteada válida (`shareable=true`). **Esperado:** Compartilhar ausente ou desabilitado antes da mensagem, visível e acessível após consulta; não exige login, rede ou backend; CTA clicável. **Sev.: B. Ambiente:** A, C. **Evidência:** vídeo do fluxo e captura de acessibilidade/testID. **Status: NOT RUN.**

**US07-Q02 — Captura isolada do PNG (US07-P03).** **Pré:** card renderizado e layout concluído; captura operacional. **Passos:** 1) fixar `msg-001` em `__DEV__` ou anotar a mensagem exibida; 2) acionar Compartilhar; 3) coletar arquivo PNG temporário por diagnóstico de desenvolvimento ou do destino; 4) abrir a imagem. **Dado:** card atual. **Esperado:** PNG válido mostra **apenas** card, marca e texto correto; não contém botões, Home, barras ou outra mensagem; bordas e texto íntegros. **Sev.: B. Ambiente:** A, C. **Evidência:** PNG inspecionado + vídeo e correspondência `messageId/text`. **Status: NOT RUN.**

**US07-Q03 — Abertura da sheet nativa para imagem (US07-P01).** **Pré:** card capturável, `Sharing.isAvailableAsync()` aplicável e disponível, destino possível. **Passos:** 1) Consultar; 2) Compartilhar; 3) observar a sheet; 4) voltar sem enviar. **Dado:** mensagem atual. **Esperado:** seletor nativo abre com imagem anexada, sem travar; nenhum falso “enviado com sucesso”. **Sev.: B. Ambiente:** A, C. **Evidência:** gravação mostrando card → sheet e identificação do tipo de anexo. **Status: NOT RUN.**

**US07-Q04 — Entrega real de imagem ao destino (US07-P02/P03/T01).** **Pré:** Android físico com app destino instalado e configurado; destinatário/rascunho de teste autorizado. **Passos:** 1) fixar ou registrar mensagem; 2) compartilhar PNG; 3) escolher destino; 4) completar a ação; 5) abrir destino e conferir arquivo recebido. **Dado:** `messageId`/texto registrado antes do share. **Esperado:** destino recebe imagem completa da mensagem **atual**; conteúdo legível, sem recortes; não contar somente retorno `shareAsync()`. **Sev.: B. Ambiente:** C obrigatório (B opcional como ensaio). **Evidência:** vídeo de seleção + imagem/print do anexo recebido e texto comparado. **Status: NOT RUN.**

**US07-Q05 — Cancelamento sem efeito colateral (US07-N01).** **Pré:** share sheet aberta. **Passos:** 1) Consultar; 2) Compartilhar; 3) cancelar/Back; 4) continuar usando a Home; 5) abrir nova sheet. **Dado:** mensagem atual. **Esperado:** mesmo card permanece, novo share possível; nenhum alerta de erro ou sucesso; sem fallback disparado por cancelamento identificado. **Sev.: B. Ambiente:** A, C. **Evidência:** vídeo contínuo; logs sem erro fatal. **Status: NOT RUN.**

**US07-Q06 — Nova consulta e ausência de conteúdo obsoleto (US07-E03).** **Pré:** duas mensagens distinguíveis controladas em `__DEV__` ou observar dois textos distintos no fluxo real. **Passos:** 1) consultar A; 2) compartilhar/cancelar; 3) consultar B; 4) compartilhar e verificar PNG/recebimento. **Dado:** A=`msg-001`, B=`msg-009` para cenário determinístico. **Esperado:** share usa B e sua `ref`, jamais A; se aleatoriedade repetir ID, usar controle `__DEV__` em vez de alegar teste de atualização. **Sev.: A. Ambiente:** A, C. **Evidência:** vídeo A→B→destino e PNG de B. **Status: NOT RUN.**

**US07-Q07 — Duplo toque e reentrância.** **Pré:** share de imagem funcional; diagnóstico da contagem de invocações disponível em `__DEV__`. **Passos:** 1) consultar; 2) tocar Compartilhar duas ou mais vezes rapidamente; 3) observar operações e retorno. **Dado:** mesma mensagem. **Esperado:** somente uma captura/operação nativa ativa; UI permanece utilizável; botão volta a aceitar toque após término/cancelamento. **Sev.: A. Ambiente:** A, C. **Evidência:** vídeo, contadores/logs de chamadas e ausência de sheets duplicadas. **Status: NOT RUN.**

**US07-Q08 — Consultar durante compartilhamento (consistência de snapshot).** **Pré:** sheet em abertura/aberta; mensagem A. **Passos:** 1) iniciar Compartilhar; 2) tentar Consultar enquanto a operação está ativa; 3) concluir/cancelar share; 4) observar texto compartilhado e Home. **Dado:** A=`msg-013` controlada quando necessário. **Esperado:** a captura corresponde à A e não mistura mensagens; Consulta é bloqueada temporariamente ou operação preserva snapshot estável segundo contrato implementado; sem travamento. **Sev.: A. Ambiente:** A, C. **Evidência:** vídeo e logs de ID no início/fim. **Status: NOT RUN.**

**US07-Q09 — Indisponibilidade do compartilhamento de arquivos (US07-N02).** **Pré:** wrapper/adaptador de `expo-sharing` com resposta `isAvailableAsync()=false` em `__DEV__`. **Passos:** 1) injetar indisponibilidade da imagem; 2) Consultar; 3) Compartilhar. **Dado:** `msg-001`. **Esperado:** tentar fallback com `Share.share` para texto, sem crash; `false` não significa necessariamente ausência de todos os destinos de texto. **Sev.: A. Ambiente:** A (`__DEV__`). **Evidência:** log controlado mostrando ramo e sheet textual; resultado **não** prova entrega sem conferir receptor. **Status: NOT RUN.**

**US07-Q10 — Falha injetada na captura (US07-N02).** **Pré:** capturador substituível por stub `throw` somente `__DEV__`. **Passos:** 1) forçar rejeição de `captureRef`; 2) Consultar; 3) Compartilhar; 4) escolher destino para texto, quando possível. **Dado:** `msg-009`. **Esperado:** uma tentativa textual; nenhuma imagem falsa; Home preservada e sem crash; compartilhar texto correto. **Sev.: B. Ambiente:** A (`__DEV__`), C apenas se o teste seguro estiver disponível em build interna. **Evidência:** log da exceção injetada, vídeo da sheet textual e, para entrega, mensagem no destino. **Status: NOT RUN.**

**US07-Q11 — Falha de abertura do share de imagem, com fallback.** **Pré:** `shareAsync()` injetado para rejeitar com erro diferente de cancelamento. **Passos:** 1) capturar PNG; 2) forçar erro ao abrir sheet de imagem; 3) observar fallback textual. **Dado:** `msg-013`. **Esperado:** fallback textual acionado uma vez; sem reentrância ou erro fatal. **Sev.: A. Ambiente:** A (`__DEV__`). **Evidência:** log da falha injetada + sheet de texto e observação do retorno. **Status: NOT RUN.**

**US07-Q12 — Entrega do fallback textual.** **Pré:** Q09/Q10/Q11 com fallback ativo, app destino capaz de receber texto. **Passos:** 1) forçar ramo textual; 2) abrir sheet; 3) enviar a destino de teste; 4) conferir mensagem recebida. **Dado:** ID/texto visíveis. **Esperado:** destino recebe texto integral e marca conforme contrato; sem PNG inválido, sem indicação enganosa de envio quando só sheet foi aberta. **Sev.: B. Ambiente:** C obrigatório para aceite completo; B opcional. **Evidência:** mensagem real no destino + comparação literal. **Status: NOT RUN.**

**US07-Q13 — Indisponibilidade total / erros dos dois métodos.** **Pré:** `shareAsync()` e `Share.share()` simulados falhando em `__DEV__` (não confundir com cancelamento). **Passos:** 1) Consultar; 2) Compartilhar com falhas injetadas; 3) tentar nova consulta e outro compartilhamento. **Dado:** `msg-001`. **Esperado:** aviso discreto (“Não foi possível compartilhar agora.”), sem travar a Home; estado `busy` restaurado, nova tentativa possível; não reportar sucesso. **Sev.: A. Ambiente:** A (`__DEV__`). **Evidência:** logs de ambas as falhas e vídeo com recuperação. **Status: NOT RUN.**

**US07-Q14 — Mensagens longas reais e captura responsiva.** **Pré:** seleção controlada em `__DEV__`; tela 320/360/412 dp conforme emuladores disponíveis. **Passos:** 1) exibir `msg-009`; 2) capturar/inspecionar; 3) repetir com `msg-013`; 4) comparar com `msg-001`. **Dado:** três mensagens oficiais (59/59/curta). **Esperado:** PNG mostra todo o texto, sem reticências/cortes, com marca e contraste adequados; template permanece único. **Sev.: A. Ambiente:** A, C em larguras disponíveis. **Evidência:** três PNGs completos, dimensões da view/arquivo e screenshots dos estados. **Status: NOT RUN.**

**US07-Q15 — Fonte ampliada e captura integral.** **Pré:** Android configurado com escala de fonte padrão, ~130% e ~150% (ou opções mais próximas), `msg-009` e `msg-013` em `__DEV__`. **Passos:** 1) definir escala; 2) consultar; 3) inspecionar card completo na Home; 4) capturar PNG/compartilhar; 5) repetir com 130%/150%. **Dado:** IDs de 59 caracteres. **Esperado:** card pode crescer verticalmente; nenhuma palavra cortada, nenhuma sobreposição, botão fora da captura; rolagem permitida na Home. **Sev.: A. Ambiente:** A e pelo menos uma escala ampliada em C. **Evidência:** escala do SO identificada, screenshot da Home e PNG recebido. **Status: NOT RUN.**

**US07-Q16 — Modo avião / operação sem backend (US07-E01/P04).** **Pré:** texto/card embarcados, aplicativo receptor disponível (pode operar offline localmente). **Passos:** 1) ativar modo avião; 2) Consultar; 3) Compartilhar; 4) verificar sheet e, se houver, salvar/anexar localmente. **Dado:** mensagem atual. **Esperado:** consulta, captura e sheet funcionam sem rede; entrega por WhatsApp/e-mail pode depender da conectividade do destino e **não** é exigida offline. **Sev.: A. Ambiente:** A, C. **Evidência:** indicador modo avião + vídeo da sheet/artefato local. **Status: NOT RUN.**

**US07-Q17 — Ação logo após renderização (US07-E02).** **Pré:** dispositivo com app inicializado; card novo. **Passos:** 1) Consultar; 2) tocar Compartilhar imediatamente após aparecer; 3) conferir captura e destino; 4) repetir algumas vezes. **Dado:** IDs registrados. **Esperado:** `ref` montada e layout concluído; captura não vazia e sem texto anterior; sem atrasos artificiais prolongados. **Sev.: A. Ambiente:** A, C. **Evidência:** vídeo contínuo, logs de layout/ID somente `__DEV__`, PNG. **Status: NOT RUN.**

## 5. Instrumentação de QA permitida — apenas desenvolvimento

Solicitar ao Frontend a **menor superfície de injeção** possível, por exemplo dependências de captura/share parametrizáveis no serviço ou stubs do módulo durante execução de teste. Ela deve permitir: forçar mensagem por ID; provocar rejeição de `captureRef`; simular `Sharing.isAvailableAsync() = false`; provocar rejeição de `Sharing.shareAsync()`; rejeitar `Share.share()`; e contar invocações para detectar toque duplo. Pode haver logs de `caseId`, `messageId`, URI de arquivo temporário e ramo acionado somente em `__DEV__`. **Não criar tela, menu, botão de QA, telemetria persistente ou flags publicadas.** Remover/desativar qualquer fixture e injeção antes de build de distribuição. Em testes com destino externo, não registrar dados pessoais do destinatário.

A semântica de **cancelamento vs. falha** depende da API/plataforma: documentar o retorno efetivamente observado e não disparar fallback em um cancelamento identificado. Em Android, ausência de informação explícita de cancelamento não autoriza marcar envio. Confirmar mensagem no destino, quando a entrega for o objetivo.

## 6. GO/NO-GO de US-07 (não do MVP inteiro)

**GO da US-07 requer evidência registrada em Android físico:**

- [ ] `Consultar` exibe a mensagem e **Compartilhar** abre o fluxo nativo sem login/backend (Q01/Q03).
- [ ] Captura PNG isolada do **card atual**, legível e íntegra; foi recebida por pelo menos um aplicativo destino real (Q02/Q04).
- [ ] Texto recebido corresponde exatamente à mensagem corrente, inclusive após nova consulta (Q04/Q06).
- [ ] Cancelar não trava nem reporta envio; é possível reutilizar a Home (Q05).
- [ ] Falha de captura abre fallback textual e seu conteúdo é conferido no destino (Q10/Q12; injeção em dev, recepção física ou build interna de teste).
- [ ] Duplo toque e compartilhamento imediato não produzem operações concorrentes nem imagem stale (Q07/Q17).
- [ ] A mensagem longa e pelo menos uma configuração de fonte ampliada não têm corte (Q14/Q15).
- [ ] Nenhuma falha bloqueadora de US-07 permanece aberta; anexos/logs/modelo/dispositivo estão identificados.

**NO-GO / não aprovado:** crash, ausência de sheet, PNG com conteúdo errado/cortado, entrega no destino não comprovada, fallback quebrado, cancelamento que aciona envio indevido ou evidência ausente no Android físico. **Se testes não foram executados, classificar como `NOT RUN / decisão pendente`, não como bug `FAIL`.** Se apenas o texto funcionar, registrar **capacidade parcial / fallback**, não afirmar card visual validado; eventual aceite limitado ao critério “texto e/ou imagem” do backlog depende de decisão explícita do PO frente ao ADR-005. `typecheck`, compilação, prints da UI e retorno das APIs, isoladamente, não autorizam GO.

**Separação editorial:** GO técnico da US-07 **não** equivale a validação da hipótese de compartilhamento espontâneo por usuários, nem ao GO geral do MVP. Este último segue também US-09, US-13 e checklist da seção 9, fora do escopo deste plano.

## 7. Relato pós-execução

Registrar resultados em `docs/EP06_QA_RESULTS.md` (template separado). Os cenários começam **todos em `NOT RUN`**. Não criar registros de execução presumida, não alterar US-09/US-10 e não condicionar a publicação editorial a testes futuros.

### HANDOFF EDITORIAL — EP.06 (planejamento, não execução)

O QA Agent confrontou o contrato de compartilhamento com a implementação ainda inexistente e definiu um protocolo auditável: a abertura do seletor nativo é apenas um passo; o arquivo recebido no aplicativo destinatário é outra evidência; a decisão humana de compartilhar espontaneamente, uma hipótese de produto, não se conclui de nenhum dos dois. O teste do PNG exige isolamento da view capturável, conferência do texto corrente e prova da captura em fonte ampliada. O fallback textual deve ser provocado por falha controlada em `__DEV__`, sem inserir telas técnicas no MVP. Nenhum teste foi executado nesta etapa.
