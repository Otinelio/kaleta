import { ShoppingCart, X, Trash2, Minus, Plus, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export function useCart() {
  const [cart, setCart] = useState<{item: any, qty: number}[]>(() => {
    const saved = localStorage.getItem('kaleta_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('kaleta_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeFromCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing && existing.qty > 1) {
        return prev.map(i => i.item.id === item.id ? { ...i, qty: i.qty - 1 } : i);
      }
      return prev.filter(i => i.item.id !== item.id);
    });
  };

  const deleteFromCart = (item: any) => {
    setCart(prev => prev.filter(i => i.item.id !== item.id));
  };

  const clearCart = () => setCart([]);

  return { cart, addToCart, removeFromCart, deleteFromCart, clearCart };
}

export function CartFab({ cartCount, onClick }: { cartCount: number, onClick: () => void }) {
  if (cartCount === 0) return null;

  return (
    <button onClick={onClick} style={{
      position: 'fixed', bottom: '96px', right: '16px', zIndex: 90,
      width: '56px', height: '56px', backgroundColor: 'var(--color-accent)',
      borderRadius: '28px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 8px 24px rgba(176,122,58,0.35)',
      animation: 'fadeIn 300ms ease-out'
    }}>
      <ShoppingCart size={24} />
      <div style={{
        position: 'absolute', top: '-6px', right: '-6px', width: '20px', height: '20px',
        backgroundColor: 'var(--color-accent-earth)', color: 'white', borderRadius: '10px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-sans)',
        animation: 'badgePop 300ms cubic-bezier(0.34, 1.56, 0.64, 1)'
      }} key={cartCount}>
        {cartCount}
      </div>
      <style>{`
        @keyframes badgePop {
          0% { transform: scale(1); }
          50% { transform: scale(1.4); }
          100% { transform: scale(1); }
        }
      `}</style>
    </button>
  );
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: {item: any, qty: number}[];
  onAdd: (item: any) => void;
  onRemove: (item: any) => void;
  onDelete: (item: any) => void;
  onCheckout: (note: string) => void;
}

export function CartDrawer({ open, onClose, cart, onAdd, onRemove, onDelete, onCheckout }: CartDrawerProps) {
  const [note, setNote] = useState('');
  const total = cart.reduce((acc, curr) => acc + (curr.item.price * curr.qty), 0);

  if (!open && cart.length === 0) return null;

  return (
    <>
      {open && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(23, 33, 27, 0.7)', zIndex: 100,
          opacity: 1, transition: 'opacity 350ms ease'
        }} onClick={onClose} />
      )}
      
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '420px', maxWidth: '100%',
        backgroundColor: '#1E2B22', zIndex: 101,
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 380ms cubic-bezier(0.32, 0.72, 0, 1)',
        display: 'flex', flexDirection: 'column'
      }}>
        <div style={{
          padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: '1px solid #B07A3A20'
        }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px' }}>
            Ma commande <span style={{ opacity: 0.5, fontSize: '18px' }}>({cart.length})</span>
          </h2>
          <button onClick={onClose} style={{ color: 'var(--color-text-primary)', opacity: 0.7 }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {cart.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.2, marginTop: '80px' }}>
              <ShoppingCart size={56} style={{ marginBottom: '16px' }} />
              <p style={{ fontSize: '14px' }}>Votre panier est vide</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {cart.map((cartItem) => (
                <div key={cartItem.item.id} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <img src={cartItem.item.image} alt="" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{cartItem.item.name}</div>
                    <div style={{ fontSize: '13px', color: 'var(--color-accent)' }}>{cartItem.item.price} FCFA</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#314236', borderRadius: '20px', padding: '4px' }}>
                    <button onClick={() => onRemove(cartItem.item)} style={{ padding: '4px' }}><Minus size={16} /></button>
                    <span style={{ fontFamily: 'var(--font-serif)', width: '20px', textAlign: 'center' }}>{cartItem.qty}</span>
                    <button onClick={() => onAdd(cartItem.item)} style={{ padding: '4px' }}><Plus size={16} /></button>
                  </div>
                  <button onClick={() => onDelete(cartItem.item)} style={{ color: '#DC2626', opacity: 0.8, padding: '4px' }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}

              <div style={{ marginTop: '24px' }}>
                <textarea 
                  placeholder="Instruction particulière…" 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  style={{
                    width: '100%', backgroundColor: '#314236', border: 'none', borderRadius: '8px',
                    padding: '12px', color: 'var(--color-text-primary)', fontSize: '14px',
                    resize: 'none', height: '80px', outline: 'none'
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: '24px', borderTop: '1px solid #B07A3A20', backgroundColor: '#1A241C' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ fontSize: '16px', fontWeight: 600 }}>Sous-total</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-accent)' }}>{total} FCFA</span>
            </div>
            <button onClick={() => {
              onCheckout(note);
              onClose();
            }} style={{
              width: '100%', backgroundColor: '#25D366', color: 'white', padding: '16px',
              borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '8px', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase'
            }}>
              <MessageCircle size={20} />
              Commander sur WhatsApp
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cart-drawer-mobile {
            top: auto !important;
            height: 85vh;
            border-top-left-radius: 20px;
            border-top-right-radius: 20px;
            transform: ${open ? 'translateY(0)' : 'translateY(100%)'} !important;
          }
        }
      `}</style>
    </>
  );
}
