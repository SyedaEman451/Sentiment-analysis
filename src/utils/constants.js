export const P = {
  lightest: "#F2EAF7",
  light:    "#C59DD9",
  mid:      "#7A3F91",
  dark:     "#2B0D3E",
};

export const INTENT_CFG = {
  "Support / Complaint": { icon:"🎧", color:P.mid,    bg:P.lightest,  border:`${P.light}50`, dot:P.light,   desc:"Customer needs help or is filing a complaint." },
  "Sales / Inquiry":     { icon:"💼", color:P.dark,   bg:P.lightest,  border:`${P.light}50`, dot:P.mid,     desc:"Customer is interested in purchasing or learning more." },
  "General Feedback":    { icon:"💡", color:P.mid,    bg:P.lightest,  border:`${P.light}50`, dot:P.light,   desc:"Customer is sharing a general opinion or experience." },
  "Toxic / Abuse":       { icon:"🚫", color:"#be123c", bg:"#fff1f5",  border:"#fecdd380",    dot:"#fb7185", desc:"Abusive or toxic message detected. Handle with care." },
};

export const SENTIMENT_CFG = {
  Happy:   { icon:"😊", color:"#0369a1", bg:"#f0f9ff",  border:"#bae6fd80",    bar:"#38bdf8", score:88, label:"Positive", desc:"Customer appears satisfied and content." },
  Neutral: { icon:"😐", color:P.mid,    bg:P.lightest,  border:`${P.light}50`, bar:P.light,   score:50, label:"Neutral",  desc:"Customer tone is calm and informational." },
  Angry:   { icon:"😡", color:"#be123c", bg:"#fff1f5",  border:"#fecdd380",    bar:"#fb7185", score:12, label:"Negative", desc:"Customer is upset — handle with care." },
};

export const PLACEHOLDERS = [
  "Type a customer message here…",
  "e.g. My order never arrived and nobody is helping!",
  "e.g. What are your pricing plans?",
  "e.g. Your service was absolutely amazing!",
  "e.g. The app keeps crashing, please fix it urgently.",
  "e.g. I want to cancel my subscription.",
  "e.g. I have been waiting 2 weeks, still no delivery!",
];

export const QUICK_MSGS = [
  { text:"My order is delayed and nobody is responding 😤", tag:"Support", color:P.mid },
  { text:"How can I upgrade to the premium plan?",         tag:"Sales",   color:P.dark },
  { text:"Great service, really impressed! 😊",            tag:"Happy",   color:"#0369a1" },
  { text:"You idiot, your app is broken and useless",      tag:"Toxic",   color:"#be123c" },
  { text:"I want a refund immediately, unacceptable",      tag:"Urgent",  color:"#be123c" },
  { text:"What features does the enterprise plan include?",tag:"Sales",   color:P.dark },
  { text:"The app keeps crashing every time I open it",    tag:"Support", color:P.mid },
  { text:"Waiting 2 weeks for delivery, no update!",       tag:"Urgent",  color:"#be123c" },
  { text:"Do you offer student discounts or bulk pricing?",tag:"Sales",   color:P.dark },
  { text:"Your team went above and beyond, love this! ❤️", tag:"Happy",   color:"#0369a1" },
  { text:"Wrong item delivered, fix this immediately",     tag:"Support", color:P.mid },
  { text:"Can I get a free trial before purchasing?",      tag:"Sales",   color:P.dark },
];