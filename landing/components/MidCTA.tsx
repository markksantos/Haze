"use client";

import { motion } from "framer-motion";
import { DOWNLOAD_URL } from "@/lib/links";

export default function MidCTA() {
  return (
    <section className="py-[120px] sm:py-32">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            Ready to{" "}
            <span className="font-serif italic text-blue-400">focus?</span>
          </h2>
          <p className="text-gray-500 max-w-md mx-auto mb-8">
            Join thousands of Mac users who&apos;ve already simplified their
            multi-monitor workflow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href={DOWNLOAD_URL}
              className="inline-flex items-center px-8 py-3.5 rounded-full bg-blue-400 text-white font-medium text-base shadow-lg shadow-blue-400/25 hover:shadow-blue-400/40 transition-shadow"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Download for Mac
            </motion.a>
            <span className="text-sm text-gray-400">
              One-time purchase &middot; No subscription
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
