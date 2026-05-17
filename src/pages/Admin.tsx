import { useState } from 'react';
import { LogOut, Save, Pencil, Trash2, Eye, EyeOff, Plus, ChevronUp, ChevronDown, Copy, RotateCcw } from 'lucide-react';
import { getRestaurantData, saveRestaurantData, DEFAULT_DATA } from '../utils/data';

const ADMIN_PASSWORD = "kaleta2025";

export default function Admin() {
  const [auth, setAuth] = useState(() => localStorage.getItem("adminAuth") === "true");
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState(getRestaurantData());
  const [activeTab, setActiveTab] = useState('Menu');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuth(true);
      localStorage.setItem("adminAuth", "true");
    } else {
      setError("Mot de passe incorrect");
    }
  };

  const handleLogout = () => {
    setAuth(false);
    localStorage.removeItem("adminAuth");
  };

  const updateData = (newData: any) => {
    setData(newData);
    saveRestaurantData(newData);
  };

  if (!auth) {
    return (
      <div style={{ backgroundColor: '#F8F9FA', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 24px rgba(0,0,0,0.05)', width: '100%', maxWidth: '400px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: '#17211B', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '8px' }}>KALETA</h1>
            <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#666' }}>Administration</p>
          </div>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe"
                style={{ width: '100%', padding: '12px 0', border: 'none', borderBottom: '2px solid #17211B', backgroundColor: 'transparent', outline: 'none', fontSize: '16px' }} />
              {error && <p style={{ color: '#DC2626', fontSize: '13px', marginTop: '8px' }}>{error}</p>}
            </div>
            <button type="submit" style={{ backgroundColor: '#17211B', color: 'white', padding: '16px', borderRadius: '4px', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Accéder</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#F8F9FA', minHeight: '100vh', color: '#17211B' }}>
      <header style={{ height: '52px', backgroundColor: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.05em' }}>KALETA ADMIN</div>
        <button onClick={handleLogout} style={{ color: '#666' }}><LogOut size={18} /></button>
      </header>

      <div style={{ display: 'flex', overflowX: 'auto', backgroundColor: 'white', borderBottom: '1px solid #EEE', padding: '0 20px' }}>
        {['Menu', 'Catégories', 'Paramètres', 'Export'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '16px 20px', fontSize: '13px', fontWeight: 600, color: activeTab === tab ? '#17211B' : '#666',
            borderBottom: activeTab === tab ? '2px solid #17211B' : '2px solid transparent', whiteSpace: 'nowrap'
          }}>{tab}</button>
        ))}
      </div>

      <main style={{ padding: '24px 20px', maxWidth: '800px', margin: '0 auto' }}>
        {activeTab === 'Paramètres' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Paramètres généraux</h2>
            {['name', 'tagline', 'whatsapp', 'address', 'instagram', 'tiktok'].map(field => (
              <div key={field}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px', color: '#666' }}>{field}</label>
                <input type="text" value={data[field]} onChange={e => updateData({ ...data, [field]: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #DDD', borderRadius: '4px', fontSize: '14px' }} />
              </div>
            ))}
            <button style={{ backgroundColor: '#17211B', color: 'white', padding: '16px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Save size={18} /> Sauvegarder
            </button>
          </div>
        )}

        {activeTab === 'Export' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p style={{ fontSize: '14px', color: '#666' }}>Les modifications sont sauvegardées localement dans ce navigateur uniquement.</p>
            <button onClick={() => { navigator.clipboard.writeText(JSON.stringify(data, null, 2)); alert('Copié !'); }}
              style={{ backgroundColor: '#17211B', color: 'white', padding: '16px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Copy size={16} /> Copier la configuration JSON
            </button>
            <button onClick={() => { if(window.confirm('Êtes-vous sûr ?')) updateData(DEFAULT_DATA); }}
              style={{ backgroundColor: '#DC2626', color: 'white', padding: '16px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <RotateCcw size={16} /> Réinitialiser aux données par défaut
            </button>
          </div>
        )}

        {activeTab === 'Menu' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
              <button style={{ backgroundColor: '#17211B', color: 'white', padding: '12px 24px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600 }}>
                <Plus size={16} /> Ajouter un plat
              </button>
            </div>
            {data.categories.map((cat: string) => (
              <div key={cat} style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#666', marginBottom: '16px' }}>{cat}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {data.items.filter((i: any) => i.category === cat).map((item: any) => (
                    <div key={item.id} style={{ backgroundColor: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <img src={item.image} alt="" style={{ width: '48px', height: '48px', borderRadius: '6px', objectFit: 'cover' }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{item.name}</div>
                        <div style={{ color: '#B07A3A', fontWeight: 700, fontSize: '14px' }}>{item.price} FCFA</div>
                      </div>
                      <button onClick={() => {
                        const newItems = data.items.map((i: any) => i.id === item.id ? { ...i, available: !i.available } : i);
                        updateData({ ...data, items: newItems });
                      }} style={{ backgroundColor: item.available ? '#25D366' : '#CCC', color: 'white', width: '36px', height: '36px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {item.available ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                      <button style={{ color: '#17211B' }}><Pencil size={16} /></button>
                      <button onClick={() => {
                        if(window.confirm('Supprimer ?')) {
                          updateData({ ...data, items: data.items.filter((i: any) => i.id !== item.id) });
                        }
                      }} style={{ color: '#DC2626' }}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Catégories' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
              <button onClick={() => {
                const name = prompt('Nom de la catégorie :');
                if (name) updateData({ ...data, categories: [...data.categories, name] });
              }} style={{ backgroundColor: '#17211B', color: 'white', padding: '12px 24px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600 }}>
                <Plus size={16} /> Ajouter
              </button>
            </div>
            {data.categories.map((cat: string, index: number) => (
              <div key={cat} style={{ backgroundColor: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button disabled={index === 0} style={{ color: index === 0 ? '#CCC' : '#666' }}><ChevronUp size={16} /></button>
                  <button disabled={index === data.categories.length - 1} style={{ color: index === data.categories.length - 1 ? '#CCC' : '#666' }}><ChevronDown size={16} /></button>
                </div>
                <div style={{ flex: 1, fontWeight: 600, fontSize: '14px' }}>{cat}</div>
                <button onClick={() => {
                  if(window.confirm('Supprimer cette catégorie ?')) {
                    updateData({ ...data, categories: data.categories.filter((c: string) => c !== cat) });
                  }
                }} style={{ color: '#DC2626' }}><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
