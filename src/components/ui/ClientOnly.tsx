import { ReactNode, useEffect, useState } from 'react';

/**
 * Renders children on the client only, after hydration.
 *
 * Prerendering uses `renderToString`, which cannot complete React.lazy /
 * Suspense boundaries. Rendering nothing on the server (and nothing on the
 * first client render) keeps server and client markup identical, so the
 * boundary is never hydrated against half-rendered HTML.
 */
export function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? <>{children}</> : null;
}
