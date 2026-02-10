import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type RadioState = 'Unselected' | 'Selected' | 'Disabled';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: RadioState;
  label?: string;
}

export const Radio: React.FC<RadioProps> = ({
  variant = 'Unselected',
  label,
  className,
  ...props
}) => {
  const isSelected = variant === 'Selected';
  const isDisabled = variant === 'Disabled';

  return (
    <label className={cn("inline-flex items-center gap-3 cursor-pointer select-none", isDisabled && "cursor-not-allowed")}>
      <div 
        className={cn(
          "w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center transition-all duration-150",
          !isSelected && "bg-white border-[var(--rc-border-subtle)]",
          isSelected && "bg-white border-[var(--rc-accent-pink)]",
          isDisabled && "bg-[#F5F5F5] border-[#D4D4D4]"
        )}
      >
        {isSelected && (
          <div className={cn("w-2.5 h-2.5 rounded-full bg-[var(--rc-accent-pink)]", isDisabled && "bg-[#A3A3A3]")} />
        )}
      </div>
      {label && (
        <span className={cn("text-[15px] font-['Instrument_Sans']", isDisabled ? "text-[#A3A3A3]" : "text-[var(--rc-ink-primary)]")}>
          {label}
        </span>
      )}
    </label>
  );
};
