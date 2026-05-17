import { Plus, Minus } from 'lucide-react';

interface MenuItemCardProps {
  item: any;
  cartQty: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function MenuItemCard({ item, cartQty, onAdd, onRemove }: MenuItemCardProps) {
  const isAvailable = item.available;

  return (
    <div className="menu-card" style={{
      backgroundColor: '#1E2B22', borderRadius: '14px', overflow: 'hidden',
      transition: 'transform 350ms ease, box-shadow 350ms ease',
      filter: isAvailable ? 'none' : 'grayscale(0.8) opacity(0.5)',
      position: 'relative'
    }}>
      <div style={{ position: 'relative' }}>
        <img src={item.image} alt={item.name} className="cinematic-image" style={{ width: '100%', aspectRatio: '4/3' }} />
        {!isAvailable && (
          <div style={{
            position: 'absolute', top: '12px', right: '12px',
            backgroundColor: '#333', color: 'white', padding: '4px 8px',
            borderRadius: '4px', fontSize: '10px', fontWeight: 600, textTransform: 'uppercase'
          }}>
            Indisponible
          </div>
        )}
        {item.popular && isAvailable && (
          <div style={{
            position: 'absolute', top: '12px', left: '12px',
            backgroundColor: 'var(--color-accent)', color: 'white', padding: '4px 8px',
            borderRadius: '4px', fontSize: '10px', fontWeight: 600, textTransform: 'uppercase'
          }}>
            Populaire
          </div>
        )}
      </div>

      <div style={{ padding: '20px' }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>
          {item.name}
        </h3>
        <p style={{ fontSize: '13px', opacity: 0.7, marginBottom: '16px', minHeight: '40px', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {item.description}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-accent)' }}>
            {item.price} FCFA
          </span>
          
          {isAvailable && (
            cartQty > 0 ? (
              <div style={{
                display: 'flex', alignItems: 'center', backgroundColor: '#314236',
                borderRadius: '20px', padding: '4px'
              }}>
                <button onClick={onRemove} style={{ padding: '4px', color: 'white' }}>
                  <Minus size={20} />
                </button>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', width: '24px', textAlign: 'center' }}>
                  {cartQty}
                </span>
                <button onClick={onAdd} style={{ padding: '4px', color: 'white' }}>
                  <Plus size={20} />
                </button>
              </div>
            ) : (
              <button onClick={onAdd} style={{
                width: '36px', height: '36px', borderRadius: '18px', backgroundColor: 'var(--color-accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                transition: 'transform 200ms ease'
              }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                 onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                <Plus size={18} />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
