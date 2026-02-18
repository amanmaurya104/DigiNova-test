"use client";

import { motion } from "framer-motion";
import { AnimatedCard } from "@/components/common/AnimatedCard";
import { fadeInLeft, fadeInRight, staggerContainer } from "@/animations/variants";

interface Step {
  number: string;
  title: string;
  description: string;
}

interface TimelineProps {
  title: string;
  subtitle?: string;
  steps: Step[];
}

export const Timeline = ({ title, subtitle, steps }: TimelineProps) => {
  return (
    <section className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              const variants = isEven ? fadeInLeft : fadeInRight;

              return (
                <motion.div
                  key={index}
                  variants={variants}
                  className={`relative flex items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-black transform md:-translate-x-1/2 z-10" />

                  {/* Content */}
                  <div
                    className={`w-full md:w-1/2 ${
                      isEven ? "md:pr-12 ml-16 md:ml-0" : "md:pl-12 ml-16 md:ml-auto"
                    }`}
                  >
                    <AnimatedCard className="relative bg-white/5 backdrop-blur-md border border-white/10">
                      <div className="flex items-start space-x-4">
                        <div className="text-4xl text-white">{step.number}</div>
                        <div>
                          <h3 className="text-2xl font-bold mb-2 text-white">
                            {step.title}
                          </h3>
                          <p className="text-gray-300">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </AnimatedCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

