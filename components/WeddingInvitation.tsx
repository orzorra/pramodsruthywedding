"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LeafHeartDivider } from "@/components/LeafHeartDivider";
import { PetalFall } from "@/components/PetalFall";
import { RsvpForm } from "@/components/RsvpForm";
import { TopNav, type SectionId } from "@/components/TopNav";
import { WelcomeScreen } from "@/components/WelcomeScreen";

const RECEPTION_AUDIO = "/audio/reception.mp3";
const THALIKETTU_AUDIO = "/audio/thalikettu.mp3";
const SHAADI_AUDIO = "/audio/kal-hai-shaadi.mp3";

function getTrackSrc(track: SectionId): string {
  if (track === "kal-hai-shaadi") return SHAADI_AUDIO;
  if (track === "thalikettu") return THALIKETTU_AUDIO;
  return RECEPTION_AUDIO;
}

/** Responsive luxury wedding website: unified scroll on desktop, 2-page switcher + shared RSVP on mobile. */
export function WeddingInvitation() {
  const [entered, setEntered] = useState(false);
  const [mobileTab, setMobileTab] = useState<SectionId>("reception");
  const [activeTrack, setActiveTrack] = useState<SectionId>("reception");
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const userPausedRef = useRef(false);

  function playTrack(track: SectionId, forcePlay = false) {
    const audio = audioRef.current;
    if (!audio) return;
    if (forcePlay) userPausedRef.current = false;
    if (userPausedRef.current && !forcePlay) return;

    const targetSrc = getTrackSrc(track);
    if (!audio.src.endsWith(targetSrc)) {
      audio.src = targetSrc;
      audio.load();
    }
    setActiveTrack(track);
    audio
      .play()
      .then(() => setIsMusicPlaying(true))
      .catch(() => setIsMusicPlaying(false));
  }

  function pauseMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    userPausedRef.current = true;
    audio.pause();
    setIsMusicPlaying(false);
  }

  function toggleMusic() {
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      playTrack(activeTrack, true);
    }
  }

  function handleOpenInvitation() {
    setEntered(true);
    playTrack("reception", true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function switchMobileTab(tab: SectionId) {
    setMobileTab(tab);
    playTrack(tab, true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleDesktopNavigate(section: SectionId) {
    playTrack(section, true);
  }

  // On desktop, keep the active track synced to the visible section and auto-play unless paused
  useEffect(() => {
    if (!entered || typeof IntersectionObserver === "undefined") return;
    const shaadiEl = document.getElementById("kal-hai-shaadi");
    const thaliEl = document.getElementById("thalikettu");
    const receptionEl = document.getElementById("reception");
    if (!shaadiEl || !receptionEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 768) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const nextTrack: SectionId =
            entry.target.id === "kal-hai-shaadi"
              ? "kal-hai-shaadi"
              : entry.target.id === "thalikettu"
              ? "thalikettu"
              : "reception";
          const audio = audioRef.current;
          const targetSrc = getTrackSrc(nextTrack);

          setActiveTrack(nextTrack);
          if (audio && !audio.src.endsWith(targetSrc)) {
            audio.src = targetSrc;
            audio.load();
            if (!userPausedRef.current) {
              audio
                .play()
                .then(() => setIsMusicPlaying(true))
                .catch(() => setIsMusicPlaying(false));
            } else {
              setIsMusicPlaying(false);
            }
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(shaadiEl);
    if (thaliEl) observer.observe(thaliEl);
    observer.observe(receptionEl);
    return () => observer.disconnect();
  }, [entered]);

  const showReception = mobileTab === "reception";
  const showThalikettu = mobileTab === "thalikettu";
  const showKalHaiShaadi = mobileTab === "kal-hai-shaadi";

  return (
    <div id="top" className="min-h-screen w-full bg-surface flex flex-col">
      <audio
        ref={audioRef}
        src={RECEPTION_AUDIO}
        loop
        preload="metadata"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />
      <WelcomeScreen visible={!entered} onEnter={handleOpenInvitation} />
      <PetalFall
        active={entered && (showReception || showThalikettu)}
        petalSrcs={["/images/petal-ivory.webp", "/images/petal-blush.webp"]}
      />
      <TopNav
        mobileTab={mobileTab}
        onSelectMobileTab={switchMobileTab}
        onNavigateDesktop={handleDesktopNavigate}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={toggleMusic}
      />

      <main className="flex-1 flex flex-col">
        {/* 1. HERO COVER (Shown on desktop, and on mobile Reception page) */}
        <section
          aria-label="Wedding Invitation Cover"
          className={`${
            showReception ? "flex" : "hidden md:flex"
          } relative w-full min-h-[100dvh] items-center justify-center overflow-hidden bg-surface`}
        >
          {/* Left-side sculpted floral & gold wave hugging the left edge, blended into ivory */}
          <div
            className="pointer-events-none select-none flex absolute inset-y-0 left-0 items-stretch -translate-x-14 sm:-translate-x-16 md:-translate-x-20 opacity-50 sm:opacity-60 md:opacity-70"
            aria-hidden="true"
          >
            <div className="relative h-full w-[46vw] sm:w-[40vw] md:w-auto md:aspect-[941/1672] md:max-w-[35vw]">
              <Image
                src="/images/hero-floral.webp"
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 46vw, 35vw"
                className="object-cover object-left md:object-contain md:object-left"
              />
              <div className="absolute inset-y-0 right-0 w-24 md:w-36 bg-gradient-to-r from-transparent to-surface" />
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-surface to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface to-transparent" />
            </div>
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-24 md:h-28 bg-gradient-to-b from-transparent to-surface pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-xl mx-auto px-page-margin pt-24 pb-16 md:pt-28 md:pb-16 flex flex-col items-center text-center bg-[radial-gradient(ellipse_at_center,rgba(244,238,228,0.88)_45%,transparent_100%)] md:bg-none">
            <div className="flex items-center justify-center gap-3 sm:gap-4 w-full max-w-sm mb-4">
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
              <p className="font-detail text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-on-surface/90 leading-relaxed whitespace-nowrap">
                Together with their families
              </p>
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
            </div>

            <h1 className="font-script italic font-normal text-on-surface text-balance">
              <span className="block text-[54px] leading-[56px] md:text-[82px] md:leading-[84px]">
                Pramod
              </span>
              <span className="my-1.5 md:my-2 flex items-center justify-center gap-3.5">
                <span className="w-10 md:w-14 h-px bg-primary/60" aria-hidden="true" />
                <span className="font-headline italic text-[24px] md:text-[30px] text-primary">
                  &amp;
                </span>
                <span className="w-10 md:w-14 h-px bg-primary/60" aria-hidden="true" />
              </span>
              <span className="block text-[54px] leading-[56px] md:text-[82px] md:leading-[84px]">
                Sruthirmye
              </span>
            </h1>

            <p className="mt-5 font-handwriting text-[23px] leading-[29px] md:text-[26px] md:leading-[32px] text-on-surface">
              Where love gathers, every evening becomes a celebration.
            </p>

            <p className="mt-3 max-w-md font-body font-normal text-[14px] leading-[24px] md:text-[15px] md:leading-[25px] text-on-surface/90 text-pretty">
              An evening of love, laughter and good company. Join us as we
              celebrate the newly married couple and share a joyful evening with
              family and friends.
            </p>

            {/* Editorial stationery date lockup */}
            <div className="mt-6 flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-4 sm:gap-5">
                <span className="border-y border-primary/50 py-1 px-2.5 font-detail text-[11px] md:text-[12px] tracking-[0.24em] uppercase text-on-surface/85">
                  Jan
                </span>
                <span className="font-script italic font-normal text-[46px] leading-none md:text-[58px] text-on-surface tabular-nums">
                  30
                </span>
                <span className="border-y border-primary/50 py-1 px-2.5 font-detail text-[11px] md:text-[12px] tracking-[0.24em] uppercase text-on-surface/85 tabular-nums">
                  2027
                </span>
              </div>
              <p className="font-detail text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-primary">
                Saturday · 5:30 PM – 9:00 PM · Kerala
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#rsvp"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 bg-deep-mocha text-ivory font-label text-[12px] tracking-[0.08em] rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>RSVP Now</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#reception"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-ivory/70 text-on-surface font-label text-[12px] tracking-[0.08em] rounded-full border border-primary/50 transition-colors duration-state-change ease-state-change hover:bg-champagne"
              >
                View Schedule
              </a>
            </div>
          </div>
        </section>

        {/* 2. RECEPTION (Page 1 on mobile, Section 2 on desktop) */}
        <section
          id="reception"
          className={`${
            showReception ? "block" : "hidden md:block"
          } scroll-mt-20 relative w-full bg-surface py-16 md:py-32 px-page-margin md:px-10 overflow-hidden`}
        >
          {/* Clean botanical accents on both sides */}
          <svg
            className="pointer-events-none select-none hidden md:block absolute left-8 lg:left-20 top-1/2 -translate-y-1/2 w-28 lg:w-32 h-60 text-primary/35"
            viewBox="0 0 120 260"
            fill="none"
            aria-hidden="true"
          >
            <path d="M60 250C54 190 54 90 64 14" stroke="currentColor" strokeWidth="1" />
            <path d="M58 205C36 196 22 178 18 158C38 164 52 182 58 205Z" stroke="currentColor" strokeWidth="1" />
            <path d="M56 155C78 144 92 126 98 106C76 112 62 130 56 155Z" stroke="currentColor" strokeWidth="1" />
            <path d="M57 110C34 100 22 82 18 62C38 68 52 86 57 110Z" stroke="currentColor" strokeWidth="1" />
            <path d="M60 66C80 56 92 40 96 24C78 28 66 44 60 66Z" stroke="currentColor" strokeWidth="1" />
            <circle cx="64" cy="14" r="2.5" fill="currentColor" />
          </svg>

          <svg
            className="pointer-events-none select-none hidden md:block absolute right-8 lg:right-20 top-1/2 -translate-y-1/2 w-28 lg:w-32 h-60 text-primary/35 scale-x-[-1]"
            viewBox="0 0 120 260"
            fill="none"
            aria-hidden="true"
          >
            <path d="M60 250C54 190 54 90 64 14" stroke="currentColor" strokeWidth="1" />
            <path d="M58 205C36 196 22 178 18 158C38 164 52 182 58 205Z" stroke="currentColor" strokeWidth="1" />
            <path d="M56 155C78 144 92 126 98 106C76 112 62 130 56 155Z" stroke="currentColor" strokeWidth="1" />
            <path d="M57 110C34 100 22 82 18 62C38 68 52 86 57 110Z" stroke="currentColor" strokeWidth="1" />
            <path d="M60 66C80 56 92 40 96 24C78 28 66 44 60 66Z" stroke="currentColor" strokeWidth="1" />
            <circle cx="64" cy="14" r="2.5" fill="currentColor" />
          </svg>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-4 w-full max-w-xs mb-3">
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
              <p className="font-detail text-[10px] md:text-[11px] tracking-[0.24em] uppercase text-primary whitespace-nowrap">
                Wedding Celebration
              </p>
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
            </div>

            <h2 className="font-script italic font-normal text-[52px] leading-[56px] md:text-[74px] md:leading-[78px] text-on-surface text-balance">
              Reception
            </h2>

            <LeafHeartDivider className="mt-4 w-24 h-5 text-primary" />

            {/* Groom & Bride with Parents' Names in matching stationery cards */}
            <div className="mt-7 w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 items-stretch gap-4 md:gap-6">
              <div className="bg-champagne/30 backdrop-blur-sm border border-outline-variant/80 rounded-2xl px-6 py-6 flex flex-col items-center justify-center text-center">
                <p className="font-script italic text-[30px] leading-[34px] text-on-surface">
                  Pramod
                </p>
                <p className="mt-1.5 font-detail text-[10px] tracking-[0.22em] uppercase text-primary">
                  Son of
                </p>
                <p className="mt-2 font-body text-[13px] md:text-[14px] leading-[21px] text-on-surface/85 max-w-[260px]">
                  Mr Govindan Karumathil and Mrs Eshwari Pandarathil
                </p>
              </div>

              <div className="bg-champagne/30 backdrop-blur-sm border border-outline-variant/80 rounded-2xl px-6 py-6 flex flex-col items-center justify-center text-center">
                <p className="font-script italic text-[30px] leading-[34px] text-on-surface">
                  Sruthirmye
                </p>
                <p className="mt-1.5 font-detail text-[10px] tracking-[0.22em] uppercase text-primary">
                  Daughter of
                </p>
                <p className="mt-2 font-body text-[13px] md:text-[14px] leading-[21px] text-on-surface/85 max-w-[260px]">
                  Mr Gopalakrishnan and Mrs Sarala
                </p>
              </div>
            </div>

            <div className="mt-7 w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 items-center gap-6 sm:gap-0">
              <div className="flex flex-col items-center text-center gap-2 sm:px-6 sm:border-r sm:border-outline-variant">
                <svg
                  className="w-5 h-5 text-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <p className="font-headline italic text-[25px] leading-[32px] md:text-[30px] md:leading-[36px] text-on-surface">
                  Saturday, 30 January 2027
                </p>
                <p className="font-detail text-[13px] md:text-[15px] tracking-[0.18em] uppercase text-primary">
                  5:30 PM – 9:00 PM
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-2 sm:px-6">
                <svg
                  className="w-5 h-5 text-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="font-detail text-[12px] tracking-[0.18em] uppercase text-on-surface">
                  Celebration Hall, Anthikad
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://maps.app.goo.gl/ef2SK7FnPSmtXc1E6?g_st=iw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 bg-ivory text-on-surface font-label text-[12px] tracking-[0.1em] uppercase rounded-full border border-primary transition-colors duration-state-change ease-state-change hover:bg-champagne"
              >
                <span>Open in Maps</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={() => switchMobileTab("thalikettu")}
                className="md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-transparent text-on-surface font-label text-[12px] tracking-[0.1em] uppercase rounded-full border border-outline-variant transition-colors hover:bg-champagne"
              >
                <span>Thalikettu</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2B. THALIKETTU (Page 2 on mobile, sacred Muhurtham & Sadhya section on desktop) */}
        <section
          id="thalikettu"
          className={`${
            showThalikettu ? "block pt-24 pb-28" : "hidden md:block"
          } scroll-mt-24 relative w-full bg-surface md:py-28 px-page-margin md:px-10 overflow-hidden`}
        >
          {/* Bottom-right watercolor floral corner accent */}
          <div
            className="pointer-events-none select-none absolute bottom-0 right-0 w-36 sm:w-52 md:w-72 aspect-[616/500] translate-x-6 translate-y-2 opacity-55 sm:opacity-70 md:opacity-85"
            aria-hidden="true"
          >
            <Image
              src="/images/thalikettu/thali-corner-br.webp"
              alt=""
              fill
              sizes="(max-width: 768px) 160px, 288px"
              className="object-contain object-right-bottom"
            />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-4 w-full max-w-xs mb-3">
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
              <p className="font-detail text-[10px] md:text-[11px] tracking-[0.24em] uppercase text-primary whitespace-nowrap">
                Sacred Muhurtham
              </p>
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
            </div>

            <h2 className="font-script italic font-normal text-[52px] leading-[56px] md:text-[74px] md:leading-[78px] text-on-surface text-balance">
              Thalikettu
            </h2>

            {/* Brass oil lamp (Nilavilakku) divider */}
            <div className="mt-4 flex items-center justify-center gap-3 w-52">
              <span className="flex-1 h-px bg-primary/45" aria-hidden="true" />
              <div className="relative w-10 h-11 shrink-0">
                <Image
                  src="/images/thalikettu/thali-lamp.webp"
                  alt=""
                  fill
                  sizes="40px"
                  className="object-contain"
                  aria-hidden="true"
                />
              </div>
              <span className="flex-1 h-px bg-primary/45" aria-hidden="true" />
            </div>

            {/* Open, unboxed Groom & Bride with Parents' Names */}
            <div className="mt-7 w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 items-center gap-4 sm:gap-0">
              <div className="flex flex-col items-center text-center sm:px-6 sm:border-r sm:border-outline-variant/60">
                <p className="font-script italic text-[30px] leading-[34px] text-on-surface">
                  Pramod
                </p>
                <p className="mt-1 font-detail text-[10px] tracking-[0.22em] uppercase text-primary">
                  Son of
                </p>
                <p className="mt-1.5 font-body text-[13px] md:text-[14px] leading-[21px] text-on-surface/85 max-w-[260px]">
                  Mr Govindan Karumathil and Mrs Eshwari Pandarathil
                </p>
              </div>

              <span
                className="sm:hidden font-headline italic text-[20px] text-primary"
                aria-hidden="true"
              >
                &amp;
              </span>

              <div className="flex flex-col items-center text-center sm:px-6">
                <p className="font-script italic text-[30px] leading-[34px] text-on-surface">
                  Sruthirmye
                </p>
                <p className="mt-1 font-detail text-[10px] tracking-[0.22em] uppercase text-primary">
                  Daughter of
                </p>
                <p className="mt-1.5 font-body text-[13px] md:text-[14px] leading-[21px] text-on-surface/85 max-w-[260px]">
                  Mr Gopalakrishnan and Mrs Sarala
                </p>
              </div>
            </div>

            <span className="mt-7 w-16 h-px bg-outline-variant/75" aria-hidden="true" />

            <p className="mt-6 font-headline italic text-[24px] leading-[32px] md:text-[30px] md:leading-[38px] text-on-surface">
              Friday, 29 January 2027
            </p>
            <p className="mt-1 font-detail text-[11px] md:text-[12px] tracking-[0.2em] uppercase text-primary">
              Muhurtham between 9:30 am and 10:00 am
            </p>

            <p className="mt-5 font-handwriting text-[23px] leading-[29px] md:text-[26px] md:leading-[32px] text-on-surface">
              Two souls, one sacred thread, and a lifetime of grace.
            </p>
            <p className="mt-2.5 max-w-md font-body text-[14px] leading-[24px] text-on-surface/85 text-pretty">
              With the blessings of our elders and loved ones, join us for the
              auspicious Thalikettu ceremony at the temple, followed by
              traditional wedding rituals and a joyful Sadhya.
            </p>

            {/* Watercolor floral garland divider */}
            <div
              className="mt-7 mb-2 relative w-64 sm:w-80 md:w-96 aspect-[720/229] select-none pointer-events-none"
              aria-hidden="true"
            >
              <Image
                src="/images/thalikettu/thali-garland.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 256px, 384px"
                className="object-contain"
              />
            </div>

            {/* Two clean elevated venue cards */}
            <div className="mt-4 w-full grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">
              {/* Thalikettu Temple Card */}
              <div className="bg-champagne/35 backdrop-blur-sm border border-outline-variant rounded-2xl px-6 py-8 flex flex-col items-center justify-center text-center gap-2.5">
                <span className="font-detail text-[10px] tracking-[0.22em] uppercase text-primary">
                  Thalikettu
                </span>
                <h3 className="font-headline italic text-[24px] leading-[30px] text-on-surface">
                  Thathakulangara Temple
                </h3>
                <p className="font-body text-[14px] text-on-surface/80">
                  Pavaratty
                </p>
                <p className="font-body text-[13px] text-on-surface/65">
                  Auspicious tying of the sacred thali
                </p>
              </div>

              {/* Wedding Rituals & Sadhya Card */}
              <div className="bg-champagne/35 backdrop-blur-sm border border-outline-variant rounded-2xl px-6 py-8 flex flex-col items-center justify-center text-center gap-2.5">
                <span className="font-detail text-[10px] tracking-[0.22em] uppercase text-primary">
                  Wedding Rituals &amp; Sadhya
                </span>
                <h3 className="font-headline italic text-[24px] leading-[30px] text-on-surface">
                  VBS Hall
                </h3>
                <p className="font-body text-[14px] text-on-surface/80">
                  Pavaratty
                </p>
                <p className="font-body text-[13px] text-on-surface/65">
                  Traditional celebrations &amp; wedding feast
                </p>
              </div>
            </div>

            <div className="mt-8 flex md:hidden items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => switchMobileTab("reception")}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 bg-transparent text-on-surface font-label text-[11px] tracking-[0.12em] uppercase rounded-full border border-outline-variant transition-colors hover:bg-champagne"
              >
                <span aria-hidden="true">←</span>
                <span>Reception</span>
              </button>
              <button
                type="button"
                onClick={() => switchMobileTab("kal-hai-shaadi")}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 bg-transparent text-on-surface font-label text-[11px] tracking-[0.12em] uppercase rounded-full border border-outline-variant transition-colors hover:bg-champagne"
              >
                <span>Kal Hai Shaadi</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. KAL HAI SHAADI (Heading & description outside above the night-party card; no underline) */}
        <section
          id="kal-hai-shaadi"
          className={`${
            showKalHaiShaadi ? "block pt-24 pb-8" : "hidden md:block"
          } scroll-mt-24 relative w-full bg-surface md:py-20 px-page-margin md:px-10`}
        >
          {/* Editorial heading & description on clean ivory above the card */}
          <div className="max-w-3xl mx-auto mb-10 md:mb-12 flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-4 w-full max-w-xs mb-3">
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
              <p className="font-detail text-[10px] md:text-[11px] tracking-[0.26em] uppercase text-primary whitespace-nowrap">
                Pre-Wedding Night
              </p>
              <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
            </div>

            <h2 className="font-script italic font-normal text-[52px] leading-[56px] md:text-[74px] md:leading-[78px] text-on-surface text-balance">
              Kal Hai Shaadi
            </h2>

            <p className="mt-4 font-handwriting text-[23px] leading-[29px] md:text-[26px] md:leading-[32px] text-on-surface">
              Let the music play, let hearts dance, and let the memories begin.
            </p>
            <p className="mt-2.5 max-w-md font-body text-[14px] leading-[24px] text-on-surface/85 text-pretty">
              Before the vows, an evening of music, laughter and dance. Come
              celebrate the beginning of Pramod &amp; Sruthirmye&apos;s wedding week
              with the people they love most.
            </p>

            {/* Highlighted Kal Hai Shaadi date lockup */}
            <div className="mt-6 flex flex-col items-center gap-1.5">
              <div className="flex items-center justify-center gap-4">
                <span className="border-y border-primary/50 py-1 px-2.5 font-detail text-[11px] tracking-[0.24em] uppercase text-on-surface/85">
                  Jan
                </span>
                <span className="font-script italic font-normal text-[44px] leading-none md:text-[52px] text-on-surface tabular-nums">
                  27
                </span>
                <span className="border-y border-primary/50 py-1 px-2.5 font-detail text-[11px] tracking-[0.24em] uppercase text-on-surface/85 tabular-nums">
                  2027
                </span>
              </div>
              <p className="font-detail text-[10px] md:text-[11px] tracking-[0.24em] uppercase text-primary">
                Wednesday · From 6 pm
              </p>
            </div>
          </div>

          {/* Rounded night-party visual card with event details */}
          <div className="relative max-w-5xl mx-auto rounded-2xl md:rounded-3xl overflow-hidden bg-[#18110C] text-on-mocha border border-primary/30 shadow-[0_24px_70px_rgba(58,44,34,0.16)]">
            <Image
              src="/images/kal-hai-shaadi.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-[center_55%] opacity-80 pointer-events-none select-none"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#18110C]/30 via-[#18110C]/50 to-[#18110C]/90 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 pt-36 pb-14 md:pt-56 md:pb-20 flex flex-col items-center text-center">
              <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-3 items-center gap-6 md:gap-0">
                <div className="flex flex-col items-center text-center gap-2 md:px-4">
                  <svg
                    className="w-5 h-5 text-[#E6C287]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <p className="font-body text-[13px] md:text-[14px] leading-[20px] text-ivory/95">
                    Wednesday, 27 January 2027
                    <span className="block text-champagne/85">from 6 pm</span>
                  </p>
                </div>

                <div className="flex flex-col items-center text-center gap-2 md:px-4 md:border-x md:border-primary/35">
                  <svg
                    className="w-5 h-5 text-[#E6C287]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                  <p className="font-body text-[13px] md:text-[14px] leading-[20px] text-ivory/95">
                    Foam Party · DJ Music
                    <span className="block text-champagne/85">Dance Floor</span>
                  </p>
                </div>

                <a
                  href="https://maps.app.goo.gl/RW9bM3wZ3sKxYj9z8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center text-center gap-2 md:px-4 group"
                >
                  <svg
                    className="w-5 h-5 text-[#E6C287] transition-transform duration-150 group-hover:scale-110"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <p className="font-body text-[13px] md:text-[14px] leading-[20px] text-ivory/95 group-hover:text-[#E6C287] transition-colors">
                    Groom&apos;s Residence,
                    <span className="block text-champagne/85">
                      Valoor, Puthenpidika
                    </span>
                  </p>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://maps.app.goo.gl/RW9bM3wZ3sKxYj9z8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2 bg-ivory/10 text-ivory font-label text-[11px] tracking-[0.14em] uppercase rounded-full border border-[#E6C287]/60 transition-colors hover:bg-[#E6C287] hover:text-[#18110C]"
                >
                  <span>Open in Maps</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={() => switchMobileTab("reception")}
                  className="md:hidden inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 bg-transparent text-ivory/90 font-label text-[11px] tracking-[0.14em] uppercase rounded-full border border-primary/45 transition-colors hover:bg-ivory/15"
                >
                  <span aria-hidden="true">←</span>
                  <span>Back to Reception</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 & 5. COMMON RSVP + FOOTER FOR BOTH SECTIONS (Responsive left-right on desktop, stacked cleanly on mobile) */}
        <footer
          id="rsvp"
          className="scroll-mt-24 relative w-full bg-surface text-on-surface overflow-hidden py-14 md:py-28 px-page-margin md:px-10"
        >
          {/* Right-anchored roses & rings artwork blended softly into ivory on all viewports */}
          <div
            className="pointer-events-none select-none flex absolute inset-y-0 right-0 items-stretch opacity-25 sm:opacity-40 md:opacity-65"
            aria-hidden="true"
          >
            <div className="relative h-full aspect-[941/1672] max-w-[65vw] md:max-w-[42vw]">
              <Image
                src="/images/footer-rings.webp"
                alt="Ivory roses, lace veil, and wedding rings"
                fill
                sizes="(max-width: 768px) 65vw, 42vw"
                className="object-contain object-right"
              />
              <div className="absolute inset-y-0 left-0 w-32 md:w-48 bg-gradient-to-r from-surface via-surface/80 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-surface to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
            </div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-10">
            {/* Left side: Common RSVP intro (hidden on mobile Thalikettu tab) + desktop closing signature */}
            <div
              className={`${
                showThalikettu ? "hidden md:flex" : "flex"
              } md:col-span-5 flex-col items-center md:items-start text-center md:text-left`}
            >
              <div className="flex items-center justify-center md:justify-start gap-3 w-full max-w-xs mb-3">
                <span className="md:hidden flex-1 h-px bg-outline-variant" aria-hidden="true" />
                <p className="font-detail text-[10px] md:text-[11px] tracking-[0.24em] uppercase text-primary whitespace-nowrap">
                  Kindly Reply
                </p>
                <span className="flex-1 h-px bg-outline-variant" aria-hidden="true" />
              </div>

              <h2 className="font-script italic font-normal text-[48px] leading-[52px] md:text-[66px] md:leading-[70px] text-on-surface">
                RSVP
              </h2>

              <p className="mt-3 max-w-sm font-body font-normal text-[14px] leading-[24px] text-on-surface/90">
                We would be honoured to celebrate with you. Let us know which
                celebration you&apos;ll be joining.
              </p>

              <div className="hidden md:flex mt-10 pt-8 border-t border-outline-variant/70 w-full max-w-sm flex-col items-start gap-3">
                <LeafHeartDivider className="w-20 h-4 text-primary" />
                <p className="font-script italic font-normal text-[42px] leading-[48px] text-on-surface">
                  With love, Friends &amp; Family
                </p>
                <p className="font-detail text-[11px] tracking-[0.26em] uppercase text-on-surface/75 tabular-nums">
                  P &amp; S · 30 . 01 . 27
                </p>
              </div>
            </div>

            {/* Right side: Common RSVP form (hidden on mobile Thalikettu tab) */}
            <div
              className={`${
                showThalikettu ? "hidden md:flex" : "flex"
              } md:col-span-7 justify-center md:justify-end`}
            >
              <RsvpForm
                key={mobileTab}
                defaultEvent={showKalHaiShaadi ? "Kal Hai Shaadi" : "Reception"}
                variant="light"
              />
            </div>

            {/* Mobile closing signature */}
            <div
              className={`flex md:hidden ${
                showThalikettu ? "" : "pt-6 border-t border-outline-variant/70"
              } w-full flex-col items-center text-center gap-2.5`}
            >
              <LeafHeartDivider className="w-20 h-4 text-primary" />
              <p className="font-script italic font-normal text-[34px] leading-[40px] text-on-surface">
                With love, Friends &amp; Family
              </p>
              <p className="font-detail text-[11px] tracking-[0.26em] uppercase text-on-surface/75 tabular-nums">
                {showKalHaiShaadi
                  ? "P & S · 27 . 01 . 27"
                  : showThalikettu
                  ? "P & S · 29 . 01 . 27"
                  : "P & S · 30 . 01 . 27"}
              </p>
            </div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto mt-8 pt-4 border-t border-outline-variant/35 text-center">
            <p className="font-detail text-[9px] tracking-[0.16em] uppercase text-on-surface/45">
              Crafted with love by{" "}
              <a
                href="https://www.instagram.com/ajin___nandhu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface/65 underline decoration-outline-variant/70 underline-offset-3 hover:text-on-surface transition-colors"
              >
                Ajin Nandhu
              </a>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
