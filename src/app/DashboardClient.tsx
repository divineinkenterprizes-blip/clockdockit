"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import PricingTiers from "./components/PricingTiers";

export default function DashboardClient() {
  const [tab, setTab] = useState<"timer" | "calculator" | "export" | "pricing">("timer");
  const [clientName, setClientName] = useState("1099 Independent Contractor / Freelance");
  const [hourlyRate, setHourlyRate] = useState(30);
  const [monthlyHourCap, setMonthlyHourCap] = useState(45);
  const [monthlyIncomeCap, setMonthlyIncomeCap] = useState(1550);
  const [taxReservePct, setTaxReservePct] = useState(15);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [sessionNotes, setSessionNotes] = useState(""); const [breakActive, setBreakActive] = useState(false); const [breakType, setBreakType] = useState("Bathroom Break"); const [breakStartIso, setBreakStartIso] = useState<string | null>(null); const [breakSeconds, setBreakSeconds] = useState(0); const [breaksLog, setBreaksLog] = useState<string[]>([]); const [miniMode, setMiniMode] = useState(false); const [notesFlyout, setNotesFlyout] = useState(false); const [miniPos, setMiniPos] = useState({ x: 24, y: 24 }); const [notesPos, setNotesPos] = useState({ x: 24, y: 270 }); const [dragTarget, setDragTarget] = useState<"mini" | "notes" | null>(null); const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [sessions, setSessions] = useState<any[]>([]);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [expVendor, setExpVendor] = useState("");
  const [expAmount, setExpAmount] = useState("");

  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem("dc_profile_v1") || "null");
      if (p) { setClientName(p.clientName || clientName); setHourlyRate(Number(p.hourlyRate) || 30); setMonthlyHourCap(Number(p.monthlyHourCap) || 45); setMonthlyIncomeCap(Number(p.monthlyIncomeCap) || 1550); }
      const s = JSON.parse(localStorage.getItem("dc_sessions_v1") || "[]");
      if (Array.isArray(s)) setSessions(s);
      const e = JSON.parse(localStorage.getItem("dc_expenses_v1") || "[]");
      if (Array.isArray(e)) setExpenses(e); const act = JSON.parse(localStorage.getItem("dc_active_timer_v1") || "null"); if (act) { const xS = act.running && act.savedAt ? Math.max(0, Math.floor((Date.now() - act.savedAt) / 1000)) : 0; const xB = act.breakActive && act.savedAt ? Math.max(0, Math.floor((Date.now() - act.savedAt) / 1000)) : 0; setSeconds((Number(act.seconds) || 0) + xS); setRunning(Boolean(act.running)); setBreakActive(Boolean(act.breakActive)); if (act.breakType) setBreakType(act.breakType); if (act.breakStartIso) setBreakStartIso(act.breakStartIso); setBreakSeconds((Number(act.breakSeconds) || 0) + xB); if (Array.isArray(act.breaksLog)) setBreaksLog(act.breaksLog); if (act.sessionNotes) setSessionNotes(act.sessionNotes); if (act.clientName) setClientName(act.clientName); }
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("dc_active_timer_v1", JSON.stringify({ seconds, running, breakActive, breakType, breakStartIso, breakSeconds, breaksLog, sessionNotes, clientName, savedAt: Date.now() })); } catch {} if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => { const onR = () => { if (window.innerWidth < 540) setMiniMode(true); }; onR(); window.addEventListener("resize", onR); return () => window.removeEventListener("resize", onR); }, []); useEffect(() => { if (!breakActive) return; const b = setInterval(() => setBreakSeconds((x) => x + 1), 1000); return () => clearInterval(b); }, [breakActive]); useEffect(() => { if (!dragTarget) return; const onM = (e: MouseEvent) => { const nx = Math.max(8, Math.min(window.innerWidth - 260, e.clientX - dragOffset.x)); const ny = Math.max(8, Math.min(window.innerHeight - 120, e.clientY - dragOffset.y)); if (dragTarget === "mini") setMiniPos({ x: nx, y: ny }); if (dragTarget === "notes") setNotesPos({ x: nx, y: ny }); }; const onU = () => setDragTarget(null); window.addEventListener("mousemove", onM); window.addEventListener("mouseup", onU); return () => { window.removeEventListener("mousemove", onM); window.removeEventListener("mouseup", onU); }; }, [dragTarget, dragOffset]); const openDesktopFloat = async () => { try { const w = window.open("", "ClockDockItFloat", "width=420,height=480,resizable=yes,scrollbars=no"); if (w) { w.document.title = "ClockDockIt Desktop"; w.document.body.style.margin = "0"; w.document.body.style.background = "#f8fafc"; } if (!w) return; w.document.body.innerHTML = `<div style="font-family:system-ui,sans-serif;padding:14px;background:#f8fafc;color:#475569;display:flex;flex-direction:column;gap:10px;box-sizing:border-box"><div style="display:flex;justify-content:space-between;align-items:center"><strong style="font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#64748b">ClockDockIt Desktop</strong><div style="display:flex;align-items:center;gap:8px"><span id="dc_brk" style="font-size:11px;color:#d97706;font-weight:600"></span><button id="b_ex" style="border:0;border-radius:999px;background:#e2e8f0;color:#475569;font-size:10px;font-weight:600;padding:3px 9px;cursor:pointer">Expand</button></div></div><div id="dc_clk" style="font-size:32px;font-weight:600;font-family:monospace;text-align:center;color:#7BA68F;background:#fff;border-radius:18px;padding:10px;box-shadow:0 6px 18px rgba(15,23,42,.08)">00:00:00</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px"><button id="b_st" style="padding:7px 0;border:0;border-radius:999px;background:#7BA68F;color:#fff;font-weight:600;font-size:11px;cursor:pointer">Start</button><button id="b_pa" style="padding:7px 0;border:0;border-radius:999px;background:#e2e8f0;color:#475569;font-weight:600;font-size:11px;cursor:pointer">Pause</button><button id="b_sv" style="padding:7px 0;border:0;border-radius:999px;background:#e2e8f0;color:#475569;font-weight:600;font-size:11px;cursor:pointer">Save</button><button id="b_rs" style="padding:7px 0;border:0;border-radius:999px;background:#e2e8f0;color:#475569;font-weight:600;font-size:11px;cursor:pointer">Reset</button></div><select id="dc_bt" style="padding:6px 10px;border-radius:12px;border:1px solid #cbd5e1;font-size:11px;color:#475569"><option>Bathroom Break</option><option>Lunch Break</option><option>Dinner Break</option><option>Rest / Personal Break</option><option>Client / Call Interruption</option></select><textarea id="dc_nt" rows="6" placeholder="Session notes (grows automatically as you type)..." style="width:100%;min-height:150px;height:150px;box-sizing:border-box;border-radius:14px;border:1px solid #cbd5e1;padding:10px 12px;font-size:14px;line-height:1.5;color:#475569;resize:none;overflow-y:hidden"></textarea></div>`; (window as any).__dcFloat = w; const d = w.document; const st = d.getElementById("b_st"); const pa = d.getElementById("b_pa"); const sv = d.getElementById("b_sv"); const rs = d.getElementById("b_rs"); const bt = d.getElementById("dc_bt"); const nt = d.getElementById("dc_nt"); if (st) st.onclick = onStart; if (pa) pa.onclick = onPause; if (sv) sv.onclick = logSession; if (rs) rs.onclick = onReset; if (bt) { bt.value = breakType; bt.onchange = (e: any) => setBreakType(e.target.value); } if (nt) { nt.value = sessionNotes; nt.oninput = (e: any) => setSessionNotes(e.target.value); } } catch {} }; useEffect(() => { const w = (window as any).__dcFloat; if (!w || w.closed) return; const d = w.document; const clk = d.getElementById("dc_clk"); const brk = d.getElementById("dc_brk"); const st = d.getElementById("b_st"); const pa = d.getElementById("b_pa"); const sv = d.getElementById("b_sv"); const rs = d.getElementById("b_rs"); const bt = d.getElementById("dc_bt"); const nt = d.getElementById("dc_nt"); if (clk) clk.textContent = fmtTime(seconds); if (brk) brk.textContent = breakActive ? `${breakType}: ${fmtTime(breakSeconds)}` : nearCap ? `${hrsLeft.toFixed(1)}h left` : ""; if (st) { st.textContent = seconds > 0 && !running ? "Resume" : "Start"; st.onclick = onStart; } if (pa) { pa.style.background = breakActive ? "rgba(245,158,11,0.85)" : "#e2e8f0"; pa.style.color = breakActive ? "#fff" : "#475569"; pa.onclick = onPause; } if (sv) sv.onclick = logSession; if (rs) rs.onclick = onReset; if (bt) { bt.value = breakType; bt.onchange = (e: any) => setBreakType(e.target.value); } const ex = d.getElementById("b_ex"); if (ex) { ex.onclick = () => { const big = d.body.dataset.big !== "1"; d.body.dataset.big = big ? "1" : "0"; ex.textContent = big ? "Compact" : "Expand"; const nh = big ? Math.max(360, nt.scrollHeight) : Math.max(84, Math.min(240, nt.scrollHeight)); nt.style.height = nh + "px"; const nw = big ? 540 : 395; const chromeH = Math.max(40, w.outerHeight - w.innerHeight); const nhWin = Math.min(820, ((d.body.firstElementChild as HTMLElement)?.offsetHeight || 320) + chromeH + 4); if (w.screenY + nhWin > w.screen.availHeight - 20) w.moveBy(0, -(nhWin - w.outerHeight)); w.resizeTo(nw, nhWin); }; } if (nt) { if (d.activeElement !== nt && nt.value !== sessionNotes) nt.value = sessionNotes; nt.oninput = (e: any) => { const val = e.target.value; setSessionNotes(val); const prevH = nt.offsetHeight; const targetW = d.body.dataset.big === "1" ? 540 : Math.min(660, Math.max(395, 395 + Math.floor(val.length * 1.15))); nt.style.height = "110px"; const h = Math.min(540, Math.max(110, nt.scrollHeight)); nt.style.height = h + "px"; nt.style.overflowY = nt.scrollHeight > 540 ? "auto" : "hidden"; const chromeH = Math.max(40, w.outerHeight - w.innerHeight); const targetH = Math.min(820, ((d.body.firstElementChild as HTMLElement)?.offsetHeight || 320) + chromeH + 4); if (w.screenY + targetH > w.screen.availHeight - 20 && h > prevH) w.moveBy(0, -(h - prevH)); w.resizeTo(targetW, targetH); }; } }, [seconds, running, breakActive, breakType, breakSeconds, sessionNotes]); const fmtTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  };

  const endBreak = () => { if (!breakActive) return breaksLog; const eT = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }); const rec = `${breakType}: ${breakStartIso || eT} - ${eT} (${Math.floor(breakSeconds / 60)}m ${breakSeconds % 60}s)`; const upd = [...breaksLog, rec]; setBreaksLog(upd); setBreakActive(false); setBreakStartIso(null); setBreakSeconds(0); return upd; }; const onStart = () => { endBreak(); setRunning(true); }; const onPause = () => { setRunning(false); if (!breakActive) { setBreakActive(true); setBreakStartIso(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })); setBreakSeconds(0); } }; const onReset = () => { setRunning(false); setBreakActive(false); setBreakStartIso(null); setBreakSeconds(0); setBreaksLog([]); setSeconds(0); try { localStorage.removeItem("dc_active_timer_v1"); } catch {} }; const logSession = () => {
    if (seconds < 1) return; const fb = endBreak();
    setRunning(false);
    const hrs = Math.max(0.01, Number((seconds / 3600).toFixed(2)));
    const entry = { id: Date.now().toString(), date: new Date().toISOString().slice(0, 10), client: clientName, hours: hrs, rate: hourlyRate, gross: Number((hrs * hourlyRate).toFixed(2)), notes: `${sessionNotes.trim() || "Timed work block"}${fb.length ? " | Verified Breaks: " + fb.join("; ") : ""}` };
    const next = [entry, ...sessions];
    setSessions(next);
    localStorage.setItem("dc_sessions_v1", JSON.stringify(next));
    setSeconds(0);
    setBreaksLog([]); setSessionNotes(""); try { localStorage.removeItem("dc_active_timer_v1"); } catch {}
  };

  const addExpense = () => {
    const amt = parseFloat(expAmount);
    if (!expVendor.trim() || isNaN(amt) || amt <= 0) return;
    const next = [{ id: Date.now().toString(), date: new Date().toISOString().slice(0, 10), vendor: expVendor.trim(), amount: amt }, ...expenses];
    setExpenses(next);
    localStorage.setItem("dc_expenses_v1", JSON.stringify(next));
    setExpVendor("");
    setExpAmount("");
  };

  const totalHours = sessions.reduce((acc, s) => acc + Number(s.hours || 0), 0); const liveHrs = totalHours + seconds / 3600; const hrsLeft = Number((monthlyHourCap - liveHrs).toFixed(2)); const nearCap = monthlyHourCap > 0 && hrsLeft <= 5; useEffect(() => { if (!nearCap || typeof window === "undefined") return; const k = `dc_cap_warn_${monthlyHourCap}_${hrsLeft <= 0 ? "0" : "5"}`; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1"); try { const AC = (window as any).AudioContext || (window as any).webkitAudioContext; if (AC) { const ctx = new AC(); const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(587.33, ctx.currentTime); o.frequency.setValueAtTime(880, ctx.currentTime + 0.18); g.gain.setValueAtTime(0.08, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55); o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.55); } } catch {} }, [nearCap, hrsLeft, monthlyHourCap]); 
  const grossPay = sessions.reduce((acc, s) => acc + Number(s.gross || 0), 0);
  const totalExp = expenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);
  const netBeforeTax = Math.max(0, grossPay - totalExp);
  const netTakeHome = Number((netBeforeTax * (1 - taxReservePct / 100)).toFixed(2));

  const downloadCsv = () => {
    const rows = [["Date", "Client", "Hours", "Rate", "Gross", "Notes"], ...sessions.map((s) => [s.date, s.client, s.hours, s.rate, s.gross, s.notes])];
    const csv = rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "ClockDockIt-Monthly-Report.csv"; a.click();
  };
  const pctHrs = Math.min(100, Math.round((totalHours / Math.max(1, monthlyHourCap)) * 100));
  const pctInc = Math.min(100, Math.round((netBeforeTax / Math.max(1, monthlyIncomeCap)) * 100));

  return (
    <main className="min-h-screen bg-[#ECEEF2] text-slate-600 py-6 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-3xl px-5 py-4 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center gap-3">
            <img src="/clockdockit-logo-header-256.png" alt="ClockDockIt" className="h-12 w-12 rounded-xl object-cover mix-blend-multiply" />
            <div>
              <h1 className="text-lg font-bold text-slate-600">ClockDockIt Workspace</h1>
              <p className="text-xs text-slate-500">Work-Hour, Benefit-Cap & Net Pay Tracker</p>
            </div>
          </div>
          <Link href="/welcome" className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-600">&larr; Guide & Sample</Link>
        </header>

        <div className="rounded-3xl bg-slate-200 text-slate-600 ring-1 ring-slate-300 p-5 shadow-sm grid sm:grid-cols-3 gap-4">
          <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Logged Hours</p><p className="text-xl font-normal text-slate-500">{totalHours.toFixed(2)} / {monthlyHourCap} hrs</p><p className="text-xs text-slate-600 mt-0.5">{pctHrs}% of monthly ceiling</p></div>
          <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Net Countable Pay</p><p className="text-xl font-normal text-slate-500">${netBeforeTax.toFixed(2)} / ${monthlyIncomeCap}</p><p className="text-xs text-slate-600 mt-0.5">{pctInc}% of monthly cap</p></div>
          <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Est. Take-Home</p><p className="text-3xl font-semibold tracking-wide text-[#7BA68F]">${netTakeHome.toFixed(2)}</p><p className="text-xs text-slate-600 mt-0.5">After expenses & {taxReservePct}% tax reserve</p></div>
        </div>

        <nav className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {([["timer", "1. Timer & Log"], ["calculator", "2. Gross-to-Net & Caps"], ["export", "3. PDF / CSV Export"], ["pricing", "4. Lifetime Plans"]] as const).map(([k, lbl]) => (
            <button key={k} type="button" onClick={() => setTab(k)} className={"rounded-full py-2 px-3 text-xs sm:text-sm font-semibold transition " + (tab === k ? "bg-gradient-to-b from-[#7EB095] to-[#63967B] text-white shadow-sm" : "bg-slate-200/80 text-slate-600 ring-1 ring-slate-300/70 hover:bg-slate-200")}>{lbl}</button>
          ))}
        </nav>

        {tab === "timer" && (
          <section className="bg-gradient-to-b from-white to-slate-50/90 rounded-3xl p-6 shadow-[0_12px_28px_-6px_rgba(15,23,42,0.12),inset_0_2px_4px_rgba(255,255,255,0.95)] ring-1 ring-slate-200/90 space-y-5">
            <div className="text-center space-y-3">
              <div className="flex justify-between items-center text-[11px] text-slate-500 pb-1"><span>Crash Recovery Active</span><div className="flex gap-1.5"><button type="button" onClick={openDesktopFloat} className="px-2.5 py-0.5 rounded-full bg-[#7BA68F] text-white font-semibold hover:opacity-95">Pop Out Desktop</button></div></div><p className="text-xs font-bold uppercase tracking-widest text-slate-500">Live Work Session Timer</p>{nearCap && (<div className="mx-auto max-w-md rounded-2xl bg-amber-50 ring-1 ring-amber-300 px-3.5 py-2 text-xs font-semibold text-amber-800">{hrsLeft > 0 ? `Cap Alert: Only ${hrsLeft.toFixed(2)} hrs remaining before your ${monthlyHourCap} hr limit!` : `Cap Reached: You have reached your ${monthlyHourCap} hr monthly limit!`}</div>)}
              <div className="text-3xl sm:text-4xl font-mono font-semibold text-[#7BA68F]">{fmtTime(seconds)}</div>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                <button type="button" onClick={onStart} disabled={running} className={`px-4 py-1.5 rounded-full text-xs font-semibold bg-[#7BA68F] text-white ${running ? "opacity-50" : "hover:opacity-95"}`}>{seconds > 0 && !running ? "Resume" : "Start"}</button><button type="button" onClick={onPause} className={`px-4 py-1.5 rounded-full text-xs font-semibold ${breakActive ? "bg-amber-500/80 text-white" : "bg-slate-200 hover:bg-slate-300 text-slate-600"}`}>Pause</button>
                <button type="button" onClick={logSession} className="px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-600">Save</button>
                <button type="button" onClick={onReset} className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-200/80 hover:bg-slate-300 text-slate-600">Reset</button>
              </div>
            </div>
            {(breakActive || (!running && seconds > 0)) && (<div className="mx-auto max-w-md rounded-2xl bg-slate-100 ring-1 ring-slate-200 p-3 text-left space-y-1.5"><div className="flex justify-between text-xs font-semibold text-slate-600"><span>Break Type:</span>{breakActive && <span className="font-mono text-amber-600/85">Break: {fmtTime(breakSeconds)}</span>}</div><select value={breakType} onChange={(e) => setBreakType(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-600"><option value="Bathroom Break">Bathroom Break</option><option value="Lunch Break">Lunch Break</option><option value="Dinner Break">Dinner Break</option><option value="Rest / Personal Break">Rest / Personal Break</option><option value="Client / Call Interruption">Client / Call Interruption</option></select></div>)}{breaksLog.length > 0 && (<div className="mx-auto max-w-md rounded-xl bg-slate-50 ring-1 ring-slate-200 px-3 py-2 text-left text-[11px] text-slate-600"><p className="font-semibold text-slate-600">Recorded Breaks:</p>{breaksLog.map((b, i) => <p key={i}>• {b}</p>)}</div>)}<div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex flex-col gap-2"><select value={["1099 Independent Contractor / Freelance", "W-2 Employed / Part-Time", "Gig Work / App-Based", "Client Project / Consulting", "Per Diem / Shift Work", "Creative / Commission Work"].includes(clientName) ? clientName : "__custom__"} onChange={(e) => { if (e.target.value === "__custom__") { setClientName(""); } else { setClientName(e.target.value); } }} className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"><option value="1099 Independent Contractor / Freelance">1099 Independent Contractor / Freelance</option><option value="W-2 Employed / Part-Time">W-2 Employed / Part-Time</option><option value="Gig Work / App-Based">Gig Work / App-Based</option><option value="Client Project / Consulting">Client Project / Consulting</option><option value="Per Diem / Shift Work">Per Diem / Shift Work</option><option value="Creative / Commission Work">Creative / Commission Work</option><option value="__custom__">Custom / Enter Manually...</option></select>{!["1099 Independent Contractor / Freelance", "W-2 Employed / Part-Time", "Gig Work / App-Based", "Client Project / Consulting", "Per Diem / Shift Work", "Creative / Commission Work"].includes(clientName) && (<input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Type custom client or work type..." className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm" />)}</div>
              <input value={sessionNotes} onChange={(e) => setSessionNotes(e.target.value)} placeholder="Session notes (optional)" className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm" />
            </div>
            <div className="space-y-2 pt-2">
              <h2 className="text-sm font-bold text-slate-600">Saved Work Sessions ({sessions.length})</h2>
              {sessions.length === 0 ? <p className="text-xs text-slate-500">No sessions logged yet. Start the timer above or load sample data from the Sample Test tab.</p> : sessions.map((s) => (
                <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-xs ring-1 ring-slate-200/80">
                  <div><span className="font-bold text-slate-600">{s.date} &bull; {s.client}</span><p className="text-slate-600">{s.notes}</p></div>
                  <div className="flex items-center gap-2"><span className="font-bold text-slate-600 mr-1">{s.hours} hrs &bull; ${Number(s.gross).toFixed(2)}</span><button type="button" onClick={() => { const isVoid = String(s.notes || "").startsWith("[VOID / INCORRECT] "); const next = sessions.map((item) => item.id === s.id ? { ...item, origHours: isVoid ? undefined : item.hours, origGross: isVoid ? undefined : item.gross, hours: isVoid ? Number(item.origHours ?? 0) : 0, gross: isVoid ? Number(item.origGross ?? 0) : 0, notes: isVoid ? String(item.notes).replace("[VOID / INCORRECT] ", "") : `[VOID / INCORRECT] ${item.notes || ""}` } : item); setSessions(next); localStorage.setItem("dc_sessions_v1", JSON.stringify(next)); }} className="rounded-lg border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 hover:bg-amber-100">{String(s.notes || "").startsWith("[VOID / INCORRECT] ") ? "Restore" : "Mark Incorrect"}</button><button type="button" onClick={() => { const next = sessions.filter((item) => item.id !== s.id); setSessions(next); localStorage.setItem("dc_sessions_v1", JSON.stringify(next)); }} className="rounded-lg border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 hover:bg-rose-100">Delete</button></div>
                </div>
              ))}
            </div>
          </section>
        )}
        {tab === "calculator" && (
          <section className="bg-gradient-to-b from-white to-slate-50/90 rounded-3xl p-6 shadow-[0_12px_28px_-6px_rgba(15,23,42,0.12),inset_0_2px_4px_rgba(255,255,255,0.95)] ring-1 ring-slate-200/90 space-y-5">
            <h2 className="text-lg font-bold text-slate-600">Rate, Benefit-Cap & Business Expenses</h2>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1"><span className="font-semibold text-slate-600">Hourly Rate ($)</span><input type="number" value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
              <label className="space-y-1"><span className="font-semibold text-slate-600">Monthly Hour Ceiling</span><input type="number" value={monthlyHourCap} onChange={(e) => setMonthlyHourCap(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
              <label className="space-y-1"><span className="font-semibold text-slate-600">Monthly Income Ceiling ($)</span><input type="number" value={monthlyIncomeCap} onChange={(e) => setMonthlyIncomeCap(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
              <label className="space-y-1"><span className="font-semibold text-slate-600">Tax Reserve (%)</span><input type="number" value={taxReservePct} onChange={(e) => setTaxReservePct(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></label>
            </div>
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <h3 className="text-sm font-bold text-slate-600">Deductible Work Expenses (${totalExp.toFixed(2)})</h3>
              <div className="flex flex-wrap gap-2">
                <input value={expVendor} onChange={(e) => setExpVendor(e.target.value)} placeholder="Expense (e.g., Mileage, Software)" className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm" />
                <input type="number" value={expAmount} onChange={(e) => setExpAmount(e.target.value)} placeholder="Amount ($)" className="w-28 rounded-xl border border-slate-300 px-3 py-2 text-sm" />
                <button type="button" onClick={addExpense} className="px-4 py-2 rounded-full text-xs font-semibold bg-[#63967B] text-white">+ Add</button>
              </div>
              {expenses.map((x) => <div key={x.id} className="flex justify-between rounded-xl bg-slate-50 px-3.5 py-2 text-xs"><span>{x.date} &bull; {x.vendor}</span><div className="flex items-center gap-2"><span className="font-bold">${Number(x.amount).toFixed(2)}</span><button type="button" onClick={() => { const next = expenses.filter((item) => item.id !== x.id); setExpenses(next); localStorage.setItem("dc_expenses_v1", JSON.stringify(next)); }} className="rounded-lg border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 hover:bg-rose-100">Delete</button></div></div>)}
            </div>
          </section>
        )}

        {tab === "export" && (
          <section className="bg-white rounded-3xl p-6 shadow-sm ring-1 ring-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-slate-600">Monthly Time & Earnings Summary</h2>
            <p className="text-sm text-slate-600">Gross Earnings: <strong>${grossPay.toFixed(2)}</strong> &bull; Expenses: <strong>${totalExp.toFixed(2)}</strong> &bull; Net Countable: <strong>${netBeforeTax.toFixed(2)}</strong> &bull; Est. Take-Home: <strong>${netTakeHome.toFixed(2)}</strong></p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => window.print()} className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-200 hover:bg-slate-300 text-slate-600">Print / Save PDF Report</button>
              <button type="button" onClick={downloadCsv} className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#63967B] text-white">Download CSV Spreadsheet</button>
            </div>
          </section>
        )}

        {tab === "pricing" && <PricingTiers />}
      </div>
    <datalist id="work-types"><option value="Freelance / Client Project" /><option value="Hourly Job / Shift Clock-In" /><option value="Gig / On-the-Go Work" /><option value="Self-Employed / Business Admin" /></datalist>{miniMode && (<div style={{ left: miniPos.x, top: miniPos.y }} className="fixed z-50 w-72 rounded-3xl bg-gradient-to-b from-white to-slate-50/95 backdrop-blur shadow-[0_14px_30px_-6px_rgba(15,23,42,0.16),inset_0_2px_4px_rgba(255,255,255,0.95)] ring-1 ring-slate-200 p-4 space-y-2.5"><div onMouseDown={(e) => { setDragTarget("mini"); setDragOffset({ x: e.clientX - miniPos.x, y: e.clientY - miniPos.y }); }} className="flex justify-between items-center cursor-move select-none border-b border-slate-200 pb-1 text-[10px] font-bold uppercase text-slate-500"><span>:: Mini Clock (Drag)</span><button type="button" onClick={() => setMiniMode(false)} className="text-slate-600">Expand</button></div><div className="text-center"><div className="text-2xl font-mono font-semibold text-[#7BA68F]">{fmtTime(seconds)}</div>{breakActive && <div className="text-[11px] font-mono text-amber-600/85">{breakType}: {fmtTime(breakSeconds)}</div>}</div><div className="grid grid-cols-4 gap-1"><button type="button" onClick={onStart} disabled={running} className={`py-1 rounded-full text-[11px] font-semibold bg-[#7BA68F] text-white ${running ? "opacity-50" : ""}`}>{seconds > 0 && !running ? "Resume" : "Start"}</button><button type="button" onClick={onPause} className={`py-1 rounded-full text-[11px] font-semibold ${breakActive ? "bg-amber-500/80 text-white" : "bg-slate-200 text-slate-600"}`}>Pause</button><button type="button" onClick={logSession} className="py-1 rounded-full text-[11px] font-semibold bg-slate-200 text-slate-600">Save</button><button type="button" onClick={onReset} className="py-1 rounded-full text-[11px] font-semibold bg-slate-200/80 text-slate-600">Reset</button></div>{breakActive && (<select value={breakType} onChange={(e) => setBreakType(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-600"><option value="Bathroom Break">Bathroom Break</option><option value="Lunch Break">Lunch Break</option><option value="Dinner Break">Dinner Break</option><option value="Rest / Personal Break">Rest / Personal Break</option><option value="Client / Call Interruption">Client / Call Interruption</option></select>)}<div className="flex justify-between items-center pt-1"><span className="text-[10px] text-slate-500 truncate max-w-[165px]">{clientName}</span><button type="button" onClick={() => setNotesFlyout(!notesFlyout)} className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200 text-slate-600">Notes</button></div></div>)}{notesFlyout && (<div style={{ left: notesPos.x, top: notesPos.y }} className="fixed z-50 w-96 rounded-3xl bg-gradient-to-b from-white to-slate-50/95 backdrop-blur shadow-[0_14px_30px_-6px_rgba(15,23,42,0.16),inset_0_2px_4px_rgba(255,255,255,0.95)] ring-1 ring-slate-200 p-4 space-y-2.5"><div onMouseDown={(e) => { setDragTarget("notes"); setDragOffset({ x: e.clientX - notesPos.x, y: e.clientY - notesPos.y }); }} className="flex justify-between items-center cursor-move select-none border-b border-slate-200 pb-1 text-[10px] font-bold uppercase text-slate-500"><span>:: Session Notes (Drag)</span><button type="button" onClick={() => setNotesFlyout(false)} className="text-slate-600">Close</button></div><textarea rows={6} value={sessionNotes} onChange={(e) => setSessionNotes(e.target.value)} placeholder="Add client name, shift details, or break context..." className="w-full rounded-2xl border border-slate-200 bg-white/90 p-3 text-sm leading-relaxed text-slate-600 shadow-inner focus:outline-none focus:ring-2 focus:ring-[#7BA68F]/40" /><div className="flex justify-between items-center"><span className="text-[10px] text-slate-500">Auto-saved</span><button type="button" onClick={logSession} className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#7BA68F] text-white">Save & Log</button></div></div>)}</main>
  );
}


