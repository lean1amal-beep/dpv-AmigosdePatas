"use client";

import React from "react";
import { Button } from "../core/Button.jsx";
import { Badge } from "../core/Badge.jsx";
import { Icon } from "../core/Icon.jsx";
import { Input } from "../forms/Input.jsx";
import { Textarea } from "../forms/Textarea.jsx";
import { Select } from "../forms/Select.jsx";
import { Checkbox } from "../forms/Checkbox.jsx";

const SERVICE_OPTIONS = [
  "Banho completo",
  "Tosa na máquina",
  "Tosa na tesoura",
  "Tosa higiênica",
  "Tosa alta",
  "Escovação completa",
  "Leva e traz",
  "Acessórios",
];

function buildWhatsAppUrl(form) {
  const lines = [];
  if (form.nome) lines.push(`Nome: ${form.nome}`);
  if (form.pet) lines.push(`Pet: ${form.pet}`);
  if (form.servico) lines.push(`Serviço: ${form.servico}`);
  if (form.detalhe) lines.push(`Detalhes: ${form.detalhe}`);
  if (form.whatsapp) lines.push(`Meu WhatsApp: ${form.whatsapp}`);
  const text = encodeURIComponent(
    `Olá! Gostaria de pedir um orçamento.\n\n${lines.join("\n")}`
  );
  return `https://wa.me/5521968111072?text=${text}`;
}

export function QuoteModal({ open, onClose }) {
  const [prevOpen, setPrevOpen] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({ nome: "", whatsapp: "", pet: "", servico: "", detalhe: "" });
  const overlayRef = React.useRef(null);
  const panelRef = React.useRef(null);

  if (open && !prevOpen) {
    setSent(false);
    setForm({ nome: "", whatsapp: "", pet: "", servico: "", detalhe: "" });
  }
  if (open !== prevOpen) {
    setPrevOpen(open);
  }

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    setSent(true);
  };

  return (
    <div
      ref={overlayRef}
      onClick={onClose}
      data-modal-overlay
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(18,41,77,.62)",
        backdropFilter: "var(--blur-glass)",
        WebkitBackdropFilter: "var(--blur-glass)",
        display: "grid",
        placeItems: "center",
        padding: "var(--space-6)",
      }}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        data-modal-panel
        style={{
          width: "min(520px,100%)",
          maxHeight: "88vh",
          overflow: "auto",
          background: "var(--surface-card)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-lg)",
          padding: "var(--card-pad-lg)",
          display: "grid",
          gap: "var(--space-5)",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "var(--space-4)" }}>
          <div style={{ display: "grid", gap: "var(--space-2)" }}>
            <Badge tone="sky" icon="paw-print">Orçamento</Badge>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-heading)",
                fontWeight: "var(--weight-bold)",
                fontSize: "var(--text-2xl)",
                color: "var(--text-title)",
              }}
            >
              {sent ? "Recebemos seu pedido!" : "Conte sobre o seu pet"}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            style={{ all: "unset", cursor: "pointer", color: "var(--ink-500)", padding: 4 }}
          >
            <Icon name="x" size={22} />
          </button>
        </div>

        {sent ? (
          <div style={{ display: "grid", gap: "var(--space-5)", justifyItems: "start" }}>
            <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-body)" }}>
              A gente responde pelo WhatsApp com os serviços e o valor para o seu pet. Se preferir, chame agora mesmo.
            </p>
            <Button
              variant="whatsapp"
              icon="message-circle"
              fullWidth
              href={buildWhatsAppUrl(form)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir conversa no WhatsApp
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Voltar ao site
            </Button>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "var(--space-4)" }}>
            <Input label="Seu nome" placeholder="Como podemos te chamar?" value={form.nome} onChange={set("nome")} />
            <Input label="WhatsApp" placeholder="(21) 90000-0000" hint="É por aqui que a gente responde." value={form.whatsapp} onChange={set("whatsapp")} />
            <Input label="Nome do pet" placeholder="E a raça, se quiser contar" value={form.pet} onChange={set("pet")} />
            <Select label="Serviço" options={SERVICE_OPTIONS} value={form.servico} onChange={set("servico")} />
            <Textarea label="O que seu pet precisa?" rows={3} placeholder="Conte o jeitinho dele: tranquilo, agitado, medroso…" value={form.detalhe} onChange={set("detalhe")} />
            <Checkbox defaultChecked label="Quero receber novidades no WhatsApp" />
            <Button variant="cta" size="lg" fullWidth onClick={handleSubmit}>
              Pedir orçamento
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
