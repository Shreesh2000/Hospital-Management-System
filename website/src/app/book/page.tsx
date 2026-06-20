'use client';

import { useState } from 'react';
import { CheckCircle2, ArrowRight, CalendarDays, User, Phone, Building2 } from 'lucide-react';
import Image from 'next/image';

export default function BookPage() {
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      const appointments = JSON.parse(localStorage.getItem('medflow_appointments') || '[]');
      appointments.push({ id: Date.now(), patient: 'New Online Booking', time: '14:00', status: 'Pending' });
      localStorage.setItem('medflow_appointments', JSON.stringify(appointments));
    }
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-confirm/10 border border-confirm/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-confirm" />
          </div>
          <h1 className="text-3xl font-display font-bold text-ink mb-3">Appointment Requested!</h1>
          <p className="text-whisper mb-8">Your appointment request has been sent. Our staff will confirm your exact slot shortly via SMS/call.</p>
          <button
            onClick={() => setBooked(false)}
            className="px-6 py-3 bg-surface border border-line rounded-xl font-bold text-ink hover:border-signal transition-colors"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-stretch">
      {/* Left panel — image */}
      <div className="hidden lg:block relative w-1/2">
        <Image src="/hospital_icu.png" alt="MedFlow Clinic" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(6,32,40,0.7)] via-[rgba(6,32,40,0.5)] to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
          <h2 className="text-3xl font-display font-bold mb-3">Skip the Wait.</h2>
          <p className="text-white/75 text-lg leading-relaxed mb-8">Book your appointment online and walk in at your scheduled time.</p>
          <div className="space-y-3">
            {['Same-day appointments available', 'Digital prescription on request', 'Insurance accepted'].map((t) => (
              <div key={t} className="flex items-center gap-3 text-sm font-medium">
                <div className="w-5 h-5 rounded-full bg-signal/30 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-signal" />
                </div>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-lg">
          <div className="mb-10">
            <p className="text-signal font-bold text-sm uppercase tracking-widest mb-2">Online Booking</p>
            <h1 className="text-4xl font-display font-bold text-ink mb-2">Book an Appointment</h1>
            <p className="text-whisper">Fill in your details and we'll confirm your slot.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-ink mb-2 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-whisper" /> First Name
                </label>
                <input
                  required type="text"
                  className="w-full px-4 py-3 rounded-xl border border-line focus:border-signal outline-none transition-all bg-white/60 backdrop-blur-sm text-ink placeholder:text-whisper/60 focus:shadow-[0_0_0_3px_rgba(13,148,136,0.12)]"
                  placeholder="Anjali"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-ink mb-2">Last Name</label>
                <input
                  required type="text"
                  className="w-full px-4 py-3 rounded-xl border border-line focus:border-signal outline-none transition-all bg-white/60 backdrop-blur-sm text-ink placeholder:text-whisper/60 focus:shadow-[0_0_0_3px_rgba(13,148,136,0.12)]"
                  placeholder="Sharma"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-bold text-ink mb-2 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-whisper" /> Phone Number
              </label>
              <input
                required type="tel"
                className="w-full px-4 py-3 rounded-xl border border-line focus:border-signal outline-none transition-all bg-white/60 backdrop-blur-sm text-ink placeholder:text-whisper/60 focus:shadow-[0_0_0_3px_rgba(13,148,136,0.12)]"
                placeholder="+91 98000 00000"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-bold text-ink mb-2 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-whisper" /> Department
              </label>
              <select
                required
                className="w-full px-4 py-3 rounded-xl border border-line focus:border-signal outline-none transition-all bg-white/60 backdrop-blur-sm text-ink focus:shadow-[0_0_0_3px_rgba(13,148,136,0.12)]"
              >
                <option value="">Select a department...</option>
                <option value="general">General Medicine</option>
                <option value="pediatrics">Pediatrics</option>
                <option value="ortho">Orthopedics</option>
                <option value="gyno">Gynecology & OBG</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-bold text-ink mb-2 flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5 text-whisper" /> Preferred Date
              </label>
              <input
                required type="date"
                className="w-full px-4 py-3 rounded-xl border border-line focus:border-signal outline-none transition-all bg-white/60 backdrop-blur-sm text-ink focus:shadow-[0_0_0_3px_rgba(13,148,136,0.12)]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-signal text-white rounded-xl font-bold text-lg hover:bg-teal-600 transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-100 shadow-elevated"
            >
              Request Appointment <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-center text-xs text-whisper">
              We'll call or SMS to confirm your appointment within 2 hours.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
