import type { RefObject } from 'react';
import { Share } from 'react-native';
import * as Sharing from 'expo-sharing';
import { captureRef as defaultCaptureRef } from 'react-native-view-shot';

import type { OracleMessage } from '../types/message.types';

export type ShareOutcomeState = 'invoked' | 'cancelled' | 'failed';
export type ShareMode = 'image' | 'text';

export type ShareOutcome = {
  state: ShareOutcomeState;
  mode: ShareMode;
  reason?: string;
};

type CaptureFn = (
  view: Parameters<typeof defaultCaptureRef>[0],
  options?: Parameters<typeof defaultCaptureRef>[1],
) => Promise<string>;

type ShareDeps = {
  captureRef: CaptureFn;
  isAvailableAsync: () => Promise<boolean>;
  shareAsync: (uri: string, options?: { mimeType?: string; UTI?: string }) => Promise<void>;
  shareText: (content: { message: string }) => Promise<{ action: string; activityType?: string | null }>;
};

const defaultDeps: ShareDeps = {
  captureRef: defaultCaptureRef,
  isAvailableAsync: () => Sharing.isAvailableAsync(),
  shareAsync: (uri, options) => Sharing.shareAsync(uri, options),
  shareText: (content) => Share.share(content),
};

let deps: ShareDeps = { ...defaultDeps };

type ShareFaults = {
  capture?: boolean;
  sharingUnavailable?: boolean;
  shareAsync?: boolean;
  shareText?: boolean;
};

let faults: ShareFaults = {};
let invokeCount = 0;
let lastBranch: ShareMode | 'none' = 'none';
let lastUri: string | null = null;

function resetRuntimeStats() {
  lastBranch = 'none';
  lastUri = null;
}

function isCancelledShareResult(result: { action: string }): boolean {
  return result.action === Share.dismissedAction;
}

function looksLikeCancellation(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const message = error.message.toLowerCase();
  return (
    message.includes('cancel') ||
    message.includes('dismiss') ||
    message.includes('user did not share') ||
    message.includes('sharingcancelled')
  );
}

export function formatShareText(message: OracleMessage): string {
  return `${message.text}\n\n— ORÁCULO PAF`;
}

async function waitForStableLayout(): Promise<void> {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

async function shareAsText(message: OracleMessage): Promise<ShareOutcome> {
  lastBranch = 'text';
  if (__DEV__ && faults.shareText) {
    throw new Error('[shareService:dev] forced Share.share failure');
  }

  const result = await deps.shareText({ message: formatShareText(message) });
  if (isCancelledShareResult(result)) {
    return { state: 'cancelled', mode: 'text' };
  }
  return { state: 'invoked', mode: 'text' };
}

async function shareAsImage(uri: string): Promise<ShareOutcome> {
  lastBranch = 'image';
  lastUri = uri;

  if (__DEV__ && faults.shareAsync) {
    throw new Error('[shareService:dev] forced Sharing.shareAsync failure');
  }

  const normalizedUri = uri.startsWith('file://') ? uri : `file://${uri}`;
  await deps.shareAsync(normalizedUri, { mimeType: 'image/png' });
  // Android/expo-sharing resolve without distinguishing cancel vs send.
  return { state: 'invoked', mode: 'image' };
}

/**
 * Captures the card view as PNG and opens the native share sheet.
 * Falls back to React Native Share text when image capture/share fails.
 * Cancellation (when identifiable) does not trigger fallback or a success toast.
 */
export async function shareCurrentCard(
  message: OracleMessage,
  cardRef: RefObject<object | null>,
): Promise<ShareOutcome> {
  invokeCount += 1;
  resetRuntimeStats();

  if (!message.shareable) {
    return { state: 'failed', mode: 'text', reason: 'message-not-shareable' };
  }

  if (!cardRef.current) {
    try {
      return await shareAsText(message);
    } catch (error) {
      return {
        state: 'failed',
        mode: 'text',
        reason: error instanceof Error ? error.message : 'text-share-failed',
      };
    }
  }

  await waitForStableLayout();

  let imageUri: string | null = null;

  try {
    if (__DEV__ && faults.capture) {
      throw new Error('[shareService:dev] forced captureRef failure');
    }
    // RN 0.88 host refs are structurally wider than view-shot's CaptureTarget.
    imageUri = await deps.captureRef(cardRef as never, {
      format: 'png',
      result: 'tmpfile',
      quality: 1,
    });
  } catch (captureError) {
    if (__DEV__) {
      console.warn('[shareService] capture failed; trying text fallback', captureError);
    }
    try {
      return await shareAsText(message);
    } catch (textError) {
      return {
        state: 'failed',
        mode: 'text',
        reason: textError instanceof Error ? textError.message : 'text-share-failed',
      };
    }
  }

  try {
    const available =
      __DEV__ && faults.sharingUnavailable ? false : await deps.isAvailableAsync();

    if (!available) {
      if (__DEV__) {
        console.warn('[shareService] Sharing.isAvailableAsync=false; trying text fallback');
      }
      return await shareAsText(message);
    }

    return await shareAsImage(imageUri);
  } catch (imageShareError) {
    if (looksLikeCancellation(imageShareError)) {
      return { state: 'cancelled', mode: 'image', reason: 'user-cancelled' };
    }

    if (__DEV__) {
      console.warn('[shareService] image share failed; trying text fallback', imageShareError);
    }

    try {
      return await shareAsText(message);
    } catch (textError) {
      if (looksLikeCancellation(textError)) {
        return { state: 'cancelled', mode: 'text', reason: 'user-cancelled' };
      }
      return {
        state: 'failed',
        mode: 'text',
        reason: textError instanceof Error ? textError.message : 'text-share-failed',
      };
    }
  }
}

/** DEV-only: replace capture/share adapters for QA fault injection. */
export function __devSetShareDeps(partial: Partial<ShareDeps> | null): void {
  if (!__DEV__) return;
  deps = partial ? { ...defaultDeps, ...partial } : { ...defaultDeps };
}

/** DEV-only: toggle fault injection flags used by QA scenarios Q09–Q13. */
export function __devSetShareFaults(next: ShareFaults | null): void {
  if (!__DEV__) return;
  faults = next ? { ...next } : {};
}

/** DEV-only: counters and last branch for reentrancy / path inspection. */
export function __devGetShareStats() {
  if (!__DEV__) {
    return { invokeCount: 0, lastBranch: 'none' as const, lastUri: null as string | null, faults: {} };
  }
  return { invokeCount, lastBranch, lastUri, faults: { ...faults } };
}

export function __devResetShareStats(): void {
  if (!__DEV__) return;
  invokeCount = 0;
  resetRuntimeStats();
}
