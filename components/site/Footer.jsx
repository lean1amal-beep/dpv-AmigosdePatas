"use client";

import React from "react";
import { Logo } from "../brand/Logo.jsx";
import { Icon } from "../core/Icon.jsx";
import { IconButton } from "../core/IconButton.jsx";

function FooterLink({ children, href = "#" }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        font: "var(--type-body)",
        fontSize: "var(--text-base)",
        color: hover ? "var(--white)" : "var(--sky-200)",
        textDecoration: "none",
        transition: "color var(--dur-base) var(--ease-standard)",
      }}
    >
      {children}
    </a>
  );
}

function FooterCol({ title, children }) {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", alignContent: "start" }}>
      <h3
        style={{
          margin: 0,
          font: "var(--type-label)",
          fontSize: "var(--text-sm)",
          letterSpacing: "var(--tracking-label)",
          textTransform: "uppercase",
          color: "var(--white)",
        }}
      >
        {title}
      </h3>
      <div style={{ display: "grid", gap: "var(--space-4)", justifyItems: "start" }}>{children}</div>
    </div>
  );
}

const CONTACT = [
  { icon: "phone", lines: ["(21) 96811-1072"] },
  { icon: "map-pin", lines: ["Rua Professora Joana D'Arc, LT 9", "Queimados — RJ"] },
  { icon: "clock", lines: ["Horário a confirmar"] },
  { icon: "instagram", lines: ["@amigosdepatasesteticaanimal"] },
];

export function Footer() {
  return (
    <footer style={{ background: "var(--navy-900)", padding: "var(--space-16) var(--gutter) var(--space-8)" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "grid", gap: "var(--space-12)" }}>
        <Logo size={56} tone="onDark" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "var(--space-12)" }}>
          <FooterCol title="Navegação">
            <FooterLink href="#top">Início</FooterLink>
            <FooterLink href="#servicos">Serviços</FooterLink>
            <FooterLink href="#sobre">Sobre</FooterLink>
            <FooterLink href="#depoimentos">Depoimentos</FooterLink>
            <FooterLink href="#mapa">Contato</FooterLink>
          </FooterCol>
          <FooterCol title="Serviços">
            <FooterLink href="#servicos">Banho completo</FooterLink>
            <FooterLink href="#servicos">Tosa na máquina</FooterLink>
            <FooterLink href="#servicos">Tosa na tesoura</FooterLink>
            <FooterLink href="#servicos">Escovação completa</FooterLink>
            <FooterLink href="#servicos">Leva e traz</FooterLink>
          </FooterCol>
          <FooterCol title="Contato">
            {CONTACT.map((r) => (
              <div key={r.icon} style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
                <span style={{ color: "var(--sky-400)", marginTop: 3 }}>
                  <Icon name={r.icon} size={18} />
                </span>
                <span style={{ display: "grid" }}>
                  {r.lines.map((l) => (
                    <span key={l} style={{ font: "var(--type-body)", fontSize: "var(--text-base)", color: "var(--sky-200)" }}>
                      {l}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </FooterCol>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,.14)" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-6)", flexWrap: "wrap" }}>
          <p style={{ margin: 0, font: "var(--type-body-sm)", fontSize: "var(--text-xs)", color: "var(--ink-300)" }}>
            &copy; 2026 Amigos de Patas Est&eacute;tica Animal &middot; Rua Professora Joana D&apos;Arc, LT 9 &middot; Queimados — RJ &middot; (21) 96811-1072
          </p>
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <IconButton
              icon="instagram"
              label="Instagram"
              variant="onDark"
              size="sm"
              href="https://instagram.com/amigosdepatasesteticaanimal"
              target="_blank"
              rel="noopener noreferrer"
            />
            <IconButton icon="message-circle" label="WhatsApp" variant="onDark" size="sm" />
            <IconButton icon="phone" label="Telefone" variant="onDark" size="sm" />
          </div>
        </div>
      </div>
    </footer>
  );
}
