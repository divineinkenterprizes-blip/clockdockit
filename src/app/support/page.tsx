export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#4A5568] py-10 px-4">
      <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-7 sm:p-10">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <a href="/?tab=feed" className="text-sm font-semibold text-slate-600 hover:text-[#4A5568]">
            &larr; Back to ClockDockIt.org
          </a>
          <span className="text-xs font-medium text-slate-500">Customer Support</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#4A5568] tracking-tight">Support & Billing Help</h1>
        <p className="mt-2 text-sm text-slate-600">
          Direct assistance from <strong>Deborah McGinley</strong>, Sole Proprietor of <strong>DivineInkEnterprizes</strong>.
        </p>

        <div className="mt-6 space-y-4 text-sm text-slate-600 leading-relaxed">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5">
            <h2 className="text-base font-bold text-[#4A5568]">Contact Support</h2>
            <p className="mt-1">
              Email: <a href="mailto:admin@ClockDockIt.org" className="underline font-semibold text-[#4A5568]">admin@ClockDockIt.org</a>
            </p>
            <p className="mt-1 text-xs text-slate-500">Typical response time: within 1 business day.</p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5">
            <h2 className="text-base font-bold text-[#4A5568]">Download & Automatic Refund Guarantee</h2>
            <p className="mt-1">
              Every purchased item includes ongoing access without needing to rebuy. If a technical download issue prevents
              your file from saving after two (2) attempts, we issue a full 100% refund automatically or upon verification.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}


