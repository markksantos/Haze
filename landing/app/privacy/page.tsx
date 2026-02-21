import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Haze",
  description: "Privacy policy for the Haze macOS app.",
};

export default function Privacy() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-32">
      <h1 className="text-3xl font-semibold tracking-tight mb-8">
        Privacy Policy
      </h1>
      <p className="text-sm text-gray-400 mb-8">
        Last updated: February 21, 2026
      </p>

      <div className="prose prose-gray prose-sm max-w-none space-y-6 text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Overview
          </h2>
          <p>
            Haze is a macOS menu bar app that dims inactive monitors. Your
            privacy is important to us. This policy explains what data Haze
            collects (or doesn&apos;t) and how it operates.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Data Collection
          </h2>
          <p>
            <strong>Haze does not collect, store, or transmit any personal
            data.</strong> The app runs entirely on your Mac. No analytics, no
            tracking, no telemetry, no network requests.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Accessibility Permissions
          </h2>
          <p>
            Haze requires macOS Accessibility access to detect which monitor
            has your active window. This permission is used solely to
            determine display focus state. Haze never reads, records, or
            transmits your screen content, keystrokes, or any other personal
            information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Third-Party Services
          </h2>
          <p>
            Haze does not integrate with any third-party analytics, advertising,
            or tracking services. No data is shared with any third party.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Data Storage
          </h2>
          <p>
            Your preferences (dim opacity, fade speed, per-display settings) are
            stored locally on your Mac using macOS UserDefaults. This data never
            leaves your device.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Children&apos;s Privacy
          </h2>
          <p>
            Haze does not collect data from anyone, including children under 13.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Changes to This Policy
          </h2>
          <p>
            If this policy changes, we will update the date above. Since Haze
            collects no data, meaningful changes are unlikely.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Contact</h2>
          <p>
            Questions about this policy? Email us at{" "}
            <a
              href="mailto:support@haze.app"
              className="text-blue-400 hover:underline"
            >
              support@haze.app
            </a>
            .
          </p>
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
