import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { StorageProvider } from './storage/StorageContext';
import { I18nProvider } from './i18n';
import { loadLanguage } from './i18n/catalog';
import './index.css';
import './styles/editor-responsive.css';
import './styles/rsip-canvas.css';

// Web Vitals 性能监控
import { onCLS, onFCP, onLCP, onTTFB, onINP } from 'web-vitals';
import type { Metric } from 'web-vitals';
import { installChunkLoadRecovery } from './utils/chunkLoadRecovery';
import { purgeCachedApiResponses } from './utils/apiResponseCache';
import { captureInitialAuthRedirect } from './utils/authRedirect';
import { startErrorReportingIfEnabled } from './utils/errorReporting';
import { fireAndForget } from './utils/fireAndForget';
import { logger } from './utils/logger';
import { toError } from './utils/errorMessage';
import { getCurrentLanguage } from './utils/runtimeI18n';
import {
  installDiagnosticErrorHandlers,
  recordWebVital,
} from './utils/diagnostics';

function reportWebVitals() {
  const logVital = (metric: Metric) => {
    if (import.meta.env.PROD) recordWebVital(metric);
    logger.debug('WEB_VITALS', metric.name, {
      value: Number(metric.value.toFixed(2)),
      rating: metric.rating,
    });
  };

  onCLS(logVital);
  onFCP(logVital);
  onLCP(logVital);
  onTTFB(logVital);
  onINP(logVital);
}

if (import.meta.env.PROD) installDiagnosticErrorHandlers();
captureInitialAuthRedirect();
reportWebVitals();
installChunkLoadRecovery();
fireAndForget(purgeCachedApiResponses(), { label: 'purge-api-cache' });
fireAndForget(startErrorReportingIfEnabled(), { label: 'error-reporting' });

function render() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <I18nProvider>
        <StorageProvider>
          <App />
        </StorageProvider>
      </I18nProvider>
    </StrictMode>,
  );
}

// Only the starting language's text is downloaded; it must be loaded before
// the first render. If its chunk fails, English is the fallback, and the app
// renders either way rather than staying blank.
loadLanguage(getCurrentLanguage())
  .catch(() => loadLanguage('en'))
  .then(render, (error: unknown) => {
    logger.error('I18N', 'Failed to load UI text', undefined, toError(error));
    render();
  });
