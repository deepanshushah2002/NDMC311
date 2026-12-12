import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { UiProvider } from './context/UiContext';
import ToolPage from './pages/ToolPage';
import PricingPage from './pages/PricingPage';
import PaymentPage from './pages/PaymentPage';

const TITLES = {
  '/': 'NDMC 311 — Complaint Pendency Intelligence',
  '/pricing': 'NDMC 311 Analytics Studio — Plans & Pricing',
  '/payment': 'Payment — NDMC 311 Analytics Studio',
};

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || TITLES['/'];
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
      <div><h1>Page not found</h1><p><Link to="/">Back to the tool</Link></p></div>
    </div>
  );
}

export default function App() {
  return (
    <UiProvider>
      <BrowserRouter>
        <RouteEffects />
        <Routes>
          <Route path="/" element={<ToolPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </UiProvider>
  );
}
