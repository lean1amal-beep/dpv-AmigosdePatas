const { Button, Input, Textarea, Select, Checkbox, Icon, Badge } = window.AmigosDePatasDesignSystem_fa6d51;

/** Orçamento request: a two-step dialog — form, then WhatsApp handoff confirmation. */
function QuoteModal({ open, onClose }) {
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => { if (open) setSent(false); }, [open]);
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(18,41,77,.62)', backdropFilter: 'var(--blur-glass)', display: 'grid', placeItems: 'center', padding: 'var(--space-6)' }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ width: 'min(520px,100%)', maxHeight: '88vh', overflow: 'auto', background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', padding: 'var(--card-pad-lg)', display: 'grid', gap: 'var(--space-5)' }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
          <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
            <Badge tone="sky" icon="paw-print">Orçamento</Badge>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-2xl)', color: 'var(--text-title)' }}>
              {sent ? 'Recebemos seu pedido!' : 'Conte sobre o seu pet'}
            </h2>
          </div>
          <button onClick={onClose} aria-label="Fechar" style={{ all: 'unset', cursor: 'pointer', color: 'var(--ink-500)', padding: 4 }}>
            <Icon name="x" size={22} />
          </button>
        </div>

        {sent ? (
          <div style={{ display: 'grid', gap: 'var(--space-5)', justifyItems: 'start' }}>
            <p style={{ margin: 0, font: 'var(--type-body)', color: 'var(--text-body)' }}>
              A gente responde pelo WhatsApp com os serviços e o valor para o seu pet. Se preferir, chame agora mesmo.
            </p>
            <Button variant="whatsapp" icon="message-circle" fullWidth>Abrir conversa no WhatsApp</Button>
            <Button variant="ghost" onClick={onClose}>Voltar ao site</Button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
            <Input label="Seu nome" placeholder="Como podemos te chamar?" />
            <Input label="WhatsApp" placeholder="(21) 90000-0000" hint="É por aqui que a gente responde." />
            <Input label="Nome do pet" placeholder="E a raça, se quiser contar" />
            <Select label="Serviço" options={['Banho completo', 'Tosa na máquina', 'Tosa na tesoura', 'Tosa higiênica', 'Tosa alta', 'Escovação completa', 'Leva e traz', 'Acessórios']} />
            <Textarea label="O que seu pet precisa?" rows={3} placeholder="Conte o jeitinho dele: tranquilo, agitado, medroso…" />
            <Checkbox defaultChecked label="Quero receber novidades no WhatsApp" />
            <Button variant="cta" size="lg" fullWidth onClick={() => setSent(true)}>Pedir orçamento</Button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { QuoteModal });
