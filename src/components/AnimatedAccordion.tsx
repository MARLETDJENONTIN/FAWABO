import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

export interface AccordionEntry {
  id?: string;
  question: string;
  answer: string;
}

interface AnimatedAccordionProps {
  items: AccordionEntry[];
  defaultOpenIndex?: number | null;
  className?: string;
}

export function AnimatedAccordion({
  items,
  defaultOpenIndex = 0,
  className = '',
}: AnimatedAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div
      className={`divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden ${className}`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.id ?? item.question}>
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F7F9FB]/80 transition-colors cursor-pointer min-h-[56px]"
            >
              <span className="text-sm sm:text-base font-bold text-[#091145] leading-snug">
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 text-[#9B6F14] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  isOpen ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen ? 'true' : 'false'}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="px-5 sm:px-6 pb-5 pt-0.5 text-sm text-slate-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
