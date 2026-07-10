import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { CursorProvider } from "@/components/layout/CursorContext";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { AmbientAudioProvider } from "@/components/layout/AmbientAudioProvider";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { SkipLink } from "@/components/layout/SkipLink";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { ProgressIndicator } from "@/components/layout/ProgressIndicator";
import { Navigation } from "@/components/layout/Navigation";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Our Next Chapter — The Story of a Community",
  description:
    "The story of a community. The journey of a leader. The future we build together — an interactive documentary.",
};

export const viewport: Viewport = {
  themeColor: "#0A1B2A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${caveat.variable}`}>
      <body>
        <CursorProvider>
          <AmbientAudioProvider>
            <SmoothScrollProvider>
              <SkipLink />
              <CustomCursor />
              <GrainOverlay />
              <ProgressIndicator />
              <Navigation />
              {children}
            </SmoothScrollProvider>
          </AmbientAudioProvider>
        </CursorProvider>
      </body>
    </html>
  );
}
