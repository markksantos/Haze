"use client";

import { motion } from "framer-motion";
import { Star } from "@phosphor-icons/react";

export default function SocialProof() {
  return (
    <section className="border-y border-gray-100 bg-gray-50/50">
      <motion.div
        className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="text-sm font-medium text-gray-500 tracking-wide uppercase">
          Trusted by Mac power users
        </p>

        <div className="flex items-center gap-2">
          {/* Avatar stack */}
          <div className="flex -space-x-2">
            {["bg-blue-400", "bg-blue-300", "bg-sky-300", "bg-cyan-300", "bg-blue-200"].map(
              (bg, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full ${bg} border-2 border-white`}
                />
              )
            )}
          </div>
          <span className="text-sm text-gray-500 ml-1">1,200+ downloads</span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} weight="fill" className="text-amber-400" />
            ))}
          </div>
          <span className="text-sm text-gray-500">4.9 on the App Store</span>
        </div>
      </motion.div>
    </section>
  );
}
