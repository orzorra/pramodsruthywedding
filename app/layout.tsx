import type { Metadata } from "next";
import {
  Caveat,
  Great_Vibes,
  Instrument_Serif,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pramod & Sruthirmye — Wedding Invitation",
  description:
    "We invite you to our ceremony — Kal Hai Shaadi (27 Jan 2027) & Wedding Reception (30 Jan 2027).",
  openGraph: {
    title: "Pramod & Sruthirmye — Wedding Invitation",
    description:
      "We invite you to our ceremony — Kal Hai Shaadi (27 Jan 2027) & Wedding Reception (30 Jan 2027).",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pramod & Sruthirmye — Wedding Invitation",
    description:
      "We invite you to our ceremony — Kal Hai Shaadi (27 Jan 2027) & Wedding Reception (30 Jan 2027).",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${caveat.variable} ${greatVibes.variable} scroll-smooth`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
