import React, { ComponentType } from "react";
import Link from "next/link";
import { LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CardProps {
  title: string;
  description?: string | React.ReactNode;
  href?: string;
  icon?: ComponentType<LucideProps>;
  badge?: string;
  className?: string;
  children?: React.ReactNode;
}

export function Card({
  title,
  description,
  href,
  icon: Icon,
  badge,
  className,
  children,
}: CardProps) {
  const cardContent = (
    <>
      {/* Top-Right Gold Badge */}
      {badge && (
        <span
          className="absolute top-4 right-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-gold/15 text-brand-gold border border-brand-gold/40 shadow-xs select-none"
          aria-label={`Badge: ${badge}`}
        >
          {badge}
        </span>
      )}

      {/* Optional Leading Icon */}
      {Icon && (
        <div
          className="w-10 h-10 rounded-lg bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold mb-4 group-hover:scale-105 group-hover:border-brand-gold/50 transition-all duration-normal shrink-0"
          aria-hidden="true"
        >
          <Icon className="w-5 h-5" />
        </div>
      )}

      {/* Card Header & Title */}
      <h3 className="font-outfit text-lg sm:text-xl font-bold tracking-tight text-brand-white group-hover:text-brand-gold transition-colors duration-fast">
        {title}
      </h3>

      {/* Card Description */}
      {description && (
        <div className="mt-2 text-sm text-text-secondary leading-relaxed">
          {typeof description === "string" ? <p>{description}</p> : description}
        </div>
      )}

      {/* Additional Optional Custom Content */}
      {children && <div className="mt-4">{children}</div>}
    </>
  );

  const baseStyles = cn(
    "group relative flex flex-col p-6 rounded-xl bg-bg-card border border-border-subtle text-left",
    "transition-all duration-normal ease-out",
    "hover:-translate-y-0.5 hover:border-brand-gold hover:shadow-glow",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg-body",
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseStyles}>
        {cardContent}
      </Link>
    );
  }

  return <div className={baseStyles}>{cardContent}</div>;
}

export default Card;
