import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type ChipType = 'Filter' | 'Toggle' | 'WineType' | 'Maturity';
export type ChipState = 'Default' | 'Selected' | 'Disabled';
export type MaturityValue = 'Drink Now' | 'Hold' | 'Past Peak';

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ChipType;
  state?: ChipState;
  label: string;
  maturity?: MaturityValue;
  indicatorColor?: string;
}

export const Chip: React.FC<ChipProps> = ({
  variant = 'Filter',
  state = 'Default',
  label,
  maturity,
  indicatorColor,
  className,
  ...props
}) => {
  const isSelected = state === 'Selected';
  const isDisabled = state === 'Disabled';
  const isMaturity = variant === 'Maturity';
  const hasIndicator = variant === 'WineType';

  const baseStyles = "inline-flex items-center justify-center transition-all duration-150 ease-out select-none rounded-full cursor-pointer";

  // Maturity chips: 24px height, no border, Space Mono
  if (isMaturity) {
    const maturityStyles = maturity && isSelected ? {
      'Drink Now': "bg-[var(--rc-maturity-drink-now-bg)] text-[var(--rc-maturity-drink-now-text)]",
      'Hold': "bg-[var(--rc-maturity-hold-bg)] text-[var(--rc-maturity-hold-text)]",
      'Past Peak': "bg-[var(--rc-maturity-past-peak-bg)] text-[var(--rc-maturity-past-peak-text)]",
    }[maturity] : undefined;

    return (
      <div
        className={cn(
          baseStyles,
          "px-3 py-1 h-auto min-h-[24px]",
          "font-['Space_Mono'] text-[12px] font-bold uppercase tracking-wider",
          !isSelected && !isDisabled && "bg-white text-[var(--rc-ink-primary)] hover:bg-[var(--rc-surface-secondary)]",
          isSelected && maturityStyles,
          isSelected && !maturityStyles && "bg-[var(--rc-selection-bg)] text-[var(--rc-selection-text)]",
          isDisabled && "bg-[var(--rc-disabled-bg)] text-[var(--rc-disabled-text)] cursor-not-allowed",
          className
        )}
        {...props}
      >
        <span className="leading-none">{label}</span>
      </div>
    );
  }

  // Filter / Toggle / WineType chips: 32px height, border, Space Mono
  const sizingStyles = "px-4 py-1.5 h-auto min-h-[32px]";

  const variantStyles = cn(
    "border font-['Space_Mono'] text-[12px] font-bold uppercase tracking-wider",
    !isSelected && !isDisabled && "bg-white border-[var(--rc-border-subtle)] text-[var(--rc-ink-primary)] hover:bg-[var(--rc-surface-secondary)]",
    isSelected && "bg-[var(--rc-selection-bg)] border-[var(--rc-selection-border)] text-[var(--rc-selection-text)]",
    isDisabled && "bg-[var(--rc-disabled-bg)] border-[var(--rc-disabled-border)] text-[var(--rc-disabled-text)] cursor-not-allowed"
  );

  return (
    <div
      className={cn(baseStyles, sizingStyles, variantStyles, className)}
      {...props}
    >
      {hasIndicator && (
        <div className="mr-2 flex items-center justify-center w-2 h-2 rounded-full overflow-hidden">
          <div
            className={cn("w-full h-full rounded-full", isDisabled ? "bg-[var(--rc-disabled-border)]" : "")}
            style={!isDisabled ? { backgroundColor: indicatorColor || 'var(--rc-accent-pink)' } : {}}
          />
        </div>
      )}
      <span className="leading-none">{label}</span>
    </div>
  );
};
