'use client';

import { Check } from 'lucide-react';
import type { Medication } from '@/lib/mock-data';

interface MedicationListProps {
  medications: Medication[];
  checkedIds: string[];
  onToggle: (id: string) => void;
}

/**
 * Carried-forward medication list with checkboxes.
 * Pre-checked items show --confirm. New items are unchecked.
 * Zero typing — tap to continue or discontinue.
 */
export default function MedicationList({ medications, checkedIds, onToggle }: MedicationListProps) {
  if (medications.length === 0) {
    return (
      <p className="text-sm text-whisper py-2">No current medications</p>
    );
  }

  return (
    <ul className="space-y-2" role="list">
      {medications.map((med) => {
        const isChecked = checkedIds.includes(med.id);
        return (
          <li key={med.id}>
            <button
              type="button"
              role="checkbox"
              aria-checked={isChecked}
              onClick={() => onToggle(med.id)}
              className={`
                w-full flex items-start gap-3 p-3 rounded-lg text-left
                transition-colors duration-150 min-target
                ${isChecked ? 'bg-confirm-muted' : 'bg-surface hover:bg-line/30'}
              `}
            >
              {/* Checkbox indicator */}
              <span
                className={`
                  mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0
                  border transition-colors duration-150
                  ${
                    isChecked
                      ? 'bg-confirm border-confirm'
                      : 'border-line bg-canvas'
                  }
                `}
              >
                {isChecked && <Check className="w-3 h-3 text-canvas" strokeWidth={3} />}
              </span>

              {/* Medication details */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink">
                  {med.name}
                  {med.carriedForward && (
                    <span className="ml-2 text-xs text-confirm">carried forward</span>
                  )}
                </p>
                <p className="text-xs text-whisper mt-0.5">
                  {med.genericName} · {med.dose} · {med.frequency} · {med.route}
                </p>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
