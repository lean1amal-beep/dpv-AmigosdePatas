const { SectionHeading, FaqItem, Ribbon, Button, Icon, PawField, Logo, IconButton, PhotoFrame, Card } = window.AmigosDePatasDesignSystem_fa6d51;

const FAQS = [
  { question: 'COMO FAÇO PARA PEDIR UM ORÇAMENTO?', answer: 'É simples. Chame a gente pelo WhatsApp e conte o serviço que você precisa para o seu pet. Nossa equipe passa as informações e o valor para você.' },
  { question: 'MEU PET É MEDROSO OU FICA AGITADO DURANTE O ATENDIMENTO. VOCÊS ATENDEM?', answer: 'Sim. Cada pet tem seu jeito. O atendimento é feito com carinho e paciência, respeitando as características de cada animal.' },
  { question: 'VOCÊS FAZEM LEVA E TRAZ?', answer: 'Sim. Temos o serviço de leva e traz. Chame pelo WhatsApp para consultar a disponibilidade e as condições para o seu endereço.' },
];

function Faq() {
  return (
    <section style={{ background: 'var(--surface-page)', padding: 'var(--section-y) var(--gutter)' }}>
      <div style={{ maxWidth: 'var(--container-narrow)', margin: '0 auto', display: 'grid', gap: 'var(--space-10)' }}>
        <SectionHeading title="PERGUNTAS FREQUENTES" />
        <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
          {FAQS.map((f, i) => <FaqItem key={f.question} {...f} defaultOpen={i === 0} />)}
        </div>
      </div>
    </section>
  );
}

function ClosingCta({ onQuote }) {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--surface-sky)', padding: 'var(--section-y) var(--gutter)' }}>
      <PawField tone="blue" density={6} />
      <div style={{ position: 'relative', maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,.8fr)', gap: 'var(--space-16)', alignItems: 'center' }}>
        <div style={{ display: 'grid', gap: 'var(--space-5)', justifyItems: 'start' }}>
          <SectionHeading align="left" title="SEU PET MERECE ESSE CUIDADO" />
          <p style={{ margin: 0, font: 'var(--type-body)', color: 'var(--navy-900)', maxWidth: '48ch' }}>
            Você já sabe que não precisa escolher o lugar mais bonito. Precisa escolher um lugar em que possa olhar para o seu pet depois e pensar:
          </p>
          <p style={{ margin: 0, font: 'var(--type-quote)', fontSize: 'var(--text-2xl)', color: 'var(--navy-900)', maxWidth: '40ch' }}>
            “Valeu a pena. Cuidaram dele de verdade.”
          </p>
          <p style={{ margin: 0, font: 'var(--type-body)', color: 'var(--navy-900)' }}>Peça seu orçamento e conte o que você precisa para o seu pet.</p>
          <Button variant="cta" size="lg" icon="message-circle" onClick={onQuote}>Pedir orçamento</Button>
        </div>
        <PhotoFrame ratio="4 / 5" label="Tutor recebendo o pet de volta, com os dois felizes" />
      </div>
    </section>
  );
}

/** "Onde estamos": full-bleed Google Maps embed with an info card beside it. */
function MapSection({ onQuote }) {
  const rows = [
    { icon: 'map-pin', title: 'Endereço', lines: ["Rua Professora Joana D'Arc, LT 9", 'Queimados — RJ'] },
    { icon: 'message-circle', title: 'WhatsApp', lines: ['(21) 96811-1072', 'Peça seu orçamento por mensagem'] },
    { icon: 'clock', title: 'Horário', lines: ['A confirmar'] },
  ];
  return (
    <section id="mapa" style={{ position: 'relative', background: 'var(--surface-page)', paddingTop: 'var(--section-y-sm)' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '0 var(--gutter) var(--space-12)', display: 'grid', gap: 'var(--space-5)', justifyItems: 'center' }}>
        <Ribbon tone="blue" icon="map-pin">Onde estamos</Ribbon>
        <SectionHeading title="ESTAMOS PERTINHO DE VOCÊ" lead="Estamos em Queimados, no Rio de Janeiro. Chame pelo WhatsApp para combinar o horário — ou peça o leva e traz e a gente busca o seu pet." />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.55fr) minmax(320px,.45fr)', alignItems: 'stretch' }}>
        <div style={{ position: 'relative', minHeight: 520 }}>
          <iframe
            title="Mapa — Amigos de Patas, Queimados RJ"
            src="https://maps.google.com/maps?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil&z=16&output=embed"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <aside style={{ background: 'var(--surface-tint)', display: 'grid', alignContent: 'start' }}>
          <PhotoFrame ratio="4 / 3" radius="0" label="Pet finalizado, com acessório, olhando para a câmera" style={{ boxShadow: 'none', border: 'none' }} />
          <div style={{ display: 'grid', gap: 'var(--space-6)', padding: 'var(--space-8)' }}>
            {rows.map(r => (
              <div key={r.title} style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--blue-600)', marginTop: 4 }}>
                  <Icon name={r.icon} size={26} />
                </span>
                <span style={{ display: 'grid', gap: 'var(--space-1)' }}>
                  <span style={{ font: 'var(--type-display-small)', color: 'var(--blue-600)' }}>{r.title}</span>
                  {r.lines.map(l => (
                    <span key={l} style={{ font: 'var(--type-body)', fontSize: 'var(--text-base)', color: 'var(--text-body)' }}>{l}</span>
                  ))}
                </span>
              </div>
            ))}
            <Button variant="cta" icon="message-circle" fullWidth onClick={onQuote}>Pedir orçamento</Button>
            <Button variant="outline" icon="map-pin" fullWidth href="https://maps.google.com/?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil">Ver no Google Maps</Button>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Contact({ onQuote }) {
  const rows = [
    { icon: 'map-pin', label: 'Queimados — RJ' },
    { icon: 'phone', label: '(21) 96811-1072' },
    { icon: 'instagram', label: '@amigosdepatasesteticaanimal' },
    { icon: 'clock', label: 'Horário de funcionamento a confirmar' },
  ];
  return (
    <section id="contato" style={{ position: 'relative', overflow: 'hidden', background: 'var(--gradient-deep)', padding: 'var(--section-y) var(--gutter)' }}>
      <PawField tone="light" density={7} opacity={1.2} />
      <div style={{ position: 'relative', maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 'var(--space-16)', alignItems: 'center' }}>
        <div style={{ display: 'grid', gap: 'var(--space-6)', justifyItems: 'start' }}>
          <SectionHeading align="left" tone="onDark" title="VAMOS DEIXAR SEU PET AINDA MAIS BONITO?" lead="Mande uma mensagem, peça seu orçamento e descubra o melhor serviço para o seu pet." />
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 'var(--space-4)' }}>
            {rows.map(r => (
              <li key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', color: 'var(--white)', font: 'var(--type-body)' }}>
                <span style={{ width: 40, height: 40, borderRadius: 'var(--radius-circle)', background: 'rgba(255,255,255,.14)', display: 'grid', placeItems: 'center', color: 'var(--sky-300)', flex: 'none' }}>
                  <Icon name={r.icon} size={20} />
                </span>
                {r.label}
              </li>
            ))}
          </ul>
          <Button variant="whatsapp" size="lg" icon="message-circle" onClick={onQuote}>Pedir orçamento pelo WhatsApp</Button>
        </div>
        <Card tone="navy" pad="var(--space-4)" style={{ background: 'rgba(255,255,255,.06)' }}>
          <div style={{ position: 'relative', aspectRatio: '4 / 3', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <iframe
              title="Mapa — Queimados RJ"
              src="https://maps.google.com/maps?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil&z=16&output=embed"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
              loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Card>
      </div>
    </section>
  );
}

function FooterLink({ children, href = '#' }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ font: 'var(--type-body)', fontSize: 'var(--text-base)', color: hover ? 'var(--white)' : 'var(--sky-200)', textDecoration: 'none', transition: 'color var(--dur-base) var(--ease-standard)' }}
    >{children}</a>
  );
}

function FooterCol({ title, children }) {
  return (
    <div style={{ display: 'grid', gap: 'var(--space-5)', alignContent: 'start' }}>
      <h3 style={{ margin: 0, font: 'var(--type-label)', fontSize: 'var(--text-sm)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--white)' }}>{title}</h3>
      <div style={{ display: 'grid', gap: 'var(--space-4)', justifyItems: 'start' }}>{children}</div>
    </div>
  );
}

function Footer() {
  const contact = [
    { icon: 'phone', lines: ['(21) 96811-1072'] },
    { icon: 'map-pin', lines: ["Rua Professora Joana D'Arc, LT 9", 'Queimados — RJ'] },
    { icon: 'clock', lines: ['Horário a confirmar'] },
    { icon: 'instagram', lines: ['@amigosdepatasesteticaanimal'] },
  ];
  return (
    <footer style={{ background: 'var(--navy-900)', padding: 'var(--space-16) var(--gutter) var(--space-8)' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gap: 'var(--space-12)' }}>
        <Logo src="../../assets/logo-amigos-de-patas.jpg" size={56} tone="onDark" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 'var(--space-12)' }}>
          <FooterCol title="Navegação">
            <FooterLink href="#top">Início</FooterLink>
            <FooterLink href="#servicos">Serviços</FooterLink>
            <FooterLink href="#sobre">Sobre</FooterLink>
            <FooterLink href="#depoimentos">Depoimentos</FooterLink>
            <FooterLink href="#mapa">Contato</FooterLink>
          </FooterCol>
          <FooterCol title="Serviços">
            <FooterLink href="#servicos">Banho completo</FooterLink>
            <FooterLink href="#servicos">Tosa na máquina</FooterLink>
            <FooterLink href="#servicos">Tosa na tesoura</FooterLink>
            <FooterLink href="#servicos">Escovação completa</FooterLink>
            <FooterLink href="#servicos">Leva e traz</FooterLink>
          </FooterCol>
          <FooterCol title="Contato">
            {contact.map(r => (
              <div key={r.icon} style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--sky-400)', marginTop: 3 }}><Icon name={r.icon} size={18} /></span>
                <span style={{ display: 'grid' }}>
                  {r.lines.map(l => (
                    <span key={l} style={{ font: 'var(--type-body)', fontSize: 'var(--text-base)', color: 'var(--sky-200)' }}>{l}</span>
                  ))}
                </span>
              </div>
            ))}
          </FooterCol>
        </div>
        <div style={{ height: 1, background: 'rgba(255,255,255,.14)' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
          <p style={{ margin: 0, font: 'var(--type-body-sm)', fontSize: 'var(--text-xs)', color: 'var(--ink-300)' }}>
            © 2026 Amigos de Patas Estética Animal · Rua Professora Joana D'Arc, LT 9 · Queimados — RJ · (21) 96811-1072
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <IconButton icon="instagram" label="Instagram" variant="onDark" size="sm" href="https://instagram.com/amigosdepatasesteticaanimal" />
            <IconButton icon="message-circle" label="WhatsApp" variant="onDark" size="sm" />
            <IconButton icon="phone" label="Telefone" variant="onDark" size="sm" />
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Faq, ClosingCta, MapSection, Contact, Footer, FooterCol, FooterLink, FAQS });
