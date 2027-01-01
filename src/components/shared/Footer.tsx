import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, MessageSquare, Phone } from 'lucide-react';
import { openStudioAi } from '../../content/studioAiData';
import VoooolabsLogo from './VoooolabsLogo';
import { COMPANY, SOCIALS, whatsappLink, copyrightLine } from '../../content/company';

/*
 * Footer — original rachna parat: solid navy, card/box kahich nahi.
 * Brand + sadhe link column, social/legal ol, khali motha VOOO LABS watermark.
 * Mobile vegala lahan, card nahi.
 */

const columns = [
  {
    title: 'Services',
    color: '#4285F4',
    links: [
      { to: '/services', label: 'All Services' },
      { to: '/services/websites', label: 'Business Websites' },
      { to: '/services/web-apps', label: 'Web Apps & Portals' },
      { to: '/services/business-software', label: 'Business Software' },
    ],
  },
  {
    title: 'Google & AI',
    color: '#F97316',
    links: [
      { to: '/seo-ai', label: 'Google & AI' },
      { to: '/seo-ai/google-seo', label: 'Google Search SEO' },
      { to: '/seo-ai/ai-search', label: 'AI Search · GEO/AEO' },
      { to: '/seo-ai/google-maps', label: 'Google Maps' },
      { to: '/seo-ai/google-ads', label: 'Google Ads' },
    ],
  },
  {
    title: 'Company',
    color: '#5B5BD6',
    links: [
      { to: '/products', label: 'Our Products' },
      { to: '/about', label: 'About VOOO LABS' },
      { to: '/contact', label: 'Contact' },
      { to: '/contact', label: 'Start a Project' },
    ],
  },
];

const legal = [
  { to: '/legal/terms', label: 'Terms of Service' },
  { to: '/legal/privacy', label: 'Privacy Policy' },
  { to: '/legal/refunds', label: 'Refund Policy' },
  { to: '/legal/ip-ownership', label: 'Code Ownership' },
];

const socials = [
  {
    href: whatsappLink, label: 'WhatsApp VOOO LABS',
    path: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
  },
  {
    href: SOCIALS.linkedin, label: 'VOOO LABS on LinkedIn',
    path: (<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></>),
  },
  {
    href: 'https://www.instagram.com/vooolabs.in/', label: 'VOOO LABS on Instagram',
    path: (<><rect width="20" height="20" x="2" y="2" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" /></>),
  },
  {
    href: 'https://www.youtube.com/@vooolabs', label: 'VOOO LABS on YouTube',
    path: (<><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></>),
  },
  {
    href: 'https://www.facebook.com/vooolabs.in/', label: 'VOOO LABS on Facebook',
    path: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    href: `mailto:${COMPANY.email}`, label: 'Email VOOO LABS',
    path: (<><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>),
  },
];

const mobileCols = [
  {
    title: 'Services',
    color: '#4285F4',
    links: [
      { to: '/services/websites', label: 'Websites' },
      { to: '/services/web-apps', label: 'Web Apps' },
      { to: '/services/business-software', label: 'Software' },
      { to: '/seo-ai', label: 'Google & AI' },
      { to: '/services', label: 'All Services' },
    ],
  },
  {
    title: 'Company',
    color: '#F97316',
    links: [
      { to: '/products', label: 'Products' },
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
      { to: '/legal/terms', label: 'Terms' },
      { to: '/legal/privacy', label: 'Privacy' },
      { to: '/legal/refunds', label: 'Refunds' },
    ],
  },
];

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="relative w-full overflow-hidden border-t border-white/[0.08] bg-[#05070E] text-white"
      role="contentinfo"
      aria-label="VOOO LABS footer"
    >
      {/* Halka varcha glow — original sarkha */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[350px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(66,133,244,0.08),transparent_65%)] blur-[100px]"
      />

      {/* ============ DESKTOP / TABLET ============ */}
      <div className="relative z-10 mx-auto hidden max-w-6xl px-6 pb-4 pt-14 md:block">
        {/* CTA — ek ol, box nahi */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-10">
          <div className="max-w-xl">
            <p className="text-[34px] font-black leading-[1.1] tracking-tight text-white">
              Tell us your problem in <span className="text-[#F97316]">one line.</span>
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-400">
              Tell us the problem. Our team replies with the next step.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] items-center gap-2 rounded-full bg-white px-6 text-[15px] font-bold text-[#05070E] transition-transform hover:scale-[1.04] active:scale-95"
            >
              <MessageSquare size={17} aria-hidden="true" /> WhatsApp us
            </a>
            <Link
              to="/contact"
              className="group flex min-h-[50px] items-center gap-2 rounded-full bg-gradient-to-r from-[#4285F4] via-[#7C3AED] to-[#F97316] px-6 text-[15px] font-bold text-white transition-transform hover:scale-[1.04] active:scale-95"
            >
              Start a Project
              <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Brand + sadhe link column — original 12-column grid */}
        <div className="grid grid-cols-12 gap-10 pt-12">
          <div className="col-span-4 space-y-5">
            <Link to="/" className="group inline-flex items-center" aria-label="VOOO LABS Home">
              <VoooolabsLogo surface="dark" className="h-9 w-auto transition-transform duration-200 group-hover:scale-[1.02]" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              Websites, web apps, business software and Google &amp; AI visibility — proper design at a price a growing business can afford.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-400">
              <a href={`mailto:${COMPANY.email}`} className="transition-colors hover:text-white">{COMPANY.email}</a>
              <span className="select-none text-white/20" aria-hidden="true">·</span>
              <a href={`mailto:${COMPANY.supportEmail}`} className="transition-colors hover:text-white">{COMPANY.supportEmail}</a>
            </div>
            <p className="font-mono text-[11px] leading-relaxed text-slate-400">
              Udyam Registered MSME · Proper billing
              <br />
              Online studio · Serving Maharashtra
            </p>
          </div>

          {columns.map((col, i) => (
            <nav key={col.title} aria-label={col.title} className={i === 1 ? 'col-span-2' : 'col-span-3'}>
              <p className="mb-4 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: col.color }} aria-hidden="true" />
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link
                      to={l.to}
                      className="inline-block text-sm text-slate-300 transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                {col.title === 'Company' && (
                  <>
                    <li>
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-sm text-slate-300 transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                      >
                        WhatsApp our team
                      </a>
                    </li>
                    <li className="pt-1">
                      <button
                        type="button"
                        onClick={openStudioAi}
                        title="Open Quick Answers (Cmd+K / Ctrl+K)"
                        className="flex items-center gap-1.5 font-mono text-xs text-slate-300 transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                      >
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4285F4]" aria-hidden="true" />
                        Quick Answers
                        <kbd className="ml-0.5 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">⌘K</kbd>
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </nav>
          ))}
        </div>

        {/* Social davikade · Legal ujvikade — original ol */}
        <div className="mt-10 flex items-center justify-between gap-5 border-t border-white/[0.08] pb-2 pt-6">
          <div className="flex items-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:text-white active:scale-95"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {s.path}
                </svg>
              </a>
            ))}
          </div>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1 text-xs font-medium text-slate-400">
            {legal.map((l, i) => (
              <span key={l.to} className="flex items-center gap-5">
                {i > 0 && <span className="select-none text-white/20" aria-hidden="true">·</span>}
                <Link to={l.to} className="transition-colors hover:text-white">{l.label}</Link>
              </span>
            ))}
          </nav>
        </div>

        {/* Motha VOOO LABS watermark — original sarkha */}
        <div aria-hidden="true" className="pointer-events-none flex select-none items-center justify-center overflow-hidden pb-3 pt-6">
          <VoooolabsLogo variant="watermark" className="h-auto w-full max-w-5xl select-none" />
        </div>
      </div>

      {/* Bottom bar — desktop */}
      <div className="relative z-10 hidden border-t border-white/[0.08] bg-black/30 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 text-xs text-slate-400">
          <p className="text-slate-300">{copyrightLine()}</p>
          <span className="flex items-center gap-2 font-mono text-[11px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4285F4]" aria-hidden="true" />
            Online · Serving Maharashtra
          </span>
          <button
            type="button"
            onClick={toTop}
            className="group flex items-center gap-1.5 font-semibold text-slate-300 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
        {/* Fixed bottom bar sathi jaga */}
        <div aria-hidden="true" className="h-20" />
      </div>

      {/* ============ MOBILE — vegala lahan, card nahi ============ */}
      <div className="relative z-10 px-5 pb-28 pt-9 md:hidden">
        <Link to="/" className="inline-flex items-center" aria-label="VOOO LABS Home">
          <VoooolabsLogo surface="dark" className="h-7 w-auto" />
        </Link>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
          Websites, software &amp; Google visibility — proper design, affordable price.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-white text-[15px] font-bold text-[#05070E] active:scale-95"
          >
            <MessageSquare size={17} aria-hidden="true" /> WhatsApp
          </a>
          <a
            href={`tel:+${COMPANY.whatsapp}`}
            className="flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/20 text-[15px] font-bold text-white active:scale-95"
          >
            <Phone size={17} aria-hidden="true" /> Call us
          </a>
        </div>

        <nav className="mt-7 grid grid-cols-2 gap-x-6" aria-label="Footer">
          {mobileCols.map((col) => (
            <div key={col.title}>
              <p className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em]" style={{ color: col.color }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: col.color }} aria-hidden="true" />
                {col.title}
              </p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="flex min-h-[40px] items-center text-[15px] text-slate-300 active:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-6 flex items-center gap-2.5">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined} aria-label={s.label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] text-slate-300 active:scale-95">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.path}</svg>
            </a>
          ))}
        </div>

        <button type="button" onClick={openStudioAi} className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/20 text-[15px] font-bold text-white active:scale-95">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4285F4]" aria-hidden="true" /> Quick Answers
        </button>
        <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-slate-400">
          Udyam Registered MSME · Proper billing · Online, serving Maharashtra
        </p>

        {/* Lahan watermark */}
        <div aria-hidden="true" className="pointer-events-none mt-5 select-none overflow-hidden">
          <VoooolabsLogo variant="watermark" className="h-auto w-full select-none" />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-slate-400">{copyrightLine()}</p>
          <button
            type="button"
            onClick={toTop}
            aria-label="Back to top"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 active:scale-95"
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
