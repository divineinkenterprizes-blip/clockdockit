import ReviewAndBugWidget from "./components/ReviewAndBugWidget";
import { Analytics } from "@vercel/analytics/next";
import SiteFooter from "./components/SiteFooter";
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'ClockDockIt - Precision Work-Hour, Benefit-Cap & Freelance Income Tracker',
    template: '%s | ClockDockIt',
  },
  description:
    'One-click work session timer, gross-to-net income calculator, and weekly/monthly hour-ceiling tracker for freelancers, gig workers, and disability benefit recipients.',
  icons: {
    icon: '/clockdockit-logo-header-256.png',
    apple: '/clockdockit-logo-header-256.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ClockDockIt',
    alternateName: 'Docket Clock',
    description:
      'One-click work session timer, gross-to-net income calculator, and weekly/monthly hour-ceiling tracker.',
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="bg-slate-50 text-slate-600 antialiased" suppressHydrationWarning>
        <div className="bg-amber-50 border-b border-amber-300 text-amber-950 text-xs sm:text-sm text-center py-2 px-4 font-medium">
          <strong>Pre-Launch Testing Period:</strong> ClockDockIt.org is currently in active beta testing as we fix bugs and finalize features ahead of our official launch. <a href="#reviews-and-bugs" className="underline font-semibold ml-1">Leave a Review or Report a Bug &rarr;</a>
        </div>
        <div>{children}<ReviewAndBugWidget /><SiteFooter /><Analytics /></div>
      </body>
    </html>
  );
}


