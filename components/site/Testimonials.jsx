import { Ribbon } from "../core/Ribbon.jsx";
import { SectionHeading } from "../sections/SectionHeading.jsx";
import { TestimonialCard } from "../sections/TestimonialCard.jsx";

const QUOTES = [
  { quote: "“NÃO CONFIO EM MAIS NINGUÉM.”", note: "É esse tipo de confiança que queremos conquistar.", author: "Cliente Amigos de Patas" },
  { quote: "“TEM MUITO CUIDADO E CARINHO COM OS PETS.”", note: "Porque carinho não deve ficar só no discurso. Ele precisa aparecer no atendimento.", author: "Cliente Amigos de Patas" },
  { quote: "“RECEBI FOTINHAS DELE PRA VER COMO ELE ESTAVA.”", note: "Você também merece ficar tranquilo enquanto seu pet está com a gente.", author: "Cliente Amigos de Patas" },
  { quote: "“QUANDO VOLTARAM ESTAVAM LINDOS E CHEIROSOS.”", note: "No final, é isso que você quer: buscar seu pet e amar o resultado.", author: "Cliente Amigos de Patas" },
];

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      data-reveal
      style={{
        position: "relative",
        overflow: "hidden",
        background: "var(--surface-page)",
        padding: "var(--section-y) var(--gutter)",
      }}
    >
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "grid", gap: "var(--space-12)" }}>
        <div style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}>
          <Ribbon tone="sky" icon="heart">Depoimentos</Ribbon>
          <SectionHeading title="QUEM CONHECE, CONFIA" />
        </div>
        <div data-testimonial-grid style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "var(--space-6)" }}>
          {QUOTES.map((q) => (
            <TestimonialCard key={q.quote} {...q} />
          ))}
        </div>
      </div>
    </section>
  );
}
