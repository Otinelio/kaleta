import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, BookOpen, MapPin } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const desktopLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Histoire', path: '/histoire' },
    { name: 'Galerie', path: '/galerie' },
    { name: 'Contact', path: '/contact' }
  ];

  const mobileLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Menu', path: '/menu', icon: UtensilsCrossed },
    { name: 'Histoire', path: '/histoire', icon: BookOpen },
    { name: 'Contact', path: '/contact', icon: MapPin }
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: scrolled ? '#17211BF0' : 'transparent',
        transition: 'background-color 300ms ease, padding 300ms ease',
        padding: scrolled ? '16px 40px' : '24px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        backdropFilter: scrolled ? 'blur(8px)' : 'none'
      }} className="desktop-nav">
        <Link to="/" style={{
          fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '28px',
          letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-text-primary)'
        }}>
          KALETA
        </Link>
        
        <div style={{ display: 'flex', gap: '32px' }}>
          {desktopLinks.map(link => {
            const active = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} style={{
                fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: active ? 'var(--color-accent)' : 'var(--color-text-primary)',
                transition: 'color 300ms ease'
              }} className="nav-link">
                {link.name}
              </Link>
            )
          })}
        </div>

        <button className="btn-bronze" style={{
          padding: '12px 24px', fontSize: '13px', fontWeight: 600,
          letterSpacing: '0.08em', textTransform: 'uppercase',
          border: '1px solid var(--color-accent)',
          borderRadius: '4px',
          backgroundColor: 'transparent',
          color: 'var(--color-text-primary)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--color-accent)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
        }}>
          Réserver
        </button>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: '#17211B', borderTop: '1px solid #B07A3A20',
        display: 'flex', justifyContent: 'space-around', alignItems: 'center',
        padding: '12px 0', paddingBottom: 'calc(12px + env(safe-area-inset-bottom))'
      }} className="mobile-nav">
        {mobileLinks.map(link => {
          const active = location.pathname === link.path;
          const Icon = link.icon;
          return (
            <Link key={link.path} to={link.path} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: '4px',
              color: active ? 'var(--color-accent)' : 'var(--color-text-primary)',
              opacity: active ? 1 : 0.6
            }}>
              <Icon size={20} strokeWidth={1.5} />
              <span style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.05em' }}>{link.name}</span>
            </Link>
          )
        })}
      </nav>

      <style>
        {`
          .mobile-nav { display: none !important; }
          @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
            .mobile-nav { display: flex !important; }
            main { padding-bottom: 70px; }
          }
          .nav-link:hover { color: var(--color-accent) !important; }
        `}
      </style>
    </>
  );
}
