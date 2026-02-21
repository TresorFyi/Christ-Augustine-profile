"use client";

import { useState } from "react";
import Link from "next/link";

const OFFERINGS = [
  { label: "Consulting", note: "Retail systems & expansion" },
  { label: "Advisory",   note: "Ongoing strategic counsel" },
  { label: "Partnerships", note: "Brands & founders seeking growth" },
];

export default function Booking() {
  const [btnHovered, setBtnHovered] = useState(false);

  return (
    <section
      style={{
        backgroundColor: "#0A0A0A",
        borderTop: "1px solid #1F1F1F",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background grid texture */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(#1F1F1F 1px, transparent 1px), linear-gradient(90deg, #1F1F1F 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.18,
          pointerEvents: "none",
        }}
      />

      {/* Large watermark text */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          right: "-2%",
          bottom: "-8%",
          fontSize: "clamp(8rem, 18vw, 18rem)",
          fontWeight: 600,
          letterSpacing: "-0.05em",
          color: "rgba(255,255,255,0.025)",
          lineHeight: 1,
          userSelect: "none",
          whiteSpace: "nowrap",
        }}
      >
        CA
      </div>

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 5rem)",
          position: "relative",
          zIndex: 1,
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
            07
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#1F1F1F" }} />
          <span style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>
            Work With Chris
          </span>
        </div>

        {/* ── Main content ─────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(3rem, 6vw, 8rem)",
            padding: "clamp(4rem, 8vw, 7rem) 0",
            alignItems: "center",
          }}
          className="booking-grid"
        >
          {/* Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            <div>
              <p
                style={{
                  fontSize: "0.6875rem",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#C9A646",
                  marginBottom: "1.5rem",
                }}
              >
                Ready to build?
              </p>

              <h2
                style={{
                  fontSize: "clamp(2.25rem, 4.5vw, 4rem)",
                  fontWeight: 500,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.05,
                  color: "#FFFFFF",
                  margin: 0,
                }}
              >
                Work
                <br />
                With Chris.
              </h2>
            </div>

            <p
              style={{
                fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                fontWeight: 400,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.45)",
                maxWidth: "440px",
                margin: 0,
              }}
            >
              Consulting, advisory, and strategic growth partnerships for
              brands and founders seeking structured expansion. Every
              engagement is built for results — not conversation.
            </p>

            {/* Offerings list */}
            <div style={{ borderTop: "1px solid #1F1F1F" }}>
              {OFFERINGS.map(({ label, note }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1.125rem 0",
                    borderBottom: "1px solid #1F1F1F",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      letterSpacing: "0.04em",
                      color: "#FFFFFF",
                    }}
                  >
                    {label}
                  </span>
                  <span
                    style={{
                      fontSize: "0.6875rem",
                      letterSpacing: "0.06em",
                      color: "rgba(255,255,255,0.3)",
                    }}
                  >
                    {note}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: CTA card */}
          <div
            style={{
              border: "1px solid #1F1F1F",
              padding: "clamp(2rem, 4vw, 3.5rem)",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
              position: "relative",
            }}
          >
            {/* Yellow top accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "40%",
                height: "2px",
                backgroundColor: "#C9A646",
              }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <h3
                style={{
                  fontSize: "clamp(1.25rem, 2vw, 1.75rem)",
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                  margin: 0,
                }}
              >
                Book a Strategy Session
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,0.4)",
                  margin: 0,
                }}
              >
                30 minutes. No fluff. Arrive with a problem,
                leave with a framework.
              </p>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "#1F1F1F" }} />

            {/* Details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { icon: "◎", text: "Available for select consulting engagements" },
                { icon: "◎", text: "Brand founders & retail operators only" },
                { icon: "◎", text: "Response within 48 hours" },
              ].map(({ icon, text }) => (
                <div
                  key={text}
                  style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}
                >
                  <span style={{ color: "#C9A646", fontSize: "0.625rem", lineHeight: 1.7, flexShrink: 0 }}>
                    {icon}
                  </span>
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      lineHeight: 1.6,
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/contact"
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.625rem",
                backgroundColor: btnHovered ? "#b8952e" : "#C9A646",
                color: "#0A0A0A",
                padding: "1.125rem 2rem",
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "background-color 0.2s",
                marginTop: "0.5rem",
              }}
            >
              Book Meeting
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            <p
              style={{
                fontSize: "0.625rem",
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.2)",
                textAlign: "center",
                margin: 0,
              }}
            >
              Calendly link opens in a new tab
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .booking-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
