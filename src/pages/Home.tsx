import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Plus, MessageCircle } from 'lucide-react';
import { getRestaurantData } from '../utils/data';
import { useNavigate } from 'react-router-dom';

function useIntersectionObserver() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function SectionStorytelling() {
  const chapters = [
    {
      title: "Le rêve",
      quote: "Tout le monde me disait que c'était impossible. Je savais que c'était nécessaire.",
      text: "L'histoire de Chic Grossiste. L'idée qui germait, la vision d'un restaurant qui célèbre l'Afrique sans clichés.",
      img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
      layout: 'left'
    },
    {
      title: "Le masque",
      quote: "« Kaleta signifie masque. Et derrière chaque masque, se cache une histoire vraie. »",
      text: "Le masque comme symbole culturel profond de la tradition togolaise. Une invitation à découvrir ce qui se cache derrière l'apparence.",
      layout: 'center'
    }
  ];

  return (
    <section style={{ padding: '120px 20px', backgroundColor: 'var(--color-bg-primary)' }}>
      {chapters.map((chap, i) => {
        const { ref, isVisible } = useIntersectionObserver();
        return (
          <div ref={ref} key={i} style={{
            maxWidth: '1200px', margin: '0 auto 120px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
            transition: 'opacity 800ms ease, transform 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            display: 'flex',
            flexDirection: chap.layout === 'center' ? 'column' : 'row',
            alignItems: 'center',
            gap: '48px',
            textAlign: chap.layout === 'center' ? 'center' : 'left'
          }}>
            <div style={{ flex: 1, position: 'relative', paddingLeft: chap.layout === 'center' ? 0 : '32px' }}>
              {chap.layout !== 'center' && (
                <div style={{
                  position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px',
                  backgroundColor: 'var(--color-accent)',
                  transformOrigin: 'top',
                  transform: isVisible ? 'scaleY(1)' : 'scaleY(0)',
                  transition: 'transform 400ms ease 400ms'
                }} />
              )}
              <h3 style={{
                fontFamily: 'var(--font-serif)', fontSize: '28px', color: 'var(--color-accent)',
                fontStyle: 'italic', marginBottom: '24px'
              }}>{chap.quote}</h3>
              <p style={{ opacity: 0.85, fontSize: '16px' }}>{chap.text}</p>
              {chap.layout === 'center' && (
                <div style={{ width: '80px', height: '1px', backgroundColor: 'var(--color-accent)', margin: '32px auto 0' }} />
              )}
            </div>
            {chap.img && (
              <div style={{ flex: 1 }}>
                <img src={chap.img} alt={chap.title} className="cinematic-image" style={{ borderRadius: '12px' }} />
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const data = getRestaurantData();
  const popularItems = data.items.filter((i: any) => i.popular && i.available);

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* Hero */}
      <section style={{
        position: 'relative', height: '100vh', width: '100%',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=2000)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          filter: 'contrast(1.08) saturate(0.82) brightness(0.96)',
          zIndex: 0
        }} className="fade-in" />
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to top, #17211B 0%, #17211B60 40%, transparent 70%), rgba(23, 33, 27, 0.55)',
          zIndex: 1
        }} />

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '20px' }}>
          <p className="reveal-element" style={{
            fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '28px',
            color: 'var(--color-accent)', marginBottom: '16px', animationDelay: '800ms'
          }}>Derrière le masque…</p>
          
          <h1 className="reveal-element" style={{
            fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 'clamp(48px, 8vw, 80px)',
            color: 'var(--color-text-primary)', letterSpacing: '0.05em', marginBottom: '16px',
            animationDelay: '2200ms'
          }}>KALETA</h1>
          
          <p className="reveal-element" style={{
            fontSize: '14px', letterSpacing: '0.12em', textTransform: 'uppercase',
            opacity: 0.6, marginBottom: '48px', animationDelay: '3000ms'
          }}>Restaurant · Lomé, Togo</p>
          
          <div className="reveal-element" style={{
            display: 'flex', gap: '16px', justifyContent: 'center', animationDelay: '3400ms',
            flexWrap: 'wrap'
          }}>
            <button className="btn-bronze" onClick={() => navigate('/menu')} style={{
              padding: '16px 40px', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em',
              textTransform: 'uppercase', borderRadius: '4px'
            }}>Explorer le menu</button>
            <button onClick={() => navigate('/histoire')} style={{
              padding: '16px 40px', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em',
              textTransform: 'uppercase', borderRadius: '4px', border: '1px solid rgba(216, 201, 175, 0.4)',
              transition: 'background-color 300ms ease'
            }} onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(216, 201, 175, 0.1)'}
               onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
              Notre histoire
            </button>
          </div>
        </div>

        <div style={{
          position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 2, color: 'var(--color-accent)', opacity: 0.7
        }}>
          <ChevronDown size={32} className="bounce" />
        </div>
        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(8px); }
          }
          .bounce { animation: bounce 1.8s ease-in-out infinite; }
        `}</style>
      </section>

      <SectionStorytelling />

      {/* Incontournables */}
      <section style={{ padding: '80px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '40px', marginBottom: '48px', textAlign: 'center' }}>Nos signatures</h2>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px'
          }}>
            {popularItems.map((item: any) => (
              <div key={item.id} className="menu-card" style={{
                backgroundColor: '#1E2B22', borderRadius: '14px', overflow: 'hidden',
                transition: 'transform 350ms ease, box-shadow 350ms ease'
              }}>
                <img src={item.image} alt={item.name} className="cinematic-image" style={{ width: '100%', aspectRatio: '4/3' }} />
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 600 }}>{item.name}</h3>
                  </div>
                  <p style={{ fontSize: '13px', opacity: 0.7, marginBottom: '16px', minHeight: '40px' }}>{item.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-accent)' }}>{item.price} FCFA</span>
                    <button style={{
                      width: '36px', height: '36px', borderRadius: '18px', backgroundColor: 'var(--color-accent)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                      transition: 'transform 200ms ease'
                    }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                       onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <style>{`
            .menu-card:hover {
              transform: translateY(-4px);
              box-shadow: 0 16px 40px rgba(176,122,58,0.12);
            }
          `}</style>
        </div>
      </section>
      
      {/* Réservation rapide */}
      <section style={{
        background: 'linear-gradient(to bottom, #17211B, #1E2B22)',
        padding: '100px 20px', textAlign: 'center'
      }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '40px', marginBottom: '40px' }}>Réservez votre table</h2>
        <div style={{
          maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px'
        }}>
          <button style={{
            backgroundColor: '#25D366', color: 'white', padding: '16px', borderRadius: '4px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
            fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em'
          }} onClick={() => window.open(`https://wa.me/${data.whatsapp}?text=Je souhaite réserver une table.`, '_blank')}>
            <MessageCircle size={20} />
            Nous écrire sur WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
}
