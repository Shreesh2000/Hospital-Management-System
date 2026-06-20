'use client';

import { toast } from 'sonner';
import { Settings as SettingsIcon, Save, User, Bell, Shield } from 'lucide-react';
import ThemeToggle from '@/components/theme-toggle';

export default function SettingsPage() {
  return (
    <div className="p-8 pb-20 lg:pb-8 flex flex-col h-full overflow-y-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-ink tracking-tight">Settings</h1>
          <p className="text-whisper font-medium mt-1">Manage your clinic profile, preferences, and security.</p>
        </div>

        <div className="flex items-center gap-5">
          <ThemeToggle />
          <button 
            onClick={() => toast.success('Settings saved successfully!')}
            className="px-4 py-2 bg-signal text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-teal-600 transition-colors shadow-md"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="col-span-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-surface border border-line rounded-lg text-sm font-bold text-ink hover:bg-canvas transition-colors shadow-sm">
            <User className="w-4 h-4 text-signal" /> Profile Details
          </button>
          <button onClick={() => toast.info('Navigating to Notifications...')} className="w-full flex items-center gap-3 px-4 py-3 bg-transparent border border-transparent rounded-lg text-sm font-medium text-whisper hover:bg-canvas transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button onClick={() => toast.info('Navigating to Security...')} className="w-full flex items-center gap-3 px-4 py-3 bg-transparent border border-transparent rounded-lg text-sm font-medium text-whisper hover:bg-canvas transition-colors">
            <Shield className="w-4 h-4" /> Security
          </button>
        </div>

        {/* Settings Content */}
        <div className="col-span-1 md:col-span-3 card">
          <h2 className="text-lg font-bold text-ink mb-6 border-b border-line pb-4">Profile Information</h2>
          
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-whisper mb-1">First Name</label>
                <input type="text" defaultValue="Eleanor" className="w-full px-3 py-2 bg-canvas border border-line rounded-md text-sm text-ink focus:border-signal outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-whisper mb-1">Last Name</label>
                <input type="text" defaultValue="Vance" className="w-full px-3 py-2 bg-canvas border border-line rounded-md text-sm text-ink focus:border-signal outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-whisper mb-1">Email Address</label>
              <input type="email" defaultValue="eleanor.vance@medflow.clinic" className="w-full px-3 py-2 bg-canvas border border-line rounded-md text-sm text-ink focus:border-signal outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-whisper mb-1">Role / Title</label>
              <input type="text" defaultValue="Administrator & Chief Medical Officer" className="w-full px-3 py-2 bg-canvas border border-line rounded-md text-sm text-ink focus:border-signal outline-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
