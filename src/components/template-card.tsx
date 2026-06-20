'use client';

import type { ReactNode } from 'react';

interface TemplateCardProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Modular tile used in the consultation grid.
 * Surface-colored card with 1px border — never shadow-based separation.
 * These are "tiles, not a form."
 */
export default function TemplateCard({ title, children, className = '' }: TemplateCardProps) {
  return (
    <div className={`card ${className}`}>
      <h3 className="font-display text-sm font-medium text-ink mb-3">
        {title}
      </h3>
      {children}
    </div>
  );
}
