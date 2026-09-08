"use client";

import React from "react";
import { Icon } from "../core/Icon.jsx";

export function FaqItem({ question, answer, defaultOpen = false }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div
      style={{
        borderRadius: "var(--radius-md)",
        border: "var(--border-width) solid var(--border-sky)",
        overflow: "hidden",
        background: open ? "var(--sky-50)" : "var(--surface-card)",
        transition: "background var(--dur-base) var(--ease-standard)",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          all: "unset",
          boxSizing: "border-box",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
          padding: "var(--space-5) var(--space-6)",
          cursor: "pointer",
          font: "var(--type-subheading)",
          color: "var(--navy-800)",
        }}
        aria-expanded={open}
      >
        <span>{question}</span>
        <span
          style={{
            flex: "none",
            transform: open ? "rotate(180deg)" : "rotate(0)",
            transition: "transform var(--dur-base) var(--ease-out)",
            color: "var(--blue-600)",
          }}
        >
          <Icon name="chevron-down" size={22} />
        </span>
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows var(--dur-slow) var(--ease-out)",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <p
            style={{
              margin: 0,
              padding: "0 var(--space-6) var(--space-5)",
              font: "var(--type-body)",
              color: "var(--text-body)",
              maxWidth: "60ch",
            }}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
