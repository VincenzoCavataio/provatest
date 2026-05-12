import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Drawer from './Components/Drawer/Drawer.tsx'
import './Style/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Drawer />
  </StrictMode>,
)
