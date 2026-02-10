import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Check, Minus } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type CheckboxState = 'Unchecked' | 'Checked' | 'Indeterminate' | 'Disabled';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: CheckboxState;
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  variant = 'Unchecked',
  label,
  className,
  ...props
}) => {
  const isChecked = variant === 'Checked';
  const isIndeterminate = variant === 'Indeterminate';
  const isDisabled = variant === 'Disabled';

  return (
    <label className={cn("inline-flex items-center gap-3 cursor-pointer select-none", isDisabled && "cursor-not-allowed")}>
      <div className="relative">
        <div 
          className={cn(
            "w-5 h-5 border-[1.5px] rounded-[4px] flex items-center justify-center transition-colors duration-150",
            variant === 'Unchecked' && "bg-white border-[var(--rc-border-subtle)]",
            (isChecked || isIndeterminate) && "bg-[var(--rc-accent-pink)] border-[var(--rc-accent-pink)]",
            isDisabled && "bg-[#F5F5F5] border-[#D4D4D4]"
          )}
        >
          {isChecked && <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />}
          {isIndeterminate && <Minus className="w-3.5 h-3.5 text-white stroke-[4px]" />}
        </div>
      </div>
      {label && (
        <span className={cn("text-[15px] font-['Instrument_Sans']", isDisabled ? "text-[#A3A3A3]" : "text-[var(--rc-ink-primary)]")}>
          {label}
        </span>
      )}
    </label>
  );
};
