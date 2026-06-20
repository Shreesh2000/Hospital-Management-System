/* ─── HMS Phase 0 Mock Data ──────────────────────────────────────
   Single source of truth. All data shapes are FHIR-adjacent —
   designed to become real FHIR resources without a rewrite.
   ──────────────────────────────────────────────────────────────── */

// ─── Type definitions ───────────────────────────────────────────

export interface StaffMember {
  id: string;
  name: string;
  initials: string;
  role: 'doctor' | 'nurse';
  specialty?: string;
  qualifications?: string;
  avatarColor: string;
  recentlyActive: boolean;
  pin: string;
}

export interface Allergy {
  substance: string;
  severity: 'mild' | 'moderate' | 'severe';
  reaction: string;
}

export interface Condition {
  code: string;
  display: string;
  clinicalStatus: 'active' | 'resolved' | 'remission';
  onsetDate: string;
  carriedForward: boolean;
}

export interface Medication {
  id: string;
  name: string;
  genericName: string;
  dose: string;
  frequency: string;
  route: string;
  duration?: string;
  carriedForward: boolean;
  active: boolean;
}

export interface VitalSet {
  bp: { systolic: number; diastolic: number };
  pulse: number;
  temperature: number;
  spo2: number;
  weight: number;
  height?: number;
  recordedAt: string;
  recordedBy?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  sex: 'M' | 'F';
  mrn: string;
  abhaId?: string;
  phone: string;
  bloodGroup?: string;
  address: string;
  lastVisit?: string;
  allergies: Allergy[];
  conditions: Condition[];
  medications: Medication[];
  vitals: VitalSet;
}

export interface QueueEntry {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  sex: 'M' | 'F';
  appointmentTime: string;
  status: 'waiting' | 'in-consultation' | 'done';
  tokenNumber: number;
  chiefComplaint?: string;
}

export interface DiagnosisOption {
  code: string;
  display: string;
  category: string;
}

export interface InvestigationOption {
  code: string;
  display: string;
  category: string;
}

export interface FollowUpOption {
  label: string;
  days: number;
}

export interface NursingTask {
  id: string;
  patientId: string;
  patientName: string;
  ward: string;
  type: 'medication' | 'vitals';
  description: string;
  dueTime: string;
  status: 'pending' | 'completed' | 'overdue';
  priority: 'routine' | 'urgent' | 'stat';
  medication?: {
    name: string;
    dose: string;
    route: string;
  };
  completedAt?: string;
  completedBy?: string;
}

export interface AIDraftField {
  id: string;
  category: 'diagnosis' | 'medication' | 'investigation' | 'instruction';
  label: string;
  content: string;
  confidence: 'high' | 'low';
  verified: boolean;
}

export interface AIDraft {
  patientId: string;
  modelVersion: string;
  timestamp: string;
  fields: AIDraftField[];
}

// ─── Staff ──────────────────────────────────────────────────────

export const staff: StaffMember[] = [
  {
    id: 'dr-anjali',
    name: 'Dr. Anjali Sharma',
    initials: 'AS',
    role: 'doctor',
    specialty: 'General Medicine',
    qualifications: 'MBBS, MD',
    avatarColor: '#0f766e',
    recentlyActive: true,
    pin: '1234',
  },
  {
    id: 'dr-rajesh',
    name: 'Dr. Rajesh Kulkarni',
    initials: 'RK',
    role: 'doctor',
    specialty: 'Pediatrics',
    qualifications: 'MBBS, DCH, MD',
    avatarColor: '#1e40af',
    recentlyActive: true,
    pin: '5678',
  },
  {
    id: 'dr-priya',
    name: 'Dr. Priya Deshmukh',
    initials: 'PD',
    role: 'doctor',
    specialty: 'Gynecology & OBG',
    qualifications: 'MBBS, DGO, DNB',
    avatarColor: '#9f1239',
    recentlyActive: false,
    pin: '9012',
  },
  {
    id: 'dr-suresh',
    name: 'Dr. Suresh Patil',
    initials: 'SP',
    role: 'doctor',
    specialty: 'Orthopedics',
    qualifications: 'MBBS, MS, DNB',
    avatarColor: '#b45309',
    recentlyActive: false,
    pin: '3456',
  },
  {
    id: 'nurse-kavita',
    name: 'Kavita More',
    initials: 'KM',
    role: 'nurse',
    avatarColor: '#4f46e5',
    recentlyActive: true,
    pin: '1111',
  },
  {
    id: 'nurse-deepak',
    name: 'Deepak Jadhav',
    initials: 'DJ',
    role: 'nurse',
    avatarColor: '#0369a1',
    recentlyActive: false,
    pin: '2222',
  },
];

// ─── Patients ───────────────────────────────────────────────────

export const patients: Patient[] = [
  {
    id: 'pt-meera',
    name: 'Meera Deshpande',
    age: 45,
    sex: 'F',
    mrn: 'MRN-2024-0847',
    abhaId: '91-4532-8876-5521',
    phone: '+91 98XXX XXXXX',
    bloodGroup: 'B+',
    address: 'Sadashiv Peth, Pune',
    lastVisit: '2025-05-15',
    allergies: [
      {
        substance: 'Sulfonamides',
        severity: 'severe',
        reaction: 'Anaphylaxis',
      },
    ],
    conditions: [
      {
        code: 'E11.9',
        display: 'Type 2 Diabetes Mellitus',
        clinicalStatus: 'active',
        onsetDate: '2019-03-10',
        carriedForward: true,
      },
      {
        code: 'I10',
        display: 'Essential Hypertension',
        clinicalStatus: 'active',
        onsetDate: '2020-07-22',
        carriedForward: true,
      },
      {
        code: 'E03.9',
        display: 'Hypothyroidism',
        clinicalStatus: 'active',
        onsetDate: '2021-01-15',
        carriedForward: true,
      },
    ],
    medications: [
      {
        id: 'med-1',
        name: 'Glycomet GP 2',
        genericName: 'Metformin + Glimepiride',
        dose: '500mg/2mg',
        frequency: 'BD',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
      {
        id: 'med-2',
        name: 'Telma 40',
        genericName: 'Telmisartan',
        dose: '40mg',
        frequency: 'OD',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
      {
        id: 'med-3',
        name: 'Thyronorm 50',
        genericName: 'Levothyroxine',
        dose: '50mcg',
        frequency: 'OD (empty stomach)',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
    ],
    vitals: {
      bp: { systolic: 138, diastolic: 88 },
      pulse: 78,
      temperature: 98.4,
      spo2: 97,
      weight: 68,
      height: 157,
      recordedAt: new Date().toISOString(),
      recordedBy: 'Kavita More',
    },
  },
  {
    id: 'pt-rahul',
    name: 'Rahul Joshi',
    age: 32,
    sex: 'M',
    mrn: 'MRN-2024-1203',
    phone: '+91 97XXX XXXXX',
    bloodGroup: 'O+',
    address: 'Kothrud, Pune',
    allergies: [],
    conditions: [],
    medications: [],
    vitals: {
      bp: { systolic: 122, diastolic: 78 },
      pulse: 88,
      temperature: 100.8,
      spo2: 98,
      weight: 74,
      recordedAt: new Date().toISOString(),
    },
  },
  {
    id: 'pt-arjun',
    name: 'Arjun Patil',
    age: 55,
    sex: 'M',
    mrn: 'MRN-2023-0412',
    abhaId: '91-7821-3345-9908',
    phone: '+91 90XXX XXXXX',
    bloodGroup: 'A+',
    address: 'Deccan Gymkhana, Pune',
    lastVisit: '2025-05-28',
    allergies: [],
    conditions: [
      {
        code: 'M17.1',
        display: 'Bilateral Knee Osteoarthritis',
        clinicalStatus: 'active',
        onsetDate: '2022-06-14',
        carriedForward: true,
      },
    ],
    medications: [
      {
        id: 'med-4',
        name: 'Voveran SR 100',
        genericName: 'Diclofenac Sodium',
        dose: '100mg',
        frequency: 'BD (after meals)',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
      {
        id: 'med-5',
        name: 'Pantocid 40',
        genericName: 'Pantoprazole',
        dose: '40mg',
        frequency: 'OD (before breakfast)',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
    ],
    vitals: {
      bp: { systolic: 130, diastolic: 84 },
      pulse: 72,
      temperature: 98.2,
      spo2: 96,
      weight: 82,
      height: 172,
      recordedAt: new Date().toISOString(),
    },
  },
  {
    id: 'pt-priya-s',
    name: 'Priya Sawant',
    age: 8,
    sex: 'F',
    mrn: 'MRN-2024-1567',
    phone: '+91 88XXX XXXXX',
    address: 'Shivaji Nagar, Pune',
    allergies: [
      {
        substance: 'Amoxicillin',
        severity: 'moderate',
        reaction: 'Skin rash',
      },
    ],
    conditions: [],
    medications: [],
    vitals: {
      bp: { systolic: 100, diastolic: 65 },
      pulse: 100,
      temperature: 101.2,
      spo2: 98,
      weight: 24,
      height: 128,
      recordedAt: new Date().toISOString(),
    },
  },
  {
    id: 'pt-vinod',
    name: 'Vinod Chavan',
    age: 62,
    sex: 'M',
    mrn: 'MRN-2022-0098',
    abhaId: '91-1198-5567-3344',
    phone: '+91 96XXX XXXXX',
    bloodGroup: 'AB+',
    address: 'Swargate, Pune',
    lastVisit: '2025-05-20',
    allergies: [],
    conditions: [
      {
        code: 'J44.1',
        display: 'COPD with Acute Exacerbation',
        clinicalStatus: 'active',
        onsetDate: '2018-11-03',
        carriedForward: true,
      },
      {
        code: 'I10',
        display: 'Essential Hypertension',
        clinicalStatus: 'active',
        onsetDate: '2017-04-12',
        carriedForward: true,
      },
    ],
    medications: [
      {
        id: 'med-6',
        name: 'Foracort 200',
        genericName: 'Budesonide + Formoterol',
        dose: '200/6mcg',
        frequency: 'BD',
        route: 'Inhalation',
        carriedForward: true,
        active: true,
      },
      {
        id: 'med-7',
        name: 'Deriphyllin Retard 150',
        genericName: 'Theophylline + Etophylline',
        dose: '150mg',
        frequency: 'BD',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
    ],
    vitals: {
      bp: { systolic: 144, diastolic: 92 },
      pulse: 82,
      temperature: 98.6,
      spo2: 93,
      weight: 70,
      height: 165,
      recordedAt: new Date().toISOString(),
    },
  },
  {
    id: 'pt-lakshmi',
    name: 'Lakshmi Naik',
    age: 38,
    sex: 'F',
    mrn: 'MRN-2024-1890',
    phone: '+91 85XXX XXXXX',
    address: 'Aundh, Pune',
    allergies: [],
    conditions: [],
    medications: [],
    vitals: {
      bp: { systolic: 118, diastolic: 76 },
      pulse: 74,
      temperature: 98.4,
      spo2: 99,
      weight: 62,
      height: 160,
      recordedAt: new Date().toISOString(),
    },
  },
  {
    id: 'pt-rohan',
    name: 'Rohan Bhosale',
    age: 48,
    sex: 'M',
    mrn: 'MRN-2023-0756',
    abhaId: '91-6623-4418-7790',
    phone: '+91 93XXX XXXXX',
    bloodGroup: 'B-',
    address: 'Hadapsar, Pune',
    lastVisit: '2025-05-10',
    allergies: [],
    conditions: [
      {
        code: 'I10',
        display: 'Essential Hypertension',
        clinicalStatus: 'active',
        onsetDate: '2021-09-05',
        carriedForward: true,
      },
      {
        code: 'E78.5',
        display: 'Dyslipidemia',
        clinicalStatus: 'active',
        onsetDate: '2022-02-18',
        carriedForward: true,
      },
    ],
    medications: [
      {
        id: 'med-8',
        name: 'Amlokind-AT',
        genericName: 'Amlodipine + Atenolol',
        dose: '5mg/50mg',
        frequency: 'OD',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
      {
        id: 'med-9',
        name: 'Rozavel 10',
        genericName: 'Rosuvastatin',
        dose: '10mg',
        frequency: 'OD (at bedtime)',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
    ],
    vitals: {
      bp: { systolic: 134, diastolic: 86 },
      pulse: 70,
      temperature: 98.2,
      spo2: 98,
      weight: 88,
      height: 175,
      recordedAt: new Date().toISOString(),
    },
  },
  {
    id: 'pt-suman',
    name: 'Suman Kulkarni',
    age: 28,
    sex: 'F',
    mrn: 'MRN-2024-0923',
    phone: '+91 91XXX XXXXX',
    bloodGroup: 'O+',
    address: 'Parvati, Pune',
    lastVisit: '2025-05-22',
    allergies: [],
    conditions: [
      {
        code: 'Z34.0',
        display: 'Supervision of Normal First Pregnancy',
        clinicalStatus: 'active',
        onsetDate: '2025-02-10',
        carriedForward: true,
      },
    ],
    medications: [
      {
        id: 'med-10',
        name: 'Folvite 5mg',
        genericName: 'Folic Acid',
        dose: '5mg',
        frequency: 'OD',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
      {
        id: 'med-11',
        name: 'Autrin',
        genericName: 'Ferrous Fumarate + Folic Acid + Zinc',
        dose: '1 cap',
        frequency: 'OD',
        route: 'Oral',
        carriedForward: true,
        active: true,
      },
    ],
    vitals: {
      bp: { systolic: 110, diastolic: 70 },
      pulse: 82,
      temperature: 98.6,
      spo2: 99,
      weight: 58,
      height: 155,
      recordedAt: new Date().toISOString(),
    },
  },
];

// ─── Today's OPD Queue ──────────────────────────────────────────

export const todaysQueue: QueueEntry[] = [
  {
    id: 'q-1',
    patientId: 'pt-meera',
    patientName: 'Meera Deshpande',
    age: 45,
    sex: 'F',
    appointmentTime: '09:00',
    status: 'waiting',
    tokenNumber: 1,
    chiefComplaint: 'Diabetes follow-up',
  },
  {
    id: 'q-2',
    patientId: 'pt-rahul',
    patientName: 'Rahul Joshi',
    age: 32,
    sex: 'M',
    appointmentTime: '09:30',
    status: 'waiting',
    tokenNumber: 2,
    chiefComplaint: 'Fever & cough, 3 days',
  },
  {
    id: 'q-3',
    patientId: 'pt-arjun',
    patientName: 'Arjun Patil',
    age: 55,
    sex: 'M',
    appointmentTime: '10:00',
    status: 'waiting',
    tokenNumber: 3,
    chiefComplaint: 'Knee pain follow-up',
  },
  {
    id: 'q-4',
    patientId: 'pt-priya-s',
    patientName: 'Priya Sawant',
    age: 8,
    sex: 'F',
    appointmentTime: '10:30',
    status: 'waiting',
    tokenNumber: 4,
    chiefComplaint: 'Fever & rash',
  },
  {
    id: 'q-5',
    patientId: 'pt-vinod',
    patientName: 'Vinod Chavan',
    age: 62,
    sex: 'M',
    appointmentTime: '11:00',
    status: 'waiting',
    tokenNumber: 5,
    chiefComplaint: 'COPD review, breathlessness',
  },
  {
    id: 'q-6',
    patientId: 'pt-lakshmi',
    patientName: 'Lakshmi Naik',
    age: 38,
    sex: 'F',
    appointmentTime: '11:30',
    status: 'waiting',
    tokenNumber: 6,
    chiefComplaint: 'Headache & fatigue',
  },
  {
    id: 'q-7',
    patientId: 'pt-rohan',
    patientName: 'Rohan Bhosale',
    age: 48,
    sex: 'M',
    appointmentTime: '12:00',
    status: 'waiting',
    tokenNumber: 7,
    chiefComplaint: 'BP review',
  },
  {
    id: 'q-8',
    patientId: 'pt-suman',
    patientName: 'Suman Kulkarni',
    age: 28,
    sex: 'F',
    appointmentTime: '12:30',
    status: 'waiting',
    tokenNumber: 8,
    chiefComplaint: 'Antenatal check-up',
  },
];

// ─── Diagnosis options (common OPD) ─────────────────────────────

export const diagnosisOptions: DiagnosisOption[] = [
  { code: 'J06.9', display: 'Acute Upper Respiratory Infection', category: 'Respiratory' },
  { code: 'J02.9', display: 'Acute Pharyngitis', category: 'Respiratory' },
  { code: 'J20.9', display: 'Acute Bronchitis', category: 'Respiratory' },
  { code: 'R50.9', display: 'Fever, Unspecified', category: 'General' },
  { code: 'K30', display: 'Functional Dyspepsia', category: 'GI' },
  { code: 'K29.7', display: 'Gastritis, Unspecified', category: 'GI' },
  { code: 'N39.0', display: 'Urinary Tract Infection', category: 'Genitourinary' },
  { code: 'M54.5', display: 'Low Back Pain', category: 'Musculoskeletal' },
  { code: 'G43.9', display: 'Migraine, Unspecified', category: 'Neurological' },
  { code: 'J45.9', display: 'Asthma, Unspecified', category: 'Respiratory' },
  { code: 'E11.9', display: 'Type 2 Diabetes Mellitus', category: 'Endocrine' },
  { code: 'I10', display: 'Essential Hypertension', category: 'Cardiovascular' },
  { code: 'L30.9', display: 'Dermatitis, Unspecified', category: 'Dermatology' },
  { code: 'H10.9', display: 'Conjunctivitis, Unspecified', category: 'Ophthalmology' },
  { code: 'B34.9', display: 'Viral Infection, Unspecified', category: 'Infectious' },
];

// ─── Investigation options ──────────────────────────────────────

export const investigationOptions: InvestigationOption[] = [
  { code: 'CBC', display: 'Complete Blood Count', category: 'Haematology' },
  { code: 'RBS', display: 'Random Blood Sugar', category: 'Biochemistry' },
  { code: 'FBS', display: 'Fasting Blood Sugar', category: 'Biochemistry' },
  { code: 'HBA1C', display: 'HbA1c', category: 'Biochemistry' },
  { code: 'LFT', display: 'Liver Function Test', category: 'Biochemistry' },
  { code: 'KFT', display: 'Kidney Function Test', category: 'Biochemistry' },
  { code: 'LIPID', display: 'Lipid Profile', category: 'Biochemistry' },
  { code: 'TFT', display: 'Thyroid Function Test', category: 'Biochemistry' },
  { code: 'URINE-R', display: 'Urine Routine & Microscopy', category: 'Pathology' },
  { code: 'ECG', display: 'ECG (12-lead)', category: 'Cardiology' },
  { code: 'XRAY-CHEST', display: 'Chest X-Ray PA', category: 'Radiology' },
  { code: 'USG-ABD', display: 'USG Abdomen', category: 'Radiology' },
  { code: 'WIDAL', display: 'Widal Test', category: 'Serology' },
  { code: 'CRP', display: 'C-Reactive Protein', category: 'Biochemistry' },
  { code: 'ESR', display: 'ESR', category: 'Haematology' },
];

// ─── Follow-up options ──────────────────────────────────────────

export const followUpOptions: FollowUpOption[] = [
  { label: '3 days', days: 3 },
  { label: '1 week', days: 7 },
  { label: '2 weeks', days: 14 },
  { label: '1 month', days: 30 },
  { label: '3 months', days: 90 },
  { label: 'SOS / As needed', days: 0 },
];

// ─── AI Draft (for review screen — mock) ────────────────────────

export const aiDrafts: Record<string, AIDraft> = {
  'pt-meera': {
    patientId: 'pt-meera',
    modelVersion: 'scribe-v0.3.2-indic',
    timestamp: new Date().toISOString(),
    fields: [
      {
        id: 'draft-1',
        category: 'diagnosis',
        label: 'Diagnosis',
        content: 'Type 2 Diabetes Mellitus (E11.9) — stable, continue current regimen',
        confidence: 'high',
        verified: false,
      },
      {
        id: 'draft-2',
        category: 'diagnosis',
        label: 'Diagnosis',
        content: 'Essential Hypertension (I10) — BP 138/88, slightly above target',
        confidence: 'high',
        verified: false,
      },
      {
        id: 'draft-3',
        category: 'medication',
        label: 'Continue Medication',
        content: 'Glycomet GP 2 (Metformin + Glimepiride) 500mg/2mg BD — no change',
        confidence: 'high',
        verified: false,
      },
      {
        id: 'draft-4',
        category: 'medication',
        label: 'Continue Medication',
        content: 'Telma 40 (Telmisartan) 40mg OD — no change',
        confidence: 'high',
        verified: false,
      },
      {
        id: 'draft-5',
        category: 'medication',
        label: 'New Medication',
        content: 'Ecosprin 75 (Aspirin) 75mg OD after lunch — for cardiovascular prophylaxis',
        confidence: 'low',
        verified: false,
      },
      {
        id: 'draft-6',
        category: 'investigation',
        label: 'Investigations',
        content: 'HbA1c, Fasting Lipid Profile, Serum Creatinine',
        confidence: 'high',
        verified: false,
      },
      {
        id: 'draft-7',
        category: 'investigation',
        label: 'Investigation',
        content: 'Urine Microalbumin',
        confidence: 'low',
        verified: false,
      },
      {
        id: 'draft-8',
        category: 'instruction',
        label: 'Patient Instructions',
        content: 'Continue low-salt, low-sugar diet. Walk 30 min daily. Review in 3 months with reports.',
        confidence: 'high',
        verified: false,
      },
    ],
  },
};

// ─── Nursing Tasks ──────────────────────────────────────────────

const now = new Date();
const timeStr = (hoursFromNow: number): string => {
  const d = new Date(now.getTime() + hoursFromNow * 60 * 60 * 1000);
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
};

export const nursingTasks: NursingTask[] = [
  {
    id: 'task-1',
    patientId: 'pt-vinod',
    patientName: 'Vinod Chavan',
    ward: 'General Ward',
    type: 'medication',
    description: 'Nebulization with Duolin + Budecort',
    dueTime: timeStr(-0.5),
    status: 'overdue',
    priority: 'urgent',
    medication: { name: 'Duolin + Budecort', dose: '1 respule each', route: 'Nebulization' },
  },
  {
    id: 'task-2',
    patientId: 'pt-meera',
    patientName: 'Meera Deshpande',
    ward: 'OPD',
    type: 'vitals',
    description: 'Record pre-consultation vitals',
    dueTime: timeStr(0),
    status: 'pending',
    priority: 'routine',
  },
  {
    id: 'task-3',
    patientId: 'pt-arjun',
    patientName: 'Arjun Patil',
    ward: 'OPD',
    type: 'vitals',
    description: 'Record pre-consultation vitals',
    dueTime: timeStr(0.25),
    status: 'pending',
    priority: 'routine',
  },
  {
    id: 'task-4',
    patientId: 'pt-vinod',
    patientName: 'Vinod Chavan',
    ward: 'General Ward',
    type: 'medication',
    description: 'Deriphyllin Retard 150mg — oral',
    dueTime: timeStr(0.5),
    status: 'pending',
    priority: 'routine',
    medication: { name: 'Deriphyllin Retard', dose: '150mg', route: 'Oral' },
  },
  {
    id: 'task-5',
    patientId: 'pt-priya-s',
    patientName: 'Priya Sawant',
    ward: 'OPD',
    type: 'vitals',
    description: 'Record pre-consultation vitals — pediatric',
    dueTime: timeStr(0.5),
    status: 'pending',
    priority: 'routine',
  },
  {
    id: 'task-6',
    patientId: 'pt-vinod',
    patientName: 'Vinod Chavan',
    ward: 'General Ward',
    type: 'vitals',
    description: 'Record vitals — SpO2 monitoring (hourly)',
    dueTime: timeStr(1),
    status: 'pending',
    priority: 'urgent',
  },
  {
    id: 'task-7',
    patientId: 'pt-rohan',
    patientName: 'Rohan Bhosale',
    ward: 'OPD',
    type: 'vitals',
    description: 'Record pre-consultation vitals',
    dueTime: timeStr(1.5),
    status: 'pending',
    priority: 'routine',
  },
  {
    id: 'task-8',
    patientId: 'pt-vinod',
    patientName: 'Vinod Chavan',
    ward: 'General Ward',
    type: 'medication',
    description: 'Nebulization with Duolin + Budecort',
    dueTime: timeStr(3.5),
    status: 'pending',
    priority: 'urgent',
    medication: { name: 'Duolin + Budecort', dose: '1 respule each', route: 'Nebulization' },
  },
  {
    id: 'task-9',
    patientId: 'pt-suman',
    patientName: 'Suman Kulkarni',
    ward: 'OPD',
    type: 'vitals',
    description: 'Record pre-consultation vitals — antenatal',
    dueTime: timeStr(2),
    status: 'pending',
    priority: 'routine',
  },
];

// ─── Common chief complaints (for tap-based selection) ──────────

export const chiefComplaints: string[] = [
  'Fever',
  'Cough & Cold',
  'Headache',
  'Body Ache',
  'Abdominal Pain',
  'Loose Motions',
  'Vomiting',
  'Breathlessness',
  'Chest Pain',
  'Joint Pain',
  'Back Pain',
  'Skin Rash',
  'Sore Throat',
  'Burning Urination',
  'Follow-up Visit',
  'Routine Check-up',
];

// ─── Helper: find patient by ID ─────────────────────────────────

export function getPatientById(id: string): Patient | undefined {
  return patients.find((p) => p.id === id);
}

export function getQueueForDoctor(): QueueEntry[] {
  return todaysQueue;
}

export function getDraftForPatient(patientId: string): AIDraft | undefined {
  return aiDrafts[patientId];
}

export function getTasksForNurse(): NursingTask[] {
  return nursingTasks.sort((a, b) => {
    const priorityOrder = { stat: 0, urgent: 1, routine: 2 };
    const statusOrder = { overdue: 0, pending: 1, completed: 2 };
    const statusDiff = statusOrder[a.status] - statusOrder[b.status];
    if (statusDiff !== 0) return statusDiff;
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}
