import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// #region agent log
// fetch('http://127.0.0.1:7243/ingest/ad005e69-ebf8-488d-a62d-f8a964f98e6c', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     location: 'src/main.jsx:8',
//     message: 'main.jsx createRoot about to render App',
//     runId: 'initial',
//     hypothesisId: 'H1',
//     data: {
//       hasRootEl: !!document.getElementById('root'),
//     },
//     timestamp: Date.now(),
//   }),
// }).catch(() => {});
// #endregion

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
