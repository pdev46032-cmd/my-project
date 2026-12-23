import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SchemeModal } from './components/SchemeModal';
import { ToastContainer } from './components/ToastContainer';

import { DashboardPage } from './pages/DashboardPage';
import { VoiceAssistantPage } from './pages/VoiceAssistantPage';
import { LanguagePage } from './pages/LanguagePage';
import { SchemeFinderPage } from './pages/SchemeFinderPage';
import { EligibilityPage } from './pages/EligibilityPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { SchemesPage } from './pages/SchemesPage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';

function AppShell() {
  const { activePage, t } = useApp();

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'voice':
        return <VoiceAssistantPage />;
      case 'language':
        return <LanguagePage />;
      case 'finder':
        return <SchemeFinderPage />;
      case 'eligibility':
        return <EligibilityPage />;
      case 'documents':
        return <DocumentsPage />;
      case 'schemes':
        return <SchemesPage />;
      case 'history':
        return <HistoryPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <>
      <div className="tricolor-ribbon" aria-hidden="true" />
      <div className="app-shell">
        <Sidebar />
        <div className="main-area">
          <Header />
          <main key={activePage} className="page-content">
            {renderPage()}
          </main>
          <footer className="app-footer">
            <span>{t.common.footerText}</span>
            <span className="badge badge-navy">{t.common.demoBadge}</span>
          </footer>
        </div>
      </div>
      <SchemeModal />
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
