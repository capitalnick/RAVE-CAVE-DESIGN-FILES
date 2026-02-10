import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type BadgeType = 'Rating' | 'Confidence' | 'Count' | 'Status';
export type BadgeTone = 'Neutral' | 'Accent' | 'Success' | 'Warning' | 'Error';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  typeVariant?: BadgeType;
  tone?: BadgeTone;
  label: string | number;
}

export const Badge: React.FC<BadgeProps> = ({
  typeVariant = 'Status',
  tone = 'Neutral',
  label,
  className,
  ...props
}) => {
  const isCount = typeVariant === 'Count';
  
  const toneStyles = {
    Neutral: "bg-[#F3F4F6] text-[#4B5563]",
    Accent: "bg-[var(--rc-selection-bg)] text-[var(--rc-selection-text)]",
    Success: "bg-[#F0FDF4] text-[#166534]",
    Warning: "bg-[#FFFBEB] text-[#92400E]",
    Error: "bg-[#FEF2F2] text-[#991B1B]",
  };

  const displayLabel = isCount && typeof label === 'number' && label > 99 ? '99+' : label;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-2 py-0.5 rounded-md text-[12px] font-bold font-['Instrument_Sans'] uppercase tracking-wider",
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
