"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { textSlideUp, letterReveal } from "@/animations/variants/text";

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  variant?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  splitBy?: "word" | "letter" | "none";
}

export const AnimatedText = ({
  children,
  className = "",
  variant = "p",
  delay = 0,
  splitBy = "word",
}: AnimatedTextProps) => {
  const text = String(children);
  
  const splitText = () => {
    if (splitBy === "letter") {
      return text.split("").map((char, i) => (
        <motion.span
          key={i}
          variants={letterReveal}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ));
    } else if (splitBy === "word") {
      return text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          variants={letterReveal}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ));
    }
    return text;
  };

  const Component = variant;

  return (
    <motion.div
      variants={textSlideUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay }}
      className={className}
    >
      <Component>{splitBy !== "none" ? splitText() : children}</Component>
    </motion.div>
  );
};

