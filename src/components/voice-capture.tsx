'use client';

import { useState, useCallback } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import ListeningThread from './listening-thread';
import type { ListeningState } from './listening-thread';

interface VoiceCaptureProps {
  onStateChange?: (state: ListeningState) => void;
  onComplete?: () => void;
}

/**
 * Voice capture control — the gravitational center of the consultation screen.
 *
 * Gets more whitespace than anything else, a slightly larger corner radius,
 * and hosts the listening thread animation.
 *
 * Mock behavior:
 *   tap → listening (3s) → processing (2s) → settled → onComplete
 */
export default function VoiceCapture({ onStateChange, onComplete }: VoiceCaptureProps) {
  const [state, setState] = useState<ListeningState>('idle');

  const updateState = useCallback(
    (newState: ListeningState) => {
      setState(newState);
      onStateChange?.(newState);
    },
    [onStateChange],
  );

  const handleTap = useCallback(() => {
    if (state === 'listening') {
      // Stop listening early
      updateState('processing');
      setTimeout(() => {
        updateState('settled');
        setTimeout(() => {
          updateState('idle');
          onComplete?.();
        }, 1200);
      }, 2000);
      return;
    }

    if (state !== 'idle') return;

    // Start listening → processing → settled → idle
    updateState('listening');

    setTimeout(() => {
      updateState('processing');
      setTimeout(() => {
        updateState('settled');
        setTimeout(() => {
          updateState('idle');
          onComplete?.();
        }, 1200);
      }, 2000);
    }, 3000);
  }, [state, updateState, onComplete]);

  const label =
    state === 'idle'
      ? 'Tap to speak'
      : state === 'listening'
        ? 'Listening… tap to stop'
        : state === 'processing'
          ? 'Processing…'
          : 'Done';

  const Icon = state === 'listening' ? MicOff : state === 'processing' ? Loader2 : Mic;

  return (
    <div className="relative flex flex-col items-center py-8 px-6">
      {/* Extra whitespace — this is the "gravity well" */}
      <button
        type="button"
        onClick={handleTap}
        disabled={state === 'processing' || state === 'settled'}
        className="relative w-full max-w-sm h-20 rounded-xl bg-surface
                   flex items-center justify-center gap-3
                   transition-colors duration-200
                   hover:bg-line/40 focus-visible:outline-signal
                   disabled:opacity-60 disabled:cursor-not-allowed
                   min-target-critical"
        aria-label={label}
      >
        {/* Listening thread wraps this control */}
        <ListeningThread state={state} className="absolute inset-0" />

        <Icon
          className={`w-6 h-6 transition-colors duration-200 ${
            state === 'listening'
              ? 'text-signal'
              : state === 'processing'
                ? 'text-whisper animate-spin'
                : state === 'settled'
                  ? 'text-confirm'
                  : 'text-whisper'
          }`}
        />

        <span
          className={`text-sm font-medium transition-colors duration-200 ${
            state === 'listening' ? 'text-signal' : 'text-whisper'
          }`}
        >
          {label}
        </span>
      </button>

      {/* State indicator for reduced-motion users */}
      {state !== 'idle' && (
        <div className="mt-3 flex items-center gap-2" role="status" aria-live="polite">
          <span
            className={`w-2 h-2 rounded-full ${
              state === 'listening'
                ? 'bg-signal'
                : state === 'processing'
                  ? 'bg-signal'
                  : 'bg-confirm'
            }`}
          />
          <span className="text-xs text-whisper font-mono">{label}</span>
        </div>
      )}
    </div>
  );
}
