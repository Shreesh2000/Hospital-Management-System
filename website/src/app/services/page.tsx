import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, HeartPulse, Baby, Users, Bone, FlaskConical, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: HeartPulse,
    title: 'General Medicine',
    desc: 'Fever, infections, diabetes, hypertension, thyroid disorders, and all common adult ailments managed with evidence-based care.',
    fee: '₹300',
    img: '/hospital_lobby.png',
    highlights: ['Blood Pressure Management', 'Diabetes Care', 'Thyroid Disorders', 'Respiratory Infections'],
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    desc: 'Child health from newborn to adolescence — vaccinations, growth monitoring, illness treatment, and developmental assessments.',
    fee: '₹400',
    img: '/hospital_ward.png',
    highlights: ['Newborn Care', 'Vaccination Schedules', 'Growth Monitoring', 'Adolescent Health'],
  },
  {
    icon: Users,
    title: 'Gynecology & OBG',
    desc: 'Antenatal care, PCOS, menstrual disorders, high-risk pregnancy management, and comprehensive women\'s wellness.',
    fee: '₹500',
    img: '/hospital_icu.png',
    highlights: ['Antenatal Care', 'PCOS Treatment', 'Menstrual Disorders', 'High-Risk Pregnancy'],
  },
  {
    icon: Bone,
    title: 'Orthopedics',
    desc: 'Joint pain, sports injuries, fractures, spine care, and physiotherapy guidance by expert orthopedic consultants.',
    fee: '₹500',
    img: '/hospital_ot.png',
    highlights: ['Joint Replacement', 'Sports Injuries', 'Fracture Management', 'Spine Care'],
  },
  {
    icon: FlaskConical,
    title: 'Diagnostics Lab',
    desc: 'In-house blood tests, ECG, X-Ray, ultrasound, and urine analysis with same-day results and home collection available.',
    fee: '₹100+',
    img: '/hospital_lab.png',
    highlights: ['Blood Panel', 'ECG & X-Ray', 'Ultrasound', 'Home Collection'],
  },
  {
    icon: ShieldCheck,
    title: 'Preventive Care',
    desc: 'Annual health packages, vaccinations, pre-marital check-ups, corporate health camps, and wellness screening programs.',
    fee: '₹999+',
    img: '/hospital_pharmacy.png',
    highlights: ['Annual Health Packages', 'Vaccination Drives', 'Corporate Health Camps', 'Wellness Screening'],
  },
];

export default function ServicesPage() {
  return (
    <div className="py-20 min-h-screen">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto px-4 mb-20">
        <p className="text-signal font-bold text-sm uppercase tracking-widest mb-3">What We Offer</p>
        <h1 className="text-5xl font-display font-bold text-ink mb-4">Our Services</h1>
        <p className="text-whisper text-lg">Comprehensive medical care across key specialties — everything your family needs in one trusted clinic.</p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="group rounded-2xl border border-line overflow-hidden hover:-translate-y-2 transition-all duration-500 shadow-elevated hover:shadow-2xl"
            style={{ background: 'rgba(255,255,255,0.4)', backdropFilter: 'blur(20px)' }}
          >
            {/* Image */}
            <div className="relative h-44 overflow-hidden">
              <Image src={s.img} alt={s.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-signal/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-signal" />
                </div>
                <span className="text-white font-bold text-sm">{s.title}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-whisper text-sm leading-relaxed mb-4">{s.desc}</p>
              <ul className="space-y-1.5 mb-6">
                {s.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs text-ink font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-line pt-4">
                <div>
                  <p className="text-xs text-whisper">Starting from</p>
                  <p className="text-signal font-display font-bold text-xl">{s.fee}</p>
                </div>
                <Link href="/book" className="flex items-center gap-1 text-sm font-bold text-signal hover:underline">
                  Book Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
