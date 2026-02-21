"use client";

import { useEffect, useRef, useState } from "react";

const METRICS = [
  {
    value: 24,
    suffix: "+",
    label: "Retail Stores Scaled",
    sub: "Across multiple markets",
  },
  {
    value: 8,
    suffix: "",
    label: "Markets Expanded",
    sub: "Regional & national growth",
  },
  {
    value: 200,
    suffix: "+",
    label: "Team Members Led",
    sub: "Operators, managers, staff",
  },
  {
    value: 15,
    suffix: "+",
    label: "Years in Retail",
    sub: "& Brand Strategy",
  },
];

function useCountUp(target: number, duration = 1400, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);

  return count;
}

function MetricCard({
  value,
  suffix,
  label,
  sub,
  index,
  active,
}: (typeof METRICS)[0] & { index: number; active: boolean }) {
  const count = useCountUp(value, 1200 + index * 150, active);

  return (
    <div
      style={{
        padding: "clamp(2rem, 4vw, 3.5rem) clamp(1.5rem, 3vw, 2.5rem)",
        borderRight: "1px solid #1F1F1F",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        position: "relative",
      }}
      className="metric-card"
    >
      {/* Yellow top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "2px",
          backgroundColor: "#1F1F1F",
        }}
      >
        <div
          style={{
            height: "100%",
            width: active ? "100%" : "0%",
            backgroundColor: "#C9A646",
            transition: `width 1s ease ${index * 0.15}s`,
          }}
        />
      </div>

      {/* Number */}
      <div
        style={{
          fontSize: "clamp(3rem, 6vw, 5.5rem)",
          fontWeight: 500,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          color: "#FFFFFF",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {count}
        <span style={{ color: "#C9A646" }}>{suffix}</span>
      </div>

      {/* Label */}
      <div
        style={{
          fontSize: "0.8125rem",
          fontWeight: 500,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "#FFFFFF",
          lineHeight: 1.3,
        }}
      >
        {label}
      </div>

      {/* Sub */}
      <div
        style={{
          fontSize: "0.6875rem",
          letterSpacing: "0.08em",
          color: "rgba(255,255,255,0.3)",
          marginTop: "0.25rem",
        }}
      >
        {sub}
      </div>
    </div>
  );
}

export default function Metrics() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      style={{
        backgroundColor: "#0A0A0A",
        borderTop: "1px solid #1F1F1F",
      }}
      ref={ref}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 5rem)",
        }}
      >
        {/* Section header */}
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
            02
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
            What He Has Built
          </span>
        </div>

        {/* Heading row */}
        <div
          style={{
            padding: "clamp(3rem, 5vw, 5rem) 0 clamp(2rem, 4vw, 3rem)",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 500,
              letterSpacing: "-0.025em",
              color: "rgba(255,255,255,0.15)",
              margin: 0,
              maxWidth: "600px",
            }}
          >
            The numbers speak.{" "}
            <span style={{ color: "#FFFFFF" }}>The structure remains.</span>
          </h2>
        </div>

        {/* Metrics grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            borderLeft: "1px solid #1F1F1F",
            borderBottom: "1px solid #1F1F1F",
            marginBottom: "clamp(4rem, 7vw, 6rem)",
          }}
          className="metrics-grid"
        >
          {METRICS.map((m, i) => (
            <MetricCard key={m.label} {...m} index={i} active={active} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .metric-card:nth-child(2) {
            border-right: none !important;
          }
        }
        @media (max-width: 480px) {
          .metrics-grid {
            grid-template-columns: 1fr !important;
          }
          .metric-card {
            border-right: none !important;
          }
        }
      `}</style>
    </section>
  );
}
