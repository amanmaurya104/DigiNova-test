"use client";

import { motion } from "framer-motion";
import { AnimatedCard } from "@/components/common/AnimatedCard";
import { staggerContainer, staggerItem } from "@/animations/variants/stagger";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface FeatureWaveProps {
  features: Feature[];
  title?: string;
  subtitle?: string;
}

export const FeatureWave = ({
  features,
  title = "Why Choose Us",
  subtitle,
}: FeatureWaveProps) => {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            {title && (
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={staggerItem}>
              <AnimatedCard
                hover3d={true}
                delay={index * 0.1}
                className="text-center h-full flex flex-col items-center justify-center bg-white/5 backdrop-blur-md border border-white/10"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-300">
                  {feature.description}
                </p>
              </AnimatedCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

