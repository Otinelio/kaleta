import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Histoire from './pages/Histoire';
import Menu from './pages/Menu';
import Galerie from './pages/Galerie';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import MenuScan from './pages/MenuScan';
import Cuisine from './pages/Cuisine';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Écran de chargement (1200ms + 400ms fade)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: '#17211B', zIndex: 9999,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center'
      }}>
        <div style={{
          fontFamily: 'var(--font-serif)', fontSize: '48px',
          letterSpacing: '0.25em', color: '#D8C9AF',
          marginBottom: '24px'
        }}>
          KALETA
        </div>
        <div style={{
          width: '200px', height: '2px', backgroundColor: '#314236',
          position: 'relative', overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, bottom: 0,
            backgroundColor: '#B07A3A',
            width: '100%',
            transformOrigin: 'left',
            animation: 'fillLine 1200ms ease-in-out forwards'
          }} />
        </div>
        <style>
          {`
            @keyframes fillLine {
              0% { transform: scaleX(0); }
              100% { transform: scaleX(1); }
            }
          `}
        </style>
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/histoire" element={<PublicLayout><Histoire /></PublicLayout>} />
        <Route path="/menu" element={<PublicLayout><Menu /></PublicLayout>} />
        <Route path="/galerie" element={<PublicLayout><Galerie /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        
        <Route path="/admin" element={<Admin />} />
        <Route path="/menu/scan" element={<MenuScan />} />
        <Route path="/cuisine" element={<Cuisine />} />
      </Routes>
    </>
  );
}

export default App;
