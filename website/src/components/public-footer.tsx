import Link from 'next/link';
import { Activity, Phone, Mail, MapPin } from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer 
      className="py-16 text-white/80 border-t border-white/20 shadow-lg mt-auto"
      style={{ background: 'var(--sidebar)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-signal/20 flex items-center justify-center">
              <Activity className="w-6 h-6 text-signal" strokeWidth={2.5} />
            </div>
            <span className="text-white font-display font-bold text-2xl tracking-tight">
              MedFlow Clinic
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Your trusted neighbourhood multi-specialty clinic, delivering compassionate family care with modern intelligence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-6 font-display">Quick Links</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="/" className="hover:text-signal transition-colors">Home</Link></li>
            <li><Link href="/doctors" className="hover:text-signal transition-colors">Our Doctors</Link></li>
            <li><Link href="/services" className="hover:text-signal transition-colors">Services</Link></li>
            <li><Link href="/timings" className="hover:text-signal transition-colors">Timings & Location</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-bold mb-6 font-display">Specialties</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="/services" className="hover:text-signal transition-colors">General Medicine</Link></li>
            <li><Link href="/services" className="hover:text-signal transition-colors">Pediatrics</Link></li>
            <li><Link href="/services" className="hover:text-signal transition-colors">Gynecology & OBG</Link></li>
            <li><Link href="/services" className="hover:text-signal transition-colors">Orthopedics</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-bold mb-6 font-display">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-signal shrink-0" />
              <span className="font-mono">+91 98XXX XXXXX</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-signal shrink-0" />
              <span>contact@medflow.clinic</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-signal shrink-0" />
              <span>Shivaji Nagar, Pune,<br/>Maharashtra 411005</span>
            </li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/10 text-center text-sm font-medium flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} MedFlow Clinic. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
