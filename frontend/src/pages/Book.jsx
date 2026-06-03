import { useState } from "react";
import { motion } from "framer-motion";

const BOOKS = [
  { title: "Design Thinking", h: 320, w: 80, bg: "#0C447C" },
  { title: "Python Deep Dive", h: 288, w: 64, bg: "#185FA5" },
  { title: "Systems Architecture", h: 352, w: 90, bg: "#042C53", border: "0.5px solid #0C447C" },
  { title: "Lean Startup", h: 260, w: 56, bg: "#0A3A6B" },
  { title: "Art of Code", h: 312, w: 76, bg: "#185FA5" },
  { title: "Data Science", h: 280, w: 68, bg: "#0C447C" },
];

export default function HeroSection() {
  const [search, setSearch] = useState("");

  return (
    <section
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: "#042C53",
        minHeight: "100vh",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Corner accents */}
      <span
        style={{
          position: "absolute", top: 52, left: 52,
          width: 28, height: 28,
          borderTop: "0.5px solid rgba(55,138,221,0.35)",
          borderLeft: "0.5px solid rgba(55,138,221,0.35)",
          zIndex: 2,
        }}
      />
      <span
        style={{
          position: "absolute", bottom: 52, right: 52,
          width: 28, height: 28,
          borderBottom: "0.5px solid rgba(55,138,221,0.35)",
          borderRight: "0.5px solid rgba(55,138,221,0.35)",
          zIndex: 2,
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "100vh",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            padding: "80px 48px 80px 52px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(133,183,235,0.12)",
              border: "0.5px solid rgba(133,183,235,0.3)",
              borderRadius: 100,
              padding: "5px 14px",
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#85B7EB",
              fontWeight: 500,
              width: "fit-content",
              marginBottom: 28,
            }}
          >
            <span
              style={{
                width: 5, height: 5,
                borderRadius: "50%",
                background: "#85B7EB",
              }}
            />
            Digital Library
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(40px, 5vw, 62px)",
              lineHeight: 1.08,
              fontWeight: 900,
              color: "#E6F1FB",
              letterSpacing: "-1.5px",
              margin: "0 0 8px",
            }}
          >
            Books that
            <br />
            <em style={{ fontStyle: "italic", color: "#378ADD" }}>shape</em>
          </h1>
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(40px, 5vw, 62px)",
              lineHeight: 1.08,
              fontWeight: 700,
              fontStyle: "italic",
              color: "#185FA5",
              letterSpacing: "-1px",
              margin: "0 0 28px",
            }}
          >
            the curious mind.
          </p>

          {/* Description */}
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.8,
              color: "#5B8BB8",
              maxWidth: 400,
              marginBottom: 36,
              fontWeight: 300,
            }}
          >
            Thousands of programming guides, business texts, and educational
            resources — curated for learners who take their craft seriously.
          </p>

          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(255,255,255,0.05)",
              border: "0.5px solid rgba(133,183,235,0.2)",
              borderRadius: 100,
              padding: "0 16px",
              height: 40,
              maxWidth: 340,
              marginBottom: 32,
            }}
          >
            <svg
              width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="#378ADD" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              style={{ flexShrink: 0 }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, author, or topic…"
              style={{
                background: "none",
                border: "none",
                outline: "none",
                color: "#85B7EB",
                fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
                flex: 1,
              }}
            />
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 12, marginBottom: 48 }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "#378ADD",
                color: "#E6F1FB",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.04em",
                padding: "0 24px",
                height: 46,
                borderRadius: 100,
                border: "none",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Explore Library
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                color: "#5B8BB8",
                fontSize: 13,
                fontWeight: 400,
                padding: "0 20px",
                height: 46,
                borderRadius: 100,
                border: "0.5px solid rgba(133,183,235,0.2)",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Read Online
            </motion.button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 36 }}>
            {[
              { num: "12K+", label: "Titles available" },
              { num: "Free", label: "Always & forever" },
              { num: "48h", label: "New arrivals" },
            ].map((s, i) => (
              <div key={s.label} style={{ display: "flex", gap: 36, alignItems: "center" }}>
                {i > 0 && (
                  <div
                    style={{
                      width: "0.5px",
                      background: "rgba(133,183,235,0.12)",
                      height: 36,
                      alignSelf: "center",
                      marginRight: -24,
                    }}
                  />
                )}
                <div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#E6F1FB",
                      lineHeight: 1,
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#185FA5",
                      letterSpacing: "0.04em",
                      marginTop: 3,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Book shelf */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "stretch",
            overflow: "hidden",
          }}
        >
          {/* vertical accent line */}
          <div
            style={{
              position: "absolute", top: 0, left: 0,
              width: "0.5px", height: "100%",
              background:
                "linear-gradient(to bottom, transparent 0%, rgba(55,138,221,0.3) 40%, rgba(55,138,221,0.3) 70%, transparent 100%)",
            }}
          />

          {/* Books */}
          <div
            style={{
              display: "flex",
              gap: 0,
              alignItems: "flex-end",
              padding: "40px 40px 0 20px",
              width: "100%",
            }}
          >
            {BOOKS.map((book) => (
              <motion.div
                key={book.title}
                whileHover={{ y: -14 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                  width: book.w,
                  height: book.h,
                  background: book.bg,
                  border: book.border || "none",
                  borderRadius: "3px 8px 8px 3px",
                  position: "relative",
                  flexShrink: 0,
                  cursor: "pointer",
                  boxShadow: "-3px 0 12px rgba(0,0,0,0.4)",
                }}
              >
                {/* Spine shadow */}
                <div
                  style={{
                    position: "absolute", left: 0, top: 0, bottom: 0,
                    width: 26,
                    background: "rgba(0,0,0,0.25)",
                    borderRadius: "3px 0 0 3px",
                  }}
                />
                {/* Title */}
                <span
                  style={{
                    position: "absolute",
                    bottom: 0, left: 0, right: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    paddingTop: 16,
                    height: "100%",
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 9,
                    color: "rgba(133,183,235,0.4)",
                    letterSpacing: "0.06em",
                  }}
                >
                  {book.title}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Bottom fade */}
          <div
            style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: 130,
              background: "linear-gradient(to top, #042C53 0%, transparent 100%)",
              zIndex: 3,
            }}
          />

          {/* Floating tags */}
          {[
            { label: "4.9", sub: "Average rating", top: 60, right: 20, bottom: undefined, left: undefined },
            { label: "3.2M", sub: "Readers worldwide", bottom: 80, left: 20, top: undefined, right: undefined },
          ].map((tag) => (
            <div
              key={tag.sub}
              style={{
                position: "absolute",
                top: tag.top,
                right: tag.right,
                bottom: tag.bottom,
                left: tag.left,
                background: "rgba(4,44,83,0.9)",
                border: "0.5px solid rgba(55,138,221,0.3)",
                borderRadius: 10,
                padding: "10px 14px",
                zIndex: 10,
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#85B7EB",
                  lineHeight: 1,
                }}
              >
                {tag.label}
              </div>
              <div style={{ fontSize: 10, color: "#185FA5", letterSpacing: "0.06em", marginTop: 2 }}>
                {tag.sub}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}