import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Layers, 
  Mail, 
  Award, 
  CreditCard, 
  ArrowLeft,
  Compass
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { soundEngine } from '../utils/soundEngine';
import { loadPersistentDatabase, PhoenixDatabaseSchema } from '../server/databaseStore';
import { PhoenixConnectSuite } from '../components/connect/PhoenixConnectSuite';

interface PhoenixConnectPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

export const PhoenixConnectPage: React.FC<PhoenixConnectPageProps> = ({
  onNavigate,
  onOpenProspectus
}) => {
  const { user, isAuthenticated } = useAuth();
  const [db, setDb] = useState<PhoenixDatabaseSchema>(() => loadPersistentDatabase());

  useEffect(() => {
    const handleDbUpdate = () => {
      setDb(loadPersistentDatabase());
    };
    window.addEventListener('phoenix_db_updated', handleDbUpdate);
    return () => window.removeEventListener('phoenix_db_updated', handleDbUpdate);
  }, []);

  const refreshDb = () => {
    setDb(loadPersistentDatabase());
  };

  const currentUser = user ? {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    isFaculty: user.role.toLowerCase().includes('faculty') || user.email === 'jthanik@mepcoeng.ac.in',
    rollNo: user.rollNo,
    division: user.division
  } : {
    id: 'USR-FACULTY-01',
    fullName: 'Dr. J. Thanikachalam',
    email: 'jthanik@mepcoeng.ac.in',
    role: 'Staff Advisor & Faculty Coordinator',
    isFaculty: true,
    rollNo: 'FACULTY-MECH-01',
    division: 'Aeris' as any
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-white pt-24 pb-20 selection:bg-amber-500 selection:text-black">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/3 w-[800px] h-[500px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-3xl opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-neutral-400 mb-6">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => { soundEngine.playClick(); onNavigate('/'); }}
              className="hover:text-amber-400 transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <button 
              onClick={() => { soundEngine.playClick(); onNavigate('/dashboard'); }}
              className="hover:text-amber-400 transition-colors"
            >
              Dashboard
            </button>
            <span>/</span>
            <span className="text-amber-400 font-bold">Phoenix Connect</span>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigate('/dashboard');
            }}
            className="flex items-center gap-1.5 text-neutral-300 hover:text-amber-400 transition-colors"
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Open Management Cockpit</span>
          </button>
        </div>

        {/* Master Phoenix Connect Suite */}
        <PhoenixConnectSuite
          db={db}
          currentUser={currentUser}
          onRefreshDb={refreshDb}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
};
