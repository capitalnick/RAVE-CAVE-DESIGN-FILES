import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Check, Minus } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type CheckboxState = 'Unchecked' | 'Checked' | 'Indeterminate' | 'Disabled';
export type Platform = 'Mobile' | 'Desktop';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: CheckboxState;
  platform?: Platform;
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  variant = 'Unchecked',
  platform = 'Mobile',
  label,
  className,
  ...props
}) => {
  const isChecked = variant === 'Checked';
  const isIndeterminate = variant === 'Indeterminate';
  const isDisabled = variant === 'Disabled';
  const isMobile = platform === 'Mobile';

  const boxSize = isMobile ? "w-[18px] h-[18px]" : "w-4 h-4";
  const iconSize = isMobile ? "w-3 h-3" : "w-2.5 h-2.5";

  return (
    <label className={cn("inline-flex items-center gap-3 cursor-pointer select-none", isDisabled && "cursor-not-allowed")}>
      <div className="relative">
        <div
          className={cn(
            "border-[1.5px] rounded-[4px] flex items-center justify-center transition-colors duration-150",
            boxSize,
            variant === 'Unchecked' && "bg-white border-[var(--rc-border-subtle)]",
            (isChecked || isIndeterminate) && "bg-[var(--rc-accent-acid)] border-[var(--rc-accent-acid)]",
            isDisabled && "bg-[var(--rc-disabled-bg)] border-[var(--rc-disabled-border)]"
          )}
        >
          {isChecked && <Check className={cn(iconSize, "text-[var(--rc-ink-primary)] stroke-[3px]")} />}
          {isIndeterminate && <Minus className={cn(iconSize, "text-[var(--rc-ink-primary)] stroke-[4px]")} />}
        </div>
      </div>
      {label && (
        <span className={cn("text-[15px] font-['Instrument_Sans']", isDisabled ? "text-[var(--rc-disabled-text)]" : "text-[var(--rc-ink-primary)]")}>
          {label}
        </span>
      )}
    </label>
  );
};
