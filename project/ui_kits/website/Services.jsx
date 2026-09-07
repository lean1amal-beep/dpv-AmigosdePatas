const { PawField, Button } = window.AmigosDePatasDesignSystem_fa6d51;

const SERVICES = [
  { title: 'BANHO COMPLETO' },
  { title: 'TOSA NA MÁQUINA' },
  { title: 'TOSA NA TESOURA' },
  { title: 'TOSA HIGIÊNICA' },
  { title: 'TOSA ALTA' },
  { title: 'ESCOVAÇÃO COMPLETA' },
  { title: 'LEVA E TRAZ' },
];

function Services({ onQuote }) {
  return (
    <section id="servicos" style={{ position: 'relative', overflow: 'hidden', background: 'var(--surface-deep)', padding: 'var(--section-y) var(--gutter)' }}>
      <PawField tone="light" density={6} opacity={1.1} />
      <div style={{ position: 'relative', maxWidth: 'var(--container)', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 'var(--space-24)' }}>
        <div style={{ display: 'grid', gap: 'var(--space-6)', justifyItems: 'start', flex: '0 1 420px' }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'var(--text-4xl)', lineHeight: 1.1, letterSpacing: '-0.015em', color: 'var(--white)' }}>Serviços</h2>
          <span style={{ display: 'block', width: 88, height: 3, background: 'var(--amber-500)', borderRadius: 'var(--radius-pill)' }} />
          <p style={{ margin: 0, font: 'var(--type-body)', fontSize: 'var(--text-lg)', color: 'var(--white)', maxWidth: '38ch' }}>
            Tudo para seu pet sair lindo, cheiroso e bem cuidado.
          </p>
          <p style={{ margin: 0, font: 'var(--type-body)', color: 'var(--sky-200)', maxWidth: '40ch' }}>
            A gente trabalha com carinho e paciência para entregar mais do que um simples banho: um pet limpo, cheiroso, bem escovado e cheio de capricho.
          </p>
          <Button variant="cta" size="lg" icon="message-circle" onClick={onQuote}>Pedir orçamento</Button>
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 'var(--space-5)', flex: '0 0 auto' }}>
          {SERVICES.map(s => (
            <li key={s.title} style={{ display: 'grid', gridTemplateColumns: '10px minmax(0,1fr)', gap: 'var(--space-4)', alignItems: 'start' }}>
              <span style={{ width: 10, height: 10, marginTop: 9, borderRadius: 'var(--radius-circle)', background: 'var(--amber-500)' }} />
              <span style={{ font: 'var(--type-subheading)', color: 'var(--white)' }}>{s.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

Object.assign(window, { Services, SERVICES });
