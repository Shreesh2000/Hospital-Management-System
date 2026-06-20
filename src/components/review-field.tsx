'use client';

import { Check, AlertTriangle } from 'lucide-react';
import type { AIDraftField } from '@/lib/mock-data';

interface ReviewFieldProps {
  field: AIDraftField;
  onVerify: (id: string) => void;
}

/**
 * A single field from the AI draft on the review screen.
 *
 * - High confidence: quiet --confirm checkmark, subtle styling
 * - Low confidence: --caution highlight with a "verify" tap target
 *
 * Never more than 1-2 cautioned fields per draft — if there are more,
 * the extraction model needs work, not the UI.
 */
export default function ReviewField({ field, onVerify }: ReviewFieldProps) {
  const isLowConfidence = field.confidence === 'low';
  const isVerified = field.verified;

  return (
    <div
      className={`
        flex items-start gap-3 p-4 rounded-lg transition-colors duration-200
        ${isVerified ? 'bg-confirm-muted' : isLowConfidence ? 'bg-caution-muted' : 'bg-surface'}
      `}
    >
      {/* Status indicator */}
      <div className="mt-0.5 shrink-0">
        {isVerified ? (
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-confirm">
            <Check className="w-3 h-3 text-canvas" strokeWidth={3} />
          </span>
        ) : isLowConfidence ? (
          <AlertTriangle className="w-5 h-5 text-caution" />
        ) : (
          <span className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-line" />
        )}
      </div>

      {/* Field content */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-whisper font-medium mb-0.5">
          {field.label}
          {isLowConfidence && !isVerified && (
            <span className="ml-2 text-caution">· needs verification</span>
          )}
        </p>
        <p className="text-sm text-ink">{field.content}</p>
      </div>

      {/* Verify action for low-confidence or unverified fields */}
      {!isVerified && (
        <button
          type="button"
          onClick={() => onVerify(field.id)}
          className={`
            px-3 py-1.5 rounded-md text-xs font-medium
            transition-colors duration-150 shrink-0 min-target
            ${
              isLowConfidence
                ? 'bg-caution text-canvas hover:bg-caution/90'
                : 'bg-surface border border-line text-whisper hover:text-ink hover:bg-line/50'
            }
          `}
        >
          {isLowConfidence ? 'Verify' : 'Confirm'}
        </button>
      )}
    </div>
  );
}
