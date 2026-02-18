"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { AnimatedButton } from "@/components/common/AnimatedButton";
import { AnimatedCard } from "@/components/common/AnimatedCard";
import { fadeInUp, staggerContainer, staggerItem } from "@/animations/variants";

function ContactForm() {
  const searchParams = useSearchParams();
  const [formType, setFormType] = useState<"publisher" | "client" | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    accountAge: "",
    appsLive: "",
    message: "",
  });

  useEffect(() => {
    const type = searchParams.get("type");
    if (type === "publisher" || type === "client") {
      setFormType(type);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your submission! We'll get back to you soon.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="pt-32 pb-24 bg-transparent min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-300">
            Choose your inquiry type below
          </p>
        </motion.div>

        {/* Form Type Selection */}
        {!formType && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          >
            <motion.div variants={staggerItem}>
              <AnimatedCard
                hover3d={true}
                className="text-center cursor-pointer bg-white/5 backdrop-blur-md border border-white/10"
                onClick={() => setFormType("publisher")}
              >
                <div className="text-5xl mb-4">📱</div>
                <h3 className="text-2xl font-bold mb-2 text-white">
                  Publisher Application
                </h3>
                <p className="text-gray-300 mb-4">
                  Apply to become a publisher in our network
                </p>
                <AnimatedButton variant="primary">Apply Now</AnimatedButton>
              </AnimatedCard>
            </motion.div>

            <motion.div variants={staggerItem}>
              <AnimatedCard
                hover3d={true}
                className="text-center cursor-pointer bg-white/5 backdrop-blur-md border border-white/10"
                onClick={() => setFormType("client")}
              >
                <div className="text-5xl mb-4">💼</div>
                <h3 className="text-2xl font-bold mb-2 text-white">
                  Client Inquiry
                </h3>
                <p className="text-gray-300 mb-4">
                  Request publishing capacity for your apps
                </p>
                <AnimatedButton variant="primary">Get Started</AnimatedButton>
              </AnimatedCard>
            </motion.div>
          </motion.div>
        )}

        {/* Form */}
        {formType && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <AnimatedCard className="bg-white/5 backdrop-blur-md border border-white/10">
              <div className="mb-6">
                <button
                  onClick={() => setFormType(null)}
                  className="text-blue-400 hover:underline flex items-center"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to selection
                </button>
              </div>

              <h2 className="text-3xl font-bold mb-6 text-white">
                {formType === "publisher"
                  ? "Publisher Application"
                  : "Client Inquiry"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Country *
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {formType === "publisher" && (
                  <>
                    <div>
                      <label
                        htmlFor="accountAge"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Account Age (months) *
                      </label>
                      <input
                        type="number"
                        id="accountAge"
                        name="accountAge"
                        required
                        value={formData.accountAge}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appsLive"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Apps Currently Live *
                      </label>
                      <input
                        type="number"
                        id="appsLive"
                        name="appsLive"
                        required
                        value={formData.appsLive}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="relative inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 overflow-hidden group px-8 py-4 text-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl"
                  >
                    <span className="relative z-10">Submit Application</span>
                    <motion.div
                      className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </button>
                </div>
              </form>
            </AnimatedCard>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ContactForm />
    </Suspense>
  );
}
