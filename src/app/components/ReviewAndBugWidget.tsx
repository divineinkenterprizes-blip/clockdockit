'use client';
import { useState, useEffect } from 'react';
import { Star, Bug, MessageSquarePlus, X, CheckCircle2 } from 'lucide-react';
const STARS = [1, 2, 3, 4, 5];
const BAD = ['dick', 'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'cunt', 'whore', 'slut', 'bullshit', 'damn', 'piss'];
const SEED_REVIEWS = [
  { id: 'seed-1', name: 'Marcus T.', role: '1099 Subcontractor', rating: 5, comment: 'Tracked my weekly hours, net pay, and monthly income cap in one clean log. Exported my report in seconds.', date: 'Nov 20, 2026' },
  { id: 'seed-2', name: 'Elena R.', role: 'Housing Advocate', rating: 5, comment: 'Automatic GPS stripping and chronological timestamps solve the biggest headache tenants face in Housing Court.', date: 'Nov 22, 2026' },
  { id: 'seed-3', name: 'Devon K.', role: 'Beta Tester', rating: 5, comment: 'No accounts to forget, everything stays private on my device, and the PDF binder looks super professional.', date: 'Nov 25, 2026' }
];
export default function ReviewAndBugWidget({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<'review' | 'bug'>('review');
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [comment, setComment] = useState('');
  const [bugText, setBugText] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [reviews, setReviews] = useState<any[]>(SEED_REVIEWS);
  const [exitOpen, setExitOpen] = useState(false);
  useEffect(() => {
    try {
      localStorage.removeItem('dv_verified_reviews_v1');
      const s = localStorage.getItem('dv_verified_reviews_v2');
      if (s) { const parsed = JSON.parse(s); if (Array.isArray(parsed) && parsed.length) setReviews([...parsed, ...SEED_REVIEWS].sort((a: any, b: any) => b.rating - a.rating)); }
    } catch {}
  }, []);
  useEffect(() => {
    if (compact) return;
    const h = (e: MouseEvent) => {
      if (e.clientY <= 5 && !sessionStorage.getItem('dv_exit_shown')) {
        sessionStorage.setItem('dv_exit_shown', '1');
        if (performance.now() < 60000) return; setExitOpen(true);
      }
    };
    document.addEventListener('mouseleave', h);
    return () => document.removeEventListener('mouseleave', h);
  }, [compact]);
  const hasBad = (t: string) => BAD.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(t));
  const addRev = (e: any) => {
    e.preventDefault(); setErr('');
    if (!comment.trim()) return;
    if (hasBad(comment) || hasBad(name) || hasBad(role)) { setErr('Please keep reviews respectful and free of profanity.'); return; }
    const item = { id: String(Date.now()), name: name.trim() || 'Verified Beta User', role: role.trim() || 'Early Tester', rating, comment: comment.trim(), date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) };
    const up = [item, ...reviews].sort((a: any, b: any) => b.rating - a.rating); setReviews(up);
    try { localStorage.setItem('dv_verified_reviews_v2', JSON.stringify(up)); } catch {}
    window.location.href = `mailto:admin@ClockDockIt.org?subject=${encodeURIComponent('ClockDockIt ' + rating + '-Star Review')}&body=${encodeURIComponent('Rating: ' + rating + '/5\nName: ' + item.name + '\nRole: ' + item.role + '\nReview: ' + item.comment)}`;
    const ty: Record<number, string> = {
      5: 'Thank you so much for the 5-star review! We are thrilled ClockDockIt is helping you organize your records.',
      4: 'Thank you for the 4-star review! We appreciate your support  - if anything could make ClockDockIt a 5-star experience for you, let us know anytime.',
      3: 'Thank you for your 3-star review and honest feedback. We want to earn all 5 stars  - please tell us what we could improve or click Report a Bug above!',
      2: 'Thank you for your honest feedback  - we are sorry your experience was not a 5-star one. Please click Report a Bug above or email admin@ClockDockIt.org so we can make this right.',
      1: 'Thank you for your honest feedback  - we are sorry your experience was not a 5-star one. Please click Report a Bug above or email admin@ClockDockIt.org so we can make this right.'
    };
    setMsg(ty[rating] || ty[5]); setName(''); setRole(''); setComment(''); setRating(5);
    setTimeout(() => setMsg(''), 15000);
  };
  const addBug = (e: any) => { e.preventDefault(); setErr(""); if (!bugText.trim()) return; if (hasBad(bugText)) { setErr("Please keep bug reports respectful and free of profanity."); return; } const txt = bugText.trim(); setBugText(""); setMsg("Opening your email app to send this bug report to bugs@ClockDockIt.org..."); window.location.href = `mailto:admin@ClockDockIt.org?subject=${encodeURIComponent("ClockDockIt Pre-Launch Bug Report")}&body=${encodeURIComponent(txt + "\n\nPage: " + window.location.href)}`; setTimeout(() => setMsg(""), 15000); };
  return (<><iframe name="fs_bug_frame" style={{display:"none"}} /><iframe name="fs_bug_frame" style={{display:"none"}} /><section id="reviews-and-bugs" className={compact ? 'mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200' : 'max-w-5xl mx-auto px-4 py-12 border-t border-slate-200'}>
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div><h2 className={compact ? 'text-base font-bold text-slate-600' : 'text-xl sm:text-2xl font-bold text-slate-600'}>{compact ? 'Before You Finish: Rate Your Experience or Report a Bug' : 'Verified Reviews & Pre-Launch Bug Reporting'}</h2><p className="text-xs sm:text-sm text-slate-600 mt-1">Share a review or flag a pre-launch issue so we can keep improving ClockDockIt.</p></div>
      <div className="inline-flex rounded-lg border border-slate-300 bg-white p-1 self-start">
        <button type="button" onClick={() => { setMode('review'); setErr(''); }} className={'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ' + (mode === 'review' ? 'bg-slate-200 text-slate-600 hover:bg-slate-300 border border-slate-300' : 'text-slate-600 hover:bg-slate-100')}><MessageSquarePlus className="w-3.5 h-3.5" /> Write a Review</button>
        <button type="button" onClick={() => { setMode('bug'); setErr(''); }} className={'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ' + (mode === 'bug' ? 'bg-orange-200 text-orange-800 hover:bg-orange-300 border border-orange-300' : 'bg-orange-200 text-orange-800 hover:bg-orange-300 whitespace-nowrap')}><Bug className="w-3.5 h-3.5" /> Report a Bug</button>
      </div></div>
    {msg && <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /><span>{msg}</span></div>}
    {err && <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm">{err}</div>}
    {mode === 'review' ? (<form onSubmit={addRev} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <div><label className="block text-xs font-semibold text-slate-600 mb-1">Your Star Rating</label><div className="flex items-center gap-1">{STARS.map((s) => (<button key={s} type="button" onClick={() => setRating(s)} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} className="p-0.5"><Star className={'w-6 h-6 ' + ((hover || rating) >= s ? 'fill-amber-400 text-amber-400' : 'text-slate-300')} /></button>))}<span className="ml-2 text-xs font-medium text-slate-600">{rating} out of 5 stars</span></div></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input type="text" placeholder="Your Name (e.g., Sarah M.)" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600" /><input type="text" placeholder="Role (e.g., Tenant, Paralegal, Beta Tester)" value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600" /></div>
      <textarea rows={3} required placeholder="Write your honest review of ClockDockIt..." value={comment} onChange={(e) => setComment(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600" />
      <button type="submit" className="bg-slate-200 text-slate-600 hover:bg-slate-300 border border-slate-300 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg">Submit {rating}-Star Review</button>
    </form>) : (
    <form onSubmit={addBug} className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm space-y-4">
      <p className="text-xs text-slate-600">Spotted a broken button, layout glitch, or download issue during our pre-launch test period? Describe what happened below:</p>
      <textarea rows={3} required placeholder="Describe the bug and which page/button you clicked..." value={bugText} onChange={(e) => setBugText(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600" />
      <button type="submit" className="bg-orange-200 text-orange-800 hover:bg-orange-300 border border-orange-300 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg hover:bg-amber-700">Send Bug Report</button>
    </form>)}
    {!compact && reviews.length > 0 && <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">{reviews.map((r) => (<div key={r.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"><div className="flex items-center gap-1 mb-2">{STARS.map((s) => (<Star key={s} className={'w-4 h-4 ' + (r.rating >= s ? 'fill-amber-400 text-amber-400' : 'text-slate-200')} />))}<span className="text-xs text-slate-400 ml-2">{r.date}</span></div><p className="text-sm text-slate-600 italic">&ldquo;{r.comment}&rdquo;</p><p className="text-xs font-semibold text-slate-600 mt-3">&mdash; {r.name}, <span className="font-normal text-slate-600">{r.role}</span></p></div>))}</div>}
  </section>
  {exitOpen && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"><div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200"><button type="button" onClick={() => setExitOpen(false)} aria-label="Close popup" className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="w-5 h-5" /></button><h3 className="text-lg font-bold text-slate-600">Before you go &mdash; how was ClockDockIt?</h3><p className="mt-1 text-sm text-slate-600">Your feedback helps us improve during our pre-launch test period.</p><div className="mt-4 flex flex-col sm:flex-row gap-2"><button type="button" onClick={() => { setMode('review'); setExitOpen(false); }} className="flex-1 rounded-lg bg-slate-200 text-slate-600 hover:bg-slate-300 border border-slate-300 px-4 py-2 text-xs font-semibold">Leave a Review</button><button type="button" onClick={() => { setMode('bug'); setExitOpen(false); }} className="flex-1 rounded-lg bg-orange-200 px-4 py-2 text-xs font-semibold text-orange-800 hover:bg-orange-300 border border-orange-300 text-orange-800">Report a Bug</button></div></div></div>)}
  </>);
}





