'use client';

import { AlertTriangle } from 'lucide-react';
import type { Patient } from '@/lib/mock-data';

interface PatientHeaderProps {
  patient: Patient;
}

/**
 * Fixed patient identity strip — the cockpit's primary readout.
 * Always present at the top of clinical screens, never scrolls away.
 *
 * Level 1 (visible with zero interaction):
 *   1. Name  2. Age/Sex  3. Last visit  4. Allergy badge (if present)  5. MRN
 * That's 5 data points maximum — the hard limit.
 */
export default function PatientHeader({ patient }: PatientHeaderProps) {
  const hasAllergy = patient.allergies.length > 0;
  const hasSevereAllergy = patient.allergies.some((a) => a.severity === 'severe');

  return (
    <header
      className="sticky top-0 z-30 bg-canvas border-b border-line px-5 py-3"
      role="banner"
      aria-label={`Patient: ${patient.name}`}
    >
      <div className="max-w-5xl mx-auto flex items-center gap-4 flex-wrap">
        {/* Name */}
        <h1 className="font-display text-xl font-medium truncate">
          {patient.name}
        </h1>

        {/* Age / Sex */}
        <span className="text-whisper text-sm font-body">
          {patient.age}{patient.sex === 'F' ? 'F' : 'M'}
        </span>

        {/* MRN */}
        <span className="font-mono text-sm text-whisper">
          {patient.mrn}
        </span>

        {/* Last visit */}
        {patient.lastVisit && (
          <span className="text-whisper text-sm">
            Last visit:{' '}
            <span className="font-mono">
              {new Date(patient.lastVisit).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </span>
        )}

        {/* Allergy badge — only shown if patient has allergies */}
        {/* Uses --alert ONLY for severe/anaphylaxis, --caution otherwise */}
        {hasAllergy && (
          <span
            className={`badge ${hasSevereAllergy ? 'badge-alert' : 'badge-caution'}`}
            title={patient.allergies.map((a) => `${a.substance}: ${a.reaction}`).join(', ')}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {patient.allergies[0].substance}
          </span>
        )}

        {/* Blood group — only if known */}
        {patient.bloodGroup && (
          <span className="badge badge-neutral">
            {patient.bloodGroup}
          </span>
        )}
      </div>
    </header>
  );
}
