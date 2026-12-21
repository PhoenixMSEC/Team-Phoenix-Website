import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  MapPin,
  Send,
  ShieldCheck,
  Users,
  Wrench,
  X
} from 'lucide-react';
import { CAREER_ROLES_DATA } from '../data/careers';
import { CareerRole } from '../types';
import { ORGANIZATION_CONFIG } from '../data/organization';
import { soundEngine } from '../utils/soundEngine';

interface CareersPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

type DivisionFilterId = 'all' | 'aeris' | 'velocis' | 'ignis' | 'ecosystem';

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [selectedDivision, setSelectedDivision] = useState<DivisionFilterId>('all');
  const [activeApplicationRole, setActiveApplicationRole] = useState<CareerRole | null>(null);
  const [appForm, setAppForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    selectedPosition: '',
    cvUrl: '',
    linkedinUrl: '',
    department: 'Mechanical Engineering',
    yearOfStudy: '2nd Year',
    statement: ''
  });
  const [appSubmitted, setAppSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filterTabs: Array<{ id: DivisionFilterId; label: string; count: number }> = useMemo(
    () => [
      { id: 'all', label: 'All Openings', count: CAREER_ROLES_DATA.length },
      { id: 'aeris', label: 'Phoenix Aeris', count: CAREER_ROLES_DATA.filter((r) => r.divisionId === 'aeris').length },
      { id: 'velocis', label: 'Phoenix Velocis', count: CAREER_ROLES_DATA.filter((r) => r.divisionId === 'velocis').length },
      { id: 'ignis', label: 'Phoenix Ignis', count: CAREER_ROLES_DATA.filter((r) => r.divisionId === 'ignis').length },
      { id: 'ecosystem', label: 'Central Workshop', count: CAREER_ROLES_DATA.filter((r) => r.divisionId === 'ecosystem').length }
    ],
    []
  );

  const filteredRoles = useMemo(
    () =>
      selectedDivision === 'all'
        ? CAREER_ROLES_DATA
        : CAREER_ROLES_DATA.filter((role) => role.divisionId === selectedDivision),
    [selectedDivision]
  );

  const handleOpenApply = (role: CareerRole) => {
    soundEngine.playClick();
    setActiveApplicationRole(role);
    setAppForm((prev) => ({ ...prev, selectedPosition: role.title }));
    setAppSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setAppSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#050609] text-white selection:bg-amber-500 selection:text-black text-left font-sans relative overflow-x-hidden">
      {/* Ambient Obsidian Blueprint Grid */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.08),transparent_48%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* =========================================================================
          BAND 1: RECRUITMENT HERO & INDUCTION OVERVIEW
          ========================================================================= */}
      <section className="relative z-10 pt-28 sm:pt-32 pb-12 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-400 font-bold">
                COLLEGIATE INDUCTION &middot; 2026–2027 ACADEMIC COHORT
              </p>

              <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.03] text-white">
                Join Team{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Phoenix.
                </span>
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-2xl text-left">
                We recruit motivated undergraduate engineers across Mechanical, Mechatronics, EEE, ECE, CSE, and IT at Mepco Schlenk Engineering College to build real aerial, all-terrain, and robotic hardware for national competition benchmarks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#division-openings"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playClick();
                  document.getElementById('division-openings')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all shadow-[0_0_20px_rgba(245,158,11,0.28)] flex items-center gap-2"
              >
                <span>Browse Openings ({CAREER_ROLES_DATA.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/divisions');
                }}
                className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <span>Explore Divisions</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Recruitment Intake Protocol Summary */}
          <div className="lg:col-span-5 rounded-2xl border border-amber-500/35 bg-[#080a10]/95 p-6 flex flex-col justify-between gap-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10 font-mono text-[10px]">
              <span className="text-amber-400 font-bold uppercase tracking-widest">
                INDUCTION PROTOCOL &middot; 3 STEPS
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                <ShieldCheck className="w-3 h-3" />
                <span>Rolling Intake</span>
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  step: '01',
                  title: 'Submit Role Application',
                  desc: 'Select a target technical track and share your coursework, CAD/firmware experience, or hands-on interests.'
                },
                {
                  step: '02',
                  title: 'Technical & Workshop Review',
                  desc: 'Short interview with Division Leads focusing on fundamentals, CAD/coding basics, and build commitment.'
                },
                {
                  step: '03',
                  title: 'Subsystem Induction & Safety',
                  desc: 'Receive PPE orientation, workshop access clearance, and pair with senior engineers on active builds.'
                }
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-white/10 bg-black/50 p-3 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-bold text-amber-400 mt-0.5">{item.step}</span>
                  <div>
                    <h2 className="font-['Space_Grotesk'] text-sm font-bold text-white leading-tight">
                      {item.title}
                    </h2>
                    <p className="font-sans text-xs text-neutral-400 leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2.5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-neutral-400">
              <span>Mepco Undergraduate Students Only</span>
              <span className="text-amber-400 font-bold uppercase">Years 1 – 3</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BAND 2: FILTERABLE DIVISION OPENINGS
          ========================================================================= */}
      <section
        id="division-openings"
        className="relative z-10 py-14 sm:py-16 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto space-y-8"
      >
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 pb-4 border-b border-white/10">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block mb-1.5">
              MULTIDISCIPLINARY ROLES
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none">
              Active Division{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                Openings.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const active = selectedDivision === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedDivision(tab.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[10.5px] font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                    active
                      ? 'bg-amber-500 text-black shadow-[0_0_16px_rgba(245,158,11,0.28)]'
                      : 'border border-white/15 bg-white/[0.02] text-neutral-400 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Roles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRoles.map((role, index) => (
            <article
              key={role.id}
              className={`rounded-2xl border border-white/15 bg-[#080a10]/95 hover:border-amber-500/45 p-6 flex flex-col justify-between gap-5 transition-all duration-300 shadow-2xl ${
                filteredRoles.length % 2 === 1 && index === filteredRoles.length - 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10 font-mono text-[10px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold uppercase tracking-wider">
                      {role.divisionName}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold uppercase tracking-wider">
                      {role.status}
                    </span>
                  </div>
                  <span className="text-neutral-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{role.location.replace('Mepco Schlenk Engineering College // ', '')}</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white tracking-tight">
                    {role.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-neutral-300 leading-relaxed mt-2">
                    {role.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10">
                  <div className="rounded-xl border border-white/10 bg-black/45 p-3.5 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                      <Wrench className="w-3 h-3" />
                      <span>Responsibilities</span>
                    </span>
                    <ul className="space-y-1.5 font-sans text-xs text-neutral-300">
                      {role.responsibilities.slice(0, 3).map((resp, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/45 p-3.5 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400 font-bold flex items-center gap-1.5">
                      <Cpu className="w-3 h-3" />
                      <span>Skills &amp; Foundation</span>
                    </span>
                    <ul className="space-y-1.5 font-sans text-xs text-neutral-300">
                      {role.requirements.slice(0, 3).map((req, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="font-mono text-[10.5px] text-neutral-400">
                  <span className="text-neutral-500 uppercase font-bold">Eligibility: </span>
                  <span className="text-neutral-300">{role.eligibility}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenApply(role)}
                  className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-[11px] font-bold uppercase tracking-wider px-5 py-2.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0 focus:outline-none"
                >
                  <span>Apply for Role</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Closing Crew & Contact Links */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>MEET LEADERSHIP &amp; FACULTY MENTORS</span>
            </span>
            <p className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-white">
              Have questions about division induction or prerequisites?
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/crew');
              }}
              className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Meet The Crew</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/media');
              }}
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CANDIDATE APPLICATION MODAL
          ========================================================================= */}
      {activeApplicationRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#080a10] border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-white/10 bg-black/50 flex items-center justify-between font-mono">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                  {activeApplicationRole.divisionName} &middot; STUDENT APPLICATION
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveApplicationRole(null);
                }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-black text-white/70 transition-colors cursor-pointer"
                aria-label="Close application form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto text-left">
              {!appSubmitted ? (
                <div>
                  <div className="space-y-1 mb-5">
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white tracking-tight">
                      {activeApplicationRole.title}
                    </h3>
                    <p className="font-mono text-xs text-neutral-400">
                      {activeApplicationRole.location}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="First Name"
                          value={appForm.firstName}
                          onChange={(e) => setAppForm({ ...appForm, firstName: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Last Name"
                          value={appForm.lastName}
                          onChange={(e) => setAppForm({ ...appForm, lastName: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          College Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="rollno@mepcoeng.ac.in"
                          value={appForm.email}
                          onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 XXXXX XXXXX"
                          value={appForm.phone}
                          onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          Department
                        </label>
                        <select
                          value={appForm.department}
                          onChange={(e) => setAppForm({ ...appForm, department: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                        >
                          <option value="Mechanical Engineering">Mechanical Engineering</option>
                          <option value="Mechatronics Engineering">Mechatronics Engineering</option>
                          <option value="Electrical & Electronics (EEE)">Electrical &amp; Electronics (EEE)</option>
                          <option value="Electronics & Communication (ECE)">Electronics &amp; Communication (ECE)</option>
                          <option value="Computer Science & Engineering (CSE)">Computer Science &amp; Engineering (CSE)</option>
                          <option value="Information Technology (IT)">Information Technology (IT)</option>
                          <option value="Artificial Intelligence & Data Science">Artificial Intelligence &amp; Data Science</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          Year of Study
                        </label>
                        <select
                          value={appForm.yearOfStudy}
                          onChange={(e) => setAppForm({ ...appForm, yearOfStudy: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                        >
                          <option value="1st Year">1st Year (Foundational)</option>
                          <option value="2nd Year">2nd Year (Core Technical)</option>
                          <option value="3rd Year">3rd Year (Subsystem Lead)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          Resume / Portfolio URL *
                        </label>
                        <input
                          type="url"
                          required
                          placeholder="https://github.com/... or resume link"
                          value={appForm.cvUrl}
                          onChange={(e) => setAppForm({ ...appForm, cvUrl: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                          LinkedIn Profile URL
                        </label>
                        <input
                          type="url"
                          placeholder="https://linkedin.com/in/..."
                          value={appForm.linkedinUrl}
                          onChange={(e) => setAppForm({ ...appForm, linkedinUrl: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                        Hands-On Projects &amp; Interest
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share past coursework, CAD/simulation familiarity, workshop tools, or embedded projects..."
                        value={appForm.statement}
                        onChange={(e) => setAppForm({ ...appForm, statement: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveApplicationRole(null)}
                        className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono uppercase text-neutral-300 hover:text-white cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs uppercase font-bold tracking-wider transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmitting ? 'Submitting...' : 'Submit Application'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white">
                    Application Logged
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-neutral-300 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{appForm.firstName}</strong>. Your application for{' '}
                    <strong className="text-amber-400">{activeApplicationRole.title}</strong> has been logged for coordination via{' '}
                    <span className="text-white">{ORGANIZATION_CONFIG.email}</span>.
                  </p>

                  <button
                    type="button"
                    onClick={() => setActiveApplicationRole(null)}
                    className="mt-4 px-6 py-2.5 rounded-full border border-white/20 hover:border-amber-500 text-white font-mono text-xs uppercase font-bold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
