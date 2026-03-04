import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { WebProvider } from './context/web.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WebProvider>
      <App />
    </WebProvider>
  </StrictMode>,
)
