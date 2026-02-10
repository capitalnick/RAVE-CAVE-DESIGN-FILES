import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type ChipType = 'Filter' | 'Toggle' | 'WineType' | 'Maturity';
export type ChipState = 'Default' | 'Selected' | 'Disabled';

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ChipType;
  state?: ChipState;
  label: string;
  indicatorColor?: string;
}

export const Chip: React.FC<ChipProps> = ({
  variant = 'Filter',
  state = 'Default',
  label,
  indicatorColor,
  className,
  ...props
}) => {
  const isSelected = state === 'Selected';
  const isDisabled = state === 'Disabled';
  const hasIndicator = variant === 'WineType' || variant === 'Maturity';

  const baseStyles = "inline-flex items-center justify-center transition-all duration-150 ease-out select-none rounded-full cursor-pointer";
  
  const sizingStyles = "px-4 py-1.5 h-auto min-h-[32px]";
  
  const variantStyles = cn(
    "border text-[14px] font-medium font-['Instrument_Sans']",
    !isSelected && !isDisabled && "bg-white border-[var(--rc-border-subtle)] text-[var(--rc-ink-primary)] hover:bg-[var(--rc-surface-secondary)]",
    isSelected && "bg-[var(--rc-selection-bg)] border-[var(--rc-selection-border)] text-[var(--rc-selection-text)]",
    isDisabled && "bg-[#F5F5F5] border-[#E5E5E5] text-[#A3A3A3] cursor-not-allowed"
  );

  return (
    <div
      className={cn(baseStyles, sizingStyles, variantStyles, className)}
      {...props}
    >
      {hasIndicator && (
        <div className="mr-2 flex items-center justify-center w-2 h-2 rounded-full overflow-hidden">
          <div 
            className={cn("w-full h-full rounded-full", isDisabled ? "bg-[#D4D4D4]" : "")}
            style={!isDisabled ? { backgroundColor: indicatorColor || 'var(--rc-accent-pink)' } : {}}
          />
        </div>
      )}
      <span className="leading-none">{label}</span>
    </div>
  );
};
