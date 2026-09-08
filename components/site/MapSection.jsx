import { Ribbon } from "../core/Ribbon.jsx";
import { Button } from "../core/Button.jsx";
import { Icon } from "../core/Icon.jsx";
import { PhotoFrame } from "../brand/PhotoFrame.jsx";
import { SectionHeading } from "../sections/SectionHeading.jsx";

const ROWS = [
  { icon: "map-pin", title: "Endereço", lines: ["Rua Professora Joana D'Arc, LT 9", "Queimados — RJ"] },
  { icon: "message-circle", title: "WhatsApp", lines: ["(21) 96811-1072", "Peça seu orçamento por mensagem"] },
  { icon: "clock", title: "Horário", lines: ["A confirmar"] },
];

export function MapSection({ onQuote }) {
  return (
    <section
      id="mapa"
      data-reveal
      style={{ position: "relative", background: "var(--surface-page)", paddingTop: "var(--section-y-sm)" }}
    >
      <div
        style={{
          maxWidth: "var(--container)",
          margin: "0 auto",
          padding: "0 var(--gutter) var(--space-12)",
          display: "grid",
          gap: "var(--space-5)",
          justifyItems: "center",
        }}
      >
        <Ribbon tone="blue" icon="map-pin">Onde estamos</Ribbon>
        <SectionHeading
          title="ESTAMOS PERTINHO DE VOCÊ"
          lead="Estamos em Queimados, no Rio de Janeiro. Chame pelo WhatsApp para combinar o horário — ou peça o leva e traz e a gente busca o seu pet."
        />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.55fr) minmax(320px,.45fr)", alignItems: "stretch" }}>
        <div style={{ position: "relative", minHeight: 520 }}>
          <iframe
            title="Mapa — Amigos de Patas, Queimados RJ"
            src="https://maps.google.com/maps?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil&z=16&output=embed"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <aside style={{ background: "var(--surface-tint)", display: "grid", alignContent: "start" }}>
          <PhotoFrame ratio="4 / 3" radius="0" label="Pet finalizado, com acessório, olhando para a câmera" style={{ boxShadow: "none", border: "none" }} />
          <div style={{ display: "grid", gap: "var(--space-6)", padding: "var(--space-8)" }}>
            {ROWS.map((r) => (
              <div key={r.title} style={{ display: "flex", gap: "var(--space-4)", alignItems: "flex-start" }}>
                <span style={{ color: "var(--blue-600)", marginTop: 4 }}>
                  <Icon name={r.icon} size={26} />
                </span>
                <span style={{ display: "grid", gap: "var(--space-1)" }}>
                  <span style={{ font: "var(--type-display-small)", color: "var(--blue-600)" }}>{r.title}</span>
                  {r.lines.map((l) => (
                    <span key={l} style={{ font: "var(--type-body)", fontSize: "var(--text-base)", color: "var(--text-body)" }}>{l}</span>
                  ))}
                </span>
              </div>
            ))}
            <Button variant="cta" icon="message-circle" fullWidth onClick={onQuote}>
              Pedir orçamento
            </Button>
            <Button
              variant="outline"
              icon="map-pin"
              fullWidth
              href="https://maps.google.com/?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver no Google Maps
            </Button>
          </div>
        </aside>
      </div>
    </section>
  );
}
