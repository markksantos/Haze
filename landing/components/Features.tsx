"use client";

import { motion } from "framer-motion";
import {
  Crosshair,
  WaveSine,
  CursorClick,
  SlidersHorizontal,
  Camera,
  Tray,
} from "@phosphor-icons/react";
import { type ReactNode } from "react";

const features: {
  icon: ReactNode;
  title: string;
  description: string;
  size: "lg" | "md" | "sm";
}[] = [
  {
    icon: <Crosshair size={28} weight="duotone" />,
    title: "Focus tracking",
    description:
      "Haze detects which monitor has your active window and dims the rest in real-time.",
    size: "lg",
  },
  {
    icon: <WaveSine size={28} weight="duotone" />,
    title: "Smooth fade animations",
    description:
      "Configurable fade speed so transitions feel natural, not jarring.",
    size: "sm",
  },
  {
    icon: <CursorClick size={28} weight="duotone" />,
    title: "Click-through overlays",
    description:
      "Dimmed monitors stay fully interactive. Click through the overlay to switch focus.",
    size: "sm",
  },
  {
    icon: <Tray size={28} weight="duotone" />,
    title: "Menu bar native",
    description:
      "Lives quietly in your menu bar. Toggle dimming, adjust opacity, and configure shortcuts — all in one popover.",
    size: "md",
  },
  {
    icon: <SlidersHorizontal size={28} weight="duotone" />,
    title: "Per-display settings",
    description:
      "Set different dim levels for each monitor. Your ultrawide might need less dimming than a side display.",
    size: "md",
  },
  {
    icon: <Camera size={28} weight="duotone" />,
    title: "Screenshot invisible",
    description:
      "Haze overlays don't appear in screenshots or screen recordings. Clean captures every time.",
    size: "lg",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const sizeClasses: Record<string, string> = {
  lg: "sm:col-span-2 sm:row-span-1",
  md: "sm:col-span-1 sm:row-span-1",
  sm: "sm:col-span-1 sm:row-span-1",
};

export default function Features() {
  return (
    <section id="features" className="py-[120px] sm:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            Everything you need,{" "}
            <span className="font-serif italic text-blue-400">
              nothing you don&apos;t
            </span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Haze is designed to do one thing perfectly — reduce visual noise
            across your monitors.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className={`group p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg hover:shadow-blue-400/5 transition-shadow ${sizeClasses[feature.size]}`}
              variants={item}
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-400 flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
