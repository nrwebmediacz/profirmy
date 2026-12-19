import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Gamepad2, GraduationCap, RotateCcw, XCircle } from 'lucide-react';
import { DEMO_GAME_QUESTIONS } from '../data/nrwebmediaData';

interface GamesAndTrainingSectionProps {
  onSelectInquiryTopic: (topic: string) => void;
}

export const GamesAndTrainingSection: React.FC<GamesAndTrainingSectionProps> = ({
  onSelectInquiryTopic,
}) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = DEMO_GAME_QUESTIONS[questionIndex];

  const handleChooseOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (currentQuestion.options[idx].isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 < DEMO_GAME_QUESTIONS.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="hry-a-skoleni" className="bg-slate-950 text-slate-100 py-16 lg:py-24 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <div className="text-sm font-medium text-blue-400">
              Firemní hry na klíč &amp; Školicí systémy
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-white text-balance">
              Jednoduché hry a školicí testy, které prodávají vaši značku i učí tým
            </h2>
            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Kromě webů a formulářů vytváříme jednoduché webové hry na klíč a interaktivní školicí
              akademie. Firmy je využívají jako originální benefit pro zaměstnance, zábavné
              zaškolení nováčků nebo jako hravou součást prodeje, která přirozeně šíří povědomí
              o značce mezi zákazníky.
            </p>

            {/* Two concrete project references */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="min-w-0 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>Firemní hra na klíč</span>
                    <Gamepad2 className="w-4 h-4 text-blue-400 shrink-0" />
                  </div>
                  <h3 className="text-base font-display font-semibold text-white mt-2">
                    FUZEDY — Obědy ve FUZy
                  </h3>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    Hra, která hravou formou prověří, zda má hráč na tempo skutečné gastronomie.
                    Ideální pro nábor, zaměstnance i fanoušky značky.
                  </p>
                </div>
                <a
                  href="https://rzounekjan.github.io/obedyvefuzy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
                >
                  Spustit hru FUZEDY
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="min-w-0 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>Školicí systém A/B/C</span>
                    <GraduationCap className="w-4 h-4 text-blue-400 shrink-0" />
                  </div>
                  <h3 className="text-base font-display font-semibold text-white mt-2">
                    FUZE Gastro Akademie
                  </h3>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    Výukový systém v mobilu pro rychlé zvládnutí položek menu, receptur a
                    ingrediencí formou přehledných testů.
                  </p>
                </div>
                <a
                  href="https://rzounekjan.github.io/resfuze/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
                >
                  Otevřít akademii
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectInquiryTopic('Firemní hra na klíč / Školicí systém')}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors text-center sm:whitespace-nowrap max-w-full"
              >
                Poptat firemní hru nebo školení na míru
              </button>
            </div>
          </div>

          {/* Right interactive playable demo */}
          <div className="lg:col-span-6 min-w-0 bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 lg:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-display font-semibold text-white">
                  Vyzkoušejte si princip firemní minihry a testu
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  3 krátké otázky přímo v prohlížeči · bez instalace
                </p>
              </div>
              <div className="text-right font-mono text-sm tabular-nums text-slate-300 shrink-0">
                {finished
                  ? `Skóre: ${score}/${DEMO_GAME_QUESTIONS.length}`
                  : `${questionIndex + 1} / ${DEMO_GAME_QUESTIONS.length}`}
              </div>
            </div>

            {!finished ? (
              <div className="pt-6 space-y-5">
                <p className="text-xs font-medium text-blue-400">{currentQuestion.contextLabel}</p>
                <p className="text-base lg:text-lg font-display font-semibold text-white leading-snug">
                  {currentQuestion.question}
                </p>

                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const showResult = selectedOption !== null;
                    let buttonStyle =
                      'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-600';
                    if (showResult && opt.isCorrect) {
                      buttonStyle = 'bg-emerald-950/60 border-emerald-500/70 text-emerald-100';
                    } else if (showResult && isPicked && !opt.isCorrect) {
                      buttonStyle = 'bg-rose-950/60 border-rose-500/70 text-rose-100';
                    }

                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleChooseOption(idx)}
                        disabled={selectedOption !== null}
                        className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm transition-colors flex items-start justify-between gap-3 ${buttonStyle}`}
                      >
                        <span>{opt.label}</span>
                        {showResult && opt.isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {showResult && isPicked && !opt.isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800">
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentQuestion.options[selectedOption].feedback}
                    </p>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-4 py-2 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      {questionIndex + 1 < DEMO_GAME_QUESTIONS.length
                        ? 'Další otázka'
                        : 'Zobrazit výsledek'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="pt-8 pb-2 space-y-5">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-5">
                  <p className="text-xs font-medium text-blue-400">Výsledek ukázkového testu</p>
                  <p className="text-2xl font-display font-bold text-white mt-1 tabular-nums">
                    {score} z {DEMO_GAME_QUESTIONS.length} správných odpovědí
                  </p>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Přesně takto může vypadat školení vašeho týmu nebo jednoduchá soutěžní hra pro
                    vaše zákazníky — s vlastní grafikou, žebříčkem nebo slevovým kódem na konci.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Zkusit znovu
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectInquiryTopic('Firemní hra na klíč / Gamifikace pro zákazníky')
                    }
                    className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Chci vlastní hru pro firmu
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
