const { Badge, Button, PawField, PhotoFrame, SectionHeading, Icon } = window.AmigosDePatasDesignSystem_fa6d51;

/** Full-bleed photo hero: transparent header sits over it, copy right-aligned on
 *  a navy scrim, two actions side by side. */
function Hero({ onQuote }) {
  return (
    <section id="top" style={{ position: 'relative', overflow: 'hidden', minHeight: '92vh', display: 'flex', alignItems: 'center', background: 'var(--navy-800)' }}>
      <img src="../../assets/hero-pet.png" alt="Pet recém-finalizado na Amigos de Patas" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(18,41,77,.30) 0%, rgba(18,41,77,.55) 40%, rgba(18,41,77,.90) 100%)' }} />
      <PawField tone="light" density={6} opacity={1.1} />
      <div style={{ position: 'relative', width: '100%', maxWidth: 'var(--container)', margin: '0 auto', padding: '176px var(--gutter) var(--space-24) var(--gutter)', display: 'grid', justifyContent: 'end' }}>
        <div style={{ maxWidth: 480, display: 'grid', justifyItems: 'end', textAlign: 'right', gap: 'var(--space-6)' }}>
        <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'var(--text-4xl)', lineHeight: 1.08, color: 'var(--white)', textWrap: 'pretty' }}>
          SEU PET BEM CUIDADO. E DO JEITINHO QUE VOCÊ GOSTA.
        </h1>
        <p style={{ margin: 0, font: 'var(--type-body)', fontSize: 'var(--text-md)', color: 'var(--white)' }}>
          Banho e tosa com carinho, paciência e capricho para seu pet sair cheiroso, bem escovado e lindo de verdade.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <Button variant="cta" size="lg" icon="message-circle" onClick={onQuote}>Pedir orçamento</Button>
          <Button variant="onDark" size="lg" href="#servicos">Ver serviços</Button>
        </div>
        </div>
      </div>
    </section>
  );
}

/** Alternating text + photo block used by five narrative sections. */
function StoryBlock({ id, tone, kicker, title, paragraphs, punch, photoLabel, photoSrc, photoAlt = '', photoRatio = '4 / 3', flip = false, paws, long = false }) {
  const grounds = {
    white: { background: 'var(--surface-page)' },
    tint: { background: 'var(--surface-tint)' },
    sky: { background: 'var(--surface-sky)' },
    navy: { background: 'var(--gradient-deep)' },
  }[tone];
  const onDark = tone === 'navy';
  const onDarkPhoto = onDark ? { background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.24)' } : null;
  const media = <PhotoFrame ratio={photoRatio} src={photoSrc} alt={photoAlt} label={photoLabel} tone={onDark ? 'onDark' : 'light'} style={onDarkPhoto} />;
  const heading = <SectionHeading align="left" tone={onDark ? 'onDark' : 'light'} kicker={kicker} title={title} />;
  const body = (
    <>
      {paragraphs.map((p, i) => {
        const text = typeof p === 'string' ? p : p.text;
        const strong = typeof p === 'object' && p.strong;
        return (
          <p key={i} style={strong
            ? { margin: 0, font: 'var(--type-subheading)', fontSize: 'var(--text-xl)', color: onDark ? 'var(--white)' : 'var(--navy-800)', maxWidth: '44ch' }
            : { margin: 0, font: 'var(--type-body)', color: onDark ? 'var(--sky-200)' : 'var(--text-body)', maxWidth: '52ch' }}>{text}</p>
        );
      })}
      {punch ? (
        <p style={{ margin: 0, font: 'var(--type-subheading)', fontSize: 'var(--text-xl)', color: onDark ? 'var(--white)' : 'var(--navy-800)', maxWidth: '40ch' }}>{punch}</p>
      ) : null}
    </>
  );
  const text = (
    <div style={{ display: 'grid', gap: 'var(--space-5)', justifyItems: 'start' }}>{heading}{body}</div>
  );
  return (
    <section id={id} style={{ position: 'relative', overflow: 'hidden', padding: 'var(--section-y) var(--gutter)', ...grounds }}>
      {paws ? <PawField tone={onDark ? 'light' : 'blue'} density={5} opacity={onDark ? 1.3 : 1} /> : null}
      {long ? (
        <div style={{ position: 'relative', maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.05fr)', gap: 'var(--space-12)', alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 'var(--space-5)', alignContent: 'start' }}>
            <SectionHeading align="left" size="sm" tone={onDark ? 'onDark' : 'light'} kicker={kicker} title={title} />
            {paragraphs.map((p, i) => {
              const t = typeof p === 'string' ? p : p.text;
              const strong = typeof p === 'object' && p.strong;
              return (
                <p key={i} style={strong
                  ? { margin: 0, font: 'var(--type-subheading)', fontSize: 'var(--text-lg)', color: onDark ? 'var(--white)' : 'var(--navy-800)', maxWidth: '46ch' }
                  : { margin: 0, font: 'var(--type-body)', fontSize: 'var(--text-base)', color: onDark ? 'var(--sky-200)' : 'var(--text-body)', maxWidth: '52ch' }}>{t}</p>
              );
            })}
          </div>
          <PhotoFrame ratio="3 / 4" src={photoSrc} alt={photoAlt} label={photoLabel} tone={onDark ? 'onDark' : 'light'} style={{ ...onDarkPhoto, alignSelf: 'start' }} />
        </div>
      ) : (
        <div style={{ position: 'relative', maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 'var(--space-16)', alignItems: 'center' }}>
          {flip ? <>{media}{text}</> : <>{text}{media}</>}
        </div>
      )}
    </section>
  );
}

Object.assign(window, { Hero, StoryBlock });
