"use client";

import { motion } from "framer-motion";
import { AnimatedButton } from "@/components/common/AnimatedButton";
import { AnimatedText } from "@/components/common/AnimatedText";
import { TypingText } from "@/components/common/TypingText";
import { fadeInUp, staggerContainer } from "@/animations/variants";
import { useParallax } from "@/hooks/useParallax";
import { useIsMobile } from "@/hooks/useIsMobile";
import { BackgroundPathsLayer } from "@/components/ui/background-paths";
import { Meteors } from "@/components/ui/meteors";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  description: string;
  cta: {
    primary: { text: string; href: string };
    secondary: { text: string; href: string };
  };
}

export const HeroSection = ({
  headline,
  subheadline,
  description,
  cta,
}: HeroSectionProps) => {
  const parallaxOffset = useParallax(0.3);
  const isMobile = useIsMobile();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Mobile: Meteors background — same long travel distance as global */}
      {isMobile && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ ["--meteor-distance" as string]: "150vmax" }}
        >
          <Meteors number={25} minDuration={3} maxDuration={8} />
        </div>
      )}

      {/* Desktop: Background Paths Layer */}
      {!isMobile && <BackgroundPathsLayer />}

      {/* Desktop: Animated Background Elements (blobs) */}
      {!isMobile && (
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"
          animate={{
            x: [0, 100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"
          animate={{
            x: [0, 50, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>
      )}

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 text-center"
        style={{ y: parallaxOffset }}
      >
        <motion.div variants={fadeInUp} className="mb-4 md:mb-6">
          <AnimatedText
            variant="h1"
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight"
            splitBy="word"
          >
            {headline}
          </AnimatedText>
        </motion.div>

        <motion.div variants={fadeInUp} className="mb-6 md:mb-8">
          <AnimatedText
            variant="h2"
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-4 md:mb-6 leading-snug"
            delay={0.2}
          >
            {subheadline}
          </AnimatedText>
        </motion.div>

        <motion.div variants={fadeInUp} className="mb-8 md:mb-12 max-w-3xl mx-auto px-2">
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed">
            <TypingText
              text={description}
              speed={30}
              delay={1000}
              showCursor={true}
            />
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
          transition={{ delay: 0.6 }}
        >
          <AnimatedButton 
            href={cta.primary.href} 
            variant="primary" 
            size="sm"
            className="text-xs sm:text-sm md:text-base px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 w-full sm:w-auto"
          >
            {cta.primary.text}
          </AnimatedButton>
          <AnimatedButton 
            href={cta.secondary.href} 
            variant="secondary" 
            size="sm"
            className="text-xs sm:text-sm md:text-base px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 w-full sm:w-auto"
          >
            {cta.secondary.text}
          </AnimatedButton>
        </motion.div>
      </motion.div>
    </section>
  );
};

