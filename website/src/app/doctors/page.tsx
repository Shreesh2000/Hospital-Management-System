'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, ArrowRight, Award, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const GeneralMedicineIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 12h3l2-6 3 12 2-8 1 4h3" />
    <path d="M19 14.5a3.5 3.5 0 0 0 0-7c-1.5 0-3 1.5-3 1.5s-1.5-1.5-3-1.5a3.5 3.5 0 0 0 0 7l3 3.5 3-3.5z" />
  </svg>
);

const PediatricsIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M10 11.5c.6 1.8 1.4 3.5 1.5 5.5.1 1.6-.7 3-2 3.5-1.5.6-3.2 0-3.8-1.5-.7-1.8-.3-4 1.3-6.5C7.8 11.2 9 10 10 11.5z" />
    <circle cx="9" cy="8" r="1.2" />
    <circle cx="11.5" cy="8.2" r="1" />
    <circle cx="13.5" cy="9.2" r="0.9" />
    <circle cx="15.2" cy="11" r="0.8" />
    <circle cx="16.2" cy="13" r="0.8" />
  </svg>
);

const GynecologyIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2a5 5 0 0 0-5 5c0 3.2 2.5 5 5 7.5 2.5-2.5 5-4.3 5-7.5a5 5 0 0 0-5-5z" />
    <path d="M12 14v6M9 17h6" />
    <circle cx="12" cy="7" r="1.5" />
  </svg>
);

const OrthopedicsIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 3v4c0 1.5 1 2.5 2.5 3h3c1.5-.5 2.5-1.5 2.5-3V3" />
    <path d="M8 21v-4c0-1.5 1-2.5 2.5-3h3c1.5.5 2.5 1.5 2.5 3v4" />
    <circle cx="12" cy="12" r="2.5" />
    <line x1="6" y1="12" x2="9.5" y2="12" />
    <line x1="14.5" y1="12" x2="18" y2="12" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const departments = [
  {
    id: 'general',
    icon: GeneralMedicineIcon,
    name: 'General Medicine',
    tagline: 'Expert adult care for all common & chronic conditions',
    color: 'from-teal-500 to-emerald-600',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/20',
    text: 'text-teal-600',
    head: {
      name: 'Dr. Anjali Sharma',
      role: 'Head of General Medicine',
      edu: 'MBBS, MD (Internal Medicine) — AIIMS, New Delhi',
      exp: '12 Years',
      rating: 4.9,
      reviews: 312,
      img: '/dr_anjali.png',
      desc: 'Dr. Anjali brings over a decade of expertise in internal medicine, specializing in the management of diabetes, hypertension, thyroid disorders, and infectious diseases. Known for her patient-first approach and meticulous diagnosis.',
    },
    team: [
      { name: 'Dr. Meera Nair', role: 'Resident Physician', exp: '4 Yrs', img: '/dr_meera.png' },
      { name: 'Dr. Suresh Iyer', role: 'General Physician', exp: '6 Yrs', img: '/dr_suresh.png' },
    ],
  },
  {
    id: 'pediatrics',
    icon: PediatricsIcon,
    name: 'Pediatrics',
    tagline: 'Compassionate child health from newborn to adolescent',
    color: 'from-blue-500 to-cyan-600',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    text: 'text-blue-600',
    head: {
      name: 'Dr. Rajesh Kulkarni',
      role: 'Head of Pediatrics',
      edu: 'MBBS, MD (Paediatrics) — KEM Hospital, Mumbai',
      exp: '15 Years',
      rating: 4.8,
      reviews: 289,
      img: '/dr_rajesh.png',
      desc: 'Dr. Rajesh is one of Pune\'s most trusted pediatricians, with 15 years of experience in newborn care, childhood vaccinations, growth monitoring, and adolescent health. His gentle approach puts children (and parents) at ease immediately.',
    },
    team: [
      { name: 'Dr. Kavya Menon', role: 'Pediatric Resident', exp: '3 Yrs', img: '/dr_kavya.png' },
    ],
  },
  {
    id: 'gyno',
    icon: GynecologyIcon,
    name: 'Gynecology & OBG',
    tagline: 'Comprehensive women\'s health and maternity care',
    color: 'from-rose-500 to-pink-600',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    text: 'text-rose-600',
    head: {
      name: 'Dr. Priya Deshmukh',
      role: 'Head of Gynecology & OBG',
      edu: 'MBBS, MS (OBG) — Sassoon General Hospital, Pune',
      exp: '10 Years',
      rating: 4.9,
      reviews: 198,
      img: '/dr_priya.png',
      desc: 'Dr. Priya specializes in high-risk pregnancies, PCOS, laparoscopic surgery, and antenatal care. She is widely praised for creating a safe, comforting space for patients navigating complex women\'s health issues.',
    },
    team: [
      { name: 'Dr. Meera Nair', role: 'OBG Resident', exp: '3 Yrs', img: '/dr_meera.png' },
    ],
  },
  {
    id: 'ortho',
    icon: OrthopedicsIcon,
    name: 'Orthopedics',
    tagline: 'Advanced bone, joint and sports injury management',
    color: 'from-orange-500 to-amber-600',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    text: 'text-orange-600',
    head: {
      name: 'Dr. Amit Patel',
      role: 'Head of Orthopedics',
      edu: 'MBBS, MS (Orthopaedics) — Grant Medical College, Mumbai',
      exp: '8 Years',
      rating: 4.7,
      reviews: 156,
      img: '/dr_amit.png',
      desc: 'Dr. Amit is an orthopedic consultant specializing in joint replacement surgery, arthroscopic procedures, sports injuries, and complex fracture management. He combines surgical precision with a strong focus on physiotherapy-led recovery.',
    },
    team: [
      { name: 'Dr. Rahul Verma', role: 'Orthopedic Resident', exp: '4 Yrs', img: '/dr_rahul.png' },
      { name: 'Dr. Suresh Iyer', role: 'Sports Medicine', exp: '5 Yrs', img: '/dr_suresh.png' },
    ],
  },
];

export default function DoctorsPage() {
  return (
    <div className="min-h-screen">

      {/* ─── Hero Banner ────────────────────────────────────────────────────── */}
      <section className="relative py-24 px-4 text-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(6,17,21,0.97) 0%, rgba(13,61,72,0.96) 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-signal/10 blur-[80px] rounded-full" />
        </div>
        <motion.div initial="hidden" animate="visible" variants={stagger} className="relative z-10 max-w-3xl mx-auto">
          <motion.p variants={fadeUp} className="text-signal font-bold text-sm uppercase tracking-widest mb-3">Our Medical Team</motion.p>
          <motion.h1 variants={fadeUp} className="text-5xl font-display font-bold text-white mb-4">Meet Our Experts</motion.h1>
          <motion.p variants={fadeUp} className="text-white/65 text-lg">
            Experienced, compassionate doctors across every specialty — dedicated to delivering the best care for you and your family.
          </motion.p>
        </motion.div>
      </section>

      {/* ─── Departments ────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 py-20 space-y-24">
        {departments.map((dept, di) => (
          <motion.section
            key={dept.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            {/* Department label */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10">
              <div className={`w-12 h-12 rounded-2xl ${dept.bg} border ${dept.border} flex items-center justify-center`}>
                <dept.icon className={`w-6 h-6 ${dept.text}`} />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-ink">{dept.name}</h2>
                <p className="text-whisper text-sm">{dept.tagline}</p>
              </div>
            </motion.div>

            {/* Tree Org-Chart Layout */}
            <div className="flex flex-col items-center w-full">
              
              {/* Centered HOD Card */}
              <motion.div
                variants={fadeUp}
                className="relative rounded-2xl overflow-hidden border border-line shadow-elevated w-full max-w-4xl"
                style={{ background: 'rgba(255,255,255,0.50)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
              >
                <div className="flex flex-col md:flex-row">
                  {/* Photo */}
                  <div className="relative w-full md:w-80 h-72 md:h-auto shrink-0">
                    <Image
                      src={dept.head.img}
                      alt={dept.head.name}
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 hidden md:block" />
                    {/* HOD badge */}
                    <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${dept.color} text-white text-xs font-bold shadow-lg`}>
                      <Award className="w-3 h-3" /> Department Head
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex-1 text-left">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-display font-bold text-ink">{dept.head.name}</h3>
                        <p className={`font-bold text-sm ${dept.text} mb-1`}>{dept.head.role}</p>
                        <div className="flex items-center gap-1.5 text-xs text-whisper">
                          <GraduationCap className="w-3.5 h-3.5" />
                          {dept.head.edu}
                        </div>
                      </div>
                      <div className="flex flex-col items-start md:items-end gap-1">
                        <div className="flex items-center gap-1 text-caution">
                          {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-caution text-caution" />)}
                          <span className="text-sm font-bold text-ink ml-1">{dept.head.rating}</span>
                        </div>
                        <span className="text-xs text-whisper">{dept.head.reviews} patient reviews</span>
                      </div>
                    </div>

                    <p className="text-ink/70 text-sm leading-relaxed mb-6">{dept.head.desc}</p>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className={`px-4 py-2 rounded-xl ${dept.bg} ${dept.text} text-sm font-bold border ${dept.border}`}>
                        {dept.head.exp} Experience
                      </div>
                      <Link
                        href="/book"
                        className="flex items-center gap-2 px-5 py-2 bg-signal text-white rounded-xl text-sm font-bold hover:bg-teal-600 transition-all hover:scale-105 active:scale-100"
                      >
                        Book Consultation <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Org-Chart Connectors */}
              {dept.team.length > 0 && (
                <>
                  {/* Desktop tree branch lines */}
                  <div className="hidden md:flex flex-col items-center w-full my-4">
                    {/* Vertical trunk line */}
                    <div className="w-0.5 h-8 bg-gradient-to-b from-signal/70 to-signal/50" />
                    
                    {dept.team.length === 1 ? (
                      // Single junior doctor branch
                      <div className="w-0.5 h-8 bg-signal/50" />
                    ) : (
                      // Multiple junior doctors branch
                      <div className="relative w-full max-w-4xl">
                        {/* Horizontal line connecting HOD column center to outer junior columns */}
                        <div 
                          className="absolute top-0 h-0.5 bg-signal/50" 
                          style={{ 
                            left: `${100 / (dept.team.length * 2)}%`, 
                            right: `${100 / (dept.team.length * 2)}%` 
                          }} 
                        />
                        {/* Vertical drops at each junior doctor column */}
                        <div className="w-full flex justify-between">
                          {dept.team.map((_, i) => (
                            <div 
                              key={i} 
                              className="flex flex-col items-center" 
                              style={{ width: `${100 / dept.team.length}%` }}
                            >
                              <div className="w-0.5 h-8 bg-signal/50" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mobile vertical line connector */}
                  <div className="md:hidden flex flex-col items-center my-6">
                    <div className="w-0.5 h-10 border-l-2 border-dashed border-signal/30" />
                  </div>
                </>
              )}

              {/* Team Members — Vertical Portrait Cards */}
              {dept.team.length > 0 && (
                <motion.div 
                  variants={stagger} 
                  className={`grid gap-6 w-full justify-items-center ${
                    dept.team.length === 1 
                      ? 'grid-cols-1 max-w-md' 
                      : 'grid-cols-1 sm:grid-cols-2 max-w-4xl'
                  }`}
                >
                  {dept.team.map((doc, ti) => (
                    <motion.div
                      key={ti}
                      variants={fadeUp}
                      custom={ti}
                      className="flex flex-col items-center p-6 rounded-2xl border border-line hover:border-signal/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 w-full max-w-[300px]"
                      style={{ background: 'rgba(255,255,255,0.45)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
                    >
                      {/* Photo inside a beautiful circle border */}
                      <div className="relative w-28 h-28 rounded-full overflow-hidden mb-4 shadow-md border-4 border-white/90 shrink-0">
                        <Image src={doc.img} alt={doc.name} fill className="object-cover object-top" />
                      </div>
                      
                      {/* Doctor Info */}
                      <div className="text-center mb-5 flex-1 min-w-0">
                        <p className="font-display font-bold text-ink text-base truncate">{doc.name}</p>
                        <p className={`text-xs font-bold ${dept.text} mb-1`}>{doc.role}</p>
                        <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-black/5 text-whisper">
                          {doc.exp} Experience
                        </span>
                      </div>

                      {/* Call-to-action button */}
                      <Link 
                        href="/book" 
                        className={`w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 shadow-sm ${dept.bg} ${dept.text} border ${dept.border}`}
                      >
                        Book Consultation <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.section>
        ))}
      </div>

    </div>
  );
}
