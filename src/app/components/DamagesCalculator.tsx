"use client";
import React, { useState, useEffect, useMemo } from "react";

type ExpenseCategory =
  | "Exterminator / Pest Control"
  | "Emergency Repairs / Hardware"
  | "Damaged Property / Furniture"
  | "Cleaning / Mold Supplies"
  | "Temporary Lodging / Meals"
  | "Medical / Air Purifier"
  | "Other Out-of-Pocket";

interface ExpenseItem {
  id: string;
  date: string;
  category: ExpenseCategory;
  vendor: string;
  description: string;
  amount: number;
  receiptRef: string;
}

const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  "Exterminator / Pest Control",
  "Emergency Repairs / Hardware",
  "Damaged Property / Furniture",
  "Cleaning / Mold Supplies",
  "Temporary Lodging / Meals",
  "Medical / Air Purifier",
  "Other Out-of-Pocket",
];

export default function DamagesCalculator() {
  const [items, setItems] = useState<ExpenseItem[]>([]);
  const [dateVal, setDateVal] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("Exterminator / Pest Control");
  const [vendor, setVendor] = useState("");
  const [description, setDescription] = useState("");
  const [amountVal, setAmountVal] = useState("");
  const [receiptRef, setReceiptRef] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ClockDockIt_damages_v1");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ClockDockIt_damages_v1", JSON.stringify(items));
    } catch {}
  }, [items]);

  const totalDamages = useMemo(() => items.reduce((sum, i) => sum + (Number(i.amount) || 0), 0), [items]);
  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(amountVal);
    if (!description.trim() || !dateVal || isNaN(parsed) || parsed <= 0) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), date: dateVal, category, vendor: vendor.trim() || "Not Specified", description: description.trim(), amount: parsed, receiptRef: receiptRef.trim() },
    ]);
    setVendor(""); setDescription(""); setAmountVal(""); setReceiptRef("");
  };

  const downloadCSV = () => {
    const rows = items.map((i) => [i.date, i.category, i.vendor, i.description, i.receiptRef, i.amount.toFixed(2)].map((v) => JSON.stringify(v || "")).join(","));
    const blob = new Blob([["Date,Category,Vendor,Description,Receipt_or_Exhibit_Ref,Amount_USD", ...rows, `"TOTAL","","","","","${totalDamages.toFixed(2)}"`].join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "ClockDockIt_Itemized_Damages.csv"; a.click();
  };

  const printDamages = () => {
    const w = window.open("", "_blank", "width=960,height=760");
    if (!w) return;
    let c = { docketNumber: "", courtPart: "", presidingJudge: "", landlordName: "", propertyAddress: "" };
    try { const raw = localStorage.getItem("ClockDockIt_caseheader_v1"); if (raw) c = JSON.parse(raw); } catch {}
    const rows = items.map((i, idx) => `<tr><td>${idx + 1}</td><td>${i.date}</td><td>${i.category}</td><td>${i.vendor}</td><td>${i.description}</td><td>${i.receiptRef || "-"}</td><td style="text-align:right">$${i.amount.toFixed(2)}</td></tr>`).join("");
    w.document.write(`<html><head><title>Itemized Tenant Damages Schedule</title><style>body{font-family:Arial,sans-serif;color:#111;padding:24px}h1{font-size:17px;margin:0 0 8px}.box{border:1px solid #444;padding:10px;margin-bottom:14px;font-size:12px;line-height:1.6}table{width:100%;border-collapse:collapse;font-size:11.5px}th,td{border:1px solid #666;padding:7px;text-align:left;vertical-align:top}th{background:#eee}</style></head><body><h1>SCHEDULE OF OUT-OF-POCKET REPAIR & PROPERTY DAMAGES</h1><div class="box"><strong>Docket / Index #:</strong> ${c.docketNumber || "N/A"} &nbsp;|&nbsp; <strong>Court & Part:</strong> ${c.courtPart || "N/A"} &nbsp;|&nbsp; <strong>Presiding Judge:</strong> ${c.presidingJudge || "N/A"}<br/><strong>Landlord / Management:</strong> ${c.landlordName || "N/A"} &nbsp;|&nbsp; <strong>Property Address:</strong> ${c.propertyAddress || "N/A"}<br/><strong>Total Line Items:</strong> ${items.length} &nbsp;|&nbsp; <strong>Total Claimed Out-of-Pocket Damages:</strong> $${totalDamages.toFixed(2)}</div><table><thead><tr><th>#</th><th>Date</th><th>Category</th><th>Vendor</th><th>Description</th><th>Receipt / EX #</th><th style="text-align:right">Amount</th></tr></thead><tbody>${rows}<tr><td colspan="6" style="text-align:right"><strong>TOTAL OUT-OF-POCKET DAMAGES:</strong></td><td style="text-align:right"><strong>$${totalDamages.toFixed(2)}</strong></td></tr></tbody></table></body></html>`);
    w.document.close(); w.focus(); w.print();
  };

  return (
    <section className="w-full max-w-5xl mx-auto my-6">
      <div className="bg-[#F5F5F7] ring-1 ring-slate-900/10 shadow-sm rounded-3xl p-6 text-[#1D1D1F]">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <div><h2 className="text-xl font-bold">Tenant Repair & Damages Cost Calculator</h2><p className="text-xs text-[#515662] mt-0.5">Track out-of-pocket costs caused by landlord neglect and print a court-ready damages schedule.</p></div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="px-3.5 py-1.5 rounded-xl bg-[#ECEEF2] border border-white/15 text-sm font-bold text-[#89A7BF]">Total: ${totalDamages.toFixed(2)}</div>
            <button type="button" onClick={downloadCSV} className="px-3 py-1.5 rounded-xl bg-[#E2E6EC] hover:bg-[#D5DBE3] text-[#1D1D1F] text-xs font-semibold cursor-pointer">Download CSV</button>
            <button type="button" onClick={printDamages} className="px-3 py-1.5 rounded-xl bg-[#567086] text-white hover:bg-[#496175] text-xs font-semibold cursor-pointer">Print Damages Schedule</button>
          </div>
        </div>
        <form onSubmit={addExpense} className="space-y-3 mb-6 bg-[#ECEEF2] p-4 rounded-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <select value={category} onChange={(e) => setCategory(e.target.value as ExpenseCategory)} className="sm:col-span-4 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm">{EXPENSE_CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            <input type="text" placeholder="Store / Vendor Name..." value={vendor} onChange={(e) => setVendor(e.target.value)} className="sm:col-span-4 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="date" value={dateVal} onChange={(e) => setDateVal(e.target.value)} required className="sm:col-span-4 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input type="text" placeholder="Item / Service Description..." value={description} onChange={(e) => setDescription(e.target.value)} required className="sm:col-span-5 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="text" placeholder="Receipt / Exhibit # (e.g., EX-004)" value={receiptRef} onChange={(e) => setReceiptRef(e.target.value)} className="sm:col-span-3 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="number" step="0.01" min="0.01" placeholder="Amount ($)" value={amountVal} onChange={(e) => setAmountVal(e.target.value)} required className="sm:col-span-2 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <button type="submit" className="sm:col-span-2 rounded-xl bg-[#567086] text-white hover:bg-[#496175] font-semibold text-sm py-2.5 cursor-pointer">Add Cost</button>
          </div>
        </form>
        <ol className="space-y-2">
          {items.map((i, idx) => (
            <li key={i.id} className="rounded-2xl p-3.5 bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-slate-300/80 flex justify-between items-center gap-3">
              <div>
                <div className="text-xs text-[#89A7BF] font-semibold">#{idx + 1} &bull; {i.date} &bull; {i.category} &bull; {i.vendor} {i.receiptRef ? `&bull; Ref: ${i.receiptRef}` : ""}</div>
                <div className="text-sm font-medium mt-0.5">{i.description}</div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-bold text-[#1D1D1F]">${i.amount.toFixed(2)}</span>
                <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== i.id))} className="text-xs px-2.5 py-1 rounded-lg bg-[#965858]/30 text-[#9B2C2C] cursor-pointer">Remove</button>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}


