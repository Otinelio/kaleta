import { useState } from 'react';
import { getRestaurantData } from '../utils/data';
import { MenuItemCard } from '../components/MenuItemCard';
import { CartFab, CartDrawer, useCart } from '../components/Cart';

export default function Menu() {
  const data = getRestaurantData();
  const [activeCategory, setActiveCategory] = useState(data.categories[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { cart, addToCart, removeFromCart, deleteFromCart } = useCart();

  const handleCheckout = (note: string) => {
    const itemsText = cart.map(i => `${i.qty}x ${i.item.name}`).join('\n');
    const total = cart.reduce((acc, curr) => acc + (curr.item.price * curr.qty), 0);
    const message = `Commande KALETA :\n${itemsText}\n\nTotal : ${total} FCFA\n${note ? '\nNote : ' + note : ''}`;
    window.open(`https://wa.me/${data.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const cartCount = cart.reduce((acc, curr) => acc + curr.qty, 0);

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)', minHeight: '100vh', paddingBottom: '100px' }}>
      {/* Hero mini */}
      <section style={{
        position: 'relative', height: '40vh', width: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=2000)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'contrast(1.08) saturate(0.82) brightness(0.96)',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: '#17211B', opacity: 0.6, zIndex: 1
        }} />
        <h1 style={{
          position: 'relative', zIndex: 2, fontFamily: 'var(--font-serif)',
          fontSize: '56px', color: 'var(--color-text-primary)'
        }}>Le menu</h1>
      </section>

      {/* Category Nav */}
      <div style={{
        position: 'sticky', top: '80px', zIndex: 80,
        backgroundColor: 'var(--color-bg-primary)',
        borderBottom: '1px solid #B07A3A20',
        padding: '16px 20px', overflowX: 'auto',
        whiteSpace: 'nowrap', display: 'flex', gap: '12px'
      }} className="hide-scrollbar">
        {data.categories.map((cat: string) => (
          <button key={cat} onClick={() => {
            setActiveCategory(cat);
            const el = document.getElementById(`cat-${cat}`);
            if (el) {
              const y = el.getBoundingClientRect().top + window.scrollY - 150;
              window.scrollTo({ top: y, behavior: 'smooth' });
            }
          }} style={{
            padding: '8px 24px', borderRadius: '24px',
            fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em',
            textTransform: 'uppercase', transition: 'all 300ms ease',
            backgroundColor: activeCategory === cat ? 'var(--color-accent)' : '#314236',
            color: activeCategory === cat ? '#17211B' : 'var(--color-text-primary)'
          }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        {data.categories.map((cat: string) => {
          const items = data.items.filter((i: any) => i.category === cat);
          if (items.length === 0) return null;

          return (
            <div key={cat} id={`cat-${cat}`} style={{ marginBottom: '64px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px'
              }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: '#D8C9AF' }}>{cat}</h2>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#B07A3A20' }} />
              </div>

              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px'
              }}>
                {items.map((item: any) => {
                  const cartItem = cart.find(i => i.item.id === item.id);
                  const qty = cartItem ? cartItem.qty : 0;
                  return (
                    <MenuItemCard 
                      key={item.id} 
                      item={item} 
                      cartQty={qty}
                      onAdd={() => addToCart(item)}
                      onRemove={() => removeFromCart(item)}
                    />
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      <CartFab cartCount={cartCount} onClick={() => setDrawerOpen(true)} />
      
      <CartDrawer 
        open={drawerOpen} 
        onClose={() => setDrawerOpen(false)}
        cart={cart}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onDelete={deleteFromCart}
        onCheckout={handleCheckout}
      />

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @media (max-width: 768px) {
          .hide-scrollbar {
            top: 0px !important;
          }
        }
      `}</style>
    </div>
  );
}
