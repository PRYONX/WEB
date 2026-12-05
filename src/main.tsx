import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './AppShell.tsx'
import './styles/index.css'

const container = document.getElementById('root')!

// Prerendered HTML exists in production builds; hydrate it for instant paint.
// In dev (no prerendered markup) fall back to a fresh client render.
if (container.hasChildNodes()) {
  hydrateRoot(
    container,
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
} else {
  import('react-dom/client').then(({ createRoot }) => {
    createRoot(container).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
}
