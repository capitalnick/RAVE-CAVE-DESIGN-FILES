import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type RadioState = 'Unselected' | 'Selected' | 'Disabled';
export type Platform = 'Mobile' | 'Desktop';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: RadioState;
  platform?: Platform;
  label?: string;
}

export const Radio: React.FC<RadioProps> = ({
  variant = 'Unselected',
  platform = 'Mobile',
  label,
  className,
  ...props
}) => {
  const isSelected = variant === 'Selected';
  const isDisabled = variant === 'Disabled';
  const isMobile = platform === 'Mobile';

  const outerSize = isMobile ? "w-[18px] h-[18px]" : "w-4 h-4";
  const innerSize = isMobile ? "w-[10px] h-[10px]" : "w-2 h-2";

  return (
    <label className={cn("inline-flex items-center gap-3 cursor-pointer select-none", isDisabled && "cursor-not-allowed")}>
      <div
        className={cn(
          "rounded-full border-[1.5px] flex items-center justify-center transition-all duration-150",
          outerSize,
          !isSelected && "bg-white border-[var(--rc-border-subtle)]",
          isSelected && "bg-white border-[var(--rc-accent-pink)]",
          isDisabled && "bg-[var(--rc-disabled-bg)] border-[var(--rc-disabled-border)]"
        )}
      >
        {isSelected && (
          <div className={cn("rounded-full bg-[var(--rc-accent-pink)]", innerSize, isDisabled && "bg-[var(--rc-disabled-text)]")} />
        )}
      </div>
      {label && (
        <span className={cn("text-[15px] font-['Instrument_Sans']", isDisabled ? "text-[var(--rc-disabled-text)]" : "text-[var(--rc-ink-primary)]")}>
          {label}
        </span>
      )}
    </label>
  );
};
