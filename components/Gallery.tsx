"use client";

import { useState } from "react";
import Link from "next/link";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85&auto=format&fit=crop",
    label: "Boardroom",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=85&auto=format&fit=crop",
    label: "Speaking",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=85&auto=format&fit=crop",
    label: "Leadership",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=85&auto=format&fit=crop",
    label: "Travel",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=85&auto=format&fit=crop",
    label: "Discipline",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=85&auto=format&fit=crop",
    label: "Strategy",
    span: "col-span-1 row-span-1",
  },
];

function GalleryCell({ src, label }: { src: string; label: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#111",
        cursor: "pointer",
      }}
    >
      <img
        src={src}
        alt={label}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
          filter: hovered ? "grayscale(0%) contrast(1.05)" : "grayscale(35%) contrast(1.05)",
          transform: hovered ? "scale(1.04)" : "scale(1)",
          transition: "filter 0.5s ease, transform 0.6s ease",
        }}
      />

      {/* Persistent dark vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 50%)",
        }}
      />

      {/* Hover overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(10,10,10,0.25)",
          opacity: hovered ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Label */}
      <div
        style={{
          position: "absolute",
          bottom: "1rem",
          left: "1rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <div
          style={{
            width: "4px",
            height: "4px",
            borderRadius: "50%",
            backgroundColor: "#C9A646",
            flexShrink: 0,
            opacity: hovered ? 1 : 0.5,
            transition: "opacity 0.3s",
          }}
        />
        <span
          style={{
            fontSize: "0.5625rem",
            fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: hovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.45)",
            transition: "color 0.3s",
          }}
        >
          {label}
        </span>
      </div>

      {/* Yellow top border on hover */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          backgroundColor: "#C9A646",
          transform: hovered ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.4s ease",
        }}
      />
    </div>
  );
}

export default function Gallery() {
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
            06
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#1F1F1F" }} />
          <span style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>
            Presence
          </span>
        </div>

        {/* ── Heading row ──────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            padding: "clamp(3rem, 5vw, 5rem) 0 clamp(2.5rem, 4vw, 3.5rem)",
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
            The work shows
            <br />
            <span style={{ color: "rgba(255,255,255,0.25)" }}>in the room.</span>
          </h2>

          <Link
            href="/gallery"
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
            View Gallery
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* ── Bento grid ───────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "280px 280px",
            gap: "2px",
            backgroundColor: "#1F1F1F",
            marginBottom: "clamp(4rem, 7vw, 6rem)",
          }}
          className="gallery-grid"
        >
          {/* [0] Large — spans 2 cols × 2 rows */}
          <div style={{ gridColumn: "1 / 3", gridRow: "1 / 3" }}>
            <GalleryCell {...IMAGES[0]} />
          </div>

          {/* [1] Top-right, col 3 × 1 row */}
          <div style={{ gridColumn: "3 / 4", gridRow: "1 / 2" }}>
            <GalleryCell {...IMAGES[1]} />
          </div>

          {/* [2] Top-right, col 4 × 1 row */}
          <div style={{ gridColumn: "4 / 5", gridRow: "1 / 2" }}>
            <GalleryCell {...IMAGES[2]} />
          </div>

          {/* [3] Tall — col 3, spans 1 row */}
          <div style={{ gridColumn: "3 / 4", gridRow: "2 / 3" }}>
            <GalleryCell {...IMAGES[3]} />
          </div>

          {/* [4] Bottom right top */}
          <div style={{ gridColumn: "4 / 5", gridRow: "2 / 3" }}>
            <GalleryCell {...IMAGES[4]} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            grid-template-rows: repeat(3, 220px) !important;
          }
          .gallery-grid > div:nth-child(1) { grid-column: 1 / 3 !important; grid-row: 1 / 2 !important; }
          .gallery-grid > div:nth-child(2) { grid-column: 1 / 2 !important; grid-row: 2 / 3 !important; }
          .gallery-grid > div:nth-child(3) { grid-column: 2 / 3 !important; grid-row: 2 / 3 !important; }
          .gallery-grid > div:nth-child(4) { grid-column: 1 / 2 !important; grid-row: 3 / 4 !important; }
          .gallery-grid > div:nth-child(5) { grid-column: 2 / 3 !important; grid-row: 3 / 4 !important; }
        }
        @media (max-width: 560px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: repeat(5, 220px) !important;
          }
          .gallery-grid > div {
            grid-column: 1 / 2 !important;
          }
          .gallery-grid > div:nth-child(1) { grid-row: 1 / 2 !important; }
          .gallery-grid > div:nth-child(2) { grid-row: 2 / 3 !important; }
          .gallery-grid > div:nth-child(3) { grid-row: 3 / 4 !important; }
          .gallery-grid > div:nth-child(4) { grid-row: 4 / 5 !important; }
          .gallery-grid > div:nth-child(5) { grid-row: 5 / 6 !important; }
        }
      `}</style>
    </section>
  );
}
