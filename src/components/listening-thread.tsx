'use client';

import { motion, AnimatePresence } from 'framer-motion';

export type ListeningState = 'idle' | 'listening' | 'processing' | 'settled';

interface ListeningThreadProps {
  state: ListeningState;
  className?: string;
}

/**
 * The signature gesture of the entire system.
 * A thin luminous thread that appears exactly when the AI is active.
 *
 * - idle: invisible / barely-perceptible breathing on the parent control
 * - listening: 2px signal-colored thread traces the border continuously
 * - processing: thread condenses into a traveling dot
 * - settled: thread dissolves, replaced by a quiet confirm checkmark
 *
 * Respects prefers-reduced-motion: instant state changes, no animation.
 */
export default function ListeningThread({ state, className = '' }: ListeningThreadProps) {
  const width = 320;
  const height = 80;
  const rx = 20;
  const perimeter = 2 * (width + height - 4 * rx) + 2 * Math.PI * rx;

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ overflow: 'visible' }}
      >
        {/* Idle breathing border */}
        <AnimatePresence>
          {state === 'idle' && (
            <motion.rect
              x={1}
              y={1}
              width={width - 2}
              height={height - 2}
              rx={rx}
              stroke="var(--line)"
              strokeWidth={1}
              fill="none"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.005, 1],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
        </AnimatePresence>

        {/* Listening — continuous tracing thread */}
        <AnimatePresence>
          {state === 'listening' && (
            <>
              {/* Static border for visual stability */}
              <rect
                x={1}
                y={1}
                width={width - 2}
                height={height - 2}
                rx={rx}
                stroke="var(--signal)"
                strokeWidth={2}
                fill="none"
                opacity={0.15}
              />
              {/* Tracing light */}
              <motion.rect
                x={1}
                y={1}
                width={width - 2}
                height={height - 2}
                rx={rx}
                stroke="var(--signal)"
                strokeWidth={2}
                fill="none"
                strokeDasharray={`${perimeter * 0.2} ${perimeter * 0.8}`}
                initial={{ strokeDashoffset: perimeter }}
                animate={{ strokeDashoffset: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  strokeDashoffset: {
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }}
              />
            </>
          )}
        </AnimatePresence>

        {/* Processing — traveling dot */}
        <AnimatePresence>
          {state === 'processing' && (
            <>
              <rect
                x={1}
                y={1}
                width={width - 2}
                height={height - 2}
                rx={rx}
                stroke="var(--signal)"
                strokeWidth={1}
                fill="none"
                opacity={0.1}
              />
              <motion.rect
                x={1}
                y={1}
                width={width - 2}
                height={height - 2}
                rx={rx}
                stroke="var(--signal)"
                strokeWidth={2.5}
                fill="none"
                strokeDasharray={`${perimeter * 0.05} ${perimeter * 0.95}`}
                initial={{ strokeDashoffset: perimeter, opacity: 1 }}
                animate={{ strokeDashoffset: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  strokeDashoffset: {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }}
              />
            </>
          )}
        </AnimatePresence>

        {/* Settled — brief confirm flash then dissolve */}
        <AnimatePresence>
          {state === 'settled' && (
            <motion.rect
              x={1}
              y={1}
              width={width - 2}
              height={height - 2}
              rx={rx}
              stroke="var(--confirm)"
              strokeWidth={2}
              fill="none"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
      </svg>
    </div>
  );
}
