"use client";

import { motion } from "framer-motion";

function MenuBarMockup() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* macOS menu bar */}
      <div className="h-7 bg-gray-100 flex items-center justify-between px-4 border-b border-gray-200/60">
        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded bg-gray-300" />
          <div className="h-2.5 w-10 rounded bg-gray-300/60" />
          <div className="h-2.5 w-7 rounded bg-gray-300/40" />
          <div className="h-2.5 w-8 rounded bg-gray-300/40" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded bg-gray-300/50" />
          <div className="h-2.5 w-2.5 rounded bg-gray-300/50" />
          <div className="h-2.5 w-2.5 rounded bg-gray-300/50" />
          <div className="w-4 h-4 rounded bg-blue-400/80 flex items-center justify-center">
            <span className="text-white text-[7px] font-bold">H</span>
          </div>
        </div>
      </div>
      {/* Desktop area with popover */}
      <div className="flex-1 flex items-start justify-end px-4 pt-2 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-52 rounded-xl bg-white shadow-2xl border border-gray-200/80 p-4 flex flex-col gap-3">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-blue-400 flex items-center justify-center">
                <span className="text-white text-[6px] font-bold">H</span>
              </div>
              <div className="h-2.5 w-8 rounded bg-gray-800/70" />
            </div>
            <div className="w-8 h-4 rounded-full bg-blue-400 relative">
              <div className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-white" />
            </div>
          </div>
          <div className="h-px bg-gray-100" />
          {/* Display 1 */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="h-2 w-20 rounded bg-gray-500/50" />
              <div className="h-2 w-6 rounded bg-gray-400/30" />
            </div>
            <div className="h-2 rounded-full bg-gray-200 relative">
              <div className="absolute inset-y-0 left-0 w-3/5 rounded-full bg-blue-400/70" />
              <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400 border-2 border-white shadow-sm" style={{ left: "58%" }} />
            </div>
          </div>
          {/* Display 2 */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="h-2 w-16 rounded bg-gray-500/50" />
              <div className="h-2 w-6 rounded bg-gray-400/30" />
            </div>
            <div className="h-2 rounded-full bg-gray-200 relative">
              <div className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-blue-400/70" />
              <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400 border-2 border-white shadow-sm" style={{ left: "38%" }} />
            </div>
          </div>
          <div className="h-px bg-gray-100" />
          {/* Bottom controls */}
          <div className="flex items-center justify-between">
            <div className="h-2 w-14 rounded bg-gray-400/40" />
            <div className="flex items-center gap-2">
              <div className="h-2 w-8 rounded bg-gray-300/40" />
              <div className="h-2 w-8 rounded bg-gray-300/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsMockup() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="w-full max-w-[280px] rounded-xl bg-white shadow-2xl border border-gray-200/80 overflow-hidden">
        {/* Title bar */}
        <div className="h-7 bg-gray-50 flex items-center px-3 gap-1.5 border-b border-gray-100">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
          <div className="h-2 w-14 rounded bg-gray-300/40 mx-auto" />
        </div>
        {/* Settings content */}
        <div className="p-4 flex flex-col gap-4">
          {/* Display list */}
          {[
            { name: "Built-in Display", pct: "0%", label: "Off" },
            { name: "LG UltraWide", pct: "60%", label: "60%" },
            { name: "Dell U2723QE", pct: "40%", label: "40%" },
          ].map((display) => (
            <div key={display.name} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="h-2 rounded bg-gray-600/50" style={{ width: `${display.name.length * 5}px`, maxWidth: "100%" }} />
                <span className="text-[8px] text-gray-400 font-medium">{display.label}</span>
              </div>
              <div className="h-2 rounded-full bg-gray-200 relative">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-blue-400/70"
                  style={{ width: display.pct }}
                />
                {display.pct !== "0%" && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400 border-2 border-white shadow-sm"
                    style={{ left: `calc(${display.pct} - 6px)` }}
                  />
                )}
              </div>
            </div>
          ))}
          <div className="h-px bg-gray-100 mt-1" />
          {/* Toggle options */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="h-2 w-24 rounded bg-gray-500/40" />
              <div className="w-7 h-4 rounded-full bg-blue-400 relative">
                <div className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-white" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="h-2 w-20 rounded bg-gray-500/40" />
              <div className="w-7 h-4 rounded-full bg-gray-300 relative">
                <div className="absolute left-0.5 top-0.5 w-3 h-3 rounded-full bg-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Screenshots() {
  return (
    <section className="py-[120px] sm:py-32 bg-gray-50/60">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            Simple by{" "}
            <span className="font-serif italic text-blue-400">design</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            A clean interface that stays out of your way until you need it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { label: "Menu Bar Popover", description: "Quick access to all controls from your menu bar", Component: MenuBarMockup },
            { label: "Display Settings", description: "Fine-tune dim levels per monitor", Component: SettingsMockup },
          ].map((shot, i) => (
            <motion.div
              key={shot.label}
              className="rounded-2xl overflow-hidden border border-gray-100 shadow-lg shadow-gray-200/40 bg-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: i * 0.15,
              }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <shot.Component />
              </div>
              <div className="px-5 py-4 border-t border-gray-100">
                <p className="text-sm font-semibold text-gray-900 mb-0.5">
                  {shot.label}
                </p>
                <p className="text-xs text-gray-400">
                  {shot.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
