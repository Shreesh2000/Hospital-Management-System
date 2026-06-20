'use client';

import { ArrowRight, Loader2 } from 'lucide-react';

interface ConfirmBarProps {
  label: string;
  onConfirm: () => void;
  disabled?: boolean;
  loading?: boolean;
  secondaryLabel?: string;
  onSecondary?: () => void;
  elapsedTime?: string;
}

/**
 * Single confirm action bar — used at the bottom of clinical screens.
 * One primary action, optional secondary, optional elapsed time display.
 *
 * The elapsed time is framed neutrally — never as pressure.
 * No countdown, no color change as time passes.
 */
export default function ConfirmBar({
  label,
  onConfirm,
  disabled = false,
  loading = false,
  secondaryLabel,
  onSecondary,
  elapsedTime,
}: ConfirmBarProps) {
  return (
    <footer className="sticky bottom-0 z-20 bg-canvas border-t border-line px-5 py-3">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
        {/* Elapsed time — neutral, monospace, no pressure */}
        {elapsedTime && (
          <span className="font-mono text-sm text-whisper" aria-label="Time on screen">
            {elapsedTime}
          </span>
        )}

        <div className="flex items-center gap-3 ml-auto">
          {/* Secondary action */}
          {secondaryLabel && onSecondary && (
            <button
              type="button"
              onClick={onSecondary}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-whisper
                         hover:bg-surface transition-colors min-target"
            >
              {secondaryLabel}
            </button>
          )}

          {/* Primary action */}
          <button
            type="button"
            onClick={onConfirm}
            disabled={disabled || loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg
                       bg-ink text-canvas text-sm font-medium
                       hover:bg-ink/90 transition-colors
                       disabled:opacity-40 disabled:cursor-not-allowed
                       min-target"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                {label}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
