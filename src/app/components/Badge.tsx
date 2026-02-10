import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type BadgeType = 'Rating' | 'Confidence' | 'Count' | 'Status' | 'Maturity';
export type BadgeTone = 'Neutral' | 'Accent' | 'Success' | 'Warning' | 'Error';
export type MaturityValue = 'Drink Now' | 'Hold' | 'Past Peak';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  typeVariant?: BadgeType;
  tone?: BadgeTone;
  maturity?: MaturityValue;
  label: string | number;
}

export const Badge: React.FC<BadgeProps> = ({
  typeVariant = 'Status',
  tone = 'Neutral',
  maturity,
  label,
  className,
  ...props
}) => {
  const isCount = typeVariant === 'Count';
  const isRating = typeVariant === 'Rating';
  const isMaturity = typeVariant === 'Maturity';

  // Maturity badges use dedicated tokens
  if (isMaturity && maturity) {
    const maturityStyles = {
      'Drink Now': "bg-[var(--rc-maturity-drink-now-bg)] text-[var(--rc-maturity-drink-now-text)]",
      'Hold': "bg-[var(--rc-maturity-hold-bg)] text-[var(--rc-maturity-hold-text)]",
      'Past Peak': "bg-[var(--rc-maturity-past-peak-bg)] text-[var(--rc-maturity-past-peak-text)]",
    };

    return (
      <span
        className={cn(
          "inline-flex items-center justify-center px-2 py-0.5 rounded-md font-['Space_Mono'] text-[11px] font-bold uppercase tracking-wider",
          "h-[24px]",
          maturityStyles[maturity],
          className
        )}
        {...props}
      >
        {label}
      </span>
    );
  }

  // Rating badges use Satoshi Black + dark bg
  if (isRating) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center px-2 py-0.5 rounded-md font-['Satoshi'] text-[13px] font-black uppercase tracking-wider",
          "h-[28px]",
          "bg-[var(--rc-badge-rating-bg)] text-[var(--rc-badge-rating-text)]",
          className
        )}
        {...props}
      >
        {label}
      </span>
    );
  }

  const toneStyles = {
    Neutral: "bg-[var(--rc-badge-neutral-bg)] text-[var(--rc-badge-neutral-text)]",
    Accent: "bg-[var(--rc-badge-accent-bg)] text-[var(--rc-badge-accent-text)]",
    Success: "bg-[var(--rc-badge-success-bg)] text-[var(--rc-badge-success-text)]",
    Warning: "bg-[var(--rc-badge-warning-bg)] text-[var(--rc-badge-warning-text)]",
    Error: "bg-[var(--rc-badge-error-bg)] text-[var(--rc-badge-error-text)]",
  };

  const displayLabel = isCount && typeof label === 'number' && label > 99 ? '99+' : label;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-2 py-0.5 rounded-md text-[12px] font-bold font-['Space_Mono'] uppercase tracking-wider",
        toneStyles[tone],
        isCount && "rounded-full min-w-[22px] px-1.5",
        className
      )}
      {...props}
    >
      {displayLabel}
    </span>
  );
};
