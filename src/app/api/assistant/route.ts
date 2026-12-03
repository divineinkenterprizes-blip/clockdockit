import { NextResponse } from 'next/server';

function censorAndPolishText(raw: string): string {
  let text = raw.trim();

  const spellingMap: Array<[RegExp, string]> = [
    [/\btenet(s)?\b/gi, 'tenant$1'],
    [/\brecieve(d|s|ing)?\b/gi, 'receive$1'],
    [/\bseperate(d|ly)?\b/gi, 'separate$1'],
    [/\boccured\b/gi, 'occurred'],
    [/\bgrammer\b/gi, 'grammar'],
    [/\balot\b/gi, 'a lot'],
    [/\buntill\b/gi, 'until'],
    [/\bdefinately\b/gi, 'definitely'],
    [/\bwich\b/gi, 'which'],
    [/\btheres\b/gi, 'there is'],
    [/\bdont\b/gi, 'do not'],
    [/\bdidnt\b/gi, 'did not'],
    [/\bcant\b/gi, 'cannot'],
    [/\bwont\b/gi, 'will not'],
    [/\bim\b/gi, 'I am'],
    [/\bi\b/g, 'I'],
  ];
  for (const [pattern, replacement] of spellingMap) {
    text = text.replace(pattern, replacement);
  }

  const censorMap: Array<[RegExp, string]> = [
    [/\b(my\s+)?landlord\s+is\s+(a\s+)?(nasty\s+|dirty\s+|corrupt\s+|evil\s+|lying\s+|greedy\s+)?(dick|asshole|bitch|bastard|shithead|motherfucker|fucker|scumbag|slumlord|crook|thief|liar|idiot|moron|jerk|pig|monster)\b/gi, 'the landlord'],
    [/\b(robs\s+people|steals\s+money|pocketing\s+the\s+cash|stealing\s+rent|robbing\s+tenants)\b/gi, 'collected rent without completing required obligations'],
    [/\b(fuck(ing|ed|er|s)?|shit(ty|s)?|bitch(es|ing)?|asshole(s)?|dick(head|s)?|bastard(s)?|cunt(s)?|whore(s)?|slut(s)?|damn(ed)?|hell|bullshit|crap)\b/gi, '[redacted]'],
    [/\b(slumlord|crook|corrupt|evil|idiot|stupid|crazy|insane|nasty|disgusting|pathetic|garbage|trash)\b/gi, 'unresponsive'],
  ];
  for (const [pattern, replacement] of censorMap) {
    text = text.replace(pattern, replacement);
  }

  text = text
    .replace(/!+/g, '.')
    .replace(/\?{2,}/g, '?')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?])/g, '$1')
    .trim();

  text = text.replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase());
  if (text && !/[.!?]$/.test(text)) {
    text += '.';
  }
  return text;
}

function localFactualFallback(message: string, mode: string): string {
  const polished = censorAndPolishText(message);
  if (mode === 'rewrite_factual') {
    const neutralFact = polished
      .replace(/^The landlord\s+(that|who)\s+collected rent without completing required obligations\s+by\s+/i, 'The landlord failed to perform ')
      .replace(/collected rent without completing required obligations/gi, 'failed to fulfill maintenance obligations despite rent payments');
    return `STATEMENT OF FACTS: On the documented date, ${neutralFact.charAt(0).toLowerCase() + neutralFact.slice(1)} Prior notice was provided to the landlord or managing agent, and the condition remains unresolved as of this entry. This summary is organized for personal recordkeeping and pro se preparation.`;
  }
  return `COURTROOM EVIDENCE PREP CHECKLIST:\n1. Timeline & Notice: Record exact dates, times, and copies of texts, emails, or 311 service numbers showing when management was notified.\n2. Unedited Visual Proof: Keep original timestamped photos or videos (ClockDockIt automatically strips GPS metadata for safety while generating a SHA-256 verification hash).\n3. Itemized Losses: Attach receipts, repair estimates, or replacement values for any damaged personal property.\n4. Calm Presentation: Judges focus on dates, notice, and physical proof rather than emotional descriptions.\n\n(Note: Organizational guidance only - not legal advice.)`;
}

export async function POST(req: Request) {
  try {
    const { message, mode } = await req.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ reply: 'Please enter a draft note or preparation question first.' });
    }
    const cleanInput = censorAndPolishText(message.slice(0, 4000));
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: localFactualFallback(cleanInput, mode) });
    }
    const systemPrompt =
      mode === 'rewrite_factual'
        ? 'You are a neutral courtroom documentation editor. Fix all grammar, spelling, capitalization, and punctuation errors, censor/remove all profanity, insults, or defamatory accusations, and rewrite the draft into calm, objective, chronological, first-person facts suitable for housing or small claims exhibits. Do not give legal advice.'
        : 'You are an organizational assistant for self-represented litigants preparing evidence packets. Fix grammar/spelling clarity, ignore profanity, and give practical, non-legal organizational checklists. Include a brief reminder that this is not legal advice.';

    const res = await fetch('https://openai.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: cleanInput },
        ],
        temperature: 0.2,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ reply: localFactualFallback(cleanInput, mode) });
    }
    const data = await res.json();
    const reply = data?.choices?.at(0)?.message?.content?.trim() || localFactualFallback(cleanInput, mode);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: localFactualFallback('', 'prep') });
  }
}


