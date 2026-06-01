"use client";

import { motion } from "framer-motion";
import { DOWNLOAD_URL } from "@/lib/links";

export default function Nav() {
  return (
    <nav className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
      <motion.div
        className="px-5 py-3 flex items-center justify-between w-full max-w-2xl bg-white/90 backdrop-blur-md border border-gray-200/60 rounded-2xl shadow-sm will-change-transform"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <a href="#" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center shadow-sm shadow-blue-400/30">
            <span className="text-white text-xs font-bold">H</span>
          </div>
          <span className="font-semibold text-sm text-gray-900">Haze</span>
        </a>

        <div className="hidden sm:flex items-center gap-6 text-sm text-gray-500">
          <a
            href="#features"
            className="hover:text-gray-900 transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="hover:text-gray-900 transition-colors"
          >
            Pricing
          </a>
        </div>

        <a
          href={DOWNLOAD_URL}
          className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-400 text-white text-sm font-medium shadow-sm shadow-blue-400/20 hover:shadow-blue-400/40 transition-shadow"
        >
          Download
        </a>
      </motion.div>
    </nav>
  );
}
