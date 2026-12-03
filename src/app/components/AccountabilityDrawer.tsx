"use client";
import React, { useState } from "react";
import AccountabilityLog from "./AccountabilityLog";

export default function AccountabilityDrawer() {
  const [open, setOpen] = useState(true);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F5F5F7] border border-white/15 px-5 py-3 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#89A7BF]" />
          <span className="text-sm font-semibold text-[#1D1D1F]">
            ClockDockIt Accountability & Court Checklist
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="px-4 py-1.5 rounded-xl bg-[#567086] text-white hover:bg-[#496175] hover:bg-[#64819A] text-xs font-semibold text-[#1D1D1F] transition cursor-pointer"
        >
          {open ? "Hide Accountability Log" : "Open Accountability & Checklist Log"}
        </button>
      </div>
      {open && <AccountabilityLog />}
    </div>
  );
}


