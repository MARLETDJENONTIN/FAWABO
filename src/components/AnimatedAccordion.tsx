import { ChevronDown, Minus, Plus } from 'lucide-react';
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
  numbered?: boolean;
}

export function AnimatedAccordion({
  items,
  defaultOpenIndex = 0,
  className = '',
  numbered = false,
}: AnimatedAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  if (numbered) {
    return (
      <div className={`flex flex-col gap-3 ${className}`}>
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const triggerId = `${baseId}-trigger-${idx}`;
          const panelId = `${baseId}-panel-${idx}`;
          const num = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={item.id ?? item.question}
              className={`rounded-xl border transition-all duration-200 ${
                isOpen
                  ? 'border-ak-red/35 bg-[var(--bg-card)] shadow-[var(--shadow-sm)]'
                  : 'border-[var(--border)] bg-[var(--bg-card)] hover:border-ak-red/25'
              }`}
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold text-ak-red tabular-nums shrink-0">
                    {num}
                  </span>
                  <span className="font-bold text-base text-[var(--text)] leading-snug">
                    {item.question}
                  </span>
                </div>
                <span className="text-ak-red shrink-0">
                  {isOpen ? (
                    <Minus className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Plus className="w-5 h-5" aria-hidden="true" />
                  )}
                </span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                data-open={isOpen ? 'true' : 'false'}
                className="accordion-panel"
              >
                <div className="accordion-inner">
                  <p className="px-5 pl-13 pb-5 pt-0.5 text-sm text-[var(--text-2)] leading-relaxed">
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

  return (
    <div
      className={`divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden ${className}`}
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
              className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[var(--bg-card2)] transition-colors cursor-pointer min-h-[56px]"
            >
              <span className="text-sm sm:text-base font-bold text-[var(--text)] leading-snug">
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 text-ak-red shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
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
                <p className="px-5 sm:px-6 pb-5 pt-0.5 text-sm text-[var(--text-2)] leading-relaxed">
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
