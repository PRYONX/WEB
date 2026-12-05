import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import { SplashScreen } from './components/layout/SplashScreen';
import { SeoSync } from './components/seo/SeoSync';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Products } from './pages/Products';
import { Solutions } from './pages/Solutions';
import { HowWeWork } from './pages/HowWeWork';
import { About } from './pages/About';
import { Team } from './pages/Team';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { NotFound } from './pages/NotFound';

// Lazy-loaded so the chat widget never blocks first paint (LCP protection)
const PryonxBot = lazy(() => import('./components/chatbot/PryonxBot'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  // Show splash only once per browsing session so repeat visitors and
  // search-engine crawlers get immediate access to page content (better LCP).
  const [showSplash, setShowSplash] = useState(() => {
    try {
      return sessionStorage.getItem('pryonx-splash-seen') !== 'true';
    } catch {
      return true;
    }
  });

  const handleSplashComplete = () => {
    setShowSplash(false);
    try {
      sessionStorage.setItem('pryonx-splash-seen', 'true');
    } catch {
      // sessionStorage unavailable (e.g. crawler) - splash won't reshow this load
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <SeoSync />
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-pryonx-cyan focus:text-pryonx-dark-bg focus:rounded-lg focus:font-medium"
      >
        Skip to content
      </a>
      <div className={`min-h-screen flex flex-col transition-opacity duration-700 ${showSplash ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Navigation />


        <main id="main-content" className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/how-we-work" element={<HowWeWork />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <Suspense fallback={null}>
          <PryonxBot />
        </Suspense>
      </div>
    </Router>
  );
}

export default App;

