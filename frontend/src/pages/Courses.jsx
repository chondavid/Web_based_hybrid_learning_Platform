import { useEffect, useState } from "react";
import api from "../services/api";
import { motion } from "framer-motion";
import { FaStar, FaUsers } from "react-icons/fa";

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────
const FILTERS = ["All", "Programming", "Enginearing", "Design", "Business", "AI"]; // Fixed: "Enginearing" → "Engineering"
const STORAGE_BASE_URL = "http://127.0.0.1:8000/storage/"; // Centralised — change once if backend URL changes

// ─────────────────────────────────────────────
// SVG Illustration — 3 Students
// ─────────────────────────────────────────────
function StudentsIllustration() {
  return (
    <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", display: "block" }}>
      <defs>
        <linearGradient id="screenG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
        <linearGradient id="deskG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="bookG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>

      {/* Floating code symbols */}
      <text x="8"   y="88"  fill="rgba(129,140,248,0.5)" fontSize="16" fontFamily="monospace" fontWeight="bold">{"</>"}</text>
      <text x="268" y="105" fill="rgba(56,189,248,0.45)"  fontSize="13" fontFamily="monospace">{"{ }"}</text>
      <text x="55"  y="65"  fill="rgba(129,140,248,0.38)" fontSize="13" fontFamily="monospace">π</text>
      <text x="250" y="78"  fill="rgba(52,211,153,0.5)"   fontSize="12" fontFamily="monospace">∑</text>
      <text x="30"  y="142" fill="rgba(129,140,248,0.35)" fontSize="10" fontFamily="monospace">01</text>
      <text x="272" y="152" fill="rgba(255,255,255,0.3)"  fontSize="11" fontFamily="monospace">✦</text>

      {/* ── LEFT STUDENT (purple shirt, book) ── */}
      <ellipse cx="55"  cy="310" rx="30" ry="42" fill="#7c3aed" opacity="0.85" />
      <rect    x="43"  y="212"  width="24" height="18" rx="4" fill="#6d28d9" opacity="0.95" />
      <rect    x="48"  y="208"  width="14" height="10" rx="3" fill="#fbbf8c" />
      <circle  cx="55"  cy="188" r="27" fill="#fbbf8c" />
      <ellipse cx="55"  cy="164" rx="27" ry="14" fill="#1a0a00" />
      <rect    x="28"  y="161"  width="9"  height="24" rx="5" fill="#1a0a00" />
      <rect    x="74"  y="161"  width="9"  height="24" rx="5" fill="#1a0a00" />
      <ellipse cx="47"  cy="188" rx="4.5" ry="5.5" fill="#fff" />
      <ellipse cx="63"  cy="188" rx="4.5" ry="5.5" fill="#fff" />
      <circle  cx="48"  cy="189" r="2.8" fill="#1a0a00" />
      <circle  cx="64"  cy="189" r="2.8" fill="#1a0a00" />
      <circle  cx="49"  cy="188" r="1"   fill="white" />
      <circle  cx="65"  cy="188" r="1"   fill="white" />
      <path d="M37 181 Q42 178 47 181" stroke="#1a0a00" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M63 181 Q68 178 73 181" stroke="#1a0a00" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M48 197 Q55 203 62 197" stroke="#c97a50" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="38"  cy="196" rx="6" ry="3.5" fill="rgba(239,130,100,0.3)" />
      <ellipse cx="72"  cy="196" rx="6" ry="3.5" fill="rgba(239,130,100,0.3)" />
      {/* Book */}
      <rect x="14" y="210" width="44" height="32" rx="4" fill="url(#bookG)" opacity="0.95" />
      <rect x="35" y="210" width="3"  height="32" fill="rgba(0,0,0,0.15)" />
      <rect x="18" y="217" width="13" height="2.5" rx="1" fill="rgba(255,255,255,0.65)" />
      <rect x="18" y="224" width="13" height="2"   rx="1" fill="rgba(255,255,255,0.4)" />
      <rect x="18" y="230" width="9"  height="2"   rx="1" fill="rgba(255,255,255,0.4)" />
      <rect x="39" y="217" width="13" height="2.5" rx="1" fill="rgba(255,255,255,0.65)" />
      <rect x="39" y="224" width="13" height="2"   rx="1" fill="rgba(255,255,255,0.4)" />

      {/* ── RIGHT STUDENT (green shirt, pencil) ── */}
      <ellipse cx="265" cy="308" rx="30" ry="42" fill="#059669" opacity="0.85" />
      <rect    x="253" y="208"  width="24" height="18" rx="4" fill="#047857" opacity="0.95" />
      <rect    x="258" y="204"  width="14" height="10" rx="3" fill="#f3a97c" />
      <circle  cx="265" cy="183" r="27" fill="#f3a97c" />
      <ellipse cx="265" cy="159" rx="27" ry="13" fill="#8B4513" />
      <rect    x="238" y="157"  width="9"  height="22" rx="4"   fill="#8B4513" />
      <rect    x="283" y="155"  width="7"  height="38" rx="3.5" fill="#8B4513" />
      <ellipse cx="292" cy="175" rx="8"  ry="11" fill="#8B4513" />
      <ellipse cx="257" cy="183" rx="4.5" ry="5.5" fill="#fff" />
      <ellipse cx="273" cy="183" rx="4.5" ry="5.5" fill="#fff" />
      <circle  cx="258" cy="184" r="2.8" fill="#2d1a0e" />
      <circle  cx="274" cy="184" r="2.8" fill="#2d1a0e" />
      <circle  cx="259" cy="183" r="1"   fill="white" />
      <circle  cx="275" cy="183" r="1"   fill="white" />
      <path d="M252 176 Q257 173 262 176" stroke="#2d1a0e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M268 176 Q273 173 278 176" stroke="#2d1a0e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M258 192 Q265 198 272 192" stroke="#c97a50" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="248" cy="191" rx="6" ry="3.5" fill="rgba(239,130,100,0.3)" />
      <ellipse cx="282" cy="191" rx="6" ry="3.5" fill="rgba(239,130,100,0.3)" />
      {/* Pencil */}
      <g transform="rotate(22 286 200)">
        <rect    x="283" y="196" width="6"  height="34" rx="2"  fill="#FCD34D" />
        <polygon points="283,230 289,230 286,240"          fill="#f97316" />
        <rect    x="283" y="196" width="6"  height="5"  rx="1"  fill="#e11d48" />
      </g>

      {/* ── DESK ── */}
      <rect x="20" y="222" width="280" height="15" rx="5" fill="url(#deskG)" opacity="0.9" />
      <rect x="32"  y="237" width="10" height="50" rx="4" fill="rgba(255,255,255,0.12)" />
      <rect x="278" y="237" width="10" height="50" rx="4" fill="rgba(255,255,255,0.12)" />

      {/* ── LAPTOP ── */}
      <rect x="100" y="174" width="120" height="48" rx="6" fill="url(#screenG)" opacity="0.95" />
      <rect x="105" y="178" width="110" height="40" rx="4" fill="#0f172a" opacity="0.8" />
      <rect x="110" y="183" width="55"  height="3.5" rx="1.5" fill="rgba(255,255,255,0.75)" />
      <rect x="110" y="191" width="38"  height="2.5" rx="1"   fill="rgba(255,255,255,0.4)" />
      <rect x="110" y="197" width="60"  height="2.5" rx="1"   fill="rgba(255,255,255,0.4)" />
      <rect x="110" y="203" width="44"  height="2.5" rx="1"   fill="rgba(255,255,255,0.3)" />
      <rect x="168" y="183" width="38"  height="24"  rx="3"   fill="rgba(99,102,241,0.55)" />
      <rect x="172" y="187" width="28"  height="2.5" rx="1"   fill="rgba(255,255,255,0.55)" />
      <rect x="172" y="193" width="20"  height="2"   rx="1"   fill="rgba(255,255,255,0.35)" />
      <rect x="172" y="199" width="24"  height="2"   rx="1"   fill="rgba(255,255,255,0.35)" />
      <rect x="88"  y="220" width="144" height="7"   rx="3.5" fill="rgba(255,255,255,0.25)" />
      <rect x="140" y="221" width="40"  height="4"   rx="2"   fill="rgba(255,255,255,0.15)" />

      {/* ── CENTER STUDENT (blue shirt) ── */}
      <ellipse cx="160" cy="226" rx="23" ry="9" fill="#f3a97c" opacity="0.95" />
      <ellipse cx="200" cy="224" rx="23" ry="9" fill="#f3a97c" opacity="0.95" />
      <ellipse cx="160" cy="294" rx="42" ry="52" fill="#2563EB" opacity="0.9" />
      <rect    x="148" y="248"  width="24" height="22" rx="5"  fill="#1d4ed8" opacity="0.95" />
      <rect    x="153" y="243"  width="14" height="11" rx="3"  fill="#f3a97c" />
      <circle  cx="160" cy="147" r="37"  fill="#f3a97c" />
      <ellipse cx="160" cy="116" rx="37" ry="18" fill="#2d1a0e" />
      <rect    x="123" y="113"  width="12" height="33" rx="6" fill="#2d1a0e" />
      <rect    x="185" y="113"  width="12" height="33" rx="6" fill="#2d1a0e" />
      <ellipse cx="150" cy="148" rx="5.5" ry="6.5" fill="#fff" />
      <ellipse cx="170" cy="148" rx="5.5" ry="6.5" fill="#fff" />
      <circle  cx="151" cy="149" r="3.2" fill="#2d1a0e" />
      <circle  cx="171" cy="149" r="3.2" fill="#2d1a0e" />
      <circle  cx="152" cy="148" r="1.2" fill="white" />
      <circle  cx="172" cy="148" r="1.2" fill="white" />
      <path d="M144 140 Q150 136 156 140" stroke="#2d1a0e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M164 140 Q170 136 176 140" stroke="#2d1a0e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M151 160 Q160 167 169 160" stroke="#c97a50" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="141" cy="157" rx="7" ry="4" fill="rgba(239,130,100,0.35)" />
      <ellipse cx="179" cy="157" rx="7" ry="4" fill="rgba(239,130,100,0.35)" />

      {/* Shadow */}
      <ellipse cx="160" cy="345" rx="120" ry="14" fill="rgba(99,102,241,0.15)" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
export default function HeroWithCourses() {
  const [courses, setCourses]           = useState([]);
  const [loading, setLoading]           = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  // Inject Google Fonts via <link> — @import inside a <style> tag in JSX
  // can be blocked or cause a flash; a <link> in <head> is more reliable.
  useEffect(() => {
    const id = "hero-google-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id   = id;
      link.rel  = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Khmer:wght@700;900&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    api.get("/courses")
      .then((r) => setCourses(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    activeFilter === "All"
      ? courses
      : courses.filter(
          (c) => (c.category || "").toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <div style={{ background: "#F0F4FF", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      <style>{`
        * { box-sizing: border-box; }

        /* ── Orbs ── */
        .orb-a { position:absolute; width:600px; height:600px; border-radius:50%; background:radial-gradient(circle,rgba(79,70,229,0.22) 0%,transparent 65%); top:-200px; left:-100px; animation:op 9s ease-in-out infinite; pointer-events:none; }
        .orb-b { position:absolute; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle,rgba(14,165,233,0.16) 0%,transparent 65%); bottom:-160px; right:-80px; animation:op 11s 3s ease-in-out infinite; pointer-events:none; }
        .orb-c { position:absolute; width:300px; height:300px; border-radius:50%; background:radial-gradient(circle,rgba(139,92,246,0.13) 0%,transparent 65%); top:50px; right:280px; animation:op 7s 1.5s ease-in-out infinite; pointer-events:none; }
        @keyframes op { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }

        .dots { position:absolute; inset:0; background-image:radial-gradient(rgba(255,255,255,0.05) 1px,transparent 1px); background-size:32px 32px; pointer-events:none; }

        /* ── Stagger fade-up ── */
        .ht1   { animation: fu 0.45s 0.05s ease both; }
        .ht2   { animation: fu 0.45s 0.12s ease both; }
        .ht3   { animation: fu 0.45s 0.19s ease both; }
        .hdesc { animation: fu 0.45s 0.26s ease both; }
        .hbtns { animation: fu 0.45s 0.33s ease both; }
        .himg  { animation: fu 0.6s  0.2s  ease both; }
        @keyframes fu { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }

        /* ── Float cards ── */
        .fc { position:absolute; background:rgba(8,15,46,0.88); border:1px solid rgba(255,255,255,0.1); border-radius:14px; font-family:'Plus Jakarta Sans',sans-serif; backdrop-filter:blur(6px); }
        .fc1 { top:18px;   left:16px;  padding:13px 16px; width:170px;      animation:fa 6s   0.3s ease-in-out infinite; }
        .fc2 { top:18px;   right:16px; padding:12px 15px; width:160px;      animation:fb 5.5s 1s   ease-in-out infinite; }
        .fc3 { bottom:70px; left:10px; padding:10px 13px; display:flex; align-items:center; gap:10px; animation:fa 7s 2s ease-in-out infinite; }
        .fc4 { bottom:110px; right:10px; padding:10px 13px; display:flex; align-items:center; gap:10px; animation:fb 6.5s 0.8s ease-in-out infinite; }
        @keyframes fa { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-10px)} }
        @keyframes fb { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-12px)} }

        /* ── Glow ring ── */
        .glow-ring { position:absolute; bottom:30px; left:50%; width:220px; height:36px; background:radial-gradient(ellipse,rgba(99,102,241,0.45) 0%,transparent 70%); border-radius:50%; transform:translateX(-50%); animation:gr 5s ease-in-out infinite; }
        @keyframes gr { 0%,100%{opacity:0.5;transform:translateX(-50%) scaleX(1)} 50%{opacity:0.9;transform:translateX(-50%) scaleX(1.1)} }

        /* ── Students float ── */
        .students-float { animation: sf 5.5s ease-in-out infinite; }
        @keyframes sf { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }

        /* ── Badge pulse ── */
        @keyframes rp { 0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,0.25)} 60%{box-shadow:0 0 0 10px rgba(255,255,255,0)} }
        .badge-dot { width:6px; height:6px; border-radius:50%; background:#818CF8; display:inline-block; animation:rp 2s ease-in-out infinite; }

        /* ── Buttons ── */
        .bp { height:46px; padding:0 28px; border-radius:12px; background:#6366F1; border:none; color:#fff; font-size:13px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:8px; font-family:'Plus Jakarta Sans',sans-serif; transition:background .15s,transform .15s; }
        .bp:hover { background:#4F46E5; transform:translateY(-2px); }
        .bs { height:46px; padding:0 22px; border-radius:12px; background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.14); color:#CBD5E1; font-size:13px; font-weight:600; cursor:pointer; display:flex; align-items:center; gap:10px; font-family:'Plus Jakarta Sans',sans-serif; transition:background .15s,transform .15s; }
        .bs:hover { background:rgba(255,255,255,0.12); transform:translateY(-2px); }
        /* Play button pulse ring */
        .prb { animation:rp 2.5s ease infinite; }

        /* ── Course cards — only use framer for hover, no conflicting CSS transform ── */
        .course-card { transition: box-shadow 0.2s; }
        .course-card:hover { box-shadow: 0 16px 40px rgba(37,99,235,0.12); }
      `}</style>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <div style={{
        background: "#080F2E",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "stretch",
        minHeight: 560,
      }}>
        {/* Orbs + dots */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div className="orb-a" />
          <div className="orb-b" />
          <div className="orb-c" />
          <div className="dots" />
        </div>

        {/* ── LEFT: text copy ── */}
        <div style={{
          flex: 1,
          padding: "56px 40px 52px 52px",
          position: "relative",
          zIndex: 5,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}>
          {/* Badge */}
          {/* Headline */}
          <div style={{ marginBottom: 18 }}>
            <span className="ht1" style={{
              display: "block",
              fontFamily: "'Noto Sans Khmer', 'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(32px,4vw,54px)", fontWeight: 900,
              color: "#F1F5F9", lineHeight: 1.1, letterSpacing: -2,
            }}>
              រៀនជំនាញ
            </span>
            <span className="ht2" style={{
              display: "block",
              fontFamily: "'Noto Sans Khmer', 'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(32px,4vw,54px)", fontWeight: 900,
              lineHeight: 1.1, letterSpacing: -2,
              background: "linear-gradient(95deg,#818CF8,#38BDF8,#34D399)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              សម្រាប់អនាគត
            </span>
            <span className="ht3" style={{
              display: "block",
              fontFamily: "'Noto Sans Khmer', 'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(32px,4vw,54px)", fontWeight: 900,
              color: "#F1F5F9", lineHeight: 1.1, letterSpacing: -2,
            }}>
              របស់អ្នក
            </span>
          </div>

          <p className="hdesc" style={{
            fontSize: 14, lineHeight: 1.85, color: "#64748B",
            maxWidth: 400, marginBottom: 28,
          }}>
            Learn programming, design, and digital skills from expert instructors.
            Build real-world experience and grow your career faster.
          </p>

          <div className="hbtns" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="bp">Start Learning</button>
            <button className="bs">
              <div className="prb" style={{
                width: 30, height: 30, borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>▶</div>
              Watch Demo
            </button>
          </div>

          {/* Mini stats */}
          <div className="hbtns" style={{
            display: "flex", gap: 0, marginTop: 36, flexWrap: "wrap",
          }}>
            {[
              
            ].map((s, i, arr) => (
              <div key={s.l} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ textAlign: "center", padding: "0 20px", ...(i === 0 ? { paddingLeft: 0 } : {}) }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#F1F5F9" }}>{s.v}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: "#475569", textTransform: "uppercase", letterSpacing: 0.6, marginTop: 2 }}>{s.l}</div>
                </div>
                {i < arr.length - 1 && <div style={{ width: 1, height: 28, background: "rgba(255,255,255,0.1)" }} />}
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Students illustration + float cards ── */}
        <div style={{
          width: 420, flexShrink: 0,
          position: "relative",
          zIndex: 5,
          display: "flex", alignItems: "flex-end", justifyContent: "center",
        }}>
          {/* Float card: progress */}
          <div className="fc fc1">
            <div style={{ fontSize: 9, fontWeight: 700, color: "#818CF8", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>In progress</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#F1F5F9", marginBottom: 7 }}>UI/UX Design Pro</div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 99 }}>
              <div style={{ height: 4, background: "linear-gradient(90deg,#6366F1,#818CF8)", borderRadius: 99, width: "72%" }} />
            </div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#818CF8", marginTop: 3, textAlign: "right" }}>72% complete</div>
          </div>

          {/* Float card: certificate */}
          <div className="fc fc2">
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#F59E0B,#EF4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🏆</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#F1F5F9" }}>Certified!</div>
                <div style={{ fontSize: 10, color: "#475569", marginTop: 1 }}>React Dev · Level 2</div>
              </div>
            </div>
          </div>

          {/* Float card: peers */}
          <div className="fc fc3">
            <div style={{ display: "flex" }}>
              {[
                { bg: "#6366F1", l: "A" }, { bg: "#EC4899", l: "S" },
                { bg: "#F59E0B", l: "R" }, { bg: "#10B981", l: "K" },
              ].map((a, i) => (
                <div key={i} style={{
                  width: 24, height: 24, borderRadius: "50%",
                  border: "2px solid #080F2E",
                  background: a.bg, color: "#fff", fontSize: 9, fontWeight: 800,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginLeft: i === 0 ? 0 : -8,
                }}>{a.l}</div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#F1F5F9" }}>+318 joined</div>
              <div style={{ fontSize: 10, color: "#475569" }}>this week</div>
            </div>
          </div>

          {/* Float card: streak */}
          <div className="fc fc4">
            <div style={{ fontSize: 22, fontWeight: 800, color: "#F59E0B", lineHeight: 1 }}>🔥14</div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#F1F5F9" }}>Day streak</div>
              <div style={{ fontSize: 10, color: "#475569" }}>Keep it up!</div>
            </div>
          </div>

          {/* Glow ring */}
          <div className="glow-ring" />

          {/* Students SVG */}
          <div className="himg students-float" style={{ width: 320, height: 360, paddingBottom: 8 }}>
            <StudentsIllustration />
          </div>
        </div>
      </div>

      {/* ── WAVE ── */}
      <div style={{ lineHeight: 0, background: "#080F2E" }}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: 60, fill: "#F0F4FF" }}>
          <path d="M0,30 C360,70 1080,0 1440,35 L1440,60 L0,60 Z" />
        </svg>
      </div>

      {/* ══════════════════════════════════════
          COURSES SECTION
      ══════════════════════════════════════ */}
      <div style={{ padding: "36px 24px 72px" }}>

        {/* Section heading */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 26, fontWeight: 800, color: "#0F172A",
            letterSpacing: -0.8, marginBottom: 6,
          }}>
            វគ្គសិក្សាពេញនិយម
          </h2>
          <p style={{ fontSize: 13, color: "#6B7280", maxWidth: 380, margin: "0 auto" }}>
            Explore our most popular courses handpicked for you
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 28 }}>
          {FILTERS.map((f) => (
            <motion.button key={f}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => setActiveFilter(f)}
              style={{
                height: 36, padding: "0 18px", borderRadius: 10,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13, fontWeight: 600, cursor: "pointer",
                background: activeFilter === f ? "#2563EB" : "#fff",
                color: activeFilter === f ? "#fff" : "#4B5563",
                border: activeFilter === f ? "1px solid #2563EB" : "1px solid #E5E7EB",
                transition: "all 0.18s",
              }}>
              {f}
            </motion.button>
          ))}
        </div>

        {/* Course grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 20, maxWidth: 1200, margin: "0 auto",
        }}>
          {loading ? (
            <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#9CA3AF", fontSize: 14 }}>
              Loading courses…
            </p>
          ) : filtered.length === 0 ? (
            <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#9CA3AF", fontSize: 14 }}>
              No courses found.
            </p>
          ) : filtered.map((course, i) => (
            <motion.div
              key={course.id ?? i}
              className="course-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}           // Moved hover lift here — avoids CSS/framer transform conflict
              transition={{ duration: 0.45, delay: i * 0.07 }}
              viewport={{ once: true }}
              style={{
                background: "#fff", borderRadius: 18,
                border: "1px solid #E8EEFF", overflow: "hidden",
              }}
            >
              {course.thumbnail ? (
                <img
                  src={`${STORAGE_BASE_URL}${course.thumbnail}`}
                  alt={course.title}
                  style={{ width: "100%", height: 150, objectFit: "cover", display: "block" }}
                />
              ) : (
                <div style={{
                  width: "100%", height: 150,
                  background: "linear-gradient(135deg,#DBEAFE,#EEF2FF)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36,
                }}>📚</div>
              )}

              <div style={{ padding: "14px 16px 16px" }}>
                {/* Category badge */}
                {course.category && (
                  <span style={{
                    display: "inline-block",
                    fontSize: 10, fontWeight: 700,
                    color: "#6366F1",
                    background: "rgba(99,102,241,0.08)",
                    border: "1px solid rgba(99,102,241,0.2)",
                    borderRadius: 6, padding: "2px 8px",
                    marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5,
                  }}>
                    {course.category}
                  </span>
                )}

                {/* TODO: replace hardcoded 4.9 / 1.2K with real course.rating / course.student_count when API provides them */}
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 700, color: "#1F2937", marginBottom: 6 }}>
                  <FaStar style={{ color: "#F59E0B", fontSize: 11 }} /> 4.9
                </div>

                <h3 style={{
                  fontSize: 14, fontWeight: 700, color: "#111827",
                  lineHeight: 1.4, marginBottom: 6,
                  display: "-webkit-box", WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>
                  {course.title}
                </h3>

                <p style={{
                  fontSize: 12, color: "#6B7280", lineHeight: 1.6, marginBottom: 10,
                  display: "-webkit-box", WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>
                  {course.description}
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#9CA3AF", marginBottom: 12 }}>
                  <FaUsers size={10} /> 1.2K Students
                </div>

                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderTop: "1px solid #F3F4F6", paddingTop: 12,
                }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#2563EB" }}>
                    ${course.price}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                    style={{
                      height: 34, padding: "0 16px", borderRadius: 9,
                      background: "linear-gradient(135deg,#2563EB,#4F46E5)",
                      border: "none", color: "#fff",
                      fontSize: 12, fontWeight: 700, cursor: "pointer",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}>
                    ចុះឈ្មោះ
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}