import React, { useId } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface FieldProps {
  labelText: string;
  helperText?: string;
  errorText?: string;
  showHelper?: boolean;
  showError?: boolean;
  id?: string;
  children: React.ReactNode; // This serves as the InputSwap slot
  className?: string;
}

export const Field: React.FC<FieldProps> = ({
  labelText,
  helperText = "Supporting copy",
  errorText = "Validation error",
  showHelper = true,
  showError = false,
  id: providedId,
  children,
  className,
}) => {
  const autoId = useId();
  const fieldId = providedId || autoId;

  // Behaviour rules:
  // Helper and Error never show at the same time.
  // When ShowError = true: Helper text is hidden, Error text becomes visible.
  const isErrorVisible = showError;
  const isHelperVisible = showHelper && !showError;

  return (
    /* Field (Auto Layout – Vertical) */
    <div className={cn("flex flex-col w-full gap-[8px] h-fit", className)}>

      {/* Label (Text) */}
      <label htmlFor={fieldId} className="font-['Instrument_Sans'] text-[14px] font-semibold text-[var(--rc-ink-primary)] select-none">
        {labelText}
      </label>

      {/* Input slot — pass id and suppressHelper to child Input */}
      <div className="w-full">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child as React.ReactElement<any>, {
              id: fieldId,
              suppressHelper: true,
            });
          }
          return child;
        })}
      </div>

      {/* Helper text (Text) */}
      {isHelperVisible && (
        <span className="font-['Instrument_Sans'] text-[13px] text-[var(--rc-ink-ghost)]">
          {helperText}
        </span>
      )}

      {/* Error text (Text) */}
      {isErrorVisible && (
        <span className="font-['Instrument_Sans'] text-[13px] text-[var(--rc-accent-coral)] font-medium">
          {errorText}
        </span>
      )}
    </div>
  );
};

Field.displayName = 'Field';
