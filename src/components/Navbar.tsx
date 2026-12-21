import React from 'react';
import { soundEngine } from '../utils/soundEngine';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenProspectus?: () => void;
  onOpenLoginModal?: () => void;
  onHomeClick?: () => void;
  homeActive?: boolean;
  variant?: 'default' | 'transparent';
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenLoginModal,
  onHomeClick,
  homeActive,
  variant = 'default'
}) => {
  const { user, isAuthenticated } = useAuth();

  const NAV_ITEMS = [
    { label: 'HOME', path: '/', isHome: true },
    { label: 'ABOUT', path: '/about' },
    { label: 'DIVISIONS', path: '/divisions' },
    { label: 'PROJECTS', path: '/projects' },
    { label: 'THE CREW', path: '/crew' },
    { label: 'PARTNERSHIPS', path: '/partnerships' },
    { label: 'MEDIA', path: '/media' },
  ];

  const isItemActive = (path: string, isHome?: boolean) => {
    if (isHome) {
      return homeActive !== undefined ? homeActive : currentPath === '/';
    }
    if (path === '/projects' && (currentPath === '/projects' || currentPath === '/competitions')) return true;
    if (path === '/crew' && (currentPath === '/crew' || currentPath === '/office-bearers' || currentPath === '/leadership' || currentPath === '/org-chart' || currentPath === '/hierarchy' || currentPath === '/charter')) return true;
    if (path === '/partnerships' && (currentPath === '/partnerships' || currentPath === '/sponsors')) return true;
    if (path === '/media' && (currentPath === '/media' || currentPath === '/sales' || currentPath === '/contact')) return true;
    return currentPath === path;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-5 sm:px-6 2xl:px-10 py-5 pointer-events-auto transition-all select-none ${
        variant === 'transparent'
          ? 'bg-transparent'
          : 'bg-black/85 backdrop-blur-md border-b border-white/10'
      }`}
    >
      {/* Constant Brand Header */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          if (onHomeClick) onHomeClick();
          else onNavigate('/');
        }}
        className="flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none cursor-pointer group shrink-0"
      >
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-amber-500/50 bg-white p-0.5 shadow-[0_0_12px_rgba(245,158,11,0.35)] shrink-0 group-hover:border-amber-400 group-hover:scale-105 transition-all">
          <img
            src="/assets/images/logos/phoenix-official-logo.png"
            alt="Team Phoenix Official Crest"
            className="w-full h-full object-contain rounded-full"
          />
        </div>
        <span className="font-anton text-xl sm:text-2xl tracking-wider text-white uppercase group-hover:text-amber-500 transition-colors">
          PHOENIX
        </span>
        <span className="text-white/40 text-sm font-light hidden sm:inline">|</span>
        <span className="text-[11px] sm:text-xs text-white/70 font-sans tracking-wide hidden lg:inline whitespace-nowrap">
          Mepco Schlenk Engineering College (Autonomous), Sivakasi
        </span>
      </button>

      {/* Constant Right Action Pills */}
      <div className="flex items-center gap-1.5 xl:gap-2 font-mono text-xs font-bold tracking-widest pointer-events-auto overflow-x-auto no-scrollbar py-1 ml-2 shrink-0">
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(item.path, item.isHome);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                if (item.isHome && onHomeClick) onHomeClick();
                else onNavigate(item.path);
              }}
              className={`rounded-full border px-2.5 xl:px-3 2xl:px-3.5 py-1.5 backdrop-blur-md transition-all active:scale-95 cursor-pointer text-[10px] sm:text-[10.5px] whitespace-nowrap focus:outline-none ${
                active
                  ? 'border-amber-500 text-amber-400 bg-amber-500/15 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                  : 'border-white/20 bg-black/40 text-white/80 hover:border-amber-500 hover:text-white hover:bg-amber-500/10'
              }`}
            >
              {item.label}
            </button>
          );
        })}

        {isAuthenticated && user ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('/dashboard');
            }}
            className={`rounded-full border px-3 py-1 backdrop-blur-md transition-all active:scale-95 cursor-pointer text-[10px] sm:text-[10.5px] whitespace-nowrap shrink-0 flex items-center gap-1.5 focus:outline-none ${
              currentPath === '/dashboard' || currentPath === '/erp' || currentPath.startsWith('/erp')
                ? 'border-amber-500 bg-amber-500 text-black font-bold shadow-[0_0_15px_rgba(245,158,11,0.35)]'
                : 'border-amber-500/60 bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-400'
            }`}
            title="Open Your Team Phoenix Workspace"
          >
            <div className="w-5 h-5 rounded-full overflow-hidden border border-amber-400 shrink-0 bg-neutral-900">
              <img src={user.photoUrl} alt={user.fullName} className="w-full h-full object-cover" />
            </div>
            <span className="font-bold uppercase tracking-wider">{user.fullName.split(' ')[0]}</span>
            <span className="px-1.5 py-0.2 rounded bg-black/60 text-[8px] font-mono text-amber-300 hidden 2xl:inline">
              {user.id}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              if (onOpenLoginModal) onOpenLoginModal();
            }}
            className="rounded-full border border-white/20 bg-black/40 px-3 sm:px-4 py-1.5 text-white/90 backdrop-blur-md transition-all hover:border-amber-500 hover:text-white hover:bg-amber-500/10 active:scale-95 cursor-pointer text-[10px] sm:text-[11px] whitespace-nowrap shrink-0 focus:outline-none"
          >
            LOGIN
          </button>
        )}
      </div>
    </header>
  );
};
