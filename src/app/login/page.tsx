'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import StaffAvatarRow from '@/components/staff-avatar-row';
import { staff } from '@/lib/mock-data';

const BANNERS = [
  '/login_banner_1_1781956863884.png',
  '/login_banner_2_1781956876421.png'
];

export default function LoginPage() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pin, setPin] = useState('');
  const [showAllStaff, setShowAllStaff] = useState(false);
  const [error, setError] = useState('');
  const [currentBanner, setCurrentBanner] = useState(0);

  const selectedMember = staff.find((s) => s.id === selectedId);

  // Auto-slide banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleQuickSelect = useCallback((id: string) => {
    setSelectedId(id);
    setPin('');
    setError('');
  }, []);

  const handlePinInput = useCallback((digit: string) => {
    if (pin.length >= 4) return;
    const newPin = pin + digit;
    setPin(newPin);
    setError('');

    if (newPin.length === 4 && selectedMember) {
      if (newPin === selectedMember.pin) {
        sessionStorage.setItem('currentStaff', JSON.stringify(selectedMember));
        router.push(selectedMember.role === 'doctor' ? '/dashboard' : '/nursing');
      } else {
        setError('Incorrect PIN');
        setTimeout(() => setPin(''), 300);
      }
    }
  }, [pin, selectedMember, router]);

  return (
    <main className="min-h-dvh flex bg-canvas overflow-hidden">
      
      {/* Left Pane: Image Slider */}
      <div className="hidden lg:block lg:w-1/2 relative bg-surface">
        {BANNERS.map((banner, idx) => (
          <div
            key={banner}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentBanner ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url(${banner})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        ))}
        <div className="absolute bottom-12 left-12 text-white z-10">
          <h2 className="text-3xl font-display font-bold mb-2">Modern Care, Simplified.</h2>
          <p className="text-white/80 max-w-md">The next-generation clinical interface built for speed, accuracy, and calm intelligence.</p>
          <div className="flex gap-2 mt-6">
            {BANNERS.map((_, idx) => (
              <div key={idx} className={`h-1 rounded-full transition-all duration-300 ${idx === currentBanner ? 'w-8 bg-white' : 'w-4 bg-white/40'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Right Pane: Glassmorphic Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <div className="w-full max-w-md z-10">
          
          <div className="text-center mb-10">
            <div className="w-12 h-12 rounded-xl bg-signal flex items-center justify-center mx-auto mb-4 shadow-elevated">
              <span className="text-white font-display font-bold text-xl">H</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-ink tracking-tight">
              Welcome back
            </h1>
            <p className="text-whisper mt-2 font-medium">Please select your profile to continue</p>
          </div>

          <div className="card border-0 bg-surface/60 shadow-elevated p-8">
            <StaffAvatarRow staff={staff} onSelect={handleQuickSelect} selectedId={selectedId ?? undefined} />

            <div className="flex items-center gap-3 my-8">
              <div className="flex-1 h-px bg-line" />
              <button onClick={() => setShowAllStaff(!showAllStaff)} className="text-xs font-semibold text-whisper hover:text-ink transition-colors flex items-center gap-1 uppercase tracking-wider">
                {showAllStaff ? 'Hide' : 'All Staff'}
                <ChevronDown className={`w-3 h-3 transition-transform ${showAllStaff ? 'rotate-180' : ''}`} />
              </button>
              <div className="flex-1 h-px bg-line" />
            </div>

            {showAllStaff && (
              <div className="mb-8 space-y-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                {staff.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => handleQuickSelect(member.id)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-left ${selectedId === member.id ? 'bg-signal/10 ring-1 ring-signal' : 'hover:bg-surface border border-transparent hover:border-line'}`}
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-sm" style={{ backgroundColor: member.avatarColor }}>
                      {member.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink">{member.name}</p>
                      <p className="text-xs font-medium text-whisper capitalize">{member.role} {member.specialty ? `· ${member.specialty}` : ''}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {selectedMember && (
              <div className="text-center animate-fade-in mt-6 pt-6 border-t border-line">
                <p className="text-sm font-medium text-whisper mb-6">Enter PIN for <span className="font-bold text-ink">{selectedMember.name}</span></p>

                <div className="flex items-center justify-center gap-4 mb-8">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={`w-3.5 h-3.5 rounded-full transition-all duration-200 ${i < pin.length ? 'bg-signal scale-110' : 'bg-line/50'} ${error && i < pin.length ? 'bg-caution' : ''}`} />
                  ))}
                </div>

                {error && <p className="text-sm font-semibold text-caution mb-4 animate-fade-in">{error}</p>}

                <div className="grid grid-cols-3 gap-3 max-w-[240px] mx-auto">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '←'].map((digit) => {
                    if (digit === '') return <div key="empty" />;
                    if (digit === '←') {
                      return (
                        <button key="backspace" onClick={() => setPin((p) => p.slice(0, -1))} className="h-14 rounded-xl bg-canvas text-whisper font-mono text-xl hover:bg-line/30 transition-colors font-medium border border-line/50 shadow-sm">
                          ←
                        </button>
                      );
                    }
                    return (
                      <button key={digit} onClick={() => handlePinInput(digit)} className="h-14 rounded-xl bg-canvas text-ink font-mono text-xl hover:bg-line/30 transition-colors font-semibold border border-line/50 shadow-sm active:scale-95">
                        {digit}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          
          <p className="text-center text-xs font-medium text-whisper mt-8">Powered by HMS Clinical · v0.1</p>
        </div>
      </div>
    </main>
  );
}
