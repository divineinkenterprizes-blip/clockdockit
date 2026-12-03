import Link from "next/link";

export function OnboardingNav({ step }: { step: 1 | 2 | 3 | 4 }) {
  const steps = [
    { num: 1, label: "Welcome", href: "/welcome" },
    { num: 2, label: "Instructions", href: "/instructions" },
    { num: 3, label: "Sample Test", href: "/sample" },
    { num: 4, label: "Pricing & Sign Up", href: "/start" },
  ];
  return (
    <header className="max-w-4xl mx-auto mb-4">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <Link href="/welcome" className="text-base font-semibold tracking-tight text-[#4C545E]" className="flex items-center gap-2"><img src="/clockdockit-logo-header-256.png" alt="ClockDockIt" className="h-11 w-11 rounded-xl object-cover mix-blend-multiply" /><span>ClockDockIt</span></Link>
        <div className="flex items-center gap-2">
          <Link href="/?tab=feed" className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-b from-[#7EB095] to-[#63967B] hover:from-[#89BA9F] hover:to-[#6DA085] text-white shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.55),0_4px_12px_rgba(99,150,123,0.22)] border border-white/40 transition whitespace-nowrap">Sign In</Link>
          <Link href="/?tab=feed" className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/80 text-slate-600 ring-1 ring-slate-200/80 hover:bg-white transition whitespace-nowrap">Workspace &rarr;</Link>
        </div>
      </div>
      <nav className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((s) => (
          <Link key={s.num} href={s.href} className={`rounded-full px-4 py-2 text-center text-xs sm:text-sm font-medium transition ${s.num === step ? "bg-gradient-to-b from-[#7EB095] to-[#63967B] hover:from-[#89BA9F] hover:to-[#6DA085] text-white shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.55),0_4px_12px_rgba(99,150,123,0.22)] border border-white/40" : "bg-white/80 backdrop-blur-md text-slate-600 ring-1 ring-slate-200/80 hover:bg-white"}`}>
            <span className="opacity-70 mr-1">{s.num}.</span><span>{s.label}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}


