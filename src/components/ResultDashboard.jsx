import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { P, INTENT_CFG, SENTIMENT_CFG } from "../utils/constants";

export default function ResultsDashboard({ result }) {
  const [showReply, setShowReply] = useState(false);
  const [copying,   setCopying]   = useState(false);

  if (!result) return null;

  const ic = INTENT_CFG[result.intent]       ?? INTENT_CFG["General Feedback"];
  const sc = SENTIMENT_CFG[result.sentiment] ?? SENTIMENT_CFG["Neutral"];

  return (
    <AnimatePresence>
      <div className="flex flex-col items-center gap-4 w-full">

        {/* Urgency Banner */}
        {result.urgent && (
          <motion.div key="urgency"
            initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            transition={{ duration:0.38 }}
            className="w-full max-w-xl rounded-xl px-4 py-3 flex items-center gap-3"
            style={{ background:"#fff1f5", border:"1px solid #fecdd380" }}>
            <div className="w-2 h-2 rounded-full bg-rose-400 shrink-0 animate-pulse"/>
            <div>
              <p className="text-[9px] tracking-widest font-bold text-rose-500"
                style={{ fontFamily:"'DM Mono',monospace" }}>⚠ HIGH URGENCY — IMMEDIATE ACTION REQUIRED</p>
              <p className="text-rose-400/80 text-[11px] mt-0.5">
                {result.intent === "Toxic / Abuse"
                  ? "Toxic/abusive message detected. Handle professionally and escalate."
                  : "Angry complaint detected. Escalate to senior support immediately."}
              </p>
            </div>
          </motion.div>
        )}

        {/* 3 Cards */}
        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label:"INTENT",    icon:ic.icon, title:result.intent, color:ic.color, bg:ic.bg, border:ic.border, dot:ic.dot,  sub:ic.desc, extra:null, delay:0.0  },
            { label:"SENTIMENT", icon:sc.icon, title:sc.label,      color:sc.color, bg:sc.bg, border:sc.border, dot:null,    sub:sc.desc, extra:{ bar:sc.bar, score:sc.score }, delay:0.12 },
            { label:"URGENCY",
              icon:  result.urgent ? "🚨" : "✅",
              title: result.urgent ? "High Priority" : "Normal",
              color: result.urgent ? "#be123c" : P.mid,
              bg:    result.urgent ? "#fff1f5" : P.lightest,
              border:result.urgent ? "#fecdd380" : `${P.light}50`,
              dot:   result.urgent ? "#fb7185" : P.light,
              sub:   result.urgent ? "Escalate to senior team immediately." : "Standard response time applies.",
              extra: null, delay:0.24 },
          ].map((card, ci) => (
            <motion.div key={ci}
              initial={{ opacity:0, x:-80 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0 }}
              transition={{ duration:0.6, delay:card.delay, ease:[0.16,1,0.3,1] }}
              className="rounded-xl p-4 flex flex-col gap-2 backdrop-blur-sm"
              style={{ background:card.bg, border:`1px solid ${card.border}`,
                boxShadow:`0 2px 14px ${P.light}20` }}>
              <p className="text-[7px] tracking-[.2em]"
                style={{ fontFamily:"'DM Mono',monospace", color:P.light }}>{card.label}</p>
              <div className="text-2xl">{card.icon}</div>
              <p className="font-black text-[13px]"
                style={{ fontFamily:"'Syne',sans-serif", color:card.color }}>{card.title}</p>
              {card.dot && <div className="w-1.5 h-1.5 rounded-full" style={{ background:card.dot }}/>}
              {card.extra && (
                <>
                  <div className="w-full rounded-full h-1" style={{ background:`${P.light}30` }}>
                    <motion.div initial={{ width:0 }} animate={{ width:`${card.extra.score}%` }}
                      transition={{ duration:1, delay:0.35, ease:[0.16,1,0.3,1] }}
                      className="h-1 rounded-full" style={{ background:card.extra.bar }}/>
                  </div>
                  <p className="text-[9px]" style={{ fontFamily:"'DM Mono',monospace", color:P.light }}>
                    Score: {card.extra.score}/100</p>
                </>
              )}
              <p className="text-[10.5px] leading-snug" style={{ color:`${P.mid}60` }}>{card.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Phrases */}
        {result.phrases?.length > 0 && (
          <motion.div key="phrases"
            initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            transition={{ duration:0.42, delay:0.3 }}
            className="w-full max-w-xl rounded-xl p-4 backdrop-blur-sm"
            style={{ background:"rgba(255,255,255,0.75)", border:`1px solid ${P.light}35` }}>
            <p className="text-[7px] tracking-[.2em] mb-2"
              style={{ fontFamily:"'DM Mono',monospace", color:P.light }}>KEY INTENT PHRASES</p>
            <div className="flex flex-wrap gap-1.5">
              {result.phrases.map((ph, i) => (
                <motion.span key={i}
                  initial={{ opacity:0, scale:0.85 }} animate={{ opacity:1, scale:1 }}
                  transition={{ delay:0.38 + i*0.06 }}
                  className="text-[10.5px] rounded-full px-3 py-1 font-medium"
                  style={{ background:P.lightest, border:`1px solid ${P.light}40`, color:P.mid,
                    fontFamily:"'Manrope',sans-serif" }}>"{ph}"</motion.span>
              ))}
            </div>
          </motion.div>
        )}

        {/* AI Reply */}
        <motion.div key="reply-card"
          initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
          transition={{ duration:0.42, delay:0.38 }}
          className="w-full max-w-xl rounded-xl p-4 backdrop-blur-sm"
          style={{ background:"rgba(255,255,255,0.82)", border:`1px solid ${P.light}35`,
            boxShadow:`0 2px 14px ${P.light}15` }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[7px] tracking-[.2em]"
                style={{ fontFamily:"'DM Mono',monospace", color:P.light }}>SUGGESTED RESPONSE</p>
              <p className="text-[13px] font-black mt-0.5"
                style={{ fontFamily:"'Syne',sans-serif", color:P.dark }}>AI Generated Reply</p>
            </div>
            <span className="text-lg">🤖</span>
          </div>
          <AnimatePresence mode="wait">
            {showReply ? (
              <motion.div key="reply-text"
                initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                transition={{ duration:0.28 }}>
                <p className="text-[12.5px] leading-relaxed mb-3 rounded-lg p-3"
                  style={{ fontFamily:"'Manrope',sans-serif", color:P.mid,
                    background:P.lightest, border:`1px solid ${P.light}35` }}>
                  {result.reply}
                </p>
                <button onClick={async () => {
                  await navigator.clipboard.writeText(result.reply);
                  setCopying(true); setTimeout(() => setCopying(false), 2000);
                }}
                  className="text-[11px] rounded-lg px-3.5 py-1.5 font-semibold border transition-all"
                  style={copying
                    ? { background:"#f0fdf4", borderColor:"#bbf7d0", color:"#16a34a" }
                    : { background:P.lightest, borderColor:`${P.light}50`, color:P.mid }}>
                  {copying ? "✓ Copied!" : "Copy Reply"}
                </button>
              </motion.div>
            ) : (
              <motion.button key="reply-btn"
                whileHover={{ scale:1.01 }} whileTap={{ scale:0.98 }}
                onClick={() => setShowReply(true)}
                className="w-full text-[12.5px] font-semibold rounded-lg px-4 py-2.5 border transition-colors"
                style={{ fontFamily:"'Manrope',sans-serif", background:P.lightest,
                  borderColor:`${P.light}50`, color:P.mid }}
                onMouseEnter={e => { e.currentTarget.style.background=`${P.light}30`; e.currentTarget.style.color=P.dark; }}
                onMouseLeave={e => { e.currentTarget.style.background=P.lightest; e.currentTarget.style.color=P.mid; }}>
                View Suggested Reply →
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}