interface FooterProps {
  onScrollTo: (selector: string) => void;
}

export function Footer({ onScrollTo }: FooterProps) {
  const handleLink = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onScrollTo(target);
  };

  return (
    <footer className="bg-[#FAF9F7] text-stone-600 py-16 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-stone-200">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              onClick={(e) => handleLink(e, '#top')}
              className="font-wide font-bold text-2xl tracking-[0.04em] text-[#141216] inline-block"
            >
              FAWABO
            </a>
            <p className="text-sm text-stone-600 leading-relaxed max-w-md">
              Sanctuaire spirituel et pharmacopée traditionnelle. Consultations
              individuelles en ligne ou sur place, savons et parfums rituels,
              remèdes ancestraux et travaux d’harmonie affective.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="lbl text-[11px] text-[#8A621E]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#prologue"
                  onClick={(e) => handleLink(e, '#prologue')}
                  className="hover:text-[#141216] transition-colors"
                >
                  Prologue &amp; Sanctuaire
                </a>
              </li>
              <li>
                <a
                  href="#remedes"
                  onClick={(e) => handleLink(e, '#remedes')}
                  className="hover:text-[#141216] transition-colors"
                >
                  Savons, Parfums &amp; Remèdes
                </a>
              </li>
              <li>
                <a
                  href="#amour"
                  onClick={(e) => handleLink(e, '#amour')}
                  className="hover:text-[#141216] transition-colors"
                >
                  Côté Amour
                </a>
              </li>
              <li>
                <a
                  href="#consultation"
                  onClick={(e) => handleLink(e, '#consultation')}
                  className="hover:text-[#141216] transition-colors"
                >
                  Prendre Rendez-vous
                </a>
              </li>
              <li>
                <a
                  href="#temoignages"
                  onClick={(e) => handleLink(e, '#temoignages')}
                  className="hover:text-[#141216] transition-colors"
                >
                  Témoignages
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  onClick={(e) => handleLink(e, '#blog')}
                  className="hover:text-[#141216] transition-colors"
                >
                  Blog &amp; Rituels
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="lbl text-[11px] text-[#8A621E]">
              Confidentialité &amp; Accompagnement
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              Toutes les consultations sont strictement confidentielles. Les
              préparations traditionnelles sont expédiées sous pli neutre et
              sécurisé.
            </p>
            <p className="text-xs text-stone-500">
              Horaires des séances : Lundi au Dimanche · 09h00 — 21h00
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Sanctuaire FAWABO. Tous droits réservés.</p>
          <p>
            Tradition spirituelle &amp; guérison ancestrale · Paiement sécurisé
          </p>
        </div>
      </div>
    </footer>
  );
}
