"use client";

import { motion } from "framer-motion";
import { Download, Eye, MoonStars } from "@phosphor-icons/react";

const steps = [
  {
    number: "1",
    icon: <Download size={24} weight="light" />,
    title: "Install Haze",
    description: "Download and drop into Applications. Haze lives in your menu bar — no dock clutter.",
  },
  {
    number: "2",
    icon: <Eye size={24} weight="light" />,
    title: "It detects your focus",
    description: "Haze watches which monitor has your active window. No setup, no configuration needed.",
  },
  {
    number: "3",
    icon: <MoonStars size={24} weight="light" />,
    title: "Inactive screens dim",
    description: "Everything else fades to your chosen opacity. Smooth, instant, and completely reversible.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function HowItWorks() {
  return (
    <section className="py-[120px] sm:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            Up and running in{" "}
            <span className="font-serif italic text-blue-400">seconds</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            No complex setup. No preferences to dig through. It just works.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="relative text-center"
              variants={item}
            >
              {/* Connector line between steps */}
              {i < steps.length - 1 && (
                <div className="hidden sm:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gray-200" />
              )}

              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-400 flex items-center justify-center mx-auto mb-4 relative">
                {step.icon}
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-blue-400 text-white text-[10px] font-bold flex items-center justify-center">
                  {step.number}
                </span>
              </div>
              <h3 className="font-semibold text-lg mb-1.5">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[260px] mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
