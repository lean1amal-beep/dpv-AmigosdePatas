import { Button } from "../core/Button.jsx";
import { PawField } from "../brand/PawField.jsx";
import { PhotoFrame } from "../brand/PhotoFrame.jsx";
import { SectionHeading } from "../sections/SectionHeading.jsx";

export function ClosingCta({ onQuote }) {
  return (
    <section
      data-reveal
      style={{
        position: "relative",
        overflow: "hidden",
        background: "var(--surface-sky)",
        padding: "var(--section-y) var(--gutter)",
      }}
    >
      <PawField tone="blue" density={6} />
      <div
        style={{
          position: "relative",
          maxWidth: "var(--container)",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,.8fr)",
          gap: "var(--space-16)",
          alignItems: "center",
        }}
      >
        <div style={{ display: "grid", gap: "var(--space-5)", justifyItems: "start" }}>
          <SectionHeading align="left" title="SEU PET MERECE ESSE CUIDADO" />
          <p style={{ margin: 0, font: "var(--type-body)", color: "var(--navy-900)", maxWidth: "48ch" }}>
            Você já sabe que não precisa escolher o lugar mais bonito. Precisa escolher um lugar em que possa olhar para o seu pet depois e pensar:
          </p>
          <p style={{ margin: 0, font: "var(--type-quote)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", maxWidth: "40ch" }}>
            &ldquo;Valeu a pena. Cuidaram dele de verdade.&rdquo;
          </p>
          <p style={{ margin: 0, font: "var(--type-body)", color: "var(--navy-900)" }}>
            Peça seu orçamento e conte o que você precisa para o seu pet.
          </p>
          <Button variant="cta" size="lg" icon="message-circle" onClick={onQuote}>
            Pedir orçamento
          </Button>
        </div>
        <PhotoFrame ratio="4 / 5" label="Tutor recebendo o pet de volta, com os dois felizes" />
      </div>
    </section>
  );
}
