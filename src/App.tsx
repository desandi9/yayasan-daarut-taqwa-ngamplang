import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndVisionSection } from './components/AboutAndVisionSection';
import { ProgramsSection } from './components/ProgramsSection';
import { LegalitasSection } from './components/LegalitasSection';
import { DigitalAppsSection } from './components/DigitalAppsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { DeleteAccountPage } from './components/DeleteAccountPage';
import { AppPath } from './data/foundationData';
import { AppRoute, getPageSeoMeta, parseRoute } from './utils/siteLogic';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : 'home'
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO document title, canonical URL, Open Graph, and Twitter meta per route
  useEffect(() => {
    const meta = getPageSeoMeta(route);
    document.title = meta.title;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attribute, value);
      }
    };

    updateMeta('meta[name="description"]', 'content', meta.description);
    updateMeta('link[rel="canonical"]', 'href', meta.canonicalUrl);
    updateMeta('meta[property="og:url"]', 'content', meta.canonicalUrl);
    updateMeta('meta[property="og:title"]', 'content', meta.title);
    updateMeta('meta[property="og:description"]', 'content', meta.description);
    updateMeta('meta[name="twitter:title"]', 'content', meta.title);
    updateMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [route]);

  const navigateToPath = (path: AppPath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(parseRoute(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHomeSection = (sectionId: string) => {
    const scrollToTarget = () => {
      if (sectionId === 'beranda') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (route !== 'home') {
      window.history.pushState({}, '', `/#${sectionId}`);
      setRoute('home');
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollToTarget);
      });
    } else {
      window.history.replaceState({}, '', `/#${sectionId}`);
      scrollToTarget();
    }
  };

  const renderPage = () => {
    switch (route) {
      case 'privacy-piindung':
        return (
          <PrivacyPolicyPage
            appId="piindung"
            onNavigateHome={() => navigateToPath('/')}
            onNavigatePath={navigateToPath}
          />
        );
      case 'privacy-gorut':
        return (
          <PrivacyPolicyPage
            appId="gorut"
            onNavigateHome={() => navigateToPath('/')}
            onNavigatePath={navigateToPath}
          />
        );
      case 'delete-account-piindung':
        return (
          <DeleteAccountPage
            appId="piindung"
            onNavigateHome={() => navigateToPath('/')}
            onNavigatePath={navigateToPath}
          />
        );
      case 'delete-account-gorut':
        return (
          <DeleteAccountPage
            appId="gorut"
            onNavigateHome={() => navigateToPath('/')}
            onNavigatePath={navigateToPath}
          />
        );
      case 'home':
      default:
        return (
          <main className="flex-1">
            <HeroSection onNavigateSection={navigateToHomeSection} />
            <AboutAndVisionSection />
            <ProgramsSection />
            <LegalitasSection />
            <DigitalAppsSection onNavigatePath={navigateToPath} />
            <ContactSection />
          </main>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17211A]">
      <Navbar onNavigateHomeSection={navigateToHomeSection} />
      {renderPage()}
      <Footer
        onNavigateHomeSection={navigateToHomeSection}
        onNavigatePath={navigateToPath}
      />
    </div>
  );
}
