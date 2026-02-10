import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Search } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type InputType = 'Text' | 'Search' | 'Textarea';
export type InputState = 'Default' | 'Focus' | 'Error' | 'Disabled';
export type InputSize = 'Mobile' | 'Desktop';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  typeVariant?: InputType;
  state?: InputState;
  sizeVariant?: InputSize;
  helperText?: string;
  leadingIcon?: React.ElementType;
  trailingIcon?: React.ElementType;
  showLeadingIcon?: boolean;
  showTrailingIcon?: boolean;
  valueOverride?: string;
}

export const Input = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  (
    {
      typeVariant = 'Text',
      state = 'Default',
      sizeVariant = 'Desktop',
      helperText = 'Helper text',
      leadingIcon: LeadingIcon = Search,
      trailingIcon: TrailingIcon,
      showLeadingIcon = false,
      showTrailingIcon = false,
      className,
      placeholder = 'Placeholder',
      valueOverride,
      ...props
    },
    ref
  ) => {
    const isMobile = sizeVariant === 'Mobile';
    const isTextarea = typeVariant === 'Textarea';
    const isSearch = typeVariant === 'Search';
    const isError = state === 'Error';
    const isFocus = state === 'Focus';
    const isDisabled = state === 'Disabled';

    // Search always has leading icon by specification
    const effectiveShowLeadingIcon = showLeadingIcon || isSearch;

    return (
      /* Input (Auto Layout – Vertical) */
      <div className={cn("flex flex-col w-full", isMobile ? "gap-2" : "gap-1", className)}>
        
        {/* Field (Auto Layout – Horizontal) */}
        <div 
          className={cn(
            "relative flex items-center transition-all duration-150 ease-out",
            "border rounded-[var(--rc-input-radius)] bg-[var(--rc-input-bg)]",
            "border-[var(--rc-input-border)]",
            
            // Sizing
            isMobile ? "px-[var(--rc-input-padding-h-mobile)]" : "px-[var(--rc-input-padding-h-desktop)]",
            isTextarea 
              ? (isMobile ? "min-h-[var(--rc-textarea-min-height-mobile)] pt-[var(--rc-input-padding-v-mobile)] pb-[var(--rc-input-padding-v-mobile)] items-start" 
                          : "min-h-[var(--rc-textarea-min-height-desktop)] pt-[var(--rc-input-padding-v-desktop)] pb-[var(--rc-input-padding-v-desktop)] items-start")
              : (isMobile ? "h-[var(--rc-input-height-mobile)]" : "h-[var(--rc-input-height-desktop)]"),
            
            // States
            isError && "border-[var(--rc-input-border-error)]",
            isDisabled && "bg-[var(--rc-input-disabled-bg)] cursor-not-allowed opacity-60",
            
            // Focus Ring (implemented as a separate shadow-like ring or absolute element)
            isFocus && "ring-2 ring-offset-2 ring-[var(--rc-input-focus-ring)] border-[var(--rc-input-border)]"
          )}
        >
          {/* Leading icon (Frame) */}
          {effectiveShowLeadingIcon && (
            <div className={cn("flex items-center justify-center mr-3", isTextarea && "mt-1")}>
              <LeadingIcon className={cn("w-5 h-5", isDisabled ? "text-[var(--rc-ink-ghost)]" : "text-[var(--rc-ink-primary)]")} />
            </div>
          )}

          {/* Text value (Text) */}
          {isTextarea ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              disabled={isDisabled}
              placeholder={placeholder}
              defaultValue={valueOverride}
              className={cn(
                "flex-1 bg-transparent border-none outline-none resize-none",
                "font-['Instrument_Sans'] text-[15px] leading-relaxed",
                "text-[var(--rc-input-text)] placeholder:text-[var(--rc-input-placeholder)]",
                isDisabled && "cursor-not-allowed"
              )}
              {...(props as any)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              disabled={isDisabled}
              type={isSearch ? "search" : "text"}
              placeholder={placeholder}
              defaultValue={valueOverride}
              className={cn(
                "flex-1 bg-transparent border-none outline-none",
                "font-['Instrument_Sans'] text-[15px] h-full",
                "text-[var(--rc-input-text)] placeholder:text-[var(--rc-input-placeholder)]",
                isDisabled && "cursor-not-allowed"
              )}
              {...(props as any)}
            />
          )}

          {/* Trailing icon (Frame) */}
          {showTrailingIcon && (
            <div className="flex items-center justify-center ml-3">
              {TrailingIcon ? <TrailingIcon className="w-5 h-5 text-[var(--rc-ink-primary)]" /> : <div className="w-5 h-5 bg-gray-200 rounded-full" />}
            </div>
          )}
        </div>

        {/* Helper text (Text) */}
        {(isError || state === 'Default') && (
          <span 
            className={cn(
              "text-[13px] font-medium transition-opacity duration-150",
              isError ? "text-[var(--rc-accent-coral)] opacity-100" : "text-[var(--rc-ink-ghost)] opacity-0",
              // Special case: specification says visible in error state
              isError && "visible",
              !isError && "invisible"
            )}
          >
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
