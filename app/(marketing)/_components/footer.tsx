"use client";

import { Container } from "./ui/container";
import { ExternalLink } from "lucide-react";

type FooterLinkGroup = {
  heading: string;
  links: { label: string; href: string }[];
};

type FooterProps = {
  brandLabel?: string;
  copyrightLabel?: string;
  linkGroups?: FooterLinkGroup[];
};

const FOOTER_NAVBAR_HEIGHT = 80; // Approximate navbar height in pixels

export function Footer({
  brandLabel = "Brand",
  copyrightLabel = "© 2025 Brand. All rights reserved.",
  linkGroups = [
    {
      heading: "Product",
      links: [
        { label: "Overview", href: "#product" },
        { label: "Pricing", href: "#pricing" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
  ],
}: FooterProps) {
  // Smooth scroll handler (same as navbar)
  const handleSmoothScroll = (href: string) => {
    if (!href.startsWith("#")) return;

    const targetId = href.slice(1);
    if (!targetId) {
      // Scroll to top if href is just "#"
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const targetOffset = targetElement.getBoundingClientRect().top + window.scrollY;
      
      window.scrollTo({
        top: targetOffset - FOOTER_NAVBAR_HEIGHT,
        behavior: "smooth",
      });
    }
  };

  // Handle link clicks
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      handleSmoothScroll(href);
    }
    // External links will use default behavior
  };

  return (
    <footer className="py-16 sm:py-20 border-t border-border bg-muted/30">
      <Container>
        <div className="space-y-12">
          {/* Top: Brand + Description */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{brandLabel}</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              [One-line brand description or tagline]
            </p>
          </div>

          {/* Middle: Link Groups */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12">
            {linkGroups.map((group, index) => (
              <div key={index} className="space-y-4">
                <h4 className="text-sm font-semibold">{group.heading}</h4>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                      >
                        {link.label}
                        {link.href.startsWith("http") && (
                          <ExternalLink className="w-3 h-3" strokeWidth={2} />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom: Copyright */}
          <div className="pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground">{copyrightLabel}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

