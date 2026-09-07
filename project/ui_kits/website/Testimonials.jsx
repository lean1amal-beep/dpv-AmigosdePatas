const { Ribbon, SectionHeading, TestimonialCard, PhotoFrame, Button, Badge, Icon, PawField } = window.AmigosDePatasDesignSystem_fa6d51;

const QUOTES = [
  { quote: '“NÃO CONFIO EM MAIS NINGUÉM.”', note: 'É esse tipo de confiança que queremos conquistar.', author: 'Cliente Amigos de Patas' },
  { quote: '“TEM MUITO CUIDADO E CARINHO COM OS PETS.”', note: 'Porque carinho não deve ficar só no discurso. Ele precisa aparecer no atendimento.', author: 'Cliente Amigos de Patas' },
  { quote: '“RECEBI FOTINHAS DELE PRA VER COMO ELE ESTAVA.”', note: 'Você também merece ficar tranquilo enquanto seu pet está com a gente.', author: 'Cliente Amigos de Patas' },
  { quote: '“QUANDO VOLTARAM ESTAVAM LINDOS E CHEIROSOS.”', note: 'No final, é isso que você quer: buscar seu pet e amar o resultado.', author: 'Cliente Amigos de Patas' },
];

function Testimonials() {
  return (
    <section id="depoimentos" style={{ position: 'relative', overflow: 'hidden', background: 'var(--surface-page)', padding: 'var(--section-y) var(--gutter)' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gap: 'var(--space-12)' }}>
        <div style={{ display: 'grid', gap: 'var(--space-6)', justifyItems: 'center' }}>
          <Ribbon tone="sky" icon="heart">Depoimentos</Ribbon>
          <SectionHeading title="QUEM CONHECE, CONFIA" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 'var(--space-6)' }}>
          {QUOTES.map(q => <TestimonialCard key={q.quote} {...q} />)}
        </div>
      </div>
    </section>
  );
}

function Instagram() {
  const shots = ['Antes e depois', 'Pet finalizado', 'Bastidores do banho', 'Acessório temático', 'Tosa na tesoura', 'Cliente e pet'];
  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--surface-tint)', padding: 'var(--section-y) var(--gutter)' }}>
      <PawField tone="blue" density={4} />
      <div style={{ position: 'relative', maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gap: 'var(--space-10)' }}>
        <div style={{ display: 'grid', gap: 'var(--space-5)', justifyItems: 'center' }}>
          <Badge tone="blue" icon="instagram">@amigosdepatasesteticaanimal</Badge>
          <SectionHeading title="VEJA QUEM JÁ PASSOU POR AQUI 🐶🐱" lead="Um pouco dos nossos clientes, dos nossos trabalhos e daqueles momentos que fazem a gente amar ainda mais o que faz." />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 'var(--space-4)' }}>
          {shots.map(s => <PhotoFrame key={s} ratio="1 / 1" label={s} />)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Button variant="primary" size="lg" icon="instagram" href="https://instagram.com/amigosdepatasesteticaanimal">Seguir no Instagram</Button>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Testimonials, Instagram, QUOTES });
