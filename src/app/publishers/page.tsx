"use client";

import { CTASection } from "@/components/sections/CTASection";
import { AnimatedCard } from "@/components/common/AnimatedCard";
import { AnimatedText } from "@/components/common/AnimatedText";
import { publishersData } from "@/data/publishers";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/animations/variants";

export default function PublishersPage() {
  const offers = publishersData.offers.map((offer) => ({
    title: offer.title,
    description: offer.description,
    icon: "✓",
  }));

  return (
    <>
      {/* Hero Section — transparent for global MeteorsBackground */}
      <section className="pt-32 pb-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto"
          >
            <AnimatedText
              variant="h1"
              className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              {publishersData.intro.title}
            </AnimatedText>
            <AnimatedText
              variant="p"
              className="text-xl text-gray-300"
              delay={0.2}
            >
              {publishersData.intro.description}
            </AnimatedText>
          </motion.div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              What We Offer
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {publishersData.offers.map((offer, index) => (
              <motion.div key={index} variants={staggerItem}>
                <AnimatedCard hover3d={true} delay={index * 0.1} className="bg-white/5 backdrop-blur-md border border-white/10">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-white">
                        {offer.title}
                      </h3>
                      <p className="text-gray-300">
                        {offer.description}
                      </p>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who Can Apply */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {publishersData.requirements.title}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            {publishersData.requirements.items.map((item, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="flex items-center space-x-4 mb-4"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-lg text-gray-300">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Monetize Your Account?"
        description="Join our network of trusted publishers and start earning recurring income."
        primaryCTA={publishersData.cta}
      />
    </>
  );
}

