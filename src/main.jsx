/**
 * Application Entry Point
 *
 * Mounts the React application to the DOM. Imports global styles
 * (CSS variables, reset, typography) before rendering the App component
 * inside React StrictMode for development warnings and best practices.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
