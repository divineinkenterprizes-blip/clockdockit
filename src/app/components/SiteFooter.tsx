import React from 'react';
import { Clock } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-300 bg-slate-100 py-8 px-4 text-center text-xs text-slate-600">
      <div className="max-w-4xl mx-auto space-y-3">
        <div className="flex flex-col items-center justify-center gap-1.5 text-slate-600 font-semibold text-sm">
          <p className="flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-[#4878B3] shrink-0" />
            <span>ClockDockIt (clockdockit.org) is an interactive computer service under 47 U.S.C. 230 and a self-help organizational tool.</span>
          </p>
          <p className="text-[#8B1E24] font-bold tracking-wide">
            ClockDockIt is not a law firm, CPA firm, or financial advisor.
          </p>
        </div>
        <p>
          Copyright 2026 DivineInkEnterprizes &bull; ClockDockIt. All Rights Reserved.<br />Legal, Support, Bugs & Refunds:{" "}
          <a href="mailto:ClockDockIt@clockdockit.org" className="text-[#4878B3] font-medium underline hover:opacity-80">ClockDockIt@clockdockit.org</a>
        </p>
        <p className="text-xs text-slate-600">
          Operated by Deborah McGinley &bull; DivineInkEnterprizes &bull;{" "}
          <a href="mailto:admin@clockdockit.org" className="underline hover:opacity-80">admin@clockdockit.org</a>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs sm:gap-3 font-medium text-slate-600 pt-1">
          <a href="/terms" className="hover:underline">Terms of Service</a>
          <span>&bull;</span>
          <a href="/privacy" className="hover:underline">Privacy Policy</a>
          <span>&bull;</span>
          <a href="/support" className="hover:underline">Support & Refunds</a>
        </div>
      </div>
    </footer>
  );
}


