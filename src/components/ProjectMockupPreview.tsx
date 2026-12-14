import React, { useState } from 'react';
import { Globe, Calculator, BookOpen, Utensils, Newspaper, ShoppingBag, Gamepad2, Building2 } from 'lucide-react';
import { ProjectItem } from '../data/nrwebmediaData';

interface ProjectMockupPreviewProps {
  project: ProjectItem;
}

export const ProjectMockupPreview: React.FC<ProjectMockupPreviewProps> = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imagePath && !imgFailed) {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100 border-b border-slate-200">
        <img
          src={project.imagePath}
          alt={`Náhled webu ${project.title}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-900 border-b border-slate-200 p-4 flex flex-col justify-between select-none">
      {/* Minimal browser top bar */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-700/70">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-slate-600" />
          <span className="w-2 h-2 rounded-full bg-slate-600" />
          <span className="w-2 h-2 rounded-full bg-slate-600" />
        </div>
        <span className="text-[11px] font-mono text-slate-300 truncate max-w-[200px]">
          {project.displayDomain}
        </span>
      </div>

      {/* Bespoke mini UI representation per project */}
      {project.mockupType === 'ui_rezidence' && (
        <div className="flex-1 pt-2.5 flex flex-col justify-between text-left min-w-0">
          <div className="flex items-start justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-blue-300 truncate">Ondřej Porner Reality</p>
              <p className="text-xs sm:text-sm font-display font-semibold text-white mt-0.5 truncate">
                Rezidence Parková · 4 podlaží
              </p>
            </div>
            <Building2 className="w-5 h-5 text-blue-400 shrink-0" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 my-2">
            {[
              { flat: '2+kk', size: '56 m²', state: 'Volný' },
              { flat: '3+kk', size: '84 m²', state: 'Rezerv.' },
              { flat: '4+kk', size: '112 m²', state: 'Volný' },
            ].map((item) => (
              <div key={item.flat} className="min-w-0 bg-slate-800/90 border border-slate-700 rounded-md p-1.5 sm:p-2">
                <p className="text-[11px] font-semibold text-white truncate">{item.flat}</p>
                <p className="text-[10px] font-mono text-slate-400 tabular-nums truncate">{item.size}</p>
                <p className="text-[10px] text-blue-300 mt-0.5 truncate">{item.state}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-300 bg-slate-800/60 border border-slate-700/80 rounded-md px-2.5 py-1.5">
            <span className="truncate">Hypoteční kalkulačka</span>
            <span className="font-mono tabular-nums text-white shrink-0">24 890 Kč</span>
          </div>
        </div>
      )}

      {project.mockupType === 'ui_kompas' && (
        <div className="flex-1 pt-2.5 flex flex-col justify-between text-left min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-display font-bold tracking-tight text-white truncate">
                EKONOMICKÝ KOMPAS
              </p>
              <p className="text-[11px] text-slate-400 truncate">Open Perspective · Analýzy</p>
            </div>
            <Newspaper className="w-5 h-5 text-blue-400 shrink-0" />
          </div>
          <div className="space-y-1.5 my-2">
            <div className="bg-slate-800/90 border border-slate-700 rounded-md p-2 min-w-0">
              <p className="text-[10px] text-blue-300 truncate">Hlavní analýza · Ekonomika</p>
              <p className="text-xs font-medium text-white truncate">
                Veřejné finance a dopad na investice 2026
              </p>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="min-w-0 bg-slate-800/70 border border-slate-700/80 rounded-md p-2">
                <p className="text-[10px] text-slate-400 truncate">Realitní inzerce</p>
                <p className="text-[11px] text-white font-medium truncate">Byt 3+kk · Praha 9</p>
              </div>
              <div className="min-w-0 bg-slate-800/70 border border-slate-700/80 rounded-md p-2">
                <p className="text-[10px] text-slate-400 truncate">Analýza čtenosti</p>
                <p className="text-[11px] font-mono text-blue-300 tabular-nums truncate">Auto-propojení</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {project.mockupType === 'ui_fuze_academy' && (
        <div className="flex-1 pt-2.5 flex flex-col justify-between text-left min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <p className="text-[11px] text-amber-300 font-medium truncate">Školicí systém PWA</p>
              <p className="text-xs sm:text-sm font-display font-semibold text-white truncate">FUZE Gastro Akademie</p>
            </div>
            <BookOpen className="w-5 h-5 text-amber-300 shrink-0" />
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-md p-2 sm:p-2.5 space-y-1.5 my-2">
            <p className="text-[11px] text-slate-300 truncate">Test znalostí menu · Otázka 4/12</p>
            <div className="grid grid-cols-1 gap-1 text-[11px]">
              <div className="px-2 py-1 rounded bg-blue-600/30 border border-blue-500/60 text-white truncate">
                A · Originální receptura a alergeny
              </div>
              <div className="px-2 py-1 rounded bg-slate-900/70 border border-slate-700 text-slate-300 truncate">
                B · Vedlejší příloha bez omáčky
              </div>
              <div className="px-2 py-1 rounded bg-slate-900/70 border border-slate-700 text-slate-300 truncate">
                C · Sezónní varianta dezertu
              </div>
            </div>
          </div>
        </div>
      )}

      {project.mockupType === 'ui_pizza_wishlist' && (
        <div className="flex-1 pt-2.5 flex flex-col justify-between text-left min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-display font-semibold text-white truncate">
                Pizza Pasta Caffè · Menu
              </p>
              <p className="text-[11px] text-amber-300 truncate">CZ · EN · DE · IT · ES · +8</p>
            </div>
            <Utensils className="w-5 h-5 text-amber-300 shrink-0" />
          </div>
          <div className="space-y-1.5 my-2">
            <div className="flex items-center justify-between gap-2 bg-slate-800/90 border border-slate-700 rounded-md px-2.5 py-1.5 text-[11px]">
              <span className="text-white truncate">Caprese · Mozzarella</span>
              <span className="font-mono text-amber-300 tabular-nums shrink-0">215 Kč</span>
            </div>
            <div className="flex items-center justify-between gap-2 bg-slate-800/90 border border-slate-700 rounded-md px-2.5 py-1.5 text-[11px]">
              <span className="text-white truncate">Linguine Aglio-olio</span>
              <span className="font-mono text-amber-300 tabular-nums shrink-0">245 Kč</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 bg-blue-700/30 border border-blue-500/50 rounded-md px-2.5 py-1.5 text-[11px] text-white">
            <span className="truncate">Wishlist (2 položky)</span>
            <span className="font-mono tabular-nums shrink-0">460 Kč</span>
          </div>
        </div>
      )}

      {project.mockupType === 'ui_disco_eshop' && (
        <div className="flex-1 pt-2.5 flex flex-col justify-between text-left min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <p className="text-[11px] text-blue-300 font-medium truncate">Shoptet E-shop &amp; Školení</p>
              <p className="text-xs sm:text-sm font-display font-semibold text-white truncate">
                Disco · Sport &amp; Poradenství
              </p>
            </div>
            <ShoppingBag className="w-5 h-5 text-blue-400 shrink-0" />
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 my-2">
            <div className="min-w-0 bg-slate-800/90 border border-slate-700 rounded-md p-2">
              <p className="text-[11px] font-medium text-white truncate">Sportovní vybavení</p>
              <p className="text-[10px] text-slate-400 mt-0.5 truncate">20+ let praxe</p>
            </div>
            <div className="min-w-0 bg-slate-800/90 border border-slate-700 rounded-md p-2">
              <p className="text-[11px] font-medium text-white truncate">Školení &amp; Výběr</p>
              <p className="text-[10px] text-slate-400 mt-0.5 truncate">Odborná podpora</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-300 bg-slate-800/60 border border-slate-700/80 rounded-md px-2.5 py-1.5">
            <span className="truncate">Kompletní sortiment</span>
            <span className="font-mono text-blue-300 shrink-0">Skladem</span>
          </div>
        </div>
      )}

      {/* Generic fallback if an image failed to load */}
      {(project.mockupType === 'photo_realestate' ||
        project.mockupType === 'photo_accounting' ||
        project.mockupType === 'photo_gastro' ||
        project.mockupType === 'photo_wellness' ||
        project.mockupType === 'photo_game') && (
        <div className="flex-1 pt-4 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-blue-300">{project.categoryLabel}</span>
            {project.mockupType === 'photo_accounting' ? (
              <Calculator className="w-5 h-5 text-blue-400" />
            ) : project.mockupType === 'photo_game' ? (
              <Gamepad2 className="w-5 h-5 text-blue-400" />
            ) : (
              <Globe className="w-5 h-5 text-blue-400" />
            )}
          </div>
          <div>
            <p className="text-base font-display font-semibold text-white">{project.title}</p>
            <p className="text-xs text-slate-300 mt-1 line-clamp-2">{project.summary}</p>
          </div>
        </div>
      )}
    </div>
  );
};
