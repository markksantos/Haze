"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react";

const faqs = [
  {
    q: "How does Haze work?",
    a: "Haze places transparent overlays on your inactive monitors and adjusts their opacity based on which screen has focus. It's lightweight and runs natively as a macOS menu bar app.",
  },
  {
    q: "Does it require Accessibility permissions?",
    a: "Yes — Haze needs Accessibility access to detect which window and monitor is currently active. It never reads your screen content, only focus state.",
  },
  {
    q: "How many monitors does it support?",
    a: "Haze supports any number of connected displays. You can set individual dim levels for each monitor in the settings.",
  },
  {
    q: "What macOS version do I need?",
    a: "Haze requires macOS 14 Sonoma or later. It's built with native Swift and SwiftUI for the best performance.",
  },
  {
    q: "Can I get a refund?",
    a: "Absolutely. If Haze isn't right for you, reach out within 14 days of purchase and we'll refund you — no questions asked.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-medium text-gray-900 pr-4">{q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-400 flex-shrink-0"
        >
          <CaretDown size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-gray-500 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-[120px] sm:py-32">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Have{" "}
            <span className="font-serif italic text-blue-400">
              questions?
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.q} {...faq} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
