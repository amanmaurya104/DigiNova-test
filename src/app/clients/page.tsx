"use client";

import { CTASection } from "@/components/sections/CTASection";
import { AnimatedCard } from "@/components/common/AnimatedCard";
import { AnimatedText } from "@/components/common/AnimatedText";
import { clientsData } from "@/data/clients";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/animations/variants";

export default function ClientsPage() {
  const benefits = clientsData.benefits.map((benefit) => ({
    title: benefit.title,
    description: benefit.description,
    icon: "🚀",
  }));

  return (
    <>
      {/* Pain Point Section — transparent for global MeteorsBackground */}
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
              className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"
            >
              {clientsData.painPoint.title}
            </AnimatedText>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {clientsData.solution.title}
            </h2>
            <p className="text-xl text-gray-300">
              {clientsData.solution.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why This Works */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Why This Works
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {clientsData.benefits.map((benefit, index) => (
              <motion.div key={index} variants={staggerItem}>
                <AnimatedCard hover3d={true} delay={index * 0.1} className="bg-white/5 backdrop-blur-md border border-white/10">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-white">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-300">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {clientsData.models.title}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            {clientsData.models.items.map((item, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="flex items-center space-x-4 mb-4"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
        title="Ready to Scale Your Publishing?"
        description="Get started with our distributed publishing network today."
        primaryCTA={clientsData.cta}
      />
    </>
  );
}

