import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@gcds-core/components-react/gcds.css';
import '@gcds-core/css-shortcuts/dist/gcds-css-shortcuts.min.css';
import App from './App.jsx';
import { DemoApplicationProvider } from './context/DemoApplicationContext.jsx';
import './styles.css';

document.documentElement.lang =
  new URLSearchParams(window.location.search).get('lang') === 'fr' ? 'fr' : 'en';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <DemoApplicationProvider>
        <App />
      </DemoApplicationProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
