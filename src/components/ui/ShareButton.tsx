"use client";

import React, { useState, useEffect } from "react";
import { Copy, Check, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ShareButtonProps {
  /** Title of the paper or resource to include in the share message */
  title: string;
  /** Full URL or relative path to share (defaults to current window.location if omitted) */
  url?: string;
  /**
   * If true, sticks to the bottom of the viewport on mobile devices (<md)
   * with a subtle glassmorphism backdrop and border.
   */
  stickyMobile?: boolean;
  className?: string;
}

/**
 * Crisp WhatsApp SVG icon for reliable rendering without external icon-font bloat.
 */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.275-.1-.476-.15-.676.15-.2.301-.776.98-1.026 1.28-.25.301-.501.338-.802.188s-1.272-.469-2.423-1.496c-.896-.799-1.501-1.786-1.677-2.087-.175-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.15-.175.2-.301.301-.501.1-.2.05-.376-.025-.526s-.676-1.63-.927-2.233c-.244-.588-.492-.508-.676-.517l-.577-.01c-.2 0-.526.075-.802.376s-1.053 1.028-1.053 2.508c0 1.48 1.078 2.909 1.228 3.109.15.201 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.722.23 1.378.197 1.898.119.58-.088 1.78-.727 2.03-1.43.25-.702.25-1.304.175-1.43-.075-.126-.276-.201-.577-.351z" />
      <path d="M12.004 2c-5.518 0-10 4.482-10 10 0 1.76.458 3.414 1.258 4.856L2 22l5.281-1.223A9.957 9.957 0 0 0 12.004 22c5.518 0 10-4.482 10-10s-4.482-10-10-10zm0 18.2c-1.554 0-3.007-.427-4.256-1.17l-.305-.181-3.136.726.744-3.056-.198-.315A8.17 8.17 0 0 1 3.804 12c0-4.521 3.679-8.2 8.2-8.2 4.521 0 8.2 3.679 8.2 8.2 0 4.521-3.679 8.2-8.2 8.2z" />
    </svg>
  );
}

export function ShareButton({
  title,
  url,
  stickyMobile = false,
  className,
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string>(url || "");

  useEffect(() => {
    if (!url && typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    } else if (url) {
      // Resolve relative URLs to full URL if running in browser
      if (typeof window !== "undefined" && url.startsWith("/")) {
        setCurrentUrl(`${window.location.origin}${url}`);
      } else {
        setCurrentUrl(url);
      }
    }
  }, [url]);

  const whatsappMessage = `${title}\n${currentUrl}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;

  const handleCopy = async () => {
    if (!currentUrl) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        // Fallback for non-https or restricted contexts
        const textArea = document.createElement("textarea");
        textArea.value = currentUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <aside
      aria-label="Share options"
      className={cn(
        "flex items-center gap-2.5",
        stickyMobile &&
          "fixed bottom-0 left-0 right-0 z-40 bg-brand-navy/95 backdrop-blur-md border-t border-border-subtle p-3 shadow-lg md:relative md:bottom-auto md:left-auto md:right-auto md:z-auto md:bg-transparent md:backdrop-blur-none md:border-0 md:p-0 md:shadow-none justify-center md:justify-start",
        className
      )}
    >
      {/* WhatsApp Share Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp (opens in new tab)"
        className={cn(
          "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm text-white select-none transition-all duration-fast",
          "bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98]",
          "shadow-sm hover:shadow-md",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-body",
          "min-h-[44px]"
        )}
      >
        <WhatsAppIcon className="w-4.5 h-4.5 shrink-0" />
        <span>Share on WhatsApp</span>
      </a>

      {/* Copy Link Button with Tooltip */}
      <div className="relative inline-flex items-center">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Link copied to clipboard" : "Copy link to clipboard"}
          className={cn(
            "inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg font-medium text-sm select-none transition-all duration-fast",
            "border border-border-subtle bg-bg-card text-text-secondary hover:text-brand-gold hover:border-brand-gold/50 active:scale-[0.98]",
            copied && "border-success/50 text-success hover:text-success",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg-body",
            "min-h-[44px]"
          )}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
              <span className="text-success font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        {/* Floating Tooltip Bubble */}
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-xs font-semibold text-white bg-brand-navy border border-border-subtle shadow-md pointer-events-none transition-all duration-200",
            copied
              ? "opacity-100 -translate-y-1 scale-100"
              : "opacity-0 translate-y-0 scale-95"
          )}
        >
          Link Copied!
          {/* Tooltip arrow */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-brand-navy border-r border-b border-border-subtle" />
        </div>
      </div>
    </aside>
  );
}

export default ShareButton;
