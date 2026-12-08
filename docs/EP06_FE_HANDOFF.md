# HANDOFF — Frontend Mobile Agent · EP.06 / US-07

**Agente:** Frontend Mobile  
**Branch:** `feat/ep06-us07-share`  
**Referência base:** `d8c17d4` · `app.version = 5.0` (não alterado)  
**Commit de implementação (código):** `96ea4a2` — HomeScreen share + MessageCard ref + shareService + ShareButton  
**Status:** US-07 **implementada** e verificada estaticamente; **não validada** em emulador/Android físico nesta sessão (adb/emulador indisponíveis).

## 1. O que foi implementado

| Arquivo | Modificação |
|---|---|
| `app/src/services/shareService.ts` | Captura PNG (`react-native-view-shot`) + `Sharing.shareAsync`; fallback textual via `Share.share` do RN; cancelamento sem falso sucesso; faults só em `__DEV__` |
| `app/src/components/ShareButton.tsx` | CTA secundário fora da área capturável; `disabled` / `busy` |
| `app/src/components/MessageCard.tsx` | `forwardRef` + `collapsable={false}` na view capturável |
| `app/src/screens/HomeScreen.tsx` | Integra ref, ShareButton, trava de reentrância, snapshot da mensagem, feedback não bloqueante; `globalThis.__ORACULO_SHARE_QA__` só em DEV |
| `app/src/hooks/useOracleMessage.ts` | `showMessageById` só em DEV (seleção determinística para QA) |
| `app/package.json` / lockfile / `app.json` | `react-native-view-shot@6.1.1`, `expo-sharing@~58.0.24` via `npx expo install`; plugin `expo-sharing` |

## 2. Comportamentos

1. Compartilhar só após mensagem válida com `shareable: true`; botão fora da captura.
2. Captura apenas do card (marca + texto); sem Header, Consultar, ShareButton, status bar ou debug.
3. Imagem preferencial; texto como fallback. `expo-sharing` não é usado para string pura.
4. Cancelamento identificável não dispara fallback nem toast de sucesso.
5. Snapshot no toque + trava síncrona; Consultar/Compartilhar bloqueados durante a operação.
6. Sem novas telas, backend, mudança de SDK, analytics, galeria, EAS ou AsyncStorage.
7. Instrumentação QA apenas em `__DEV__`, sem controles de produção.

## 3. Verificações executadas

| Comando | Exit | Resultado |
|---|---|---|
| `npx expo install react-native-view-shot expo-sharing` | 0 | Compatível SDK 58 |
| `npm run typecheck` | 0 | PASS |
| `npm run check:messages` | 0 | 17/17 PASS |
| `npx expo export --platform android` | 0 | 643 módulos |
| `npx expo-doctor` | 1 | 19/20 — patches `expo` / `expo-status-bar` desatualizados (pré-existente) |
| `npx expo install --check` | 1 | Espera `expo ~58.1.1`, `expo-status-bar ~58.0.5` |
| `npm audit` (sem `--force`) | 1 | 8 vulns (1 critical `cross-spawn`, 1 high `ws`, 6 moderate). `--force` tentaria Expo 52 — **não aplicado** |

## 4. Testes runtime — NOT RUN

Todos os cenários US07-Q01…Q17 / US07-P/N/E/T: **NOT RUN** (sem adb/emulador nesta máquina).  
GO da US-07 permanece **PENDENTE** até evidência em Android físico + destino real (`docs/EP06_QA_SHARE_PLAN.md`, `docs/EP06_QA_RESULTS.md`).

## 5. Comandos para o humano

```bash
cd app
npx expo start --android
# ou Expo Go SDK 58 / build de desenvolvimento
```

Instrumentação DEV (console Metro / debugger):

```js
globalThis.__ORACULO_SHARE_QA__.forceMessage('msg-009')
globalThis.__ORACULO_SHARE_QA__.setShareFaults({ capture: true })
globalThis.__ORACULO_SHARE_QA__.setShareFaults({ sharingUnavailable: true })
globalThis.__ORACULO_SHARE_QA__.getShareStats()
globalThis.__ORACULO_SHARE_QA__.setShareFaults(null)
```

## 6. Decisões / aprovações pendentes

- **Não** atualizar `expo` / `expo-status-bar` nesta tarefa (fora do estrito da US-07) — aguarda aprovação humana.
- Não usar `npm audit --force` (breaking change de SDK).
- Cancelamento via `expo-sharing` no Android não distingue envio vs dismiss → `invoked` ≠ comprovação de entrega.
- Tipagem RN 0.88: `captureRef(cardRef as never)` por incompatibilidade de host refs.

## 7. Próximo passo

QA executar plano EP.06 em emulador (preliminar) e Android físico (obrigatório para GO da US-07); registrar resultados em `docs/EP06_QA_RESULTS.md`.
