import { SectionHeading } from "../sections/SectionHeading.jsx";
import { FaqItem } from "../sections/FaqItem.jsx";

const FAQS = [
  {
    question: "COMO FAÇO PARA PEDIR UM ORÇAMENTO?",
    answer: "É simples. Chame a gente pelo WhatsApp e conte o serviço que você precisa para o seu pet. Nossa equipe passa as informações e o valor para você.",
  },
  {
    question: "MEU PET É MEDROSO OU FICA AGITADO DURANTE O ATENDIMENTO. VOCÊS ATENDEM?",
    answer: "Sim. Cada pet tem seu jeito. O atendimento é feito com carinho e paciência, respeitando as características de cada animal.",
  },
  {
    question: "VOCÊS FAZEM LEVA E TRAZ?",
    answer: "Sim. Temos o serviço de leva e traz. Chame pelo WhatsApp para consultar a disponibilidade e as condições para o seu endereço.",
  },
];

export function Faq() {
  return (
    <section
      data-reveal
      style={{ background: "var(--surface-page)", padding: "var(--section-y) var(--gutter)" }}
    >
      <div style={{ maxWidth: "var(--container-narrow)", margin: "0 auto", display: "grid", gap: "var(--space-10)" }}>
        <SectionHeading title="PERGUNTAS FREQUENTES" />
        <div style={{ display: "grid", gap: "var(--space-3)" }}>
          {FAQS.map((f, i) => (
            <FaqItem key={f.question} {...f} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
