"use client";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-12">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-1.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center shadow-sm shadow-blue-400/30">
                <span className="text-white text-xs font-bold">H</span>
              </div>
              <span className="font-semibold text-sm">Haze</span>
            </div>
            <p className="text-xs text-gray-400">
              Focus on what matters. Dim the rest.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#features" className="hover:text-gray-600 transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-gray-600 transition-colors">
              Pricing
            </a>
            <a href="/support" className="hover:text-gray-600 transition-colors">
              Support
            </a>
            <a href="/privacy" className="hover:text-gray-600 transition-colors">
              Privacy
            </a>
          </div>

          <p className="text-xs text-gray-300">
            &copy; {new Date().getFullYear()} Haze. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
