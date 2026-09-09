import React, { ComponentType, ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { Loader2, LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  icon?: ComponentType<LucideProps>;
  iconPosition?: "left" | "right";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  icon: Icon,
  iconPosition = "left",
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) {
  // Size styles
  const sizeStyles: Record<ButtonSize, string> = {
    sm: "px-3 py-1.5 text-xs rounded-md gap-1.5",
    md: "px-4.5 py-2.5 text-sm rounded-lg gap-2",
    lg: "px-6 py-3.5 text-base rounded-xl gap-2.5",
  };

  // Variant styles
  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      "bg-brand-gold text-brand-navy font-semibold hover:bg-brand-gold-light hover:shadow-glow active:bg-brand-gold-light",
    secondary:
      "bg-transparent border border-brand-gold text-brand-gold font-medium hover:bg-brand-gold/10 hover:border-brand-gold-light",
    ghost:
      "bg-transparent border border-transparent text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/50",
  };

  const iconSizes: Record<ButtonSize, string> = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const baseStyles = cn(
    "inline-flex items-center justify-center font-medium select-none transition-all duration-fast",
    "hover:scale-[1.02] active:scale-[0.98]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg-body",
    variantStyles[variant],
    sizeStyles[size],
    (disabled || loading) && "opacity-50 cursor-not-allowed pointer-events-none scale-100 hover:scale-100 shadow-none hover:shadow-none",
    className
  );

  const content = (
    <>
      {loading ? (
        <Loader2 className={cn("animate-spin shrink-0", iconSizes[size])} aria-hidden="true" />
      ) : (
        Icon && iconPosition === "left" && (
          <Icon className={cn("shrink-0", iconSizes[size])} aria-hidden="true" />
        )
      )}

      {children && <span>{children}</span>}

      {!loading && Icon && iconPosition === "right" && (
        <Icon className={cn("shrink-0", iconSizes[size])} aria-hidden="true" />
      )}
    </>
  );

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={baseStyles} role="button">
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type || "button"}
      disabled={disabled || loading}
      aria-busy={loading}
      className={baseStyles}
      {...props}
    >
      {content}
    </button>
  );
}

export default Button;
