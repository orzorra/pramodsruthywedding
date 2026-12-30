"use client";

import { useEffect, useState } from "react";

export type SectionId = "reception" | "thalikettu" | "kal-hai-shaadi";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "reception", label: "Reception" },
  { id: "thalikettu", label: "Thalikettu" },
  { id: "kal-hai-shaadi", label: "Kal Hai Shaadi" },
];

interface TopNavProps {
  mobileTab: SectionId;
  onSelectMobileTab: (tab: SectionId) => void;
  onNavigateDesktop?: (section: SectionId) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

/** Seamless floating top bar: smooth scroll on desktop, 3-page switcher on mobile, plus music toggle. */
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
            if (
              id === "reception" ||
              id === "thalikettu" ||
              id === "kal-hai-shaadi"
            ) {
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
    <>
      <header className="fixed top-0 inset-x-0 z-30 w-full bg-gradient-to-b from-ivory/90 via-ivory/50 to-transparent backdrop-blur-[2px]">
        <nav
          aria-label="Invitation sections"
          className="relative max-w-5xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-center min-h-[64px] md:min-h-[68px] gap-3 sm:gap-5 md:gap-7"
        >
          <a
            href="#top"
            onClick={handleMonogramClick}
            aria-label="Back to top"
            className="hidden sm:inline-flex md:absolute md:left-10 items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border border-primary bg-ivory/85 text-on-surface font-headline italic text-[12px] md:text-[13px] transition-colors duration-state-change ease-state-change hover:bg-champagne shrink-0"
          >
            P &amp; S
          </a>

          <a
            href="#reception"
            onClick={(e) => handleNavClick(e, "reception")}
            className={`inline-flex items-center min-h-[38px] px-1 font-headline italic text-[14px] sm:text-[16px] md:text-[18px] tracking-[0.04em] text-on-surface border-b transition-colors duration-state-change ease-state-change hover:text-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              mobileTab === "reception"
                ? "border-primary md:border-transparent"
                : "border-transparent"
            } ${scrollSection === "reception" ? "md:border-primary" : ""}`}
          >
            Reception
          </a>

          <span className="h-3.5 w-px bg-outline-variant" aria-hidden="true" />

          <a
            href="#thalikettu"
            onClick={(e) => handleNavClick(e, "thalikettu")}
            className={`inline-flex items-center min-h-[38px] px-1 font-headline italic text-[14px] sm:text-[16px] md:text-[18px] tracking-[0.04em] text-on-surface border-b transition-colors duration-state-change ease-state-change hover:text-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              mobileTab === "thalikettu"
                ? "border-primary md:border-transparent"
                : "border-transparent"
            } ${scrollSection === "thalikettu" ? "md:border-primary" : ""}`}
          >
            Thalikettu
          </a>

          <span className="h-3.5 w-px bg-outline-variant" aria-hidden="true" />

          <a
            href="#kal-hai-shaadi"
            onClick={(e) => handleNavClick(e, "kal-hai-shaadi")}
            className={`inline-flex items-center min-h-[38px] px-1 font-headline italic text-[14px] sm:text-[16px] md:text-[18px] tracking-[0.04em] text-on-surface border-b transition-colors duration-state-change ease-state-change hover:text-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap ${
              mobileTab === "kal-hai-shaadi"
                ? "border-primary md:border-transparent"
                : "border-transparent"
            } ${scrollSection === "kal-hai-shaadi" ? "md:border-primary" : ""}`}
          >
            Kal Hai Shaadi
          </a>
        </nav>
      </header>

      {/* Floating Bottom-Right Music Play / Pause Button */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? "Pause music" : "Play music"}
        title={isMusicPlaying ? "Pause music" : "Play music"}
        className={`fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border shadow-lg backdrop-blur-sm transition-all duration-state-change ease-state-change hover:scale-105 active:scale-95 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
          isMusicPlaying
            ? "border-primary bg-deep-mocha/90 text-ivory hover:bg-primary hover:text-on-primary"
            : "border-primary/70 bg-ivory/90 text-on-surface hover:bg-champagne"
        }`}
      >
        {isMusicPlaying ? (
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg
            className="w-4 h-4"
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
    </>
  );
}
