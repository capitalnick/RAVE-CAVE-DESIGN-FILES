import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type SwitchState = 'On' | 'Off' | 'Disabled';

export interface SwitchProps extends React.HTMLAttributes<HTMLButtonElement> {
  variant?: SwitchState;
  label?: string;
  onToggle?: (isOn: boolean) => void;
}

export const Switch: React.FC<SwitchProps> = ({
  variant = 'Off',
  label,
  onToggle,
  className,
  ...props
}) => {
  const isOn = variant === 'On';
  const isDisabled = variant === 'Disabled';

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-disabled={isDisabled}
        disabled={isDisabled}
        onClick={() => !isDisabled && onToggle?.(!isOn)}
        className={cn(
          "relative w-[44px] h-[24px] rounded-full transition-colors duration-200 cursor-pointer",
          !isOn && !isDisabled && "bg-[var(--rc-switch-track-off)]",
          isOn && "bg-[var(--rc-accent-pink)]",
          isDisabled && "bg-[var(--rc-switch-track-disabled)] cursor-not-allowed"
        )}
        {...props}
      >
        <div
          className={cn(
            "absolute top-1 left-1 w-4 h-4 rounded-full transition-transform duration-200 shadow-sm",
            !isDisabled ? "bg-[var(--rc-switch-thumb)]" : "bg-[var(--rc-switch-thumb-disabled)]",
            isOn && "translate-x-5"
          )}
        />
      </button>
      {label && (
        <span className={cn("text-[15px] font-['Instrument_Sans']", isDisabled ? "text-[var(--rc-disabled-text)]" : "text-[var(--rc-ink-primary)]")}>
          {label}
        </span>
      )}
    </div>
  );
};
