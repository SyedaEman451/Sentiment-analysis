import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { P, PLACEHOLDERS, QUICK_MSGS } from "../utils/constants";

export default function InputSection({ onAnalyze, loading }) {
  const [text,          setText]          = useState("");
  const [phIdx,         setPhIdx]         = useState(0);
  const [showQuickMsgs, setShowQuickMsgs] = useState(false);
  const [hoveredMsg,    setHoveredMsg]    = useState(null);
  const [error,         setError]         = useState("");

  useEffect(() => {
    const t = setInterval(() => setPhIdx(p => (p + 1) % PLACEHOLDERS.length), 2600);
    return () => clearInterval(t);
  }, []);

  const handleAnalyze = () => {
    if (!text.trim())           { setError("Please enter a message first."); return; }
    if (text.trim().length < 5) { setError("Message is too short to analyze."); return; }
    setError("");
    setShowQuickMsgs(false);
    onAnalyze(text);
  };

  return (
    <motion.div
      initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }}
      transition={{ duration:0.65, delay:0.5, ease:[0.16,1,0.3,1] }}
      className="relative flex justify-center px-5 mt-5" style={{ zIndex:20 }}>
      <div className="w-full max-w-xl flex flex-col gap-2">
        <div className="relative">

          {/* Textarea card */}
          <div className="backdrop-blur-2xl rounded-2xl px-4 pt-3 pb-2.5"
            style={{ background:"rgba(255,255,255,0.88)", border:`1px solid ${P.light}50`,
              boxShadow:`0 4px 28px ${P.light}30` }}>
            <div className="relative min-h-[44px] mb-2">
              <textarea
                value={text}
                onChange={e => { setText(e.target.value); setError(""); }}
                onFocus={() => !text && setShowQuickMsgs(true)}
                onKeyDown={e => {
                  if (e.key === "Enter" && e.ctrlKey) handleAnalyze();
                  if (e.key === "Escape") setShowQuickMsgs(false);
                }}
                rows={2}
                className="w-full bg-transparent border-none resize-none relative text-sm leading-relaxed"
                style={{ fontFamily:"'Manrope',sans-serif", color:P.dark, zIndex:2 }}
              />
              {!text && (
                <AnimatePresence mode="wait">
                  <motion.div key={phIdx}
                    initial={{ opacity:0, y:4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-4 }}
                    transition={{ duration:0.28 }}
                    className="absolute top-0 left-0 text-[13px] pointer-events-none select-none"
                    style={{ fontFamily:"'Manrope',sans-serif", color:`${P.light}90`, zIndex:1 }}>
                    {PLACEHOLDERS[phIdx]}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px]" style={{ fontFamily:"'DM Mono',monospace", color:`${P.light}80` }}>
                {text.length} chars · Ctrl+Enter
              </span>
              <motion.button
                whileHover={{ scale:1.04, y:-1 }} whileTap={{ scale:0.97 }}
                onClick={handleAnalyze} disabled={loading}
                className="font-bold px-5 py-1.5 rounded-xl text-[12.5px] tracking-wide disabled:opacity-60 flex items-center gap-1.5 text-white"
                style={{ background:`linear-gradient(135deg,${P.dark},${P.mid})`,
                  fontFamily:"'Syne',sans-serif", boxShadow:`0 3px 14px ${P.mid}40` }}>
                {loading
                  ? <><span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"/><span>Analyzing…</span></>
                  : "Analyze →"}
              </motion.button>
            </div>
          </div>

          {/* Quick Messages Dropdown */}
          <AnimatePresence>
            {showQuickMsgs && (
              <motion.div
                initial={{ opacity:0, y:-12, scale:0.97 }}
                animate={{ opacity:1, y:0, scale:1 }}
                exit={{ opacity:0, y:-10, scale:0.97 }}
                transition={{ duration:0.38, ease:[0.16,1,0.3,1] }}
                style={{
                  position:"absolute", top:"calc(100% + 8px)", left:0, right:0, zIndex:50,
                  background:"rgba(255,255,255,0.97)",
                  backdropFilter:"blur(24px)",
                  border:`1px solid ${P.light}40`,
                  borderRadius:20,
                  boxShadow:`0 12px 48px ${P.mid}20, 0 2px 8px ${P.light}30`,
                  overflow:"hidden",
                }}
                onMouseLeave={() => setShowQuickMsgs(false)}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-2.5"
                  style={{ borderBottom:`1px solid ${P.light}25`,
                    background:`linear-gradient(90deg, ${P.lightest}, white)` }}>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background:P.mid }}/>
                    <span className="text-[7.5px] tracking-[.2em] font-bold"
                      style={{ fontFamily:"'DM Mono',monospace", color:P.mid }}>SAMPLE MESSAGES</span>
                  </div>
                  <button onClick={() => setShowQuickMsgs(false)}
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                    style={{ color:P.light, background:`${P.light}20` }}>✕</button>
                </div>

                {/* Messages */}
                <div className="flex flex-col max-h-52 overflow-y-auto">
                  {QUICK_MSGS.map((msg, i) => (
                    <motion.button key={i}
                      initial={{ opacity:0, x:-14 }} animate={{ opacity:1, x:0 }}
                      transition={{ duration:0.22, delay:i*0.03 }}
                      onHoverStart={() => setHoveredMsg(i)}
                      onHoverEnd={() => setHoveredMsg(null)}
                      onClick={() => { setText(msg.text); setError(""); setShowQuickMsgs(false); }}
                      className="flex items-center gap-3 px-4 py-2.5 text-left transition-all border-b last:border-0"
                      style={{ borderColor:`${P.light}20`, background: hoveredMsg===i ? P.lightest : "transparent" }}>
                      <motion.div
                        animate={{ scaleY: hoveredMsg===i ? 1 : 0.4, opacity: hoveredMsg===i ? 1 : 0.3 }}
                        transition={{ duration:0.2 }}
                        className="w-0.5 h-6 rounded-full shrink-0"
                        style={{ background:msg.color }}/>
                      <span className="flex-1 text-[11.5px] font-medium"
                        style={{ fontFamily:"'Manrope',sans-serif",
                          color: hoveredMsg===i ? P.dark : `${P.dark}80` }}>{msg.text}</span>
                      <motion.span
                        animate={{ opacity: hoveredMsg===i ? 1 : 0, x: hoveredMsg===i ? 0 : 6 }}
                        transition={{ duration:0.2 }}
                        className="text-[8px] font-bold px-2 py-0.5 rounded-full shrink-0"
                        style={{ fontFamily:"'DM Mono',monospace",
                          background:`${msg.color}15`, color:msg.color,
                          border:`1px solid ${msg.color}30` }}>{msg.tag}</motion.span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
              className="text-[11px] px-1" style={{ fontFamily:"'DM Mono',monospace", color:"#fb7185" }}>
              ⚠ {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}