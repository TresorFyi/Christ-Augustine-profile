"use client";

export default function WhoHeIs() {
  return (
    <section
      style={{
        backgroundColor: "#0A0A0A",
        borderTop: "1px solid #1F1F1F",
      }}
    >
      {/* ── Top rule + section label ─────────────────────── */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 5rem)",
        }}
      >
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
            01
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
            Who He Is
          </span>
        </div>

        {/* ── Main content ────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(3rem, 6vw, 8rem)",
            padding: "clamp(4rem, 8vw, 7rem) 0",
            alignItems: "start",
          }}
          className="who-grid"
        >
          {/* Left: heading + image */}
          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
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
              Operator.
              <br />
              <span style={{ color: "rgba(255,255,255,0.3)" }}>Strategist.</span>
              <br />
              Builder.
            </h2>

            {/* Dummy image — replace with real photo */}
            <div
              style={{
                position: "relative",
                aspectRatio: "4/5",
                backgroundColor: "#111111",
                overflow: "hidden",
                maxWidth: "360px",
              }}
            >
              {/* Dummy image placeholder */}
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=720&q=80&auto=format&fit=crop"
                alt="Chris Augustine"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  filter: "grayscale(30%) contrast(1.05)",
                  display: "block",
                }}
              />
              {/* Overlay tint */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 50%)",
                }}
              />
              {/* Yellow accent corner */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "2px",
                  height: "40%",
                  backgroundColor: "#C9A646",
                }}
              />
            </div>
          </div>

          {/* Right: body text + traits */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2.5rem",
              paddingTop: "0.5rem",
            }}
          >
            <p
              style={{
                fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)",
                fontWeight: 400,
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.65)",
                margin: 0,
              }}
            >
              Chris Augustine is a retail growth strategist, founder, and
              operator focused on scaling brands, structuring expansion, and
              building ownership-driven business ecosystems.
            </p>

            <p
              style={{
                fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)",
                fontWeight: 400,
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.4)",
                margin: 0,
              }}
            >
              Disciplined leadership across retail, finance, health, and
              family. Every decision made with structure, every system built
              for longevity.
            </p>

            {/* Trait list */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0",
                marginTop: "1rem",
                borderTop: "1px solid #1F1F1F",
              }}
            >
              {[
                { trait: "Retail Growth Strategist",  note: "Brand scaling & market expansion"   },
                { trait: "Founder & Operator",        note: "Ownership-driven ecosystems"        },
                { trait: "Disciplined Leader",        note: "Structure, decisions, performance"  },
                { trait: "Family Man",                note: "Faith, fatherhood, and legacy"      },
              ].map(({ trait, note }) => (
                <div
                  key={trait}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1.125rem 0",
                    borderBottom: "1px solid #1F1F1F",
                    gap: "1rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      letterSpacing: "0.04em",
                      color: "#FFFFFF",
                    }}
                  >
                    {trait}
                  </span>
                  <span
                    style={{
                      fontSize: "0.6875rem",
                      letterSpacing: "0.06em",
                      color: "rgba(255,255,255,0.3)",
                      textAlign: "right",
                      flexShrink: 0,
                    }}
                  >
                    {note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .who-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
