import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RouterApp from './router/RouterApp.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <RouterApp />
    </ThemeProvider>
  </StrictMode>,
)
