import Link from 'next/link';
import { OnboardingNav } from '../components/OnboardingNav';

export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-[#ECEEF2] text-slate-600 py-10 px-4 sm:px-6">
      <OnboardingNav step={1} />
      <section className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-sm ring-1 ring-slate-200 space-y-6">
        <div className="flex items-center gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#567086]">Step 1 of 4 &bull; Welcome</p>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold leading-tight text-slate-600">Precision work-hour, benefit-cap & freelance income tracking made simple.</h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Whether you are a freelancer, gig worker, or tracking work hours alongside disability benefit limits, ClockDockIt gives you a one-click session timer, live gross-to-net pay calculator, and monthly hour-ceiling alerts in one clean workspace.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
            <p className="font-bold text-base text-slate-600">1. One-Click Timer</p>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">Start, pause, and log work blocks per client or job site in one tap.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
            <p className="font-bold text-base text-slate-600">2. Gross-to-Net Pay</p>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">Automatically deducts expenses and taxes to show real take-home pay.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
            <p className="font-bold text-base text-slate-600">3. Hour-Ceiling Alerts</p>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">Warns you before overbooking or crossing weekly/monthly income caps.</p>
          </div>
        </div>
        <div className="pt-4 flex justify-end">
          <Link href="/instructions" style={{ background: "linear-gradient(180deg, #8B96A6 0%, #6F7B8C 100%)", color: "#F8F9FA", border: "1px solid #687485", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -1px 2px rgba(15,23,42,0.18), 0 2px 5px rgba(15,23,42,0.12)" }} className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-sm hover:opacity-95 transition">
            Next: Read Simple Instructions &rarr;
          </Link>
        </div>
      </section>
    </main>
  );
}


