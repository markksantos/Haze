"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import MonitorDemo from "./MonitorDemo";
import { DOWNLOAD_URL } from "@/lib/links";

const HeroBackground = dynamic(() => import("./HeroBackground"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-28 pb-[120px]">
        <motion.div
          className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-200/60 bg-blue-50/60 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-xs font-medium tracking-widest uppercase text-blue-400">
            macOS Menu Bar App
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-gray-900 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Dim the{" "}
          <span className="font-serif italic text-blue-400">
            distractions
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-gray-500 max-w-xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          Your Mac dims inactive monitors automatically. Focus on what matters.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          <motion.a
            href={DOWNLOAD_URL}
            className="inline-flex items-center px-8 py-3.5 rounded-full bg-blue-400 text-white font-medium text-base shadow-lg shadow-blue-400/25 hover:shadow-blue-400/40 transition-shadow"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Download for Mac
          </motion.a>
          <motion.a
            href="#features"
            className="inline-flex items-center px-8 py-3.5 rounded-full border border-gray-200 text-gray-600 font-medium text-base hover:border-gray-300 hover:text-gray-900 transition-colors"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            See how it works
          </motion.a>
        </motion.div>

        {/* Interactive monitor demo with subtle float */}
        <motion.div
          className="mt-16 mx-auto max-w-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{
            opacity: 1,
            y: [0, -6, 0],
          }}
          transition={{
            opacity: { duration: 0.8, ease: "easeOut", delay: 0.5 },
            y: {
              duration: 4,
              ease: "easeInOut",
              repeat: Infinity,
              delay: 1.3,
            },
          }}
        >
          <MonitorDemo />
        </motion.div>
      </div>
    </section>
  );
}
