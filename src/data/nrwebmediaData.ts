import heroStudioWorkspaceImg from '../assets/images/hero_studio_workspace_1797283890205.jpg';
import screenshotPornerReality from '../assets/screenshots/porner-reality.jpg';
import screenshotRezidenceParkova from '../assets/screenshots/rezidence-parkova.jpg';
import screenshotMonikaPornerova from '../assets/screenshots/monika-pornerova.jpg';
import screenshotEkonomickyKompas from '../assets/screenshots/ekonomicky-kompas.jpg';
import screenshotFuzeAkademie from '../assets/screenshots/fuze-akademie.jpg';
import screenshotFuzedyHra from '../assets/screenshots/fuzedy-hra.jpg';
import screenshotPizzaPastaCaffeQr from '../assets/screenshots/pizzapastacaffe-qr.jpg';
import screenshotPizzaWishlist from '../assets/screenshots/pizza-wishlist.jpg';
import screenshotMasazeLadvi from '../assets/screenshots/masaze-ladvi.jpg';
import screenshotDiscoShoptet from '../assets/screenshots/disco-shoptet.jpg';

export type ProjectCategory =
  | 'all'
  | 'reality'
  | 'accounting_media'
  | 'gastro_services'
  | 'games_training_eshop';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  secondaryUrl?: string;
  displayDomain: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  yearOrTag: string;
  summary: string;
  fullDescription: string;
  features: string[];
  outcome: string;
  imagePath?: string;
  mockupType:
    | 'photo_realestate'
    | 'ui_rezidence'
    | 'photo_accounting'
    | 'ui_kompas'
    | 'photo_gastro'
    | 'ui_pizza_wishlist'
    | 'photo_wellness'
    | 'ui_fuze_academy'
    | 'photo_game'
    | 'ui_disco_eshop';
}

export interface ServiceItem {
  index: string;
  title: string;
  shortTag: string;
  description: string;
  detail: string;
}

export interface ProfessionFocus {
  id: 'brokers' | 'accountants' | 'developers' | 'companies';
  label: string;
  headline: string;
  summary: string;
  deliverables: string[];
  linkedProjectIds: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcomeMetric: string;
  projectUrl: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceRange: string;
  billingNote: string;
  targetAudience: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export const STUDIO_CONTACT = {
  brand: 'NR WEB MEDIA',
  foundedYear: 2016,
  email: 'info@nrwebmedia.cz',
  phone: '+420 722 764 064',
  phoneHref: 'tel:+420722764064',
  googleProfileUrl: 'https://share.google/tuWnuK4tH9TGnb6zU',
  sourceSiteUrl: 'https://nrwebmedia.cz/',
};

export const HERO_IMAGE = heroStudioWorkspaceImg;

export const SERVICES_LIST: ServiceItem[] = [
  {
    index: '01.',
    title: 'Webové vizitky',
    shortTag: 'Rychlá online prezentace',
    description:
      'Základní statické stránky, kde se vaši budoucí obchodní partneři ihned dozvědí vše podstatné o vás a vaší práci.',
    detail:
      'Ideální pro rychlou a efektivní online prezentaci. Zahrnuje klíčové informace, kontakty a přehled vašich služeb nebo produktů.',
  },
  {
    index: '02.',
    title: 'Vizitky pro služby a makléře',
    shortTag: 'Galerie, ceník i reference',
    description:
      'Rozsáhlejší a responzivní weby pro realitní makléře, kadeřníky, barbery, kosmetická studia, maséry, fotografy i restaurace.',
    detail:
      'Navrženo tak, aby vaše práce prodávala sama — přehledná nabídka, ceník, galerie realizací, reference klientů a přímé kontakty.',
  },
  {
    index: '03.',
    title: 'Profesionální formuláře a objednávkové systémy',
    shortTag: 'Termíny, kalkulačky a automatizace',
    description:
      'Zakázkové poptávkové formuláře, hypoteční a účetní kalkulačky i rezervační systémy s automatickým e-mailovým upozorněním.',
    detail:
      'Získáte přesný přehled o termínech a poptávkách. Upozornění na novou objednávku přijde okamžitě vám i zákazníkovi na e-mail.',
  },
  {
    index: '04.',
    title: 'Redakční systémy (CMS) s analýzou',
    shortTag: 'Plná kontrola nad obsahem',
    description:
      'Komplexní řešení pro realitní makléře, developery, právníky, novináře a magazíny s automatickým propojováním článků a nabídek.',
    detail:
      'Součástí dodání je individuální zaškolení pro správu webu, abyste již nikoho nepotřebovali a mohli obsah rozvíjet zcela samostatně.',
  },
  {
    index: '05.',
    title: 'Školicí systémy a firemní hry na klíč',
    shortTag: 'Testy, onboarding i benefit pro klienty',
    description:
      'Interaktivní výukové portály s testy A/B/C a jednoduché firemní minihry pro zaměstnance nebo jako zábavný benefit k prodeji.',
    detail:
      'Hravá forma, která zvyšuje povědomí o značce, urychluje zaškolení nového personálu a odliší vaši firmu od konkurence.',
  },
  {
    index: '06.',
    title: 'Moderní portfolia a správa sociálních sítí',
    shortTag: 'Osobní značka, strategie a koučink',
    description:
      'Portfolia pro tvůrce obsahu a kompletní péče o Facebook, Instagram a síť X — od nastavení profilů po analýzu výsledků.',
    detail:
      'Součástí správy je individuální školení a koučink po dobu, kterou budete potřebovat, abyste si strategii osvojili dlouhodobě.',
  },
];

export const PROFESSION_FOCUSES: ProfessionFocus[] = [
  {
    id: 'brokers',
    label: 'Realitní makléři',
    headline: 'Osobní značka makléře, katalog nemovitostí a sběr náborových kontaktů',
    summary:
      'Pro realitní makléře stavím weby, které vzbuzují okamžitou důvěru u prodávajících i kupujících. Obsahují přehled prodaných i aktivních zakázek, ověřené reference a formulář pro odhad ceny nemovitosti.',
    deliverables: [
      'Individuální prezentace makléře a získaných ocenění',
      'Interaktivní nabídka bytů a domů s filtrací stavů (Aktivní / Rezervováno / Prodáno)',
      'Poptávkový formulář pro odhad nemovitosti s okamžitým e-mailem',
      'Redakční správa zakázek bez nutnosti programátora',
    ],
    linkedProjectIds: ['porner-reality', 'rezidence-parkova'],
  },
  {
    id: 'accountants',
    label: 'Účetní a poradci',
    headline: 'Přehledný ceník účetnictví a chytré kalkulačky, které předkvalifikují klienta',
    summary:
      'Klienti účetních kanceláří chtějí předem tušit cenu za doklad, mzdu nebo daňové přiznání. Vytvořím vám web s interaktivní kalkulačkou pro s.r.o. i OSVČ, která rovnou pošle strukturovanou poptávku.',
    deliverables: [
      'Interaktivní kalkulačka měsíčního paušálu podle počtu dokladů a zaměstnanců',
      'Jasné rozdělení služeb pro OSVČ, s.r.o. a mzdovou agendu',
      'Formulář pro nezávaznou poptávku s automatickým shrnutím parametrů',
      'Klientská zóna pro sdílení termínů a metodických pokynů',
    ],
    linkedProjectIds: ['monika-pornerova', 'ekonomicky-kompas'],
  },
  {
    id: 'developers',
    label: 'Developeři',
    headline: 'Interaktivní ceníky bytů, půdorysy podlaží a hypoteční kalkulačka na jednom místě',
    summary:
      'Developerský projekt potřebuje prodat byty ještě před kolaudací. Připravím přehlednou prezentaci budovy po podlažích, detailní karty bytů s výměrami a přímou online rezervací prohlídky.',
    deliverables: [
      'Interaktivní výběr jednotek po podlažích s tabulkou výměr a cen',
      'Integrovaná hypoteční kalkulačka pro rychlý výpočet splátky',
      'Přímá rezervace prohlídky či jednotky napojená na makléře',
      'Klientské materiály, standardy vybavení a harmonogram výstavby',
    ],
    linkedProjectIds: ['rezidence-parkova', 'porner-reality'],
  },
  {
    id: 'companies',
    label: 'Firmy, gastro a služby',
    headline: 'Školicí akademie, QR menu, objednávky i zábavné firemní minihry na klíč',
    summary:
      'Od restaurací a masérských studií po e-shopy. Pomáhám firmám zrychlit zaškolení nováčků pomocí testů, zvýšit tržby vizuálním QR menu nebo zaujmout zákazníky jednoduchou firemní hrou.',
    deliverables: [
      'Školicí systém s testy A/B/C pro znalost menu, produktů a postupů',
      'Firemní hra na klíč jako zaměstnanecký benefit nebo kampaň pro klienty',
      'Interaktivní menu v několika jazycích s wishlistem a součtem cen',
      'Objednávkové formuláře termínů a kompletní nastavení e-shopu',
    ],
    linkedProjectIds: ['fuze-akademie', 'fuzedy-hra', 'pizza-wishlist', 'masaze-ladvi'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'porner-reality',
    title: 'Porner Reality — Exkluzivní bydlení',
    subtitle: 'Osobní web realitního makléře',
    url: 'https://www.nrwebmedia.cz/pr.html',
    displayDomain: 'nrwebmedia.cz/pr.html',
    category: 'reality',
    categoryLabel: 'Reality & Development',
    yearOrTag: 'Realitní prezentace',
    summary:
      'Dynamický a responzivní prezentační web pro realitního makléře Ondřeje Pornera (RE/MAX G8 Reality) zaměřený na luxusní nemovitosti v Praze a okolí.',
    fullDescription:
      'Kompletní osobní prezentace špičkového realitního makléře postavená na důvěře, 10leté praxi a konkrétních výsledcích. Web odděluje cesty pro prodej i koupi nemovitosti, prezentuje získaná ocenění RE/MAX G8 Reality a sbírá poptávky na odhad i konzultaci.',
    features: [
      'Rozcestník pro prodej a koupi nemovitostí',
      'Sekce referencí a ocenění makléře',
      'Rychlý kontaktní formulář a přímé napojení na makléře',
    ],
    outcome: 'Jasná prezentace 10 let praxe a profesionální sběr náborových poptávek',
    imagePath: screenshotPornerReality,
    mockupType: 'photo_realestate',
  },
  {
    id: 'rezidence-parkova',
    title: 'Rezidence Parková',
    subtitle: 'Developerská nabídka bytů',
    url: 'https://rzounekjan.github.io/rezidence/',
    displayDomain: 'rzounekjan.github.io/rezidence',
    category: 'reality',
    categoryLabel: 'Reality & Development',
    yearOrTag: 'Developerský portál',
    summary:
      'Interaktivní nabídka bytů v moderní 4podlažní rezidenci s detailními půdorysy, integrovanou hypoteční kalkulačkou a online rezervací jednotky.',
    fullDescription:
      'Specializovaná webová aplikace pro prodej bytových jednotek v developerském projektu Rezidence Parková. Zájemce si může prohlédnout jednotlivá podlaží, porovnat dispozice a výměry, spočítat si orientační měsíční splátku hypotéky a odeslat rezervaci konkrétního bytu.',
    features: [
      'Interaktivní seznam a filtrace bytů ve 4 podlažích',
      'Detailní půdorysy a parametry každé bytové jednotky',
      'Hypoteční kalkulačka a online rezervační formulář',
    ],
    outcome: 'Okamžitý přehled volných bytů a předkvalifikované poptávky zájemců',
    imagePath: screenshotRezidenceParkova,
    mockupType: 'ui_rezidence',
  },
  {
    id: 'monika-pornerova',
    title: 'Monika Pornerová — Účetnictví & Mzdy',
    subtitle: 'Web pro účetní kancelář s kalkulačkami',
    url: 'https://rzounekjan.github.io/pornerova/',
    displayDomain: 'rzounekjan.github.io/pornerova',
    category: 'accounting_media',
    categoryLabel: 'Účetnictví & Média',
    yearOrTag: 'Účetnictví & Kalkulačky',
    summary:
      'Externí účetnictví, daňová evidence a zpracování mezd pro s.r.o. i OSVČ v Praze i online po celé ČR včetně interaktivních kalkulaček a ceníku.',
    fullDescription:
      'Moderní prezentace účetní kanceláře, která zbavuje podnikatele nejistoty ohledně ceny. Návštěvník si během půl minuty nakliká počet dokladů a zaměstnanců v interaktivní kalkulačce, uvidí transparentní ceník a odešle nezávaznou poptávku se všemi podklady.',
    features: [
      'Interaktivní účetní a mzdové kalkulačky pro s.r.o. i OSVČ',
      'Přehledný ceník účetních balíčků a služeb',
      'Strukturovaný formulář nezávazné poptávky',
    ],
    outcome: 'Úspora času při úvodních konzultacích díky předvyplněným kalkulacím',
    imagePath: screenshotMonikaPornerova,
    mockupType: 'photo_accounting',
  },
  {
    id: 'ekonomicky-kompas',
    title: 'Ekonomický kompas',
    subtitle: 'Redakční systém & Analytický portál',
    url: 'https://www.ekonomickykompas.cz/',
    displayDomain: 'ekonomickykompas.cz',
    category: 'accounting_media',
    categoryLabel: 'Účetnictví & Média',
    yearOrTag: 'Redakční systém (CMS)',
    summary:
      'Redakční systém pro zpravodajský a ekonomický portál s analýzou návštěvnosti, automatickým propojováním článků a sekcí realitní inzerce.',
    fullDescription:
      'Komplexní publikační platforma pro internetový magazín a komentáře k ekonomice, veřejným financím i společenskému dění. Systém automaticky propojuje související témata, sleduje čtenost a umožňuje neomezenou správu článků i komerčních realitních nabídek.',
    features: [
      'Redakční systém pro rychlé publikování nekonečného obsahu',
      'Automatické propojování tematických článků a rubrik',
      'Integrovaná analýza návštěvnosti a realitní inzerce',
    ],
    outcome: 'Nezávislá správa redakčního obsahu s trvale aktuálními vazbami článků',
    imagePath: screenshotEkonomickyKompas,
    mockupType: 'ui_kompas',
  },
  {
    id: 'fuze-akademie',
    title: 'FUZE Gastro Akademie',
    subtitle: 'Interaktivní školicí systém pro personál',
    url: 'https://rzounekjan.github.io/resfuze/',
    displayDomain: 'rzounekjan.github.io/resfuze',
    category: 'games_training_eshop',
    categoryLabel: 'Hry, Školení & E-shop',
    yearOrTag: 'Školicí systém (PWA)',
    summary:
      'Interaktivní výukový program pro personál restaurace, který pomáhá perfektně zvládnout položky menu, receptury a ingredience formou testů A, B, C.',
    fullDescription:
      'Školicí aplikace navržená jako instalovatelná webová aplikace (PWA) do mobilu i tabletu. Noví zaměstnanci se učí složení pokrmů, alergeny a standardy podniku formou přehledných testů A/B/C s okamžitou zpětnou vazbou, což zkracuje dobu zaučení.',
    features: [
      'Interaktivní testy A, B, C na znalost menu a ingrediencí',
      'Okamžité vyhodnocení správných odpovědí a sledování pokroku',
      'Mobilní PWA režim dostupný personálu přímo na směně',
    ],
    outcome: 'Rychlejší zaučení nových kolegů bez nutnosti tištěných šanonů',
    imagePath: screenshotFuzeAkademie,
    mockupType: 'ui_fuze_academy',
  },
  {
    id: 'fuzedy-hra',
    title: 'FUZEDY — Obědy ve FUZy',
    subtitle: 'Firemní hra na klíč',
    url: 'https://rzounekjan.github.io/obedyvefuzy/',
    displayDomain: 'rzounekjan.github.io/obedyvefuzy',
    category: 'games_training_eshop',
    categoryLabel: 'Hry, Školení & E-shop',
    yearOrTag: 'Firemní hra na klíč',
    summary:
      'Zábavná firemní hra na klíč, která formou herní výzvy prověří pohotovost a ukáže, jestli má hráč na to dělat opravdovou gastronomii.',
    fullDescription:
      'Ukázka jednoduché firemní hry na klíč, kterou lze využít jako benefit pro zaměstnance, součást náborové kampaně nebo interaktivní magnet pro zákazníky. Mobilní i desktopová hratelnost přirozeně rozšiřuje povědomí o značce a baví uživatele.',
    features: [
      'Jednoduché ovládání optimalizované pro mobil i počítač (PWA)',
      'Herní mechanika šitá na míru konkrétní firmě a jejímu provozu',
      'Sdílitelný prvek pro nábor, věrnostní program i sociální sítě',
    ],
    outcome: 'Hravé zapojení týmu i zákazníků a přirozené šíření značky',
    imagePath: screenshotFuzedyHra,
    mockupType: 'photo_game',
  },
  {
    id: 'pizzapastacaffe-qr',
    title: 'Pizza Pasta Caffè — Stolní QR Menu',
    subtitle: 'Vizuální jídelní lístek pro restauraci',
    url: 'https://pizzapastacaffe.com/',
    displayDomain: 'pizzapastacaffe.com',
    category: 'gastro_services',
    categoryLabel: 'Gastronomie & Služby',
    yearOrTag: 'QR Menu & Gastro web',
    summary:
      'Interaktivní menu pro restauraci v pražské Nerudově ulici, které si host načte přes QR kód přímo na stole. Autentické fotografie zvyšují tržby až o 30 %.',
    fullDescription:
      'Digitální menu vytvořené pro restauraci u Pražského hradu s důrazem na to, že každý host „jí očima“. Přehledná prezentace předkrmů, těstovin a pizzy s profesionálními fotografiemi a výběrem jazyka podle vlajky motivuje hosty objednat si více chodů.',
    features: [
      'Okamžité načtení přes QR kód v designovém poutači na stole',
      'Profesionální fotografie pokrmů podporující vyšší útratu',
      'Přepínání jazyků a přehledné zobrazení cen v CZK i EUR',
    ],
    outcome: 'Až o 30 % vyšší tržby díky vizuální prezentaci chodů',
    imagePath: screenshotPizzaPastaCaffeQr,
    mockupType: 'photo_gastro',
  },
  {
    id: 'pizza-wishlist',
    title: 'Pizza Pasta Caffè — Menu & Wishlist',
    subtitle: 'Vícejazyčný digitální lístek s košíkem přání',
    url: 'https://rzounekjan.github.io/pizza/',
    displayDomain: 'rzounekjan.github.io/pizza',
    category: 'gastro_services',
    categoryLabel: 'Gastronomie & Služby',
    yearOrTag: '13 jazyků · Wishlist',
    summary:
      'Moderní interaktivní jídelní lístek v Praze s možností přidání pokrmů do wishlistu, automatickým součtem cen a podporou 13 jazykových mutací.',
    fullDescription:
      'Pokročilá webová aplikace jídelního lístku pro mezinárodní klientelu v centru Prahy. Host si vybere jeden ze 13 jazyků, poskládá si svůj výběr jídel a nápojů do přehledného wishlistu s okamžitým součtem útraty a jednoduše vše ukáže obsluze.',
    features: [
      'Podpora 13 světových jazykových mutací bez bariér',
      'Interaktivní wishlist s živým součtem cen pro celý stůl',
      'Rychlá navigace mezi kategoriemi v tmavém restauračním designu',
    ],
    outcome: 'Rychlejší obsluha zahraničních turistů bez jazykových nedorozumění',
    imagePath: screenshotPizzaWishlist,
    mockupType: 'ui_pizza_wishlist',
  },
  {
    id: 'masaze-ladvi',
    title: 'Masáže na Ládví | Václav a Honza',
    subtitle: 'Web pro služby s objednávkovým formulářem',
    url: 'https://nrwebmedia.cz/masaze.html',
    secondaryUrl: 'https://napravitse.cz/',
    displayDomain: 'nrwebmedia.cz/masaze.html · napravitse.cz',
    category: 'gastro_services',
    categoryLabel: 'Gastronomie & Služby',
    yearOrTag: 'Služby & Objednávky',
    summary:
      'Responzivní web pro pražské studio (16 let zkušeností) se sportovními masážemi, baňkováním, prvky chiropraxe, ceníkem a objednávkovým formulářem.',
    fullDescription:
      'Kompletní prezentace masérských a fyzio služeb v Praze 8 – Ládví (provozovaná i na vlastní doméně napravitse.cz). Stránky přehledně vysvětlují jednotlivé metody úlevy od bolesti, zobrazují srozumitelný ceník procedur, odborné články i kontakty na oba terapeuty s přímou rezervací.',
    features: [
      'Přehled procedur, metod a transparentní ceník od 250 Kč',
      'Objednávkový formulář na míru plně přizpůsobený mobilu',
      'Sekce článků, referencí klientů a přímých kontaktů',
    ],
    outcome: 'Snadné objednání z mobilu a jasné představení 16leté praxe studia',
    imagePath: screenshotMasazeLadvi,
    mockupType: 'photo_wellness',
  },
  {
    id: 'disco-shoptet',
    title: 'E-shop pro Vaši značku (Disco / Shoptet)',
    subtitle: 'Kompletní e-shop pro sport, poradenství a školení',
    url: 'https://disco.shoptet.cz/',
    displayDomain: 'disco.shoptet.cz',
    category: 'games_training_eshop',
    categoryLabel: 'Hry, Školení & E-shop',
    yearOrTag: 'E-shop & Poradenství',
    summary:
      'Kompletní řešení e-shopu na platformě Shoptet zaměřené na prodej sportovního vybavení, odborné poradenství a navazující školení pod vlastní značkou.',
    fullDescription:
      'Projekt realizovaný z přehledu NR WEB MEDIA pro značku s více než 20letou tradicí. Zahrnuje kompletní nastavení internetového obchodu, kategorizaci sortimentu, prezentaci ověřených značek a propojení prodeje produktů s poradenstvím a školením.',
    features: [
      'Kompletní spuštění a struktura e-shopu na Shoptetu',
      'Napojení prodeje vybavení na odborné poradenství a školení',
      'Přehledná prezentace kategorií, novinek a značek',
    ],
    outcome: 'Funkční prodejní kanál spojující produkty, poradenství a školení',
    imagePath: screenshotDiscoShoptet,
    mockupType: 'ui_disco_eshop',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-ondrej',
    quote:
      'Potřeboval jsem osobní makléřský web a k tomu samostatnou interaktivní prezentaci pro Rezidenci Parková, kde si zájemci sami projdou podlaží a spočítají hypotéku. Spolupráce byla rychlá, bez zbytečných řečí a klienti dnes chodí na prohlídky už s konkrétně vybraným bytem.',
    author: 'Ondřej Porner',
    role: 'Realitní makléř',
    organization: 'RE/MAX G8 Reality / Porner Reality',
    outcomeMetric: '2 živé realitní projekty · vlastní online rezervace bytů',
    projectUrl: 'https://rzounekjan.github.io/rezidence/',
  },
  {
    id: 't-monika',
    quote:
      'Dříve jsme u každého nového klienta zdlouhavě vysvětlovali, jak se počítá cena za účetnictví a mzdy. Od spuštění webu s interaktivní kalkulačkou nám chodí poptávky, kde už rovnou vidíme počet dokladů, typ firmy i jasnou představu o rozsahu spolupráce.',
    author: 'Monika Pornerová',
    role: 'Účetní a daňová specialistka',
    organization: 'Externí účetnictví a poradenství',
    outcomeMetric: 'Interaktivní kalkulačka · předkvalifikované poptávky pro s.r.o. i OSVČ',
    projectUrl: 'https://rzounekjan.github.io/pornerova/',
  },
  {
    id: 't-gastro',
    quote:
      'QR menu s fotkami pokrmů a následná verze s wishlistem ve 13 jazycích výrazně zrychlila komunikaci se zahraničními hosty na Nerudově ulici. A školicí akademie s testy A/B/C nám ušetřila hodiny vysvětlování složení jídel novému personálu.',
    author: 'Provozní tým restaurací',
    role: 'Vedení provozu a školení personálu',
    organization: 'Pizza Pasta Caffè & FUZE',
    outcomeMetric: 'Až +30 % tržby z QR menu · 13 jazyků · vlastní školicí testy',
    projectUrl: 'https://rzounekjan.github.io/pizza/',
  },
  {
    id: 't-masaze',
    quote:
      'Chtěli jsme web, na kterém se zákazník z mobilu okamžitě zorientuje v našich metodách i cenách a rovnou si objedná termín. Stránky fungují spolehlivě, vypadají čistě a přivádějí nové klienty na masáže i fyzio manipulace každý týden.',
    author: 'Václav a Honza',
    role: 'Terapeuti a lektoři',
    organization: 'Masáže na Ládví (napravitse.cz)',
    outcomeMetric: 'Plně mobilní objednávky · 16 let praxe přehledně online',
    projectUrl: 'https://nrwebmedia.cz/masaze.html',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-vizitka',
    name: 'Webová vizitka & Služby',
    priceRange: '5 000 – 12 000 Kč',
    billingNote: 'jednorázově · podle rozsahu',
    targetAudience: 'Makléři, živnostníci, masáže, restaurace',
    description:
      'Čistá statická nebo dynamická responzivní prezentace s přehledem služeb, galerií, ceníkem, referencemi a kontaktním formulářem.',
    features: [
      'Unikátní design přizpůsobený mobilu i počítači',
      'Sekce služeb, ceník, galerie a reference klientů',
      'Kontaktní nebo základní objednávkový formulář',
      'Základní SEO nastavení a nasazení na vaši doménu',
    ],
  },
  {
    id: 'tier-formulare',
    name: 'Web s kalkulačkami & Rezervacemi',
    priceRange: '12 000 – 25 000 Kč',
    billingNote: 'jednorázově · na míru oboru',
    targetAudience: 'Účetní kanceláře, developeři, rezervační provozy',
    description:
      'Pokročilé formuláře na míru, hypoteční nebo účetní kalkulačky, interaktivní ceníky či QR menu s automatickými e-maily.',
    features: [
      'Interaktivní kalkulačka nebo objednávkový systém termínů',
      'Automatická e-mailová upozornění vám i zákazníkovi',
      'Vícejazyčné mutace či interaktivní nabídka bytů / položek',
      'Klientská zóna nebo přehled podkladů pro spolupráci',
    ],
    recommended: true,
  },
  {
    id: 'tier-systemy',
    name: 'CMS, Školicí systém & Firemní hra',
    priceRange: '25 000 – 40 000 Kč',
    billingNote: 'jednorázově · včetně zaškolení',
    targetAudience: 'Firmy, média, makléřské týmy, e-shopy',
    description:
      'Komplexní redakční systém s analýzou návštěvnosti, e-learningové testy pro personál nebo jednoduchá firemní hra na klíč.',
    features: [
      'Redakční systém s neomezenou správou a propojováním obsahu',
      'Školicí testy A/B/C nebo firemní minihra jako benefit / kampaň',
      'Individuální zaškolení, abyste web spravovali zcela sami',
      'Kompletní nastavení e-shopu a poradenství (např. Shoptet)',
    ],
  },
  {
    id: 'tier-social',
    name: 'Správa sociálních sítí & Koučink',
    priceRange: '2 000 – 10 000 Kč / měs.',
    billingNote: 'měsíčně · podle počtu sítí',
    targetAudience: 'Značky budující dlouhodobý dosah',
    description:
      'Kompletní péče o Facebook, Instagram a síť X — od nastavení profilů, strategie a publikování až po analýzu a individuální koučink.',
    features: [
      'Úvodní nastavení, grafické sjednocení a optimalizace profilů',
      'Obsahová strategie, pravidelné příspěvky a práce s komunitou',
      'Vyhodnocení výsledků a analytika výkonu',
      'Individuální školení a koučink pro vaši soběstačnost',
    ],
  },
];

export interface MiniGameQuestion {
  id: number;
  contextLabel: string;
  question: string;
  options: { label: string; isCorrect: boolean; feedback: string }[];
}

export const DEMO_GAME_QUESTIONS: MiniGameQuestion[] = [
  {
    id: 1,
    contextLabel: 'Ukázka ze školicího systému (styl FUZE Gastro Akademie)',
    question:
      'Nový kolega obsluhuje zahraničního hosta. Která digitální pomůcka zrychlí objednávku a zvýší průměrnou útratu až o 30 %?',
    options: [
      {
        label: 'A) QR stolní menu s fotografiemi jídel a přepínáním jazyků',
        isCorrect: true,
        feedback:
          'Správně! Hosté „jedí očima“ — fotografie a jasná řeč vedou k objednání více chodů.',
      },
      {
        label: 'B) Černobílý PDF ceník bez fotografií a překladů',
        isCorrect: false,
        feedback: 'Neoptimální: Z prostého textu v cizím jazyce kvalitu pokrmu host nezíská.',
      },
      {
        label: 'C) Ústní popis 40 položek z paměti u stolu',
        isCorrect: false,
        feedback: 'Zdlouhavé a náchylné k chybám během špičky.',
      },
    ],
  },
  {
    id: 2,
    contextLabel: 'Ukázka z firemní výzvy pro realitní a účetní týmy',
    question:
      'Klient účetní kanceláře nebo developer chce znát cenu ještě před prvním telefonátem. Co mu na webu nejvíce pomůže?',
    options: [
      {
        label: 'A) Interaktivní kalkulačka s okamžitým orientačním výpočtem',
        isCorrect: true,
        feedback:
          'Přesně tak. Zájemce si spočítá splátku či paušál a odešle rovnou připravenou poptávku.',
      },
      {
        label: 'B) Obecná věta „cenu vám sdělíme po podpisu smlouvy“',
        isCorrect: false,
        feedback: 'Neprůhlednost často odradí kvalitní klienty už v prvních sekundách.',
      },
      {
        label: 'C) Skrytý formulář na třetí podstránce bez vysvětlení',
        isCorrect: false,
        feedback: 'Zbytečná bariéra snižuje konverzní poměr webu.',
      },
    ],
  },
  {
    id: 3,
    contextLabel: 'Ukázka z firemní hry na klíč (styl FUZEDY)',
    question:
      'Proč firmy nabízejí jednoduchou webovou hru na klíč jako benefit pro zaměstnance nebo zákazníky?',
    options: [
      {
        label: 'A) Zábavnou formou zaškolí tým a přirozeně šíří povědomí o značce',
        isCorrect: true,
        feedback:
          'Výborně! Hra spojuje užitečné znalosti s hravým zážitkem, který lidé rádi sdílejí.',
      },
      {
        label: 'B) Aby nahradila účetní uzávěrku',
        isCorrect: false,
        feedback: 'Na to slouží účetní software a dobrý účetní.',
      },
      {
        label: 'C) Jen jako složitá 3D instalace na 2 GB do počítače',
        isCorrect: false,
        feedback: 'Firemní minihra běží ihned v prohlížeči na mobilu i PC bez složité instalace.',
      },
    ],
  },
];

export interface ClientPortalProfile {
  code: string;
  clientName: string;
  company: string;
  projectTitle: string;
  liveUrl: string;
  currentPhase: string;
  progressPercent: number;
  nextConsultation: string;
  milestones: { title: string; status: 'Hotovo' | 'Probíhá' | 'Plánováno'; date: string }[];
  guides: { title: string; format: string; summary: string }[];
}

export const CLIENT_PORTAL_PROFILES: ClientPortalProfile[] = [
  {
    code: 'PORNER-2026',
    clientName: 'Ondřej Porner',
    company: 'RE/MAX G8 Reality / Rezidence Parková',
    projectTitle: 'Porner Reality & Katalog bytů Rezidence Parková',
    liveUrl: 'https://rzounekjan.github.io/rezidence/',
    currentPhase: 'Provoz a průběžná aktualizace bytových jednotek',
    progressPercent: 100,
    nextConsultation: 'Čtvrtek 17. 12. · 10:00 (online kontrola kampaně)',
    milestones: [
      { title: 'Osobní web makléře a sekce referencí', status: 'Hotovo', date: 'Dokončeno' },
      { title: 'Katalog 4 podlaží a hypoteční kalkulačka', status: 'Hotovo', date: 'Dokončeno' },
      { title: 'Napojení rezervačního formuláře na e-mail', status: 'Hotovo', date: 'Dokončeno' },
      { title: 'Rozšíření fotogalerie vzorového bytu', status: 'Probíhá', date: 'V realizaci' },
    ],
    guides: [
      {
        title: 'Metodika: Jak měnit stav bytu (Volný / Rezervováno / Prodáno)',
        format: 'Průvodce správou',
        summary: 'Postup aktualizace jednotky a ceny během 2 minut bez zásahu vývojáře.',
      },
      {
        title: 'Checklist pro nové nemovitosti na sociální sítě',
        format: 'Školení sítí',
        summary: 'Doporučené formáty fotografií a textů pro Facebook a Instagram makléře.',
      },
    ],
  },
  {
    code: 'UCETNI-2026',
    clientName: 'Monika Pornerová',
    company: 'Externí účetnictví, mzdy a poradenství',
    projectTitle: 'Web s účetní a mzdovou kalkulačkou',
    liveUrl: 'https://rzounekjan.github.io/pornerova/',
    currentPhase: 'Rozšíření klientského dotazníku pro s.r.o.',
    progressPercent: 90,
    nextConsultation: 'Pondělí 21. 12. · 14:30 (úprava sazebníku)',
    milestones: [
      { title: 'Návrh struktury služeb pro OSVČ a s.r.o.', status: 'Hotovo', date: 'Dokončeno' },
      { title: 'Interaktivní kalkulačka dokladů a mezd', status: 'Hotovo', date: 'Dokončeno' },
      { title: 'Automatické e-maily s rekapitulací poptávky', status: 'Hotovo', date: 'Dokončeno' },
      { title: 'Aktualizace ceníku pro nadcházející rok', status: 'Plánováno', date: 'Prosinec' },
    ],
    guides: [
      {
        title: 'Návod: Úprava jednotkových sazeb v ceníku a kalkulačce',
        format: 'Školicí dokument',
        summary: 'Přehled položek, které lze upravit před začátkem nového zdaňovacího období.',
      },
      {
        title: 'Práce s příchozími poptávkami v e-mailu',
        format: 'Procesní tahák',
        summary: 'Jak rychle roztřídit nové poptávky podle typu subjektu a počtu zaměstnanců.',
      },
    ],
  },
];
