"use client";

import { useState } from "react";
import Link from "next/link";

const WORK = [
  {
    id: 1,
    category: "Retail Expansion",
    title: "Scaling a Regional Brand to 18 Locations",
    description:
      "Full-cycle expansion strategy — site selection, buildout frameworks, and operating systems that allowed rapid, profitable growth.",
    year: "2023",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80&auto=format&fit=crop",
    size: "large",
  },
  {
    id: 2,
    category: "Brand Scaling",
    title: "Repositioning a Legacy Retail Identity",
    description:
      "Brand architecture overhaul — visual identity, store experience, and digital presence rebuilt for a new market position.",
    year: "2023",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&auto=format&fit=crop",
    size: "small",
  },
  {
    id: 3,
    category: "Market Growth",
    title: "Entering 3 New Markets in 14 Months",
    description:
      "Market feasibility, competitive analysis, and phased entry execution across three distinct metro markets.",
    year: "2022",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&auto=format&fit=crop",
    size: "small",
  },
  {
    id: 4,
    category: "Strategy Execution",
    title: "Building an Operator-Owned Franchise Model",
    description:
      "Designed the equity and operational structure that gave frontline operators ownership stakes and accountability.",
    year: "2022",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80&auto=format&fit=crop",
    size: "wide",
  },
];

function WorkCard({
  item,
  aspectRatio,
}: {
  item: (typeof WORK)[0];
  aspectRatio: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        aspectRatio,
        overflow: "hidden",
        backgroundColor: "#111111",
        cursor: "pointer",
      }}
    >
      {/* Image */}
      <img
        src={item.img}
        alt={item.title}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          filter: `grayscale(${hovered ? "0%" : "30%"}) contrast(1.05)`,
          transform: hovered ? "scale(1.03)" : "scale(1)",
          transition: "filter 0.5s ease, transform 0.6s ease",
        }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: hovered
            ? "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.3) 60%, transparent 100%)"
            : "linear-gradient(to top, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 50%, transparent 100%)",
          transition: "background 0.4s ease",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "clamp(1.25rem, 2.5vw, 2rem)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top: category + year */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span
            style={{
              fontSize: "0.625rem",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C9A646",
              backgroundColor: "rgba(10,10,10,0.6)",
              padding: "0.375rem 0.75rem",
            }}
          >
            {item.category}
          </span>
          <span
            style={{
              fontSize: "0.625rem",
              letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            {item.year}
          </span>
        </div>

        {/* Bottom: title + description */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          <h3
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.375rem)",
              fontWeight: 500,
              letterSpacing: "-0.015em",
              lineHeight: 1.2,
              color: "#FFFFFF",
              margin: 0,
            }}
          >
            {item.title}
          </h3>

          <p
            style={{
              fontSize: "0.8125rem",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.55)",
              margin: 0,
              maxWidth: "480px",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(6px)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}
          >
            {item.description}
          </p>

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
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateX(0)" : "translateX(-6px)",
              transition: "opacity 0.35s ease 0.05s, transform 0.35s ease 0.05s",
            }}
          >
            View Case
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Yellow left border on hover */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "2px",
          height: "100%",
          backgroundColor: "#C9A646",
          transform: hovered ? "scaleY(1)" : "scaleY(0)",
          transformOrigin: "top",
          transition: "transform 0.4s ease",
        }}
      />
    </div>
  );
}

export default function SelectedWork() {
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
          <span style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A646" }}>
            04
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#1F1F1F" }} />
          <span style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>
            Selected Work
          </span>
        </div>

        {/* ── Heading row ──────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            padding: "clamp(3rem, 5vw, 5rem) 0 clamp(2.5rem, 4vw, 4rem)",
            gap: "2rem",
            flexWrap: "wrap",
          }}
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
            Proof of work.
            <br />
            <span style={{ color: "rgba(255,255,255,0.25)" }}>Not just claims.</span>
          </h2>

          <Link
            href="/work"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.625rem",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.5)",
              textDecoration: "none",
              borderBottom: "1px solid #1F1F1F",
              paddingBottom: "0.375rem",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#C9A646";
              (e.currentTarget as HTMLElement).style.borderColor = "#C9A646";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)";
              (e.currentTarget as HTMLElement).style.borderColor = "#1F1F1F";
            }}
          >
            View All Work
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* ── Grid ─────────────────────────────────────────── */}
        {/* Row 1: large (2fr) + small + small (1fr each) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "1px",
            backgroundColor: "#1F1F1F",
            marginBottom: "1px",
          }}
          className="work-row-1"
        >
          <WorkCard item={WORK[0]} aspectRatio="4/3" />
          <WorkCard item={WORK[1]} aspectRatio="auto" />
          <WorkCard item={WORK[2]} aspectRatio="auto" />
        </div>

        {/* Row 2: full-width card */}
        <div
          style={{
            backgroundColor: "#1F1F1F",
          }}
        >
          <WorkCard item={WORK[3]} aspectRatio="21/6" />
        </div>

        {/* ── CTA ──────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "clamp(3rem, 5vw, 4.5rem) 0",
          }}
        >
          <Link
            href="/work"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              fontSize: "0.6875rem",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#FFFFFF",
              textDecoration: "none",
              border: "1px solid #1F1F1F",
              padding: "1.125rem 2.5rem",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#C9A646";
              (e.currentTarget as HTMLElement).style.color = "#C9A646";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#1F1F1F";
              (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
            }}
          >
            View All Work
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .work-row-1 {
            grid-template-columns: 1fr 1fr !important;
          }
          .work-row-1 > div:first-child {
            grid-column: span 2;
          }
        }
        @media (max-width: 560px) {
          .work-row-1 {
            grid-template-columns: 1fr !important;
          }
          .work-row-1 > div:first-child {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  );
}
