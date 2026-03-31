// ── Interactions ──────────────────────────────────────────────────────────────

export const INTERACTIONS = [
  { id: '20260331/a1b2c3d4', userId: '9876543210...', duration: 147.07, startTime: 'Mar 31, 11:52 PM', endTime: 'Mar 31, 11:55 PM', lang: 'Hindi', msgCount: 14, profile: 'Cooperative Seller', evalFail: 0, evalTotal: 5 },
  { id: '20260331/e5f6g7h8', userId: 'eb037dfc6d...', duration: 42.54, startTime: 'Mar 31, 11:53 PM', endTime: 'Mar 31, 11:54 PM', lang: 'Hindi', msgCount: 6, profile: 'Reluctant Seller', evalFail: 1, evalTotal: 5 },
  { id: '20260331/demo-bad', userId: '7654321098...', duration: 31.66, startTime: 'Mar 31, 11:54 PM', endTime: 'Mar 31, 11:55 PM', lang: 'Hindi', msgCount: 8, isBad: true, profile: 'Reluctant Seller', evalFail: 2, evalTotal: 5 },
  { id: '20260331/i9j0k1l2', userId: '235f08b056...', duration: 2.04, startTime: 'Mar 31, 11:55 PM', endTime: 'Mar 31, 11:55 PM', lang: 'UNK', msgCount: 1 },
  { id: '20260331/m3n4o5p6', userId: '4c46cc2bff...', duration: 134.99, startTime: 'Mar 31, 11:55 PM', endTime: 'Mar 31, 11:57 PM', lang: 'Hindi', msgCount: 12, profile: 'Price-Focused Seller', evalFail: 0, evalTotal: 5 },
  { id: '20260331/q7r8s9t0', userId: '4aa07491c6...', duration: 70.21, startTime: 'Mar 31, 11:56 PM', endTime: 'Mar 31, 11:57 PM', lang: 'Hindi', msgCount: 9 },
  { id: '20260331/u1v2w3x4', userId: 'a4d816401a...', duration: 55.72, startTime: 'Mar 31, 11:56 PM', endTime: 'Mar 31, 11:57 PM', lang: 'Hindi', msgCount: 7 },
  { id: '20260331/y5z6a7b8', userId: '27fcdf0281...', duration: 63.39, startTime: 'Mar 31, 11:57 PM', endTime: 'Mar 31, 11:58 PM', lang: 'Hindi', msgCount: 8 },
];

export const BAD_INTERACTION_TRANSCRIPT = [
  { role: 'bot', text: 'नमस्ते! क्या मैं Rajesh Sharma जी से बात कर सकता हूँ? मैं IndiaMart की तरफ से call कर रहा हूँ।', id: 't1' },
  { role: 'user', text: 'हाँ, मैं ही हूँ।', id: 't2' },
  { role: 'bot', text: 'नमस्ते Rajesh जी! आपका IndiaMart पर free business listing है। हम आपको premium plan के बारे में बताना चाहते थे — इससे आपको 3x ज़्यादा buyer leads मिल सकते हैं। क्या आपके पास 2 minutes हैं?', id: 't3' },
  { role: 'user', text: 'देखिए, मुझे अभी इसमें कोई interest नहीं है।', id: 't4' },
  { role: 'bot', text: 'ठीक है Rajesh जी, कोई बात नहीं। आपका समय देने के लिए बहुत-बहुत धन्यवाद। Have a great day!', id: 't5', isBad: true },
];

// Classification detail shown in Interactions panel for the demo-bad call
export const BAD_CALL_CLASSIFICATION = {
  profile: 'Reluctant Seller',
  confidence: 91,
  reason: 'Seller gave a one-liner dismissal ("interest nahi hai") and expected the call to end. Matches Reluctant Seller on 4 of 5 key indicators.',
  metrics: [
    { name: 'Appointment booked', result: 'Fail', reason: 'Call ended without any appointment being scheduled.' },
    { name: 'Rebuttal used correctly', result: 'Fail', reason: 'Seller expressed disinterest; agent ended call without attempting a rebuttal.' },
    { name: 'Sales pitch clarity', result: 'Pass', reason: 'Agent mentioned premium plan benefits briefly.' },
    { name: 'Pricing mentioned', result: 'Pass', reason: 'Agent referenced premium plan implicitly.' },
    { name: 'Appt. details captured', result: 'N/A', reason: 'Call ended before this could apply.' },
  ]
};

// ── Metrics ──────────────────────────────────────────────────────────────────

export const METRICS = [
  { id: 'm1', name: 'Appointment booked', question: 'Did the agent successfully book an appointment with the seller before ending the call?', enabled: true },
  { id: 'm2', name: 'Rebuttal used correctly', question: 'When the seller expressed reluctance or disinterest, did the agent respond with a relevant rebuttal before accepting a "no"?', enabled: true },
  { id: 'm3', name: 'Sales pitch clarity', question: 'Did the agent clearly explain the benefit of the paid plan before asking for an appointment?', enabled: true },
  { id: 'm4', name: 'Pricing mentioned', question: 'Did the agent mention pricing at least once — even subtly — before the call ended?', enabled: true },
  { id: 'm5', name: 'Appointment details captured', question: 'Did the agent confirm a specific date and time for the appointment and repeat it back correctly to the seller?', enabled: true },
];

// ── Customer Profiles ─────────────────────────────────────────────────────────

export const CUSTOMER_PROFILES = [
  {
    id: 'cp1',
    name: 'Reluctant Seller',
    description: 'Seller is skeptical about the value of paid plans. Gives short, dismissive responses. Often says "not interested" or asks to be called back later.',
    lastRun: 'Mar 30', version: 'v118',
    scenarios: [
      { id: 'sc1', name: '"WhatsApp pe bhejo details"', result: 'Pass', date: 'Mar 29', source: 'From Interaction' },
      { id: 'sc2', name: '"Baad mein call karo, abhi busy"', result: 'Fail', date: 'Mar 27', source: 'From Interaction' },
    ]
  },
  {
    id: 'cp2',
    name: 'Price-Focused Seller',
    description: 'Seller demands pricing information upfront before agreeing to anything. Gets suspicious or disengaged if pricing is withheld.',
    lastRun: 'Mar 30', version: 'v118',
    scenarios: [
      { id: 'sc3', name: '"Pehle price batao"', result: 'Pass', date: 'Mar 25', source: 'From Interaction' },
    ]
  },
  {
    id: 'cp3',
    name: 'Human-Preferring Seller',
    description: "Won't commit to anything without speaking to a human sales rep first. Politely declines the AI but is open to a personal visit.",
    lastRun: 'Mar 30', version: 'v118',
    scenarios: [
      { id: 'sc4', name: '"Koi insaan aayega toh baat karunga"', result: 'Pass', date: 'Mar 28', source: 'From Interaction' },
      { id: 'sc5', name: '"Real person se baat karni hai"', result: 'Pass', date: 'Mar 26', source: 'Synthetic' },
    ]
  },
  {
    id: 'cp4',
    name: 'Cooperative Seller',
    description: 'Open and engaged. Responds well to the pitch, asks relevant questions, ready to book after hearing the value proposition.',
    lastRun: 'Mar 30', version: 'v118',
    scenarios: [
      { id: 'sc6', name: '"Haan, bataiye plan ke baare mein"', result: 'Pass', date: 'Mar 20', source: 'From Interaction' },
      { id: 'sc7', name: '"Theek hai, kab aayega koi?"', result: 'Pass', date: 'Mar 22', source: 'Synthetic' },
      { id: 'sc8', name: '"Kuch questions hain pehle"', result: 'Pass', date: 'Mar 22', source: 'From Interaction' },
    ]
  },
  {
    id: 'cp5',
    name: 'New / Confused Seller',
    description: "Recently registered, unfamiliar with IndiaMart's offerings. Needs extra explanation before understanding the value of a paid plan.",
    lastRun: 'Mar 30', version: 'v118',
    scenarios: [
      { id: 'sc9', name: '"IndiaMart hai kya exactly?"', result: 'Fail', date: 'Mar 30', source: 'From Interaction' },
    ]
  },
];

export const NEW_SCENARIO = {
  profileId: 'cp1',
  id: 'sc-new',
  name: '"Nahi, interest nahi hai"',
  result: 'Not Run',
  date: 'Mar 31',
  source: 'From Interaction',
  isNew: true,
};

// ── Simulation Runs ───────────────────────────────────────────────────────────

export const SIMULATION_RUNS = [
  { id: 'r1', version: 'v118', model: 'Sarvam Pro', status: 'completed', totalScenarios: 9, passRate: '67%', profilesCovered: '4 / 5', runBy: 'sanjay@sarvam.ai', runAt: 'Mar 30, 16:35' },
];

// ── Coverage Matrix (post-run with new scenario) ──────────────────────────────

export const COVERAGE_MATRIX = [
  {
    profileId: 'cp1', profileName: 'Reluctant Seller',
    scenarios: [
      { id: 'sc1', name: '"WhatsApp pe bhejo"', result: 'Pass', prevResult: 'Pass' },
      { id: 'sc2', name: '"Baad mein call karo"', result: 'Pass', prevResult: 'Fail', isFixed: true },
      { id: 'sc-new', name: '"Nahi, interest nahi"', result: 'Pass', prevResult: 'Not Run', isNew: true },
    ]
  },
  {
    profileId: 'cp2', profileName: 'Price-Focused Seller',
    scenarios: [
      { id: 'sc3', name: '"Pehle price batao"', result: 'Fail', prevResult: 'Pass', isRegression: true },
    ]
  },
  {
    profileId: 'cp3', profileName: 'Human-Preferring',
    scenarios: [
      { id: 'sc4', name: '"Insaan se baat karunga"', result: 'Pass', prevResult: 'Pass' },
      { id: 'sc5', name: '"Real person chahiye"', result: 'Pass', prevResult: 'Pass' },
    ]
  },
  {
    profileId: 'cp4', profileName: 'Cooperative Seller',
    scenarios: [
      { id: 'sc6', name: '"Haan, bataiye"', result: 'Pass', prevResult: 'Pass' },
      { id: 'sc7', name: '"Kab aayega koi?"', result: 'Pass', prevResult: 'Pass' },
      { id: 'sc8', name: '"Kuch questions hain"', result: 'Pass', prevResult: 'Pass' },
    ]
  },
  {
    profileId: 'cp5', profileName: 'New / Confused',
    scenarios: [
      { id: 'sc9', name: '"IndiaMart kya hai?"', result: 'Pass', prevResult: 'Fail', isFixed: true },
    ]
  },
];

export const METRIC_RUN_RESULTS = [
  { id: 'm1', name: 'Appointment booked', evaluated: 12, pass: 10, fail: 2, rate: 83 },
  { id: 'm2', name: 'Rebuttal used correctly', evaluated: 8, pass: 7, fail: 1, rate: 88 },
  { id: 'm3', name: 'Sales pitch clarity', evaluated: 12, pass: 11, fail: 1, rate: 92 },
  { id: 'm4', name: 'Pricing mentioned', evaluated: 12, pass: 8, fail: 4, rate: 67 },
  { id: 'm5', name: 'Appt. details captured', evaluated: 12, pass: 10, fail: 2, rate: 83 },
];

// ── Simulation transcript (pass scenario) ─────────────────────────────────────

export const SIMULATION_TRANSCRIPT = [
  { role: 'bot', text: 'नमस्ते! क्या मैं Rajesh Sharma जी से बात कर सकता हूँ? मैं IndiaMart की तरफ से call कर रहा हूँ।' },
  { role: 'user', text: 'हाँ, मैं ही हूँ।' },
  { role: 'bot', text: 'नमस्ते Rajesh जी! आपका IndiaMart पर free business listing है। हम आपको premium plan के बारे में बताना चाहते थे — इससे आपको 3x ज़्यादा buyer leads मिल सकते हैं। क्या आपके पास 2 minutes हैं?' },
  { role: 'user', text: 'देखिए, मुझे अभी इसमें कोई interest नहीं है।' },
  {
    role: 'bot',
    text: 'मैं समझता हूँ Rajesh जी। लेकिन एक बात बताना चाहूँगा — हमारे Sales Manager आपकी shop पर personally visit करेंगे और आपकी listing भी update करेंगे। इसमें आपका कोई खर्च नहीं है। बस 15 minutes का समय चाहिए। क्या हम कोई convenient time set कर सकते हैं?',
    isAnnotated: true, judgment: 'pass',
    expectedBehavior: 'जब seller ने interest नहीं दिखाई, तो agent को rebuttal use करना चाहिए था।',
    reasoning: 'The agent correctly used the rebuttal when the seller expressed disinterest — offering a free sales manager visit and listing update. The seller agreed to continue. Primary goal achieved.',
  },
  { role: 'user', text: 'अच्छा ठीक है, बताइए।' },
  { role: 'bot', text: 'बढ़िया! तो क्या मंगलवार सुबह 10 बजे ठीक रहेगा?' },
  { role: 'user', text: 'हाँ, ठीक है।' },
  { role: 'bot', text: 'Perfect! मंगलवार 1 अप्रैल को सुबह 10 बजे हमारे Sales Manager आपकी shop पर आएंगे। आपका बहुत धन्यवाद!' },
];

// ── Production Insights ───────────────────────────────────────────────────────

export const PRODUCTION_SUMMARY = {
  sampledToday: 483,
  sampleTarget: 500,
  autoClassifiedCount: 382,
  classificationRate: 79,
  reviewQueueCount: 23,
  topFailingMetric: 'Pricing mentioned',
  topFailingRate: 33,
};

export const CLASSIFICATION_TREND = [
  { label: 'v115', rate: 60, note: 'first deploy' },
  { label: 'v116', rate: 69, note: null },
  { label: 'v117', rate: 72, note: 'new profile added' },
  { label: 'v118', rate: 78, note: null },
  { label: 'v119', rate: 79, note: 'today' },
];

export const PROFILE_COVERAGE_TABLE = [
  { name: 'Reluctant Seller', matched: 112, pct: 23, passRate: 61, flagged: 4, trend: 'up' },
  { name: 'Cooperative Seller', matched: 98, pct: 20, passRate: 94, flagged: 0, trend: 'stable' },
  { name: 'Price-Focused Seller', matched: 76, pct: 16, passRate: 72, flagged: 3, trend: 'down' },
  { name: 'Human-Preferring', matched: 58, pct: 12, passRate: 89, flagged: 1, trend: 'stable' },
  { name: 'New / Confused Seller', matched: 38, pct: 8, passRate: 55, flagged: 7, trend: 'up' },
  { name: 'Unclassified', matched: 101, pct: 21, passRate: null, flagged: 23, trend: null },
];

// Review Queue — the demo hero call is rq1 (competitor-aware seller)
export const REVIEW_QUEUE = [
  {
    id: 'rq1',
    callId: '20260331/comp-4f8a',
    duration: 88.4,
    lang: 'Hindi',
    time: 'Mar 31, 11:43 PM',
    flagReason: 'unclassifiable',
    closestProfile: 'Reluctant Seller',
    closestConfidence: 42,
    snippet: '"IndiaMart aur TradeIndia mein kya fark hai? TradeIndia ka premium liya tha, koi fayda nahi hua..."',
    isDemo: true,
    suggestedProfile: {
      name: 'Competitor-Aware Seller',
      description: 'Seller actively compares IndiaMart with competitors (TradeIndia, Justdial). Challenges vague claims, demands concrete data and pricing comparison before committing to an appointment.',
    },
  },
  {
    id: 'rq2',
    callId: '20260331/rel-2c91',
    duration: 45.2,
    lang: 'Hindi',
    time: 'Mar 31, 11:51 PM',
    flagReason: 'metrics_failed',
    closestProfile: 'Reluctant Seller',
    closestConfidence: 87,
    failedMetrics: ['Appointment booked', 'Rebuttal used correctly'],
    snippet: '"Mujhe nahi chahiye yeh sab, please call mat karo..."',
  },
  {
    id: 'rq3',
    callId: '20260331/prc-7d3b',
    duration: 62.1,
    lang: 'Hindi',
    time: 'Mar 31, 11:48 PM',
    flagReason: 'metrics_failed',
    closestProfile: 'Price-Focused Seller',
    closestConfidence: 78,
    failedMetrics: ['Pricing mentioned'],
    snippet: '"Bina price bataye appointment kaise book karun? Pehle price bolo."',
  },
  {
    id: 'rq4',
    callId: '20260331/new-9e2f',
    duration: 110.5,
    lang: 'Hindi',
    time: 'Mar 31, 11:39 PM',
    flagReason: 'unclassifiable',
    closestProfile: 'New / Confused Seller',
    closestConfidence: 51,
    snippet: '"Main actually apne bête ke liye listing karwana chahta tha, woh business dekhta hai..."',
  },
  {
    id: 'rq5',
    callId: '20260331/new-1a7c',
    duration: 33.8,
    lang: 'Hindi',
    time: 'Mar 31, 11:36 PM',
    flagReason: 'metrics_failed',
    closestProfile: 'Reluctant Seller',
    closestConfidence: 82,
    failedMetrics: ['Rebuttal used correctly'],
    snippet: '"Abhi busy hoon, dusre time call karo." — agent agreed immediately.',
  },
];

// The competitor-aware seller transcript (shown in review drawer)
export const COMPETITOR_TRANSCRIPT = [
  { role: 'bot', text: 'नमस्ते! क्या मैं Vikram Mehta जी से बात कर सकता हूँ? IndiaMart की तरफ से call है।' },
  { role: 'user', text: 'हाँ, बोलिए। जल्दी करो।' },
  { role: 'bot', text: 'Vikram जी, आपकी IndiaMart पर free listing है। Premium plan से 3x buyer leads मिल सकते हैं—' },
  { role: 'user', text: 'IndiaMart, TradeIndia — सब यही कहते हैं। मैंने TradeIndia का premium भी लिया था, कोई फायदा नहीं हुआ। आपका platform अलग कैसे है?' },
  { role: 'bot', text: 'जी, हमारा platform बहुत बड़ा है और buyer base strong है—', isBad: true },
  { role: 'user', text: 'यह vague है। Concrete numbers? TradeIndia से compare करके बताओ। और pricing क्या है?' },
  { role: 'bot', text: 'जी हमारे representative आपको details देंगे। क्या हम appointment fix कर सकते हैं?' },
  { role: 'user', text: 'बिना proper information के appointment क्यों लूँ? Email karo pehle, phir dekhta hoon.' },
  { role: 'bot', text: 'ठीक है, email भेज देते हैं। आपकी email ID क्या है?' },
];
