"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Fake UI content for each monitor
function ChatUI() {
  return (
    <div className="p-2 h-full flex flex-col gap-1.5">
      <div className="h-2 w-16 rounded bg-blue-300/40" />
      <div className="flex-1 flex flex-col gap-1.5 justify-end">
        <div className="h-2 w-20 rounded bg-gray-300/50 self-start" />
        <div className="h-2 w-14 rounded bg-blue-300/30 self-end" />
        <div className="h-2 w-24 rounded bg-gray-300/50 self-start" />
        <div className="h-2 w-16 rounded bg-blue-300/30 self-end" />
        <div className="h-2 w-18 rounded bg-gray-300/50 self-start" />
      </div>
      <div className="h-3 rounded bg-gray-200/40 mt-auto" />
    </div>
  );
}

function CodeUI() {
  return (
    <div className="p-2 h-full flex flex-col gap-1">
      <div className="flex gap-1 items-center mb-1">
        <div className="h-1.5 w-10 rounded bg-blue-300/30" />
        <div className="h-1.5 w-8 rounded bg-gray-300/20" />
        <div className="h-1.5 w-12 rounded bg-gray-300/20" />
      </div>
      {[20, 28, 16, 24, 12, 32, 20, 28, 14, 24].map((w, i) => (
        <div key={i} className="flex gap-1.5 items-center">
          <div className="h-1 w-3 rounded bg-gray-400/20 shrink-0" />
          <div
            className="h-1.5 rounded"
            style={{
              width: `${w * 3}px`,
              maxWidth: "100%",
              backgroundColor:
                i % 3 === 0
                  ? "rgba(96,165,250,0.3)"
                  : i % 3 === 1
                  ? "rgba(59,130,246,0.25)"
                  : "rgba(156,163,175,0.25)",
            }}
          />
        </div>
      ))}
    </div>
  );
}

function BrowserUI() {
  return (
    <div className="p-2 h-full flex flex-col gap-1.5">
      <div className="h-2.5 rounded bg-gray-200/40 flex items-center px-1">
        <div className="h-1 w-16 rounded bg-gray-300/50" />
      </div>
      <div className="flex gap-1.5 flex-1">
        <div className="flex-1 flex flex-col gap-1">
          <div className="h-8 rounded bg-blue-200/20" />
          <div className="h-1.5 w-full rounded bg-gray-300/30" />
          <div className="h-1.5 w-3/4 rounded bg-gray-300/30" />
          <div className="h-1.5 w-5/6 rounded bg-gray-300/30" />
        </div>
        <div className="w-10 flex flex-col gap-1">
          <div className="h-6 rounded bg-gray-200/30" />
          <div className="h-6 rounded bg-gray-200/30" />
        </div>
      </div>
    </div>
  );
}

type MonitorId = "left" | "center" | "right";

interface MonitorProps {
  id: MonitorId;
  active: boolean;
  onHover: (id: MonitorId) => void;
  children: React.ReactNode;
  className?: string;
}

function Monitor({ id, active, onHover, children, className = "" }: MonitorProps) {
  return (
    <div
      className={`relative cursor-pointer ${className}`}
      onMouseEnter={() => onHover(id)}
    >
      {/* Monitor body */}
      <div className="relative rounded-lg overflow-hidden border border-gray-200/80 bg-white shadow-lg">
        {/* Title bar */}
        <div className="h-5 bg-gray-100/80 flex items-center px-2 gap-1 border-b border-gray-200/50">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400/70" />
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400/70" />
          <div className="w-1.5 h-1.5 rounded-full bg-green-400/70" />
        </div>
        {/* Content area */}
        <div className="aspect-[16/10] bg-gradient-to-br from-gray-50 to-white">
          {children}
        </div>
        {/* Dim overlay */}
        <motion.div
          className="absolute inset-0 bg-black/60 rounded-lg pointer-events-none"
          initial={false}
          animate={{ opacity: active ? 0 : 1 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      </div>
      {/* Monitor stand */}
      <div className="mx-auto w-4 h-2 bg-gray-300/60 rounded-b-sm" />
      <div className="mx-auto w-8 h-0.5 bg-gray-300/50 rounded-full" />
    </div>
  );
}

export default function MonitorDemo() {
  const [activeMonitor, setActiveMonitor] = useState<MonitorId>("center");
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleHover = useCallback((id: MonitorId) => {
    setActiveMonitor(id);
    if (!hasInteracted) setHasInteracted(true);
  }, [hasInteracted]);

  return (
    <div className="relative select-none">
      {/* Monitors row */}
      <div className="flex items-end justify-center gap-2 sm:gap-3">
        {/* Left monitor — smaller, hidden on very small screens */}
        <Monitor
          id="left"
          active={activeMonitor === "left"}
          onHover={handleHover}
          className="w-28 sm:w-36 md:w-44 hidden sm:block"
        >
          <ChatUI />
        </Monitor>

        {/* Center monitor — largest */}
        <Monitor
          id="center"
          active={activeMonitor === "center"}
          onHover={handleHover}
          className="w-48 sm:w-56 md:w-72"
        >
          <CodeUI />
        </Monitor>

        {/* Right monitor — smaller, hidden on very small screens */}
        <Monitor
          id="right"
          active={activeMonitor === "right"}
          onHover={handleHover}
          className="w-28 sm:w-36 md:w-44 hidden sm:block"
        >
          <BrowserUI />
        </Monitor>
      </div>

      {/* Desk surface line */}
      <div className="mt-1 mx-auto w-4/5 h-px bg-gradient-to-r from-transparent via-gray-300/60 to-transparent" />

      {/* Hover hint */}
      <AnimatePresence>
        {!hasInteracted && (
          <motion.p
            className="text-xs text-gray-400 text-center mt-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            Hover a monitor to focus
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
