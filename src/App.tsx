import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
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
import { Security } from './pages/Security';
import { Terms } from './pages/Terms';
import { ProductPage } from './components/ProductPage';
import { ClientOnly } from './components/ui/ClientOnly';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { CursorGlow } from './components/motion/CursorGlow';
import { useParams } from 'react-router-dom';

function ProductRoute() {
  const { productId } = useParams<{ productId: string }>();
  return <ProductPage productId={productId ?? ''} />;
}

// Lazy-loaded so the chat widget never blocks first paint (LCP protection)
const PryonxBot = lazy(() => import('./components/chatbot/PryonxBot'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * Everything inside the Router. Rendered by BrowserRouter on the client and
 * by StaticRouter during prerendering.
 */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <SeoSync />
      <ScrollProgress />
      <CursorGlow />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-pryonx-cyan focus:text-pryonx-dark-bg focus:rounded-lg focus:font-medium"
      >
        Skip to content
      </a>
      <div className="min-h-screen flex flex-col">
        <Navigation />


        <main id="main-content" className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:productId" element={<ProductRoute />} />
            <Route path="/security" element={<Security />} />
            <Route path="/terms" element={<Terms />} />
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
        <ClientOnly>
          <Suspense fallback={null}>
            <PryonxBot />
          </Suspense>
        </ClientOnly>
      </div>
    </>
  );
}
