import { useState, useEffect } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Manrope:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; background: #F2EAF7; font-family: 'Manrope', sans-serif; }

  @keyframes bg-word-in {
    0%   { opacity: 0; letter-spacing: .6em; }
    100% { opacity: 1; letter-spacing: .25em; }
  }
  @keyframes letter-spin-in {
    0%   { opacity:0; transform: rotate(-180deg) scale(0.3); }
    70%  { opacity:1; transform: rotate(8deg) scale(1.05); }
    85%  { transform: rotate(-3deg) scale(.98); }
    100% { transform: rotate(0deg) scale(1); }
  }
  @keyframes letter-normal-in {
    0%   { opacity:0; transform: translateY(40px); }
    100% { opacity:1; transform: translateY(0); }
  }
  @keyframes slide-up {
    0%   { opacity:0; transform: translateY(50px); }
    100% { opacity:1; transform: translateY(0); }
  }
  @keyframes shift-left {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-8%); }
  }
  @keyframes card-slide-in {
    0%   { opacity:0; transform: translateX(120px) scale(.9); }
    100% { opacity:1; transform: translateX(0) scale(1); }
  }
  @keyframes card-slide-up {
    0%   { opacity:0; transform: translateY(60px) scale(.9); }
    100% { opacity:1; transform: translateY(0) scale(1); }
  }
  @keyframes btn-appear {
    0%   { opacity:0; transform: translateY(30px) scale(.85); }
    60%  { transform: translateY(-5px) scale(1.03); }
    100% { opacity:1; transform: translateY(0) scale(1); }
  }
  @keyframes shimmer-sweep {
    0%   { left: -100%; }
    100% { left: 200%; }
  }
  @keyframes orb-drift {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(30px,-20px) scale(1.08); }
  }
  @keyframes card-glow {
    0%,100% { box-shadow: 0 0 30px rgba(122,63,145,.2), 0 30px 60px rgba(0,0,0,.1); }
    50%      { box-shadow: 0 0 60px rgba(197,157,217,.4), 0 30px 80px rgba(0,0,0,.15); }
  }
  @keyframes dot-float {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-8px); }
  }
  @keyframes bolt-draw {
    0%   { stroke-dashoffset: 300; opacity: 0; }
    30%  { opacity: 1; }
    100% { stroke-dashoffset: 0; opacity: .18; }
  }
  @keyframes page-out {
    0%   { opacity:1; transform: scale(1); }
    100% { opacity:0; transform: scale(1.04); }
  }
  @keyframes twinkle {
    0%,100% { opacity:.15; transform:scale(1); }
    50%      { opacity:.7; transform:scale(1.6); }
  }

  /* ── MOBILE (max 640px) ── */
  @media (max-width: 640px) {
    .splash-root {
      flex-direction: column !important;
      align-items: center !important;
      justify-content: flex-start !important;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      height: auto !important;
      min-height: 100vh !important;
    }
    .left-panel {
      width: 100% !important;
      padding-left: 0 !important;
      align-items: center !important;
      text-align: center !important;
      padding-top: 52px !important;
      padding-bottom: 8px !important;
      animation: none !important;
      transform: none !important;
    }
    .brand-name {
      justify-content: center !important;
      font-size: clamp(48px, 14vw, 72px) !important;
    }
    .bolt-svg { display: none !important; }
    .tagline  { margin-left: auto !important; margin-right: auto !important; text-align: center !important; }
    .right-panel {
      position: relative !important;
      width: 100% !important;
      height: auto !important;
      top: auto !important; bottom: auto !important;
      flex-direction: row !important;
      flex-wrap: wrap !important;
      justify-content: center !important;
      align-items: flex-start !important;
      padding: 16px 16px 130px !important;
      gap: 12px !important;
    }
    .card-wrap { width: 155px !important; }
    .card-top-0 { height: 120px !important; }
    .card-top-1 { height: 185px !important; }
    .card-body  { padding: 12px 14px 16px !important; }
    .card-title { font-size: 14px !important; }
    .card-desc  { font-size: 10px !important; }
    .bg-word    { display: none !important; }
    .orb        { display: none !important; }
    .cta-btn    {
      padding: 12px 32px !important;
      font-size: 13px !important;
    }
  }

  /* ── TABLET (641px – 1024px) ── */
  @media (min-width: 641px) and (max-width: 1024px) {
    .left-panel {
      width: 46% !important;
      padding-left: 4% !important;
    }
    .brand-name {
      font-size: clamp(36px, 6vw, 68px) !important;
    }
    .right-panel {
      width: 54% !important;
      padding-right: 20px !important;
      gap: 12px !important;
    }
    .card-wrap  { width: 175px !important; }
    .card-top-0 { height: 130px !important; }
    .card-top-1 { height: 210px !important; }
    .card-title { font-size: 14px !important; }
    .card-desc  { font-size: 10.5px !important; }
  }
`;

const CARDS = [
  {
    id: 1,
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" stroke="#7A3F91" strokeWidth="1.5" strokeDasharray="5 3"/>
        <circle cx="24" cy="24" r="8" fill="#7A3F91" opacity=".7"/>
        <circle cx="24" cy="24" r="3" fill="#F2EAF7"/>
        <line x1="24" y1="4"  x2="24" y2="14" stroke="#7A3F91" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="24" y1="34" x2="24" y2="44" stroke="#7A3F91" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4"  y1="24" x2="14" y2="24" stroke="#7A3F91" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="34" y1="24" x2="44" y2="24" stroke="#7A3F91" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title:  "Intent Detection",
    sub:    "Classification · Routing · Context",
    desc:   "Automatically classifies every customer message into support, sales, or feedback — with 97% accuracy in real time.",
    accent: "#7A3F91",
    glow:   "rgba(122,63,145,0.3)",
    bg:     "linear-gradient(160deg, #2B0D3E 0%, #3d1557 55%, #2B0D3E 100%)",
    tag:    "NLP ENGINE",
    stat:   "97.2%",
  },
  {
    id: 2,
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6"  y="28" width="6" height="14" rx="2" fill="#C59DD9" opacity=".4"/>
        <rect x="15" y="20" width="6" height="22" rx="2" fill="#7A3F91" opacity=".6"/>
        <rect x="24" y="12" width="6" height="30" rx="2" fill="#7A3F91" opacity=".8"/>
        <rect x="33" y="18" width="6" height="24" rx="2" fill="#C59DD9" opacity=".5"/>
        <path d="M6 26 Q12 20 18 16 Q24 10 30 14 Q36 18 42 22"
          stroke="#F2EAF7" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
        <circle cx="42" cy="22" r="2.5" fill="#F2EAF7"/>
      </svg>
    ),
    title:  "Sentiment Analysis",
    sub:    "Emotion · Tone · Urgency Score",
    desc:   "Deep emotional intelligence that detects tone, urgency, and customer mood — and suggests the perfect response.",
    accent: "#C59DD9",
    glow:   "rgba(197,157,217,0.3)",
    bg:     "linear-gradient(160deg, #2B0D3E 0%, #4a1a6b 55%, #2B0D3E 100%)",
    tag:    "LIVE ANALYTICS",
    stat:   "< 80ms",
  },
];

const STARS = Array.from({ length: 25 }, () => ({
  top:   `${Math.random() * 100}%`,
  left:  `${Math.random() * 100}%`,
  s:     Math.random() * 2.5 + 0.8,
  delay: `${Math.random() * 3}s`,
  dur:   `${Math.random() * 2 + 1.5}s`,
}));

export default function SplashScreen({ onEnter }) {
  const [phase,   setPhase]   = useState(0);
  const [exiting, setExiting] = useState(false);
  const [btnHov,  setBtnHov]  = useState(false);
  const [cardHov, setCardHov] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);

  useEffect(() => {
    const times = [[1,800],[2,1800],[3,2800],[4,3200],[5,4400]];
    const timers = times.map(([p,t]) => setTimeout(() => setPhase(p), t));
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("resize", handleResize); };
  }, []);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(() => onEnter?.(), 700);
  };

  return (
    <>
      <style>{CSS}</style>

      {/* ROOT */}
      <div
        className="splash-root w-screen overflow-hidden relative flex items-center"
        style={{
          background: "#F2EAF7",
          height: isMobile ? "auto" : "100vh",
          minHeight: "100vh",
          animation: exiting ? "page-out .7s ease forwards" : "none",
        }}
      >

        {/* BG WORD */}
        <div
          className="bg-word"
          style={{
            position:"absolute", top:"50%", left:"50%",
            transform:"translate(-50%, -50%)",
            fontFamily:"'Syne', sans-serif",
            fontSize:"clamp(60px, 12vw, 130px)",
            fontWeight:900, letterSpacing:".25em",
            userSelect:"none", pointerEvents:"none", whiteSpace:"nowrap",
            animation:"bg-word-in .9s .1s cubic-bezier(.16,1,.3,1) both",
            color:"rgba(122,63,145,.08)", zIndex:0,
          }}
        >
          LIMI AI
        </div>

        {/* LEFT PANEL */}
        <div
          className="left-panel"
          style={{
            position:"relative", zIndex:2,
            width:"50%", paddingLeft:"6%",
            display:"flex", flexDirection:"column",
            animation: phase >= 3 && !isMobile
              ? "shift-left .9s cubic-bezier(.16,1,.3,1) forwards"
              : "none",
          }}
        >
          {/* Brand Name */}
          <div
            className="brand-name"
            style={{
              fontFamily:"'Syne', sans-serif",
              fontSize:"clamp(52px, 8vw, 96px)",
              fontWeight:900, letterSpacing:"-2px", lineHeight:1.0,
              color:"#2B0D3E",
              display:"flex", alignItems:"baseline", flexWrap:"wrap", gap:"0 2px",
              marginBottom:16,
            }}
          >
            <span style={{ display:"inline-block", animation: phase >= 1 ? "letter-spin-in .7s 0s cubic-bezier(.34,1.56,.64,1) both" : "none", opacity: phase >= 1 ? 1 : 0 }}>L</span>
            {"imi".split("").map((ch, i) => (
              <span key={i} style={{ display:"inline-block", animation: phase >= 1 ? `letter-normal-in .5s ${.1+i*.07}s cubic-bezier(.16,1,.3,1) both` : "none", opacity: phase >= 1 ? 1 : 0 }}>{ch}</span>
            ))}
            <span style={{ display:"inline-block", width:"0.25em" }}/>
            <span style={{ display:"inline-block", background:"linear-gradient(135deg, #2B0D3E, #7A3F91)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation: phase >= 1 ? "letter-spin-in .7s .35s cubic-bezier(.34,1.56,.64,1) both" : "none", opacity: phase >= 1 ? 1 : 0 }}>A</span>
            <span style={{ display:"inline-block", background:"linear-gradient(135deg, #7A3F91, #C59DD9)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation: phase >= 1 ? "letter-normal-in .5s .45s cubic-bezier(.16,1,.3,1) both" : "none", opacity: phase >= 1 ? 1 : 0 }}>I</span>
          </div>

          {/* Lightning Bolt */}
          <svg
            className="bolt-svg"
            width="120" height="130" viewBox="0 0 80 120"
            style={{ position:"absolute", left:"5.5%", top:"35%", opacity: phase >= 2 ? 1 : 0, transition:"opacity .3s", pointerEvents:"none" }}
          >
            <defs>
              <linearGradient id="boltGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2B0D3E"/>
                <stop offset="100%" stopColor="#7A3F91"/>
              </linearGradient>
            </defs>
            <polyline
              points="50,5 20,55 42,55 28,115 65,50 42,50 58,5"
              fill="none" stroke="url(#boltGrad)" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" strokeDasharray="300"
              style={{ strokeDashoffset:300, animation: phase >= 2 ? "bolt-draw 1.2s .2s cubic-bezier(.16,1,.3,1) forwards" : "none" }}
            />
          </svg>

          {/* Tagline */}
          {phase >= 2 && (
            <div
              className="tagline"
              style={{
                fontFamily:"'Manrope',sans-serif", fontSize:"clamp(11px,1.2vw,14px)",
                fontWeight:400, color:"#7A3F91", lineHeight:1.9,
                maxWidth:260, marginBottom:32, marginLeft:2,
                animation:"slide-up .7s cubic-bezier(.16,1,.3,1) both", letterSpacing:".02em",
              }}
            >
              next generation<br/>AI-powered customer<br/>intelligence platform.
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div
          className="right-panel"
          style={{
            position:"absolute", right:0, top:0, bottom:0, width:"52%",
            display:"flex", alignItems:"center", justifyContent:"center",
            gap:18, paddingRight:40, paddingLeft:20, zIndex:2,
          }}
        >
          {/* Orb */}
          <div
            className="orb"
            style={{
              position:"absolute", right:"-10%", top:"10%",
              width:500, height:500, borderRadius:"50%",
              background:"radial-gradient(circle,rgba(122,63,145,.12) 0%,transparent 70%)",
              filter:"blur(60px)", pointerEvents:"none",
              animation:"orb-drift 6s ease-in-out infinite",
            }}
          />

          {CARDS.map((card, i) => (
            <div
              key={card.id}
              className={`card-wrap`}
              onMouseEnter={() => setCardHov(card.id)}
              onMouseLeave={() => setCardHov(null)}
              style={{
                width: i === 0 ? 200 : 240,
                borderRadius:24,
                background: card.bg,
                border:`1px solid ${card.accent}30`,
                overflow:"hidden", position:"relative", cursor:"default",
                animation: phase >= 4
                  ? `card-slide-in .8s ${i*.2}s cubic-bezier(.16,1,.3,1) both, card-glow 3s ${i}s ease-in-out infinite`
                  : "none",
                opacity: phase >= 4 ? 1 : 0,
                transform: cardHov === card.id ? "translateY(-10px) scale(1.03)" : "translateY(0) scale(1)",
                transition:"transform .4s cubic-bezier(.34,1.56,.64,1)",
                boxShadow: cardHov === card.id
                  ? `0 0 60px ${card.glow}, 0 40px 80px rgba(0,0,0,.2)`
                  : `0 0 30px ${card.glow}60, 0 20px 50px rgba(0,0,0,.1)`,
              }}
            >
              {/* Card Top */}
              <div
                className={`card-top-${i}`}
                style={{
                  height: i === 0 ? 160 : 250,
                  background:`radial-gradient(ellipse at 60% 30%, ${card.accent}60 0%, #2B0D3E 70%)`,
                  display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                  position:"relative", overflow:"hidden", gap:14,
                }}
              >
                {STARS.slice(0,8).map((s,j) => (
                  <div key={j} style={{
                    position:"absolute", top:s.top, left:s.left,
                    width:s.s, height:s.s, borderRadius:"50%",
                    background:"rgba(242,234,247,.6)",
                    animation:`twinkle ${s.dur} ${s.delay} ease-in-out infinite`,
                  }}/>
                ))}
                <div style={{ animation:"dot-float 3s ease-in-out infinite", filter:`drop-shadow(0 0 18px ${card.accent})`, position:"relative", zIndex:1 }}>
                  {card.icon}
                </div>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:22, fontWeight:700, color:card.accent, zIndex:1 }}>
                  {card.stat}
                </div>
                <div style={{ position:"absolute", top:14, left:14, background:`${card.accent}20`, border:`1px solid ${card.accent}40`, borderRadius:20, padding:"4px 10px", fontFamily:"'DM Mono',monospace", fontSize:8, color:card.accent, letterSpacing:".15em" }}>
                  {card.tag}
                </div>
              </div>

              {/* Divider */}
              <div style={{ height:1, background:`linear-gradient(90deg,transparent,${card.accent}50,transparent)` }}/>

              {/* Card Body */}
              <div className="card-body" style={{ padding:"18px 20px 22px" }}>
                <div className="card-title" style={{ fontFamily:"'Syne',sans-serif", fontSize:17, fontWeight:800, color:"#F2EAF7", marginBottom:5 }}>{card.title}</div>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9, color:`${card.accent}cc`, letterSpacing:".12em", marginBottom:12 }}>{card.sub}</div>
                <div className="card-desc" style={{ fontSize:12, color:"rgba(242,234,247,.55)", lineHeight:1.7, fontFamily:"'Manrope',sans-serif" }}>{card.desc}</div>
              </div>

              {/* Bottom Line */}
              <div style={{ position:"absolute", bottom:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${card.accent},transparent)`, opacity:.5 }}/>
            </div>
          ))}
        </div>

        {/* CTA BUTTON */}
        {phase >= 5 && (
          <div style={{
            position:"fixed", bottom:"6%", left:0, right:0,
            zIndex:10, animation:"btn-appear .8s cubic-bezier(.34,1.56,.64,1) both",
            display:"flex", flexDirection:"column", alignItems:"center", gap:10,
          }}>
            <button
              className="cta-btn"
              onMouseEnter={() => setBtnHov(true)}
              onMouseLeave={() => setBtnHov(false)}
              onClick={handleEnter}
              style={{
                position:"relative", overflow:"hidden",
                background:"linear-gradient(135deg, #2B0D3E, #7A3F91, #C59DD9)",
                border:"1px solid rgba(197,157,217,.3)",
                borderRadius:12, padding:"14px 48px",
                color:"#F2EAF7", fontFamily:"'Syne',sans-serif",
                fontSize:14, fontWeight:700, letterSpacing:".04em",
                cursor:"pointer", display:"flex", alignItems:"center", gap:12,
                transform: btnHov ? "scale(1.04) translateY(-3px)" : "scale(1)",
                transition:"all .35s cubic-bezier(.34,1.56,.64,1)",
                boxShadow: btnHov
                  ? "0 0 50px rgba(197,157,217,.6), 0 20px 40px rgba(43,13,62,.3)"
                  : "0 0 25px rgba(122,63,145,.3), 0 8px 24px rgba(43,13,62,.2)",
              }}
            >
              <span style={{
                position:"absolute", top:0, left:"-100%", width:"60%", height:"100%",
                background:"linear-gradient(90deg,transparent,rgba(255,255,255,.2),transparent)",
                animation:"shimmer-sweep 2s linear infinite", pointerEvents:"none",
              }}/>
              <span style={{ position:"relative", zIndex:1 }}>Get Started</span>
              <span style={{
                position:"relative", zIndex:1, width:28, height:28, borderRadius:"50%",
                background:"rgba(242,234,247,.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13,
                transform: btnHov ? "translateX(4px)" : "translateX(0)", transition:"transform .3s",
              }}>→</span>
            </button>
          </div>
        )}

      </div>
    </>
  );
}