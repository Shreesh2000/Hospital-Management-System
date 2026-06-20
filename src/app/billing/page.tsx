'use client';

import { toast } from 'sonner';
import { Search, Receipt, Download, FileText } from 'lucide-react';
import ThemeToggle from '@/components/theme-toggle';

export default function BillingPage() {
  return (
    <div className="p-8 pb-20 lg:pb-8 flex flex-col h-full overflow-y-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-ink tracking-tight">Billing & Invoices</h1>
          <p className="text-whisper font-medium mt-1">Track payments, insurance claims, and outstanding invoices.</p>
        </div>

        <div className="flex items-center gap-5">
          <ThemeToggle />
          <button 
            onClick={() => toast.success('Exporting financial report as CSV...')}
            className="px-4 py-2 bg-surface border border-line text-ink rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-canvas transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" /> Export
          </button>
          <button 
            onClick={() => toast.success('Invoice creation started')}
            className="px-4 py-2 bg-signal text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-teal-600 transition-colors shadow-md"
          >
            Create Invoice
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <p className="text-[13px] font-semibold text-whisper mb-1">Total Revenue (MTD)</p>
          <p className="text-3xl font-bold font-display text-ink">$42,500</p>
        </div>
        <div className="card">
          <p className="text-[13px] font-semibold text-whisper mb-1">Pending Claims</p>
          <p className="text-3xl font-bold font-display text-ink text-caution">14</p>
        </div>
        <div className="card">
          <p className="text-[13px] font-semibold text-whisper mb-1">Overdue Invoices</p>
          <p className="text-3xl font-bold font-display text-ink text-alert">3</p>
        </div>
      </div>

      <div className="card flex-1 min-h-[300px] flex flex-col items-center justify-center">
        <Receipt className="w-16 h-16 text-whisper opacity-50 mb-4" />
        <h2 className="text-xl font-bold text-ink">All Invoices Paid</h2>
        <p className="text-sm text-whisper max-w-md text-center mt-2">
          There are currently no outstanding invoices requiring your immediate attention.
        </p>
      </div>
    </div>
  );
}
