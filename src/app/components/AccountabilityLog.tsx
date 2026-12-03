"use client";
import React, { useState, useEffect, useMemo } from "react";

type ActorCategory = "Judge / Court" | "311 / HPD" | "911 / Emergency" | "Landlord / Mgmt" | "Inspector / Other";
interface AccountabilityEntry { id: string; category: ActorCategory; actorName: string; date: string; time: string; event: string; outcome: string; followUp: string; status: "Ignored / No Action" | "Pending" | "Partial" | "Completed"; }
interface CaseHeaderInfo { docketNumber: string; courtPart: string; presidingJudge: string; landlordName: string; propertyAddress: string; }
const CATEGORIES: ActorCategory[] = ["Judge / Court", "311 / HPD", "911 / Emergency", "Landlord / Mgmt", "Inspector / Other"];

export default function AccountabilityLog() {
  const [entries, setEntries] = useState<AccountabilityEntry[]>([]);
  const [caseInfo, setCaseInfo] = useState<CaseHeaderInfo>({ docketNumber: "", courtPart: "", presidingJudge: "", landlordName: "", propertyAddress: "" });
  const [showCaseHeader, setShowCaseHeader] = useState(true);
  const [category, setCategory] = useState<ActorCategory>("Judge / Court");
  const [actorName, setActorName] = useState("");
  const [dateVal, setDateVal] = useState("");
  const [timeVal, setTimeVal] = useState("");
  const [eventText, setEventText] = useState("");
  const [outcomeText, setOutcomeText] = useState("");
  const [followUpText, setFollowUpText] = useState("");
  const [status, setStatus] = useState<AccountabilityEntry["status"]>("Ignored / No Action");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<"ALL" | ActorCategory>("ALL");
  const [sortOrder, setSortOrder] = useState<"ASC" | "DESC">("ASC");

  useEffect(() => { try { const s = localStorage.getItem("ClockDockIt_accountability_v1"); if (s) setEntries(JSON.parse(s)); const c = localStorage.getItem("ClockDockIt_caseheader_v1"); if (c) setCaseInfo(JSON.parse(c)); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem("ClockDockIt_accountability_v1", JSON.stringify(entries)); } catch {} }, [entries]);
  useEffect(() => { try { localStorage.setItem("ClockDockIt_caseheader_v1", JSON.stringify(caseInfo)); } catch {} }, [caseInfo]);

  const getDayName = (iso: string) => { if (!iso) return "TBD"; const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short" }); };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); if (!eventText.trim() || !dateVal) return;
    if (editingId) { setEntries((p) => p.map((item) => item.id === editingId ? { ...item, category, actorName: actorName.trim() || "Not Specified", date: dateVal, time: timeVal || "00:00", event: eventText.trim(), outcome: outcomeText.trim(), followUp: followUpText.trim(), status } : item)); setEditingId(null); }
    else { setEntries((p) => [...p, { id: Date.now().toString(), category, actorName: actorName.trim() || "Not Specified", date: dateVal, time: timeVal || "00:00", event: eventText.trim(), outcome: outcomeText.trim(), followUp: followUpText.trim(), status }]); }
    setActorName(""); setEventText(""); setOutcomeText(""); setFollowUpText("");
  };
  const startEdit = (item: AccountabilityEntry) => { setEditingId(item.id); setCategory(item.category); setActorName(item.actorName === "Not Specified" ? "" : item.actorName); setDateVal(item.date); setTimeVal(item.time === "00:00" ? "" : item.time); setEventText(item.event); setOutcomeText(item.outcome); setFollowUpText(item.followUp); setStatus(item.status); };
  const cancelEdit = () => { setEditingId(null); setActorName(""); setEventText(""); setOutcomeText(""); setFollowUpText(""); };
  const list = useMemo(() => { const f = activeFilter === "ALL" ? entries : entries.filter((x) => x.category === activeFilter); return [...f].sort((a, b) => sortOrder === "ASC" ? `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`) : `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`)); }, [entries, activeFilter, sortOrder]);
  const downloadCSV = () => {
    const meta = [`"Docket/Index #","${caseInfo.docketNumber}"`, `"Court/Part","${caseInfo.courtPart}"`, `"Presiding Judge","${caseInfo.presidingJudge}"`, `"Landlord/Mgmt","${caseInfo.landlordName}"`, `"Property Address","${caseInfo.propertyAddress}"`, ""];
    const rows = list.map((i) => [getDayName(i.date), i.date, i.time, i.category, i.actorName, i.event, i.outcome, i.followUp, i.status].map((v) => JSON.stringify(v || "")).join(","));
    const blob = new Blob([[...meta, "Day,Date,Time,Category,Official_or_Ref,Event,Outcome,FollowUp,Status", ...rows].join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `ClockDockIt_${activeFilter.replace(/[^a-z0-9]/gi, "_")}_Report.csv`; a.click();
  };
  const printReport = () => {
    const w = window.open("", "_blank", "width=960,height=760"); if (!w) return;
    const title = activeFilter === "ALL" ? "MASTER CHRONOLOGICAL ACCOUNTABILITY LOG" : `AGENCY & ACTION REPORT: ${activeFilter.toUpperCase()}`;
    const rowsHtml = list.map((i, idx) => `<tr><td>${idx + 1}</td><td><strong>${getDayName(i.date)}</strong><br/>${i.date}<br/>${i.time}</td><td><strong>${i.category}</strong><br/>${i.actorName}</td><td>${i.event}</td><td>${i.outcome || "-"}</td><td>${i.followUp || "-"}</td><td>${i.status}</td></tr>`).join("");
    w.document.write(`<html><head><title>${title}</title><style>body{font-family:Arial,sans-serif;color:#111;padding:24px}h1{font-size:17px;margin:0 0 8px}.box{border:1px solid #444;padding:10px;margin-bottom:14px;font-size:12px;line-height:1.6}table{width:100%;border-collapse:collapse;font-size:11.5px}th,td{border:1px solid #666;padding:7px;text-align:left;vertical-align:top}th{background:#eee}</style></head><body><h1>${title}</h1><div class="box"><strong>Docket / Index #:</strong> ${caseInfo.docketNumber || "N/A"} &nbsp;|&nbsp; <strong>Court & Part:</strong> ${caseInfo.courtPart || "N/A"} &nbsp;|&nbsp; <strong>Presiding Judge:</strong> ${caseInfo.presidingJudge || "N/A"}<br/><strong>Landlord / Management:</strong> ${caseInfo.landlordName || "N/A"} &nbsp;|&nbsp; <strong>Property Address:</strong> ${caseInfo.propertyAddress || "N/A"}<br/><strong>Filter View:</strong> ${activeFilter} &nbsp;|&nbsp; <strong>Total Entries:</strong> ${list.length}</div><table><thead><tr><th>#</th><th>Day / Date / Time</th><th>Category / Official / Ref#</th><th>Event / Request</th><th>Outcome</th><th>Follow-Up</th><th>Status</th></tr></thead><tbody>${rowsHtml}</tbody></table></body></html>`);
    w.document.close(); w.focus(); w.print();
  };
  return (
    <section className="w-full max-w-5xl mx-auto my-6">
      <div className="bg-[#E3E8EF] ring-1 ring-slate-900/15 shadow-sm rounded-3xl p-6 text-[#1D1D1F]">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <div><h2 className="text-xl font-bold">Chronological Accountability & Agency Log</h2><p className="text-xs text-[#515662] mt-0.5">Auto-saves your case header and logs chronological events for separate agency printouts.</p></div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setShowCaseHeader(!showCaseHeader)} className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 text-xs font-semibold cursor-pointer">{showCaseHeader ? "Hide Case Header" : "Edit Case Header"}</button>
            <button type="button" onClick={downloadCSV} className="px-3 py-1.5 rounded-xl bg-[#E2E6EC] hover:bg-[#D5DBE3] text-[#1D1D1F] text-xs font-semibold cursor-pointer">Download CSV ({list.length})</button>
            <button type="button" onClick={printReport} className="px-3 py-1.5 rounded-full bg-gradient-to-b from-[#78A6DA] via-[#5B8BC3] to-[#4473AD] hover:from-[#6C9BD1] hover:via-[#5080B8] hover:to-[#3B68A0] text-[#F5F7FA] drop-shadow-[0_1px_1px_rgba(15,23,42,0.35)] border border-[#3869A1]/45 shadow-[inset_0_2px_2px_rgba(255,255,255,0.6),inset_0_-2px_4px_rgba(20,48,70,0.22),0_3px_6px_rgba(30,58,95,0.18)] text-xs font-semibold cursor-pointer">Print / Save PDF ({activeFilter})</button>
          </div>
        </div>
        {showCaseHeader && (
          <div className="mb-5 bg-[#ECEEF2] p-4 rounded-2xl border border-slate-300/80">
            <div className="text-xs font-semibold text-[#89A7BF] uppercase tracking-wider mb-2.5">Court & Property Case Header (Prints at Top of Every Report)</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-2.5">
              <input type="text" placeholder="Index / Docket # (e.g., LT-304912-26)" value={caseInfo.docketNumber} onChange={(e) => setCaseInfo({ ...caseInfo, docketNumber: e.target.value })} className="rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-xs" />
              <input type="text" placeholder="Court & Part (e.g., Kings Housing Part B)" value={caseInfo.courtPart} onChange={(e) => setCaseInfo({ ...caseInfo, courtPart: e.target.value })} className="rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-xs" />
              <input type="text" placeholder="Presiding Judge Name" value={caseInfo.presidingJudge} onChange={(e) => setCaseInfo({ ...caseInfo, presidingJudge: e.target.value })} className="rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-xs" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input type="text" placeholder="Landlord / Management Company Name" value={caseInfo.landlordName} onChange={(e) => setCaseInfo({ ...caseInfo, landlordName: e.target.value })} className="rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-xs" />
              <input type="text" placeholder="Building & Apartment Address" value={caseInfo.propertyAddress} onChange={(e) => setCaseInfo({ ...caseInfo, propertyAddress: e.target.value })} className="rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-xs" />
            </div>
          </div>
        )}
        <div className="flex flex-wrap gap-3 mb-4">
          <button type="button" onClick={() => { setCategory("Judge / Court"); setEventText("Appeared in court; asked Judge to order repairs."); setOutcomeText("Waited past deadline; nothing happened."); setStatus("Ignored / No Action"); }} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 cursor-pointer">+ Judge Ordered Repairs</button>
          <button type="button" onClick={() => { setCategory("311 / HPD"); setEventText("Filed 311 complaint for hazardous condition."); setOutcomeText("Complaint ignored / closed without repair."); setStatus("Ignored / No Action"); }} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 cursor-pointer">+ 311 Ignored</button>
          <button type="button" onClick={() => { setCategory("Landlord / Mgmt"); setEventText("Landlord visited apartment for assessment."); setOutcomeText("Looked at damage; sent no workers."); setStatus("Ignored / No Action"); }} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 cursor-pointer">+ Landlord Assessment / No Workers</button>
          <button type="button" onClick={() => { setCategory("911 / Emergency"); setEventText("Called 911 for emergency / safety issue."); setStatus("Pending"); }} className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-white/15 cursor-pointer">+ 911 Call</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3 mb-6 bg-[#ECEEF2] p-4 rounded-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <select value={category} onChange={(e) => setCategory(e.target.value as ActorCategory)} className="sm:col-span-3 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm">{CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            <input type="text" placeholder="Judge Name / 311 Ref # / Landlord" value={actorName} onChange={(e) => setActorName(e.target.value)} className="sm:col-span-4 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="date" value={dateVal} onChange={(e) => setDateVal(e.target.value)} required className="sm:col-span-3 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="time" value={timeVal} onChange={(e) => setTimeVal(e.target.value)} className="sm:col-span-2 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input type="text" placeholder="Event / Request Made..." value={eventText} onChange={(e) => setEventText(e.target.value)} required className="sm:col-span-6 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <input type="text" placeholder="Outcome (e.g., Ignored / No workers sent)..." value={outcomeText} onChange={(e) => setOutcomeText(e.target.value)} className="sm:col-span-6 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input type="text" placeholder="Follow Up Needed..." value={followUpText} onChange={(e) => setFollowUpText(e.target.value)} className="sm:col-span-6 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm" />
            <select value={status} onChange={(e) => setStatus(e.target.value as AccountabilityEntry["status"])} className="sm:col-span-3 rounded-xl bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 p-2.5 text-sm"><option value="Ignored / No Action">Ignored / No Action</option><option value="Pending">Pending</option><option value="Partial">Partial</option><option value="Completed">Completed</option></select>
            <div className="sm:col-span-3 flex gap-2"><button type="submit" className="flex-1 rounded-full bg-gradient-to-b from-[#78A6DA] via-[#5B8BC3] to-[#4473AD] hover:from-[#6C9BD1] hover:via-[#5080B8] hover:to-[#3B68A0] text-[#F5F7FA] drop-shadow-[0_1px_1px_rgba(15,23,42,0.35)] border border-[#3869A1]/45 shadow-[inset_0_2px_2px_rgba(255,255,255,0.6),inset_0_-2px_4px_rgba(20,48,70,0.22),0_3px_6px_rgba(30,58,95,0.18)] font-semibold text-sm py-2.5 cursor-pointer">{editingId ? "Save Edit" : "Log Entry"}</button>{editingId && (<button type="button" onClick={cancelEdit} className="px-3 rounded-xl bg-[#E2E6EC] hover:bg-[#D5DBE3] text-[#1D1D1F] text-xs cursor-pointer">Cancel</button>)}</div>
          </div>
        </form>
        <div className="flex flex-wrap gap-3 mb-4">
          <button type="button" onClick={() => setActiveFilter("ALL")} className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${activeFilter === "ALL" ? "rounded-full bg-gradient-to-b from-[#78A6DA] via-[#5B8BC3] to-[#4473AD] hover:from-[#6C9BD1] hover:via-[#5080B8] hover:to-[#3B68A0] text-[#F5F7FA] drop-shadow-[0_1px_1px_rgba(15,23,42,0.35)] border border-[#3869A1]/45 shadow-[inset_0_2px_2px_rgba(255,255,255,0.6),inset_0_-2px_4px_rgba(20,48,70,0.22),0_3px_6px_rgba(30,58,95,0.18)]" : "bg-[#E2E6EC] hover:bg-[#D5DBE3] text-[#1D1D1F]"}`}>All ({entries.length})</button>


          {CATEGORIES.map((c) => (<button key={c} type="button" onClick={() => setActiveFilter(c)} className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${activeFilter === c ? "rounded-full bg-gradient-to-b from-[#78A6DA] via-[#5B8BC3] to-[#4473AD] hover:from-[#6C9BD1] hover:via-[#5080B8] hover:to-[#3B68A0] text-[#F5F7FA] drop-shadow-[0_1px_1px_rgba(15,23,42,0.35)] border border-[#3869A1]/45 shadow-[inset_0_2px_2px_rgba(255,255,255,0.6),inset_0_-2px_4px_rgba(20,48,70,0.22),0_3px_6px_rgba(30,58,95,0.18)]" : "bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400"}`}>{c} ({entries.filter((x) => x.category === c).length})</button>))}
          <button type="button" onClick={() => setSortOrder(sortOrder === "ASC" ? "DESC" : "ASC")} className="px-3 py-1 rounded-full text-xs bg-[#ECEEF2] cursor-pointer">Order: {sortOrder}</button>
        </div>
        <ol className="space-y-2">{list.map((i, idx) => (<li key={i.id} className="rounded-2xl p-3.5 bg-white border border-slate-300 text-[#1D1D1F] placeholder:text-slate-400 border border-slate-300/80 flex justify-between gap-3"><div><div className="text-xs text-[#89A7BF] font-semibold">#{idx + 1} &bull; {getDayName(i.date)} {i.date} {i.time} &bull; {i.category} &bull; {i.actorName} ({i.status})</div><div className="text-sm font-medium mt-1">{i.event}</div>{i.outcome && <div className="text-xs text-[#515662] mt-1">Outcome: {i.outcome}</div>}{i.followUp && <div className="text-xs text-[#8C5A19] mt-1">Follow Up: {i.followUp}</div>}</div><div className="flex gap-2 self-start shrink-0"><button type="button" onClick={() => startEdit(i)} className="text-xs px-2.5 py-1 rounded-lg bg-[#7393B3] text-white shadow-sm hover:bg-[#496175]/40 text-[#2C5282] cursor-pointer">Edit</button><button type="button" onClick={() => setEntries((p) => p.filter((x) => x.id !== i.id))} className="text-xs px-2.5 py-1 rounded-lg bg-[#965858]/30 text-[#9B2C2C] cursor-pointer">Remove</button></div></li>))}</ol>
      </div>
    </section>
  );
}




