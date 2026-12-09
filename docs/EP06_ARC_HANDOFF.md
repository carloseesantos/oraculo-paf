# HANDOFF TÉCNICO — EP.06 / US-07
## Implementar o primeiro compartilhamento do ORÁCULO PAF

**Agente de origem:** Software Architect / Tech Lead  
**Repositório:** `carloseesantos/oraculo-paf`  
**Referência:** `main`, HEAD `d8c17d477e37528c20abdb40c6e05cdbadf2b139`, `app.version = 5.0`  
**Status:** arquitetura proposta; nenhuma implementação ou teste realizado nesta análise.

### 1. Objetivo

Implementar **Home → Consultar → MessageCard → Compartilhar**, preferencialmente como PNG, com fallback obrigatório em texto.

Preservar Expo SDK 58, Home única, JSON aprovado, identidade visual provisória e funcionamento sem backend.

Referências obrigatórias: `BACKLOG.md` (US-07), `TASKS.md` (TASK-US07-01/02/03), `ARCHITECTURE.md`, `IMPLEMENTATION_MAP.md`, `QA_CHECKLIST.md`, `UX_UI_Especificacao_Minima.md` e ADR-005.

### 2. Decisão arquitetural

Utilizar `react-native-view-shot` para captura da view nativa e `expo-sharing` para compartilhamento do arquivo. Utilizar `Share` do React Native quando a captura ou o compartilhamento da imagem falhar.

Instalar dependências com `npx expo install`, sem fixação manual de versões.

**Responsabilidades:**

- **MessageCard:** renderizar a mensagem, expor sua view nativa por `forwardRef<View, MessageCardProps>` e preservar `collapsable={false}`. Não conter ações nem lógica de compartilhamento.
- **ShareButton:** botão acessível, visível somente para mensagem válida e compartilhável; receber `onPress`, `disabled` e `busy`.
- **HomeScreen:** manter `cardRef`, mensagem atual, controle de reentrância e feedback de erro; chamar o serviço.
- **shareService:** capturar PNG, invocar compartilhamento nativo, aplicar fallback textual e devolver resultado estruturado.
- **useOracleMessage:** preservar responsabilidade atual de consulta. Não adicionar bibliotecas nativas ao hook sem necessidade comprovada.

**Contrato sugerido:**

`shareCurrentCard(message, cardRef): Promise<ShareOutcome>`

`ShareOutcome`: `{ state: "invoked" | "cancelled" | "failed", mode: "image" | "text", reason?: string }`.

`invoked` indica chamada nativa concluída sem erro, **não envio comprovado**.

### 3. Fluxo

1. Consultar produz uma mensagem válida.
2. Home renderiza o card e habilita Compartilhar.
3. Ao tocar, bloquear imediatamente nova operação de share; desabilitar temporariamente Consultar para impedir troca do card durante a captura.
4. Registrar snapshot da mensagem atual e confirmar que sua view está montada e com layout concluído.
5. Capturar somente a view do card em PNG temporário.
6. Verificar `Sharing.isAvailableAsync()` e, quando disponível, chamar `Sharing.shareAsync(uri, { mimeType: "image/png" })`.
7. Se captura, disponibilidade ou abertura de imagem falhar, tentar `Share.share({ message: textoComMarca })`.
8. Restaurar interatividade em `finally`.

Não iniciar fallback automaticamente quando o usuário apenas cancelar o compartilhamento.

### 4. Captura, dimensões e acessibilidade

A `ref` deve apontar à view nativa do `MessageCard`, nunca ao `ScrollView`, à Home ou ao botão.

Manter `collapsable={false}`, fundo sólido e conteúdo aprovado: marca discreta e texto integral.

Preservar largura responsiva e altura mínima aproximada de proporção 4:5, permitindo expansão vertical com fonte ampliada. Não usar altura fixa que corte conteúdo, `numberOfLines`, screenshots da tela completa ou escalonamento arbitrário.

Utilizar `captureRef` com `format: "png"` e `result: "tmpfile"`. Na primeira versão, capturar dimensões naturais da view renderizada. Não impor tamanho de imagem para redes sociais antes dos testes.

O arquivo temporário precisa continuar disponível durante a operação nativa.

### 5. Exceções e comportamento seguro

- **Duplo toque:** usar trava síncrona em `ref`, além do estado visual `busy`; apenas uma operação simultânea.
- **Cancelamento:** retornar à Home sem alerta de erro, nova consulta ou contagem de compartilhamento confirmado.
- **Captura falhou:** tentar compartilhamento textual.
- **`isAvailableAsync() = false`:** tentar `Share.share` textual; esse retorno não prova ausência de aplicativos receptores.
- **Nenhum destino compatível:** manter Home utilizável; informar falha sem bloquear a navegação.
- **Compartilhamento de imagem rejeitado:** tentar texto, salvo quando houver cancelamento identificável.
- **Ambos os métodos falharam:** apresentar aviso discreto e permitir nova tentativa.
- **Mensagem alterada:** a imagem ou texto compartilhado deve corresponder ao snapshot selecionado no início da operação.

No Android, não inferir envio concluído pelo retorno da API. No iOS, reconhecer cancelamento quando explicitamente informado.

### 6. Matriz de arquivos

| Arquivo | Alteração |
|---|---|
| `app/src/components/MessageCard.tsx` | Expor ref nativa |
| `app/src/components/ShareButton.tsx` | Criar controle acessível |
| `app/src/services/shareService.ts` | Criar captura, share e fallback |
| `app/src/screens/HomeScreen.tsx` | Integrar botão, ref e estados |
| `app/package.json` e lockfile | Instalação compatível via Expo |
| `app/src/hooks/useOracleMessage.ts` | Preferencialmente nenhuma |
| `app/src/theme/theme.ts` | Reutilizar tokens; alterar somente se necessário |

Não alterar `messages.json`, `app.version`, arquitetura de navegação ou configurações de recebimento de compartilhamentos.

### 7. Validação obrigatória

Executar e registrar:

- US07-P01: abrir share sheet após consulta.
- US07-P02/P03: enviar imagem a aplicativo real e verificar conteúdo recebido.
- US07-N01: cancelar e continuar consultando normalmente.
- US07-N02: simular erro de captura e comprovar fallback em texto.
- US07-E01: testar abertura da sheet em modo avião.
- US07-E02: compartilhar imediatamente após renderização.
- US07-E03: consultar novamente e compartilhar a mensagem atual.
- Caso adicional: duplo toque não abre operações concorrentes.
- Caso adicional: fontes ampliadas não produzem imagem cortada.
- US07-T01: repetir os cenários essenciais em Android físico.

Registrar ambiente, versão, dispositivo, prints, logs, resultado PASS/FAIL/NOT RUN e limitações. O emulador fornece evidência preliminar, não substitui o Android físico.

### 8. Riscos, aprovações e entrega

**Riscos:** RISK-001 (excesso visual), RISK-006 (performance), RISK-009 (diferenças entre dispositivos). Mitigar mantendo um template, duas dependências específicas e fallback textual.

**Já aprovado:** compartilhamento como Must (DEC-009) e estratégia imagem preferencial + texto alternativo (ADR-005).

**Provisório:** identidade visual (DEC-024). A política futura para `shareable: false` exige decisão do Product Owner; não alterar unilateralmente.

**Entrega esperada do Cursor:** código implementado, comandos e resultados verificáveis, demonstração inicial no emulador, lista de testes pendentes em Android físico e handoff factual para QA/PMO.

**Não implementar:** US-09, US-10, US-13, backend, login, filtros, novos templates, analytics ou animação pesada. Não declarar US-07 validada antes da execução comprovada dos critérios de aceite.