import { useCallback, useMemo, useState } from 'react';

import { getMessageById, getMessages } from '../services/messagesService';
import type { OracleMessage } from '../types/message.types';
import { pickRandomMessage } from '../utils/randomMessage';

export type OracleStatus = 'ready' | 'unavailable';

export function useOracleMessage() {
  const pool = useMemo(() => getMessages(), []);
  const [currentMessage, setCurrentMessage] = useState<OracleMessage | null>(null);

  const status: OracleStatus = pool.length > 0 ? 'ready' : 'unavailable';

  const consult = useCallback(() => {
    const next = pickRandomMessage(pool);
    if (next) setCurrentMessage(next);
  }, [pool]);

  /** DEV-only helper for QA deterministic message selection (US07-Q02/Q06/Q14). */
  const showMessageById = useCallback((id: string): boolean => {
    if (!__DEV__) return false;
    const found = getMessageById(id);
    if (!found) return false;
    setCurrentMessage(found);
    return true;
  }, []);

  return { status, currentMessage, consult, showMessageById };
}
