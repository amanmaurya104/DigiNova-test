"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeInUp } from "@/animations/variants/fade";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative bg-black border-t border-white/10 overflow-hidden"
    >
      {/* Subtle gradient glow at top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" aria-hidden />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-8">
          <div className="sm:col-span-2">
            <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              App Publishing Network
            </h3>
            <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed">
              Connecting App Owners with Trusted Publishers Worldwide. Built for scale, designed for success.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-400 mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/publishers", label: "For Publishers" },
                { href: "/clients", label: "For Clients" },
                { href: "/how-it-works", label: "How It Works" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 inline-block py-0.5 border-b border-transparent hover:border-blue-400/50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-400 mb-4 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-block py-0.5 border-b border-transparent hover:border-blue-400/50"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-block py-0.5 border-b border-transparent hover:border-blue-400/50"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} App Publishing Network. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

