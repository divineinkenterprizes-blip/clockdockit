export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F7F9F8] py-12 px-4 sm:px-6 text-slate-700">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-sm ring-1 ring-slate-200 space-y-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <a href="/" className="font-semibold text-[#63967B] hover:underline">&larr; Back to ClockDockIt.org</a>
          <span>Effective: December 2026</span>
        </div>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
          <p className="text-xs text-slate-500">Operated by <strong className="text-slate-700">Deborah McGinley</strong>, Sole Proprietor of <strong className="text-slate-700">DivineInkEnterprizes</strong></p>
        </div>
        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-slate-900">1. Self-Help Time &amp; Earnings Software Only</h2>
          <p>ClockDockIt.org provides digital work-session timers, break logs, gross-to-net income estimators, expense tracking, and PDF/CSV report formatting tools. ClockDockIt.org and DivineInkEnterprizes are not a law firm, CPA firm, tax preparer, or benefits advisor, and using this software does not create a legal, fiduciary, or professional advisory relationship.</p>
        </section>        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-slate-900">2. User Ownership &amp; Accuracy of Time Logs</h2>
          <p>You retain 100% ownership of all work sessions, break timestamps, notes, expense entries, and reports you create inside ClockDockIt.org. ClockDockIt.org is a self-service recordkeeping tool only—you are solely responsible for reviewing, correcting, voiding, or verifying the accuracy of your own hours, breaks, rates, and thresholds before submitting any report to a client, employer, tax agency, or benefit program. For copyright or DMCA notices, contact <a href="mailto:admin@ClockDockIt.org" className="underline text-slate-800">admin@ClockDockIt.org</a>.</p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-slate-900">3. One-Time Payments, Lifetime Access &amp; Automatic Refund Guarantee</h2>
          <p>Paid plans ($15 Personal Lifetime / $99 Pro &amp; Advocate) are billed as a single one-time payment via Stripe with zero recurring subscriptions. Once purchased, you keep lifetime access to your tier without ever having to rebuy it. If a verified technical report-download failure occurs and persists after two (2) attempts, ClockDockIt.org issues a full 100% refund automatically or upon verification at <a href="mailto:admin@ClockDockIt.org" className="underline text-slate-800">admin@ClockDockIt.org</a>.</p>
        </section>        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-slate-900">4. Disclaimer of Warranties &amp; Limitation of Liability</h2>
          <p>The service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind. To the fullest extent permitted by New York law, neither Deborah McGinley nor DivineInkEnterprizes shall be liable for any indirect, incidental, consequential, or special damages—including missed benefit reporting deadlines, cap overages, lost local browser data, or third-party agency determinations. Total aggregate liability for any claim arising out of or relating to ClockDockIt.org shall not exceed the total fees paid by you to ClockDockIt.org during the six (6) months preceding the claim (or twenty-five dollars ($25.00) if you use a free tier).</p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-slate-600">
          <h2 className="text-base font-bold text-slate-900">5. Dispute Resolution, Binding Arbitration &amp; Class-Action Waiver</h2>
          <p>Before filing any formal claim, you agree to contact <a href="mailto:admin@ClockDockIt.org" className="underline text-slate-800">admin@ClockDockIt.org</a> and allow thirty (30) days to resolve the issue informally. Any unresolved dispute arising out of these Terms or your use of ClockDockIt.org shall be resolved exclusively through final, binding individual arbitration in Kings County (Brooklyn), New York, governed by New York State law, rather than in court—except that either party may bring an eligible individual claim in New York Small Claims Court. You waive any right to participate in a class action or representative proceeding.</p>
        </section>
      </div>
    </main>
  );
}