'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import PatientHeader from '@/components/patient-header';
import VoiceCapture from '@/components/voice-capture';
import TemplateCard from '@/components/template-card';
import DiagnosisChips from '@/components/diagnosis-chips';
import MedicationList from '@/components/medication-list';
import InvestigationChips from '@/components/investigation-chips';
import FollowUpChips from '@/components/followup-chips';
import ConfirmBar from '@/components/confirm-bar';
import { getPatientById, diagnosisOptions, investigationOptions, followUpOptions, chiefComplaints } from '@/lib/mock-data';
import type { Patient } from '@/lib/mock-data';
import { toast } from 'sonner';

export default function ConsultationPage() {
  const { patientId } = useParams<{ patientId: string }>();
  const router = useRouter();
  const [patient, setPatient] = useState<Patient | null>(null);

  const [selectedComplaints, setSelectedComplaints] = useState<string[]>([]);
  const [selectedDiagnoses, setSelectedDiagnoses] = useState<string[]>([]);
  const [checkedMeds, setCheckedMeds] = useState<string[]>([]);
  const [selectedInvestigations, setSelectedInvestigations] = useState<string[]>([]);
  const [selectedFollowUp, setSelectedFollowUp] = useState<string | null>(null);

  const [startTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0:00');
  const [voiceCompleted, setVoiceCompleted] = useState(false);

  useEffect(() => {
    const p = getPatientById(patientId);
    if (p) {
      setPatient(p);
      const carriedForwardIds = p.medications.filter(m => m.carriedForward && m.active).map(m => m.id);
      setCheckedMeds(carriedForwardIds);
      const carriedForwardCodes = p.conditions.filter(c => c.carriedForward && c.clinicalStatus === 'active').map(c => c.code);
      setSelectedDiagnoses(carriedForwardCodes);
    }
  }, [patientId]);

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = Math.floor((Date.now() - startTime) / 1000);
      const mins = Math.floor(diff / 60);
      const secs = diff % 60;
      setElapsed(`${mins}:${secs.toString().padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const toggleComplaint = useCallback((complaint: string) => setSelectedComplaints(prev => prev.includes(complaint) ? prev.filter(c => c !== complaint) : [...prev, complaint]), []);
  const toggleDiagnosis = useCallback((code: string) => setSelectedDiagnoses(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]), []);
  const toggleMed = useCallback((id: string) => setCheckedMeds(prev => prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]), []);
  const toggleInvestigation = useCallback((code: string) => setSelectedInvestigations(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]), []);
  
  const handleConfirm = useCallback(() => {
    toast.success('Consultation record saved successfully!');
    setTimeout(() => router.push('/dashboard'), 1500);
  }, [router]);

  if (!patient) {
    return <div className="min-h-dvh flex items-center justify-center text-whisper">Loading patient data...</div>;
  }

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-transparent pb-20 lg:pb-0">
      
      {/* ── LEFT PANE: Patient Context & History ──────────────────────── */}
      <aside className="w-full lg:w-[400px] bg-white border-r border-line flex flex-col h-[calc(100vh-80px)] overflow-y-auto">
        <PatientHeader patient={patient} />
        
        <div className="p-5 space-y-5">
          <TemplateCard title="Vitals" className="shadow-sm border border-line bg-canvas/30">
            <div className="grid grid-cols-2 gap-3">
              <VitalItem label="BP" value={`${patient.vitals.bp.systolic}/${patient.vitals.bp.diastolic}`} unit="mmHg" caution={patient.vitals.bp.systolic > 140} />
              <VitalItem label="Pulse" value={String(patient.vitals.pulse)} unit="bpm" caution={patient.vitals.pulse > 100} />
              <VitalItem label="Temp" value={String(patient.vitals.temperature)} unit="°F" caution={patient.vitals.temperature > 99.5} />
              <VitalItem label="SpO₂" value={String(patient.vitals.spo2)} unit="%" caution={patient.vitals.spo2 < 95} />
            </div>
            {patient.vitals.recordedBy && (
              <p className="text-xs text-whisper mt-3 font-mono border-t border-line pt-2">
                Recorded by {patient.vitals.recordedBy} · {new Date(patient.vitals.recordedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </p>
            )}
          </TemplateCard>

          {patient.conditions.length > 0 && (
            <TemplateCard title="History" className="shadow-sm border border-line bg-canvas/30">
              <div className="flex flex-col gap-2">
                {patient.conditions.filter(c => c.clinicalStatus === 'active').map(condition => (
                  <div key={condition.code} className="flex items-center gap-2 p-2 rounded bg-confirm-muted text-confirm border border-confirm/20 text-sm">
                    <span className="font-medium">{condition.display}</span>
                    <span className="text-xs opacity-60 ml-auto font-mono">{condition.code}</span>
                  </div>
                ))}
              </div>
            </TemplateCard>
          )}
        </div>
      </aside>

      {/* ── RIGHT PANE: Active Workspace ─────────────────────────────── */}
      <main className="flex-1 overflow-y-auto p-5 lg:p-10 h-[calc(100vh-80px)]">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <div className="flex justify-center py-6">
            <VoiceCapture onComplete={() => setVoiceCompleted(true)} />
          </div>

          <TemplateCard title="Chief Complaint" className="bg-white shadow-card">
            <div className="flex flex-wrap gap-2">
              {chiefComplaints.map(complaint => (
                <button
                  key={complaint}
                  onClick={() => toggleComplaint(complaint)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    selectedComplaints.includes(complaint) ? 'bg-signal text-white border-signal' : 'bg-canvas text-ink border-line hover:bg-surface'
                  }`}
                >
                  {complaint}
                </button>
              ))}
            </div>
          </TemplateCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TemplateCard title="Diagnosis" className="bg-white shadow-card">
              <DiagnosisChips options={diagnosisOptions} selected={selectedDiagnoses} onToggle={toggleDiagnosis} />
            </TemplateCard>

            <TemplateCard title="Medications" className="bg-white shadow-card">
              <MedicationList medications={patient.medications} checkedIds={checkedMeds} onToggle={toggleMed} />
            </TemplateCard>

            <TemplateCard title="Investigations" className="bg-white shadow-card">
              <InvestigationChips options={investigationOptions} selected={selectedInvestigations} onToggle={toggleInvestigation} />
            </TemplateCard>

            <TemplateCard title="Follow-up" className="bg-white shadow-card">
              <FollowUpChips options={followUpOptions} selected={selectedFollowUp} onSelect={setSelectedFollowUp} />
            </TemplateCard>
          </div>
        </div>
      </main>

      <ConfirmBar
        label="Confirm & Review"
        onConfirm={handleConfirm}
        elapsedTime={elapsed}
        secondaryLabel="Save Draft"
        onSecondary={() => {
          toast.info('Draft saved.');
          router.push('/dashboard');
        }}
      />
    </div>
  );
}

function VitalItem({ label, value, unit, caution }: { label: string; value: string; unit: string; caution?: boolean }) {
  return (
    <div className="p-3 rounded-lg bg-canvas border border-line flex flex-col items-center">
      <p className="text-xs text-whisper mb-1 uppercase tracking-wider">{label}</p>
      <p className={`font-mono text-xl font-bold ${caution ? 'text-caution' : 'text-ink'}`}>{value}</p>
      <p className="text-xs text-whisper">{unit}</p>
    </div>
  );
}
