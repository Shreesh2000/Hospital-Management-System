'use client';

import Link from 'next/link';
import { Activity, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function PublicHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Doctors', href: '/doctors' },
    { name: 'Services', href: '/services' },
    { name: 'Timings & Location', href: '/timings' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ease-out ${
        scrolled
          ? 'px-4 py-3 md:px-8'
          : 'px-0 py-0'
      }`}
    >
      <div
        className={`mx-auto w-full transition-all duration-500 ease-out ${
          scrolled
            ? 'max-w-5xl rounded-2xl border border-line/40 shadow-elevated'
            : 'max-w-7xl border-b border-line/10'
        }`}
        style={{
          background: scrolled
            ? 'rgba(239, 244, 246, 0.82)'
            : 'rgba(239, 244, 246, 0.45)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
        }}
      >
        <div className={`px-4 sm:px-6 lg:px-8 transition-all duration-500 ${
          scrolled ? 'h-14 md:h-16' : 'h-[72px]'
        } flex justify-between items-center`}>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 hover:scale-102 transition-transform">
            <div className="w-9 h-9 rounded-xl bg-signal/15 flex items-center justify-center">
              <Activity className="w-5 h-5 text-signal animate-pulse" strokeWidth={2.5} />
            </div>
            <span className="text-ink font-display font-bold text-xl tracking-tight">
              MedFlow
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${
                  pathname === link.href
                    ? 'text-signal bg-signal/10 shadow-sm'
                    : 'text-whisper hover:text-ink hover:bg-black/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="http://localhost:3001/login"
              className="text-sm font-bold text-whisper hover:text-ink transition-colors"
            >
              Staff Login
            </Link>
            <Link
              href="/book"
              className="px-5 py-2 bg-signal text-white rounded-xl text-sm font-bold hover:bg-teal-600 transition-all shadow-md hover:shadow-elevated hover:scale-105 active:scale-100"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-ink hover:bg-black/5 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-line/60 px-4 py-4 space-y-1" style={{ background: 'rgba(239, 244, 246, 0.96)', backdropFilter: 'blur(20px)' }}>
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                pathname === link.href ? 'text-signal bg-signal/10' : 'text-ink hover:bg-black/5'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-line/50 flex flex-col gap-2">
            <Link href="http://localhost:3001/login" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-bold text-whisper">Staff Login</Link>
            <Link href="/book" onClick={() => setMenuOpen(false)} className="px-4 py-3 bg-signal text-white rounded-xl text-sm font-bold text-center">Book Appointment</Link>
          </div>
        </div>
      )}
    </header>
  );
}
