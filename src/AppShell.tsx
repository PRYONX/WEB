import { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppRoutes } from './App';
import { SplashScreen } from './components/layout/SplashScreen';
import { ClientOnly } from './components/ui/ClientOnly';

function SplashGate({ onDone }: { onDone: () => void }) {
  // Show splash only once per browsing session so repeat visitors get
  // straight to content; crawlers/SSR never render it (ClientOnly).
  const [seen] = useState(() => {
    try {
      return sessionStorage.getItem('pryonx-splash-seen') === 'true';
    } catch {
      return true;
    }
  });
  return seen ? null : <SplashScreen onComplete={onDone} />;
}

function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ClientOnly>
          {!splashDone && <SplashGate onDone={() => setSplashDone(true)} />}
        </ClientOnly>
        <AppRoutes />
      </Router>
    </MotionConfig>
  );
}

export default App;
