import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, MessageCircle } from 'lucide-react';
import { COMPANY, FOUNDER } from '../content/company';

const WORK = [
  {
    title: 'Business websites',
    line: 'Fast, clear websites that help customers understand a business and send an enquiry.',
    href: '/services/websites',
  },
  {
    title: 'Web apps & portals',
    line: 'Browser-based systems customers and teams can open from a link, without an app download.',
    href: '/services/web-apps',
  },
  {
    title: 'Business software',
    line: 'CRM, billing, inventory and internal tools shaped around how a business already works.',
    href: '/services/business-software',
  },
  {
    title: 'Google & AI visibility',
    line: 'SEO, GEO and AEO setup so Google and AI tools can read a business clearly.',
    href: '/seo-ai',
  },
] as const;

const PROFILES = [
  { label: 'Founder on LinkedIn', href: FOUNDER.linkedin },
  { label: 'VOOO LABS on LinkedIn', href: 'https://linkedin.com/company/vooolabs' },
  { label: 'VOOO LABS on Instagram', href: 'https://www.instagram.com/vooolabs.in/' },
  { label: 'VOOO LABS on YouTube', href: 'https://www.youtube.com/@vooolabs' },
  { label: 'VOOO LABS on Facebook', href: 'https://www.facebook.com/vooolabs.in' },
] as const;

export default function FounderPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want to talk about my business.',
  )}`;

  return (
    <div className="page-wrap relative min-h-screen overflow-x-clip bg-white text-slate-900">
      <div
        className="absolute inset-x-0 top-0 z-30 h-[2px] bg-gradient-to-r from-[#4285F4] via-[#7C3AED] to-[#F97316]"
        aria-hidden="true"
      />

      <section className="relative bg-[#F5F6FE] pb-16 pt-[104px] sm:pt-32" aria-label="Vrushabh Shinde, founder of VOOO LABS">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: 'radial-gradient(rgba(91,91,214,0.14) 1.2px, transparent 1.2px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-bold text-slate-500">
            <Link to="/" className="hover:text-slate-900">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link to="/about" className="hover:text-slate-900">About VOOO LABS</Link>
            <span aria-hidden="true"> / </span>
            <span className="text-slate-900">Vrushabh Shinde</span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black text-slate-800 shadow-lg shadow-indigo-500/10">
                Founder · VOOO LABS
              </p>
              <h1 className="mt-6 text-[44px] font-black leading-[1.02] tracking-tight text-slate-950 sm:text-6xl">
                Vrushabh Shinde
              </h1>
              <p className="mt-3 text-xl font-bold text-slate-700 sm:text-2xl">
                Founder of VOOO LABS
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
                Vrushabh Santosh Shinde started <strong className="text-slate-900">VOOO LABS</strong> in
                2025 as an online web and software company serving businesses across Maharashtra.
                The company builds proper-quality websites and software within a clear budget —
                and the VOOO LABS team handles every project step by step.
              </p>
              <ul className="mt-7 space-y-3 text-[16px] font-semibold text-slate-800">
                {[
                  'Message the company — our team handles your project',
                  'Clear price and time, confirmed before we start',
                  'Proper bill for every payment',
                  '100% code, domain and data in your name',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white">
                      <Check size={15} strokeWidth={3.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-[16px] font-bold text-white shadow-xl shadow-emerald-600/25"
                >
                  <MessageCircle size={20} /> Message VOOO LABS
                </a>
                <Link
                  to="/services"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-6 py-3.5 text-[16px] font-bold text-slate-800"
                >
                  See what we build <ArrowRight size={19} />
                </Link>
              </div>
            </div>

            <figure className="relative mx-auto w-full max-w-[420px]">
              <div aria-hidden="true" className="absolute inset-0 rotate-[-4deg] rounded-[36px] bg-[#4285F4]/15" />
              <div aria-hidden="true" className="absolute inset-0 rotate-[3deg] rounded-[36px] bg-[#F97316]/15" />
              <div className="relative overflow-hidden rounded-[36px] shadow-2xl shadow-indigo-900/25 ring-1 ring-black/5">
                <picture>
                  <source srcSet="/images/vrushabh-shinde.webp" type="image/webp" />
                  <img
                    src="/images/vrushabh-shinde.jpg"
                    alt="Vrushabh Santosh Shinde, founder of VOOO LABS"
                    className="aspect-[4/5] w-full object-cover object-top"
                    width={800}
                    height={1000}
                    fetchPriority="high"
                  />
                </picture>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0F1E]/95 via-[#0A0F1E]/55 to-transparent p-6 pt-20 text-white">
                  <span className="block text-2xl font-black">{FOUNDER.name}</span>
                  <span className="mt-1 block text-[15px] font-semibold text-white/85">
                    Founder · VOOO LABS · Online, serving Maharashtra
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20" aria-label="What VOOO LABS builds">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#7C3AED]">VOOO LABS</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
          The company comes first. The work speaks clearly.
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
          Vrushabh founded VOOO LABS so new and small businesses could get proper design and
          software quality within budget — not cheap work, and not market prices that stop a
          good business from starting. Every project is handled by the company, with clear
          steps and approval before the next step.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {WORK.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="group rounded-[28px] border border-slate-200 bg-[#FAFAFF] p-6 transition-colors hover:border-indigo-300 sm:p-7"
            >
              <h3 className="flex items-center justify-between gap-4 text-2xl font-black text-slate-950">
                {item.title}
                <ArrowRight className="shrink-0 text-[#7C3AED] transition-transform group-hover:translate-x-1" />
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-slate-600">{item.line}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#F5F6FE] py-16 sm:py-20" aria-label="Official profiles">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#7C3AED]">Official profiles</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
              One name. One company. Clear links.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              These are the official VOOO LABS profiles, plus Vrushabh Shinde&apos;s LinkedIn.
              For project work, message the company — our team will take it from there.
            </p>
          </div>
          <ul className="divide-y divide-slate-200 rounded-[28px] border border-slate-200 bg-white px-6">
            {PROFILES.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="me noreferrer"
                  className="flex min-h-[64px] items-center justify-between gap-4 py-4 text-[17px] font-bold text-slate-900"
                >
                  {profile.label}
                  <ExternalLink size={19} className="shrink-0 text-slate-400" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20" aria-label="Co-Founders of VOOO LABS">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#7C3AED]">Co-Founders</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Built together, as a company.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">Pranav Ranaware leads technology and backend systems. Harshvardhan Tanpure, Co-Founder &amp; CFO, leads finance — clear pricing and a proper bill on every project.</p>
        <Link to="/about/co-founders" className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#0A0F1E] px-6 py-3.5 text-[16px] font-bold text-white">
          Meet the co-founders <ArrowRight size={19} />
        </Link>
      </section>
    </div>
  );
}
