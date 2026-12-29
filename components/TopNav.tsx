"use client";

import { useEffect, useState } from "react";

export type SectionId = "reception" | "kal-hai-shaadi";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "reception", label: "Reception" },
  { id: "kal-hai-shaadi", label: "Kal Hai Shaadi" },
];

interface TopNavProps {
  mobileTab: SectionId;
  onSelectMobileTab: (tab: SectionId) => void;
  onNavigateDesktop?: (section: SectionId) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

/** Seamless floating top bar: smooth scroll on desktop, 2-page switcher on mobile, plus music toggle. */
export function TopNav({
  mobileTab,
  onSelectMobileTab,
  onNavigateDesktop,
  isMusicPlaying,
  onToggleMusic,
}: TopNavProps) {
  const [scrollSection, setScrollSection] = useState<SectionId>("reception");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === "reception" || id === "kal-hai-shaadi") {
              setScrollSection(id);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    target: SectionId
  ) {
    setScrollSection(target);
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      e.preventDefault();
      onSelectMobileTab(target);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      onNavigateDesktop?.(target);
    }
  }

  function handleMonogramClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      e.preventDefault();
      onSelectMobileTab("reception");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-30 w-full bg-gradient-to-b from-ivory/90 via-ivory/50 to-transparent backdrop-blur-[2px]">
      <nav
        aria-label="Invitation sections"
        className="relative max-w-4xl mx-auto px-page-margin md:px-10 flex items-center justify-center min-h-[64px] md:min-h-[68px] gap-3 sm:gap-7 md:gap-9 pr-12 sm:pr-14 md:pr-10"
      >
        <a
          href="#reception"
          onClick={(e) => handleNavClick(e, "reception")}
          className={`inline-flex items-center min-h-[38px] px-1 font-headline italic text-[15px] sm:text-[17px] md:text-[19px] tracking-[0.04em] text-on-surface border-b transition-colors duration-state-change ease-state-change hover:text-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
            mobileTab === "reception"
              ? "border-primary md:border-transparent"
              : "border-transparent"
          } ${scrollSection === "reception" ? "md:border-primary" : ""}`}
        >
          Reception
        </a>

        <span className="h-4 w-px bg-outline-variant" aria-hidden="true" />

        <a
          href="#top"
          onClick={handleMonogramClick}
          aria-label="Back to top"
          className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border border-primary bg-ivory/85 text-on-surface font-headline italic text-[12px] md:text-[13px] transition-colors duration-state-change ease-state-change hover:bg-champagne shrink-0"
        >
          P &amp; S
        </a>

        <span className="h-4 w-px bg-outline-variant" aria-hidden="true" />

        <a
          href="#kal-hai-shaadi"
          onClick={(e) => handleNavClick(e, "kal-hai-shaadi")}
          className={`inline-flex items-center min-h-[38px] px-1 font-headline italic text-[15px] sm:text-[17px] md:text-[19px] tracking-[0.04em] text-on-surface border-b transition-colors duration-state-change ease-state-change hover:text-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap ${
            mobileTab === "kal-hai-shaadi"
              ? "border-primary md:border-transparent"
              : "border-transparent"
          } ${scrollSection === "kal-hai-shaadi" ? "md:border-primary" : ""}`}
        >
          Kal Hai Shaadi
        </a>

        {/* Top Music Play / Pause Button */}
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? "Pause music" : "Play music"}
          title={isMusicPlaying ? "Pause music" : "Play music"}
          className={`absolute right-4 sm:right-6 md:right-10 inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border transition-colors duration-state-change ease-state-change shrink-0 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
            isMusicPlaying
              ? "border-primary bg-deep-mocha text-ivory hover:bg-primary hover:text-on-primary"
              : "border-primary/60 bg-ivory/85 text-on-surface hover:bg-champagne"
          }`}
        >
          {isMusicPlaying ? (
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
}
