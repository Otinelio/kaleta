import { Link } from 'react-router-dom';
import { MapPin, Clock, Camera, Video, MessageCircle } from 'lucide-react';
import { getRestaurantData } from '../utils/data';

export default function Footer() {
  const data = getRestaurantData();

  return (
    <footer style={{
      backgroundColor: '#0D1410',
      color: 'var(--color-text-primary)',
      padding: '80px 40px 40px',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '48px', marginBottom: '64px'
      }}>
        {/* Colonne 1 */}
        <div>
          <h2 style={{
            fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 700,
            letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px'
          }}>
            {data.name}
          </h2>
          <p style={{
            fontFamily: 'var(--font-serif)', fontSize: '18px', fontStyle: 'italic',
            opacity: 0.8, marginBottom: '24px', color: 'var(--color-accent)'
          }}>
            {data.tagline}
          </p>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', opacity: 0.8 }}>
            <MapPin size={16} style={{ flexShrink: 0, marginTop: '4px' }} />
            <span style={{ fontSize: '14px' }}>{data.address}</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', opacity: 0.8 }}>
            <Clock size={16} style={{ flexShrink: 0, marginTop: '4px' }} />
            <span style={{ fontSize: '14px' }}>Ouvert du Mardi au Dimanche<br />19:00 - Minuit</span>
          </div>
        </div>

        {/* Colonne 2 */}
        <div>
          <h3 style={{
            fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', marginBottom: '24px', opacity: 0.5
          }}>Navigation</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['Menu', 'Histoire', 'Galerie', 'Contact'].map(item => (
              <li key={item}>
                <Link to={`/${item.toLowerCase()}`} style={{
                  fontSize: '14px', opacity: 0.85, transition: 'color 300ms ease'
                }} className="footer-link">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne 3 */}
        <div>
          <h3 style={{
            fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', marginBottom: '24px', opacity: 0.5
          }}>Nous suivre</h3>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href={data.instagram} target="_blank" rel="noopener noreferrer" className="social-icon">
              <Camera size={20} strokeWidth={1.5} />
            </a>
            <a href={data.tiktok} target="_blank" rel="noopener noreferrer" className="social-icon">
              <Video size={20} strokeWidth={1.5} />
            </a>
            <a href={`https://wa.me/${data.whatsapp}`} target="_blank" rel="noopener noreferrer" className="social-icon" style={{ color: '#25D366' }}>
              <MessageCircle size={20} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        borderTop: '1px solid #B07A3A40', paddingTop: '32px',
        textAlign: 'center'
      }}>
        <p style={{ fontSize: '11px', opacity: 0.35 }}>
          © {new Date().getFullYear()} {data.name}. Tous droits réservés.
        </p>
      </div>

      <style>
        {`
          .footer-link:hover { color: var(--color-accent) !important; opacity: 1 !important; }
          .social-icon { opacity: 0.8; transition: all 300ms ease; display: inline-block; }
          .social-icon:hover { color: var(--color-accent); opacity: 1; transform: translateY(-2px); }
        `}
      </style>
    </footer>
  );
}
