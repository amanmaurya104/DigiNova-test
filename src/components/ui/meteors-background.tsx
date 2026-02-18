"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Meteors } from "./meteors";

interface MeteorsBackgroundProps {
  children: React.ReactNode;
  className?: string;
  meteorsClassName?: string;
  number?: number;
  minDuration?: number;
  maxDuration?: number;
}

/**
 * Wraps content with a meteors animation layer as background.
 * Use this in any section (e.g. How It Works, Contact) to get the meteor
 * effect on both desktop and mobile. For the hero, use Meteors only on
 * mobile via HeroSection’s conditional logic.
 */
export function MeteorsBackground({
  children,
  className,
  meteorsClassName,
  number = 20,
  minDuration = 2,
  maxDuration = 10,
}: MeteorsBackgroundProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 pointer-events-none">
        <Meteors
          number={number}
          minDuration={minDuration}
          maxDuration={maxDuration}
          className={meteorsClassName}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
