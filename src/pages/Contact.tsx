import { MapPin, Clock, Phone, MessageCircle, Camera, Video } from 'lucide-react';
import { getRestaurantData } from '../utils/data';

export default function Contact() {
  const data = getRestaurantData();

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)', minHeight: '100vh', paddingTop: '120px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', gap: '64px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: '1 1 400px' }} className="reveal-element">
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '48px', marginBottom: '16px' }}>Nous trouver</h1>
          <p style={{ opacity: 0.8, marginBottom: '48px', fontSize: '16px' }}>{data.tagline}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '24px', backgroundColor: '#314236', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <MapPin size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6, marginBottom: '4px' }}>Adresse</h3>
                <p>{data.address}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '24px', backgroundColor: '#314236', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <Clock size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6, marginBottom: '4px' }}>Horaires</h3>
                <table style={{ width: '100%', fontSize: '14px' }}>
                  <tbody>
                    {Object.entries(data.hours).map(([day, hours]: any) => (
                      <tr key={day}>
                        <td style={{ paddingRight: '24px', paddingBottom: '4px', opacity: 0.8 }}>{day}</td>
                        <td style={{ paddingBottom: '4px', fontWeight: 600 }}>{hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '24px', backgroundColor: '#314236', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <Phone size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6, marginBottom: '4px' }}>Téléphone & WhatsApp</h3>
                <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {data.whatsapp}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <a href={data.instagram} target="_blank" rel="noopener noreferrer" style={{ width: '48px', height: '48px', borderRadius: '24px', backgroundColor: '#314236', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)', transition: 'all 300ms ease' }} className="social-icon">
                <Camera size={20} />
              </a>
              <a href={data.tiktok} target="_blank" rel="noopener noreferrer" style={{ width: '48px', height: '48px', borderRadius: '24px', backgroundColor: '#314236', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)', transition: 'all 300ms ease' }} className="social-icon">
                <Video size={20} />
              </a>
            </div>
          </div>

          <button style={{
            marginTop: '48px', width: '100%', backgroundColor: '#25D366', color: 'white', padding: '16px',
            borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '12px', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em'
          }} onClick={() => window.open(`https://wa.me/${data.whatsapp}`, '_blank')}>
            <MessageCircle size={20} />
            Nous écrire sur WhatsApp
          </button>
        </div>

        <div style={{ flex: '1 1 500px', minHeight: '400px', backgroundColor: '#1E2B22', borderRadius: '16px', overflow: 'hidden' }} className="reveal-element">
          {/* Iframe Maps avec filtre CSS pour correspondre à la charte graphique sombre */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15873.746011403063!2d1.218525!3d6.128741!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1e21b069d3f%3A0xcda8d085df7c7e5a!2sLom%C3%A9%2C%20Togo!5e0!3m2!1sen!2s!4v1715891392683!5m2!1sen!2s" 
            width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.1) saturate(0.8)' }} 
            allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <style>{`
        .social-icon:hover { background-color: var(--color-accent) !important; color: white !important; transform: translateY(-4px); }
      `}</style>
    </div>
  );
}
