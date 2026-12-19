import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Copy, Mail, Phone, ExternalLink } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/nrwebmediaData';

interface BookingAndContactSectionProps {
  prefilledNote: string;
}

const CONSULTATION_TOPICS = [
  'Web pro realitního makléře / developera',
  'Web a kalkulačka pro účetní kancelář',
  'Profesionální formulář / objednávkový systém',
  'Školicí systém / Firemní hra na klíč',
  'Redakční systém (CMS) / E-shop',
  'Správa sociálních sítí a koučink',
];

const CZECH_WEEKDAYS = ['Ne', 'Po', 'Út', 'St', 'Čt', 'Pá', 'So'];

function getLocalDateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function getUpcomingDays(count: number): { id: string; label: string }[] {
  const base = new Date();
  base.setHours(0, 0, 0, 0);

  return Array.from({ length: count }, (_, idx) => {
    const day = new Date(base);
    day.setDate(base.getDate() + idx + 1);
    const weekday = CZECH_WEEKDAYS[day.getDay()];
    return {
      id: getLocalDateKey(day),
      label: `${weekday} ${day.getDate()}. ${day.getMonth() + 1}.`,
    };
  });
}

const TIME_SLOTS = ['09:30', '11:00', '14:00', '16:30'];

function buildMailtoHref(subject: string, body: string): string {
  return `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildGmailComposeHref(subject: string, body: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO_CONTACT.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function isMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isTouchMac = /Macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
  return /Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(ua) || isTouchMac;
}

function triggerLink(href: string, openInNewTab: boolean): void {
  const link = document.createElement('a');
  link.href = href;
  if (openInNewTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const BookingAndContactSection: React.FC<BookingAndContactSectionProps> = ({
  prefilledNote,
}) => {
  const [activeMode, setActiveMode] = useState<'booking' | 'contact'>('booking');

  // Consultation booking state
  const [todayKey, setTodayKey] = useState<string>(() => getLocalDateKey(new Date()));
  const upcomingDays = useMemo(() => getUpcomingDays(4), [todayKey]);

  const [topic, setTopic] = useState<string>(CONSULTATION_TOPICS[0]);
  const [selectedDay, setSelectedDay] = useState<string>(() => getUpcomingDays(4)[0].label);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const nextKey = getLocalDateKey(new Date());
      setTodayKey((prev) => (prev === nextKey ? prev : nextKey));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!upcomingDays.some((d) => d.label === selectedDay)) {
      setSelectedDay(upcomingDays[0].label);
    }
  }, [upcomingDays, selectedDay]);
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingEmail, setBookingEmail] = useState<string>('');
  const [bookingPhone, setBookingPhone] = useState<string>('');
  const [bookingError, setBookingError] = useState<string>('');
  const [bookingConfirmed, setBookingConfirmed] = useState<{
    summary: string;
    mailtoHref: string;
    gmailHref: string;
    plainText: string;
  } | null>(null);

  // Contact form state
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [contactMessage, setContactMessage] = useState<string>('');
  const [contactError, setContactError] = useState<string>('');
  const [contactConfirmed, setContactConfirmed] = useState<{
    mailtoHref: string;
    gmailHref: string;
    plainText: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<'booking' | 'contact' | null>(null);
  const isMobile = useMemo(() => isMobileDevice(), []);

  useEffect(() => {
    if (prefilledNote) {
      setActiveMode('contact');
      setContactMessage(prefilledNote);
      setContactConfirmed(null);
    }
  }, [prefilledNote]);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const liveContactLinks = useMemo(() => {
    const subject = contactName.trim()
      ? `Poptávka webu — ${contactName.trim()}`
      : 'Poptávka webu — NR WEB MEDIA';
    const bodyLines = [
      `Jméno / Společnost: ${contactName.trim() || '—'}`,
      `E-mail: ${contactEmail.trim() || '—'}`,
      `Telefon: ${contactPhone.trim() || 'neuveden'}`,
      '',
      'Zpráva / Poptávka:',
      contactMessage.trim() || 'Dobrý den, mám zájem o spolupráci.',
    ];
    const body = bodyLines.join('\n');
    return {
      mailtoHref: buildMailtoHref(subject, body),
      gmailHref: buildGmailComposeHref(subject, body),
    };
  }, [contactName, contactEmail, contactPhone, contactMessage]);

  const handleCopyText = async (text: string, key: 'booking' | 'contact') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    } catch {
      // Ignore clipboard API restrictions
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim()) {
      setBookingError('Zadejte prosím vaše jméno nebo název firmy.');
      return;
    }
    if (!validateEmail(bookingEmail)) {
      setBookingError('Zadejte prosím platný e-mail pro zaslání potvrzení.');
      return;
    }
    setBookingError('');

    const subject = `Rezervace konzultace (${selectedDay} ${selectedTime}) — ${bookingName.trim()}`;
    const plainText = [
      `Dobrý den, žádám o rezervaci konzultace přes web NR WEB MEDIA:`,
      '',
      `Téma: ${topic}`,
      `Termín: ${selectedDay} v ${selectedTime}`,
      `Jméno / Firma: ${bookingName.trim()}`,
      `E-mail: ${bookingEmail.trim()}`,
      `Telefon: ${bookingPhone.trim() || 'neuveden'}`,
    ].join('\n');
    const mailtoHref = buildMailtoHref(subject, plainText);
    const gmailHref = buildGmailComposeHref(subject, plainText);

    if (isMobile) {
      triggerLink(mailtoHref, false);
    } else {
      triggerLink(gmailHref, true);
    }
    setBookingConfirmed({
      summary: `Termín ${selectedDay} v ${selectedTime} (${topic}) je připraven k odeslání na ${STUDIO_CONTACT.email} pro ${bookingName.trim()}.`,
      mailtoHref,
      gmailHref,
      plainText,
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setContactError('Vyplňte prosím vaše jméno.');
      return;
    }
    if (!validateEmail(contactEmail)) {
      setContactError('Zadejte prosím platnou e-mailovou adresu.');
      return;
    }
    if (!contactMessage.trim()) {
      setContactError('Napište prosím stručně, s jakým projektem vám můžeme pomoci.');
      return;
    }
    setContactError('');

    const subject = `Poptávka z webu NR WEB MEDIA — ${contactName.trim()}`;
    const plainText = [
      `Jméno / Společnost: ${contactName.trim()}`,
      `E-mail: ${contactEmail.trim()}`,
      `Telefon: ${contactPhone.trim() || 'neuveden'}`,
      '',
      'Popis projektu / požadavek:',
      contactMessage.trim(),
    ].join('\n');
    const mailtoHref = buildMailtoHref(subject, plainText);
    const gmailHref = buildGmailComposeHref(subject, plainText);

    if (isMobile) {
      triggerLink(mailtoHref, false);
    } else {
      triggerLink(gmailHref, true);
    }
    setContactConfirmed({ mailtoHref, gmailHref, plainText });
  };

  return (
    <section id="kontakt" className="py-16 lg:py-24 bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left contact details & value proposition */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <p className="text-sm font-medium text-blue-400">Konzultace &amp; Kontakt</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-white text-balance">
              Máte zájem o spolupráci nebo chcete probrat svůj nápad?
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Rezervujte si nezávaznou 20minutovou online či telefonickou konzultaci, nebo nám
              rovnou pošlete zprávu na e-mail{' '}
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="text-white underline underline-offset-4 hover:text-blue-300"
              >
                {STUDIO_CONTACT.email}
              </a>
              .
            </p>

            <div className="space-y-4 pt-2 border-t border-slate-800">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors min-w-0"
              >
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">E-mail pro poptávky</p>
                  <p className="text-base font-medium break-all">{STUDIO_CONTACT.email}</p>
                </div>
              </a>

              <a
                href={STUDIO_CONTACT.phoneHref}
                className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Telefon</p>
                  <p className="text-base font-medium tabular-nums">{STUDIO_CONTACT.phone}</p>
                </div>
              </a>

              <a
                href={STUDIO_CONTACT.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors pt-1"
              >
                <span>Profil NR WEB MEDIA na Google</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right dual interactive panel: Booking or Direct Contact */}
          <div className="lg:col-span-7 min-w-0 bg-white text-slate-900 rounded-xl p-5 sm:p-6 lg:p-8 border border-slate-200">
            {/* Segmented mode switcher */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => setActiveMode('booking')}
                className={`py-2.5 px-2.5 sm:px-4 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center ${
                  activeMode === 'booking'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Rezervace konzultace
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('contact')}
                className={`py-2.5 px-2.5 sm:px-4 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center ${
                  activeMode === 'contact'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kontaktní formulář
              </button>
            </div>

            {activeMode === 'booking' ? (
              bookingConfirmed ? (
                <div className="py-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Rezervace připravena pro {STUDIO_CONTACT.email}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {bookingConfirmed.summary}{' '}
                    {isMobile
                      ? 'Pokud se vám e-mailová aplikace neotevřela automaticky, použijte tlačítko níže.'
                      : 'Na počítači jsme vám rovnou otevřeli webový Gmail s předvyplněnou zprávou. Používáte-li jiný e-mail, zvolte druhou možnost nebo text zkopírujte.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={isMobile ? bookingConfirmed.mailtoHref : bookingConfirmed.gmailHref}
                      target={isMobile ? undefined : '_blank'}
                      rel={isMobile ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>
                        {isMobile ? `Odeslat na ${STUDIO_CONTACT.email}` : 'Otevřít v Gmailu (web)'}
                      </span>
                    </a>
                    {!isMobile && (
                      <a
                        href={bookingConfirmed.mailtoHref}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        <span>Jiný e-mailový program</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCopyText(bookingConfirmed.plainText, 'booking')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4 shrink-0" />
                      <span>
                        {copiedKey === 'booking' ? 'Zkopírováno' : 'Zkopírovat text'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBookingConfirmed(null);
                        setBookingName('');
                        setBookingEmail('');
                        setBookingPhone('');
                      }}
                      className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                      Upravit termín
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1.5">
                      Téma konzultace
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                    >
                      {CONSULTATION_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-600 mb-1.5">Vyberte den</p>
                      <div className="grid grid-cols-2 gap-2">
                        {upcomingDays.map((day) => (
                          <button
                            key={day.id}
                            type="button"
                            onClick={() => setSelectedDay(day.label)}
                            className={`py-2 px-2.5 sm:px-3 rounded-lg text-xs font-semibold border transition-colors tabular-nums ${
                              selectedDay === day.label
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            {day.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-600 mb-1.5">Vyberte čas</p>
                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2 px-2.5 sm:px-3 rounded-lg text-xs font-mono font-medium border transition-colors tabular-nums ${
                              selectedTime === slot
                                ? 'bg-blue-700 text-white border-blue-700'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Jméno / Firma *
                      </label>
                      <input
                        type="text"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="Jan Novák"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="vas@email.cz"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Telefon (nepovinné, pro rychlé spojení)
                    </label>
                    <input
                      type="tel"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder="+420 777 000 000"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  {bookingError && <p className="text-xs font-medium text-rose-600">{bookingError}</p>}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 sm:px-5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors text-center"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>
                      Rezervovat termín ({selectedDay} · {selectedTime}) na {STUDIO_CONTACT.email}
                    </span>
                  </button>
                </form>
              )
            ) : contactConfirmed ? (
              <div className="py-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Poptávka připravena pro {STUDIO_CONTACT.email}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Zpráva od <strong>{contactName}</strong> ({contactEmail}) je předvyplněná pro{' '}
                  <a
                    href={isMobile ? contactConfirmed.mailtoHref : contactConfirmed.gmailHref}
                    target={isMobile ? undefined : '_blank'}
                    rel={isMobile ? undefined : 'noopener noreferrer'}
                    className="text-blue-700 font-medium underline underline-offset-4"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                  .{' '}
                  {isMobile
                    ? 'Pokud se e-mailová aplikace neotevřela automaticky, použijte tlačítko níže nebo text zkopírujte.'
                    : 'Na počítači jsme vám rovnou otevřeli webový Gmail. Pokud používáte jinou schránku, otevřete výchozí e-mailový program nebo text zkopírujte.'}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={isMobile ? contactConfirmed.mailtoHref : contactConfirmed.gmailHref}
                    target={isMobile ? undefined : '_blank'}
                    rel={isMobile ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>
                      {isMobile
                        ? `Otevřít e-mail pro ${STUDIO_CONTACT.email}`
                        : 'Otevřít v Gmailu (web)'}
                    </span>
                  </a>
                  {!isMobile && (
                    <a
                      href={contactConfirmed.mailtoHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      <span>Jiný e-mailový program</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCopyText(contactConfirmed.plainText, 'contact')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>
                      {copiedKey === 'contact' ? 'Zkopírováno' : 'Zkopírovat text poptávky'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setContactConfirmed(null);
                      setContactMessage('');
                    }}
                    className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    Napsat další zprávu
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Jméno / Společnost *
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Petr Svoboda"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">E-mail *</label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="petr@firma.cz"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Telefon</label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+420 ..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Popište váš projekt nebo požadavek *
                  </label>
                  <textarea
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Např. Poptávám web pro realitního makléře / účetní kalkulačku / firemní hru..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>

                {contactError && <p className="text-xs font-medium text-rose-600">{contactError}</p>}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors text-center"
                  >
                    Odeslat poptávku na {STUDIO_CONTACT.email}
                  </button>
                  <a
                    href={isMobile ? liveContactLinks.mailtoHref : liveContactLinks.gmailHref}
                    target={isMobile ? undefined : '_blank'}
                    rel={isMobile ? undefined : 'noopener noreferrer'}
                    className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4"
                  >
                    {isMobile ? `Přímý odkaz: ${STUDIO_CONTACT.email}` : `Otevřít rovnou v Gmailu (${STUDIO_CONTACT.email})`}
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
