import { useState, useEffect } from 'react';
import { getRestaurantData } from '../utils/data';
import { MenuItemCard } from '../components/MenuItemCard';
import { CartFab, CartDrawer, useCart } from '../components/Cart';
import { Hash, Clock, ChefHat, BellRing, CheckCircle } from 'lucide-react';

function TableModal({ onConfirm }: { onConfirm: (num: string) => void }) {
  const [val, setVal] = useState('');

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000,
      backgroundColor: '#17211B', display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        backgroundColor: '#1E2B22', padding: '40px', borderRadius: '16px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6)', textAlign: 'center', width: '90%', maxWidth: '400px',
        animation: 'fadeIn 300ms ease-out'
      }}>
        <Hash size={48} color="#B07A3A" style={{ margin: '0 auto 24px' }} />
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: '#D8C9AF', marginBottom: '8px' }}>
          Votre numéro de table ?
        </h2>
        <p style={{ fontSize: '14px', color: '#D8C9AF', opacity: 0.6, marginBottom: '32px' }}>
          Entrez le numéro indiqué sur votre table
        </p>
        <input 
          type="text" 
          placeholder="ex : 12" 
          value={val}
          onChange={e => setVal(e.target.value)}
          style={{
            width: '100%', height: '56px', backgroundColor: '#314236', border: '1px solid #B07A3A40',
            borderRadius: '8px', fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'white',
            textAlign: 'center', marginBottom: '24px', outline: 'none'
          }}
        />
        <button 
          onClick={() => val.trim() && onConfirm(val.trim())}
          disabled={!val.trim()}
          style={{
            width: '100%', height: '52px', backgroundColor: val.trim() ? '#B07A3A' : '#314236',
            color: val.trim() ? 'white' : '#666', borderRadius: '8px',
            fontSize: '13px', fontWeight: 600, textTransform: 'uppercase'
          }}
        >
          Confirmer
        </button>
      </div>
    </div>
  );
}

function OrderStatus({ orderId }: { orderId: string }) {
  const [status, setStatus] = useState<string>('pending');

  useEffect(() => {
    const check = () => {
      const orders = JSON.parse(localStorage.getItem('kaleta_orders') || '[]');
      const o = orders.find((o: any) => o.id === orderId);
      if (o) setStatus(o.status);
    };
    check();
    const interval = setInterval(check, 3000);
    return () => clearInterval(interval);
  }, [orderId]);

  const config: any = {
    pending: { icon: Clock, text: 'En attente de la cuisine…', color: 'rgba(216, 201, 175, 0.5)' },
    preparing: { icon: ChefHat, text: 'En préparation — patience !', color: '#B07A3A' },
    ready: { icon: BellRing, text: 'Votre commande est prête !', color: '#25D366' },
    served: { icon: CheckCircle, text: 'Commande servie · Bon appétit !', color: '#25D366' }
  };

  const current = config[status] || config.pending;
  const Icon = current.icon;

  return (
    <div style={{
      backgroundColor: '#1E2B22', borderRadius: '12px', padding: '16px', margin: '16px',
      display: 'flex', alignItems: 'center', gap: '16px',
      boxShadow: status === 'ready' ? '0 0 0 4px rgba(37, 211, 102, 0.2)' : 'none',
      transition: 'all 300ms ease'
    }}>
      <div style={{ color: current.color }}>
        <Icon size={24} />
      </div>
      <div style={{ flex: 1, fontWeight: 600, fontSize: '14px', color: 'var(--color-text-primary)' }}>
        {current.text}
      </div>
      {status === 'served' && (
        <button onClick={() => {
          localStorage.removeItem('kaleta_last_order_id');
          localStorage.removeItem('tableNumber');
          window.location.reload();
        }} style={{
          padding: '8px 16px', backgroundColor: '#314236', borderRadius: '4px',
          fontSize: '12px', fontWeight: 600, textTransform: 'uppercase'
        }}>
          Nouvelle
        </button>
      )}
    </div>
  );
}

export default function MenuScan() {
  const data = getRestaurantData();
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState(data.categories[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { cart, addToCart, removeFromCart, deleteFromCart, clearCart } = useCart();
  const [lastOrderId, setLastOrderId] = useState<string | null>(localStorage.getItem('kaleta_last_order_id'));

  useEffect(() => {
    const savedTable = localStorage.getItem('tableNumber');
    if (savedTable) setTableNumber(savedTable);
  }, []);

  const handleCheckout = (note: string) => {
    const order = {
      id: "order_" + Date.now(),
      tableNumber: tableNumber,
      items: cart.map(i => ({
        name: i.item.name, qty: i.qty,
        unitPrice: i.item.price, price: i.item.price * i.qty
      })),
      note: note || "",
      total: cart.reduce((s, i) => s + i.item.price * i.qty, 0),
      status: "pending",
      timestamp: Date.now(),
      statusUpdatedAt: Date.now()
    };
    
    const orders = JSON.parse(localStorage.getItem("kaleta_orders") || "[]");
    orders.push(order);
    localStorage.setItem("kaleta_orders", JSON.stringify(orders));
    localStorage.setItem("kaleta_last_order_id", order.id);
    setLastOrderId(order.id);
    
    const itemsText = cart.map(i => `${i.qty}x ${i.item.name}`).join('\n');
    const message = `Commande KALETA — Table ${tableNumber} :\n${itemsText}\n\nTotal : ${order.total} FCFA${note ? '\n\nNote : ' + note : ''}`;
    window.open(`https://wa.me/${data.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
    
    clearCart();
    setDrawerOpen(false);
  };

  const cartCount = cart.reduce((acc, curr) => acc + curr.qty, 0);

  if (tableNumber === null) {
    return <TableModal onConfirm={val => {
      localStorage.setItem('tableNumber', val);
      setTableNumber(val);
    }} />;
  }

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)', minHeight: '100vh', paddingBottom: '100px' }}>
      {/* Category Nav */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 80,
        backgroundColor: 'var(--color-bg-primary)',
        borderBottom: '1px solid #B07A3A20',
        padding: '16px 20px', overflowX: 'auto',
        whiteSpace: 'nowrap', display: 'flex', gap: '12px'
      }} className="hide-scrollbar">
        {data.categories.map((cat: string) => (
          <button key={cat} onClick={() => {
            setActiveCategory(cat);
            const el = document.getElementById(`scan-cat-${cat}`);
            if (el) {
              const y = el.getBoundingClientRect().top + window.scrollY - 80;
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

      {lastOrderId && <OrderStatus orderId={lastOrderId} />}

      {/* Menu Grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 20px' }}>
        {data.categories.map((cat: string) => {
          const items = data.items.filter((i: any) => i.category === cat);
          if (items.length === 0) return null;

          return (
            <div key={cat} id={`scan-cat-${cat}`} style={{ marginBottom: '64px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: '#D8C9AF' }}>{cat}</h2>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#B07A3A20' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                {items.map((item: any) => {
                  const cartItem = cart.find(i => i.item.id === item.id);
                  const qty = cartItem ? cartItem.qty : 0;
                  return (
                    <MenuItemCard 
                      key={item.id} item={item} cartQty={qty}
                      onAdd={() => addToCart(item)} onRemove={() => removeFromCart(item)}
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
        open={drawerOpen} onClose={() => setDrawerOpen(false)} cart={cart}
        onAdd={addToCart} onRemove={removeFromCart} onDelete={deleteFromCart}
        onCheckout={handleCheckout}
      />
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
