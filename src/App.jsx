import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';

const Products = lazy(() => import('./pages/Products.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const Quality = lazy(() => import('./pages/Quality.jsx'));
const Story = lazy(() => import('./pages/Story.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Legal = lazy(() => import('./pages/Legal.jsx'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // wait a tick so lazy pages are mounted
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 150);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Suspense fallback={<div className="page-loading">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/our-story" element={<Story />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/privacy" element={<Legal title="Privacy Policy" />} />
            <Route path="/terms" element={<Legal title="Terms and Conditions" />} />
            {/* old static URLs */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/pricing.html" element={<Navigate to="/pricing" replace />} />
            <Route path="/quality.html" element={<Navigate to="/quality" replace />} />
            <Route path="/team.html" element={<Navigate to="/our-story" replace />} />
            <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
