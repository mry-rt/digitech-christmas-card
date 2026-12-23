import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ChristmasCardPage from './pages/ChristmasCardPage';
import './styles/tokens.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChristmasCardPage />
  </StrictMode>,
);
