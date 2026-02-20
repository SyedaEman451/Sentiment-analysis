// ════════════════════════════════════════════════════════
//  LIMI AI — ANALYZER with NEGATION HANDLING
// ════════════════════════════════════════════════════════

// ── Negation check helper ─────────────────────────────
function isNegated(text, keyword) {
  const idx = text.indexOf(keyword);
  if (idx === -1) return false;
  const before = text.slice(Math.max(0, idx - 30), idx);
  const negWords = [
    "not","no","never","dont","don't","doesnt","doesn't",
    "cant","can't","wont","won't","wouldn't","wouldnt",
    "isn't","isnt","wasn't","wasnt","neither","nor",
    "hardly","barely","without","nahi","na","mat",
  ];
  return negWords.some(n => before.includes(n));
}

// ── Intensifier multiplier ────────────────────────────
function getIntensifier(text, keyword) {
  const idx = text.indexOf(keyword);
  if (idx === -1) return 1;
  const before = text.slice(Math.max(0, idx - 25), idx);
  if (/(extremely|absolutely|completely|totally|utterly)/.test(before)) return 2.5;
  if (/(very|really|so|deeply|highly|seriously)/.test(before))          return 2.0;
  if (/(quite|pretty|super|badly|severely)/.test(before))               return 1.5;
  if (/(slightly|somewhat|a bit|a little|kinda)/.test(before))          return 0.5;
  return 1;
}

// ── Sarcasm detection ─────────────────────────────────
function isSarcastic(text) {
  const patterns = [
    /oh (great|wonderful|fantastic|perfect|amazing).{0,40}(delay|broken|issue|problem|wrong|fail)/i,
    /just what i (needed|wanted|expected).{0,30}(delay|broken|issue|wrong|fail)/i,
    /(thanks|thank you).{0,30}(nothing|useless|broken|delay|ruin|waste)/i,
    /wow.{0,20}(another|again|still).{0,30}(delay|broken|issue|problem|fail)/i,
    /great job.{0,30}(ruining|breaking|destroying|delaying|failing)/i,
    /love how.{0,40}(never|always broken|always delay|never work|still not)/i,
    /really (appreciate|love|enjoy).{0,20}(waiting|broken|delay|issue)/i,
  ];
  return patterns.some(p => p.test(text));
}

// ── MAIN FUNCTION ─────────────────────────────────────
export function localAnalyze(rawText) {
  const t = rawText.toLowerCase();

  // ── Keywords ────────────────────────────────────────
  const toxicKw = [
    "idiot","stupid","fool","hate you","useless","pathetic",
    "shut up","go to hell","scammer","garbage","trash","moron",
    "dumb","loser","jerk","bastard","damn you","bloody hell",
    "besharam","nalayak","haramzada","kutha","bakwaas","bekar",
    "harami","gadha","bewaqoof","kamine","pagal","ghatia","ullu",
    "donkey","buddha","rascal","scum","worthless","piece of crap",
    "you suck","this sucks","absolute garbage","total garbage",
    "bullshit","fraud company","cheater","cheat","thief","liar",
    "scammed me","fake","con artist","kameena","badtameez","jahil",
    "ganwar","nonsense","incompetent","stupid company","dumb service",
    "hate this app","bewakoof","kamina","haramkhor","badmaash",
    "jhootay","chor","dhoka","fraud hai","bakwas hai","faltu",
    "bekar hai","ghatiya","ullu ka pattha",
  ];

  const supportKw = [
    "order","delay","delayed","refund","broken","complaint",
    "wrong item","missing item","late delivery","issue","problem",
    "error","unhappy","frustrated","damaged","lost","not working",
    "defective","return","terrible service","awful service",
    "horrible service","worst service","scam","fraud","charge",
    "overcharged","cancel","stuck","failed","not delivered",
    "poor quality","disappointing","unacceptable","rude staff",
    "ignored","never arrived","fix it","need help",
    "technical support","crash","crashing","glitch","bug",
    "not loading","cant access","login issue","password issue",
    "account locked","account suspended","payment failed",
    "transaction failed","double charged","charged twice",
    "wrong charge","unauthorized charge","billing issue",
    "no response","no reply","escalate","manager","supervisor",
    "replacement","exchange","warranty","broken product","faulty",
    "not as described","wrong size","wrong color","incomplete order",
    "partial delivery","empty box","box damaged","package damaged",
    "expired product","app not working","website down","server error",
    "login failed","forgot password","otp not received","unable to",
    "cannot","doesnt work","not functioning","malfunctioning",
    "stopped working","very disappointed","deeply disappointed",
    "extremely frustrated","still waiting","been waiting",
    "waited for days","no update","no tracking",
    "where is my order","track my order","delivery status",
    "shipping problem","shipping delay","kab ayega",
    "deliver nahi hua","paise wapas","item nahi mila",
    "app band hai","login nahi ho raha","password bhool gaya",
    "order nahi aya","refund chahiye","kharab hai","nahi chal raha",
  ];

  const salesKw = [
    "price","pricing","buy","purchase","cost","discount","offer",
    "plan","plans","subscription","how much","upgrade","sign up",
    "register","demo","trial","free trial","package","deal","quote",
    "billing","payment","feature","features","compare","available",
    "bulk order","wholesale","enterprise plan","promo","promotion",
    "coupon","voucher","interested in","want to buy","want to get",
    "how do i","how can i","tell me about","what is the",
    "what are the","monthly plan","annual plan","premium plan",
    "pro plan","business plan","enterprise","team plan","cheap",
    "affordable","budget","worth it","good deal","special offer",
    "flash sale","sale","cashback","loyalty","rewards","referral",
    "api access","developer plan","custom plan","can i get",
    "do you have","do you offer","which plan","tell me more",
    "learn more","more info","details about","specification","specs",
    "storage","bandwidth","included in","comes with","free features",
    "paid features","compare plans","switch plan",
    "cancel subscription","free plan","group discount",
    "student discount","educational","kitna cost","kya price",
    "khareedna","subscription lena","plan chahiye","upgrade karna",
  ];

  const angryKw = [
    "angry","furious","terrible","awful","worst","hate","ridiculous",
    "disgusting","fed up","unacceptable","unhappy","frustrated",
    "outraged","livid","appalling","horrible","rubbish","never again",
    "atrocious","immediately","demand","right now","unbelievable",
    "outrageous","shameful","disgraceful","pathetic service",
    "absolute failure","complete failure","wasted my money","robbery",
    "rip off","ripoff","enough is enough","last straw","done with you",
    "canceling everything","will sue","legal action","file complaint",
    "report you","this is ridiculous","how dare",
    "completely unacceptable","waste of time","not acceptable",
    "not good enough","false advertising","misleading","deceived",
    "lied to","completely useless","never working","always broken",
    "keeps breaking","every single time","repeatedly",
    "countless times","bohot bura","bilkul ghalat","naraaz","gussa",
  ];

  const happyKw = [
    "great","love","excellent","amazing","fantastic","wonderful",
    "happy","satisfied","thank","thanks","awesome","perfect","good",
    "brilliant","impressed","delighted","outstanding","superb",
    "recommend","best","exceptional","thrilled","pleased","incredible",
    "fabulous","marvelous","magnificent","spectacular","phenomenal",
    "stellar","top notch","five stars","5 stars","wow","impressive",
    "really good","very good","works perfectly","works great",
    "seamless","smooth experience","great experience",
    "wonderful experience","amazing experience","love this",
    "love your","absolutely love","genuinely impressed","blown away",
    "game changer","life saver","saved me","helped me",
    "solved my problem","resolved quickly","fast response",
    "quick response","no complaints","happy customer",
    "loyal customer","will come back","keep it up","great job",
    "excellent job","best company","best service","best app",
    "kudos","bravo","bohat acha","zabardast","shukriya",
    "bahut badhiya",
  ];

  // ── Sarcasm check ────────────────────────────────────
  const sarcasm = isSarcastic(rawText);

  // ── Emoji signals ────────────────────────────────────
  const angryEmojis = (rawText.match(/[😤😡🤬😠💢😒🙄😞😢😭❌🚨‼️🆘]/gu) || []).length;
  const happyEmojis = (rawText.match(/[😊😍🥰❤️👍🙏⭐✨🎉😁🤩💯👏🥳😄🌟]/gu) || []).length;

  // ── Bonus signals ────────────────────────────────────
  const exclamations  = (rawText.match(/!/g) || []).length;
  const capsWords     = (rawText.match(/\b[A-Z]{3,}\b/g) || []).length;
  const questions     = (rawText.match(/\?/g) || []).length;
  const negativeCombo = (t.match(/\b(not|never|no|cant|cannot|wont|didnt|doesnt|nahi|na)\b/g) || []).length;

  // ── Smart keyword scoring with negation + intensifier ─
  let toxicScore = 0, supportScore = 0, salesScore = 0;
  let angryScore = 0, happyScore = 0;
  let negatedHappyCount = 0;

  // Toxic scoring
  toxicKw.forEach(kw => {
    if (t.includes(kw)) {
      const neg = isNegated(t, kw);
      const mul = getIntensifier(t, kw);
      toxicScore += neg ? 0 : 3 * mul; // toxic negated = ignore
    }
  });

  // Support scoring
  supportKw.forEach(kw => {
    if (t.includes(kw)) {
      const neg = isNegated(t, kw);
      const mul = getIntensifier(t, kw);
      supportScore += neg ? 0.5 : 2 * mul;
    }
  });

  // Sales scoring
  salesKw.forEach(kw => {
    if (t.includes(kw)) {
      const neg = isNegated(t, kw);
      const mul = getIntensifier(t, kw);
      salesScore += neg ? 0 : 2 * mul;
    }
  });

  // Angry scoring
  angryKw.forEach(kw => {
    if (t.includes(kw)) {
      const neg = isNegated(t, kw);
      const mul = getIntensifier(t, kw);
      // Negated angry = slightly happy (e.g. "not angry at all")
      angryScore += neg ? -0.5 : 2 * mul;
    }
  });

  // Happy scoring — NEGATION MOST IMPORTANT HERE
  happyKw.forEach(kw => {
    if (t.includes(kw)) {
      const neg = isNegated(t, kw);
      const mul = getIntensifier(t, kw);
      if (neg) {
        // "not happy", "never satisfied" = angry signal
        negatedHappyCount++;
        happyScore -= 1;
        angryScore += 2; // flip to angry
      } else {
        happyScore += 2 * mul;
      }
    }
  });

  // ── Final scores ─────────────────────────────────────
  const toxicFinal = toxicScore + (capsWords * 2);

  let angryFinal = angryScore
    + exclamations
    + (negativeCombo * 0.5)
    + (angryEmojis * 2)
    + (negatedHappyCount * 2);

  let happyFinal = happyScore + (happyEmojis * 2);

  const supportFinal = supportScore + (negativeCombo * 0.3);
  const salesFinal   = salesScore   + (questions * 1.5);

  // ── Sarcasm flip ─────────────────────────────────────
  if (sarcasm) {
    angryFinal  += happyFinal * 1.5;
    happyFinal   = Math.max(0, happyFinal - angryScore);
  }

  // ── Intent decision ───────────────────────────────────
  let intent = "General Feedback";
  if (toxicFinal >= 3) {
    intent = "Toxic / Abuse";
  } else if (supportFinal >= salesFinal && supportFinal > 0) {
    intent = "Support / Complaint";
  } else if (salesFinal > 0) {
    intent = "Sales / Inquiry";
  }

  // ── Sentiment decision ────────────────────────────────
  let sentiment = "Neutral";
  if (toxicFinal >= 3 || angryFinal > happyFinal) {
    sentiment = "Angry";
  } else if (happyFinal > angryFinal && happyFinal > 0) {
    sentiment = "Happy";
  }


  return { intent, sentiment, isSarcastic: sarcasm };
}