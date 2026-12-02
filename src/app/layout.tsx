import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saferidepriorityuber.vercel.app"),
  title: {
    default: "SafeRide Priority: planning the late-night ride, from pickup to her door",
    template: "%s · SafeRide Priority",
  },
  description:
    "A product management case study and pilot concept for women booking a cab home late at night in Hyderabad. Real sources, a working prototype with simulated data, and a pilot plan with labelled assumptions. An independent concept, not affiliated with any ride company.",
  authors: [{ name: "Deekshitha Sreerala", url: "https://www.linkedin.com/in/deekshitha-sreerala/" }],
  creator: "Deekshitha Sreerala",
  keywords: [
    "women safety ride hailing India",
    "late night cab safety Hyderabad",
    "product manager case study",
    "business case for a feature",
    "committed pickup driver cancellation",
    "trusted contact trip sharing",
    "safer drop point",
    "T-Safe Hyderabad",
    "interactive prototype PM portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "SafeRide Priority: planning the late-night ride, from pickup to her door",
    description:
      "A product management case study and pilot concept for women booking a cab home late at night in Hyderabad. Real sources, a working prototype with simulated data, and a pilot plan with labelled assumptions. An independent concept, not affiliated with any ride company.",
    type: "website",
    url: "/",
    siteName: "SafeRide Priority",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "SafeRide Priority: planning the late-night ride, from pickup to her door",
    description:
      "A product management case study and pilot concept for women booking a cab home late at night in Hyderabad. Real sources, a working prototype with simulated data, and a pilot plan with labelled assumptions. An independent concept, not affiliated with any ride company.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D1827",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
