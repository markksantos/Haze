"use client";

import { motion } from "framer-motion";
import { Star } from "@phosphor-icons/react";

const testimonials = [
  {
    quote:
      "I run a 3-monitor setup for trading and Haze is the only app that makes it manageable. The inactive screens just fade away.",
    name: "Alex M.",
    role: "Day Trader",
    stars: 5,
  },
  {
    quote:
      "Finally something that handles multi-monitor focus the way macOS should have from the start. Dead simple, works perfectly.",
    name: "Priya K.",
    role: "Software Engineer",
    stars: 5,
  },
  {
    quote:
      "Haze + an ultrawide + a side monitor is chef's kiss. I set the side panel to 40% dim and it's just enough to keep me focused.",
    name: "Jordan L.",
    role: "Video Editor",
    stars: 5,
  },
  {
    quote:
      "Lightweight, no CPU impact, and it actually disappears from screenshots. Exactly what I needed.",
    name: "Sam R.",
    role: "Designer",
    stars: 5,
  },
  {
    quote:
      "I was skeptical about paying for something so simple, but the smooth fade transitions sold me. It just feels right.",
    name: "Taylor W.",
    role: "Product Manager",
    stars: 4,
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

export default function Testimonials() {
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
            Loved by{" "}
            <span className="font-serif italic text-blue-400">
              focused people
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              className="break-inside-avoid glass-card p-6 transition-shadow hover:shadow-xl"
              variants={item}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex mb-3">
                {[...Array(t.stars)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    weight="fill"
                    className="text-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-medium text-sm">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
