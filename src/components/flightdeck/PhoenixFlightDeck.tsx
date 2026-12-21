import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';
import { TeamProgressAndCaptainDesk } from './TeamProgressAndCaptainDesk';
import { PersonalCommandCentre } from './PersonalCommandCentre';
import { ContextualPhoenixAssistant } from './ContextualPhoenixAssistant';

interface PhoenixFlightDeckProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigateSection: (sectionId: string) => void;
  onRefreshDb: () => void;
  onOpenPublishSync?: () => void;
  onOpenProspectus?: () => void;
}

export const PhoenixFlightDeck: React.FC<PhoenixFlightDeckProps> = ({
  user,
  db,
  onNavigateSection,
  onRefreshDb,
  onOpenPublishSync,
  onOpenProspectus
}) => {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Global Cmd+K / Ctrl+K listener for Contextual Phoenix Assistant
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        soundEngine.playClick();
        setIsAssistantOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Faculty detection - Captain workspace is for Captains, Chair, Tech Head (not Faculty)
  const isFaculty = 
    user.classification === 'FACULTY_STAFF' ||
    user.email === 'jthanik@mepcoeng.ac.in' ||
    user.officeBearerRoleId === 'faculty-coordinator' ||
    (user.role && user.role.toLowerCase().includes('faculty'));

  return (
    <div className="space-y-10 text-left pb-16">
      
      {/* =========================================================================
          PART 1: THE THREE TEAMS & CADRE PERFORMANCE INTELLIGENCE
          First space for Faculty Advisor, Chairperson, Head of Technical Affairs, and Captains
          ========================================================================= */}
      <TeamProgressAndCaptainDesk 
        user={user}
        onNavigateSection={onNavigateSection} 
      />

      {/* =========================================================================
          PART 2: YOUR COMMAND CENTRE
          Dynamic role-governed task desk, approvals, rapid machine booking, vendor RFQ
          ========================================================================= */}
      <PersonalCommandCentre
        user={user}
        db={db}
        onNavigateSection={onNavigateSection}
        onRefreshDb={onRefreshDb}
        onOpenPublishSync={onOpenPublishSync}
        onOpenProspectus={onOpenProspectus}
      />

      {/* =========================================================================
          PART 3: CONTEXTUAL PHOENIX ASSISTANT MODAL (Cmd+K)
          ========================================================================= */}
      <ContextualPhoenixAssistant
        user={user}
        db={db}
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onNavigateSection={onNavigateSection}
      />

      {/* Floating Assistant Trigger in bottom right */}
      <button
        onClick={() => {
          soundEngine.playClick();
          setIsAssistantOpen(true);
        }}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-mono font-bold text-xs shadow-2xl flex items-center gap-2.5 transition-all transform hover:scale-105 cursor-pointer border border-amber-300/40"
      >
        <Sparkles className="w-4 h-4" />
        <span className="hidden sm:inline">Phoenix Assistant</span>
        <kbd className="px-1.5 py-0.5 rounded bg-black/20 text-[10px]">⌘K</kbd>
      </button>

    </div>
  );
};
