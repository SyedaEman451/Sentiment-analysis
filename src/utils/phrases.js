export function extractPhrases(text) {
  const patterns = [
    /my order [^.!?]{0,40}/gi,
    /i (?:need|want|would like|am|feel|have been|haven't) [^.!?]{0,40}/gi,
    /not (?:working|received|delivered|happy|satisfied|good)[^.!?]{0,30}/gi,
    /(?:please|could you|can you|would you) [^.!?]{0,40}/gi,
    /(?:never|always|every time) [^.!?]{0,40}/gi,
    /how (?:do|can|much|to|long) [^.!?]{0,40}/gi,
    /(?:refund|cancel|broken|delayed|missing|lost|damaged)[^.!?]{0,30}/gi,
    /(?:still waiting|been waiting|waited for)[^.!?]{0,30}/gi,
  ];
  const found = new Set();
  patterns.forEach(p => {
    const m = text.match(p);
    if (m) m.forEach(x => found.add(x.trim().slice(0, 65)));
  });
  return [...found].slice(0, 4);
}