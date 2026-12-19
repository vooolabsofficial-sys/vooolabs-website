import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Globe,
  KeyRound,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { COMPANY, FOUNDER } from '../../content/company';

/* Real chunky VOOO LABS wordmark letter colours */
const BLUE = '#4285F4';
const INDIGO = '#5B5BD6';
const PURPLE = '#7C3AED';
const ORANGE = '#F97316';
const NAVY = '#0A0F1E';
const EASE = [0.22, 1, 0.36, 1] as const;

/** Gentle scroll reveal — information arrives slowly, one block at a time. */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  kicker,
  colour,
  title,
  copy,
}: {
  kicker: string;
  colour: string;
  title: string;
  copy?: string;
}) {
  return (
    <Reveal>
      <span
        className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-black uppercase tracking-[0.14em] shadow-md shadow-slate-900/5"
        style={{ color: colour }}
      >
        <span className="h-2 w-2 rounded-full" style={{ background: colour }} aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="mt-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
        {title}
      </h2>
      {copy ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{copy}</p> : null}
    </Reveal>
  );
}

const SERVICES = [
  {
    icon: Globe,
    colour: BLUE,
    name: 'Business Websites',
    line: 'A fast website that explains your business in seconds and brings WhatsApp enquiries.',
    time: 'Live in 2–3 weeks',
    to: '/services/websites',
  },
  {
    icon: MonitorSmartphone,
    colour: INDIGO,
    name: 'Web Apps & Customer Portals',
    line: 'Your customers log in, see their order or booking status, and stop calling for updates.',
    time: 'Ready in 4–6 weeks',
    to: '/services/web-apps',
  },
  {
    icon: LayoutDashboard,
    colour: PURPLE,
    name: 'Business Software',
    line: 'CRM, orders, stock and GST billing in one system — built around how you already work.',
    time: 'Ready in 6–10 weeks',
    to: '/services/business-software',
  },
  {
    icon: Search,
    colour: ORANGE,
    name: 'Google SEO, GEO & AEO',
    line: 'Show up first on Google, get named by AI, and be the direct answer customers trust.',
    time: 'Monthly honest report',
    to: '/seo-ai',
  },
] as const;

const STEPS = [
  { n: '01', colour: BLUE, name: 'Talk', line: 'You tell us your problem in one line. We ask simple questions — no jargon.' },
  { n: '02', colour: INDIGO, name: 'Design', line: 'You see a preview of your website or system before we build it fully.' },
  { n: '03', colour: PURPLE, name: 'Build', line: 'We build it step by step and share preview links as the work grows.' },
  { n: '04', colour: ORANGE, name: 'Launch', line: 'Everything goes live in your name — code, domain, hosting and data.' },
  { n: '05', colour: NAVY, name: 'Grow', line: 'Google & AI visibility, support, and a 30-day bug-fix warranty after launch.' },
] as const;

const TRUST = [
  {
    icon: KeyRound,
    colour: BLUE,
    title: '100% yours',
    line: 'Source code, domain, hosting and customer data are handed over in your name.',
  },
  {
    icon: Sparkles,
    colour: INDIGO,
    title: 'Zero templates, zero lock-in',
    line: 'Built around your business, not forced into a ready-made template.',
  },
  {
    icon: ShieldCheck,
    colour: PURPLE,
    title: '30-day warranty',
    line: 'After launch, bugs are fixed under a 30-day post-launch warranty.',
  },
  {
    icon: Users,
    colour: ORANGE,
    title: 'Founder, directly',
    line: 'A small team of two, no sales team or middleman. You talk to the person building your project.',
  },
] as const;

export default function AboutSections() {
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello Vrushabh, I saw the About page of VOOO LABS. I want to talk about my business.',
  )}`;

  return (
    <>
      {/* ── a) Who we are / who we help ─────────────────────────────── */}
      <section className="relative bg-white py-20 sm:py-24" aria-label="Who we are and who we help">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            kicker="Who we are"
            colour={BLUE}
            title="An online studio for business owners in Maharashtra."
            copy="VOOO LABS is a small team of two, working online with no fixed office and no sales team. We work with shops, clinics, traders, institutes and service businesses across Maharashtra — on call, video and WhatsApp, with preview links at every step."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: MapPin,
                colour: BLUE,
                title: 'Online, serving Maharashtra',
                line: 'Wherever your business is in Maharashtra, we meet online and build remotely.',
              },
              {
                icon: Users,
                colour: PURPLE,
                title: 'Made for business owners',
                line: 'If customers are lost in Excel, not finding you on Google, or calling again and again for updates — that is exactly what we fix.',
              },
              {
                icon: MessageCircle,
                colour: ORANGE,
                title: 'Simple words, straight answers',
                line: 'Clear price and time before we start. No surprise charges, no technical jargon.',
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.12}>
                <article className="group h-full rounded-3xl border border-slate-200/80 bg-[#F8F9FE] p-7 shadow-[0_18px_44px_rgba(10,15,30,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_rgba(10,15,30,0.12)]">
                  <span
                    className="grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    style={{ background: c.colour, boxShadow: `0 14px 30px ${c.colour}55` }}
                  >
                    <c.icon size={26} />
                  </span>
                  <h3 className="mt-5 text-[22px] font-black leading-snug text-slate-950">{c.title}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-slate-600">{c.line}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── b) What we build ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#F5F6FE] py-20 sm:py-24" aria-label="What we build">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(91,91,214,0.13) 1.2px, transparent 1.2px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            kicker="What we build"
            colour={INDIGO}
            title="Four things. One goal: more customers, less manual work."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.name} delay={(i % 2) * 0.12}>
                <Link
                  to={s.to}
                  className="group relative block h-full overflow-hidden rounded-3xl bg-white p-7 shadow-[0_18px_44px_rgba(10,15,30,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_rgba(10,15,30,0.14)] sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
                    style={{ background: s.colour }}
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                      style={{ background: s.colour, boxShadow: `0 14px 30px ${s.colour}55` }}
                    >
                      <s.icon size={26} />
                    </span>
                    <span
                      className="rounded-full px-3 py-1.5 text-[13px] font-black"
                      style={{ background: `${s.colour}1A`, color: s.colour }}
                    >
                      {s.time}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-black leading-snug text-slate-950">{s.name}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-slate-600">{s.line}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-black" style={{ color: s.colour }}>
                    See this service
                    <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── c) How we work ──────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-24" aria-label="How we work">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            kicker="How we work"
            colour={PURPLE}
            title="First make it work, then make it beautiful."
            copy="Every project follows the same five steps, and the price and time are clear before we start."
          />
          <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-5">
            <span
              aria-hidden="true"
              className="absolute left-[27px] top-2 h-[calc(100%-16px)] w-[3px] rounded-full bg-gradient-to-b from-[#4285F4] via-[#7C3AED] to-[#F97316] opacity-30 md:left-0 md:top-[27px] md:h-[3px] md:w-full md:bg-gradient-to-r"
            />
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.14}>
                <li className="relative flex gap-5 md:block">
                  <span
                    className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[15px] font-black shadow-lg ring-4 ring-white"
                    style={{ color: s.colour, boxShadow: `0 14px 32px ${s.colour}44` }}
                  >
                    {s.n}
                  </span>
                  <div className="md:mt-5">
                    <h3 className="text-[22px] font-black text-slate-950">{s.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.line}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── d) Why trust ────────────────────────────────────────────── */}
      <section className="bg-[#F5F6FE] py-20 sm:py-24" aria-label="Why you can trust us">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            kicker="Why trust us"
            colour={ORANGE}
            title="Everything stays in your name."
            copy={`Started in ${COMPANY.foundedYear}. A team of two. Udyam Registered MSME. No fake numbers, no borrowed logos — judge us by the work you see on this website.`}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.11}>
                <article className="group h-full rounded-3xl bg-white p-7 shadow-[0_18px_44px_rgba(10,15,30,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_rgba(10,15,30,0.13)]">
                  <span
                    className="grid h-14 w-14 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    style={{ background: t.colour, boxShadow: `0 14px 30px ${t.colour}55` }}
                  >
                    <t.icon size={26} />
                  </span>
                  <h3 className="mt-5 text-[21px] font-black leading-snug text-slate-950">{t.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{t.line}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── e) Founder vision — Vrushabh's own words, 2026-12-19 ── */}
      <section className="bg-white py-20 sm:py-24" aria-label="Our vision, from the founder">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(10,15,30,0.16)]">
                <img
                  src="/images/vrushabh-shinde.webp"
                  alt={`${FOUNDER.name} — founder and builder of VOOO LABS`}
                  width={400}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <p className="mt-5 text-xl font-black text-slate-950">{FOUNDER.name}</p>
              <p className="mt-1 text-[14px] font-bold uppercase tracking-[0.12em] text-indigo-600">
                Founder &amp; builder · VOOO LABS
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: 'LinkedIn', href: FOUNDER.linkedin },
                  { label: 'Portfolio', href: FOUNDER.portfolio },
                  { label: 'Instagram', href: FOUNDER.instagram },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 bg-white px-4 text-[14px] font-bold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-700"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-8">
              <SectionHead kicker="Our vision" colour={BLUE} title="Good design should not cost a fortune." />
              <div className="mt-7 space-y-5 text-[17px] leading-[1.75] text-slate-600">
                <p>
                  <strong className="font-bold text-slate-900">Why we started: </strong>
                  in the market, a proper website or software cost far too much. A new or small
                  business could not afford it — so it stayed behind, even with a good product
                  and hard work.
                </p>
                <p>
                  <strong className="font-bold text-slate-900">What we believe: </strong>
                  proper design at an affordable price helps a small business grow. Not cheap
                  work for the sake of cheap — real quality, inside your budget. That is the
                  whole idea of VOOO LABS since {COMPANY.foundedYear}.
                </p>
                <p>
                  <strong className="font-bold text-slate-900">How we keep it honest: </strong>
                  we are a small team of two, with no sales team and no big office costs to pass
                  on to you. You talk directly to the founder, the price and time are clear
                  before we start, and everything we build is handed over in your name.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {[
                  `Started ${COMPANY.foundedYear}`,
                  'Team of two',
                  'Affordable, not cheap',
                  'Online · Serving Maharashtra',
                ].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5F6FE] px-4 py-2 text-[14px] font-black text-slate-800"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: ORANGE }} aria-hidden="true" />
                    {chip}
                  </span>
                ))}
              </div>
              <blockquote className="mt-8 rounded-3xl border-l-[6px] border-orange-500 bg-[#FFF7ED] p-6 text-[18px] font-semibold leading-relaxed text-slate-800 sm:p-7">
                “A new business should get proper design at a price it can afford — and grow
                from it. That is why VOOO LABS exists.”
                <footer className="mt-3 text-[14px] font-black uppercase tracking-[0.12em] text-orange-600">
                  — {FOUNDER.name}
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── f) CTA ──────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#F5F6FE] py-20 sm:py-24" aria-label="Talk to VOOO LABS">
        <div aria-hidden="true" className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-300/30 blur-[110px]" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-orange-200/60 blur-[110px]" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-black uppercase tracking-[0.14em] text-indigo-600 shadow-md shadow-slate-900/5">
              <BadgeCheck size={15} /> Next step
            </span>
            <h2 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
              Tell us your problem in one line.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
              Message on WhatsApp. The founder replies himself, asks simple questions, and gives a
              clear price and time — then you decide.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-4 text-[16px] font-bold text-white shadow-xl shadow-emerald-600/25 transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle size={19} /> Send this on WhatsApp
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-7 py-4 text-[16px] font-bold text-slate-800 transition-colors hover:border-indigo-400"
              >
                <Mail size={18} /> {COMPANY.email}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full px-4 py-4 text-[16px] font-bold text-indigo-700 transition-colors hover:text-indigo-900"
              >
                <Code2 size={18} /> Contact form <ArrowRight size={17} />
              </Link>
            </div>
            <p className="mt-6 text-[14px] font-semibold text-slate-500">
              This page sends nothing by itself — WhatsApp opens with a ready message, and you press send.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
