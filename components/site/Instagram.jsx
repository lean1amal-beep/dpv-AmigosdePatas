import { Badge } from "../core/Badge.jsx";
import { Button } from "../core/Button.jsx";
import { PawField } from "../brand/PawField.jsx";
import { PhotoFrame } from "../brand/PhotoFrame.jsx";
import { SectionHeading } from "../sections/SectionHeading.jsx";

const SHOTS = [
  "Antes e depois",
  "Pet finalizado",
  "Bastidores do banho",
  "Acessório temático",
  "Tosa na tesoura",
  "Cliente e pet",
];

export function Instagram() {
  return (
    <section
      data-reveal
      style={{
        position: "relative",
        overflow: "hidden",
        background: "var(--surface-tint)",
        padding: "var(--section-y) var(--gutter)",
      }}
    >
      <PawField tone="blue" density={4} />
      <div style={{ position: "relative", maxWidth: "var(--container)", margin: "0 auto", display: "grid", gap: "var(--space-10)" }}>
        <div style={{ display: "grid", gap: "var(--space-5)", justifyItems: "center" }}>
          <Badge tone="blue" icon="instagram">@amigosdepatasesteticaanimal</Badge>
          <SectionHeading title="VEJA QUEM JÁ PASSOU POR AQUI" lead="Um pouco dos nossos clientes, dos nossos trabalhos e daqueles momentos que fazem a gente amar ainda mais o que faz." />
        </div>
        <div data-insta-grid style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: "var(--space-4)" }}>
          {SHOTS.map((s) => (
            <PhotoFrame key={s} ratio="1 / 1" label={s} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="primary"
            size="lg"
            icon="instagram"
            href="https://instagram.com/amigosdepatasesteticaanimal"
            target="_blank"
            rel="noopener noreferrer"
          >
            Seguir no Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
