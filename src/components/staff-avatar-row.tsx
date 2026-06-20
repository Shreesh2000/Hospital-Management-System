'use client';

interface StaffAvatarRowProps {
  staff: Array<{
    id: string;
    name: string;
    initials: string;
    role: 'doctor' | 'nurse';
    specialty?: string;
    avatarColor: string;
    recentlyActive: boolean;
  }>;
  onSelect: (id: string) => void;
  selectedId?: string;
}

/**
 * Row of recently-active staff avatars for one-tap re-entry.
 * Designed to feel like unlocking a phone, not logging into enterprise software.
 */
export default function StaffAvatarRow({ staff, onSelect, selectedId }: StaffAvatarRowProps) {
  const recentlyActive = staff.filter((s) => s.recentlyActive);

  if (recentlyActive.length === 0) return null;

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-whisper">Quick access</p>
      <div className="flex items-center gap-4" role="radiogroup" aria-label="Recently active staff">
        {recentlyActive.map((member) => {
          const isSelected = selectedId === member.id;
          return (
            <button
              key={member.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${member.name}${member.specialty ? `, ${member.specialty}` : ''}`}
              onClick={() => onSelect(member.id)}
              className={`
                flex flex-col items-center gap-2 p-3 rounded-xl
                transition-all duration-200 min-target-critical
                ${
                  isSelected
                    ? 'bg-surface ring-2 ring-signal'
                    : 'hover:bg-surface/60'
                }
              `}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white font-display font-medium text-lg"
                style={{ backgroundColor: member.avatarColor }}
              >
                {member.initials}
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-ink leading-tight">
                  {member.name.replace('Dr. ', '')}
                </p>
                {member.specialty && (
                  <p className="text-xs text-whisper mt-0.5">{member.specialty}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
