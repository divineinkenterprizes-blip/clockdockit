import Link from 'next/link';
import { OnboardingNav } from '../components/OnboardingNav';

export default function InstructionsPage() {
  return (
    <main className="min-h-screen bg-[#ECEEF2] text-slate-600 py-10 px-4 sm:px-6">
      <OnboardingNav step={2} />
      <section className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-sm ring-1 ring-slate-200 space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#567086]">Step 2 of 4 &bull; Simple Instructions</p>
        <h1 className="text-2xl sm:text-3xl font-bold leading-tight">How ClockDockIt Works in 4 Easy Parts</h1>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
            <p className="font-bold text-slate-600">1. Client Rate & Benefit-Cap Setup</p>
            <p className="mt-1">Enter your hourly rate (or gig payout) and set an optional weekly or monthly hour/income ceiling so you stay safely within your target limits.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
            <p className="font-bold text-slate-600">2. One-Click Work Session Timer</p>
            <p className="mt-1">Tap Start when you begin working and Pause or Log when you finish. ClockDockIt timestamps every session automatically.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
            <p className="font-bold text-slate-600">3. Gross-to-Net Pay & Expense Calculator</p>
            <p className="mt-1">Log mileage, supplies, or software fees so ClockDockIt calculates your true net take-home pay automatically.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
            <p className="font-bold text-slate-600">4. One-Click Monthly PDF & CSV Summary</p>
            <p className="mt-1">Export a clean monthly time and earnings packet anytime for your own records, taxes, or benefit reporting.</p>
          </div>
        </div>
        <div className="pt-4 flex items-center justify-between gap-3">
          <Link href="/welcome" className="px-3 py-1.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap bg-slate-100 hover:bg-slate-200 text-slate-600 transition">&larr; Back</Link>
          <a href="/sample" style={{ background: "linear-gradient(180deg, #5A87B8 0%, #3F6C9E 100%)", color: "#F8F9FA", border: "1px solid #355D8A" }} className="px-3 py-1.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap hover:opacity-95 transition">Next: Try Sample Test &rarr;</a>
        </div>
      </section>
    </main>
  );
}


