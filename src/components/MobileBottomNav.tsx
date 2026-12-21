import { Calendar, Heart, Home, Leaf, Sparkles } from 'lucide-react';
import type { PageId } from '../types';

interface MobileBottomNavProps {
  activePage: PageId;
  onNavigatePage: (page: PageId) => void;
}

const MOBILE_TABS: {
  pageId: PageId;
  label: string;
  Icon: typeof Home;
}[] = [
  { pageId: 'accueil', label: 'Accueil', Icon: Home },
  { pageId: 'savons-parfums', label: 'Savons', Icon: Sparkles },
  { pageId: 'pharmacopee', label: 'Remèdes', Icon: Leaf },
  { pageId: 'amour', label: 'Amour', Icon: Heart },
  { pageId: 'consultation', label: 'RDV', Icon: Calendar },
];

export function MobileBottomNav({
  activePage,
  onNavigatePage,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navigation rapide mobile"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--nav-bg)] backdrop-blur-md border-t border-[var(--hairline-strong)]"
    >
      <div className="grid grid-cols-5 h-14 max-w-md mx-auto">
        {MOBILE_TABS.map(({ pageId, label, Icon }) => {
          const isCurrent = activePage === pageId;
          return (
            <button
              key={pageId}
              type="button"
              onClick={() => onNavigatePage(pageId)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                isCurrent
                  ? 'text-[var(--gold-soft)]'
                  : 'text-[var(--muted)] active:text-[var(--light)]'
              }`}
            >
              {isCurrent && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-3 h-[2px] rounded-b-full bg-[var(--accent)]"
                />
              )}
              <Icon
                className={`w-4 h-4 ${
                  isCurrent ? 'text-[var(--gold-soft)]' : 'text-[var(--muted)]'
                }`}
              />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
