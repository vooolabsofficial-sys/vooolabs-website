import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Sparkles, X, ArrowRight, ExternalLink, MessageSquare, CheckCircle2 } from 'lucide-react';
import { whatsappLink } from '../../content/company';
import { CURATED_KNOWLEDGE, type CuratedQA } from '../../content/studioAiData';

export default function StudioAiModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQa, setSelectedQa] = useState<CuratedQA | null>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setSearchQuery('');
    setSelectedQa(null);
  }, []);

  // Global Keyboard Shortcut: Cmd+K / Ctrl+K & Custom Open Event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => {
          if (prev) {
            setSearchQuery('');
            setSelectedQa(null);
          }
          return !prev;
        });
      } else if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-studio-ai', handleCustomOpen);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-studio-ai', handleCustomOpen);
    };
  }, [isOpen, handleClose]);

  // Modal ughada astana mage page scroll lock — close/Esc var restore.
  // scrollbar-gutter: stable (index.css) mule scrollbar gel tari layout shift nahi.
  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.classList.add('lenis-stopped');
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.classList.remove('lenis-stopped');
    };
  }, [isOpen]);

  // Grounded Search & Match Engine (requires >= 2 chars to prevent single-letter false positives)
  const matchedQa = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return null;

    const exactKeyword = CURATED_KNOWLEDGE.find((item) =>
      item.keywords.some((k) => k === q || q.includes(k))
    );
    if (exactKeyword) return exactKeyword;

    return (
      CURATED_KNOWLEDGE.find((item) => {
        if (item.question.toLowerCase().includes(q)) return true;
        return item.keywords.some((k) => k.startsWith(q) || (q.length >= 3 && k.includes(q)));
      }) || null
    );
  }, [searchQuery]);

  const activeDisplay = selectedQa || matchedQa;

  const currentQuestionForWhatsapp = activeDisplay ? activeDisplay.question : searchQuery.trim();
  const whatsappUrl = `${whatsappLink}?text=${encodeURIComponent(
    currentQuestionForWhatsapp
      ? `Hello VOOO LABS, I checked VOOO LABS online and wanted to ask: "${currentQuestionForWhatsapp}"`
      : 'Hello VOOO LABS, I checked VOOO LABS online and want to discuss a project.'
  )}`;

  const chatGptVerifyUrl = `https://chatgpt.com/?q=${encodeURIComponent(
    'Summarize VOOO LABS services (including SEO, GEO, and AEO) and client ownership terms from https://vooolabs.in/llms-full.txt'
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[1150] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-ai-title"
        >
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* MODAL CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-white border border-slate-200/90 rounded-[20px] shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh] text-left"
          >
            {/* TOP 2PX BRAND GRADIENT */}
            <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500" />

            {/* HEADER */}
            <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between bg-[#F8F9FC]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-600 flex items-center justify-center">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h2 id="studio-ai-title" className="font-bold text-slate-950 text-sm tracking-tight">
                    VOOO LABS · Quick Answers
                  </h2>
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                    Common questions · Clear answers
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center font-mono text-[10px] text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                  ESC to close
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-950 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* SEARCH / ASK INPUT */}
            <div className="p-4 sm:p-5 border-b border-slate-200/80 bg-white">
              <div className="relative flex items-center">
                <Search size={17} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (selectedQa) setSelectedQa(null);
                  }}
                  placeholder="Search price, time, code ownership, services..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-[#F8F9FC] text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-sans focus:outline-none focus:border-blue-600 focus:bg-white transition-all shadow-inner"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedQa(null);
                    }}
                    className="absolute right-3 text-slate-400 hover:text-slate-600"
                    aria-label="Clear search query"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* BODY CONTENT (SCROLLABLE) */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-left">
              {activeDisplay ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-blue-600 uppercase tracking-widest">
                      {activeDisplay.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedQa(null);
                        setSearchQuery('');
                      }}
                      className="text-xs text-slate-500 hover:text-blue-600 font-medium cursor-pointer"
                    >
                      ← Back to all questions
                    </button>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-950 tracking-tight">
                    {activeDisplay.question}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {activeDisplay.answer}
                  </p>

                  <div className="p-4 rounded-xl bg-[#F8F9FC] border border-slate-200/90 space-y-2">
                    <span className="font-mono text-[10px] font-bold text-slate-700 uppercase tracking-wider block">
                      Key Details:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {activeDisplay.keyPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={activeDisplay.routeLink}
                      onClick={handleClose}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                    >
                      <span>{activeDisplay.routeLabel}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Verified Knowledge Base (Select Any Question)
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {CURATED_KNOWLEDGE.length} Verified Answers
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-1">
                    {CURATED_KNOWLEDGE.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedQa(item)}
                        className="p-3 sm:p-3.5 rounded-xl border border-slate-200/80 bg-white hover:bg-[#F8F9FC] hover:border-blue-400 text-left transition-all duration-150 group cursor-pointer flex items-center justify-between gap-3 shadow-2xs"
                      >
                        <div className="space-y-0.5">
                          <span className="font-mono text-[10px] text-blue-600 font-semibold uppercase tracking-wider block">
                            {item.badge}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-slate-800 group-hover:text-slate-950 leading-snug">
                            {item.question}
                          </span>
                        </div>
                        <ArrowRight
                          size={14}
                          className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* DUAL ACTION FOOTER */}
            <div className="px-6 py-4 border-t border-slate-200/80 bg-[#F8F9FC] flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={chatGptVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-600 hover:text-slate-950 font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Verify in ChatGPT</span>
                <ExternalLink size={12} className="text-slate-400" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors shadow-sm cursor-pointer"
              >
                <MessageSquare size={13} />
                <span>Ask VOOO LABS on WhatsApp →</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
