import React from 'react';

export const ClientZoneSection: React.FC = () => {
  return (
    <section id="klientska-zona" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl min-w-0">
          <p className="text-sm font-medium text-blue-700">Klientská zóna</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 mt-2 text-balance">
            Kompletní správa a okamžité úpravy bez technických starostí
          </h2>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Za veškerý obsah i chod projektů zodpovídáme my jako tým tvůrců NR WEB MEDIA a
            reagujeme na každý podnět, který projevíte. Okamžitě provádíme potřebné změny —
            vizuální, textové i informační. Veškerá správa spadá pod nás, abyste se nemuseli
            vůbec o nic technického starat.
          </p>
        </div>
      </div>
    </section>
  );
};
