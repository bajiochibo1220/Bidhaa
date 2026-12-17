'use client';

import { useCallback, useState } from 'react';

export type MatchNotificationFrequency = 'immediate' | 'daily' | 'weekly';
export type MatchNotificationChannel = 'in-app' | 'email' | 'sms' | 'whatsapp' | 'push';

export function useMatchNotifications() {
  const [consent, setConsent] = useState(false);
  const [frequency, setFrequency] = useState<MatchNotificationFrequency>('daily');
  const [channels, setChannels] = useState<readonly MatchNotificationChannel[]>(['in-app']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'staged-unconfigured' | 'notified-off'>('idle');

  const update = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/match/notify', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-bidhaalink-user-id': 'demo-public-user',
          'x-bidhaalink-role': 'public',
        },
        body: JSON.stringify({ consent, frequency, channels }),
      });
      if (!response.ok) {
        const payload = await response.json() as { error?: string };
        throw new Error(payload.error ?? 'Notification preferences failed');
      }
      const payload = await response.json() as { status: 'staged-unconfigured' | 'notified-off' };
      setStatus(payload.status);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Notification preferences failed');
    } finally {
      setLoading(false);
    }
  }, [channels, consent, frequency]);

  return Object.freeze({
    consent,
    setConsent,
    frequency,
    setFrequency,
    channels,
    setChannels,
    loading,
    error,
    status,
    update,
  });
}
