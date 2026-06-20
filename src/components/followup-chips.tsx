'use client';

import type { FollowUpOption } from '@/lib/mock-data';

interface FollowUpChipsProps {
  options: FollowUpOption[];
  selected: string | null;
  onSelect: (label: string) => void;
}

/**
 * Follow-up scheduling chips — tap to select one option.
 * Single-select: 3 days, 1 week, 2 weeks, 1 month, 3 months, SOS.
 */
export default function FollowUpChips({ options, selected, onSelect }: FollowUpChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = selected === option.label;
        return (
          <button
            key={option.label}
            type="button"
            onClick={() => onSelect(option.label)}
            className={`
              px-3 py-2 rounded-lg text-sm font-body
              transition-colors duration-150 min-target
              ${
                isSelected
                  ? 'bg-ink text-canvas'
                  : 'bg-surface text-ink hover:bg-line/50 border border-line'
              }
            `}
            aria-pressed={isSelected}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
