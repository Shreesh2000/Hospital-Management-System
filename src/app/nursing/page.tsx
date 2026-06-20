'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Sun, Moon, Pill, Activity, Clock } from 'lucide-react';
import TaskRow from '@/components/task-row';
import { getTasksForNurse } from '@/lib/mock-data';
import type { StaffMember, NursingTask } from '@/lib/mock-data';

/**
 * Screen 5 — Nursing Task List
 *
 * Shift-scoped, task-completion oriented.
 * Two groupings: medications due and vitals due.
 * Sorted by urgency of time, not alphabetically.
 * Higher information density than OPD screens — a working list.
 *
 * One-red-maximum rule:
 *   Overdue items → --caution (amber)
 *   STAT overdue → --alert (red) — the one allowed red per screen
 */
export default function NursingPage() {
  const router = useRouter();
  const [currentStaff, setCurrentStaff] = useState<StaffMember | null>(null);
  const [tasks, setTasks] = useState<NursingTask[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const stored = sessionStorage.getItem('currentStaff');
    if (stored) {
      setCurrentStaff(JSON.parse(stored) as StaffMember);
    } else {
      router.push('/login');
    }
    setTasks(getTasksForNurse());
  }, [router]);

  // Live clock
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60_000);
    return () => clearInterval(interval);
  }, []);

  const toggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem('currentStaff');
    router.push('/login');
  };

  const handleComplete = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status: 'completed' as const, completedAt: new Date().toISOString() }
          : t,
      ),
    );
  }, []);

  const medicationTasks = tasks.filter((t) => t.type === 'medication');
  const vitalsTasks = tasks.filter((t) => t.type === 'vitals');

  const pending = tasks.filter((t) => t.status !== 'completed').length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const overdue = tasks.filter((t) => t.status === 'overdue').length;

  const greeting = currentTime.getHours() < 12
    ? 'Good morning'
    : currentTime.getHours() < 17
      ? 'Good afternoon'
      : 'Good evening';

  if (!currentStaff) return null;

  return (
    <div className="min-h-dvh bg-canvas">
      {/* Top bar */}
      <header className="border-b border-line bg-canvas sticky top-0 z-20 px-5 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-medium">
              {greeting}, {currentStaff.name}
            </h1>
            <p className="text-sm text-whisper font-mono mt-0.5">
              {currentTime.toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
              {' · '}
              Shift:{' '}
              {currentTime.getHours() < 14 ? 'Morning (7AM – 2PM)' : 'Evening (2PM – 9PM)'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDark}
              className="w-10 h-10 rounded-lg flex items-center justify-center
                         hover:bg-surface transition-colors min-target"
              aria-label={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5 text-whisper" /> : <Moon className="w-5 h-5 text-whisper" />}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="w-10 h-10 rounded-lg flex items-center justify-center
                         hover:bg-surface transition-colors min-target"
              aria-label="Sign out"
            >
              <LogOut className="w-5 h-5 text-whisper" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-6">
        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="card flex items-center gap-3">
            <Clock className="w-5 h-5 text-whisper" />
            <div>
              <p className="font-mono text-2xl font-medium text-ink">{pending}</p>
              <p className="text-xs text-whisper">Pending</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <Activity className="w-5 h-5 text-caution" />
            <div>
              <p className="font-mono text-2xl font-medium text-caution">{overdue}</p>
              <p className="text-xs text-whisper">Overdue</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <Pill className="w-5 h-5 text-confirm" />
            <div>
              <p className="font-mono text-2xl font-medium text-confirm">{completed}</p>
              <p className="text-xs text-whisper">Completed</p>
            </div>
          </div>
        </div>

        {/* Medication tasks */}
        <section className="mb-8">
          <h2 className="font-display text-sm font-medium text-whisper mb-3 flex items-center gap-2">
            <Pill className="w-4 h-4" />
            Medications Due ({medicationTasks.filter((t) => t.status !== 'completed').length})
          </h2>
          {medicationTasks.length === 0 ? (
            <p className="text-sm text-whisper py-4">No medication tasks this shift</p>
          ) : (
            <div className="space-y-2">
              {medicationTasks.map((task) => (
                <TaskRow key={task.id} task={task} onComplete={handleComplete} />
              ))}
            </div>
          )}
        </section>

        {/* Vitals tasks */}
        <section>
          <h2 className="font-display text-sm font-medium text-whisper mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Vitals Due ({vitalsTasks.filter((t) => t.status !== 'completed').length})
          </h2>
          {vitalsTasks.length === 0 ? (
            <p className="text-sm text-whisper py-4">No vitals tasks this shift</p>
          ) : (
            <div className="space-y-2">
              {vitalsTasks.map((task) => (
                <TaskRow key={task.id} task={task} onComplete={handleComplete} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
