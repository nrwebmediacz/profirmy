import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileText, Lock, Send } from 'lucide-react';
import { CLIENT_PORTAL_PROFILES, ClientPortalProfile } from '../data/nrwebmediaData';

interface ChangeRequest {
  id: string;
  clientCode: string;
  subject: string;
  note: string;
  createdAt: string;
}

const STORAGE_KEY = 'nrwebmedia_client_requests_v1';

export const ClientZoneSection: React.FC = () => {
  const [activeCode, setActiveCode] = useState<string>(CLIENT_PORTAL_PROFILES[0].code);
  const [loginInput, setLoginInput] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  const [requestSubject, setRequestSubject] = useState<string>('');
  const [requestNote, setRequestNote] = useState<string>('');
  const [requestSaved, setRequestSaved] = useState<boolean>(false);
  const [requests, setRequests] = useState<ChangeRequest[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setRequests(JSON.parse(raw));
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  const currentProfile: ClientPortalProfile =
    CLIENT_PORTAL_PROFILES.find((p) => p.code === activeCode) || CLIENT_PORTAL_PROFILES[0];

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = loginInput.trim().toUpperCase();
    const match = CLIENT_PORTAL_PROFILES.find((p) => p.code === cleaned);
    if (match) {
      setActiveCode(match.code);
      setLoginError('');
      setLoginInput('');
    } else {
      setLoginError(
        'Ukázkové klientské kódy jsou PORNER-2026 nebo UCETNI-2026. Můžete je také přepnout kliknutím níže.',
      );
    }
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestSubject.trim() || !requestNote.trim()) return;

    const newItem: ChangeRequest = {
      id: `${Date.now()}`,
      clientCode: currentProfile.code,
      subject: requestSubject.trim(),
      note: requestNote.trim(),
      createdAt: new Date().toLocaleDateString('cs-CZ'),
    };

    const next = [newItem, ...requests];
    setRequests(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write issues
    }
    setRequestSubject('');
    setRequestNote('');
    setRequestSaved(true);
    setTimeout(() => setRequestSaved(false), 3500);
  };

  const clientRequests = requests.filter((r) => r.clientCode === currentProfile.code);

  return (
    <section id="klientska-zona" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0">
            <p className="text-sm font-medium text-blue-700">Klientská zóna</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 mt-2 text-balance">
              Přehled projektu, školicí materiály a zadávání úprav na jednom místě
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Každý klient má přístup do přehledné zóny se stavem realizace, návody pro
              samostatnou správu webu a přímým formulářem pro zadání nových požadavků. Vyzkoušejte
              si náhled na dvou ukázkových profilech.
            </p>
          </div>

          {/* Client code switcher / login */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 w-full lg:w-auto lg:min-w-[360px] min-w-0">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <Lock className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                Přepnout klientský účet
              </span>
              <span className="font-mono shrink-0">Demo přístup</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5">
              {CLIENT_PORTAL_PROFILES.map((profile) => (
                <button
                  key={profile.code}
                  type="button"
                  onClick={() => {
                    setActiveCode(profile.code);
                    setLoginError('');
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors text-center ${
                    activeCode === profile.code
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {profile.clientName}
                </button>
              ))}
            </div>
            <form onSubmit={handleCodeSubmit} className="flex gap-2">
              <input
                type="text"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                placeholder="Kód klienta (PORNER-2026)"
                className="flex-1 min-w-0 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Otevřít
              </button>
            </form>
            {loginError && <p className="text-xs text-rose-600 mt-1.5">{loginError}</p>}
          </div>
        </div>

        {/* Client Portal Dashboard */}
        <div className="mt-8 sm:mt-10 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 sm:px-6 py-5 bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-blue-300 font-mono">{currentProfile.code}</p>
              <h3 className="text-lg sm:text-xl font-display font-bold mt-0.5">
                {currentProfile.projectTitle}
              </h3>
              <p className="text-sm text-slate-300 mt-0.5">
                {currentProfile.clientName} · {currentProfile.company}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="text-left md:text-right mr-2">
                <p className="text-xs text-slate-400">Aktuální stav realizace</p>
                <p className="text-sm font-medium text-white">{currentProfile.currentPhase}</p>
              </div>
              <a
                href={currentProfile.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Otevřít živý web
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Milestones + Guides */}
            <div className="lg:col-span-7 min-w-0 p-5 sm:p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="text-sm font-display font-bold text-slate-900">
                    Milníky a postup projektu
                  </h4>
                  <span className="text-xs font-mono tabular-nums text-slate-600 shrink-0">
                    Dokončeno {currentProfile.progressPercent} %
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-blue-700 transition-all duration-300"
                    style={{ width: `${currentProfile.progressPercent}%` }}
                  />
                </div>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                  {currentProfile.milestones.map((m) => (
                    <div
                      key={m.title}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-sm"
                    >
                      <span className="text-slate-800 font-medium">{m.title}</span>
                      <span
                        className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                          m.status === 'Hotovo'
                            ? 'text-emerald-700'
                            : m.status === 'Probíhá'
                              ? 'text-blue-700'
                              : 'text-slate-500'
                        }`}
                      >
                        {m.status} · {m.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-display font-bold text-slate-900 mb-3">
                  Školicí podklady pro správu webu a sítí
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {currentProfile.guides.map((guide) => (
                    <div
                      key={guide.title}
                      className="min-w-0 p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-blue-700 font-medium">
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span>{guide.format}</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900 mt-1.5">{guide.title}</p>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {guide.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit ticket / change request */}
            <div className="lg:col-span-5 min-w-0 p-5 sm:p-6 space-y-5 bg-slate-50/60">
              <div>
                <p className="text-xs font-medium text-slate-500">Nejbližší domluvená konzultace</p>
                <p className="text-sm font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {currentProfile.nextConsultation}
                </p>
              </div>

              <form onSubmit={handleRequestSubmit} className="space-y-3 pt-2 border-t border-slate-200">
                <h4 className="text-sm font-display font-bold text-slate-900">
                  Zadat požadavek na úpravu webu
                </h4>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Předmět požadavku
                  </label>
                  <input
                    type="text"
                    required
                    value={requestSubject}
                    onChange={(e) => setRequestSubject(e.target.value)}
                    placeholder="Např. Přidat novou nemovitost nebo upravit ceník"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Podrobnosti úpravy
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={requestNote}
                    onChange={(e) => setRequestNote(e.target.value)}
                    placeholder="Popište požadovanou změnu textu, obrázku nebo formuláře..."
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors text-center"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Odeslat požadavek do klientské fronty</span>
                </button>
                {requestSaved && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Požadavek byl uložen do přehledu klientského účtu.
                  </p>
                )}
              </form>

              {clientRequests.length > 0 && (
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <p className="text-xs font-medium text-slate-500">Vaše zadané požadavky</p>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {clientRequests.map((req) => (
                      <div
                        key={req.id}
                        className="p-3 bg-white border border-slate-200 rounded-lg text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-900 min-w-0 break-words">
                            {req.subject}
                          </span>
                          <span className="font-mono text-slate-500 tabular-nums shrink-0">
                            {req.createdAt}
                          </span>
                        </div>
                        <p className="text-slate-600 mt-1 break-words">{req.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
