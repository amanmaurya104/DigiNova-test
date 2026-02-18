"use client";

import { Meteors } from "@/components/ui/meteors";

/**
 * Single fixed meteors layer for the whole app. Stays visible while scrolling
 * so the meteor effect continues in the background (used for all sections
 * except HeroSection, which has its own mobile-only meteors).
 */
export function GlobalMeteorsBackground() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black"
      style={{ ["--meteor-distance" as string]: "150vmax" }}
      aria-hidden
    >
      <Meteors
        number={22}
        minDuration={3}
        maxDuration={10}
        minDelay={0.2}
        maxDelay={1.2}
      />
    </div>
  );
}
