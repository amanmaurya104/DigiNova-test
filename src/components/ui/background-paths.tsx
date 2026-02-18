"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Left to bottom paths
function LeftToBottomPaths() {
  const paths = Array.from({ length: 60 }, (_, i) => ({
    id: `left-${i}`,
    d: `M-${380 - i * 5} -${189 + i * 6}C-${
      380 - i * 5
    } -${189 + i * 6} -${312 - i * 5} ${216 - i * 6} ${
      152 - i * 5
    } ${343 - i * 6}C${616 - i * 5} ${470 - i * 6} ${
      684 - i * 5
    } ${875 - i * 6} ${684 - i * 5} ${875 - i * 6}`,
    width: 0.5 + i * 0.02,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-white"
        viewBox="-200 0 1096 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <title>Left to Bottom Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + parseInt(path.id.split('-')[1]) * 0.02}
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: parseInt(path.id.split('-')[1]) * 0.05,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// Right to bottom paths (mirrored from left)
function RightToBottomPaths() {
  const paths = Array.from({ length: 60 }, (_, i) => {
    // Left path coordinates (from the left path definition)
    // Left starts at: -380 + i*5 (negative, off-screen left)
    // Left control points: -312 + i*5, 152 - i*5, 616 - i*5, 684 - i*5
    
    // For right side, we need to mirror horizontally
    // The viewBox is 0-696, so to mirror:
    // - Negative X values (off-screen left) become > 696 (off-screen right)
    // - Positive X values get mirrored: newX = 696 - oldX
    
    const leftX1 = -(380 - i * 5);  // Start: negative (e.g., -380)
    const leftX2 = -(312 - i * 5);  // Control 1: negative (e.g., -312)
    const leftX3 = 152 - i * 5;     // Control 2: positive (e.g., 152)
    const leftX4 = 616 - i * 5;     // Control 3: positive (e.g., 616)
    const leftX5 = 684 - i * 5;     // End: positive (e.g., 684)
    
    // Mirror function: flip around center (348)
    // For negative: 696 + abs(value) = starts from right
    // For positive: 696 - value = mirrored
    const mirrorX = (x: number) => x < 0 ? 696 + Math.abs(x) : 696 - x;
    
    const mx1 = mirrorX(leftX1); // Should be > 696 (right side start)
    const mx2 = mirrorX(leftX2); // Should be > 696
    const mx3 = mirrorX(leftX3); // Should be < 696 (mirrored)
    const mx4 = mirrorX(leftX4); // Should be < 696 (mirrored)
    const mx5 = mirrorX(leftX5); // Should be < 696 (mirrored, ends near center)
    
    return {
      id: `right-${i}`,
      d: `M${mx1} -${189 + i * 6}C${mx1} -${189 + i * 6} ${mx2} ${216 - i * 6} ${mx3} ${343 - i * 6}C${mx4} ${470 - i * 6} ${mx5} ${875 - i * 6} ${mx5} ${875 - i * 6}`,
      width: 0.5 + i * 0.02,
    };
  });

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-white"
        viewBox="-200 0 1096 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <title>Right to Bottom Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + parseInt(path.id.split('-')[1]) * 0.02}
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: parseInt(path.id.split('-')[1]) * 0.05,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// Background-only version for use in HeroSection
export function BackgroundPathsLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
      <LeftToBottomPaths />
      <RightToBottomPaths />
    </div>
  );
}

// Full component version with title and button
export function BackgroundPaths({
  title = "Background Paths",
}: {
  title?: string;
}) {
  const words = title.split(" ");

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white dark:bg-neutral-950">
      <div className="absolute inset-0">
        <LeftToBottomPaths />
        <RightToBottomPaths />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-8 tracking-tighter">
            {words.map((word, wordIndex) => (
              <span
                key={wordIndex}
                className="inline-block mr-4 last:mr-0"
              >
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay:
                        wordIndex * 0.1 +
                        letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block text-transparent bg-clip-text 
                    bg-gradient-to-r from-neutral-900 to-neutral-700/80 
                    dark:from-white dark:to-white/80"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <div
            className="inline-block group relative bg-gradient-to-b from-black/10 to-white/10 
            dark:from-white/10 dark:to-black/10 p-px rounded-2xl backdrop-blur-lg 
            overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <Button
              variant="ghost"
              className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md 
            bg-white/95 hover:bg-white/100 dark:bg-black/95 dark:hover:bg-black/100 
            text-black dark:text-white transition-all duration-300 
            group-hover:-translate-y-0.5 border border-black/10 dark:border-white/10
            hover:shadow-md dark:hover:shadow-neutral-800/50"
            >
              <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                Discover Excellence
              </span>
              <span
                className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 
              transition-all duration-300"
              >
                →
              </span>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
