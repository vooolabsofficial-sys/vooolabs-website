import { motion } from 'framer-motion';

const EASING = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  {
    num: '01',
    title: 'Operational Discovery',
    desc: 'We map your exact workflow and goals before writing a line of code.',
  },
  {
    num: '02',
    title: 'Fixed Scope & Timeline',
    desc: 'Clear deliverables, milestones, and fixed budget agreed upfront before coding starts.',
  },
  {
    num: '03',
    title: 'Iterative Build & Live Previews',
    desc: 'Review real working staging builds at every milestone with zero guesswork.',
  },
  {
    num: '04',
    title: 'Deployment, Warranty & Full IP Handover',
    desc: 'Production launch, 30-day post-launch bug-fix support, team walkthrough, and clean GitHub repository handover.',
  },
];

export default function ServicesDeliveryRail() {
  return (
    <section 
      className="bg-[#F8F9FC] border-t border-slate-200/80 py-16 sm:py-20 px-6 select-none text-left relative overflow-hidden"
      aria-label="How VOOO LABS Delivers Projects"
    >
      {/* TOP 2PX STUDIO BRAND PROGRESS LINE (MATCHING HOMEPAGE VALUE STRIP) */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.85, ease: EASING }}
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 origin-left z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, ease: EASING }}
        >
          <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
            HOW WE ENGINEER & DELIVER
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 leading-tight">
            From Operational Bottlenecks to <span className="text-blue-600">Live Production.</span>
          </h2>
        </motion.div>

        {/* 4 ALIGNED OPEN COLUMNS (DIVIDE-X ON DESKTOP, DIVIDE-Y ON MOBILE, ZERO BOX CARDS) */}
        <div className="mt-8 border-y border-slate-200/80 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 grid grid-cols-1 md:grid-cols-4">
          {STEPS.map((step, idx) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASING }}
              className="py-6 md:py-7 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-start"
            >
              <span className="font-mono text-xs font-bold text-blue-600 mb-2.5 tracking-wider">
                {step.num}
              </span>
              <h3 className="text-base font-bold text-slate-950 mb-2 leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
