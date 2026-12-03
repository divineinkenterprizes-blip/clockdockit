"use client";
import React, { useState } from "react";
import Link from "next/link";
import { OnboardingNav } from "../components/OnboardingNav";

export default function SampleTestPage() {
  const [loaded, setLoaded] = useState(false);

  const loadSample = () => {
    try {
      localStorage.setItem("dc_profile_v1", JSON.stringify({ clientName: "Apex Design Studio (Sample)", hourlyRate: 35, monthlyHourCap: 45, monthlyIncomeCap: 1550 }));
      localStorage.setItem("dc_sessions_v1", JSON.stringify([
        { id: "ses-1", date: "2026-11-24", client: "Apex Design Studio", hours: 3.5, rate: 35, gross: 122.50, notes: "Logo vector cleanup & export" },
        { id: "ses-2", date: "2026-11-27", client: "Metro Delivery Gig", hours: 4.0, rate: 25, gross: 100.00, notes: "Afternoon route block" }
      ]));
      localStorage.setItem("dc_expenses_v1", JSON.stringify([
        { id: "exp-1", date: "2026-11-25", category: "Software / Tools", vendor: "Adobe Creative Cloud", amount: 22.99 },
        { id: "exp-2", date: "2026-11-27", category: "Transit / Mileage", vendor: "MetroCard & Fuel", amount: 18.50 }
      ]));
      setLoaded(true);
    } catch {}
  };

  const clearSample = () => {
    try { localStorage.removeItem("dc_profile_v1"); localStorage.removeItem("dc_sessions_v1"); localStorage.removeItem("dc_expenses_v1"); setLoaded(false); } catch {}
  };

  return (
    <main className="min-h-screen bg-[#ECEEF2] text-slate-600 py-10 px-4 sm:px-6">
      <OnboardingNav step={3} />
      <section className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-sm ring-1 ring-slate-200 space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#567086]">Step 3 of 4 &bull; Sample Test</p>
        <h1 className="text-2xl sm:text-3xl font-bold leading-tight">Test-Drive ClockDockIt With Sample Data</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">Click below to load a sample freelance profile, two timed work sessions, and business expenses so you can see the live gross-to-net calculator and hour-ceiling tracker in action.</p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={loadSample} style={{ background: "linear-gradient(180deg, #5A87B8 0%, #3F6C9E 100%)", color: "#F8F9FA", border: "1px solid #355D8A" }} className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:opacity-95 transition">Load Sample Sessions</button>
          <a href="/?tab=feed" className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-200 hover:bg-slate-300 text-slate-600 transition">Open Live Workspace &rarr;</a>
          {loaded && <button type="button" onClick={clearSample} className="px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-700 transition">Clear Sample</button>}
        </div>
        {loaded && <p className="rounded-2xl bg-emerald-50 ring-1 ring-emerald-200 p-4 text-sm text-emerald-900 font-medium">Sample work sessions loaded! Click Open Live Workspace above or continue to Pricing & Sign Up below.</p>}
        <div className="pt-4 flex items-center justify-between gap-3 border-t border-slate-100">
          <Link href="/instructions" className="px-3 py-1.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap bg-slate-100 hover:bg-slate-200 text-slate-600 transition">&larr; Back</Link>
          <a href="/start" style={{ background: "linear-gradient(180deg, #5E8F76 0%, #46735C 100%)", color: "#F8F9FA", border: "1px solid #3E6651" }} className="px-3 py-1.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap hover:opacity-95 transition">Pricing & Sign Up &rarr;</a>
        </div>
      </section>
    </main>
  );
}


