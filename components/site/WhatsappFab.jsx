"use client";

import React from "react";
import { Icon } from "../core/Icon.jsx";

export function WhatsappFab({ onQuote }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onQuote}
      aria-label="Pedir orçamento pelo WhatsApp"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "fixed",
        right: 28,
        bottom: 28,
        zIndex: 50,
        width: 64,
        height: 64,
        borderRadius: "var(--radius-circle)",
        border: "none",
        cursor: "pointer",
        background: "var(--whatsapp)",
        color: "#04351A",
        display: "grid",
        placeItems: "center",
        boxShadow: "var(--shadow-lg)",
        transform: hover ? "var(--lift-hover)" : undefined,
        transition: "var(--transition-control)",
      }}
    >
      <Icon name="message-circle" size={30} />
    </button>
  );
}
