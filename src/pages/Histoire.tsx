export default function Histoire() {
  const steps = [
    { year: "2020", title: "Le premier croquis", text: "L'idée commence sur un simple bout de papier. La volonté de créer un lieu qui raconte l'Afrique différemment." },
    { year: "2022", title: "Le masque", text: "Découverte de la symbolique du Kaleta. Le projet trouve son nom et son âme. Ce ne sera pas juste un restaurant, ce sera une expérience." },
    { year: "2023", title: "Les fondations", text: "Les premiers travaux commencent. Chaque matériau, chaque couleur est choisi avec soin pour refléter la chaleur et l'élégance." },
    { year: "2024", title: "La naissance", text: "Kaleta ouvre ses portes. La fumée des grillades s'élève pour la première fois sous le ciel étoilé de Lomé." }
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)', minHeight: '100vh', paddingBottom: '100px' }}>
      <section style={{
        height: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#17211B', position: 'relative'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2000)',
          backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.4
        }} />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 className="reveal-element" style={{ fontFamily: 'var(--font-serif)', fontSize: '64px', fontStyle: 'italic', color: 'var(--color-text-primary)' }}>Derrière le masque</h1>
          <p className="reveal-element" style={{ fontSize: '14px', letterSpacing: '0.12em', textTransform: 'uppercase', animationDelay: '200ms' }}>L'histoire de Kaleta</p>
        </div>
      </section>

      <section style={{ maxWidth: '800px', margin: '0 auto', padding: '80px 20px' }}>
        {steps.map((step, i) => (
          <div key={i} className="reveal-element" style={{
            display: 'flex', gap: '40px', marginBottom: '64px', animationDelay: `${i * 200}ms`
          }}>
            <div style={{ width: '80px', flexShrink: 0, textAlign: 'right', position: 'relative' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--color-accent)', fontWeight: 700 }}>{step.year}</span>
              <div style={{ position: 'absolute', top: 0, right: '-21px', width: '2px', height: '100%', backgroundColor: 'var(--color-accent)', opacity: 0.5 }} />
            </div>
            <div style={{ flex: 1, paddingBottom: '24px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', marginBottom: '16px' }}>{step.title}</h3>
              <p style={{ opacity: 0.8 }}>{step.text}</p>
            </div>
          </div>
        ))}

        <div className="reveal-element" style={{ textAlign: 'center', marginTop: '120px', animationDelay: '800ms' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontStyle: 'italic', color: 'var(--color-accent)', marginBottom: '40px' }}>
            "Kaleta n'est pas né d'une idée. Il est né d'une conviction."
          </h2>
          <a href="/menu" className="btn-bronze" style={{
            display: 'inline-block', padding: '16px 40px', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', borderRadius: '4px'
          }}>Vivez l'expérience</a>
        </div>
      </section>
    </div>
  );
}
