# EP.06 — Resultados e evidências da US-07 (modelo para preenchimento)

**Status do documento:** TEMPLATE — **nenhum teste executado**, sem evidências anexadas. **Decisão atual:** PENDENTE.  
**Fonte do plano:** `docs/EP06_QA_SHARE_PLAN.md` · **Data de criação:** 2026-12-08 · **Todos os casos inicialmente:** `NOT RUN`.

## A. Identificação da rodada

| Campo | Preencher durante a execução |
|---|---|
| Data/hora, fuso | NÃO EXECUTADO |
| Testador e responsável pela evidência | NÃO ATRIBUÍDO |
| Repositório / branch / commit exato | `carloseesantos/oraculo-paf` / ______ / ______ |
| `app.version` / versão e build técnicas | 5.0 (referência inicial) / ______ |
| SDK Expo / Expo Go ou build de desenvolvimento | ______ |
| Device / fabricante / modelo | ______ |
| Android API / versão do SO / escala de fonte | ______ |
| Emulador ou Android **físico** | ______ |
| Aplicativo(s) destino e versão | ______ |
| Conectividade | ______ |
| Instrumentação temporária `__DEV__` ativa? | ______ |
| Arquivo da evidência / diretório | NÃO GERADO |

## B. Casos, resultados e anexos

**Instrução:** alterar `NOT RUN` apenas depois de executar o procedimento correspondente; preencher log/artefato, build e observação. `PASS` exige evidência reproduzível. Quando o ambiente impedir execução, manter `NOT RUN` e descrever bloqueio; não registrar `FAIL` sem comportamento observado.

| ID | Resumo | Status | Evidência (vídeo/PNG/log/recebimento) | Ambiente / destino | Observação / defeito |
|---|---|---|---|---|---|
| US07-Q01 | CTA após consulta | NOT RUN | — | — | — |
| US07-Q02 | PNG apenas do card | NOT RUN | — | — | — |
| US07-Q03 | Share sheet nativa | NOT RUN | — | — | — |
| US07-Q04 | PNG recebido no destino | NOT RUN | — | — | — |
| US07-Q05 | Cancelamento | NOT RUN | — | — | — |
| US07-Q06 | Nova mensagem sem stale | NOT RUN | — | — | — |
| US07-Q07 | Clique rápido/reentrância | NOT RUN | — | — | — |
| US07-Q08 | Consultar durante share | NOT RUN | — | — | — |
| US07-Q09 | `isAvailableAsync=false` | NOT RUN | — | — | — |
| US07-Q10 | Falha injetada captura | NOT RUN | — | — | — |
| US07-Q11 | Falha injetada no share PNG | NOT RUN | — | — | — |
| US07-Q12 | Texto recebido no destino | NOT RUN | — | — | — |
| US07-Q13 | Falha total e recuperação | NOT RUN | — | — | — |
| US07-Q14 | `msg-009`/`msg-013` e tamanhos | NOT RUN | — | — | — |
| US07-Q15 | Escala de fonte 130%/150% | NOT RUN | — | — | — |
| US07-Q16 | Modo avião | NOT RUN | — | — | — |
| US07-Q17 | Compartilhar imediatamente | NOT RUN | — | — | — |

## C. Evidência de captura, sheet e recepção — registrar separadamente

| Fase | Prova exigida | Observado? | Referência |
|---|---|---|---|
| 1. Card atual | `messageId` e texto antes da captura | NOT RUN | — |
| 2. Captura | PNG real e inspeção de isolamento e legibilidade | NOT RUN | — |
| 3. Sheet | Vídeo da abertura nativa e seleção | NOT RUN | — |
| 4. Destino | Imagem/texto efetivamente recebido no app destino | NOT RUN | — |
| 5. Cancelamento | Home funcional, sem falso sucesso/fallback | NOT RUN | — |
| 6. Fallback | Falha induzida + ramo de texto + receptor | NOT RUN | — |

**Não inferir “enviado” de `shareAsync()` resolvido ou `Share.sharedAction`; a confirmação depende da inspeção do destino. Não inferir interesse espontâneo do usuário de testes dirigidos.**

## D. Registro de defeitos

| Bug ID | Cenário | Passos para reproduzir | Esperado vs. observado | Severidade B/A/M | Evidência | Status |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — |

## E. GO/NO-GO US-07

- [ ] Evidência em Android físico identificada e anexada.
- [ ] PNG isolado e inteiro recebido por destino real.
- [ ] Mensagem correta após nova consulta.
- [ ] Cancelamento recupera Home sem falso sucesso.
- [ ] Fallback textual testado e recebido.
- [ ] Reentrância e texto longo/fonte ampliada verificados.
- [ ] Sem bloqueadores críticos/altos abertos.

**Decisão da US-07:** `PENDENTE — NOT RUN` (selecionar GO / NO-GO somente após evidências).  
**Justificativa:** nenhuma execução ocorreu na preparação deste documento.  
**Aprovação técnica / PO / data:** ______ / ______ / ______.  
**GO do MVP geral:** NÃO AVALIADO neste documento; US-09/US-10 não foram alteradas.

## F. Handoff posterior ao QA/PMO/editorial

**O que foi realmente executado:** NÃO EXECUTADO.  
**O que foi observado no emulador:** NÃO EXECUTADO para US-07.  
**O que foi observado no Android físico:** NÃO EXECUTADO.  
**O que foi comprovadamente recebido no destino:** NÃO EXECUTADO.  
**Decisões humanas pendentes:** ______.  
**Próximos passos sem antecipar resultado:** implementar US-07; executar em emulador; confirmar em Android físico; anexar evidência; só então decidir GO/NO-GO.
