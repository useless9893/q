import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  // Ensure "Home" is always at the root without accidental duplication
  const allItems: BreadcrumbItem[] =
    items.length > 0 && items[0].href === "/"
      ? items
      : [{ label: "Home", href: "/" }, ...items];

  // Construct valid Schema.org BreadcrumbList JSON-LD with absolute URLs
  // In Google Rich Results, all BreadcrumbList ListItems require an 'item' URL.
  // We strictly ensure every emitted ListItem contains a valid absolute URL.
  const validSchemaItems = allItems
    .map((item) => {
      const hasValidUrl = Boolean(item.href && item.href !== "#" && item.href.trim() !== "");
      const absoluteUrl = hasValidUrl
        ? item.href.startsWith("http")
          ? item.href
          : `${SITE_CONFIG.url}${item.href.startsWith("/") ? item.href : `/${item.href}`}`
        : null;

      return {
        name: item.label,
        url: absoluteUrl,
      };
    })
    .filter((entry): entry is { name: string; url: string } => entry.url !== null);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: validSchemaItems.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.url,
    })),
  };

  return (
    <>
      {/* JSON-LD BreadcrumbList Schema for Google Search Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Accessible Navigation Element */}
      <nav
        aria-label="Breadcrumb"
        className={cn(
          "w-full overflow-x-auto py-2.5 px-1 scrollbar-none select-none",
          className
        )}
      >
        <ol className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm whitespace-nowrap">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;

            if (isLast) {
              return (
                <li
                  key={`${item.href}-${index}`}
                  className="flex items-center"
                  aria-current="page"
                >
                  <span className="text-brand-white font-medium truncate max-w-[200px] sm:max-w-sm md:max-w-md">
                    {item.label}
                  </span>
                </li>
              );
            }

            const hasValidHref = Boolean(item.href && item.href !== "#" && item.href.trim() !== "");

            return (
              <li
                key={`${item.href}-${index}`}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                {hasValidHref ? (
                  <Link
                    href={item.href}
                    className="text-brand-gold hover:text-brand-gold-light hover:underline underline-offset-4 transition-colors duration-fast font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded-xs"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-text-secondary font-medium">
                    {item.label}
                  </span>
                )}
                <ChevronRight
                  className="w-3.5 h-3.5 text-text-muted shrink-0"
                  aria-hidden="true"
                />
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

export default Breadcrumb;
