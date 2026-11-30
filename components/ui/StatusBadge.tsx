import React from 'react';
import type { BeerStatus } from '@/data/brewery';
import { cn } from '@/utils/cn';

const STATUS_STYLES: Record<
  BeerStatus,
  { container: string; dot: string }
> = {
  'On Tap': {
    container: 'bg-[#122419]/95 text-[#86EFAC] border-[#2C6B43]',
    dot: 'bg-[#4ADE80]',
  },
  'Small Batch': {
    container: 'bg-[#291E0F]/95 text-[#F8C46F] border-[#78541F]',
    dot: 'bg-brand-gold',
  },
  'In the Fermentor': {
    container: 'bg-[#291515]/95 text-[#FCA5A5] border-[#7D3131]',
    dot: 'bg-brand-red',
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: BeerStatus;
  className?: string;
}) {
  const styles = STATUS_STYLES[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide backdrop-blur-sm',
        styles.container,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn('h-1.5 w-1.5 rounded-full', styles.dot)}
      />
      {status}
    </span>
  );
}
