'use client';

import type { InvestigationOption } from '@/lib/mock-data';

interface InvestigationChipsProps {
  options: InvestigationOption[];
  selected: string[];
  onToggle: (code: string) => void;
}

/**
 * Investigation order chips — tap to select, zero typing.
 * Structured by category (Haematology, Biochemistry, Radiology, etc.).
 */
export default function InvestigationChips({
  options,
  selected,
  onToggle,
}: InvestigationChipsProps) {
  const categories = options.reduce<Record<string, InvestigationOption[]>>((acc, opt) => {
    if (!acc[opt.category]) acc[opt.category] = [];
    acc[opt.category].push(opt);
    return acc;
  }, {});

  return (
    <div className="space-y-3">
      {Object.entries(categories).map(([category, items]) => (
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
                >
                  {item.display}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
