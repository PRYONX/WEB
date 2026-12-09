import { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppRoutes } from './App';
import { SplashScreen } from './components/layout/SplashScreen';
import { ClientOnly } from './components/ui/ClientOnly';

function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        {/* Plays on every full page load; client-side route changes don't
            remount App, so navigating between pages never retriggers it.
            ClientOnly keeps it out of prerendered HTML for crawlers. */}
        <ClientOnly>
          {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
        </ClientOnly>
        <AppRoutes />
      </Router>
    </MotionConfig>
  );
}

export default App;
