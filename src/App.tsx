import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageProvider } from './i18n/LanguageContext';
import { MonoformSite } from './pages/MonoformSite';

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <MonoformSite />
      </LanguageProvider>
    </ErrorBoundary>
  );
}
