import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { P, INTENT_CFG, SENTIMENT_CFG } from "../utils/constants";

export default function HistorySection({ history, onRerun, onDelete }) {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <motion.div
      initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }}
      transition={{ duration:0.42, delay:0.46 }}
      className="w-full max-w-xl">
      <button onClick={() => setShowHistory(h => !h)}
        className="w-full rounded-xl px-4 py-3 flex items-center justify-between border transition-colors"
        style={{ background:"rgba(255,255,255,0.75)", borderColor:`${P.light}35`,
          boxShadow:`0 2px 10px ${P.light}15` }}
        onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.92)"}
        onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,0.75)"}>
        <div className="flex items-center gap-2">
          <span className="text-sm">🕒</span>
          <span className="text-[13px] font-bold" style={{ fontFamily:"'Syne',sans-serif", color:P.mid }}>
            Recent History ({history.length}/5)
          </span>
        </div>
        <motion.div animate={{ rotate: showHistory ? 180 : 0 }} transition={{ duration:0.35 }}
          className="w-5 h-5 rounded-full flex items-center justify-center border"
          style={{ background:P.lightest, borderColor:`${P.light}50` }}>
          <span className="text-[10px] leading-none" style={{ color:P.mid }}>↓</span>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {showHistory && (
          <motion.div
            initial={{ opacity:0, height:0, y:-8 }}
            animate={{ opacity:1, height:"auto", y:0 }}
            exit={{ opacity:0, height:0, y:-8 }}
            transition={{ duration:0.46, ease:[0.16,1,0.3,1] }}
            className="overflow-hidden">
            <div className="mt-2 flex flex-col gap-1.5">
              {history.length === 0 ? (
                <div className="text-center text-[12px] py-6 rounded-xl border"
                  style={{ color:P.light, background:"rgba(255,255,255,0.6)", borderColor:`${P.light}30` }}>
                  No history yet — analyze a message!
                </div>
              ) : history.map((h, i) => (
                <motion.div key={i}
                  initial={{ opacity:0, x:-18 }} animate={{ opacity:1, x:0 }}
                  transition={{ duration:0.3, delay:i*0.045 }}
                  className="rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 border"
                  style={{ background:"rgba(255,255,255,0.78)", borderColor:`${P.light}30` }}>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] truncate font-medium"
                      style={{ color:P.dark, fontFamily:"'Manrope',sans-serif" }}>"{h.text}"</p>
                    <div className="flex gap-1.5 mt-1 flex-wrap items-center">
                      <span className="text-[9.5px] font-semibold"
                        style={{ color:INTENT_CFG[h.intent]?.color ?? P.mid }}>{h.intent}</span>
                      <span style={{ color:`${P.light}60`, fontSize:9 }}>·</span>
                      <span className="text-[9.5px] font-semibold"
                        style={{ color:SENTIMENT_CFG[h.sentiment]?.color ?? P.mid }}>{h.sentiment}</span>
                      {h.urgent && (
                        <span className="text-[8px] px-1.5 py-0.5 rounded-full font-bold border"
                          style={{ background:"#fff1f5", borderColor:"#fecdd380", color:"#f43f5e" }}>URGENT</span>
                      )}
                      <span className="text-[8.5px] ml-auto"
                        style={{ color:P.light, fontFamily:"'DM Mono',monospace" }}>{h.time}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => onRerun(h.text)}
                      className="text-[10px] rounded-lg px-2.5 py-1 border font-medium transition-colors"
                      style={{ background:P.lightest, borderColor:`${P.light}40`, color:P.mid }}
                      onMouseEnter={e => e.currentTarget.style.background=`${P.light}25`}
                      onMouseLeave={e => e.currentTarget.style.background=P.lightest}>Re-run</button>
                    <button onClick={() => onDelete(i)}
                      className="text-[10px] rounded-lg px-2.5 py-1 border font-medium transition-colors"
                      style={{ background:"#fff1f5", borderColor:"#fecdd350", color:"#f43f5e" }}
                      onMouseEnter={e => e.currentTarget.style.background="#ffe4e6"}
                      onMouseLeave={e => e.currentTarget.style.background="#fff1f5"}>Del</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}