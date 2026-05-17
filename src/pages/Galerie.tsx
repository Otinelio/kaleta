import { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';

const images = [
  { id: 1, url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800', category: 'Ambiance' },
  { id: 2, url: 'https://images.unsplash.com/photo-1544025162-8315ea07f440?auto=format&fit=crop&q=80&w=800', category: 'Plats' },
  { id: 3, url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800', category: 'Plats' },
  { id: 4, url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800', category: 'Ambiance' },
  { id: 5, url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800', category: 'Équipe' },
  { id: 6, url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800', category: 'Plats' }
];

export default function Galerie() {
  const [filter, setFilter] = useState('Tous');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const categories = ['Tous', 'Ambiance', 'Plats', 'Équipe', 'Événements'];
  const filtered = filter === 'Tous' ? images : images.filter(i => i.category === filter);

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)', minHeight: '100vh', paddingTop: '100px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '48px', textAlign: 'center', marginBottom: '40px' }}>L'univers Kaleta</h1>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '48px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} style={{
              padding: '8px 24px', borderRadius: '24px', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em',
              textTransform: 'uppercase', transition: 'all 300ms ease',
              backgroundColor: filter === cat ? 'var(--color-accent)' : '#314236',
              color: filter === cat ? '#17211B' : 'var(--color-text-primary)'
            }}>{cat}</button>
          ))}
        </div>

        <div style={{ columnCount: 3, columnGap: '24px' }} className="masonry-grid">
          {filtered.map(img => (
            <div key={img.id} className="gallery-item reveal-element" style={{ marginBottom: '24px', position: 'relative', overflow: 'hidden', borderRadius: '12px', cursor: 'pointer' }} onClick={() => setLightbox(img.url)}>
              <img src={img.url} alt="" style={{ width: '100%', display: 'block', transition: 'transform 400ms ease' }} className="cinematic-image" />
              <div className="overlay" style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(23, 33, 27, 0.25)', opacity: 0, transition: 'opacity 400ms ease',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <ZoomIn size={32} color="white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000,
          backgroundColor: 'rgba(23, 33, 27, 0.97)', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={() => setLightbox(null)}>
          <button style={{ position: 'absolute', top: '24px', right: '24px', color: 'white' }} onClick={() => setLightbox(null)}>
            <X size={32} />
          </button>
          <img src={lightbox} alt="" style={{ maxWidth: '90%', maxHeight: '90vh', objectFit: 'contain' }} />
        </div>
      )}

      <style>{`
        .gallery-item:hover img { transform: scale(1.04); }
        .gallery-item:hover .overlay { opacity: 1 !important; }
        @media (max-width: 1024px) { .masonry-grid { column-count: 2 !important; } }
        @media (max-width: 640px) { .masonry-grid { column-count: 1 !important; } }
      `}</style>
    </div>
  );
}
