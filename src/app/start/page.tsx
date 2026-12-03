"use client";
import Link from "next/link";
import { OnboardingNav } from "../components/OnboardingNav";
import PricingTiers from "../components/PricingTiers";

export default function StartCasePage() {
  return (
    <main className="min-h-screen bg-[#F7F9F8] text-[#4C545E]">
      <OnboardingNav step={4} />
      <PricingTiers />
      <div className="max-w-3xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 gap-5 place-items-center pt-4 pb-10">
        <Link href="/sample" className="px-3 py-1.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap bg-white hover:bg-slate-50 text-slate-600 ring-1 ring-slate-200 transition">&larr; Back to Sample Test</Link>
        <Link href="/?tab=feed" className="px-3.5 py-1.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap bg-gradient-to-b from-[#7EB095] to-[#63967B] hover:from-[#89BA9F] hover:to-[#6DA085] text-white shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.55),0_4px_12px_rgba(99,150,123,0.22)] border border-white/40 text-white transition inline-flex items-center justify-center text-center">Workspace &rarr;</Link>
      </div>
    </main>
  );
}






