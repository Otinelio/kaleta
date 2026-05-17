import { useState, useEffect } from 'react';
import { LogOut, Archive, Clock, Flame, BellRing, CheckCircle, AlertCircle } from 'lucide-react';

const CUISINE_PASSWORD = "cuisine2025";

export default function Cuisine() {
  const [auth, setAuth] = useState(() => localStorage.getItem("cuisineAuth") === "true");
  const [password, setPassword] = useState('');
  const [time, setTime] = useState(new Date());
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (!auth) return;
    
    let knownIds = JSON.parse(localStorage.getItem("kaleta_orders") || "[]").map((o: any) => o.id);
    
    const checkOrders = () => {
      const current = JSON.parse(localStorage.getItem("kaleta_orders") || "[]");
      setOrders(current);
      
      const newOnes = current.filter((o: any) => !knownIds.includes(o.id));
      if (newOnes.length > 0) {
        try {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const beep = () => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain); gain.connect(ctx.destination);
            osc.type = "sine";
            osc.frequency.setValueAtTime(880, ctx.currentTime);
            osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
            osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.4);
          };
          beep(); setTimeout(beep, 250);
        } catch (e) { console.error(e); }
        knownIds = current.map((o: any) => o.id);
      }
    };

    checkOrders();
    const interval = setInterval(checkOrders, 3000);
    const clockInterval = setInterval(() => setTime(new Date()), 1000);
    return () => { clearInterval(interval); clearInterval(clockInterval); };
  }, [auth]);

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    const current = JSON.parse(localStorage.getItem("kaleta_orders") || "[]");
    const idx = current.findIndex((o: any) => o.id === orderId);
    if (idx !== -1) {
      current[idx].status = newStatus;
      current[idx].statusUpdatedAt = Date.now();
      localStorage.setItem("kaleta_orders", JSON.stringify(current));
      setOrders(current);
    }
  };

  const archiveServed = () => {
    const cutoff = Date.now() - 2 * 60 * 60 * 1000;
    const current = JSON.parse(localStorage.getItem("kaleta_orders") || "[]");
    const filtered = current.filter((o: any) => !(o.status === "served" && o.statusUpdatedAt < cutoff));
    localStorage.setItem("kaleta_orders", JSON.stringify(filtered));
    setOrders(filtered);
  };

  if (!auth) {
    return (
      <div style={{ backgroundColor: '#17211B', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <form onSubmit={e => {
          e.preventDefault();
          if (password === CUISINE_PASSWORD) {
            setAuth(true);
            localStorage.setItem("cuisineAuth", "true");
          }
        }} style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: '#D8C9AF', textAlign: 'center' }}>CUISINE</h1>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe"
            style={{ width: '100%', padding: '16px', backgroundColor: '#314236', border: '1px solid #B07A3A40', borderRadius: '4px', color: 'white', outline: 'none' }} />
          <button type="submit" style={{ backgroundColor: '#B07A3A', color: 'white', padding: '16px', borderRadius: '4px', fontWeight: 600 }}>ACCÉDER</button>
        </form>
      </div>
    );
  }

  const columns = [
    { id: 'pending', name: 'EN ATTENTE', icon: Clock, color: '#C9A84C', nextStatus: 'preparing', btnText: 'Prendre en charge', btnColor: '#B07A3A' },
    { id: 'preparing', name: 'EN PRÉPARATION', icon: Flame, color: '#E8883A', nextStatus: 'ready', btnText: 'Commande prête', btnColor: '#25D366' },
    { id: 'ready', name: 'PRÊT', icon: BellRing, color: '#25D366', nextStatus: 'served', btnText: 'Marquer servie', btnColor: '#314236' },
    { id: 'served', name: 'SERVI', icon: CheckCircle, color: '#555', nextStatus: null, btnText: '', btnColor: '' }
  ];

  const activeCount = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;

  return (
    <div style={{ backgroundColor: '#0A0804', minHeight: '100vh', color: '#D8C9AF' }}>
      <header style={{
        height: '56px', backgroundColor: '#1A1208', borderBottom: '1px solid #B07A3A30',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px',
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100
      }}>
        <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.15em' }}>CUISINE</div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: '#B07A3A', fontVariantNumeric: 'tabular-nums' }}>
          {time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ backgroundColor: '#DC2626', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 700 }}>
            {activeCount} active(s)
          </div>
          <button onClick={archiveServed} style={{ color: '#D8C9AF', opacity: 0.7 }}><Archive size={18} /></button>
          <button onClick={() => { setAuth(false); localStorage.removeItem("cuisineAuth"); }} style={{ color: '#D8C9AF', opacity: 0.7 }}><LogOut size={18} /></button>
        </div>
      </header>

      <div style={{ display: 'flex', height: '100vh', paddingTop: '56px', overflowX: 'auto' }}>
        {columns.map(col => {
          let colOrders = orders.filter(o => o.status === col.id).sort((a, b) => b.timestamp - a.timestamp);
          if (col.id === 'served') colOrders = colOrders.slice(0, 10);
          const Icon = col.icon;

          return (
            <div key={col.id} style={{
              flex: '1 0 300px', borderRight: '1px solid #B07A3A20', display: 'flex', flexDirection: 'column'
            }}>
              <div style={{
                padding: '16px', display: 'flex', alignItems: 'center', gap: '12px',
                borderBottom: '1px solid #B07A3A20', backgroundColor: '#130C05'
              }}>
                <Icon size={20} color={col.color} />
                <span style={{ fontSize: '12px', fontWeight: 700, color: col.color, flex: 1 }}>{col.name}</span>
                <span style={{ backgroundColor: '#314236', padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 700 }}>
                  {colOrders.length}
                </span>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {colOrders.map(order => {
                  const minutes = Math.floor((Date.now() - order.timestamp) / 60000);
                  const timeColor = minutes > 20 ? '#DC2626' : minutes > 10 ? '#B07A3A' : 'inherit';

                  return (
                    <div key={order.id} style={{
                      backgroundColor: '#1A1208', borderRadius: '10px', padding: '16px',
                      borderLeft: `3px solid ${col.color}`, opacity: col.id === 'served' ? 0.5 : 1,
                      animation: 'slideIn 300ms ease-out'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                        <div>
                          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 700, color: '#D8C9AF' }}>
                            Table {order.tableNumber}
                          </div>
                          <div style={{ fontSize: '12px', opacity: 0.5 }}>
                            {new Date(order.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                        {col.id !== 'served' && (
                          <div style={{ fontSize: '14px', fontWeight: 700, color: timeColor }}>
                            {minutes}m
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                        {order.items.map((item: any, idx: number) => (
                          <div key={idx} style={{ fontSize: '14px' }}>
                            <span style={{ fontWeight: 700 }}>{item.qty}×</span> {item.name}
                          </div>
                        ))}
                      </div>

                      {order.note && (
                        <div style={{ backgroundColor: '#314236', padding: '12px', borderRadius: '6px', display: 'flex', gap: '8px', marginBottom: '16px' }}>
                          <AlertCircle size={16} color="#B07A3A" style={{ flexShrink: 0 }} />
                          <div style={{ fontSize: '13px', fontStyle: 'italic' }}>{order.note}</div>
                        </div>
                      )}

                      {col.nextStatus && (
                        <button onClick={() => updateOrderStatus(order.id, col.nextStatus!)} style={{
                          width: '100%', height: '44px', backgroundColor: col.btnColor, color: 'white',
                          borderRadius: '6px', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase'
                        }}>
                          {col.btnText}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <style>{`
        @keyframes slideIn {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
