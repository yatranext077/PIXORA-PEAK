import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { HomePage } from './pages/HomePage';
import { FAQPage } from './pages/FAQPage';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';

export const App: React.FC = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteInitialService, setQuoteInitialService] = useState('');

  const handleOpenQuote = (service?: string) => {
    setQuoteInitialService(service || '');
    setQuoteOpen(true);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#EFE9DF] text-[#23211D]">
        <Navbar onOpenQuote={handleOpenQuote} />
        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenQuote={handleOpenQuote} />}
            />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsConditions />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
        <QuoteModal
          isOpen={quoteOpen}
          initialService={quoteInitialService}
          onClose={() => setQuoteOpen(false)}
        />
        <ScrollToTopButton />
      </div>
    </BrowserRouter>
  );
};

export default App;
