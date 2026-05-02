/* ============================================================
   KAST QUIZ - quiz.js
   Quiz data, logic, scoring and results
   ============================================================ */

// ─── BG GRADIENTS PER QUESTION ──────────────────────────────
const BG_THEMES = [
  'radial-gradient(ellipse 80% 60% at 70% 20%, rgba(108,59,235,0.45) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(0,201,167,0.2) 0%, transparent 60%), linear-gradient(135deg, #07070F 0%, #0D0D26 100%)',
  'radial-gradient(ellipse 80% 60% at 30% 20%, rgba(0,201,167,0.35) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 80%, rgba(108,59,235,0.2) 0%, transparent 60%), linear-gradient(135deg, #070F14 0%, #0D2622 100%)',
  'radial-gradient(ellipse 80% 60% at 60% 30%, rgba(245,200,66,0.3) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 30% 80%, rgba(155,89,245,0.2) 0%, transparent 60%), linear-gradient(135deg, #0F0D07 0%, #26220D 100%)',
  'radial-gradient(ellipse 80% 60% at 40% 20%, rgba(155,89,245,0.45) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 80%, rgba(245,200,66,0.15) 0%, transparent 60%), linear-gradient(135deg, #0A0714 0%, #15102A 100%)',
  'radial-gradient(ellipse 80% 60% at 70% 30%, rgba(0,201,167,0.4) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 20% 70%, rgba(108,59,235,0.25) 0%, transparent 60%), linear-gradient(135deg, #070F12 0%, #0D2220 100%)',
  'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(245,100,100,0.3) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 30% 80%, rgba(108,59,235,0.25) 0%, transparent 60%), linear-gradient(135deg, #0F0709 0%, #26100D 100%)',
  'radial-gradient(ellipse 80% 60% at 30% 30%, rgba(108,59,235,0.4) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 70%, rgba(0,201,167,0.3) 0%, transparent 60%), linear-gradient(135deg, #070714 0%, #0D0D2A 100%)',
  'radial-gradient(ellipse 80% 60% at 60% 20%, rgba(245,200,66,0.35) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(0,201,167,0.25) 0%, transparent 60%), linear-gradient(135deg, #0F0F07 0%, #252510 100%)',
];

// ─── QUIZ QUESTIONS ──────────────────────────────────────────
const questions = [
  {
    id: 1,
    meta: "YOUR LIFESTYLE",
    text: "Which best describes how you earn money?",
    options: [
      { icon: "🌐", label: "Remote freelancer", sub: "Clients across multiple countries", value: "global" },
      { icon: "🏢", label: "Office worker", sub: "Steady salary, local spending", value: "local" },
      { icon: "📈", label: "Crypto/DeFi earner", sub: "Yield, staking, and on-chain income", value: "defi" },
      { icon: "🚀", label: "Startup founder", sub: "Building a business globally", value: "business" },
    ]
  },
  {
    id: 2,
    meta: "YOUR SPENDING",
    text: "Where do you typically spend money?",
    options: [
      { icon: "✈️", label: "Traveling constantly", sub: "Different country every month", value: "global" },
      { icon: "🛒", label: "Local everyday", sub: "Groceries, dining, local shops", value: "local" },
      { icon: "💻", label: "Online & digital", sub: "SaaS, cloud, subscriptions", value: "defi" },
      { icon: "🌎", label: "Mix of everything", sub: "Local + international payments", value: "business" },
    ]
  },
  {
    id: 3,
    meta: "YOUR RELATIONSHIP WITH MONEY",
    text: "What's your biggest frustration with traditional banking?",
    options: [
      { icon: "💸", label: "Hidden FX fees", sub: "Charged just for spending abroad", value: "global" },
      { icon: "🔒", label: "Card blocked abroad", sub: "Bank freezes card without notice", value: "global" },
      { icon: "📉", label: "No yield on savings", sub: "Savings earn almost nothing", value: "defi" },
      { icon: "🌍", label: "Can't pay global teams", sub: "Slow, expensive wire transfers", value: "business" },
    ]
  },
  {
    id: 4,
    meta: "CRYPTO COMFORT",
    text: "How do you feel about crypto and stablecoins?",
    options: [
      { icon: "🔥", label: "All in on crypto", sub: "BTC, ETH, SOL — I hold it all", value: "defi" },
      { icon: "😎", label: "Comfortable user", sub: "I use stables and DeFi regularly", value: "defi" },
      { icon: "🤔", label: "Curious beginner", sub: "Interested but still learning", value: "local" },
      { icon: "💰", label: "Just want stable USD", sub: "Crypto tools, fiat mindset", value: "global" },
    ]
  },
  {
    id: 5,
    meta: "YOUR FINANCIAL GOAL",
    text: "What's your #1 financial goal right now?",
    options: [
      { icon: "💹", label: "Grow my savings", sub: "Maximize yield and APY", value: "defi" },
      { icon: "🗺️", label: "Spend freely worldwide", sub: "No limits, no blocked cards", value: "global" },
      { icon: "👥", label: "Pay my global team", sub: "Fast, low-fee international payouts", value: "business" },
      { icon: "🏦", label: "Get real USD access", sub: "US account without US residency", value: "global" },
    ]
  },
  {
    id: 6,
    meta: "YOUR CASHBACK STYLE",
    text: "What kind of rewards matter most to you?",
    options: [
      { icon: "🎯", label: "Flat % on everything", sub: "Up to 5% cashback, always on", value: "global" },
      { icon: "📊", label: "Yield on my balance", sub: "APY while my money sits", value: "defi" },
      { icon: "🐧", label: "Exclusive perks", sub: "NFT collab cards & community", value: "defi" },
      { icon: "📦", label: "Business rewards", sub: "Cost savings on operations", value: "business" },
    ]
  },
  {
    id: 7,
    meta: "YOUR PAYMENT NEEDS",
    text: "How do you send money internationally?",
    options: [
      { icon: "⚡", label: "Instant transfers", sub: "Stablecoin P2P to anyone", value: "defi" },
      { icon: "🏦", label: "ACH / Wire transfer", sub: "Bank-grade USD transfers", value: "global" },
      { icon: "📱", label: "App-to-app", sub: "KAST Tag and in-app payments", value: "local" },
      { icon: "🏢", label: "Business payroll", sub: "Pay teams in 170+ countries", value: "business" },
    ]
  },
  {
    id: 8,
    meta: "FINAL QUESTION",
    text: "Pick the sentence that resonates most with you:",
    options: [
      { icon: "🌐", label: "\"My bank doesn't know what country I'm in\"", sub: "You move, your money moves with you", value: "global" },
      { icon: "📈", label: "\"Idle money is wasted money\"", sub: "You want yield on every dollar", value: "defi" },
      { icon: "🚀", label: "\"I need to pay my team in 12 countries\"", sub: "Scale without banking friction", value: "business" },
      { icon: "🃏", label: "\"I want the coolest crypto card\"", sub: "Pengu Card? Yes please.", value: "local" },
    ]
  }
];

// ─── PERSONA RESULTS ─────────────────────────────────────────
const personas = {
  global: {
    badge: "GLOBE TROTTER",
    title: "The Borderless Spender",
    desc: "You live life without borders — your office could be Bali, your dinner could be Buenos Aires. Traditional banks can't keep up with you, but KAST was built for exactly this. No blocked cards. No hidden FX fees. 170+ countries, always ready.",
    img: "KAST-neon.jpg",
    products: [
      { icon: "💳", name: "KAST Crypto Card", desc: "Spend in 170+ countries with up to 5% cashback & 0% FX on local spend" },
      { icon: "🏦", name: "Global USD Account", desc: "Real US account number — no US residency required" },
      { icon: "💸", name: "KAST Pay", desc: "Send money globally in 18+ currencies, 24/7 instantly" },
    ]
  },
  defi: {
    badge: "YIELD HUNTER",
    title: "The Capital Maximizer",
    desc: "Idle cash is your enemy. You think in APY, stablecoin vaults, and on-chain yield. KAST bridges the gap between DeFi returns and real-world spending — earn up to 10% APY while having a card you can tap anywhere Visa works.",
    img: "KAST-cards.jpg",
    products: [
      { icon: "📈", name: "KAST Earn Vaults", desc: "Up to 10% APY with risk-adjusted, institutional-grade vaults via Gauntlet" },
      { icon: "💳", name: "Pengu Card", desc: "Exclusive NFT collab crypto card — spend SOL, ETH, BTC directly" },
      { icon: "🔄", name: "KAST Convert", desc: "Crypto in, spendable stablecoins out — instantly" },
    ]
  },
  business: {
    badge: "BUILDER",
    title: "The Global Operator",
    desc: "You're building something big and need a financial stack that can keep up. Pay your global team instantly, move capital without limits, and get white-glove support when it matters. KAST Business is your financial command center.",
    img: "raagulan-pathy-landscape.jpg",
    products: [
      { icon: "🏢", name: "KAST Business", desc: "Pay global teams instantly, move capital without limits" },
      { icon: "🌍", name: "Global Payouts", desc: "Send USD, local currencies to 170+ countries at once" },
      { icon: "☁️", name: "KAST Cloud", desc: "Pay cloud bills (AWS, GCP, Azure) with stablecoins" },
    ]
  },
  local: {
    badge: "MODERN SPENDER",
    title: "The Smart Everyday Spender",
    desc: "You're practical and forward-thinking — you want a card that just works, everywhere, with real rewards. KAST gives you the best of modern fintech: crypto-powered, fiat-friendly, with cashback on every swipe and an app that feels premium.",
    img: "KAST-cards.jpg",
    products: [
      { icon: "💳", name: "KAST Virtual Card", desc: "Add to Apple Pay or Google Pay — spend instantly anywhere" },
      { icon: "🎯", name: "Flat Cashback", desc: "Up to 3-5% cashback on every purchase, every day" },
      { icon: "📱", name: "KAST Tag", desc: "Send money instantly to any KAST user for free" },
    ]
  }
};

// ─── STATE ───────────────────────────────────────────────────
let currentQ   = 0;
let answers    = [];
let selected   = null;

// ─── INIT ────────────────────────────────────────────────────
function startQuiz() {
  document.getElementById('landing').classList.remove('active');
  document.getElementById('quiz').classList.add('active');
  currentQ = 0; answers = []; selected = null;
  document.getElementById('q-total').textContent = questions.length;
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentQ];
  // BG
  const bg = document.getElementById('quiz-bg');
  bg.style.background = BG_THEMES[currentQ % BG_THEMES.length];

  // progress
  const pct = (currentQ / questions.length) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('q-current').textContent = currentQ + 1;

  const card = document.getElementById('question-card');
  card.classList.remove('exiting');

  document.getElementById('question-meta').textContent = q.meta;
  document.getElementById('question-text').textContent = q.text;

  // options
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  grid.className = 'options-grid';
  if (q.options.length === 3) grid.classList.add('three-col');
  if (q.options.length === 1) grid.classList.add('single-col');

  selected = null;
  document.getElementById('next-btn').disabled = true;

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.setAttribute('id', `option-${currentQ}-${i}`);
    btn.innerHTML = `
      <div class="option-icon">${opt.icon}</div>
      <div class="option-content">
        <span class="option-label">${opt.label}</span>
        <span class="option-sub">${opt.sub}</span>
      </div>
      <div class="option-check">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
    `;
    btn.addEventListener('click', () => selectOption(btn, opt.value, i));
    grid.appendChild(btn);
  });

  // next btn label
  const isLast = currentQ === questions.length - 1;
  document.getElementById('next-label').textContent = isLast ? 'See My Results' : 'Next Question';
}

function selectOption(btn, value, index) {
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selected = value;
  document.getElementById('next-btn').disabled = false;

  // small haptic-like bounce
  btn.style.transform = 'scale(0.97)';
  setTimeout(() => { btn.style.transform = ''; }, 120);
}

function nextQuestion() {
  if (selected === null) return;
  answers.push(selected);

  if (currentQ < questions.length - 1) {
    const card = document.getElementById('question-card');
    card.classList.add('exiting');
    setTimeout(() => {
      currentQ++;
      renderQuestion();
    }, 350);
  } else {
    showResult();
  }
}

// ─── SCORING ─────────────────────────────────────────────────
function showResult() {
  // tally votes
  const tally = { global: 0, defi: 0, business: 0, local: 0 };
  answers.forEach(a => { if (tally[a] !== undefined) tally[a]++; });

  // find winner
  let winner = 'global';
  let max = -1;
  Object.entries(tally).forEach(([k, v]) => { if (v > max) { max = v; winner = k; } });

  const persona = personas[winner];

  // switch screens
  document.getElementById('quiz').classList.remove('active');
  const resultScreen = document.getElementById('result');
  resultScreen.classList.add('active');

  // result BG
  const rBg = document.getElementById('result-bg');
  const rBgMap = { global: BG_THEMES[0], defi: BG_THEMES[2], business: BG_THEMES[3], local: BG_THEMES[6] };
  rBg.style.background = rBgMap[winner];

  // populate
  document.getElementById('result-badge').textContent = persona.badge;
  document.getElementById('result-persona-title').textContent = persona.title;
  document.getElementById('result-persona-desc').textContent = persona.desc;

  // image
  const imgWrap = document.getElementById('result-persona-img');
  imgWrap.innerHTML = `
    <img src="${persona.img}" alt="${persona.title}" />
    <div class="img-overlay"></div>
  `;

  // products
  const productList = document.getElementById('result-products-list');
  productList.innerHTML = persona.products.map(p => `
    <div class="product-item">
      <div class="product-icon">${p.icon}</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
      </div>
      <div class="product-arrow">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </div>
  `).join('');

  // confetti particles
  spawnResultParticles();
}

function restartQuiz() {
  document.getElementById('result').classList.remove('active');
  document.getElementById('landing').classList.add('active');
  currentQ = 0; answers = []; selected = null;
}

// ─── PARTICLE EFFECTS ─────────────────────────────────────────
function spawnLandingParticles() {
  const container = document.getElementById('particles');
  const colors = ['108,59,235', '0,201,167', '245,200,66', '155,89,245'];
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      background: rgba(${color}, ${Math.random() * 0.5 + 0.2});
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

function spawnResultParticles() {
  const container = document.getElementById('result-particles');
  container.innerHTML = '';
  const colors = ['245,200,66', '108,59,235', '0,201,167', '155,89,245', '255,255,255'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 8 + 3;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const delay = Math.random() * 2;
    const dur = Math.random() * 3 + 2;
    p.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      background: rgba(${color}, ${Math.random() * 0.6 + 0.3});
      animation: float-particle ${dur}s ${delay}s ease-in-out infinite alternate;
    `;
    container.appendChild(p);
  }
}

// ─── INIT ON LOAD ────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  spawnLandingParticles();
});
