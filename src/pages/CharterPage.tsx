import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  Send,
  ShieldCheck,
  Sparkles,
  X
} from 'lucide-react';
import {
  CHARTER_CHAPTERS,
  CHARTER_METADATA,
  CHARTER_PREAMBLE
} from '../data/charterData';
import { answerCharterQuestion, buildExternalAiUrls, CharterAnswerResult } from '../utils/phoenixAssistantEngine';
import { soundEngine } from '../utils/soundEngine';

interface CharterPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus?: () => void;
  onOpenOrgChart?: () => void;
}

const SUGGESTED_CHARTER_QUESTIONS = [
  'What are Phoenix Aeris, Velocis & Ignis?',
  'What is the Official Oath of Office?',
  'What does Chapter IX say about PDR/CDR and PPE?',
  'How do elections and Vote of No Confidence work?'
];

export const CharterPage: React.FC<CharterPageProps> = ({ onNavigate, onOpenOrgChart }) => {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('chapter-1');
  const [showPdfViewer, setShowPdfViewer] = useState<boolean>(false);
  const [charterQuery, setCharterQuery] = useState<string>('');
  const [qaResult, setQaResult] = useState<CharterAnswerResult | null>(null);

  const currentChapter = useMemo(() => {
    return CHARTER_CHAPTERS.find((c) => c.id === selectedChapterId) || CHARTER_CHAPTERS[0];
  }, [selectedChapterId]);

  const handleAskCharter = (questionText?: string) => {
    const q = (questionText ?? charterQuery).trim();
    if (!q) {
      setQaResult(null);
      return;
    }
    soundEngine.playClick();
    if (questionText) setCharterQuery(questionText);
    const res = answerCharterQuestion(q);
    setQaResult(res);
  };

  return (
    <div className="min-h-screen bg-[#050609] text-white pt-28 pb-24 selection:bg-amber-500 selection:text-black">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-3xl opacity-35" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('/');
            }}
            className="hover:text-amber-400 transition-colors cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-amber-400">Institutional Governance</span>
          <span>/</span>
          <span className="text-neutral-200">Official Charter V1.0</span>
        </div>

        {/* Hero Header with Refined Non-Repetitive Controls */}
        <div className="relative border border-amber-500/20 bg-neutral-900/60 backdrop-blur-xl rounded-2xl p-6 md:p-9 overflow-hidden shadow-2xl">
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-mono tracking-widest uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SAEINDIA COLLEGIATE CHARTER V1.0</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white font-['Space_Grotesk']">
                TEAM PHOENIX{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                  CHARTER
                </span>
              </h1>
              <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
                Foundational governance charter extracted directly from the ratified {CHARTER_METADATA.totalPages}-page constitutional instrument of Team Phoenix under the SAEINDIA Collegiate Club of Mepco Schlenk Engineering College (Autonomous), Sivakasi.
              </p>
            </div>

            {/* Streamlined Action Bar (3 clear, non-redundant options) */}
            <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0 w-full lg:w-auto">
              <a
                href={CHARTER_METADATA.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick()}
                className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.28)]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Charter (PDF)</span>
              </a>

              <div className="flex flex-wrap sm:grid sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowPdfViewer((v) => !v);
                  }}
                  className={`px-4 py-2 rounded-full border font-mono text-[10.5px] font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    showPdfViewer
                      ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                      : 'border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-sky-400" />
                  <span>{showPdfViewer ? 'Close Inline PDF' : 'Read Inline'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    if (onOpenOrgChart) onOpenOrgChart();
                    else onNavigate('/org-chart');
                  }}
                  className="px-4 py-2 rounded-full border border-white/20 bg-white/[0.03] hover:border-amber-500/50 text-neutral-200 font-mono text-[10.5px] font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  <span>Org Chart</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-7 pt-5 border-t border-neutral-800 text-xs font-mono">
            <div>
              <div className="text-neutral-500 uppercase">Collegiate Institution</div>
              <div className="text-neutral-200 font-semibold truncate">Mepco Schlenk Engg College</div>
            </div>
            <div>
              <div className="text-neutral-500 uppercase">Document Scope</div>
              <div className="text-amber-400 font-semibold">
                {CHARTER_METADATA.totalChapters} Chapters &middot; {CHARTER_METADATA.totalPages} Pages
              </div>
            </div>
            <div>
              <div className="text-neutral-500 uppercase">Motto</div>
              <div className="text-neutral-200 font-semibold">{CHARTER_METADATA.motto}</div>
            </div>
            <div>
              <div className="text-neutral-500 uppercase">Adoption Status</div>
              <div className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                OFFICIAL V1.0 ({CHARTER_METADATA.foundingTerm})
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Official PDF Reader */}
        {showPdfViewer && (
          <div className="rounded-2xl border border-amber-500/35 bg-[#080a10] overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-white/10 bg-black/60 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>Team Phoenix Official Charter V1.0 (Inline PDF Reader)</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={CHARTER_METADATA.pdfPath}
                  download="Team-Phoenix-Charter-V1.0.pdf"
                  className="text-amber-300 hover:text-white uppercase tracking-wider"
                >
                  Save PDF
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfViewer(false)}
                  className="text-neutral-400 hover:text-white uppercase tracking-wider cursor-pointer"
                >
                  Close Reader
                </button>
              </div>
            </div>
            <iframe
              src={CHARTER_METADATA.pdfPath}
              title="Team Phoenix Official Charter V1.0"
              className="w-full h-[76vh] bg-neutral-950"
            />
          </div>
        )}

        {/* Interactive "Ask the Charter AI" Question & Retrieval Assistant */}
        <div className="rounded-2xl border border-amber-500/30 bg-[#080a10]/95 p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400 font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Ask the Charter</span>
            </div>
            {qaResult && (
              <button
                type="button"
                onClick={() => {
                  setCharterQuery('');
                  setQaResult(null);
                }}
                className="font-mono text-[10px] text-neutral-400 hover:text-white uppercase tracking-wider flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear Answer</span>
              </button>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskCharter();
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1 flex items-center">
              <Sparkles className="w-4 h-4 text-amber-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={charterQuery}
                onChange={(e) => setCharterQuery(e.target.value)}
                placeholder="Ask a question about any rule, officer role, division, PDR/CDR, membership, Oath, or Charter chapter..."
                className="w-full bg-black/60 border border-white/15 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              <span>Ask Charter</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Suggested Prompts */}
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_CHARTER_QUESTIONS.map((qText) => (
              <button
                key={qText}
                type="button"
                onClick={() => handleAskCharter(qText)}
                className="px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.03] hover:border-amber-500/50 hover:text-amber-300 font-mono text-[10px] text-neutral-300 transition-colors cursor-pointer text-left"
              >
                {qText}
              </button>
            ))}
          </div>

          {/* Crisp Structured Grounded Response + Exact Charter Citations */}
          {qaResult && (
            <div className="mt-2 rounded-xl border border-amber-500/30 bg-black/55 p-4 sm:p-5 space-y-3.5">
              <div className="space-y-1.5">
                <span className="font-mono text-[9.5px] text-amber-400 font-bold uppercase tracking-widest block">
                  CHARTER REFERENCE ANSWER
                </span>
                <h3 className="font-['Space_Grotesk'] text-base sm:text-lg font-bold text-white leading-snug">
                  {qaResult.headline}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {qaResult.summary}
                </p>
              </div>

              {qaResult.bullets.length > 0 && (
                <ul className="space-y-1.5 pl-1">
                  {qaResult.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 font-sans text-xs sm:text-[13px] text-neutral-200 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {qaResult.needsExternalAI && qaResult.handoffPrompt && (
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider mr-1">
                    Escalate to External AI:
                  </span>
                  {(() => {
                    const urls = buildExternalAiUrls(qaResult.handoffPrompt);
                    return (
                      <>
                        <a
                          href={urls.chatgpt}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 font-mono text-[10px] text-emerald-300 font-bold uppercase tracking-wider"
                        >
                          Ask ChatGPT &#8599;
                        </a>
                        <a
                          href={urls.claude}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 font-mono text-[10px] text-amber-300 font-bold uppercase tracking-wider"
                        >
                          Ask Claude &#8599;
                        </a>
                        <a
                          href={urls.perplexity}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 font-mono text-[10px] text-sky-300 font-bold uppercase tracking-wider"
                        >
                          Ask Perplexity &#8599;
                        </a>
                      </>
                    );
                  })()}
                </div>
              )}

              {qaResult.citations.length > 0 && (
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <span className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-wider block">
                    Referenced Charter Clauses (Click to open chapter):
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {qaResult.citations.map((cit, i) => (
                      <button
                        key={`${cit.chapterId}-${i}`}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setSelectedChapterId(cit.chapterId);
                        }}
                        className="text-left p-3 rounded-lg border border-white/10 bg-white/[0.02] hover:border-amber-500/55 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-amber-400 font-bold uppercase">
                          <span>Chapter {cit.chapterRoman} &middot; {cit.sectionNumber}</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <div className="font-['Space_Grotesk'] text-xs font-bold text-white mt-0.5 truncate">
                          {cit.sectionTitle}
                        </div>
                        <p className="font-sans text-[11px] text-neutral-400 line-clamp-2 mt-1">
                          {cit.excerpt}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Standard 13-Chapter Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Chapters Navigation */}
          <div className="lg:col-span-4 space-y-2 sticky top-28">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 px-2 flex items-center justify-between">
              <span>Charter Table of Contents</span>
              <span className="text-amber-500 font-bold">{CHARTER_CHAPTERS.length} Chapters</span>
            </div>

            <div className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-2 space-y-1 max-h-[68vh] overflow-y-auto">
              {CHARTER_CHAPTERS.map((ch) => {
                const isSelected = ch.id === selectedChapterId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedChapterId(ch.id);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all flex items-start gap-3 group cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/15 border border-amber-500/35 text-white shadow-lg'
                        : 'hover:bg-neutral-800/60 text-neutral-400 hover:text-neutral-200 border border-transparent'
                    }`}
                  >
                    <div
                      className={`shrink-0 w-9 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs ${
                        isSelected
                          ? 'bg-amber-500 text-black font-extrabold'
                          : 'bg-neutral-800 text-neutral-400 group-hover:text-amber-400'
                      }`}
                    >
                      {ch.roman}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-xs font-bold truncate ${
                          isSelected ? 'text-amber-400' : 'text-neutral-200'
                        }`}
                      >
                        {ch.title}
                      </div>
                      <div className="text-[11px] text-neutral-500 truncate mt-0.5">
                        {ch.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Founding Ratification Badge */}
            <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 mt-4 text-xs font-mono">
              <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>OFFICIAL CHARTER V1.0</span>
              </div>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Governing Team Phoenix under the SAEINDIA Collegiate Club of Mepco Schlenk Engineering College (Autonomous), Sivakasi.
              </p>
            </div>
          </div>

          {/* Main Chapter Viewer */}
          <div className="lg:col-span-8 space-y-6">
            {/* Preamble Callout when on Chapter I */}
            {currentChapter.id === 'chapter-1' && (
              <div className="border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-neutral-900/80 to-neutral-950 rounded-2xl p-6 md:p-8 relative overflow-hidden space-y-5">
                <div className="text-xs font-mono uppercase tracking-widest text-amber-400 flex items-center gap-2">
                  <Bookmark className="w-4 h-4" />
                  <span>FOUNDING CONSTITUTIONAL PREAMBLE (PAGE 11)</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white font-['Space_Grotesk']">
                  The Preamble of Team Phoenix
                </h2>
                <p className="text-neutral-200 text-sm md:text-base leading-relaxed italic border-l-2 border-amber-500 pl-4 py-1">
                  &ldquo;{CHARTER_PREAMBLE.text}&rdquo;
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-amber-500/20">
                  {CHARTER_PREAMBLE.coreTenets.map((tenet) => (
                    <div
                      key={tenet.label}
                      className="bg-neutral-900/80 rounded-xl p-3 border border-neutral-800"
                    >
                      <div className="text-amber-400 font-bold font-mono text-xs uppercase mb-1">
                        {tenet.label}
                      </div>
                      <div className="text-neutral-400 text-xs leading-relaxed">{tenet.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Current Chapter Header & Articles */}
            <div className="border border-neutral-800 bg-neutral-900/70 rounded-2xl p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-400 font-mono text-xs font-bold tracking-wider">
                  CHAPTER {currentChapter.roman}
                </span>
                <span className="text-xs font-mono text-neutral-500 uppercase">
                  {currentChapter.subtitle}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk'] mb-3">
                {currentChapter.title}
              </h2>

              <p className="text-neutral-300 text-sm leading-relaxed mb-8 pb-6 border-b border-neutral-800">
                {currentChapter.summary}
              </p>

              <div className="space-y-6">
                {currentChapter.sections.map((section) => (
                  <div
                    key={section.id}
                    className="bg-neutral-950/70 rounded-xl p-5 md:p-6 border border-neutral-800/80 hover:border-neutral-700 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                        {section.number}
                      </span>
                      <h4 className="text-base md:text-lg font-bold text-white font-['Space_Grotesk']">
                        {section.title}
                      </h4>
                    </div>

                    <div className="space-y-3 text-neutral-300 text-sm leading-relaxed">
                      {section.content.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {section.subsections && section.subsections.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-neutral-900 space-y-3">
                        {section.subsections.map((sub) => (
                          <div key={sub.letter} className="pl-3 border-l border-amber-500/40">
                            <div className="font-mono text-xs text-amber-400 font-semibold mb-1">
                              ({sub.letter}) {sub.title}
                            </div>
                            <ul className="list-disc list-inside text-xs text-neutral-300 space-y-1">
                              {sub.items.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Chapter XIII Founding Signatory & Ratification Record */}
              {currentChapter.id === 'chapter-13' && (
                <div className="mt-8 pt-8 border-t border-neutral-800">
                  <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>FOUNDING SIGNATORY &amp; RATIFICATION RECORD (CHAPTER XIII)</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/60">
                      <div className="text-[11px] font-mono text-neutral-500 uppercase">
                        Faculty &amp; Institutional Recognition
                      </div>
                      <div className="text-white font-bold text-sm mt-1">Dr. J. Thanikachalam</div>
                      <div className="text-xs text-amber-400 font-mono mt-0.5">
                        Faculty Coordinator &amp; Senior Advisor
                      </div>
                      <div className="text-[10px] text-neutral-500 font-mono mt-2 pt-2 border-t border-neutral-900">
                        SAEINDIA Chapter 2005-TN &bull; Mech Dept.
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/60">
                      <div className="text-[11px] font-mono text-neutral-500 uppercase">
                        Founding Student Leadership
                      </div>
                      <div className="text-white font-bold text-sm mt-1">Akhilesh V S</div>
                      <div className="text-xs text-yellow-400 font-mono mt-0.5">
                        Student Chairperson (2026–2027)
                      </div>
                      <div className="text-[10px] text-neutral-500 font-mono mt-2 pt-2 border-t border-neutral-900">
                        Executive Council &amp; Office Bearers
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/60">
                      <div className="text-[11px] font-mono text-neutral-500 uppercase">
                        Founding Technical Leadership
                      </div>
                      <div className="text-white font-bold text-sm mt-1">Navena R</div>
                      <div className="text-xs text-orange-400 font-mono mt-0.5">
                        Captain &amp; Head of Technical Affairs
                      </div>
                      <div className="text-[10px] text-neutral-500 font-mono mt-2 pt-2 border-t border-neutral-900">
                        Aeris &middot; Velocis &middot; Ignis Divisions
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
