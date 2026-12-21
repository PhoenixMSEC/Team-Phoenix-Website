import React, { useState, useEffect } from 'react';

// Team Phoenix Homepage
import { PhoenixHomePage } from './pages/PhoenixHomePage';

// Team Phoenix Subpages
import { AboutPage } from './pages/AboutPage';
import { DivisionsPage } from './pages/DivisionsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CrewPage } from './pages/CrewPage';
import { PartnershipsPage } from './pages/PartnershipsPage';
import { MediaPage } from './pages/MediaPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PhoenixDashboardPage } from './pages/PhoenixDashboardPage';
import { CharterPage } from './pages/CharterPage';
import { OfficeBearersPage } from './pages/OfficeBearersPage';
import { OrgChartPage } from './pages/OrgChartPage';
import { PhoenixConnectPage } from './pages/PhoenixConnectPage';
import { PhoenixErpPage } from './pages/PhoenixErpPage';
import { PublicCredentialVerifyPage } from './pages/PublicCredentialVerifyPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FirstLoginProfileModal } from './components/profile/FirstLoginProfileModal';

// Shared Subpage Navigation & Footer
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Modals
import { ReactionTimeModal } from './components/modals/ReactionTimeModal';
import { PhoenixProspectusModal } from './components/modals/PhoenixProspectusModal';
import { PhoenixOrgChartModal } from './components/modals/PhoenixOrgChartModal';
import { PhoenixAssistantWidget } from './components/ai/PhoenixAssistantWidget';
import { PhoenixAuthModal } from './components/auth/PhoenixAuthModal';
import { OfflineArcadeModal } from './components/OfflineArcadeModal';

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [isFirstLoginModalOpen, setIsFirstLoginModalOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user && user.isProfileComplete === false) {
      setIsFirstLoginModalOpen(true);
    }
  }, [isAuthenticated, user?.isProfileComplete]);
  // Sync with browser URL / hash routing
  const getInitialPath = (): string => {
    const hash = window.location.hash.replace('#', '');
    if (hash && hash.startsWith('/')) return hash;
    const path = window.location.pathname;
    return path || '/';
  };

  const [currentPath, setCurrentPath] = useState<string>(getInitialPath());

  // Global Modals State
  const [isReactionModalOpen, setIsReactionModalOpen] = useState(false);
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [isOrgChartModalOpen, setIsOrgChartModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isOfflineArcadeOpen, setIsOfflineArcadeOpen] = useState(false);
  const [isAutoOffline, setIsAutoOffline] = useState(false);
  const [isNetworkOffline, setIsNetworkOffline] = useState(!navigator.onLine);

  // Network Offline Detection
  useEffect(() => {
    const handleOffline = () => {
      setIsNetworkOffline(true);
      setIsAutoOffline(true);
      setIsOfflineArcadeOpen(true);
    };

    const handleOnline = () => {
      setIsNetworkOffline(false);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  // Handle URL history state & back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && hash.startsWith('/')) {
        setCurrentPath(hash);
      } else {
        setCurrentPath(window.location.pathname || '/');
      }
    };

    window.addEventListener('popstate', handlePopState);
    const handleOpenOrgChart = () => setIsOrgChartModalOpen(true);
    window.addEventListener('phoenix-open-org-chart', handleOpenOrgChart);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('phoenix-open-org-chart', handleOpenOrgChart);
    };
  }, []);

  const navigateTo = (path: string) => {
    setCurrentPath(path);
    window.history.pushState(null, '', path === '/' ? '/' : `#${path}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic Browser Page Title
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Phoenix | Mepco Schlenk Engineering College (Autonomous), Sivakasi',
      '/about': 'About Us & Heritage | Team Phoenix',
      '/divisions': 'Engineering Divisions (Aeris, Velocis, Ignis) | Team Phoenix',
      '/projects': 'Projects & Competitions | Team Phoenix',
      '/competitions': 'Projects & Competitions | Team Phoenix',
      '/crew': 'The Crew & Leadership | Team Phoenix',
      '/partnerships': 'Partners & Patrons | Team Phoenix',
      '/sponsors': 'Partners & Patrons | Team Phoenix',
      '/media': 'Media, News & Technical Chronicles | Team Phoenix',
      '/careers': 'Recruitment & Student Careers | Team Phoenix',
      '/contact': 'Contact & Headquarters | Team Phoenix',
      '/charter': 'Official Charter V1.0 & Governance | Team Phoenix',
      '/governance': 'Official Charter V1.0 & Governance | Team Phoenix',
      '/office-bearers': '2026-2027 Office Bearers & Leadership | Team Phoenix',
      '/leadership': '2026-2027 Office Bearers & Leadership | Team Phoenix',
      '/org-chart': 'Organizational Chart | Team Phoenix',
      '/hierarchy': 'Organizational Chart | Team Phoenix',
      '/connect': 'Phoenix Connect // Email, LinkedIn & Payments Hub | Team Phoenix',
      '/phoenix-connect': 'Phoenix Connect // Email, LinkedIn & Payments Hub | Team Phoenix',
      '/verify': 'Official Digital Credential Verification Portal | Team Phoenix',
      '/dashboard': 'Pilot Command Dashboard & Telemetry Cockpit | Team Phoenix'
    };

    document.title = titles[currentPath] || 'Phoenix | Mepco Schlenk Engineering College (Autonomous), Sivakasi';
  }, [currentPath]);

  // Page Content Renderer
  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <PhoenixHomePage
            onNavigate={navigateTo}
            onOpenReactionModal={() => setIsReactionModalOpen(true)}
            onOpenBrochureModal={() => setIsBrochureModalOpen(true)}
            onOpenLoginModal={() => setIsLoginModalOpen(true)}
          />
        );

      case '/about':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar currentPath={currentPath} onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
            <div className="flex-1">
              <AboutPage onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/divisions':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar currentPath={currentPath} onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
            <div className="flex-1">
              <DivisionsPage onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/projects':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar currentPath={currentPath} onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
            <div className="flex-1">
              <ProjectsPage key="projects-builds" initialView="builds" onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/competitions':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar currentPath={currentPath} onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
            <div className="flex-1">
              <ProjectsPage key="projects-arenas" initialView="arenas" onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/crew':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar currentPath={currentPath} onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
            <div className="flex-1">
              <CrewPage
                onNavigate={navigateTo}
                onOpenProspectus={() => setIsBrochureModalOpen(true)}
                onOpenOrgChart={() => setIsOrgChartModalOpen(true)}
              />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/partnerships':
      case '/sponsors':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar 
              currentPath={currentPath} 
              onNavigate={navigateTo} 
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
              onOpenLoginModal={() => setIsLoginModalOpen(true)} 
            />
            <div className="flex-1">
              <PartnershipsPage onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/media':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar 
              currentPath={currentPath} 
              onNavigate={navigateTo} 
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
              onOpenLoginModal={() => setIsLoginModalOpen(true)} 
            />
            <div className="flex-1">
              <MediaPage 
                onNavigate={navigateTo} 
                onOpenProspectus={() => setIsBrochureModalOpen(true)}
                onOpenLoginModal={() => setIsLoginModalOpen(true)} 
              />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/charter':
      case '/governance':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar 
              currentPath={currentPath} 
              onNavigate={navigateTo} 
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
              onOpenLoginModal={() => setIsLoginModalOpen(true)} 
            />
            <div className="flex-1">
              <CharterPage 
                onNavigate={navigateTo} 
                onOpenProspectus={() => setIsBrochureModalOpen(true)} 
                onOpenOrgChart={() => setIsOrgChartModalOpen(true)}
              />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/office-bearers':
      case '/leadership':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar 
              currentPath={currentPath} 
              onNavigate={navigateTo} 
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
              onOpenLoginModal={() => setIsLoginModalOpen(true)} 
            />
            <div className="flex-1">
              <OfficeBearersPage 
                onNavigate={navigateTo} 
                onOpenProspectus={() => setIsBrochureModalOpen(true)} 
              />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/org-chart':
      case '/hierarchy':
        return (
          <div className="flex flex-col min-h-screen bg-[#050609]">
            <Navbar
              currentPath={currentPath}
              onNavigate={navigateTo}
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
              onOpenLoginModal={() => setIsLoginModalOpen(true)}
            />
            <div className="flex-1">
              <OrgChartPage onNavigate={navigateTo} />
            </div>
            <Footer
              onNavigate={navigateTo}
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
            />
          </div>
        );

      case '/careers':
        return (
          <div className="flex flex-col min-h-screen bg-phoenix-charcoal">
            <Navbar currentPath={currentPath} onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
            <div className="flex-1">
              <CareersPage onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/contact':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar currentPath={currentPath} onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
            <div className="flex-1">
              <MediaPage
                key="media-contact"
                focusContact
                onNavigate={navigateTo}
                onOpenProspectus={() => setIsBrochureModalOpen(true)}
                onOpenLoginModal={() => setIsLoginModalOpen(true)}
              />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      case '/dashboard':
      case '/erp':
      case '/workspace':
        return (
          <PhoenixErpPage 
            initialModule="overview" 
            onNavigate={navigateTo} 
            onOpenProspectus={() => setIsBrochureModalOpen(true)}
            onOpenLoginModal={() => setIsLoginModalOpen(true)}
          />
        );

      case '/connect':
      case '/phoenix-connect':
        return (
          <div className="flex flex-col min-h-screen bg-black">
            <Navbar 
              currentPath={currentPath} 
              onNavigate={navigateTo} 
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
              onOpenLoginModal={() => setIsLoginModalOpen(true)} 
            />
            <div className="flex-1">
              <PhoenixConnectPage 
                onNavigate={navigateTo} 
                onOpenProspectus={() => setIsBrochureModalOpen(true)} 
              />
            </div>
            <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
          </div>
        );

      default:
        if (currentPath.startsWith('/erp') || currentPath.startsWith('/dashboard') || currentPath.startsWith('/workspace')) {
          const cleanPath = currentPath.replace(/^\/(erp|dashboard|workspace)\/?/, '').trim();
          const subMod = cleanPath.split('/')[0] as any;
          return (
            <PhoenixErpPage 
              initialModule={subMod || 'overview'} 
              onNavigate={navigateTo} 
              onOpenProspectus={() => setIsBrochureModalOpen(true)}
              onOpenLoginModal={() => setIsLoginModalOpen(true)}
            />
          );
        }

        if (currentPath.startsWith('/verify')) {
          const credId = currentPath.replace('/verify/', '').replace('/verify', '').trim();
          return (
            <div className="flex flex-col min-h-screen bg-black">
              <Navbar 
                currentPath={currentPath} 
                onNavigate={navigateTo} 
                onOpenProspectus={() => setIsBrochureModalOpen(true)}
                onOpenLoginModal={() => setIsLoginModalOpen(true)} 
              />
              <div className="flex-1">
                <PublicCredentialVerifyPage 
                  onNavigate={navigateTo} 
                  credentialIdParam={credId || undefined} 
                />
              </div>
              <Footer onNavigate={navigateTo} onOpenProspectus={() => setIsBrochureModalOpen(true)} />
            </div>
          );
        }

        return (
          <PhoenixHomePage
            onNavigate={navigateTo}
            onOpenReactionModal={() => setIsReactionModalOpen(true)}
            onOpenBrochureModal={() => setIsBrochureModalOpen(true)}
            onOpenLoginModal={() => setIsLoginModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#f7f6f2] selection:bg-[#f97316] selection:text-white">
      {renderPage()}

      {/* Global Modals */}
      <ReactionTimeModal
        isOpen={isReactionModalOpen}
        onClose={() => setIsReactionModalOpen(false)}
      />

      <PhoenixProspectusModal
        isOpen={isBrochureModalOpen}
        onClose={() => setIsBrochureModalOpen(false)}
      />

      <PhoenixOrgChartModal
        isOpen={isOrgChartModalOpen}
        onClose={() => setIsOrgChartModalOpen(false)}
        onNavigate={navigateTo}
      />

      <PhoenixAssistantWidget
        onNavigate={navigateTo}
        onOpenOrgChart={() => setIsOrgChartModalOpen(true)}
        isHome={currentPath === '/'}
      />

      <PhoenixAuthModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onNavigateToDashboard={() => navigateTo('/dashboard')}
      />

      <OfflineArcadeModal
        isOpen={isOfflineArcadeOpen}
        onClose={() => setIsOfflineArcadeOpen(false)}
        isAutoTriggeredByOffline={isAutoOffline}
      />

      {/* First-Login Profile Completion Wizard */}
      {isAuthenticated && user && user.isProfileComplete === false && (
        <FirstLoginProfileModal
          isOpen={isFirstLoginModalOpen}
          onClose={() => setIsFirstLoginModalOpen(false)}
          onComplete={() => setIsFirstLoginModalOpen(false)}
        />
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
