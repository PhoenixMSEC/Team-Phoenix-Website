import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  Award, 
  ChevronRight, 
  CheckCircle2, 
  Mail, 
  Compass, 
  BookOpen, 
  ExternalLink,
  Sparkles,
  Info,
  Filter,
  UserCheck,
  GitBranch
} from 'lucide-react';
import { 
  OFFICE_BEARER_ROLES, 
  OfficeBearerRoleDefinition 
} from '../data/officeBearersData';
import { useAuth } from '../context/AuthContext';
import { soundEngine } from '../utils/soundEngine';

interface OfficeBearersPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

export const OfficeBearersPage: React.FC<OfficeBearersPageProps> = ({ 
  onNavigate 
}) => {
  const { registry, switchSimulatedRole } = useAuth();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedRole, setSelectedRole] = useState<OfficeBearerRoleDefinition | null>(null);

  const categories = ['All', 'Faculty Oversight', 'Executive Council', 'Administrative Secretariat', 'Operational & Technical Directorate'];

  const filteredRoles = OFFICE_BEARER_ROLES.filter(role => {
    if (activeCategory === 'All') return true;
    return role.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-[#07090e] text-white pt-24 pb-20 selection:bg-amber-500 selection:text-black">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-[700px] h-[500px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-3xl opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 mb-6">
          <button 
            onClick={() => { soundEngine.playClick(); onNavigate('/'); }}
            className="hover:text-amber-400 transition-colors"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-amber-400">Institutional Governance</span>
          <span>/</span>
          <span className="text-neutral-200">2026-2027 Office Bearers</span>
        </div>

        {/* Hero Section */}
        <div className="relative border border-amber-500/20 bg-neutral-900/60 backdrop-blur-xl rounded-2xl p-6 md:p-10 mb-8 overflow-hidden shadow-2xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-mono tracking-widest uppercase mb-4">
                <Users className="w-3.5 h-3.5" />
                <span>OFFICIAL ROSTER 2026-2027</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white font-['Space_Grotesk'] mb-3">
                OFFICE <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">BEARERS</span>
              </h1>
              <p className="text-sm md:text-base text-neutral-300 max-w-3xl leading-relaxed">
                The constitutional governing body of Team Phoenix for the 2026-2027 academic session at Mepco Schlenk Engineering College (Autonomous), Sivakasi. Empowered by the official Charter to lead aerospace, ground mobility, and robotics operations.
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-col gap-3 shrink-0">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/org-chart');
                }}
                className="px-5 py-2.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 font-mono text-xs tracking-wider uppercase transition-all flex items-center gap-2 group"
              >
                <GitBranch className="w-4 h-4 text-cyan-400" />
                <span>Interactive Org Tree</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/charter');
                }}
                className="px-5 py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-mono text-xs tracking-wider uppercase transition-all flex items-center gap-2 group"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Explore Official Charter</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/dashboard');
                }}
                className="px-5 py-2.5 rounded-xl border border-neutral-700 bg-neutral-800/80 hover:bg-neutral-800 text-neutral-200 font-mono text-xs tracking-wider uppercase transition-all flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>Command Dashboard</span>
              </button>
            </div>
          </div>

          {/* Dynamic Nomination Architecture Callout */}
          <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono bg-neutral-950/40 p-4 rounded-xl border border-neutral-800/60">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-amber-400 font-bold uppercase tracking-wider block">Dynamic Role-Binding Architecture</span>
                <span className="text-neutral-400 text-[11px]">
                  Roles are not locked to permanent emails. The Faculty Coordinator enters a student's institutional email to dynamically transfer any office bearer portfolio.
                </span>
              </div>
            </div>

            <div className="shrink-0 text-neutral-400">
              <span className="text-emerald-400 font-bold">16 Office Bearers</span> + 1 Institutional Patron
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8 items-center">
          <span className="text-xs font-mono text-neutral-400 mr-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </span>
          {categories.map(cat => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono tracking-wider transition-all ${
                  isSelected 
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-950/30' 
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Office Bearers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoles.map(role => {
            const appointee = registry[role.id];
            const isChairOrFaculty = role.id === 'faculty-coordinator' || role.id === 'chairperson';

            return (
              <div 
                key={role.id}
                className={`relative bg-neutral-900/60 border rounded-2xl p-6 transition-all duration-300 hover:border-amber-500/40 hover:-translate-y-1 flex flex-col justify-between ${
                  isChairOrFaculty ? 'border-amber-500/30 shadow-lg shadow-amber-950/20' : 'border-neutral-800'
                }`}
              >
                <div>
                  {/* Card Header: Role Number & Category */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-amber-500 font-bold">
                      {role.number === 0 ? 'INSTITUTIONAL PATRON' : `OFFICE BEARER #${role.number.toString().padStart(2, '0')}`}
                    </span>
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${role.badgeColor}`}>
                      {role.category}
                    </span>
                  </div>

                  {/* Title & Scope */}
                  <h3 className="text-xl font-black text-white font-['Space_Grotesk'] mb-1">
                    {role.title}
                  </h3>
                  {role.alternateTitle && (
                    <div className="text-xs font-mono text-neutral-400 mb-3">
                      // {role.alternateTitle}
                    </div>
                  )}

                  <p className="text-xs text-neutral-300 line-clamp-3 leading-relaxed mb-5">
                    {role.scopeSummary}
                  </p>

                  {/* Active Appointee Box */}
                  <div className="bg-neutral-950/80 rounded-xl p-3.5 border border-neutral-800/80 mb-5">
                    <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1 flex items-center justify-between">
                      <span>Active Appointee (2026-27)</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        RATIFIED
                      </span>
                    </div>

                    <div className="text-sm font-bold text-white font-['Space_Grotesk']">
                      {appointee ? appointee.fullName : role.defaultName}
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-[11px] font-mono text-neutral-400">
                      <Mail className="w-3 h-3 text-amber-400 shrink-0" />
                      <span className="truncate">{appointee ? appointee.email : role.defaultEmail}</span>
                    </div>

                    {appointee?.rollNo && (
                      <div className="mt-1 text-[10px] font-mono text-neutral-500">
                        ROLL NO: <span className="text-neutral-300">{appointee.rollNo}</span> · DEPT: <span className="text-neutral-300">{appointee.department || 'Mechanical'}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="space-y-2 pt-4 border-t border-neutral-800/80">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedRole(role);
                      }}
                      className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition-colors"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>Constitutional Duties</span>
                    </button>

                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        switchSimulatedRole(role.id);
                        onNavigate('/dashboard');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[11px] font-mono transition-colors flex items-center gap-1"
                      title="Test Dashboard as this Role"
                    >
                      <UserCheck className="w-3 h-3 text-cyan-400" />
                      <span>Simulate Login</span>
                    </button>
                  </div>

                  <div className="text-[10px] font-mono text-neutral-500 truncate">
                    Ref: {role.charterReference}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal: Detailed Constitutional Duties & Scope */}
        {selectedRole && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-amber-500/30 rounded-2xl max-w-2xl w-full p-6 md:p-8 relative max-h-[85vh] overflow-y-auto shadow-2xl">
              <button
                onClick={() => setSelectedRole(null)}
                className="absolute top-6 right-6 text-neutral-400 hover:text-white font-mono text-sm"
              >
                ✕ CLOSE
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs text-amber-400 font-bold">
                  OFFICE BEARER #{selectedRole.number.toString().padStart(2, '0')}
                </span>
                <span className="text-xs font-mono text-neutral-500 uppercase">
                  · {selectedRole.category}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk'] mb-2">
                {selectedRole.title}
              </h2>

              <p className="text-sm text-neutral-300 leading-relaxed mb-6 pb-4 border-b border-neutral-800">
                {selectedRole.scopeSummary}
              </p>

              {/* Constitutional Powers */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Constitutional Powers (Under Team Phoenix Charter)</span>
                </h4>
                <ul className="space-y-2">
                  {selectedRole.constitutionalPowers.map((power, i) => (
                    <li key={i} className="text-xs text-neutral-200 bg-neutral-950/60 p-3 rounded-lg border border-neutral-800/80 flex items-start gap-2.5">
                      <span className="text-amber-400 font-bold shrink-0">▸</span>
                      <span>{power}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Duties */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Operational & Administrative Mandates</span>
                </h4>
                <ul className="space-y-2">
                  {selectedRole.keyDuties.map((duty, i) => (
                    <li key={i} className="text-xs text-neutral-300 flex items-start gap-2">
                      <span className="text-cyan-400 font-bold shrink-0">•</span>
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <div className="text-xs font-mono text-neutral-400">
                  {selectedRole.charterReference}
                </div>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    switchSimulatedRole(selectedRole.id);
                    setSelectedRole(null);
                    onNavigate('/dashboard');
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5"
                >
                  <Compass className="w-4 h-4" />
                  <span>Open Role Dashboard</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
