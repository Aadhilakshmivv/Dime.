import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Loads the Tailwind styles
import App from './App.jsx' // Loads the Dime Logic

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)