"use client";

import { useState } from "react";
import Link from "next/link";

const FEATURED = {
  category: "Retail Strategy",
  title: "Why Most Retail Expansions Fail Before They Start",
  excerpt:
    "The mistake isn't the location or the capital — it's the missing system. Before you open door number two, you need an operating model that runs without you.",
  date: "Jan 2024",
  readTime: "8 min read",
  img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80&auto=format&fit=crop",
};

const POSTS = [
  {
    category: "Ownership Mindset",
    title: "The Equity Trap: Why Operators Stay Employees",
    date: "Dec 2023",
    readTime: "6 min",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=75&auto=format&fit=crop",
  },
  {
    category: "Discipline & Leadership",
    title: "Structure Is Not a Constraint. It Is the Strategy.",
    date: "Nov 2023",
    readTime: "5 min",
    img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=75&auto=format&fit=crop",
  },
  {
    category: "Health & Performance",
    title: "The Body Is the Business. Treat It That Way.",
    date: "Oct 2023",
    readTime: "4 min",
    img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=75&auto=format&fit=crop",
  },
  {
    category: "Fatherhood & Structure",
    title: "What I Teach My Kids About Ownership Before Age 10",
    date: "Sep 2023",
    readTime: "7 min",
    img: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=400&q=75&auto=format&fit=crop",
  },
];

function PostRow({ post, index }: { post: (typeof POSTS)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "64px 1fr auto",
        gap: "1.25rem",
        alignItems: "center",
        padding: "1.375rem 0",
        borderBottom: "1px solid #1F1F1F",
        cursor: "pointer",
        transition: "background-color 0.2s",
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: "64px",
          height: "64px",
          overflow: "hidden",
          flexShrink: 0,
          position: "relative",
        }}
      >
        <img
          src={post.img}
          alt={post.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            filter: "grayscale(40%)",
            transform: hovered ? "scale(1.08)" : "scale(1)",
            transition: "transform 0.4s ease",
          }}
        />
      </div>

      {/* Text */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", minWidth: 0 }}>
        <span
          style={{
            fontSize: "0.5625rem",
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#C9A646",
          }}
        >
          {post.category}
        </span>
        <p
          style={{
            fontSize: "0.9375rem",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            lineHeight: 1.3,
            color: hovered ? "#FFFFFF" : "rgba(255,255,255,0.75)",
            margin: 0,
            transition: "color 0.2s",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {post.title}
        </p>
        <span
          style={{
            fontSize: "0.625rem",
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          {post.date} · {post.readTime}
        </span>
      </div>

      {/* Arrow */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        style={{
          color: hovered ? "#C9A646" : "rgba(255,255,255,0.2)",
          transition: "color 0.2s, transform 0.2s",
          transform: hovered ? "translateX(3px)" : "translateX(0)",
          flexShrink: 0,
        }}
      >
        <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

export default function Thinking() {
  const [featuredHovered, setFeaturedHovered] = useState(false);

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
            05
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#1F1F1F" }} />
          <span style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>
            Thinking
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
            Ideas worth
            <br />
            <span style={{ color: "rgba(255,255,255,0.25)" }}>operating on.</span>
          </h2>

          <Link
            href="/thinking"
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
            Read All Insights
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* ── Content grid ─────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(2rem, 4vw, 4rem)",
            paddingBottom: "clamp(4rem, 7vw, 6rem)",
            alignItems: "start",
          }}
          className="thinking-grid"
        >
          {/* Left: Featured post */}
          <div
            onMouseEnter={() => setFeaturedHovered(true)}
            onMouseLeave={() => setFeaturedHovered(false)}
            style={{ cursor: "pointer" }}
          >
            {/* Image */}
            <div
              style={{
                position: "relative",
                aspectRatio: "3/2",
                overflow: "hidden",
                backgroundColor: "#111111",
                marginBottom: "1.75rem",
              }}
            >
              <img
                src={FEATURED.img}
                alt={FEATURED.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  filter: "grayscale(25%) contrast(1.05)",
                  transform: featuredHovered ? "scale(1.03)" : "scale(1)",
                  transition: "transform 0.6s ease",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 60%)",
                }}
              />
              {/* Featured badge */}
              <div
                style={{
                  position: "absolute",
                  top: "1rem",
                  left: "1rem",
                  backgroundColor: "#C9A646",
                  color: "#0A0A0A",
                  fontSize: "0.5625rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  padding: "0.3rem 0.625rem",
                }}
              >
                Featured
              </div>
            </div>

            {/* Meta */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.875rem" }}>
              <span
                style={{
                  fontSize: "0.5625rem",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#C9A646",
                }}
              >
                {FEATURED.category}
              </span>
              <span style={{ width: "2px", height: "2px", borderRadius: "50%", backgroundColor: "#1F1F1F" }} />
              <span style={{ fontSize: "0.625rem", letterSpacing: "0.08em", color: "rgba(255,255,255,0.25)" }}>
                {FEATURED.date} · {FEATURED.readTime}
              </span>
            </div>

            <h3
              style={{
                fontSize: "clamp(1.125rem, 1.8vw, 1.5rem)",
                fontWeight: 500,
                letterSpacing: "-0.015em",
                lineHeight: 1.25,
                color: featuredHovered ? "#FFFFFF" : "rgba(255,255,255,0.85)",
                margin: "0 0 0.875rem",
                transition: "color 0.2s",
              }}
            >
              {FEATURED.title}
            </h3>

            <p
              style={{
                fontSize: "0.875rem",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.4)",
                margin: "0 0 1.25rem",
              }}
            >
              {FEATURED.excerpt}
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.625rem",
                fontWeight: 500,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: featuredHovered ? "#C9A646" : "rgba(255,255,255,0.35)",
                transition: "color 0.2s",
              }}
            >
              Read Article
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Right: Post list */}
          <div style={{ borderTop: "1px solid #1F1F1F" }}>
            {POSTS.map((post, i) => (
              <PostRow key={i} post={post} index={i} />
            ))}

            {/* CTA row */}
            <div style={{ paddingTop: "2rem" }}>
              <Link
                href="/thinking"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "0.625rem",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A646")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)")}
              >
                View all posts
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .thinking-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
