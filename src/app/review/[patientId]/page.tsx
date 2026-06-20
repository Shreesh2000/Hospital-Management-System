'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import PatientHeader from '@/components/patient-header';
import ReviewField from '@/components/review-field';
import ConfirmBar from '@/components/confirm-bar';
import { getPatientById, getDraftForPatient } from '@/lib/mock-data';
import type { Patient, AIDraft, AIDraftField } from '@/lib/mock-data';

/**
 * Screen 4 — Doctor Review (Post-Dictation)
 *
 * Structured draft fields grouped by category:
 *   diagnosis / medications / investigations / instructions
 *
 * Each field has:
 *   - High confidence → quiet --confirm checkmark
 *   - Low confidence → --caution highlight + "verify" tap target
 *
 * Small monospace line at bottom shows model version.
 * Single confirm action commits; nothing implies data is saved before that tap.
 */
export default function ReviewPage() {
  const { patientId } = useParams<{ patientId: string }>();
  const router = useRouter();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [draft, setDraft] = useState<AIDraft | null>(null);
  const [fields, setFields] = useState<AIDraftField[]>([]);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const p = getPatientById(patientId);
    if (p) setPatient(p);

    const d = getDraftForPatient(patientId);
    if (d) {
      setDraft(d);
      setFields(d.fields);
    }
  }, [patientId]);

  const handleVerify = useCallback((fieldId: string) => {
    setFields((prev) =>
      prev.map((f) => (f.id === fieldId ? { ...f, verified: true } : f)),
    );
  }, []);

  const handleVerifyAll = useCallback(() => {
    setFields((prev) => prev.map((f) => ({ ...f, verified: true })));
  }, []);

  const handleConfirm = useCallback(() => {
    setConfirmed(true);
    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  }, [router]);

  const allVerified = fields.every((f) => f.verified);
  const unverifiedCount = fields.filter((f) => !f.verified).length;

  // Group fields by category
  const grouped = fields.reduce<Record<string, AIDraftField[]>>((acc, field) => {
    if (!acc[field.category]) acc[field.category] = [];
    acc[field.category].push(field);
    return acc;
  }, {});

  const categoryLabels: Record<string, string> = {
    diagnosis: 'Assessment',
    medication: 'Medications',
    investigation: 'Investigations',
    instruction: 'Patient Instructions',
  };

  const categoryOrder = ['diagnosis', 'medication', 'investigation', 'instruction'];

  if (!patient) {
    return (
      <div className="min-h-dvh bg-canvas flex items-center justify-center">
        <p className="text-whisper">Loading…</p>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="min-h-dvh bg-canvas flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-confirm-muted flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-confirm check-draw"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12l5 5L19 7" />
            </svg>
          </div>
          <h2 className="font-display text-xl font-medium text-ink mb-1">
            Consultation confirmed
          </h2>
          <p className="text-sm text-whisper">
            Returning to dashboard…
          </p>
        </div>
      </div>
    );
  }

  // If no AI draft exists for this patient, show a simple message
  if (!draft) {
    return (
      <div className="min-h-dvh bg-canvas flex flex-col">
        <PatientHeader patient={patient} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-sm">
            <h2 className="font-display text-lg font-medium text-ink mb-2">
              No draft available
            </h2>
            <p className="text-sm text-whisper mb-6">
              Use voice capture on the consultation screen to generate an AI draft
              for review.
            </p>
            <button
              type="button"
              onClick={() => router.push(`/consultation/${patientId}`)}
              className="px-5 py-2.5 rounded-lg bg-ink text-canvas text-sm font-medium
                         hover:bg-ink/90 transition-colors min-target"
            >
              ← Back to consultation
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-canvas flex flex-col">
      <PatientHeader patient={patient} />

      <main className="flex-1 overflow-y-auto pb-20">
        <div className="max-w-3xl mx-auto px-5 py-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-lg font-medium text-ink">
                Review AI Draft
              </h2>
              <p className="text-sm text-whisper mt-0.5">
                {unverifiedCount > 0
                  ? `${unverifiedCount} field${unverifiedCount > 1 ? 's' : ''} pending review`
                  : 'All fields verified'}
              </p>
            </div>
            {!allVerified && (
              <button
                type="button"
                onClick={handleVerifyAll}
                className="px-4 py-2 rounded-lg text-sm font-medium
                           bg-surface border border-line text-ink
                           hover:bg-line/50 transition-colors min-target"
              >
                Verify all
              </button>
            )}
          </div>

          {/* Grouped draft fields */}
          <div className="space-y-6">
            {categoryOrder.map((category) => {
              const categoryFields = grouped[category];
              if (!categoryFields) return null;

              return (
                <section key={category}>
                  <h3 className="font-display text-sm font-medium text-whisper mb-3">
                    {categoryLabels[category]}
                  </h3>
                  <div className="space-y-2">
                    {categoryFields.map((field) => (
                      <ReviewField
                        key={field.id}
                        field={field}
                        onVerify={handleVerify}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Model version — deliberately unobtrusive */}
          <p className="font-mono text-xs text-whisper mt-8 text-center">
            Draft generated by {draft.modelVersion} ·{' '}
            {new Date(draft.timestamp).toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </main>

      {/* Confirm bar — nothing implies data is saved before this tap */}
      <ConfirmBar
        label={allVerified ? 'Sign Off & Complete' : 'Review Pending Fields'}
        onConfirm={handleConfirm}
        disabled={!allVerified}
        secondaryLabel="Back to Consultation"
        onSecondary={() => router.push(`/consultation/${patientId}`)}
      />
    </div>
  );
}
