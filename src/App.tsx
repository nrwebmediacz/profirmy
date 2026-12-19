import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import {
  HERO_IMAGE,
  PROFESSION_FOCUSES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SERVICES_LIST,
  STUDIO_CONTACT,
  TESTIMONIALS,
} from './data/nrwebmediaData';
import { ProjectMockupPreview } from './components/ProjectMockupPreview';
import { GamesAndTrainingSection } from './components/GamesAndTrainingSection';
import { PricingAndCalculatorSection } from './components/PricingAndCalculatorSection';
import { ClientZoneSection } from './components/ClientZoneSection';
import { BookingAndContactSection } from './components/BookingAndContactSection';

const CATEGORY_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Všechny realizace (10)' },
  { id: 'reality', label: 'Reality & Development' },
  { id: 'accounting_media', label: 'Účetnictví & Média' },
  { id: 'gastro_services', label: 'Gastronomie & Služby' },
  { id: 'games_training_eshop', label: 'Hry, Školení & E-shop' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  // Interactive profession tabs
  const [activeProfessionId, setActiveProfessionId] = useState<string>(PROFESSION_FOCUSES[0].id);

  // Expandable service cards (preserving nrwebmedia.cz interactive card detail behavior cleanly)
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({
    '01.': true,
    '03.': true,
  });

  // Portfolio category filter & modal detail
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Prefill contact form from calculator / games section
  const [prefilledNote, setPrefilledNote] = useState<string>('');

  const activeProfession =
    PROFESSION_FOCUSES.find((p) => p.id === activeProfessionId) || PROFESSION_FOCUSES[0];

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const toggleService = (idx: string) => {
    setExpandedServices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollToContactWithNote = (note: string) => {
    setPrefilledNote(note);
    const el = document.getElementById('kontakt');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-clip">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#domu"
            className="text-base sm:text-lg font-display font-extrabold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            {STUDIO_CONTACT.brand}
          </a>

          {/* Zone 2: 5 single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#sluzby"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Služby
            </a>
            <a
              href="#realizace"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Realizace
            </a>
            <a
              href="#hry-a-skoleni"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hry &amp; Školení
            </a>
            <a
              href="#cenik"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ceník
            </a>
            <a
              href="#klientska-zona"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Klientská zóna
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('kontakt')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Rezervovat konzultaci
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Zavřít navigaci' : 'Otevřít navigaci'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-3">
            {[
              { id: 'sluzby', label: 'Služby' },
              { id: 'realizace', label: 'Realizace' },
              { id: 'hry-a-skoleni', label: 'Hry & Školení' },
              { id: 'cenik', label: 'Ceník' },
              { id: 'klientska-zona', label: 'Klientská zóna' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-2 text-sm font-medium text-slate-700 hover:text-slate-950"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('kontakt')}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg"
            >
              Rezervovat konzultaci
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 min-w-0">
        {/* Hero Section */}
        <section id="domu" className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-18">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 min-w-0 flex flex-col justify-center space-y-5 sm:space-y-6">
                <p className="text-sm font-medium text-blue-700">
                  Praha &amp; celá ČR · Tým tvůrců webů, systémů a her od roku 2016
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-slate-950 leading-[1.12] text-balance break-words">
                  Weby, formuláře, školení a firemní hry na míru pro váš byznys
                </h1>
                <p className="text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Tvoříme moderní internetové prezentace, interaktivní kalkulačky, rezervační a
                  redakční systémy pro realitní makléře, účetní, developery i lokální firmy. Včetně
                  školení správy obsahu a jednoduchých firemních her na klíč.
                </p>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('kontakt')}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Rezervovat konzultaci
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                  <a
                    href="#realizace"
                    className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-3 text-sm font-semibold text-slate-800 hover:text-blue-700 transition-colors whitespace-nowrap"
                  >
                    Prohlédnout vybrané realizace
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <div className="relative h-full min-h-[240px] sm:min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                  {!heroImgError ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Tým tvůrců NR WEB MEDIA v Praze při návrhu webových stránek a formulářů"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-end p-6 sm:p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                      <p className="text-sm text-blue-300 font-medium">NR WEB MEDIA</p>
                      <p className="text-2xl font-display font-bold mt-2">
                        Weby, formuláře a školicí systémy na míru
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-10 sm:mt-12 pt-8 border-t border-slate-200">
              <div className="min-w-0">
                <p className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-950 tabular-nums">
                  Od 2016
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Praxe v tvorbě webů, magazínů a firemních prezentací
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-950 tabular-nums">
                  25+ projektů
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Ověřené realizace od realit a účetnictví po gastro
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-950 tabular-nums">
                  5 000 – 40 000 Kč
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Transparentní rozpětí pro weby i systémy na klíč
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-950 tabular-nums">
                  100 % správa
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  O všechno se postaráme. Jeden projekt, jedna platba, doživotní správa od našeho týmu.
                </p>
              </div>
            </div>

            {/* Fair monthly payment guarantee strip */}
            <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                <div className="lg:col-span-4 min-w-0">
                  <p className="text-xs font-semibold text-blue-700">
                    Férové podmínky spolupráce
                  </p>
                  <h2 className="text-base sm:text-lg font-display font-bold text-slate-950 mt-1 leading-snug">
                    Měsíční platby zpětně, bez záloh a bez závazků
                  </h2>
                </div>
                <div className="lg:col-span-8 min-w-0 text-sm text-slate-700 leading-relaxed space-y-2">
                  <p>
                    Za objednané služby platíte měsíčně — vždy až zpětně za měsíc, kdy jste je
                    skutečně využívali. <strong className="text-slate-950">Nikdy žádné platby dopředu.</strong>{' '}
                    Pokud se kdykoli rozhodnete přejít k jiným tvůrcům nebo programátorům, máte
                    nárok ještě na jeden měsíc bezplatného užívání.
                  </p>
                  <p>
                    Potom stačí daný měsíc jednoduše neuhradit a spolupráce tím končí.{' '}
                    <strong className="text-slate-950">Platíte pouze za to, co doopravdy dostanete.</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Profession Focus Section */}
        <section id="sluzby" className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-16">
            {/* Tailored solutions by profession */}
            <div>
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-blue-700">Specializace podle oboru</p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 mt-2 text-balance">
                  Řešení navržená přímo pro makléře, účetní, developery a firmy
                </h2>
              </div>

              <div className="mt-6 sm:mt-8 flex flex-wrap gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-full sm:w-fit max-w-full">
                {PROFESSION_FOCUSES.map((prof) => {
                  const active = prof.id === activeProfessionId;
                  return (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => setActiveProfessionId(prof.id)}
                      className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {prof.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 lg:p-8 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                <div className="lg:col-span-7 min-w-0 space-y-4">
                  <h3 className="text-xl lg:text-2xl font-display font-bold text-slate-900">
                    {activeProfession.headline}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {activeProfession.summary}
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {activeProfession.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 min-w-0 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
                  <p className="text-xs font-medium text-slate-500">
                    Ukázky živých realizací pro tento obor
                  </p>
                  <div className="space-y-3">
                    {activeProfession.linkedProjectIds.map((pid) => {
                      const proj = PROJECTS.find((p) => p.id === pid);
                      if (!proj) return null;
                      return (
                        <div
                          key={proj.id}
                          className="bg-white border border-slate-200 rounded-lg p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {proj.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate">{proj.displayDomain}</p>
                          </div>
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                          >
                            Otevřít
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToContactWithNote(
                        `Poptávám řešení pro obor: ${activeProfession.label} (${activeProfession.headline})`,
                      )
                    }
                    className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors text-center"
                  >
                    Poptat řešení pro {activeProfession.label.toLowerCase()}
                  </button>
                </div>
              </div>
            </div>

            {/* Complete 6-service matrix from nrwebmedia.cz */}
            <div className="pt-4 border-t border-slate-200">
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-blue-700">Co pro vás můžeme vytvořit</p>
                <h2 className="text-2xl lg:text-3xl font-display font-bold tracking-tight text-slate-900 mt-2 text-balance">
                  Od statické vizitky po redakční systémy, formuláře a správu sítí
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Kliknutím na libovolnou službu zobrazíte podrobnosti o tom, co v dodání získáte.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
                {SERVICES_LIST.map((service) => {
                  const isOpen = !!expandedServices[service.index];
                  return (
                    <button
                      key={service.index}
                      type="button"
                      onClick={() => toggleService(service.index)}
                      aria-expanded={isOpen}
                      className="min-w-0 text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span>{service.shortTag}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                        <h3 className="text-lg font-display font-bold text-slate-950 mt-2">
                          {service.index} {service.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      {isOpen && (
                        <div className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-800 leading-relaxed">
                          {service.detail}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio / Úspěšné realizace (ALL 10 Websites) */}
        <section id="realizace" className="py-16 lg:py-24 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-700">Úspěšné realizace</p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 mt-2 text-balance">
                  Kompletní přehled realizovaných webů, systémů a her
                </h2>
                <p className="text-base text-slate-600 mt-3 leading-relaxed">
                  Některé realizované projekty v přehledném seznamu.
                </p>
              </div>
            </div>

            {/* Interactive category tabs */}
            <div className="mt-8 flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl w-full sm:w-fit max-w-full">
              {CATEGORY_FILTERS.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Projects grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 sm:mt-10">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="min-w-0 group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    <ProjectMockupPreview project={project} />
                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.yearOrTag}</span>
                      </div>
                      <h3 className="text-lg font-display font-bold text-slate-950 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                      <p className="text-xs font-mono text-slate-500 truncate pt-1">
                        {project.displayDomain}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap"
                    >
                      Detail projektu
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Zobrazit web
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Games & Training Systems */}
        <GamesAndTrainingSection
          onSelectInquiryTopic={(topic) =>
            scrollToContactWithNote(`Mám zájem o konzultaci k tématu: ${topic}`)
          }
        />

        {/* Client Testimonials / Reference klientů */}
        <section id="reference" className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-700">Reference klientů</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 mt-2 text-balance">
                Zkušenosti klientů, kterým naše weby a systémy denně přivádějí zakázky
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8 sm:mt-10">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  className="min-w-0 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <p className="text-xs font-medium text-blue-700">{item.outcomeMetric}</p>
                    <blockquote className="text-base text-slate-800 leading-relaxed">
                      „{item.quote}“
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-display font-bold text-slate-950">{item.author}</p>
                      <p className="text-xs text-slate-500">
                        {item.role} · {item.organization}
                      </p>
                    </div>
                    <a
                      href={item.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-blue-700 whitespace-nowrap shrink-0"
                    >
                      Web klienta
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing & Interactive Calculator */}
        <PricingAndCalculatorSection onApplyCalculatorEstimate={scrollToContactWithNote} />

        {/* Interactive Client Zone */}
        <ClientZoneSection />

        {/* Consultation Booking & Contact Form */}
        <BookingAndContactSection prefilledNote={prefilledNote} />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-display font-bold text-white">{STUDIO_CONTACT.brand}</p>
            <p className="text-xs text-slate-400 mt-1">
              {STUDIO_CONTACT.foundedYear} © {STUDIO_CONTACT.brand} · Všechna práva vyhrazena
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
            <a href="#sluzby" className="hover:text-white transition-colors">
              Služby
            </a>
            <a href="#realizace" className="hover:text-white transition-colors">
              Realizace
            </a>
            <a href="#cenik" className="hover:text-white transition-colors">
              Ceník
            </a>
            <a href="#klientska-zona" className="hover:text-white transition-colors">
              Klientská zóna
            </a>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="hover:text-white transition-colors"
            >
              {STUDIO_CONTACT.email}
            </a>
            <a
              href={STUDIO_CONTACT.phoneHref}
              className="hover:text-white transition-colors tabular-nums"
            >
              {STUDIO_CONTACT.phone}
            </a>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white text-slate-900 border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-slate-200">
              <div className="text-xs text-slate-500 min-w-0 truncate">
                {selectedProject.categoryLabel} · {selectedProject.yearOrTag}
              </div>
              <button
                type="button"
                aria-label="Zavřít detail"
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
              <ProjectMockupPreview project={selectedProject} />

              <div className="min-w-0">
                <h3
                  id="modal-project-title"
                  className="text-xl sm:text-2xl font-display font-bold text-slate-950"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-mono text-slate-500 mt-1 break-all">
                  {selectedProject.displayDomain}
                </p>
              </div>

              <p className="text-base text-slate-700 leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <p className="text-xs font-semibold text-slate-500">Klíčové funkce řešení</p>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-slate-800">
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Přínos: </span>
                {selectedProject.outcome}
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Otevřít web projektu
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  {selectedProject.secondaryUrl && (
                    <a
                      href={selectedProject.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Alternativní doména
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    scrollToContactWithNote(`Mám zájem o podobné řešení jako projekt: ${title}`);
                  }}
                  className="text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                >
                  Poptat podobný web
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
