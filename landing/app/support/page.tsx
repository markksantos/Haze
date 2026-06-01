import type { Metadata } from "next";
import { SUPPORT_EMAIL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Support — Haze",
  description: "Get help with Haze, the macOS monitor dimming app.",
};

export default function Support() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-32">
      <h1 className="text-3xl font-semibold tracking-tight mb-4">Support</h1>
      <p className="text-gray-500 mb-12">
        Need help with Haze? We&apos;re here for you.
      </p>

      <div className="space-y-8">
        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="font-semibold text-lg mb-2">Contact Us</h2>
          <p className="text-sm text-gray-500 mb-3">
            For bug reports, feature requests, or general questions:
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center text-sm text-blue-400 font-medium hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
          <p className="text-xs text-gray-400 mt-2">
            We typically respond within 24 hours.
          </p>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="font-semibold text-lg mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-1">
                Haze isn&apos;t dimming my monitors
              </h3>
              <p className="text-sm text-gray-500">
                Make sure Haze has Accessibility permissions enabled. Go to
                System Settings &rarr; Privacy &amp; Security &rarr;
                Accessibility and ensure Haze is toggled on. You may need to
                restart the app after granting permissions.
              </p>
            </div>
            <div className="h-px bg-gray-100" />
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-1">
                How do I adjust the dim level?
              </h3>
              <p className="text-sm text-gray-500">
                Click the Haze icon in your menu bar to open the popover. Use
                the opacity sliders to set dim levels for each connected
                display.
              </p>
            </div>
            <div className="h-px bg-gray-100" />
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-1">
                Does Haze work with external monitors?
              </h3>
              <p className="text-sm text-gray-500">
                Yes. Haze supports any number of connected displays — built-in,
                external, or a mix. Each monitor can have its own dim level.
              </p>
            </div>
            <div className="h-px bg-gray-100" />
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-1">
                Can I get a refund?
              </h3>
              <p className="text-sm text-gray-500">
                Yes. If Haze isn&apos;t right for you, email us within 14 days
                of purchase and we&apos;ll issue a full refund — no questions
                asked.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="font-semibold text-lg mb-2">System Requirements</h2>
          <ul className="text-sm text-gray-500 space-y-1.5">
            <li>macOS 13 Ventura or later</li>
            <li>Any Mac with multiple displays (or a single external display)</li>
            <li>Accessibility permissions required</li>
          </ul>
        </section>
      </div>

      <div className="mt-12 pt-6 border-t border-gray-100">
        <a
          href="/"
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          &larr; Back to Haze
        </a>
      </div>
    </main>
  );
}
