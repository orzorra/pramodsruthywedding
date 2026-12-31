"use client";

import Image from "next/image";
import { useEffect } from "react";

interface WelcomeScreenProps {
  visible: boolean;
  onEnter: () => void;
}

/** Responsive welcome landing screen with crisp vector/editorial overlay and scroll lock. */
export function WelcomeScreen({ visible, onEnter }: WelcomeScreenProps) {
  useEffect(() => {
    if (!visible) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [visible]);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-50 bg-[#FCEDDA] flex flex-col items-center justify-center overflow-hidden overscroll-none touch-none transition-all duration-700 ease-out ${
        visible
          ? "opacity-100 scale-100 pointer-events-auto"
          : "opacity-0 scale-[1.03] pointer-events-none"
      }`}
    >
      {/* Mobile 9:16 clean background */}
      <div
        className="pointer-events-none select-none md:hidden absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="/images/welcome-mobile-clean.webp"
          alt=""
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FCEDDA] via-[#FCEDDA]/60 to-transparent" />
      </div>

      {/* Desktop 16:9 clean background */}
      <div
        className="pointer-events-none select-none hidden md:block absolute inset-x-0 bottom-0 h-[92dvh]"
        aria-hidden="true"
      >
        <Image
          src="/images/welcome-clean.webp"
          alt=""
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#FCEDDA] via-[#FCEDDA]/65 to-transparent" />
      </div>

      {/* Crisp centered editorial lockup positioned lower on mobile, upper-center on desktop */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-6 pt-[6dvh] pb-[10dvh] md:pt-0 md:pb-[24dvh] flex flex-col items-center text-center">
        <p className="font-detail text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-[#4A3A2C]/55 mb-4 md:mb-5">
          We invite you to our ceremony
        </p>

        {/* Clean, airy P & S monogram crest */}
        <div
          className="inline-flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full border border-[#A9895B]/75 bg-[#FCEDDA]/60 backdrop-blur-[2px] text-[#2E332B] font-headline italic text-[22px] sm:text-[24px] md:text-[28px] tracking-[0.04em] select-none mb-2"
          aria-hidden="true"
        >
          P &amp; S
        </div>

        {/* Flanking-line couple names */}
        <div className="mt-2 sm:mt-3 flex items-center justify-center gap-4 sm:gap-6 w-full max-w-lg">
          <span className="flex-1 h-px bg-[#A9895B]/55" aria-hidden="true" />
          <h1 className="font-headline font-normal text-[26px] sm:text-[38px] md:text-[46px] leading-tight text-[#2E332B] whitespace-nowrap">
            Pramod{" "}
            <span className="italic text-[#A9895B] font-normal">&amp;</span>{" "}
            Sruthirmye
          </h1>
          <span className="flex-1 h-px bg-[#A9895B]/55" aria-hidden="true" />
        </div>

        {/* Interlocked Gold Rings Divider */}
        <div className="mt-2.5 flex items-center justify-center gap-3 w-48 sm:w-64">
          <span className="flex-1 h-px bg-[#A9895B]/45" aria-hidden="true" />
          <svg
            className="w-7 h-4 text-[#A9895B] shrink-0"
            viewBox="0 0 36 20"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="13" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="23" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.35" />
          </svg>
          <span className="flex-1 h-px bg-[#A9895B]/45" aria-hidden="true" />
        </div>

        {/* Interactive Open Invitation Button */}
        <button
          type="button"
          onClick={onEnter}
          className="mt-6 sm:mt-7 inline-flex items-center justify-center gap-2.5 min-h-[46px] px-8 py-2.5 rounded-full border border-[#A9895B] bg-[#FCEDDA]/80 backdrop-blur-sm font-detail text-[11px] sm:text-[12px] tracking-[0.22em] uppercase text-[#2E332B] cursor-pointer transition-all duration-200 hover:bg-[#3A2C22] hover:text-[#F4EEE4] hover:border-[#3A2C22] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Open Invitation</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
