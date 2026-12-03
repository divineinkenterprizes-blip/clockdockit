"use client";

export default function BeginnerGuideBar() {
  const steps = [
    { num: "Step 1", label: "1-Tap Timer" },
    { num: "Step 2", label: "Shift & Pay Log" },
    { num: "Step 3", label: "Net Pay Calc" },
    { num: "Step 4", label: "Income Caps" },
    { num: "Step 5", label: "PDF / CSV Export" },
  ];

  return (
    <section className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 sm:p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#89A7BF]">
        Welcome to ClockDockIt &bull; Start Here
      </p>
      <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F] mt-1">
        1. Welcome ? 2. Beginner Guide ? 3. Sample Test ? 4. Pricing & Sign Up
      </h2>
      <p className="text-sm text-[#515662] mt-0.5">
        Clock in with 1 tap, track gross vs. net pay and monthly income caps, and export clean PDF or CSV logs.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-4">
        {steps.map((step) => (
          <div
            key={step.num}
            className="flex flex-col items-start rounded-xl bg-white border border-slate-300 px-3 py-2 text-left"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#89A7BF]">
              {step.num}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#1D1D1F] mt-0.5 whitespace-nowrap">
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}


