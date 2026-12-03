"use client";
import React, { useState, useEffect, useMemo } from "react";

interface DeadlineItem {
  id: string;
  agencyOrCourt: string;
  orderOrNoticeTitle: string;
  issuedDate: string;
  dueDate: string;
  status: "Open / Unresolved" | "Overdue / Violated" | "Complied";
  notes: string;
}

const toIsoPlusDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

export default function DeadlineTracker() {
  const [deadlines, setDeadlines] = useState<DeadlineItem[]>([]);
  const [agencyOrCourt, setAgencyOrCourt] = useState("Housing Court Order");
  const [orderOrNoticeTitle, setOrderOrNoticeTitle] = useState("");
  const [issuedDate, setIssuedDate] = useState(() => toIsoPlusDays(0));
  const [dueDate, setDueDate] = useState(() => toIsoPlusDays(14));
  const [status, setStatus] = useState<DeadlineItem["status"]>("Open / Unresolved");
  const [notes, setNotes] = useState("");
  const [notifState, setNotifState] = useState<string>("default");
  const [autoFillMsg, setAutoFillMsg] = useState<string>("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ClockDockIt_deadlines_v1");
      if (saved) setDeadlines(JSON.parse(saved));
      if (typeof window !== "undefined" && "Notification" in window) {
        setNotifState(Notification.permission);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ClockDockIt_deadlines_v1", JSON.stringify(deadlines));
    } catch {}
  }, [deadlines]);

  const getDiffDays = (isoDue: string) => {
    if (!isoDue) return 999;
    const [y, m, d] = isoDue.split("-").map(Number);
    const due = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((due.getTime() - today.getTime()) / 86400000);
  };

  const getDayDelta = (isoDue: string) => {
    const diff = getDiffDays(isoDue);
    if (diff < 0) return `${Math.abs(diff)} day(s) OVERDUE`;
    if (diff === 0) return "DUE TODAY";
    return `${diff} day(s) left`;
  };
  const urgentAlerts = useMemo(
    () => deadlines.filter((d) => d.status !== "Complied" && getDiffDays(d.dueDate) <= 2),
    [deadlines]
  );

  useEffect(() => {
    if (notifState !== "granted" || urgentAlerts.length === 0) return;
    try {
      const key = `dv_notified_${new Date().toISOString().slice(0, 10)}`;
      if (!sessionStorage.getItem(key)) {
        new Notification("ClockDockIt Deadline Alert", {
          body: `${urgentAlerts.length} court/agency deadline(s) require immediate attention (${urgentAlerts[0].orderOrNoticeTitle}: ${getDayDelta(urgentAlerts[0].dueDate)}).`,
        });
        sessionStorage.setItem(key, "1");
      }
    } catch {}
  }, [notifState, urgentAlerts]);

  const enableAlerts = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setAutoFillMsg("Browser desktop notifications are not supported here; on-screen alerts remain active.");
      return;
    }
    const res = await Notification.requestPermission();
    setNotifState(res);
    if (res === "granted") {
      new Notification("ClockDockIt Alerts Active", {
        body: "You will receive alerts for overdue, due-today, and 48-hour repair deadlines.",
      });
    }
  };

  const applySmartPreset = (agency: string, title: string, daysToAdd: number, st: DeadlineItem["status"]) => {
    setAgencyOrCourt(agency);
    setOrderOrNoticeTitle(title);
    setIssuedDate(toIsoPlusDays(0));
    setDueDate(toIsoPlusDays(daysToAdd));
    setStatus(st);
    setAutoFillMsg(`Auto-filled "${title}" (+${daysToAdd} day window).`);
  };

  const autoFillFromLog = () => {
    try {
      const raw = localStorage.getItem("ClockDockIt_accountability_v1");
      const logs = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(logs) || logs.length === 0) {
        setAutoFillMsg("No entries in Accountability Log yet&mdash;use a quick preset button above.");
        return;
      }
      const latest = logs[logs.length - 1];
      const baseDate = latest.date || toIsoPlusDays(0);
      const [y, m, d] = baseDate.split("-").map(Number);
      const due = new Date(y, m - 1, d + 14).toISOString().slice(0, 10);
      setAgencyOrCourt(latest.category === "311 / HPD" ? "HPD Class B (30-Day)" : "Housing Court Order");
      setOrderOrNoticeTitle(latest.event || "Follow-Up Repair Compliance Deadline");
      setIssuedDate(baseDate);
      setDueDate(due);
      setNotes(`Ref: ${latest.actorName || "Log Entry"} &mdash; Outcome: ${latest.outcome || "Pending"}`);
      setStatus("Open / Unresolved");
      setAutoFillMsg("Auto-filled from your latest Accountability Log entry!");
    } catch {
      setAutoFillMsg("Could not read Accountability Log.");
    }
  };

  const addDeadline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderOrNoticeTitle.trim() || !dueDate) return;
    setDeadlines((prev) => [
      ...prev,
      { id: Date.now().toString(), agencyOrCourt, orderOrNoticeTitle: orderOrNoticeTitle.trim(), issuedDate, dueDate, status, notes: notes.trim() },
    ]);
    setOrderOrNoticeTitle(""); setNotes(""); setAutoFillMsg("Deadline saved & alert armed.");
  };

  const printDeadlines = () => {
    const w = window.open("", "_blank", "width=960,height=760");
    if (!w) return;
    let c = { docketNumber: "", courtPart: "", presidingJudge: "", landlordName: "", propertyAddress: "" };
    try { const raw = localStorage.getItem("ClockDockIt_caseheader_v1"); if (raw) c = JSON.parse(raw); } catch {}
    const rows = deadlines.map((d, idx) => `<tr><td>${idx + 1}</td><td>${d.agencyOrCourt}</td><td><strong>${d.orderOrNoticeTitle}</strong><br/>${d.notes || ""}</td><td>${d.issuedDate || "-"}</td><td><strong>${d.dueDate}</strong><br/>${getDayDelta(d.dueDate)}</td><td>${d.status}</td></tr>`).join("");
    w.document.write(`<html><head><title>Court & Agency Deadline Report</title><style>body{font-family:Arial,sans-serif;color:#111;padding:24px}h1{font-size:17px;margin:0 0 8px}.box{border:1px solid #444;padding:10px;margin-bottom:14px;font-size:12px;line-height:1.6}table{width:100%;border-collapse:collapse;font-size:11.5px}th,td{border:1px solid #666;padding:7px;text-align:left;vertical-align:top}th{background:#eee}</style></head><body><h1>COURT ORDER & AGENCY DEADLINE COMPLIANCE REPORT</h1><div class="box"><strong>Docket / Index #:</strong> ${c.docketNumber || "N/A"} &nbsp;|&nbsp; <strong>Court & Part:</strong> ${c.courtPart || "N/A"} &nbsp;|&nbsp; <strong>Presiding Judge:</strong> ${c.presidingJudge || "N/A"}<br/><strong>Landlord / Management:</strong> ${c.landlordName || "N/A"} &nbsp;|&nbsp; <strong>Property Address:</strong> ${c.propertyAddress || "N/A"}</div><table><thead><tr><th>#</th><th>Court / Agency</th><th>Order / Notice & Details</th><th>Issued</th><th>Deadline / Count</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);
    w.document.close(); w.focus(); w.print();
  };

  return (
    <section className="w-full max-w-5xl mx-auto my-6">
      <div className="bg-[#F5F5F7] ring-1 ring-slate-900/10 shadow-sm rounded-3xl p-6 text-[#1D1D1F]">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <div>
            <h2 className="text-xl font-bold">Court Order & Agency Deadline Tracker + Alerts</h2>
            <p className="text-xs text-[#515662] mt-0.5">Auto-calculates statutory windows, auto-fills from your log, and triggers desktop alerts for urgent deadlines.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={enableAlerts} className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 text-xs font-semibold cursor-pointer">
              {notifState === "granted" ? "Alerts Active (On)" : "Enable Desktop Alerts"}
            </button>
            <button type="button" onClick={printDeadlines} className="px-3.5 py-2 rounded-xl bg-[#567086] text-white hover:bg-[#496175] text-xs font-semibold cursor-pointer">
              Print Deadline Report ({deadlines.length})
            </button>
          </div>
        </div>

        {urgentAlerts.length > 0 && (
          <div className="mb-4 p-3.5 rounded-2xl bg-[#965858]/25 border border-[#CFA0A0]/40 text-xs text-[#F3D4D4]">
            <strong>URGENT DEADLINE ALERT ({urgentAlerts.length}):</strong>{" "}
            {urgentAlerts.map((a) => `${a.orderOrNoticeTitle} (${getDayDelta(a.dueDate)})`).join(" &bull; ")}
          </div>
        )}

        <div className="flex flex-wrap gap-3 mb-4">
          <button type="button" onClick={autoFillFromLog} className="text-xs px-3 py-1 rounded-full bg-[#567086] text-white hover:bg-[#496175] font-semibold cursor-pointer">
            Auto-Fill From Latest Log Entry
          </button>
          <button type="button" onClick={() => applySmartPreset("HPD Class C (24-Hr)", "24-Hour Immediately Hazardous Violation Repair Window", 1, "Open / Unresolved")} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 cursor-pointer">
            + 24-Hr Class C (+1d)
          </button>
          <button type="button" onClick={() => applySmartPreset("HPD Class B (30-Day)", "30-Day Hazardous Violation Correction Deadline", 30, "Open / Unresolved")} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 cursor-pointer">
            + 30-Day HPD (+30d)
          </button>
          <button type="button" onClick={() => applySmartPreset("Housing Court Order", "Court-Ordered Repair Access & Completion Deadline", 14, "Open / Unresolved")} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 cursor-pointer">
            + Court Repair Order (+14d)
          </button>
        </div>

        {autoFillMsg && <div className="text-xs text-[#89A7BF] mb-3">{autoFillMsg}</div>}

        <form onSubmit={addDeadline} className="space-y-3 mb-6 bg-[#ECEEF2] p-4 rounded-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <select value={agencyOrCourt} onChange={(e) => setAgencyOrCourt(e.target.value)} className="sm:col-span-3 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm">
              <option value="Housing Court Order">Housing Court Order</option>
              <option value="HPD Class C (24-Hr)">HPD Class C (24-Hr)</option>
              <option value="HPD Class B (30-Day)">HPD Class B (30-Day)</option>
              <option value="DOB / Emergency Notice">DOB / Emergency Notice</option>
              <option value="Landlord Written Notice">Landlord Written Notice</option>
            </select>
            <input type="text" placeholder="Order / Violation / Notice Title..." value={orderOrNoticeTitle} onChange={(e) => setOrderOrNoticeTitle(e.target.value)} required className="sm:col-span-5 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="date" title="Issued Date" value={issuedDate} onChange={(e) => setIssuedDate(e.target.value)} className="sm:col-span-2 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="date" title="Due Date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required className="sm:col-span-2 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input type="text" placeholder="Violation # / Judge Order Details / Non-Compliance Notes..." value={notes} onChange={(e) => setNotes(e.target.value)} className="sm:col-span-7 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <select value={status} onChange={(e) => setStatus(e.target.value as DeadlineItem["status"])} className="sm:col-span-3 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm">
              <option value="Open / Unresolved">Open / Unresolved</option>
              <option value="Overdue / Violated">Overdue / Violated</option>
              <option value="Complied">Complied</option>
            </select>
            <button type="submit" className="sm:col-span-2 rounded-xl bg-[#567086] text-white hover:bg-[#496175] font-semibold text-sm py-2.5 cursor-pointer">Add Deadline</button>
          </div>

        </form>
        <ol className="space-y-2">
          {deadlines.map((d, idx) => (
            <li key={d.id} className="rounded-2xl p-3.5 bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-slate-300/80 flex justify-between items-center gap-3">
              <div>
                <div className="text-xs text-[#89A7BF] font-semibold">
                  #{idx + 1} &bull; {d.agencyOrCourt} &bull; Due: {d.dueDate} &bull; <span className="text-[#8C5A19]">{getDayDelta(d.dueDate)}</span> ({d.status})
                </div>
                <div className="text-sm font-medium mt-0.5">{d.orderOrNoticeTitle}</div>
                {d.notes && <div className="text-xs text-[#515662] mt-0.5">{d.notes}</div>}
              </div>
              <button type="button" onClick={() => setDeadlines((p) => p.filter((x) => x.id !== d.id))} className="text-xs px-2.5 py-1 rounded-lg bg-[#965858]/30 text-[#9B2C2C] cursor-pointer shrink-0">Remove</button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}


