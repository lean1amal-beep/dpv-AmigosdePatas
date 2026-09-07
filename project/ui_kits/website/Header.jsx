const { Logo, Button, Icon } = window.AmigosDePatasDesignSystem_fa6d51;

const NAV = [
  { label: 'Início', href: '#top' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#mapa' },
];

function NavLink({ item, floating }) {
  const [hover, setHover] = React.useState(false);
  return (
    <li>
      <a
        href={item.href}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{
          display: 'inline-block', paddingBottom: 3, font: 'var(--type-label)', fontSize: 'var(--text-sm)',
          letterSpacing: '0.04em', textTransform: 'uppercase', textDecoration: 'none',
          color: floating ? (hover ? 'var(--white)' : 'rgba(255,255,255,.82)') : (hover ? 'var(--blue-600)' : 'var(--navy-800)'),
          borderBottom: '2px solid ' + (hover ? (floating ? 'var(--amber-500)' : 'var(--blue-600)') : 'transparent'),
          transition: 'color var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard)',
        }}
      >{item.label}</a>
    </li>
  );
}

/** Site header. `overlay` floats it transparently over the hero photo. */
function Header({ onQuote, overlay = false }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    if (!overlay) return;
    const el = document.scrollingElement || document.documentElement;
    const onScroll = () => setScrolled(el.scrollTop > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);
  const floating = overlay && !scrolled;
  return (
    <header style={{
      position: overlay ? 'fixed' : 'sticky', top: 0, left: 0, right: 0, zIndex: 40,
      background: floating ? 'transparent' : 'rgba(255,255,255,.92)',
      backdropFilter: floating ? 'none' : 'var(--blur-glass)',
      borderBottom: floating ? '1px solid transparent' : '1px solid var(--border-soft)',
      transition: 'background-color var(--dur-slow) var(--ease-standard), border-color var(--dur-slow) var(--ease-standard)',
    }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: floating ? '18px var(--gutter)' : '12px var(--gutter)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-8)', transition: 'padding var(--dur-slow) var(--ease-standard)' }}>
        <Logo src="../../assets/logo-amigos-de-patas.jpg" size={floating ? 56 : 48} tone={floating ? 'onDark' : 'navy'} />
        <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', flex: 1, justifyContent: 'flex-end' }}>
          <ul data-nav-links style={{ display: 'flex', gap: 'var(--space-6)', listStyle: 'none', margin: 0, padding: 0, whiteSpace: 'nowrap' }}>
            {NAV.map(n => <NavLink key={n.href} item={n} floating={floating} />)}
          </ul>
          <Button variant="cta" size="sm" onClick={onQuote} style={{ flex: 'none' }}>Pedir orçamento</Button>
        </nav>
      </div>
    </header>
  );
}

/** Floating WhatsApp action, bottom-right on every screen. */
function WhatsappFab({ onQuote }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onQuote} aria-label="Pedir orçamento pelo WhatsApp"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        position: 'fixed', right: 28, bottom: 28, zIndex: 50, width: 64, height: 64,
        borderRadius: 'var(--radius-circle)', border: 'none', cursor: 'pointer',
        background: 'var(--whatsapp)', color: '#04351A', display: 'grid', placeItems: 'center',
        boxShadow: 'var(--shadow-lg)', transform: hover ? 'var(--lift-hover)' : undefined,
        transition: 'var(--transition-control)',
      }}
    >
      <Icon name="message-circle" size={30} />
    </button>
  );
}

function Section({ id, tone = 'white', children, style }) {
  const grounds = {
    white: { background: 'var(--surface-page)' },
    tint: { background: 'var(--surface-tint)' },
    sky: { background: 'var(--surface-sky)' },
    navy: { background: 'var(--surface-deep)', color: 'var(--text-on-dark-soft)' },
    gradient: { background: 'var(--gradient-hero)', color: 'var(--text-on-dark-soft)' },
  }[tone];
  return (
    <section id={id} style={{ position: 'relative', overflow: 'hidden', padding: 'var(--section-y) var(--gutter)', ...grounds, ...style }}>
      <div style={{ position: 'relative', maxWidth: 'var(--container)', margin: '0 auto' }}>{children}</div>
    </section>
  );
}

Object.assign(window, { Header, NavLink, WhatsappFab, Section, NAV });
