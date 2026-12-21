import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navigateItem = (path: string, isHome?: boolean) => {
    soundEngine.playClick();
    setMobileMenuOpen(false);
    if (isHome && onHomeClick) onHomeClick();
    else onNavigate(path);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 sm:px-6 2xl:px-10 py-3.5 sm:py-5 pointer-events-auto transition-all select-none ${
        variant === 'transparent'
          ? 'bg-black/40 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none'
          : 'bg-black/85 backdrop-blur-md border-b border-white/10'
      }`}
    >
      {/* Constant Brand Header */}
      <button
        type="button"
        onClick={() => navigateItem('/', true)}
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
        <span className="text-white/40 text-sm font-light hidden lg:inline">|</span>
        <span className="text-[11px] sm:text-xs text-white/70 font-sans tracking-wide hidden xl:inline whitespace-nowrap">
          Mepco Schlenk Engineering College (Autonomous), Sivakasi
        </span>
      </button>

      {/* Desktop Navigation Pills (>= 1024px) */}
      <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 font-mono text-xs font-bold tracking-widest pointer-events-auto py-1 ml-2 shrink-0">
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(item.path, item.isHome);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigateItem(item.path, item.isHome)}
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

      {/* Mobile & Tablet Compact Header Controls (< 1024px) */}
      <div className="flex lg:hidden items-center gap-2 shrink-0">
        {isAuthenticated && user ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMobileMenuOpen(false);
              onNavigate('/dashboard');
            }}
            className="rounded-full border border-amber-500/60 bg-amber-500/15 px-2.5 py-1 text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5"
          >
            <img src={user.photoUrl} alt={user.fullName} className="w-4 h-4 rounded-full object-cover" />
            <span>{user.fullName.split(' ')[0]}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMobileMenuOpen(false);
              if (onOpenLoginModal) onOpenLoginModal();
            }}
            className="rounded-full border border-white/25 bg-black/60 px-3 py-1.5 text-white font-mono text-[10px] font-bold uppercase tracking-widest"
          >
            LOGIN
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setMobileMenuOpen((prev) => !prev);
          }}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="p-2 rounded-full border border-white/25 bg-black/65 text-white hover:border-amber-500 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-4 h-4 text-amber-400" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[62px] z-40 lg:hidden bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <nav
            className="mx-4 mt-2 rounded-2xl border border-white/15 bg-[#07090f]/95 backdrop-blur-2xl p-4 shadow-2xl grid grid-cols-2 gap-2.5 font-mono text-[11px] font-bold tracking-widest"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.path, item.isHome);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigateItem(item.path, item.isHome)}
                  className={`rounded-xl border px-3 py-2.5 text-center transition-all cursor-pointer ${
                    active
                      ? 'border-amber-500 text-amber-400 bg-amber-500/15'
                      : 'border-white/15 bg-white/[0.04] text-neutral-200 hover:border-amber-500/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigateItem('/charter')}
              className={`rounded-xl border px-3 py-2.5 text-center transition-all cursor-pointer ${
                currentPath === '/charter'
                  ? 'border-amber-500 text-amber-400 bg-amber-500/15'
                  : 'border-white/15 bg-white/[0.04] text-neutral-200 hover:border-amber-500/60'
              }`}
            >
              CHARTER
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
