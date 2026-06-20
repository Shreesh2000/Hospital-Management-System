'use client';

import { toast } from 'sonner';
import { BarChart, Search, Download } from 'lucide-react';
import ThemeToggle from '@/components/theme-toggle';

export default function ReportsPage() {
  return (
    <div className="p-8 pb-20 lg:pb-8 flex flex-col h-full overflow-y-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-ink tracking-tight">Analytics & Reports</h1>
          <p className="text-whisper font-medium mt-1">Deep insights into clinic performance and patient outcomes.</p>
        </div>

        <div className="flex items-center gap-5">
          <ThemeToggle />
          <button 
            onClick={() => toast.success('Generating custom PDF report...')}
            className="px-4 py-2 bg-signal text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-teal-600 transition-colors shadow-md"
          >
            <Download className="w-4 h-4" /> Generate Report
          </button>
        </div>
      </header>

      <div className="card flex-1 min-h-[500px] flex flex-col items-center justify-center border-dashed border-2">
        <BarChart className="w-16 h-16 text-whisper opacity-50 mb-4" />
        <h2 className="text-xl font-bold text-ink">Analytics Engine Ready</h2>
        <p className="text-sm text-whisper max-w-md text-center mt-2">
          Historical data is currently being aggregated. Advanced forecasting models will populate this dashboard soon.
        </p>
        <button 
          onClick={() => toast.info('Data aggregation is running in the background.')}
          className="mt-6 px-4 py-2 border border-line rounded-lg text-sm font-bold text-ink hover:bg-canvas transition-colors"
        >
          Check Aggregation Status
        </button>
      </div>
    </div>
  );
}
