import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { localAnalyze }    from "../utils/analyzer";
import { extractPhrases }  from "../utils/phrases";
import { getReply }        from "../utils/replies";
import { P }               from "../utils/constants";
import InputSection        from "../components/InputSection";
import ResultsDashboard    from "../components/ResultDashboard";
import HistorySection      from "../components/HistorySection";

export default function Dashboard() {
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("limi-history") || "[]"); } catch { return []; }
  });
  const resultsRef = useRef(null);

  const handleAnalyze = (text) => {
    setLoading(true); setResult(null);
    setTimeout(() => {
      const { intent, sentiment } = localAnalyze(text);
      const urgent  = (intent === "Support / Complaint" || intent === "Toxic / Abuse") && sentiment === "Angry";
      const reply   = getReply(intent, sentiment);
      const phrases = extractPhrases(text);
      const entry   = { text, intent, sentiment, urgent, reply, phrases,
        time: new Date().toLocaleTimeString([], { hour:"2-digit", minute:"2-digit" }),
        date: new Date().toLocaleDateString() };
      setResult(entry);
      setLoading(false);
      const updated = [entry, ...history].slice(0, 5);
      setHistory(updated);
      localStorage.setItem("limi-history", JSON.stringify(updated));
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior:"smooth", block:"start" }), 300);
    }, 850);
  };

  const handleRerun = (text) => {
    setResult(null);
    window.scrollTo({ top:0, behavior:"smooth" });
    setTimeout(() => handleAnalyze(text), 400);
  };

  const handleDelete = (i) => {
    const updated = history.filter((_, idx) => idx !== i);
    setHistory(updated);
    localStorage.setItem("limi-history", JSON.stringify(updated));
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Manrope:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
        html,body,#root{margin:0;padding:0;width:100%;min-height:100vh;background:${P.lightest};}
        html{scroll-behavior:smooth;}
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-thumb{background:${P.light};border-radius:99px;}
        textarea:focus{outline:none;}

        /* ── RESPONSIVE ── */

        /* Mobile */
        @media (max-width: 640px) {
          .dash-header {
            padding: 12px 16px !important;
          }
          .dash-subtitle {
            display: none !important;
          }
          .dash-hero h1 {
            font-size: 1.7rem !important;
            line-height: 1.25 !important;
          }
          .dash-hero p {
            font-size: 11px !important;
            max-width: 90% !important;
          }
          .dash-results {
            padding-left: 12px !important;
            padding-right: 12px !important;
            margin-top: 16px !important;
          }
        }

        /* Tablet */
        @media (min-width: 641px) and (max-width: 1024px) {
          .dash-header {
            padding: 14px 24px !important;
          }
          .dash-hero h1 {
            font-size: 2rem !important;
          }
          .dash-results {
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
        }
      `}</style>

      <div className="w-full min-h-screen overflow-x-hidden" style={{ background:P.lightest }}>
        <motion.div
          className="relative w-full min-h-screen flex flex-col"
          initial={{ y:"100vh", opacity:0 }}
          animate={{ y:0, opacity:1 }}
          transition={{ duration:0.88, ease:[0.16,1,0.3,1] }}
          style={{ fontFamily:"'Manrope',sans-serif" }}
        >

          {/* Background waves */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex:0 }}>
            <div className="absolute inset-0" style={{ background:P.lightest }}/>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 340" preserveAspectRatio="none"
              style={{ position:"absolute", top:0, left:0, width:"100%", height:"46vh" }}>
              <defs>
                <linearGradient id="w1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={P.light} stopOpacity="0.55"/>
                  <stop offset="100%" stopColor={P.mid} stopOpacity="0.2"/>
                </linearGradient>
                <linearGradient id="w2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={P.light} stopOpacity="0.4"/>
                  <stop offset="100%" stopColor={P.lightest} stopOpacity="0.1"/>
                </linearGradient>
                <linearGradient id="w3" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={P.mid} stopOpacity="0.15"/>
                  <stop offset="100%" stopColor={P.light} stopOpacity="0.25"/>
                </linearGradient>
                <filter id="rb"><feGaussianBlur stdDeviation="10"/></filter>
              </defs>
              <motion.path
                d="M-100,280 C100,180 300,320 500,220 C700,120 850,300 1050,200 C1200,120 1350,240 1540,160"
                fill="none" stroke="url(#w2)" strokeWidth="90" strokeLinecap="round" filter="url(#rb)"
                animate={{ d:["M-100,280 C100,180 300,320 500,220 C700,120 850,300 1050,200 C1200,120 1350,240 1540,160","M-100,240 C120,320 320,180 520,280 C720,380 870,200 1070,300 C1220,380 1360,220 1540,300","M-100,280 C100,180 300,320 500,220 C700,120 850,300 1050,200 C1200,120 1350,240 1540,160"]}}
                transition={{ duration:12, repeat:Infinity, ease:"easeInOut" }}
              />
              <motion.path
                d="M-100,200 C150,300 350,140 600,260 C800,360 1000,160 1200,280 C1340,360 1420,240 1540,280"
                fill="none" stroke="url(#w1)" strokeWidth="72" strokeLinecap="round" filter="url(#rb)"
                animate={{ d:["M-100,200 C150,300 350,140 600,260 C800,360 1000,160 1200,280 C1340,360 1420,240 1540,280","M-100,160 C160,80 360,220 610,100 C810,0 1010,200 1210,80 C1350,0 1430,120 1540,60","M-100,200 C150,300 350,140 600,260 C800,360 1000,160 1200,280 C1340,360 1420,240 1540,280"]}}
                transition={{ duration:10, repeat:Infinity, ease:"easeInOut", delay:1.5 }}
              />
              <motion.path
                d="M-100,320 C200,220 400,360 700,260 C900,180 1100,320 1340,220 C1420,185 1540,200 1540,200"
                fill="none" stroke="url(#w3)" strokeWidth="52" strokeLinecap="round" filter="url(#rb)"
                animate={{ d:["M-100,320 C200,220 400,360 700,260 C900,180 1100,320 1340,220 C1420,185 1540,200 1540,200","M-100,260 C210,360 410,220 710,340 C910,420 1110,260 1350,360 C1430,395 1540,380 1540,380","M-100,320 C200,220 400,360 700,260 C900,180 1100,320 1340,220 C1420,185 1540,200 1540,200"]}}
                transition={{ duration:14, repeat:Infinity, ease:"easeInOut", delay:3 }}
              />
            </svg>
            <div style={{ position:"absolute", top:"28vh", left:0, right:0, height:"18vh",
              background:`linear-gradient(to bottom, transparent, ${P.lightest})` }}/>
          </div>

          {/* Header */}
          <motion.header
            initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.5, delay:0.3 }}
            className="dash-header relative flex items-center justify-between px-8 py-4"
            style={{ zIndex:10 }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm"
                style={{ background:`linear-gradient(135deg,${P.dark},${P.mid})`, fontFamily:"'Syne',sans-serif" }}>L</div>
              <span className="font-black text-base" style={{ fontFamily:"'Syne',sans-serif", color:P.dark }}>
                Limi <span style={{ color:P.mid }}>AI</span>
              </span>
            </div>

            <span className="dash-subtitle text-[8px] tracking-[.22em]"
              style={{ fontFamily:"'DM Mono',monospace", color:P.light }}>
              CUSTOMER INTELLIGENCE DASHBOARD
            </span>

            <div className="w-7 h-7 rounded-full flex items-center justify-center border"
              style={{ background:P.lightest, borderColor:`${P.light}60` }}>
              <span className="text-[11px] font-bold" style={{ color:P.mid }}>S</span>
            </div>
          </motion.header>

          {/* Hero */}
          <motion.div
            initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.6, delay:0.4, ease:[0.16,1,0.3,1] }}
            className="dash-hero relative text-center px-6 pt-1 pb-1"
            style={{ zIndex:10 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-[2.7rem] font-black leading-tight"
              style={{ fontFamily:"'Syne',sans-serif", color:P.dark }}>
              Customer Intelligence<br/>
              <span style={{ color:P.mid }}>at a Glance</span>
            </h1>
            <p className="text-[13px] mt-2.5 max-w-sm mx-auto leading-relaxed"
              style={{ color:`${P.mid}90` }}>
              Paste any customer message — get instant intent, sentiment & urgency analysis.
            </p>
          </motion.div>

          {/* Input */}
          <InputSection onAnalyze={handleAnalyze} loading={loading} />

          {/* Results + History */}
          <div
            ref={resultsRef}
            className="dash-results relative flex flex-col items-center px-5 mt-8 gap-4 pb-20"
            style={{ zIndex:10 }}
          >
            {result && <ResultsDashboard result={result} />}
            {result && (
              <HistorySection
                history={history}
                onRerun={handleRerun}
                onDelete={handleDelete}
              />
            )}
          </div>

          {/* Footer */}
          <footer className="relative text-center py-4 mt-auto"
            style={{ zIndex:10, borderTop:`1px solid ${P.light}25` }}>
            <p className="text-[8px] tracking-widest"
              style={{ color:`${P.light}70`, fontFamily:"'DM Mono',monospace" }}>
              LIMI AI · SYEDA EMAN SEHAR · CUSTOMER INTELLIGENCE DASHBOARD
            </p>
          </footer>

        </motion.div>
      </div>
    </>
  );
}