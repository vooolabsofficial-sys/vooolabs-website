import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { COMPANY } from '../content/company';

const COFOUNDERS = [
  {
    name: 'Pranav Ranaware',
    role: 'Co-Founder',
    focus: 'Technology · Backend',
    image: '/images/pranav-ranaware.jpg',
    webp: '/images/pranav-ranaware.webp',
    alt: 'Pranav Ranaware, Co-Founder at VOOO LABS',
    line: 'Pranav leads the backend side of VOOO LABS — the systems behind the screen that keep websites, web apps and business software fast, safe and reliable.',
    points: ['Backend systems and APIs', 'Databases and data flow', 'Speed, security and reliability'],
    accent: '#4285F4',
    soft: 'bg-[#4285F4]/10',
  },
  {
    name: 'Harshavardhan Tanpure',
    role: 'Co-Founder & CFO',
    focus: 'Finance',
    image: '/images/harshvardhan-tanpure.jpg',
    webp: '/images/harshvardhan-tanpure.webp',
    alt: 'Harshavardhan Tanpure, Co-Founder and CFO at VOOO LABS',
    line: 'Harshavardhan leads finance at VOOO LABS — clear pricing, proper bills and honest money handling on every project, from the first quote to the final payment.',
    points: ['Clear pricing before work starts', 'Proper bill for every payment', 'Honest, step-by-step payments'],
    accent: '#7C3AED',
    soft: 'bg-[#7C3AED]/10',
  },
] as const;

export default function CoFoundersPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent('Hello VOOO LABS, I want to talk about my business.')}`;

  return (
    <div className="page-wrap relative min-h-screen overflow-x-clip bg-white text-slate-900">
      <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-gradient-to-r from-[#4285F4] via-[#7C3AED] to-[#F97316]" aria-hidden="true" />

      <section className="relative bg-[#F5F6FE] pb-16 pt-[104px] sm:pt-32" aria-label="Co-Founders of VOOO LABS">
        <div aria-hidden="true" className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(rgba(91,91,214,0.14) 1.2px, transparent 1.2px)', backgroundSize: '26px 26px' }} />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-bold text-slate-500">
            <Link to="/" className="hover:text-slate-900">Home</Link><span aria-hidden="true"> / </span>
            <Link to="/about" className="hover:text-slate-900">About VOOO LABS</Link><span aria-hidden="true"> / </span>
            <span className="text-slate-900">Co-Founders</span>
          </nav>
          <p className="mt-10 inline-flex rounded-full bg-white px-4 py-2 text-sm font-black text-slate-800 shadow-lg shadow-indigo-500/10">Co-Founders · VOOO LABS</p>
          <h1 className="mt-6 max-w-3xl text-[44px] font-black leading-[1.02] tracking-tight text-slate-950 sm:text-6xl">The people building VOOO LABS, together.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            VOOO LABS is a company, not one person. Technology and finance each have a clear
            owner, so every project moves step by step — with clear price, clear time and a
            proper bill.
          </p>
        </div>
      </section>

      <section aria-label="Meet the co-founders">
        {COFOUNDERS.map((person, i) => (
          <article key={person.name} className={i % 2 ? 'bg-white' : 'bg-white'}>
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr]">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <p className="inline-flex rounded-full bg-[#F5F6FE] px-4 py-2 text-sm font-black text-slate-800 shadow-lg shadow-indigo-500/10">{person.role} · VOOO LABS</p>
                <h2 className="mt-6 text-[44px] font-black leading-[1.02] tracking-tight text-slate-950 sm:text-6xl">{person.name}</h2>
                <p className="mt-3 text-xl font-bold sm:text-2xl" style={{ color: person.accent }}>{person.focus}</p>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{person.line}</p>
                <ul className="mt-7 space-y-3 text-[16px] font-semibold text-slate-800">
                  {person.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: person.accent }}><Check size={15} strokeWidth={3.5} /></span>{point}
                    </li>
                  ))}
                </ul>
              </div>
              <figure className={`relative mx-auto w-full max-w-[520px] ${i % 2 ? 'lg:order-1' : ''}`}>
                <div aria-hidden="true" className="absolute inset-0 rotate-[-4deg] rounded-[36px]" style={{ backgroundColor: person.accent + '26' }} />
                <div aria-hidden="true" className="absolute inset-0 rotate-[3deg] rounded-[36px] bg-[#F97316]/15" />
                <div className="relative overflow-hidden rounded-[36px] shadow-2xl shadow-indigo-900/25 ring-1 ring-black/5">
                  <picture>
                    <source srcSet={person.webp} type="image/webp" />
                    <img src={person.image} alt={person.alt} className="aspect-[4/5] w-full object-cover object-top" width={800} height={1000} loading={i === 0 ? 'eager' : 'lazy'} />
                  </picture>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0F1E]/95 via-[#0A0F1E]/55 to-transparent p-6 pt-20 text-white">
                    <span className="block text-2xl font-black">{person.name}</span>
                    <span className="mt-1 block text-[15px] font-semibold text-white/85">{person.role} · VOOO LABS · {person.focus}</span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="rounded-[36px] bg-[#F5F6FE] p-7 sm:p-10">
          <h2 className="max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Message the company. Our team handles your project.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">Tell us about your business. We will reply with clear next steps — price and time confirmed before we start.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-[16px] font-bold text-white shadow-xl shadow-emerald-600/25">
              <MessageCircle size={20} /> Message VOOO LABS
            </a>
            <Link to="/about/vrushabh-shinde" className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-6 py-3.5 text-[16px] font-bold text-slate-800">
              Meet the founder <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
