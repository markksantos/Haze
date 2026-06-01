"use client";

import { motion } from "framer-motion";
import { CheckCircle, ShieldCheck } from "@phosphor-icons/react";
import { DOWNLOAD_URL } from "@/lib/links";

const perks = [
  "One-time purchase",
  "All future updates included",
  "No subscriptions or tracking",
  "macOS Ventura & later",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-[120px] sm:py-32 bg-gray-50/60">
      <div className="max-w-md mx-auto px-6">
        <motion.div
          className="glass-card p-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-sm font-medium text-blue-400 uppercase tracking-wide mb-2">
            Simple pricing
          </p>
          <div className="mb-2">
            <span className="text-5xl font-bold tracking-tight">$3.99</span>
          </div>
          <p className="text-gray-500 text-sm mb-8">
            No subscriptions. No tracking. Just a better Mac.
          </p>

          <ul className="text-left space-y-3 mb-8">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2 text-sm">
                <CheckCircle
                  size={18}
                  weight="fill"
                  className="text-blue-400 flex-shrink-0"
                />
                <span className="text-gray-600">{perk}</span>
              </li>
            ))}
          </ul>

          <motion.a
            href={DOWNLOAD_URL}
            className="block w-full py-3.5 rounded-full bg-blue-400 text-white font-medium text-base shadow-lg shadow-blue-400/25 hover:shadow-blue-400/40 transition-shadow text-center"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Download for Mac
          </motion.a>

          {/* Guarantee badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-gray-400">
            <ShieldCheck size={16} weight="fill" className="text-green-500" />
            <span className="text-xs">14-day money-back guarantee</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
