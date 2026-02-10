import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type SwitchState = 'On' | 'Off' | 'Disabled';

export interface SwitchProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SwitchState;
  label?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  variant = 'Off',
  label,
  className,
  ...props
}) => {
  const isOn = variant === 'On';
  const isDisabled = variant === 'Disabled';

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div 
        className={cn(
          "relative w-[44px] h-[24px] rounded-full transition-colors duration-200 cursor-pointer",
          !isOn && "bg-[#E5E5E5]",
          isOn && "bg-[var(--rc-accent-pink)]",
          isDisabled && "bg-[#F5F5F5] cursor-not-allowed"
        )}
        {...props}
      >
        <div 
          className={cn(
            "absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 shadow-sm",
            isOn && "translate-x-5",
            isDisabled && "bg-[#FAFAFA]"
          )}
        />
      </div>
      {label && (
        <span className={cn("text-[15px] font-['Instrument_Sans']", isDisabled ? "text-[#A3A3A3]" : "text-[var(--rc-ink-primary)]")}>
          {label}
        </span>
      )}
    </div>
  );
};
