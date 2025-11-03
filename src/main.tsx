import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import '@fortawesome/fontawesome-free/css/all.min.css';
import ToDo from './components/to-do-list';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToDo />
  </StrictMode>,
)
