import React, { useMemo, useState } from 'react';
import { Check, Calculator } from 'lucide-react';
import { PRICING_TIERS } from '../data/nrwebmediaData';

interface PricingAndCalculatorSectionProps {
  onApplyCalculatorEstimate: (summary: string) => void;
}

const BASE_TYPES = [
  { id: 'vizitka', label: 'Webová vizitka / Služby', min: 5000, max: 12000 },
  { id: 'formulare', label: 'Web s kalkulačkou / Rezervacemi', min: 14000, max: 24000 },
  { id: 'cms_skoleni', label: 'CMS / Školicí systém / Firemní hra', min: 24000, max: 40000 },
];

const ADDONS = [
  { id: 'calc', label: 'Vlastní kalkulačka nebo pokročilý formulář', min: 3500, max: 7000 },
  { id: 'lang', label: 'Vícejazyčné verze (např. EN / DE / 13 jazyků)', min: 3000, max: 6000 },
  { id: 'training', label: 'Individuální školení správy obsahu', min: 0, max: 2500 },
  { id: 'game', label: 'Jednoduchá firemní minihra jako benefit', min: 8000, max: 14000 },
];

export const PricingAndCalculatorSection: React.FC<PricingAndCalculatorSectionProps> = ({
  onApplyCalculatorEstimate,
}) => {
  const [selectedBase, setSelectedBase] = useState<string>('formulare');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['calc', 'training']);
  const [socialSupport, setSocialSupport] = useState<boolean>(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const estimate = useMemo(() => {
    const base = BASE_TYPES.find((b) => b.id === selectedBase) || BASE_TYPES[0];
    let min = base.min;
    let max = base.max;

    selectedAddons.forEach((addonId) => {
      const addon = ADDONS.find((a) => a.id === addonId);
      if (addon) {
        min += addon.min;
        max += addon.max;
      }
    });

    // Cap upper standard web showcase at transparent NR WEB MEDIA bracket unless game+cms stacked
    return {
      baseLabel: base.label,
      min,
      max,
    };
  }, [selectedBase, selectedAddons]);

  const handleTransferEstimate = () => {
    const chosenAddonLabels = ADDONS.filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label)
      .join(', ');
    const text = `Orientační konfigurace z ceníku: ${estimate.baseLabel}${
      chosenAddonLabels ? ` + ${chosenAddonLabels}` : ''
    }${socialSupport ? ' + Správa sociálních sítí (2 000 – 10 000 Kč/měs.)' : ''}. Odhad: ${estimate.min.toLocaleString(
      'cs-CZ',
    )} – ${estimate.max.toLocaleString('cs-CZ')} Kč.`;
    onApplyCalculatorEstimate(text);
  };

  return (
    <section id="cenik" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-blue-700">Přehledný ceník</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 mt-2 text-balance">
            Transparentní ceny podle skutečného rozsahu projektu
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Každý projekt je jedinečný, ale vždy víte, v jakém rozmezí se pohybujete. Tvorba
            webových stránek se pohybuje od <strong className="text-slate-900">5 000 Kč do 40 000 Kč</strong>{' '}
            podle rozsahu a funkcí, správa sociálních sítí od{' '}
            <strong className="text-slate-900">2 000 Kč do 10 000 Kč / měsíc</strong>.
          </p>
        </div>

        {/* 4 pricing tiers */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-10 sm:mt-12">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`min-w-0 rounded-xl p-5 sm:p-6 flex flex-col justify-between border transition-colors ${
                tier.recommended
                  ? 'bg-slate-950 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-900 border-slate-200'
              }`}
            >
              <div>
                <p
                  className={`text-xs font-medium ${
                    tier.recommended ? 'text-blue-400' : 'text-slate-500'
                  }`}
                >
                  {tier.targetAudience}
                </p>
                <h3 className="text-lg font-display font-bold mt-2">{tier.name}</h3>
                <div className="mt-4 pb-4 border-b border-current/10">
                  <p className="text-xl sm:text-2xl font-display font-bold tabular-nums">{tier.priceRange}</p>
                  <p
                    className={`text-xs mt-1 ${
                      tier.recommended ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {tier.billingNote}
                  </p>
                </div>
                <p
                  className={`text-sm mt-4 leading-relaxed ${
                    tier.recommended ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {tier.description}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.recommended ? 'text-blue-400' : 'text-blue-700'
                        }`}
                      />
                      <span className={tier.recommended ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onApplyCalculatorEstimate(
                    `Zájem o balíček: ${tier.name} (${tier.priceRange})`,
                  )
                }
                className={`mt-7 w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors text-center ${
                  tier.recommended
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'bg-white hover:bg-slate-100 text-slate-900 border border-slate-300'
                }`}
              >
                Poptat tuto variantu
              </button>
            </div>
          ))}
        </div>

        {/* Interactive scope estimator */}
        <div className="mt-10 sm:mt-12 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 lg:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 min-w-0 space-y-6">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-5 h-5 text-blue-700 shrink-0" />
                <h3 className="text-xl font-display font-bold text-slate-900">
                  Orientační kalkulátor rozsahu projektu
                </h3>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2.5">
                  1. Zvolte základní typ řešení
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {BASE_TYPES.map((base) => {
                    const active = selectedBase === base.id;
                    return (
                      <button
                        key={base.id}
                        type="button"
                        onClick={() => setSelectedBase(base.id)}
                        className={`min-w-0 text-left p-3.5 rounded-lg border text-sm transition-colors ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <div className="font-semibold">{base.label}</div>
                        <div
                          className={`text-xs font-mono tabular-nums mt-1 ${
                            active ? 'text-blue-300' : 'text-slate-500'
                          }`}
                        >
                          {base.min.toLocaleString('cs-CZ')} – {base.max.toLocaleString('cs-CZ')} Kč
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2.5">
                  2. Přidejte specifické moduly na míru
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`min-w-0 text-left px-3.5 py-3 rounded-lg border text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 transition-colors ${
                          checked
                            ? 'bg-blue-50 border-blue-600 text-slate-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="font-medium min-w-0">{addon.label}</span>
                        <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                          {addon.min === 0
                            ? 'v ceně / do 2 500 Kč'
                            : `+${addon.min.toLocaleString('cs-CZ')} Kč`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="inline-flex items-start sm:items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={socialSupport}
                  onChange={(e) => setSocialSupport(e.target.checked)}
                  className="w-4 h-4 mt-0.5 sm:mt-0 rounded border-slate-300 text-blue-700 focus:ring-blue-600 shrink-0"
                />
                <span>
                  Mám zájem také o měsíční správu sociálních sítí a koučink (2 000 – 10 000 Kč/měs.)
                </span>
              </label>
            </div>

            <div className="lg:col-span-4 min-w-0 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500">Odhadovaná investice</p>
                <p className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tabular-nums mt-2">
                  {estimate.min.toLocaleString('cs-CZ')} – {estimate.max.toLocaleString('cs-CZ')} Kč
                </p>
                {socialSupport && (
                  <p className="text-xs font-mono text-blue-700 tabular-nums mt-1.5">
                    + správa sítí 2 000 – 10 000 Kč / měsíc
                  </p>
                )}
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Přesnou kalkulaci připravíme po krátké úvodní konzultaci podle vašich podkladů a
                  požadovaných integrací.
                </p>
              </div>

              <button
                type="button"
                onClick={handleTransferEstimate}
                className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 transition-colors text-center"
              >
                Přenést odhad do poptávky
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
