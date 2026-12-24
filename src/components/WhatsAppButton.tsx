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

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contacter Maître FAWABO sur WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
      title={`WhatsApp : ${WHATSAPP_NUMBER_DISPLAY}`}
      className="fixed bottom-[72px] md:bottom-6 right-4 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 sm:h-14 px-3.5 sm:px-5 rounded-full bg-[#673DE6] hover:bg-[#5025D1] text-white border-2 border-white shadow-xl shadow-[#2F1C6A]/30 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F1C6A]"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
        {WHATSAPP_NUMBER_DISPLAY}
      </span>
    </a>
  );
}
