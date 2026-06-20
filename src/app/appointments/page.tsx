'use client';

import { toast } from 'sonner';
import { Search, Calendar as CalendarIcon, Filter, Plus } from 'lucide-react';
import ThemeToggle from '@/components/theme-toggle';

export default function AppointmentsPage() {
  return (
    <div className="p-8 pb-20 lg:pb-8 flex flex-col h-full overflow-y-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-ink tracking-tight">Appointments</h1>
          <p className="text-whisper font-medium mt-1">Manage all upcoming and past consultations.</p>
        </div>

        <div className="flex items-center gap-5">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 text-whisper absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search appointments..." 
              className="w-64 pl-9 pr-4 py-1.5 bg-surface rounded-lg border border-line text-sm focus:outline-none focus:border-signal transition-colors shadow-sm text-ink"
            />
          </div>
          <ThemeToggle />
          <button 
            onClick={() => toast.success('New Appointment Modal opened!')}
            className="px-4 py-2 bg-signal text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-teal-600 transition-colors shadow-md"
          >
            <Plus className="w-4 h-4" /> Book Appointment
          </button>
        </div>
      </header>

      <div className="card flex-1 min-h-[500px] flex flex-col items-center justify-center border-dashed border-2">
        <CalendarIcon className="w-16 h-16 text-whisper opacity-50 mb-4" />
        <h2 className="text-xl font-bold text-ink">No Appointments Scheduled</h2>
        <p className="text-sm text-whisper max-w-md text-center mt-2">
          Your schedule for today is completely clear. Enjoy the peace or book a new patient consultation to get started.
        </p>
        <button 
          onClick={() => toast.success('Opening Calendar sync...')}
          className="mt-6 px-4 py-2 border border-line rounded-lg text-sm font-bold text-ink hover:bg-canvas transition-colors"
        >
          Sync with External Calendar
        </button>
      </div>
    </div>
  );
}
