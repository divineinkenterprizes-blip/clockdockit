export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F7F9F8] py-12 px-4 sm:px-6 text-slate-700">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-sm ring-1 ring-slate-200 space-y-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <a href="/" className="font-semibold text-[#63967B] hover:underline">&larr; Back to ClockDockIt.org</a>
          <span>Effective: December 2026</span>
        </div>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500">Operated by <strong className="text-slate-700">Deborah McGinley</strong>, Sole Proprietor of <strong className="text-slate-700">DivineInkEnterprizes</strong></p>
        </div>
        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-[#4A5568]">1. How Your Time &amp; Earnings Data Is Handled</h2>
          <p>ClockDockIt.org is built with privacy first. Your active timer state, logged work sessions, break timestamps, hourly rates, cap settings, and expense entries are stored directly in your own browser on your device so you stay in full control of your records. We never sell, rent, or trade your personal records, work logs, or financial inputs to third parties.</p>
        </section>        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-[#4A5568]">2. Local Exports &amp; Record Deletion</h2>
          <p>You can export your monthly reports as PDF or CSV files directly to your own device, or mark individual sessions as void/incorrect or permanently delete any session, break, or expense entry at any time inside your workspace.</p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-[#4A5568]">3. Payment Processing</h2>
          <p>All one-time license card details ($15 Personal Lifetime / $99 Pro &amp; Advocate) are processed directly by Stripe. ClockDockIt.org never stores full credit or debit card numbers on our servers.</p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-[#4A5568]">4. Privacy &amp; Data Requests</h2>
          <p>If you have any questions about your privacy or wish to request deletion of any support or purchase records, contact <a href="mailto:admin@ClockDockIt.org" className="underline font-medium text-slate-800">admin@ClockDockIt.org</a>.</p>
        </section>
      </div>
    </main>
  );
}