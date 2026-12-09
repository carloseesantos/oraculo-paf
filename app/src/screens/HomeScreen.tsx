import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ConsultButton } from '../components/ConsultButton';
import { MessageCard, type MessageCardHandle } from '../components/MessageCard';
import { ShareButton } from '../components/ShareButton';
import { useOracleMessage } from '../hooks/useOracleMessage';
import {
  __devGetShareStats,
  __devResetShareStats,
  __devSetShareDeps,
  __devSetShareFaults,
  shareCurrentCard,
} from '../services/shareService';
import { colors, spacing, type } from '../theme/theme';

const SHARE_ERROR_MESSAGE = 'Não foi possível compartilhar agora.';

export function HomeScreen() {
  const { status, currentMessage, consult, showMessageById } = useOracleMessage();
  const unavailable = status === 'unavailable';
  const cardRef = useRef<MessageCardHandle>(null);
  const shareInFlightRef = useRef(false);
  const [sharing, setSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const canShare = Boolean(currentMessage?.shareable);

  useEffect(() => {
    if (!__DEV__) return;

    const qa = {
      forceMessage: showMessageById,
      setShareFaults: __devSetShareFaults,
      setShareDeps: __devSetShareDeps,
      getShareStats: __devGetShareStats,
      resetShareStats: __devResetShareStats,
    };

    (globalThis as { __ORACULO_SHARE_QA__?: typeof qa }).__ORACULO_SHARE_QA__ = qa;

    return () => {
      delete (globalThis as { __ORACULO_SHARE_QA__?: typeof qa }).__ORACULO_SHARE_QA__;
    };
  }, [showMessageById]);

  const handleConsult = useCallback(() => {
    if (shareInFlightRef.current || sharing) return;
    setShareFeedback(null);
    consult();
  }, [consult, sharing]);

  const handleShare = useCallback(async () => {
    if (!currentMessage?.shareable) return;
    if (shareInFlightRef.current || sharing) return;

    shareInFlightRef.current = true;
    setSharing(true);
    setShareFeedback(null);

    // Snapshot at press time so a concurrent consult cannot change the payload mid-share.
    const snapshot = currentMessage;

    try {
      const outcome = await shareCurrentCard(snapshot, cardRef);

      if (outcome.state === 'failed') {
        setShareFeedback(SHARE_ERROR_MESSAGE);
      }
      // cancelled / invoked: no success toast; stay on the same card.
    } catch (error) {
      if (__DEV__) {
        console.warn('[HomeScreen] unexpected share error', error);
      }
      setShareFeedback(SHARE_ERROR_MESSAGE);
    } finally {
      shareInFlightRef.current = false;
      setSharing(false);
    }
  }, [currentMessage, sharing]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">
            ORÁCULO PAF
          </Text>
          <Text style={styles.subtitle}>Uma mensagem para este momento.</Text>
        </View>

        <ConsultButton onPress={handleConsult} disabled={unavailable || sharing} />

        {unavailable ? (
          <Text style={styles.stateText} testID="messages-unavailable">
            Não foi possível carregar as mensagens desta versão.
          </Text>
        ) : currentMessage ? (
          <>
            <MessageCard ref={cardRef} message={currentMessage} testID="message-card" />
            {canShare ? (
              <ShareButton onPress={handleShare} disabled={sharing} busy={sharing} />
            ) : null}
            {shareFeedback ? (
              <Text style={styles.feedbackText} testID="share-feedback" accessibilityLiveRegion="polite">
                {shareFeedback}
              </Text>
            ) : null}
          </>
        ) : (
          <Text style={styles.stateText} testID="message-placeholder">
            Sua mensagem aparecerá aqui.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
    gap: spacing.xl,
  },
  header: {
    gap: spacing.sm,
  },
  title: {
    ...type.title,
    color: colors.onBackground,
  },
  subtitle: {
    ...type.body,
    color: colors.muted,
  },
  stateText: {
    ...type.body,
    color: colors.muted,
    textAlign: 'center',
  },
  feedbackText: {
    ...type.body,
    color: colors.muted,
    textAlign: 'center',
  },
});
