import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import ChessPhone from '../products/ChessPhone';
import { FEATURED_PRODUCT, UPCOMING_PRODUCTS } from '../../content/products';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * Home var Products chi olakh — Chess phone + shelf chi zalak.
 * Purna mahiti /products var; ithe fakt "amhi swata pan banavto" ha vishwas.
 */
export default function ProductsSection() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section aria-labelledby="homepage-products" className="relative overflow-hidden border-t border-slate-200/80 bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(780px circle at 88% 18%, rgba(124,58,237,0.12), transparent 62%), radial-gradient(640px circle at 6% 92%, rgba(249,115,22,0.10), transparent 62%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-8 select-none whitespace-nowrap text-[16vw] font-black leading-none tracking-tight lg:text-[9rem]"
        style={{ color: 'transparent', WebkitTextStroke: '1.5px rgba(124,58,237,0.13)' }}
      >
        PRODUCTS
      </span>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: EASING }}
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            Our own products
          </span>
          <h2 id="homepage-products" className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            We build for clients.
            <span className="block text-[#7C3AED]">And we build our own.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-slate-600 sm:text-lg">
            First product: <strong className="text-slate-900">Vooo Chess 3D</strong> — offline
            3D chess on your phone, live now on Google Play. Classes software, a CRM and more
            games are on the shelf next.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {UPCOMING_PRODUCTS.map((p) => (
              <span
                key={p.slug}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold ring-1 ring-slate-900/[0.07]"
                style={{ background: `${p.accent}10`, color: '#1E293B' }}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: p.accent }} />
                {p.name} · Coming soon
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[16px] font-extrabold text-white outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              style={{
                background: 'linear-gradient(120deg,#0A0F1E 25%,#5B5BD6 72%,#7C3AED)',
                boxShadow: '0 18px 36px -16px rgba(10,15,30,0.55)',
              }}
            >
              See our products
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            {FEATURED_PRODUCT.storeUrl && (
              <a
                href={FEATURED_PRODUCT.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-extrabold text-slate-900 ring-1 ring-slate-900/10 outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              >
                <Play size={16} fill="currentColor" aria-hidden="true" />
                Google Play
              </a>
            )}
          </div>
          <p className="mt-3 text-[13.5px] font-medium text-slate-500">
            ● Live now on Google Play — free, no ads.
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 34, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: EASING }}
          className="justify-self-center lg:justify-self-end lg:pr-12"
        >
          <ChessPhone className="w-[min(68vw,282px)]" />
        </motion.div>
      </div>
    </section>
  );
}
