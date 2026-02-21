"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        backgroundColor: "#0A0A0A",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Left: Content ─────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "clamp(2rem, 5vw, 5rem)",
          paddingTop: "120px",
          paddingBottom: "clamp(3rem, 6vw, 5rem)",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Label */}
        <p
          style={{
            fontSize: "0.6875rem",
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#C9A646",
            marginBottom: "2rem",
          }}
        >
          CEO · Founder · Operator
        </p>

        {/* Name */}
        <h1
          style={{
            fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
            fontWeight: 500,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            color: "#FFFFFF",
            marginBottom: "1.5rem",
          }}
        >
          Chris
          <br />
          Augustine
        </h1>

        {/* Descriptor — yellow dots as separators */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            flexWrap: "wrap",
            marginBottom: "2.5rem",
          }}
        >
          {["Retail", "Growth", "Discipline", "Ownership"].map((word, i, arr) => (
            <span key={word} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                {word}
              </span>
              {i < arr.length - 1 && (
                <span
                  style={{
                    width: "3px",
                    height: "3px",
                    borderRadius: "50%",
                    backgroundColor: "#C9A646",
                    display: "inline-block",
                    flexShrink: 0,
                  }}
                />
              )}
            </span>
          ))}
        </div>

        {/* Statement */}
        <p
          style={{
            fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
            fontWeight: 400,
            lineHeight: 1.6,
            color: "rgba(255,255,255,0.45)",
            maxWidth: "460px",
            marginBottom: "3rem",
          }}
        >
          Building retail systems, scalable brands, and structured
          leadership across business and life.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link
            href="/work"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "#C9A646",
              color: "#0A0A0A",
              padding: "0.875rem 2rem",
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
          >
            View Work
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>

          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "transparent",
              color: "#FFFFFF",
              padding: "0.875rem 2rem",
              fontSize: "0.6875rem",
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.15)",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.4)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)")}
          >
            Book Meeting
          </Link>
        </div>

        {/* Bottom rule with scroll hint */}
        <div
          style={{
            marginTop: "4rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <div style={{ width: "32px", height: "1px", backgroundColor: "#1F1F1F" }} />
          <span
            style={{
              fontSize: "0.625rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
            }}
          >
            Scroll
          </span>
        </div>
      </div>

      {/* ── Right: Image ───────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#111111",
        }}
      >
        {/* Dummy portrait — swap src with real photo when ready */}
        <img
          src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=85&auto=format&fit=crop"
          alt="Chris Augustine"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            filter: "grayscale(20%) contrast(1.05)",
          }}
        />

        {/* Top fade — darkens nav zone */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.35) 20%, transparent 42%)",
          }}
        />

        {/* Bottom fade into black */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, transparent 45%, rgba(10,10,10,0.6) 80%, #0A0A0A 100%)",
          }}
        />

        {/* Left edge fade into left column */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to right, #0A0A0A 0%, transparent 18%)",
          }}
        />

        {/* Vertical yellow accent bar — right edge */}
        <div
          style={{
            position: "absolute",
            top: "15%",
            bottom: "15%",
            right: 0,
            width: "2px",
            backgroundColor: "#C9A646",
            opacity: 0.4,
          }}
        />
      </div>

      {/* ── Decorative: thin horizontal rule at bottom ─────── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          backgroundColor: "#1F1F1F",
        }}
      />

      {/* ── Mobile styles ──────────────────────────────────── */}
      <style>{`
        @media (max-width: 768px) {
          section {
            grid-template-columns: 1fr !important;
          }
          section > div:last-of-type {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
