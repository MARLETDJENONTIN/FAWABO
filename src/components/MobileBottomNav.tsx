import { Calendar, Heart, Home, Leaf, ShoppingBag } from 'lucide-react';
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
  { pageId: 'boutique', label: 'Boutique', Icon: ShoppingBag },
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
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#673DE6]/18"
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
                isCurrent ? 'text-[#673DE6]' : 'text-[#2F1C6A]/55'
              }`}
            >
              {isCurrent && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-3 h-[2px] bg-[#673DE6]"
                />
              )}
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
