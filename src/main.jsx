import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/base.css'
import './styles/layout.css'
import './styles/top-banner.css'
import './styles/left-banner.css'
import './styles/page.css'
import './styles/table.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
