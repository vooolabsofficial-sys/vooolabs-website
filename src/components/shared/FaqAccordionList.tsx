import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqAccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqAccordionListProps {
  items: FaqAccordionItem[];
  accent?: 'blue' | 'purple';
  defaultOpenIndex?: number | null;
}

export default function FaqAccordionList({
  items,
  accent = 'blue',
  defaultOpenIndex = 0,
}: FaqAccordionListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const accentTextClass = accent === 'purple' ? 'text-purple-600' : 'text-blue-600';

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${item.id}-panel`;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-all duration-200 ${
              isOpen
                ? 'border-slate-900 bg-white shadow-xs'
                : 'border-slate-200/90 bg-[#F8F9FC] hover:bg-white'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div className="flex items-start gap-3.5">
                <span className={`font-mono text-xs font-bold ${accentTextClass} mt-1 shrink-0`}>
                  0{idx + 1}
                </span>
                <h3
                  id={item.id}
                  className="font-bold text-sm sm:text-base text-slate-950 leading-snug"
                >
                  {item.question}
                </h3>
              </div>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`text-slate-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-slate-950' : ''
                }`}
              />
            </button>

            <div
              id={panelId}
              aria-labelledby={item.id}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 border-t border-slate-100">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3.5">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
