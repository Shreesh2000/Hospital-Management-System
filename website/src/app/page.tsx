'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, HeartPulse, Activity, ShieldCheck, Clock, Phone, ChevronRight } from 'lucide-react';
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

/* ─── Animated Counter ──────────────────────────────────────────────────── */
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(v) { setValue(Math.floor(v)); },
    });
    return controls.stop;
  }, [isInView, target]);

  return <span ref={ref}>{value.toLocaleString()}{suffix}</span>;
}

/* ─── Fade-in on scroll helper ──────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Page ──────────────────────────────────────────────────────────────── */
export default function HomePage() {
  const facilities = [
    { title: 'Intensive Care Unit (ICU)', desc: '24/7 critical care with advanced ventilators and dedicated specialists.', img: '/hospital_icu.png', tag: 'Critical Care' },
    { title: 'Private Patient Wards', desc: 'Spacious, fully-equipped private rooms designed for comfort and swift recovery.', img: '/hospital_ward.png', tag: 'In-Patient' },
    { title: 'In-House Pharmacy', desc: 'On-site pharmacy with licensed pharmacists ensuring accurate, prompt dispensing.', img: '/hospital_pharmacy.png', tag: 'Pharmacy' },
    { title: 'Operation Theatres', desc: 'Modular OTs with laminar airflow, laparoscopic towers, and C-arm imaging.', img: '/hospital_ot.png', tag: 'Surgery' },
    { title: 'Diagnostic Laboratory', desc: 'Fully automated lab for haematology, biochemistry, and radiology with same-day results.', img: '/hospital_lab.png', tag: 'Diagnostics' },
    { title: 'Patient Reception', desc: 'Welcoming atrium with digital kiosks, helpdesk, and wheelchair accessibility.', img: '/hospital_lobby.png', tag: 'Reception' },
  ];

  const specialties = [
    { icon: HeartPulse, name: 'General Medicine', desc: 'Fever, diabetes, hypertension & chronic conditions' },
    { icon: Activity, name: 'Pediatrics', desc: 'Newborn to adolescent care & vaccinations' },
    { icon: ShieldCheck, name: 'Gynecology & OBG', desc: 'Antenatal care, PCOS & women\'s wellness' },
    { icon: Clock, name: 'Orthopedics', desc: 'Joint pain, fractures & sports injuries' },
  ];

  const testimonials = [
    { name: 'Meena Joshi', location: 'Shivaji Nagar, Pune', stars: 5, text: '"Dr. Anjali Sharma is outstanding. She listens carefully, explains everything clearly, and never rushes you. My entire family has been visiting MedFlow for 5 years."' },
    { name: 'Ramesh Bhosale', location: 'Deccan Gymkhana, Pune', stars: 5, text: '"Dr. Rajesh was phenomenal with my son — patient, thorough, and put him at ease instantly. The diagnosis was spot-on and he recovered quickly."' },
    { name: 'Sunita Pawar', location: 'Sadashiv Peth, Pune', stars: 5, text: '"Dr. Priya made my first gynecology appointment completely comfortable. Professional, empathetic, and knowledgeable. I recommend MedFlow to everyone."' },
  ];

  return (
    <div className="flex flex-col">

      {/* ─── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/hospital_lobby.png" alt="MedFlow Hospital Lobby" fill className="object-cover" priority />
          {/* Layered gradient — lighter top-centre, darker edges — keeps text readable but not pitch black */}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,32,40,0.25)] via-[rgba(6,32,40,0.38)] to-[rgba(6,32,40,0.52)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(6,32,40,0.15)] via-transparent to-[rgba(6,32,40,0.15)]" />
        </div>

        {/* Ambient blobs */}
        <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] rounded-full bg-signal/8 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-signal font-bold text-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
            Now Accepting New Patients
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 leading-[1.08]"
          >
            Your Family's Health,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-signal to-emerald-300">
              Our Priority.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10 font-medium leading-relaxed"
          >
            A trusted multi-specialty clinic delivering compassionate, expert care in General Medicine, Pediatrics, Gynecology & Orthopedics — all under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/book" className="px-8 py-4 bg-signal text-white rounded-xl text-lg font-bold hover:bg-teal-600 transition-all shadow-elevated flex items-center gap-2 w-full sm:w-auto justify-center hover:scale-105 active:scale-100 duration-200">
              Book Appointment <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/services" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/25 text-white rounded-xl text-lg font-bold hover:bg-white/20 transition-all w-full sm:w-auto text-center">
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/40 text-xs font-medium"
        >
          <span>Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
            <ChevronRight className="w-4 h-4 rotate-90" />
          </motion.div>
        </motion.div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="relative py-12 text-white overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(6,17,21,0.97) 0%, rgba(13,61,72,0.96) 60%, rgba(6,50,50,0.97) 100%)',
        }}
      >
        {/* Subtle inner light */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-signal/10 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: 15, suffix: '+', label: 'Years of Excellence' },
            { num: 10000, suffix: '+', label: 'Patients Served' },
            { num: 12, suffix: '', label: 'Expert Specialists' },
            { num: 50000, suffix: '+', label: 'Consultations / Year' },
          ].map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center py-4">
              <p className="text-4xl md:text-5xl font-display font-extrabold text-signal mb-2 tabular-nums">
                <Counter target={s.num} suffix={s.suffix} />
              </p>
              <p className="text-sm font-medium text-white/65 uppercase tracking-wide">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>



        {/* ─── FACILITIES ───────────────────────────────────────────────────── */}
        <section className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={stagger} className="text-center mb-16"
            >
              <motion.p variants={fadeUp} className="text-signal font-bold text-sm uppercase tracking-widest mb-3">World-Class Infrastructure</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold text-ink mb-4">Our Facilities</motion.h2>
              <motion.p variants={fadeUp} className="text-whisper max-w-2xl mx-auto text-lg">
                Modern medical infrastructure designed to deliver the highest standard of care — from emergency to recovery.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {facilities.map((f, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  className="group relative rounded-2xl overflow-hidden border border-line shadow-elevated hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                  style={{ background: 'rgba(255,255,255,0.52)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image src={f.img} alt={f.title} fill className="object-cover group-hover:scale-107 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                    <span className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-signal text-white shadow">
                      {f.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-ink mb-2">{f.title}</h3>
                    <p className="text-whisper text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

      {/* ─── SPECIALTIES ──────────────────────────────────────────────────── */}
      <section
        className="py-24 px-4 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(140deg, rgba(6,17,21,0.98) 0%, rgba(13,61,72,0.97) 60%, rgba(10,50,50,0.98) 100%)' }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-signal/8 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-emerald-500/5 blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-signal font-bold text-sm uppercase tracking-widest mb-3">What We Treat</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl font-display font-bold mb-6">Our Medical Specialties</motion.h2>
              <motion.p variants={fadeUp} className="text-white/65 mb-10 text-lg leading-relaxed">
                Experienced consultants delivering comprehensive care across key departments with empathy at the heart of everything we do.
              </motion.p>
              <div className="space-y-4">
                {specialties.map((sp, i) => (
                  <motion.div
                    key={i} variants={fadeUp} custom={i}
                    className="flex items-start gap-4 p-4 rounded-xl border border-white/10 hover:border-signal/40 transition-colors"
                    style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)' }}
                  >
                    <div className="w-11 h-11 rounded-xl bg-signal/20 flex items-center justify-center shrink-0">
                      <sp.icon className="w-5 h-5 text-signal" />
                    </div>
                    <div>
                      <p className="font-bold text-white">{sp.name}</p>
                      <p className="text-white/55 text-sm">{sp.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[480px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image src="/hospital_ot.png" alt="Operation Theatre" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,32,40,0.65)] to-transparent" />
              <div
                className="absolute bottom-6 left-6 right-6 p-5 rounded-xl border border-white/20"
                style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(16px)' }}
              >
                <p className="text-white font-bold mb-1">Advanced Surgical Suite</p>
                <p className="text-white/65 text-sm">Fully equipped modular OTs with cutting-edge laparoscopic towers</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FROM THE FOUNDER'S DESK (Hospital Owner) ───────────────────────── */}
      <section className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-transparent via-[rgba(13,148,136,0.01)] to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Owner Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-72 h-88 md:w-80 md:h-[420px] rounded-3xl overflow-hidden border border-line shadow-elevated p-3"
                style={{ background: 'rgba(255,255,255,0.45)', backdropFilter: 'blur(20px)' }}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
                  <Image 
                    src="/hospital_owner.png" 
                    alt="Dr. Vikram Malhotra - Managing Director & Founder" 
                    fill 
                    className="object-cover object-center scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white text-center">
                    <p className="font-display font-bold text-lg leading-tight">Dr. Vikram Malhotra</p>
                    <p className="text-xs text-white/80">Founder & Managing Director</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Vision Message */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <span className="text-signal font-bold text-sm uppercase tracking-widest mb-3">Leadership Vision</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-6">From the Founder's Desk</h2>
              <div className="space-y-4 text-whisper text-base leading-relaxed">
                <p>
                  "Welcome to MedFlow Clinic. Our journey began with a simple yet profound vision: to build a healthcare destination where clinical excellence meets human warmth. We recognize that healthcare is not just about treating illnesses, but about nurturing relationships and supporting families."
                </p>
                <p>
                  "Every department and facility at MedFlow has been meticulously planned to offer our patients the safest, most comfortable, and effective recovery experience. We take pride in our team of compassionate doctors, nurses, and staff who are committed to upholding the highest standards of professional ethics and patient care."
                </p>
                <p>
                  "Whether you are visiting us for a routine consultation or critical medical attention, your health is our sole priority. Thank you for placing your trust in us. We promise to continue working tirelessly to keep our community healthy, active, and thriving."
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="border-l-2 border-signal pl-4">
                  <p className="text-ink font-bold text-lg font-display">Dr. Vikram Malhotra, MD</p>
                  <p className="text-xs text-whisper font-medium">Founder & Managing Director — MedFlow Clinic Group</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-28 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-signal font-bold text-sm uppercase tracking-widest mb-3">Patient Stories</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-display font-bold text-ink mb-4">What Our Patients Say</motion.h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i} variants={fadeUp} custom={i}
                className="p-8 rounded-2xl border border-line hover:-translate-y-1 transition-transform duration-300"
                style={{ background: 'rgba(255,255,255,0.50)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-caution text-caution" />
                  ))}
                </div>
                <p className="text-ink/75 text-sm leading-relaxed mb-6 italic">{t.text}</p>
                <div>
                  <p className="font-bold text-ink">{t.name}</p>
                  <p className="text-whisper text-xs">{t.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── DIVINE BLESSINGS (Lord Ganesha) - Themed ─────────────────────── */}
      <section className="py-24 px-4 relative overflow-hidden">
        {/* Blended teal aura matching the hospital theme */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-teal-500/10 blur-[130px]" />
          <div className="absolute top-0 right-1/4 w-64 h-64 rounded-full bg-slate-400/10 blur-[90px]" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-teal-300/10 blur-[80px]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
          >
            {/* Left: Lord Ganesha Image */}
            <motion.div variants={fadeUp} className="flex-shrink-0 flex flex-col items-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-teal-600/30 animate-spin" style={{ animationDuration: '30s' }} />
                <div className="absolute inset-3 rounded-full border border-teal-500/30" />
                <div className="absolute inset-5 rounded-full shadow-[0_0_40px_rgba(13,148,136,0.1)] bg-gradient-to-br from-teal-50/50 to-slate-100/50 border border-teal-200/50" />
                <div className="absolute inset-5 rounded-full overflow-hidden shadow-lg bg-white/40">
                  <Image
                    src="/lord_ganesha.png"
                    alt="Lord Ganesha - Divine Blessings"
                    fill
                    sizes="320px"
                    className="object-cover object-center"
                    style={{ filter: 'brightness(1.15) contrast(0.95) saturate(0.9) hue-rotate(-10deg)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/10 via-transparent to-transparent" />
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-teal-800 font-display font-bold text-base tracking-widest opacity-80">
                  ॥ श्री गणेशाय नमः ॥
                </p>
              </div>
            </motion.div>

            {/* Right: Text content */}
            <motion.div variants={fadeUp} className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50/80 border border-teal-200/60 text-teal-800 text-xs font-bold uppercase tracking-widest mb-5 shadow-sm backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                Auspicious Beginnings
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-5 leading-tight text-slate-800">
                Healing with
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-400">
                  Divine Grace &amp; Wellness
                </span>
              </h2>

              <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 font-medium">
                Following our sacred cultural tradition, we seek the blessings of <strong className="text-teal-900">Lord Ganesha</strong> — the remover of all obstacles, bestower of wisdom, and protector of wellbeing. At MedFlow Clinic, this divine energy guides our medical practice, bringing healing and hope to every patient.
              </p>

              <div className="inline-block p-5 rounded-2xl border border-teal-100/50 shadow-sm max-w-md text-left"
                style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(16px)' }}
              >
                <p className="text-teal-800 font-display font-bold text-sm tracking-wider mb-1 opacity-90">
                  ॥ श्री गणेशाय नमः ॥
                </p>
                <p className="text-slate-600 text-xs font-medium italic leading-relaxed">
                  &ldquo;Om Shri Ganeshaya Namah — May all path obstacles be removed and good health prevail for you and your family.&rdquo;
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mt-16 opacity-60">
            <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-teal-600/20" />
            <span className="text-teal-600/40 text-lg">✦</span>
            <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-teal-600/20" />
          </motion.div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/hospital_ward.png" alt="Patient Ward" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(6,32,40,0.95)] via-[rgba(13,61,72,0.88)] to-[rgba(13,61,72,0.55)]" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-3xl mx-auto text-center text-white"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Ready to visit us?</h2>
          <p className="text-white/70 text-lg mb-10">
            Book an appointment online or walk in during clinic hours. We're here for you, every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="px-8 py-4 bg-signal text-white rounded-xl font-bold text-lg hover:bg-teal-600 transition-all flex items-center gap-2 justify-center hover:scale-105 duration-200">
              Book Appointment <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:+919800000000" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl font-bold text-lg text-white hover:bg-white/20 transition-all flex items-center gap-2 justify-center">
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
