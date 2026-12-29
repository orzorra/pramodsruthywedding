"use client";

import type { CSSProperties } from "react";

interface PetalSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  rot: string;
  opacity: number;
}

const PETALS: PetalSpec[] = [
  { left: "5%", size: 32, duration: "13.5s", delay: "0s", sway: "44px", rot: "-15deg", opacity: 0.88 },
  { left: "13%", size: 24, duration: "16s", delay: "2.2s", sway: "-36px", rot: "25deg", opacity: 0.75 },
  { left: "21%", size: 36, duration: "12s", delay: "1.0s", sway: "48px", rot: "10deg", opacity: 0.85 },
  { left: "30%", size: 26, duration: "14.8s", delay: "4.4s", sway: "-42px", rot: "-30deg", opacity: 0.78 },
  { left: "39%", size: 30, duration: "13s", delay: "0.6s", sway: "34px", rot: "18deg", opacity: 0.82 },
  { left: "48%", size: 22, duration: "17s", delay: "3.3s", sway: "-46px", rot: "-8deg", opacity: 0.7 },
  { left: "57%", size: 34, duration: "12.5s", delay: "1.9s", sway: "38px", rot: "35deg", opacity: 0.86 },
  { left: "66%", size: 25, duration: "15.2s", delay: "5.1s", sway: "-34px", rot: "-22deg", opacity: 0.76 },
  { left: "74%", size: 38, duration: "11.8s", delay: "0.3s", sway: "46px", rot: "12deg", opacity: 0.9 },
  { left: "82%", size: 26, duration: "16.2s", delay: "2.8s", sway: "-40px", rot: "-35deg", opacity: 0.74 },
  { left: "90%", size: 31, duration: "14s", delay: "1.4s", sway: "-32px", rot: "20deg", opacity: 0.84 },
  { left: "9%", size: 28, duration: "15s", delay: "6.8s", sway: "38px", rot: "-12deg", opacity: 0.8 },
  { left: "26%", size: 24, duration: "13.2s", delay: "8.1s", sway: "-38px", rot: "28deg", opacity: 0.74 },
  { left: "62%", size: 32, duration: "14.2s", delay: "6.2s", sway: "42px", rot: "-18deg", opacity: 0.82 },
  { left: "87%", size: 29, duration: "12.8s", delay: "7.5s", sway: "-36px", rot: "15deg", opacity: 0.8 },
];

interface PetalFallProps {
  active: boolean;
  petalSrcs?: string[];
}

/** Realistic 3D-fluttering falling petal overlay for the Reception experience. */
export function PetalFall({ active, petalSrcs }: PetalFallProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {PETALS.map((petal, index) => {
        const style = {
          left: petal.left,
          top: "-6vh",
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 0.67)}px`,
          "--petal-duration": petal.duration,
          "--petal-sway": petal.sway,
          "--petal-rot": petal.rot,
          "--petal-opacity": petal.opacity,
          animationDelay: petal.delay,
        } as CSSProperties;

        const customSrc =
          petalSrcs && petalSrcs.length > 0
            ? petalSrcs[index % petalSrcs.length]
            : null;

        if (!customSrc) return null;

        return (
          <span
            key={index}
            style={style}
            className="animate-petal-fall absolute block select-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={customSrc}
              alt=""
              className="w-full h-full object-contain drop-shadow-[0_3px_6px_rgba(74,58,44,0.14)]"
            />
          </span>
        );
      })}
    </div>
  );
}
