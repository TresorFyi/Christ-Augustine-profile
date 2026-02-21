"use client";

import Link from "next/link";

const NAV = [
  { href: "/about",    label: "About"    },
  { href: "/work",     label: "Work"     },
  { href: "/thinking", label: "Thinking" },
  { href: "/gallery",  label: "Gallery"  },
  { href: "/contact",  label: "Contact"  },
];

const SOCIAL = [
  {
    href: "mailto:chris@chrisaugustine.com",
    label: "Email",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1" y="3" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1" y="1" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M4 6v4M4 4.5v.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M7 10V7.5c0-1 .5-1.5 1.5-1.5S10 6.5 10 7.5V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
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
        {/* ── Top block ────────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "3rem",
            padding: "clamp(3.5rem, 6vw, 5.5rem) 0 clamp(2.5rem, 4vw, 4rem)",
            borderBottom: "1px solid #1F1F1F",
            alignItems: "end",
          }}
          className="footer-top"
        >
          {/* Left: identity */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Link
              href="/"
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 500,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
                textDecoration: "none",
                lineHeight: 1,
              }}
            >
              Chris Augustine
            </Link>
            <p
              style={{
                fontSize: "0.625rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#C9A646",
                margin: 0,
              }}
            >
              Retail · Growth · Discipline · Ownership
            </p>
          </div>

          {/* Right: nav links */}
          <nav
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.625rem",
              alignItems: "flex-end",
            }}
          >
            {NAV.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{
                  fontSize: "0.6875rem",
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#FFFFFF")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)")}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Bottom bar ───────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1.75rem 0",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          {/* Copyright + location */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
            <span
              style={{
                fontSize: "0.625rem",
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.2)",
              }}
            >
              © {new Date().getFullYear()} Chris Augustine. All rights reserved.
            </span>
            <span
              style={{
                fontSize: "0.625rem",
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                gap: "0.375rem",
              }}
            >
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none" style={{ flexShrink: 0 }}>
                <circle cx="4.5" cy="4.5" r="3.5" stroke="currentColor" strokeWidth="1"/>
                <path d="M4.5 2v2.5l1.5 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              </svg>
              United States
            </span>
          </div>

          {/* Social icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            {SOCIAL.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "rgba(255,255,255,0.25)",
                  textDecoration: "none",
                  fontSize: "0.625rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A646")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.25)")}
              >
                {icon}
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .footer-top {
            grid-template-columns: 1fr !important;
          }
          .footer-top > nav {
            align-items: flex-start !important;
            flex-direction: row !important;
            flex-wrap: wrap !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
