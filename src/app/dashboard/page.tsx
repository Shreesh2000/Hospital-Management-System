'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Search, Bell, ChevronDown, MoreVertical, Users } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { toast } from 'sonner';
import ThemeToggle from '@/components/theme-toggle';

// --- MOCK DATA ---
const kpiData1 = [{ v: 20 }, { v: 40 }, { v: 30 }, { v: 50 }, { v: 45 }, { v: 60 }, { v: 80 }];
const kpiData2 = [{ v: 80 }, { v: 60 }, { v: 45 }, { v: 50 }, { v: 30 }, { v: 40 }, { v: 20 }];
const admittanceData = [
  { name: 'Sun', v1: 750, v2: 500 },
  { name: 'Mon', v1: 300, v2: 600 },
  { name: 'Tue', v1: 500, v2: 300 },
  { name: 'Wed', v1: 500, v2: 800 },
  { name: 'Thu', v1: 700, v2: 300 },
  { name: 'Fri', v1: 700, v2: 480 },
  { name: 'Sat', v1: 900, v2: 650 },
];
const departmentData = [
  { name: 'Emergency', value: 354, color: '#10B981' },
  { name: 'Radiology', value: 158, color: '#6EE7B7' },
  { name: 'Cardiology', value: 143, color: '#34D399' },
  { name: 'Pediatrics', value: 54, color: '#A7F3D0' },
  { name: 'Other', value: 146, color: '#D1FAE5' },
];

const scheduleData = [
  { time: '09:30', name: 'A. Sharma', dept: 'Emergency', status: 'Confirmed', color: 'bg-confirm', initial: 'A' },
  { time: '10:15', name: 'R. Patel', dept: 'Department', status: 'Pending', color: 'bg-caution', initial: 'R' },
  { time: '11:00', name: 'L. Kim', dept: 'Radiology', status: 'Confirmed', color: 'bg-confirm', initial: 'L' },
];

const staffData = [
  { name: 'A. Sharma', dept: 'Emergency', status: 'Confirmed', room: 'Room' },
  { name: 'R. Patel', dept: 'Radiology', status: 'Confirmed', room: 'Room' },
  { name: 'A. Sharmat', dept: 'Department', status: 'Pending', room: 'Room' },
  { name: 'L. Kim', dept: 'Radiology', status: 'Pending', room: 'Room' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-dvh bg-canvas p-8 overflow-y-auto">
      
      {/* --- TOP HEADER --- */}
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">Hospital Overview</h1>
          <p className="text-whisper font-medium mt-1">Good Morning, Dr. Eleanor Vance!</p>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-surface rounded-lg border border-line text-sm font-medium text-ink shadow-sm">
            <Calendar className="w-4 h-4 text-whisper" />
            Oct 26, 2023
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-whisper absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-64 pl-9 pr-4 py-1.5 bg-surface rounded-lg border border-line text-sm focus:outline-none focus:border-signal transition-colors shadow-sm text-ink"
            />
          </div>

          <ThemeToggle />

          <button 
            onClick={() => toast.info('You have 3 new notifications.')}
            className="w-9 h-9 bg-surface rounded-full border border-line flex items-center justify-center relative hover:bg-canvas transition-colors shadow-sm"
          >
            <Bell className="w-4 h-4 text-whisper" />
            <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-alert rounded-full" />
          </button>

          <div 
            onClick={() => toast.success('Profile settings opened.')}
            className="flex items-center gap-3 pl-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-signal text-white flex items-center justify-center font-bold text-sm">EV</div>
            <div>
              <p className="text-sm font-bold text-ink leading-tight">Dr. Eleanor Vance</p>
              <p className="text-xs font-medium text-whisper">Administrator</p>
            </div>
            <ChevronDown className="w-4 h-4 text-whisper ml-1" />
          </div>
        </div>
      </header>

      {/* --- KPI CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        
        {/* Total Patients */}
        <div className="card">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <div className="w-7 h-7 rounded bg-signal-muted flex items-center justify-center text-signal">
                <Users className="w-3.5 h-3.5" />
              </div>
              Total Patients
            </div>
            <button onClick={() => toast.info('Opening detailed patient analytics.')}><MoreVertical className="w-4 h-4 text-whisper hover:text-ink transition-colors" /></button>
          </div>
          <div className="flex justify-between items-end px-1">
            <span className="text-[28px] font-bold font-display text-ink leading-none tracking-tight">5,842</span>
            <span className="text-[11px] font-bold text-confirm bg-confirm-muted px-1.5 py-0.5 rounded">+3.1% ↑</span>
          </div>
          <div className="h-10 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={kpiData1}>
                <Line type="monotone" dataKey="v" stroke="var(--confirm)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Active Beds */}
        <div className="card">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <div className="w-7 h-7 rounded bg-blue-100 flex items-center justify-center text-blue-600">
                <div className="w-3.5 h-3.5 border-2 border-current rounded-sm" />
              </div>
              Active Beds
            </div>
            <button onClick={() => toast.info('Opening bed management interface.')}><MoreVertical className="w-4 h-4 text-whisper hover:text-ink transition-colors" /></button>
          </div>
          <div className="flex items-baseline gap-1 mt-3 px-1">
            <span className="text-[28px] font-bold font-display text-ink leading-none tracking-tight">148</span>
            <span className="text-[14px] font-medium text-whisper">/210</span>
          </div>
          <p className="text-[11px] font-medium text-whisper mt-1.5 mb-2 px-1">70% Occupancy</p>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
            <div className="bg-signal h-1.5 rounded-full" style={{ width: '70%' }}></div>
          </div>
        </div>

        {/* Total Staff */}
        <div className="card">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <div className="w-7 h-7 rounded bg-signal-muted flex items-center justify-center text-signal">
                <Users className="w-3.5 h-3.5" />
              </div>
              Total Staff
            </div>
            <button onClick={() => toast.info('Opening staff directory.')}><MoreVertical className="w-4 h-4 text-whisper hover:text-ink transition-colors" /></button>
          </div>
          <div className="flex justify-between items-end px-1">
            <span className="text-[28px] font-bold font-display text-ink leading-none tracking-tight">315</span>
            <span className="text-[11px] font-bold text-confirm bg-confirm-muted px-1.5 py-0.5 rounded">+0.8% ↑</span>
          </div>
          <div className="h-10 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={kpiData2}>
                <Line type="monotone" dataKey="v" stroke="#3B82F6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Appointments */}
        <div className="card">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <div className="w-7 h-7 rounded bg-signal-muted flex items-center justify-center text-signal">
                <Calendar className="w-3.5 h-3.5" />
              </div>
              Daily Appointments
            </div>
            <button onClick={() => toast.info('Opening full calendar.')}><MoreVertical className="w-4 h-4 text-whisper hover:text-ink transition-colors" /></button>
          </div>
          <div className="mt-3 px-1">
            <span className="text-[28px] font-bold font-display text-ink leading-none tracking-tight">128</span>
          </div>
          <div className="h-10 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={kpiData1}>
                <Line type="monotone" dataKey="v" stroke="var(--signal)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* --- MIDDLE ROW --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Appointments Schedule */}
        <div className="card flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base font-bold font-display text-ink">Appointments Schedule</h2>
            <select 
              onChange={(e) => toast.success(`Filter changed to: ${e.target.value}`)}
              className="text-[12px] font-medium text-ink bg-transparent border border-line rounded-md px-2 py-1 focus:outline-none focus:border-signal"
            >
              <option>All Patients</option>
              <option>Confirmed Only</option>
            </select>
          </div>

          <div className="grid grid-cols-4 text-xs font-semibold text-whisper uppercase tracking-wider mb-4 px-2">
            <div>Patient</div>
            <div className="col-span-2 text-center">Department</div>
            <div className="text-right">Status</div>
          </div>

          <div className="space-y-2 relative flex-1">
            <div className="absolute left-10 top-2 bottom-2 w-px bg-line/50 z-0 hidden sm:block" />
            
            {scheduleData.map((app, i) => (
              <div 
                key={i} 
                onClick={() => toast.success(`Viewing consultation for ${app.name}`)}
                className="cursor-pointer relative z-10 flex flex-col sm:flex-row items-start sm:items-center py-2 px-1 hover:bg-canvas/30 rounded-lg transition-colors"
              >
                <div className="w-16 text-[11px] font-bold text-whisper">{app.time}</div>
                <div className="flex items-center gap-2.5 flex-1 min-w-[140px]">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold bg-slate-300">
                    {app.initial}
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-ink">{app.name}</p>
                    <p className="text-[10px] font-medium text-whisper sm:hidden">{app.time}</p>
                  </div>
                </div>
                <div className="flex-1 text-[13px] font-medium text-ink text-left sm:text-center mt-1 sm:mt-0">{app.dept}</div>
                <div className="w-24 text-right mt-1 sm:mt-0">
                  <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${app.status === 'Confirmed' ? 'bg-confirm-muted text-confirm' : 'bg-caution-muted text-caution'}`}>
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Admittance */}
        <div className="card flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base font-bold font-display text-ink">Patient Admittance</h2>
            <select className="text-[12px] font-medium text-ink bg-transparent border border-line rounded-md px-2 py-1 focus:outline-none focus:border-signal">
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={admittanceData} barSize={12} barGap={4}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--whisper)' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--whisper)' }} />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar dataKey="v1" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="v2" fill="var(--signal)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* --- BOTTOM ROW --- */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
        
        {/* Department Load */}
        <div className="card">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base font-bold font-display text-ink">Department Load</h2>
            <button><MoreVertical className="w-4 h-4 text-whisper" /></button>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="h-40 w-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={departmentData} innerRadius={40} outerRadius={70} paddingAngle={2} dataKey="value" stroke="none">
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 flex-1">
              {departmentData.map((dept, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dept.color }} />
                  <span className="text-sm font-semibold text-whisper">{dept.name} <span className="text-ink">({dept.value})</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Staff Availability */}
        <div className="card overflow-x-auto">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base font-bold font-display text-ink">Staff Availability</h2>
            <select className="text-[12px] font-medium text-ink bg-transparent border border-line rounded-md px-2 py-1 focus:outline-none focus:border-signal">
              <option>All Events</option>
            </select>
          </div>
          <table className="w-full text-left min-w-[400px]">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-2 text-[12px] font-bold text-whisper uppercase tracking-wider">Doctor Name</th>
                <th className="pb-2 text-[12px] font-bold text-whisper uppercase tracking-wider">Department</th>
                <th className="pb-2 text-[12px] font-bold text-whisper uppercase tracking-wider">Status</th>
                <th className="pb-2 text-[12px] font-bold text-whisper uppercase tracking-wider text-right">Room</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {staffData.map((staff, i) => (
                <tr key={i}>
                  <td className="py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-slate-300 flex items-center justify-center text-white text-[10px] font-bold">
                        {staff.name.charAt(0)}
                      </div>
                      <span className="text-[13px] font-bold text-ink">{staff.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5 text-[13px] font-semibold text-whisper">{staff.dept}</td>
                  <td className="py-2.5">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${staff.status === 'Confirmed' ? 'bg-confirm-muted text-confirm' : 'bg-caution-muted text-caution'}`}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-[13px] font-semibold text-whisper text-right">{staff.room}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
