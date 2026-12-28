import React from 'react';
import { createRoot } from 'react-dom/client';
import { setupIonicReact } from '@ionic/react';

/* Minimal Ionic core CSS only — preserves our editorial Tailwind & custom styles */
import '@ionic/react/css/core.css';

import './index.css';
import App from './App';

setupIonicReact({
  mode: 'md',
  animated: true,
});

const rootEl = document.getElementById('root');
createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
