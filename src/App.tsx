import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [preselectedSolution, setPreselectedSolution] = useState<string | null>(null);

  const handleOpenContact = (solution?: string) => {
    if (solution) {
      setPreselectedSolution(solution);
    }
    setContactModalOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#050918] text-[#F8FAFC]">
        <Header onOpenContact={() => handleOpenContact()} />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenContact={handleOpenContact}
                preselectedSolution={preselectedSolution}
              />
            }
          />
          <Route path="/termos-de-uso" element={<TermsPage />} />
          <Route path="/aviso-de-privacidade" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />

        <ContactModal
          open={contactModalOpen}
          preselectedSolution={preselectedSolution}
          onClose={() => setContactModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
