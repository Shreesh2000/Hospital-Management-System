'use client';

import { useState } from 'react';
import type { DiagnosisOption } from '@/lib/mock-data';

interface DiagnosisChipsProps {
  options: DiagnosisOption[];
  selected: string[];
  onToggle: (code: string) => void;
}

/**
 * Tap-based diagnosis selection chips.
 * Zero free-text is the default — structured alternatives first.
 * Grouped by category, each chip is a 48px touch target.
 */
export default function DiagnosisChips({ options, selected, onToggle }: DiagnosisChipsProps) {
  const [showAll, setShowAll] = useState(false);

  // Group by category
  const categories = options.reduce<Record<string, DiagnosisOption[]>>((acc, opt) => {
    if (!acc[opt.category]) acc[opt.category] = [];
    acc[opt.category].push(opt);
    return acc;
  }, {});

  const visibleCategories = showAll
    ? Object.entries(categories)
    : Object.entries(categories).slice(0, 3);

  return (
    <div className="space-y-3">
      {visibleCategories.map(([category, items]) => (
        <div key={category}>
          <p className="text-xs text-whisper font-medium mb-1.5">{category}</p>
          <div className="flex flex-wrap gap-2">
            {items.map((item) => {
              const isSelected = selected.includes(item.code);
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onToggle(item.code)}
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
                  title={`${item.display} (${item.code})`}
                >
                  {item.display}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {!showAll && Object.keys(categories).length > 3 && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="text-sm text-whisper hover:text-ink transition-colors min-target"
        >
          Show all categories →
        </button>
      )}
    </div>
  );
}
