'use client';
import React from 'react';
import Link from 'next/link';

const tiers = [
  {
    name: 'Free Try-Out',
    badge: 'No Card Required',
    popular: false,
    label: 'TEST DRIVE WORKSPACE',
    price: '$0 Free',
    note: 'Try the live timer and gross-to-net calculator.',
    features: [
      'One-Click Work Session Timer',
      'Live Gross-to-Net Income Calculator',
      'Weekly & Monthly Hour-Ceiling Preview',
      'Zero Credit Card Required',
    ],
    cta: 'Try Free Now \u2192',
    href: '/start',
  },
  {
    name: 'Personal Lifetime',
    badge: 'Most Popular',
    popular: true,
    label: 'ONE-TIME LIFETIME ACCESS',
    price: '$15 One-Time',
    note: 'Built for freelancers, gig workers & benefit recipients.',
    features: [
      'Unlimited One-Click Session Logs',
      'Gross-to-Net Pay & Expense Tracker',
      'Benefit-Cap & Hour-Ceiling Alerts',
      'Lifetime Access \u2014 Never Rebuy',
    ],
    cta: 'Get Lifetime $15 \u2192',
    href: '/start',
  },
  {
    name: 'Pro & Advocate',
    badge: 'Multi-Client',
    popular: false,
    label: 'ONE-TIME MULTI-CLIENT SUITE',
    price: '$99 One-Time',
    note: 'Track multiple clients, job sites, or case logs.',
    features: [
      'Up to 75 Separate Client Profiles',
      'Custom Hourly Rates & Expense Rules',
      'Consolidated Monthly PDF/CSV Reports',
      'Lifetime Access \u2014 Zero Subscriptions',
    ],
    cta: 'Get Pro Lifetime $99 \u2192',
    href: '/start',
  },
];
export default function PricingTiers() {
  return (
    <section id="pricing" className="py-8 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#63967B]">Transparent Lifetime Pricing</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-700">Pay Once. Track Forever.</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {tiers.map((t) => (
          <div key={t.name} className={"rounded-3xl p-5 flex flex-col justify-between bg-white border transition " + (t.popular ? "border-[#63967B] ring-2 ring-[#63967B]/20 shadow-md" : "border-slate-200 shadow-sm")}>
            <div>
              <span className={"inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full " + (t.popular ? "bg-[#63967B] text-white" : "bg-slate-100 text-slate-600")}>{t.badge}</span>
              <h3 className="mt-3 text-lg font-bold text-slate-500">{t.name}</h3>
              <p className="mt-1 text-xs text-slate-600">{t.note}</p>
              <div className="mt-4 rounded-2xl p-4 border border-slate-200 bg-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{t.label}</span>
                <div className="mt-0.5 text-2xl font-extrabold text-slate-500">{t.price}</div>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2"><span className="text-[#63967B] font-bold shrink-0">&#10003;</span><span>{f}</span></li>
                ))}
              </ul>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 text-center">
              <Link href={t.href} className={"inline-block px-5 text-center py-1.5 px-2.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition " + (t.popular ? "bg-gradient-to-b from-[#7EB095] to-[#63967B] text-white shadow-sm" : "bg-white text-slate-600 border border-slate-300 hover:bg-slate-50")}>{t.cta}</Link>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-[11px] text-slate-500">Zero recurring subscriptions: pay once for lifetime access, with automatic refund protection if a report download ever fails.</p>
    </section>
  );
}

