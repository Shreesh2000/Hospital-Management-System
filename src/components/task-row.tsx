'use client';

import { Check, Clock, Pill, Activity } from 'lucide-react';
import type { NursingTask } from '@/lib/mock-data';

interface TaskRowProps {
  task: NursingTask;
  onComplete: (id: string) => void;
}

/**
 * A single nursing task row — shift-scoped, completion-oriented.
 *
 * Sorted by urgency of time. Overdue items use --caution, NOT --alert,
 * unless tied to a genuinely critical medication window (STAT priority).
 *
 * Higher information density than OPD screens — this is a working list,
 * not a calm consultation moment.
 */
export default function TaskRow({ task, onComplete }: TaskRowProps) {
  const isCompleted = task.status === 'completed';
  const isOverdue = task.status === 'overdue';
  const isStat = task.priority === 'stat';
  const TypeIcon = task.type === 'medication' ? Pill : Activity;

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3 rounded-lg
        transition-colors duration-200
        ${isCompleted ? 'opacity-50' : ''}
        ${isOverdue && isStat ? 'bg-alert-muted border border-alert/20' : ''}
        ${isOverdue && !isStat ? 'bg-caution-muted border border-caution/20' : ''}
        ${!isOverdue && !isCompleted ? 'bg-surface border border-line' : ''}
        ${isCompleted ? 'bg-surface/50 border border-line/50' : ''}
      `}
    >
      {/* Task type icon */}
      <TypeIcon
        className={`w-5 h-5 shrink-0 ${
          isOverdue && isStat
            ? 'text-alert'
            : isOverdue
              ? 'text-caution'
              : 'text-whisper'
        }`}
      />

      {/* Task details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-ink truncate">
            {task.patientName}
          </p>
          {task.priority === 'urgent' && (
            <span className="badge badge-caution text-xs py-0.5">urgent</span>
          )}
          {isStat && (
            <span className="badge badge-alert text-xs py-0.5">STAT</span>
          )}
        </div>
        <p className="text-sm text-whisper truncate">{task.description}</p>
        {task.medication && (
          <p className="text-xs text-whisper mt-0.5 font-mono">
            {task.medication.name} · {task.medication.dose} · {task.medication.route}
          </p>
        )}
      </div>

      {/* Due time */}
      <div className="flex items-center gap-1.5 shrink-0">
        <Clock className="w-3.5 h-3.5 text-whisper" />
        <span
          className={`font-mono text-sm ${
            isOverdue && isStat
              ? 'text-alert font-medium'
              : isOverdue
                ? 'text-caution font-medium'
                : 'text-whisper'
          }`}
        >
          {task.dueTime}
        </span>
      </div>

      {/* Complete action */}
      <button
        type="button"
        onClick={() => onComplete(task.id)}
        disabled={isCompleted}
        className={`
          w-10 h-10 rounded-lg flex items-center justify-center shrink-0
          transition-colors duration-150 min-target
          ${
            isCompleted
              ? 'bg-confirm/20 text-confirm cursor-default'
              : 'bg-canvas border border-line hover:bg-confirm/10 hover:border-confirm/30 text-whisper hover:text-confirm'
          }
        `}
        aria-label={isCompleted ? 'Completed' : `Mark ${task.description} as done`}
      >
        <Check className="w-5 h-5" strokeWidth={isCompleted ? 3 : 2} />
      </button>
    </div>
  );
}
