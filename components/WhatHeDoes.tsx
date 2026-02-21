"use client";

import { useState } from "react";

const PILLARS = [
  {
    index: "01",
    title: "Retail Growth",
    tagline: "Build. Scale. Dominate.",
    description:
      "Brand scaling from single-unit operations to multi-market retail empires. Expansion strategy, site selection, retail architecture, and systems that run without you.",
    bullets: [
      "Multi-unit expansion strategy",
      "Retail systems architecture",
      "Brand positioning & identity",
      "Market entry frameworks",
    ],
  },
  {
    index: "02",
    title: "Ownership Strategy",
    tagline: "Equity. Margin. Position.",
    description:
      "Equity thinking baked into every decision. Margin systems designed for long-term wealth, not short-term revenue. Ownership is the strategy.",
    bullets: [
      "Equity structure & positioning",
      "Margin optimization systems",
      "Franchise & licensing models",
      "Long-term wealth architecture",
    ],
  },
  {
    index: "03",
    title: "Leadership & Discipline",
    tagline: "Structure. Decisions. Performance.",
    description:
      "Founder-level performance coaching and decision frameworks. Building operators who think like owners and organizations built around discipline.",
    bullets: [
      "Founder performance systems",
      "Decision-making frameworks",
      "Team structure & accountability",
      "Culture by design",
    ],
  },
  {
    index: "04",
    title: "Wealth & Legacy",
    tagline: "Assets. Mindset. Longevity.",
    description:
      "Asset building with intention. The wealth mindset that separates operators from owners, and owners from generational builders.",
    bullets: [
      "Asset allocation thinking",
      "Generational wealth planning",
      "Business as a wealth vehicle",
      "Legacy systems & succession",
    ],
  },
];

export default function WhatHeDoes() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      style={{
        backgroundColor: "#0A0A0A",
        borderTop: "1px solid #1F1F1F",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 5rem)",
        }}
      >
        {/* ── Section label ───────────────────────────────── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            padding: "1.75rem 0",
            borderBottom: "1px solid #1F1F1F",
          }}
        >
          <span
            style={{
              fontSize: "0.625rem",
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C9A646",
            }}
          >
            03
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#1F1F1F" }} />
          <span
            style={{
              fontSize: "0.625rem",
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.25)",
            }}
          >
            What He Does
          </span>
        </div>

        {/* ── Section heading ──────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            padding: "clamp(3rem, 5vw, 5rem) 0 clamp(3rem, 5vw, 4.5rem)",
            alignItems: "end",
            borderBottom: "1px solid #1F1F1F",
          }}
          className="does-header"
        >
          <h2
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 500,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              color: "#FFFFFF",
              margin: 0,
            }}
          >
            Four pillars.
            <br />
            <span style={{ color: "rgba(255,255,255,0.25)" }}>
              One operating system.
            </span>
          </h2>

          <p
            style={{
              fontSize: "0.9375rem",
              fontWeight: 400,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.4)",
              margin: 0,
              maxWidth: "480px",
              justifySelf: "end",
            }}
          >
            Every engagement, partnership, and consultation is rooted in
            one of these four disciplines. Structured. Intentional. Built
            to compound.
          </p>
        </div>

        {/* ── Four columns ────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            borderBottom: "1px solid #1F1F1F",
          }}
          className="pillars-grid"
        >
          {PILLARS.map((p, i) => {
            const isHovered = hovered === i;

            return (
              <div
                key={p.index}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  borderRight: i < 3 ? "1px solid #1F1F1F" : "none",
                  padding: "clamp(2rem, 3.5vw, 3rem) clamp(1.25rem, 2.5vw, 2rem)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  cursor: "default",
                  transition: "background-color 0.3s ease",
                  backgroundColor: isHovered
                    ? "rgba(201,166,70,0.04)"
                    : "transparent",
                  position: "relative",
                }}
                className="pillar-card"
              >
                {/* Top accent bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    backgroundColor: isHovered ? "#C9A646" : "#1F1F1F",
                    transition: "background-color 0.3s ease",
                  }}
                />

                {/* Index */}
                <span
                  style={{
                    fontSize: "0.625rem",
                    fontWeight: 500,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: isHovered
                      ? "#C9A646"
                      : "rgba(255,255,255,0.2)",
                    transition: "color 0.3s ease",
                    marginTop: "0.5rem",
                  }}
                >
                  {p.index}
                </span>

                {/* Title */}
                <div>
                  <h3
                    style={{
                      fontSize: "clamp(1.1rem, 1.6vw, 1.375rem)",
                      fontWeight: 500,
                      letterSpacing: "-0.015em",
                      color: "#FFFFFF",
                      margin: "0 0 0.5rem",
                      lineHeight: 1.2,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.625rem",
                      fontWeight: 500,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: "#C9A646",
                      margin: 0,
                      opacity: isHovered ? 1 : 0.6,
                      transition: "opacity 0.3s ease",
                    }}
                  >
                    {p.tagline}
                  </p>
                </div>

                {/* Divider */}
                <div
                  style={{
                    height: "1px",
                    backgroundColor: "#1F1F1F",
                  }}
                />

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    lineHeight: 1.7,
                    color: "rgba(255,255,255,0.45)",
                    margin: 0,
                    flexGrow: 1,
                  }}
                >
                  {p.description}
                </p>

                {/* Bullets */}
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.6rem",
                  }}
                >
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.625rem",
                        fontSize: "0.75rem",
                        letterSpacing: "0.02em",
                        color: isHovered
                          ? "rgba(255,255,255,0.7)"
                          : "rgba(255,255,255,0.35)",
                        transition: "color 0.3s ease",
                      }}
                    >
                      <span
                        style={{
                          width: "4px",
                          height: "4px",
                          borderRadius: "50%",
                          backgroundColor: "#C9A646",
                          flexShrink: 0,
                          marginTop: "0.4em",
                          opacity: isHovered ? 1 : 0.4,
                          transition: "opacity 0.3s ease",
                        }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Bottom arrow — appears on hover */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.625rem",
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#C9A646",
                    opacity: isHovered ? 1 : 0,
                    transform: isHovered ? "translateX(0)" : "translateX(-6px)",
                    transition: "opacity 0.3s ease, transform 0.3s ease",
                  }}
                >
                  Learn More
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path
                      d="M2 5h6M5 2l3 3-3 3"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Bottom spacer ────────────────────────────────── */}
        <div style={{ height: "clamp(4rem, 7vw, 6rem)" }} />
      </div>

      <style>{`
        @media (max-width: 900px) {
          .pillars-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .pillar-card:nth-child(2) {
            border-right: none !important;
          }
          .pillar-card:nth-child(3) {
            border-right: 1px solid #1F1F1F !important;
            border-top: 1px solid #1F1F1F;
          }
          .pillar-card:nth-child(4) {
            border-top: 1px solid #1F1F1F;
          }
        }
        @media (max-width: 600px) {
          .pillars-grid {
            grid-template-columns: 1fr !important;
          }
          .pillar-card {
            border-right: none !important;
            border-top: 1px solid #1F1F1F !important;
          }
          .does-header {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
