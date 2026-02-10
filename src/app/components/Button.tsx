import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type ButtonType = 'Primary' | 'Secondary' | 'Tertiary' | 'Destructive';
export type Platform = 'Mobile' | 'Desktop';
export type IconPosition = 'None' | 'Leading' | 'Trailing';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variantType?: ButtonType;
  platform?: Platform;
  iconPosition?: IconPosition;
  iconAsset?: React.ElementType;
  label: string;
  forceState?: 'Default' | 'Hover' | 'Pressed' | 'Focus' | 'Disabled'; // For showcase purposes
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variantType = 'Primary',
      platform = 'Desktop',
      iconPosition = 'None',
      iconAsset: Icon,
      label,
      className,
      disabled,
      forceState,
      ...props
    },
    ref
  ) => {
    const isMobile = platform === 'Mobile';
    const isPrimary = variantType === 'Primary';
    const isSecondary = variantType === 'Secondary';
    const isTertiary = variantType === 'Tertiary';
    const isDestructive = variantType === 'Destructive';

    // State override for demonstration/showcase
    const isDisabled = disabled || forceState === 'Disabled';
    const isHover = forceState === 'Hover';
    const isPressed = forceState === 'Pressed';
    const isFocus = forceState === 'Focus';

    // Shared base classes
    const baseStyles = cn(
      "relative inline-flex items-center justify-center transition-all duration-150 ease-out select-none",
      "font-['Instrument_Sans'] font-semibold text-[15px]",
      "rounded-[var(--rc-button-radius)]",
      "focus:outline-none",
      isDisabled ? "pointer-events-none cursor-not-allowed" : "cursor-pointer"
    );

    // Sizing based on platform and variant type
    const sizingStyles = cn(
      isMobile ? "h-[var(--rc-button-height-mobile)]" : "h-[var(--rc-button-height-desktop)]",
      (isPrimary || isSecondary) && (isMobile ? "min-w-[120px]" : "min-w-[96px]"),
      (isPrimary || isSecondary) 
        ? (isMobile ? "px-[var(--rc-button-padding-h-filled)]" : "px-[var(--rc-button-padding-h-filled-desktop)]")
        : "px-[var(--rc-button-padding-h-text)]",
      "gap-[var(--rc-button-icon-gap)]"
    );

    // Variant-specific styles
    const variantStyles = cn(
      // Primary
      isPrimary && [
        "bg-[var(--rc-accent-pink)] text-[var(--rc-ink-on-accent)]",
        "hover:bg-[var(--rc-accent-pink-hover)] hover:shadow-[var(--shadow-rc-pink-glow)]",
        "active:bg-[var(--rc-accent-pink-pressed)] active:scale-[0.98] active:shadow-none",
        isDisabled && "bg-[var(--rc-accent-pink-disabled)] text-[var(--rc-ink-on-accent-disabled)] shadow-none",
        isMobile && "active:scale-[0.97]",
        // Force states
        isHover && "bg-[var(--rc-accent-pink-hover)] shadow-[var(--shadow-rc-pink-glow)]",
        isPressed && "bg-[var(--rc-accent-pink-pressed)] scale-[0.98] shadow-none",
      ],
      // Secondary
      isSecondary && [
        "bg-[var(--rc-surface-elevated)] text-[var(--rc-ink-primary)] border border-[var(--rc-border-subtle)]",
        "hover:bg-[var(--rc-surface-secondary)]",
        "active:bg-[var(--rc-surface-tertiary)] active:scale-[0.98]",
        isDisabled && "border-[var(--rc-border-subtle-disabled)] text-[var(--rc-ink-ghost)]",
        isMobile && "active:bg-[var(--rc-surface-secondary)] active:scale-[0.97]",
        // Force states
        isHover && "bg-[var(--rc-surface-secondary)]",
        isPressed && cn(
          isMobile ? "bg-[var(--rc-surface-secondary)] scale-[0.97]" : "bg-[var(--rc-surface-tertiary)] scale-[0.98]"
        ),
      ],
      // Tertiary
      isTertiary && [
        "bg-transparent text-[var(--rc-accent-pink)]",
        isMobile ? "underline decoration-1 underline-offset-3" : "hover:underline decoration-1 underline-offset-3",
        "active:text-[var(--rc-accent-pink-dark)] active:scale-[0.98] active:decoration-[var(--rc-accent-pink-dark)]",
        isDisabled && "text-[var(--rc-ink-ghost)] no-underline",
        isMobile && "active:scale-[0.97]",
        // Force states
        isHover && "underline",
        isPressed && "text-[var(--rc-accent-pink-dark)] scale-[0.98] underline decoration-[var(--rc-accent-pink-dark)]",
      ],
      // Destructive
      isDestructive && [
        "bg-transparent text-[var(--rc-accent-coral)]",
        "hover:bg-[var(--rc-accent-coral-tint-8)]",
        "active:text-[var(--rc-accent-coral-dark)] active:scale-[0.98]",
        isMobile ? "active:bg-[var(--rc-accent-coral-tint-8)] active:scale-[0.97]" : "active:bg-[var(--rc-accent-coral-tint-12)]",
        isDisabled && "text-[var(--rc-ink-ghost)] bg-transparent",
        // Force states
        isHover && "bg-[var(--rc-accent-coral-tint-8)]",
        isPressed && cn(
          "text-[var(--rc-accent-coral-dark)]",
          isMobile ? "bg-[var(--rc-accent-coral-tint-8)] scale-[0.97]" : "bg-[var(--rc-accent-coral-tint-12)] scale-[0.98]"
        ),
      ]
    );

    // Focus Ring Logic
    const showFocusRing = isFocus; // In real use, this would be focus-visible or a prop
    
    // Primary focus rings (inner white, outer pink)
    const renderFocusRings = () => {
      if (!showFocusRing) return null;
      
      if (isPrimary) {
        return (
          <>
            {/* Inner Ring */}
            <span 
              className="absolute pointer-events-none -inset-[4px] border-[2px] border-[var(--rc-focus-ring-white)] rounded-[10px]" 
              aria-hidden="true" 
            />
            {/* Outer Ring */}
            <span 
              className={cn(
                "absolute pointer-events-none -inset-[6px] border-[2px] border-[var(--rc-focus-ring-pink)] rounded-[12px]",
                !isMobile && "shadow-[var(--shadow-rc-focus-pink-strong)]"
              )}
              aria-hidden="true" 
            />
          </>
        );
      }

      const ringColor = isDestructive ? "border-[var(--rc-focus-ring-coral)]" : "border-[var(--rc-focus-ring-pink)]";
      const ringShadow = isDestructive ? "shadow-[var(--shadow-rc-focus-coral)]" : "shadow-[var(--shadow-rc-focus-pink)]";

      return (
        <span 
          className={cn(
            "absolute pointer-events-none -inset-[4px] border-[2px] rounded-[10px]",
            ringColor,
            !isMobile && ringShadow
          )}
          aria-hidden="true" 
        />
      );
    };

    const iconSize = isMobile ? "w-[20px] h-[20px]" : "w-[18px] h-[18px]";

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        className={cn(baseStyles, sizingStyles, variantStyles, className)}
        {...props}
      >
        {renderFocusRings()}
        
        {Icon && iconPosition === 'Leading' && (
          <Icon className={cn(iconSize, "flex-shrink-0")} />
        )}
        
        <span>{label}</span>
        
        {Icon && iconPosition === 'Trailing' && (
          <Icon className={cn(iconSize, "flex-shrink-0")} />
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
