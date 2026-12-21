import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  Users, 
  Wrench, 
  Compass, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { soundEngine } from '../../utils/soundEngine';

interface NewMemberOnboardingGuideProps {
  user: PilotProfile;
  onNavigate: (path: string) => void;
}

export const NewMemberOnboardingGuide: React.FC<NewMemberOnboardingGuideProps> = ({
  user,
  onNavigate
}) => {
  const [tasks, setTasks] = useState([
    { id: 't1', title: 'Review Phoenix Charter (13 Chapters & 84 Articles)', path: '/charter', completed: true },
    { id: 't2', title: 'Complete General Laboratory Safety & PPE Clearance (Level 1)', path: '/workspace/inventory', completed: true },
    { id: 't3', title: `Division Induction: Meet Lead for Phoenix ${user.division || 'Aeris'}`, path: '/workspace/projects', completed: false },
    { id: 't4', title: 'Configure GitHub & LinkedIn Profile for Digital Credentials', path: '/workspace/people', completed: false },
    { id: 't5', title: 'Checkout First Subsystem Task from Operations Cockpit', path: '/workspace', completed: false }
  ]);

  const toggleTask = (id: string) => {
    soundEngine.playClick();
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="p-5 rounded-2xl bg-gradient-to-r from-neutral-950 via-neutral-900 to-black border border-amber-500/40 text-left font-mono space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
              New Member Guided Onboarding Checklist
            </h3>
            <span className="text-[10px] text-neutral-400">
              Welcome, Cadet {user.fullName}! Complete these orientation steps to activate full workshop floor access.
            </span>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs font-bold text-amber-400 font-mono">
            {completedCount} of {tasks.length} Completed ({progressPercent}%)
          </div>
          <div className="w-32 h-1.5 rounded-full bg-neutral-800 overflow-hidden mt-1">
            <div className="h-full bg-gradient-to-r from-amber-500 to-[#F26A21] rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {tasks.map(task => (
          <div 
            key={task.id}
            className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
              task.completed 
                ? 'bg-neutral-950 border-emerald-500/30 text-neutral-300' 
                : 'bg-neutral-900/60 border-neutral-800 text-white hover:border-amber-500/40'
            }`}
          >
            <div 
              onClick={() => toggleTask(task.id)}
              className="flex items-center gap-2.5 cursor-pointer flex-1"
            >
              {task.completed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-neutral-500 shrink-0" />
              )}
              <span className={`text-xs ${task.completed ? 'line-through text-neutral-500' : 'font-medium'}`}>
                {task.title}
              </span>
            </div>

            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigate(task.path);
              }}
              className="text-[10px] text-amber-400 hover:text-amber-300 ml-2 shrink-0 p-1"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
