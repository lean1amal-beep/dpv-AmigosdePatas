"use client";

import React from "react";
import Image from "next/image";
import { Button } from "../core/Button.jsx";
import { PawField } from "../brand/PawField.jsx";

export function Hero({ onQuote }) {
  return (
    <section
      id="top"
      data-hero
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "92vh",
        display: "flex",
        alignItems: "center",
        background: "var(--navy-800)",
      }}
    >
      <Image
        src="/images/hero-pet.png"
        alt="Pet recém-finalizado na Amigos de Patas"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "left center" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(100deg, rgba(18,41,77,.30) 0%, rgba(18,41,77,.55) 40%, rgba(18,41,77,.90) 100%)",
        }}
      />
      <PawField tone="light" density={6} opacity={1.1} />
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "var(--container)",
          margin: "0 auto",
          padding: "176px var(--gutter) var(--space-24) var(--gutter)",
          display: "grid",
          justifyContent: "end",
        }}
      >
        <div
          data-hero-content
          style={{
            maxWidth: 480,
            display: "grid",
            justifyItems: "end",
            textAlign: "right",
            gap: "var(--space-6)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "var(--text-4xl)",
              lineHeight: 1.08,
              color: "var(--white)",
              textWrap: "pretty",
            }}
          >
            SEU PET BEM CUIDADO. E DO JEITINHO QUE VOCÊ GOSTA.
          </h1>
          <p
            style={{
              margin: 0,
              font: "var(--type-body)",
              fontSize: "var(--text-md)",
              color: "var(--white)",
            }}
          >
            Banho e tosa com carinho, paciência e capricho para seu pet sair cheiroso, bem escovado e lindo de verdade.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap", justifyContent: "flex-end" }}>
            <Button variant="cta" size="lg" icon="message-circle" onClick={onQuote}>
              Pedir orçamento
            </Button>
            <Button variant="onDark" size="lg" href="#servicos">
              Ver serviços
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
