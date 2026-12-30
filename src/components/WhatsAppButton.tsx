import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { IMG_LOGO } from '../data/catalog';
import type { PageId } from '../types';

export const WHATSAPP_NUMBER_RAW = '22968139747';
export const WHATSAPP_NUMBER_DISPLAY = '+229 68 13 97 47';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(
  'Bonjour Maître FAWABO, je souhaite échanger pour une consultation.',
)}`;

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  onNavigatePage?: (page: PageId) => void;
}

export function WhatsAppButton({ onNavigatePage }: WhatsAppButtonProps) {
  const [open, setOpen] = useState(false);

  const handleQuickNav = (page: PageId) => {
    setOpen(false);
    if (onNavigatePage) {
      onNavigatePage(page);
    }
  };

  return (
    <div className="fixed bottom-[74px] md:bottom-7 right-4 sm:right-7 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Assistant rapide Sanctuaire FAWABO"
          className="w-[300px] sm:w-[340px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border-2)] shadow-[var(--shadow-xl)] overflow-hidden"
        >
          <div className="p-4 bg-ak-obsidian text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <img
                src={IMG_LOGO}
                alt="Icône FAWABO"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-lg object-cover border border-ak-red/50"
              />
              <div>
                <span className="block font-display font-bold text-sm leading-tight">
                  Sanctuaire FAWABO
                </span>
                <span className="block text-[11px] text-[#22C55E] font-mono tabular-nums mt-0.5">
                  ● 7j/7 · 07h00 — 19h00
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer l’assistant"
              className="text-white/70 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 flex flex-col gap-3">
            <p className="text-xs text-[var(--text-2)] leading-relaxed">
              Comment Maître FAWABO peut-il vous accompagner aujourd’hui ?
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleQuickNav('consultation')}
                className="px-3 py-1.5 rounded-lg bg-[var(--bg-card2)] border border-[var(--border)] text-[var(--text)] text-[11px] font-bold hover:border-ak-red hover:text-ak-red transition-colors cursor-pointer"
              >
                Horaires
              </button>
              <button
                type="button"
                onClick={() => handleQuickNav('consultation')}
                className="px-3 py-1.5 rounded-lg bg-[var(--bg-card2)] border border-[var(--border)] text-[var(--text)] text-[11px] font-bold hover:border-ak-red hover:text-ak-red transition-colors cursor-pointer"
              >
                Rendez-vous
              </button>
              <button
                type="button"
                onClick={() => handleQuickNav('boutique')}
                className="px-3 py-1.5 rounded-lg bg-[var(--bg-card2)] border border-[var(--border)] text-[var(--text)] text-[11px] font-bold hover:border-ak-red hover:text-ak-red transition-colors cursor-pointer"
              >
                Catalogue
              </button>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span className="font-mono tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Contacter Maître FAWABO sur WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
        className="chat-btn"
      >
        {open ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
        {!open && (
          <span aria-hidden="true" className="chat-notif">
            1
          </span>
        )}
      </button>
    </div>
  );
}
