export const personalInfo = {
  name: 'Satyam Gonkar',
  shortName: 'SG',
  title: 'Data Science Student & Software Developer',
  tagline: 'Turning raw data & complex ideas into sleek, real-world solutions.',
  bio: `I am a Computer Science student at Bansal College of Engineering, Bhopal (RGPV, Batch 2024–2028). Passionate about Data Science, Machine Learning, and Web Development, I focus on analyzing data patterns and building full-stack applications with clean code and high visual aesthetics.`,
  location: 'Ashoka Garden, Bhopal, Madhya Pradesh, India',
  college: 'Bansal College of Engineering, Mandideep (RGPV)',
  degree: 'B.Tech in Computer Science & Engineering (Semester 5)',
  school: 'Govt. Excellence School Barghat',
  email: 'gonkarsatyam0@gmail.com',
  linkedin: 'https://linkedin.com/in/satyamgonkar',
  github: 'https://github.com/satyamgonkar',
  certificatesUrl: 'https://drive.google.com/drive/folders/1cXC7Cu6k_lkGoBqvsVBiPmC6uGIkf6ME?usp=sharing',
  availability: 'Open to Internships, Freelance Work & Collaborations'
}

export const stats = [
  { count: '8+', label: 'Projects Built' },
  { count: '6+', label: 'Languages' },
  { count: '1st', label: 'TechnoVision 2026 Prize' },
  { count: '1', label: 'Freelance Client Delivered' },
  { count: '4+', label: 'Certifications' }
]

export const typewriterWords = [
  'Data Scientist',
  'Python Developer',
  'Full Stack Builder',
  'Problem Solver',
  'Freelance Web Dev'
]

export const projects = [
  {
    id: 'sentify',
    name: 'Sentify',
    subtitle: 'E-Commerce Product Sentiment & Rating Analyzer',
    year: '5th Sem • 2026',
    version: 'v1.0.5',
    apkVersion: 'v1.0.4',
    category: 'ds',
    badge: 'Minor Project • v1.0.5',
    icon: '🔍',
    customView: 'sentify',
    tags: ['Python', 'Streamlit', 'vaderSentiment', 'Gemini AI', 'SerpApi', 'SQLite', 'Pandas', 'Seaborn', 'WordCloud', 'Docker', 'Android (Kotlin)'],
    summary: 'Paste an Amazon or Flipkart link to expose hidden complaints, flag rating-vs-text mismatches, and get a clear GOOD / AVERAGE / WASTE verdict with a 0–100 Trust Score.',
    description: 'Star ratings alone can mislead — a 4.2★ product can still hide serious issues with size, fabric, battery drain, leakage, or late delivery. Sentify accepts a single Amazon or Flipkart product link, fetches live reviews via SerpApi (cached locally in SQLite WAL mode), scores text with offline-safe vaderSentiment, detects rating-vs-text contradictions, classifies category-specific complaint drivers across 5 domains, and delivers an explainable GOOD / AVERAGE / WASTE verdict backed by Gemini AI summaries and 6 visual charts — shipped as both a Dockerized web app and a Kotlin Android APK.',
    highlights: [
      'SSRF-safe single-link parser supporting Amazon & Flipkart URLs with automatic ASIN / PID extraction',
      'Offline-safe vaderSentiment scoring + rating-vs-text mismatch detection (e.g. 5★ with negative text or 1★ with praise)',
      'Auto-detected multi-domain complaint & praise drivers across Fashion, Electronics, Home & Kitchen, Beauty & General',
      '0–100 Trust Score (60% text sentiment + 40% star rating) with up to −6 pt mismatch transparency adjustment',
      'Batched Gemini AI executive summaries (gemini-3.1-flash-lite) with SQLite caching and deterministic rule-based fallback',
      '6 visual analytics: sentiment donut, 1★–5★ rating bar, mismatch heatmap, complaint drivers & positive/negative word clouds',
      'Server-side SerpApi live fetching with SQLite WAL caching — zero API keys ever requested from end users',
      'Containerized Docker deployment on Render plus native Kotlin Android WebView APK (v1.0.4) with shimmer skeleton loader'
    ],
    status: 'Live',
    statusClass: 'status-live',
    github: 'https://github.com/satyamgonkar/Sentify',
    liveUrl: 'https://sentify-1qxm.onrender.com/',
    apkUrl: 'https://github.com/satyamgonkar/Sentify/releases/tag/v1.0.4',
    apkDownloadUrl: 'https://github.com/satyamgonkar/Sentify/releases/download/v1.0.4/Sentify.apk',
    featured: true,
    caseStudy: {
      platforms: ['Amazon', 'Flipkart'],
      quickStats: [
        { value: '60 / 40', label: 'Text vs. Rating Split' },
        { value: '5', label: 'Product Categories' },
        { value: '6', label: 'Analytics Charts' },
        { value: '15', label: 'Automated Tests' }
      ],
      pipeline: [
        { step: '01', title: 'Validate URL', desc: 'SSRF-safe parser detects Amazon / Flipkart & extracts ASIN or PID.' },
        { step: '02', title: 'Cache or Fetch', desc: 'Checks SQLite WAL cache first; fetches live reviews via SerpApi on miss.' },
        { step: '03', title: 'Preprocess Text', desc: 'Cleans URLs/HTML while keeping punctuation & negations for VADER.' },
        { step: '04', title: 'Score Sentiment', desc: 'Labels each review Positive, Neutral, or Negative with compound score.' },
        { step: '05', title: 'Mismatch Check', desc: 'Flags 4★–5★ negative reviews and 1★–2★ positive contradictions.' },
        { step: '06', title: 'Tag Drivers', desc: 'Auto-detects category and maps complaint & praise aspect keywords.' },
        { step: '07', title: 'Visualize Data', desc: 'Generates donut, rating bar, heatmap, driver bars & word clouds.' },
        { step: '08', title: 'Verdict & AI Brief', desc: 'Computes Trust Score, GOOD / AVERAGE / WASTE & Gemini summary.' }
      ],
      verdicts: [
        {
          label: 'GOOD',
          color: '#1E9B55',
          criteria: 'Trust Score ≥ 65 & Negative < 25%',
          meaning: 'Positive review sentiment aligns strongly with star ratings.'
        },
        {
          label: 'AVERAGE',
          color: '#E09F24',
          criteria: 'Trust Score 45–64 (or notable negative share)',
          meaning: 'Decent stars on the surface, but recurring complaints worth reviewing.'
        },
        {
          label: 'WASTE',
          color: '#D64545',
          criteria: 'Trust Score < 45 or Negative ≥ 45%',
          meaning: 'High buyer dissatisfaction; risky purchase to avoid.'
        }
      ],
      categories: [
        {
          id: 'fashion',
          label: 'Fashion & Apparel',
          drivers: ['Size / Fit', 'Quality & Fabric', 'Colour Mismatch', 'Stitching & Durability', 'Delivery & Packaging']
        },
        {
          id: 'electronics',
          label: 'Electronics & Audio',
          drivers: ['Battery & Charging', 'Performance & Bugs', 'Sound / Display', 'Build Quality', 'Delivery & Packaging', 'Value for Money']
        },
        {
          id: 'home_kitchen',
          label: 'Home & Kitchen',
          drivers: ['Build & Material', 'Leakage & Insulation', 'Durability & Ease of Use', 'Size / Capacity', 'Delivery & Packaging']
        },
        {
          id: 'beauty',
          label: 'Beauty & Personal Care',
          drivers: ['Effectiveness / Results', 'Skin Reaction & Safety', 'Texture & Fragrance', 'Packaging & Authenticity', 'Delivery & Transit']
        },
        {
          id: 'general',
          label: 'General E-Commerce',
          drivers: ['Quality & Build', 'Performance & Usability', 'Accuracy vs Description', 'Delivery & Packaging', 'Price & Value', 'Customer Support']
        }
      ],
      visuals: [
        { icon: '🍩', title: 'Sentiment Share Donut', desc: 'Positive / Neutral / Negative % breakdown with review count.' },
        { icon: '📊', title: '1★–5★ Rating Distribution', desc: 'Percentage bar chart exposing rating skew.' },
        { icon: '🔥', title: 'Mismatch Heatmap', desc: 'Seaborn crosstab of star ratings vs. VADER sentiment labels.' },
        { icon: '⚠️', title: 'Top Complaint Drivers', desc: 'Horizontal bar chart of negative aspect mentions and share.' },
        { icon: '💚', title: 'Positive Word Cloud', desc: 'Stopword-filtered terms praised most by happy buyers.' },
        { icon: '❤️', title: 'Negative Word Cloud', desc: 'Recurring complaint vocabulary surfaced in negative reviews.' }
      ],
      modules: [
        { path: 'app.py', desc: 'Streamlit dashboard UI, verdict cards, venom animations & dialogs' },
        { path: 'src/url_parser.py', desc: 'SSRF-safe Amazon/Flipkart validator, ASIN & PID extractor' },
        { path: 'src/fetchers/live_api.py', desc: 'Live SerpApi adapter for Amazon & Flipkart review schemas' },
        { path: 'src/cache.py', desc: 'SQLite WAL-mode cache for review bundles & Gemini insights' },
        { path: 'src/nlp.py', desc: 'Text cleaning & offline-safe vaderSentiment polarity scorer' },
        { path: 'src/aspects.py', desc: '5-domain category detection & complaint/praise taxonomies' },
        { path: 'src/analyzer.py', desc: 'Mismatch detection, driver aggregation, Trust Score & verdict engine' },
        { path: 'src/gemini_insights.py', desc: 'Batched Gemini JSON insights with rule-based fallback' },
        { path: 'src/visuals.py', desc: 'Matplotlib, Seaborn & WordCloud chart builders' },
        { path: 'android/', desc: 'Kotlin WebView app (minSdk 26, shimmer skeleton, LOAD_NO_CACHE)' },
        { path: 'Dockerfile & render.yaml', desc: 'Non-root container setup with health check on Render' },
        { path: 'tests/', desc: '15 pytest unit & integration tests across parser, API & analyzer' }
      ],
      limitations: [
        'Sarcasm, slang, and Hinglish (mixed-language) reviews can reduce lexicon accuracy.',
        'Keyword-based aspect matching is fast & explainable but may miss subtle phrasing.',
        'Live review volume depends on SerpApi & platform availability/quotas.'
      ],
      team: ['Satyam Gonkar', 'Pratham Thakur', 'Priya Lowanshi', 'Rajnandani Rajput']
    }
  },
  {
    id: 'musafirhub',
    name: 'MusafirHub',
    year: '5th Sem • 2026',
    category: 'ds',
    badge: 'Major Project',
    icon: '✈️',
    tags: ['Python', 'Django', 'Flask', 'Scikit-learn', 'MySQL', 'Razorpay'],
    summary: 'All-in-one travel booking system featuring demand forecasting, customer segmentation, and price trend analytics.',
    description: 'An end-to-end travel booking platform covering hotels, flights, trains, buses, and cabs. Beyond standard booking flows, MusafirHub integrates ML analytics models built with Scikit-learn, pandas, and NumPy for forecasting booking demand, segmenting users, and flagging fraudulent transactions.',
    highlights: [
      'Demand forecasting and price fluctuation prediction using Scikit-learn',
      'Razorpay payment gateway integration with automated SMTP confirmation emails',
      'Customer segmentation and anomaly detection algorithms for fraud prevention',
      'Comprehensive admin portal with real-time revenue and booking charts'
    ],
    status: 'Completed',
    statusClass: 'status-done',
    github: 'https://github.com/satyamgonkar/Portfolio',
    featured: true
  },
  {
    id: 'agriconnect',
    name: 'AgriConnect',
    subtitle: 'Direct Farm-to-Market Platform with 3-Tier Bilingual Voice AI',
    year: '5th Sem • Present',
    version: 'Next.js 14',
    category: 'web',
    badge: 'Full-Stack Marketplace',
    icon: '🌾',
    customView: 'agriconnect',
    tags: ['Next.js 14', 'React 18', 'TypeScript', 'Custom CSS', 'Neon Postgres', 'Gemini AI', 'Groq Llama 3.3', 'Zustand', 'Twilio Verify', 'React-Leaflet', 'Recharts', 'Vitest'],
    summary: 'Multi-portal agricultural marketplace (65 routes, 19 APIs, 8 Zustand stores) connecting farmers, wholesalers, and consumers with Hindi/English voice AI listings and APMC mandi pricing.',
    description: 'A collaborative full-stack Next.js 14 + Neon Serverless Postgres marketplace built with a 100% custom CSS design system (no Tailwind). Features 4 portals (Farmer, Wholesaler, Consumer, Admin), 240+ Hindi localization strings, Twilio Verify OTP login, Leaflet farm mapping, client-side image compression, and a resilient 3-tier voice AI agent (Gemini 2.0 Flash with 3-key rotation → Groq Llama 3.3 70B → 696-line offline rule-based NLP).',
    highlights: [
      '4 distinct portals across 65 App Router pages, 19 serverless API routes, and 8 Zustand state stores',
      '3-tier bilingual voice AI fallback: Gemini 2.0 Flash (3-key round-robin) → Groq Llama 3.3 70B → offline rule-based NLP (696 LOC)',
      'Hindi/Devanagari crop mapping, unit normalization (quintal/bori/katta/peti → kg), and 10 voice intents via Web Speech API + TTS',
      '100% custom CSS design architecture (no Tailwind) with hydration-safe Hindi/English localization (240+ translations)',
      'Neon Serverless Postgres, Twilio Verify OTP auth, React-Leaflet field mapping, Recharts analytics & browser image compression',
      'Cheerio + Groq APMC mandi pricing support and Netlify SSR deployment (@netlify/plugin-nextjs)'
    ],
    status: 'Active',
    statusClass: 'status-live',
    github: 'https://github.com/AmoghRaghuwanshi/agriconnect-final',
    readmeUrl: 'https://github.com/AmoghRaghuwanshi/agriconnect-final/blob/main/AI_SYSTEM.md',
    featured: true,
    caseStudy: {
      quickStats: [
        { value: '65', label: 'Next.js App Routes' },
        { value: '19', label: 'Serverless API Routes' },
        { value: '8', label: 'Zustand State Stores' },
        { value: '3-Tier', label: 'Voice AI Fallback Chain' }
      ],
      aiTiers: [
        {
          key: 'gemini',
          label: 'TIER 1 • GEMINI',
          criteria: 'gemini-2.0-flash × 3 Keys',
          meaning: 'Primary LLM with round-robin key rotation on 429 limits, structured JSON output, and temperature 0.1.'
        },
        {
          key: 'groq',
          label: 'TIER 2 • GROQ',
          criteria: 'llama-3.3-70b-versatile',
          meaning: 'Ultra-fast backup LLM using the same system prompt whenever all Gemini keys are exhausted.'
        },
        {
          key: 'local',
          label: 'TIER 3 • OFFLINE',
          criteria: '696-LOC Rule-Based NLP',
          meaning: 'Zero-cost regex + Hindi/Devanagari dictionary engine parsing crops, units, prices & intents offline.'
        }
      ],
      voiceSteps: [
        { step: '01', title: 'Speech-to-Text', desc: 'MicFAB captures live Hindi/English voice via Web Speech API (hi-IN).' },
        { step: '02', title: 'POST /api/agent', desc: 'Sends transcript & language to the server-side agent route.' },
        { step: '03', title: '3-Tier Extraction', desc: 'Gemini → Groq → offline regex extracts crop, variety, kg qty & ₹/kg price.' },
        { step: '04', title: 'Map Intent', desc: 'Classifies into 10 intents (CREATE_LISTING, CHECK_MANDI_PRICE, etc.).' },
        { step: '05', title: 'Hindi TTS Reply', desc: 'Speaks confirmation back through browser SpeechSynthesis.' },
        { step: '06', title: 'Auto-Fill & Route', desc: 'Navigates to the target screen and prefills form fields from query params.' }
      ],
      explorerTabs: [
        {
          id: 'portals',
          label: '4 Portals',
          items: [
            { title: '/farmer/*', desc: 'Dashboard, listings, my-fields, calendar, forecast, income, score, weather, yield' },
            { title: '/wholesaler/*', desc: 'Browse, RFQ, standing orders, credit, favourites, invoices, orders & profile' },
            { title: '/marketplace/*', desc: 'Consumer storefront, cart, checkout, payment, success, orders & mandi rates' },
            { title: '/admin/*', desc: 'Analytics, farmers, wholesalers, users, mandi, disputes, orders & support' }
          ]
        },
        {
          id: 'intents',
          label: '10 Voice Intents',
          items: [
            { title: 'CREATE_LISTING', desc: 'Extracts crop, qty & ₹/kg price and prefills /farmer/listings/new' },
            { title: 'CHECK_MANDI_PRICE', desc: 'Routes straight to live APMC /mandi price insights' },
            { title: 'VIEW_ORDERS / INCOME', desc: 'Opens /farmer/orders or /farmer/income hands-free' },
            { title: 'PAUSE / RESUME / EDIT', desc: 'Manages active crop listings and price updates' },
            { title: 'VIEW_SCORE / DELIVERY', desc: 'Checks farmer accuracy score or marks out-for-delivery' },
            { title: 'HELP', desc: 'Shows spoken command guide overlay without leaving the page' }
          ]
        },
        {
          id: 'apis',
          label: 'API Routes (19)',
          items: [
            { title: '/api/agent/process', desc: 'Server-side 3-tier AI voice transcript processor' },
            { title: '/api/listings & /orders', desc: 'Marketplace inventory CRUD, checkout & order lifecycle' },
            { title: '/api/mandi & /forecast', desc: 'APMC mandi prices, Cheerio scraping & crop forecasts' },
            { title: '/api/fields & /weather', desc: 'GIS field mapping (React-Leaflet) & weather endpoints' },
            { title: '/api/auth & /users', desc: 'Twilio Verify OTP authentication & role-based guards' },
            { title: '/api/analysis & /stats', desc: 'Dashboard metrics, accuracy scores & DB utilities' }
          ]
        },
        {
          id: 'units',
          label: 'HI / Unit Maps',
          items: [
            { title: '1 quintal (क्विंटल)', desc: 'Normalized to 100 kg (per-quintal price ÷ 100)' },
            { title: '1 bori / katta', desc: 'Normalized to 50 kg in both LLM & regex parsers' },
            { title: '1 peti (पेटी)', desc: 'Normalized to 20 kg crate weight' },
            { title: '42+ Crop Aliases', desc: 'Maps gehun/गेहूं, pyaz/प्याज, tamatar, dhan, kapas & more' }
          ]
        },
        {
          id: 'stores',
          label: 'Zustand Stores (8)',
          items: [
            { title: 'authStore & adminStore', desc: 'Session auth, role gates & admin portal state' },
            { title: 'cartStore & orderStore', desc: 'Shopping cart items, checkout & order history' },
            { title: 'listingStore & rfqStore', desc: 'Crop listings plus wholesaler bulk RFQ flows' },
            { title: 'standingOrder & language', desc: 'Recurring B2B orders & hydration-safe HI/EN toggle' }
          ]
        }
      ],
      modules: [
        { path: 'app/', desc: '65 App Router pages spanning Farmer, Wholesaler, Consumer & Admin portals' },
        { path: 'app/api/agent/process/route.ts', desc: 'Unified endpoint driving the 3-tier voice AI pipeline' },
        { path: 'lib/services/agent/', desc: 'geminiRotation.ts, ruleBasedFallback.ts (696 LOC), intentActions & TTS' },
        { path: 'components/farmer/MicFAB.tsx', desc: 'Global floating mic button with waveform & state transitions' },
        { path: 'lib/db.ts & scripts/', desc: 'Neon Serverless Postgres client + GIS/analysis table setup scripts' },
        { path: 'lib/i18n/translations.ts', desc: 'Hydration-safe Hindi & English localization across portals' },
        { path: 'store/', desc: '8 modular Zustand stores isolating auth, cart, listings, RFQs & orders' },
        { path: 'netlify.toml & TECH_STACK.md', desc: 'Netlify Next.js SSR config plus full architecture documentation' }
      ],
      limitations: [
        'Custom CSS design system (no Tailwind) — intentionally separated from the old portfolio tag.',
        'Voice STT uses the browser-native Web Speech API, which works best in Chromium browsers.',
        'Collaborative repository hosted under github.com/AmoghRaghuwanshi/agriconnect-final.'
      ]
    }
  },
  {
    id: 'civil-builder',
    name: 'Civil Builder Landing Page',
    subtitle: 'Lotus Builders & Developers — Dombivli-Kalyan Real Estate Site',
    year: '4th Sem',
    version: 'Freelance',
    category: 'freelance',
    badge: 'Paid Freelance Client',
    icon: '🏗️',
    customView: 'civilbuilder',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Font Awesome 6', 'Web3Forms', 'Responsive Grid', 'Logo Design', 'Freelance'],
    summary: 'Paid Internshala freelance landing page and logo design for Lotus Builders & Developers (Dombivli-Kalyan, Mumbai), featuring MAHARERA showcase, amenities, floor plans, and Web3Forms lead capture.',
    description: 'A real-world client website and brand logo delivered via Internshala Freelance for Lotus Builders & Developers in Dombivli-Kalyan, Mumbai. Built with clean HTML5, CSS3, and vanilla JavaScript, showcasing 3 residential projects (Yashashree Heights G+7, Prathamesh Plaza G+5, and an upcoming luxury tower), MAHARERA registration details, external amenities, construction specifications, floor-plan layout, leadership profiles, and an async Web3Forms inquiry form with spam protection.',
    highlights: [
      'Real-world paid freelance client project delivered for Lotus Builders & Developers (Dombivli-Kalyan, Mumbai)',
      'Showcases 3 projects: Yashashree Heights (G+7 Ongoing, MAHARERA P51700079342), Prathamesh Plaza (G+5 Completed), and New Luxury Tower (Upcoming)',
      'Detailed flagship breakdown: 6 external amenities, 8 material specifications, nearby & upcoming infra, and floor-plan layout',
      'Working async Web3Forms inquiry form (fetch POST + JSON feedback + hidden botcheck honeypot) and smooth anchor scrolling',
      'Custom responsive CSS Grid layout styled in brand Lotus Magenta (#E91E63) and Architectural Blue (#0077B6)',
      'Leadership section highlighting Ankush Padalkar and Reshma Padalkar (B.E. Civil)'
    ],
    status: 'Delivered',
    statusClass: 'status-live',
    github: 'https://github.com/satyamgonkar/lotusBuilder_webpage',
    readmeUrl: 'https://github.com/satyamgonkar/lotusBuilder_webpage/blob/main/demo/index.html',
    featured: true,
    caseStudy: {
      quickStats: [
        { value: '3 Projects', label: 'Ongoing, Done, Upcoming' },
        { value: 'G+7 Tower', label: 'Flagship Showcase' },
        { value: '6 + 8', label: 'Amenities & Specs' },
        { value: 'Web3Forms', label: 'Async Lead Inquiry' }
      ],
      properties: [
        {
          statusKey: 'ongoing',
          statusLabel: 'ONGOING PROJECT',
          name: 'Yashashree Heights',
          meta: 'G+7 Storey • Dombivali-East',
          desc: 'MAHARERA Reg: P51700079342 • Vastu-compliant, proposed 9m road, KDMC water & floor-plan layout.'
        },
        {
          statusKey: 'done',
          statusLabel: 'COMPLETED',
          name: 'Prathamesh Plaza',
          meta: 'G+5 Storey • Dombivali-East',
          desc: 'Completed residential tower handed over on schedule with customer satisfaction focus.'
        },
        {
          statusKey: 'soon',
          statusLabel: 'UPCOMING',
          name: 'New Luxury Tower',
          meta: 'Upcoming • Dombivali-East',
          desc: 'Teaser card for the next premium residential development with teaser preview imagery.'
        }
      ],
      sections: [
        { step: '01', title: 'Sticky Nav & Hero', desc: 'Logo mark, 5 anchor links, full-bleed hero banner & Book A Site Visit CTA.' },
        { step: '02', title: 'Who We Are', desc: '5+ year developer background, Vision & Mission callout, and 4 quality pillars.' },
        { step: '03', title: 'Project Portfolio', desc: '3-card status grid for Ongoing, Completed, and Upcoming Dombivali towers.' },
        { step: '04', title: 'Ongoing Deep Dive', desc: 'Yashashree Heights RERA tag, 6 amenities, 8 specs, connectivity & floor plan.' },
        { step: '05', title: 'Leadership Team', desc: 'Cards for Ankush Padalkar (10 yrs exp) & Reshma Padalkar (B.E. Civil).' },
        { step: '06', title: 'Contact & Leads', desc: 'Sonarpada office info plus async Web3Forms POST form with honeypot guard.' }
      ],
      explorerTabs: [
        {
          id: 'amenities',
          label: 'Amenities (6)',
          items: [
            { title: 'Power Backup', desc: 'Common area power backup & branded lift backup' },
            { title: 'Terrace Gymnasium', desc: 'Dedicated rooftop gym space for residents' },
            { title: '2 & 4 Wheeler Parking', desc: 'Ample parking space planned on premises' },
            { title: 'Solar Panels', desc: 'Rooftop solar panel installation on terrace' },
            { title: 'Earthquake Resistant', desc: 'Structural safety built to seismic resistance standards' },
            { title: 'Branded Lift', desc: 'Elevator installation backed up for power outages' }
          ]
        },
        {
          id: 'specs',
          label: 'Specifications (8)',
          items: [
            { title: 'Flooring & Walls', desc: '32×32 vitrified tiles (anti-skid balcony) & gypsum finish' },
            { title: 'Kitchen Setup', desc: 'Granite platform, stainless steel sink & designer wall tiles' },
            { title: 'Windows & Doors', desc: 'Powder-coated sliding French windows & decorative main door' },
            { title: 'Electrical & Plumbing', desc: 'Modular switches, AC/TV points & concealed plumbing' },
            { title: 'Storage Provision', desc: 'Dedicated loft storage included in apartments' },
            { title: 'Utilities', desc: 'Proposed 9m road access, Vastu-compliant & KDMC water' }
          ]
        },
        {
          id: 'connectivity',
          label: 'Connectivity',
          items: [
            { title: 'Nearby (2 Mins)', desc: 'Metro Station, D’Mart, R Mall & local schools' },
            { title: 'Airport Access', desc: 'Upcoming airport connectivity corridor' },
            { title: 'Kalyan Ring Roads', desc: 'Regional arterial access across Dombivli-Kalyan' },
            { title: 'Tunnel & Bullet Train', desc: 'Airoli-Katai Tunnel & Ahmedabad-Mumbai Bullet Train' }
          ]
        },
        {
          id: 'leadform',
          label: 'Web3Forms Flow',
          items: [
            { title: 'Async Fetch Submit', desc: 'POSTs JSON form data to api.web3forms.com/submit' },
            { title: 'Botcheck Honeypot', desc: 'Hidden checkbox guards against automated spam submissions' },
            { title: 'Inline Status Feedback', desc: 'Shows sending, success (5s auto-clear) & error states' },
            { title: 'Smooth Anchor Scroll', desc: 'Vanilla JS intercepts # links for smooth section navigation' }
          ]
        }
      ],
      modules: [
        { path: 'demo/index.html', desc: '485-line semantic landing page covering all 6 sections & inquiry form' },
        { path: 'demo/style.css', desc: '631-line responsive stylesheet (#E91E63 primary & #0077B6 secondary)' },
        { path: 'demo/script.js', desc: 'Smooth scrolling & async Web3Forms JSON submission handler' },
        { path: 'demo/*.jpeg', desc: '5 local assets: logo, Yashashree, Prathamesh, floor plan & upcoming teaser' },
        { path: 'README.md', desc: 'Mumbai Civil Builders overview, feature list & tech stack summary' }
      ],
      limitations: [
        'Static HTML/CSS/JS showcase living under demo/ without a bundler or live Pages URL linked yet.',
        'Minor cleanup items exist in the repo: leading slash image paths (/image.jpeg, /blurbuilding.jpeg) and a .comm email typo.'
      ]
    }
  },
  {
    id: 'aegis-link',
    name: 'Aegis Link',
    subtitle: 'Smart-Home Keyless Entry, Automation & Safety Platform',
    year: '2025',
    version: 'IoT Concept',
    category: 'iot',
    badge: 'Hardware Concept • IoT',
    icon: '🏠',
    customView: 'aegis',
    tags: ['IoT', 'RFID', 'NFC', 'PIR Motion', 'IR Sensors', 'Gas Sensors', 'C++', 'Microcontrollers'],
    summary: 'Smart-home hardware concept combining RFID/NFC keyless entry, switchless motion-driven appliance control, gas-hazard buzzer alerts, and a central SaaS dashboard.',
    description: 'An integrated IoT home automation and safety concept. Aegis Link pairs RFID/NFC authentication modules for keyless door entry with infrared, PIR motion, and ambient light sensors for switchless lighting and appliance control, plus gas sensors wired to alert buzzers and a central SaaS web dashboard connected to microcontrollers.',
    highlights: [
      'RFID and NFC authentication modules for keyless entry door security',
      'Automated appliance and lighting toggling using ambient light, IR, and PIR motion sensors',
      'Hazard detection system using gas sensors with immediate buzzer alerts',
      'Central SaaS web dashboard concept connected to microcontroller nodes'
    ],
    status: 'Completed',
    statusClass: 'status-done',
    github: 'https://github.com/satyamgonkar',
    featured: false,
    caseStudy: {
      quickStats: [
        { value: '3 Layers', label: 'Access, Auto, Safety' },
        { value: '4 Modules', label: 'RFID, PIR/IR, Gas, Web' },
        { value: 'C++', label: 'Microcontroller Logic' },
        { value: 'Concept', label: 'No Public Repo Yet' }
      ],
      layers: [
        {
          key: 'access',
          label: 'ACCESS',
          criteria: 'RFID & NFC Entry',
          meaning: 'Handles keyless door access by authenticating authorized RFID cards and NFC tags before unlocking.'
        },
        {
          key: 'auto',
          label: 'AUTOMATE',
          criteria: 'Switchless PIR & IR',
          meaning: 'Reads ambient light, infrared, and motion triggers to toggle lighting and appliances hands-free.'
        },
        {
          key: 'safety',
          label: 'PROTECT',
          criteria: 'Gas Sensor & Buzzer',
          meaning: 'Monitors air safety with gas sensor arrays and activates alert buzzers when hazard levels spike.'
        }
      ],
      flowSteps: [
        { step: '01', title: 'Sense', desc: 'RFID/NFC readers, PIR/IR motion, ambient light & gas sensors capture events.' },
        { step: '02', title: 'Sample MCU', desc: 'Microcontroller C++ logic reads sensor states across connected input modules.' },
        { step: '03', title: 'Authenticate', desc: 'Validates RFID/NFC tag credentials before granting keyless door access.' },
        { step: '04', title: 'Switch Loads', desc: 'Toggles lighting and home appliances without manual wall switches.' },
        { step: '05', title: 'Alert Hazard', desc: 'Triggers audible alert buzzers whenever gas sensors detect a hazard.' },
        { step: '06', title: 'SaaS Dashboard', desc: 'Surfaces node status and safety alerts inside a central web dashboard concept.' }
      ],
      explorerTabs: [
        {
          id: 'access',
          label: 'Access (RFID/NFC)',
          items: [
            { title: 'RFID Module', desc: 'Card-based credential check for keyless door entry' },
            { title: 'NFC Module', desc: 'Tap-to-unlock access with compatible NFC tags or devices' },
            { title: 'Entry Security', desc: 'Reduces reliance on physical keys with fast local checks' },
            { title: 'Access Control Flow', desc: 'Separates authorized entry events from unverified scans' }
          ]
        },
        {
          id: 'auto',
          label: 'Automation (PIR/IR)',
          items: [
            { title: 'PIR Motion Sensors', desc: 'Detects occupancy to switch room lighting automatically' },
            { title: 'Infrared Sensors', desc: 'Enables touchless/switchless appliance triggering' },
            { title: 'Ambient Light Sensing', desc: 'Avoids turning lights on unnecessarily in bright daylight' },
            { title: 'Energy Convenience', desc: 'Cuts idle appliance usage through automated shutoff' }
          ]
        },
        {
          id: 'safety',
          label: 'Safety (Gas Sensor)',
          items: [
            { title: 'Gas Sensor Array', desc: 'Continuously monitors ambient air for gas-leak hazards' },
            { title: 'Alert Buzzers', desc: 'Provides instant local audible warnings on threshold breaches' },
            { title: 'Always-On Monitoring', desc: 'Runs alongside entry and automation checks on the MCU' },
            { title: 'Safety-First Priority', desc: 'Flags hazard events ahead of routine switching tasks' }
          ]
        },
        {
          id: 'dashboard',
          label: 'Dashboard (SaaS)',
          items: [
            { title: 'Central Web Portal', desc: 'Designed as a unified view over connected microcontroller nodes' },
            { title: 'Appliance Oversight', desc: 'Groups keyless access, lighting & safety into one interface' },
            { title: 'Hazard Alert Visibility', desc: 'Surfaces gas sensor warnings alongside local buzzer alarms' },
            { title: 'Concept Status', desc: 'Architecture stage — no public source repo or live URL yet' }
          ]
        }
      ],
      limitations: [
        'Hardware concept — no public GitHub repository, firmware source, or wiring schematic published yet.',
        'Dashboard and microcontroller sync depend on physical hardware assembly and network connectivity.',
        'No dedicated live demo URL available at this stage.'
      ]
    }
  },
  {
    id: 'snake-game',
    name: 'Snake Game in C',
    subtitle: 'Terminal Arcade Engine with Linked-List Body & Speed Scaling',
    year: '2nd Sem',
    version: 'C11',
    category: 'cpp',
    badge: 'Game Engine • C11',
    icon: '🐍',
    customView: 'snake',
    tags: ['C11', 'Linked List', 'CLI', 'Algorithms', 'Win32 API', 'POSIX termios', 'Makefile', 'Unit Tests'],
    summary: 'Classic 32×18 terminal Snake game written in pure C11 with non-blocking WASD/Arrow input, reverse-direction guard, progressive speed scaling, and persistent high scores.',
    description: 'A modular terminal Snake game engine built in pure C11 with zero external libraries. The snake body uses a dynamic singly linked list that grows cleanly on food consumption and frees all memory on restart or exit. Features cross-platform non-blocking input (Win32 <conio.h> and POSIX <termios.h>), a reverse-direction guard against rapid two-key self-reversals, deterministic full-board food spawn fallback, flicker-free console rendering, persistent highscore.txt storage, and 6 automated unit tests compiled cleanly under -Wall -Wextra -Werror.',
    highlights: [
      'Dynamic Segment linked-list body with clean O(1) head prepend and safe memory teardown',
      'Cross-platform non-blocking keyboard input supporting W/A/S/D and arrow keys on Windows & POSIX',
      'Reverse-direction guard anchored to last committed tick direction to block rapid 2-key reversals',
      'Progressive speed scaling: frame delay drops by 10ms per food (170ms down to 60ms) at +10 pts/food',
      'Wall and self-collision checks allowing legal movement onto the vacating tail cell on normal ticks',
      'Deterministic fallback food scan when the board fills up, plus persistent highscore.txt file I/O',
      'Verified with 6/6 automated C unit tests under gcc -Wall -Wextra -Werror -std=c11 and Makefile targets'
    ],
    status: '6/6 Tests',
    statusClass: 'status-live',
    github: 'https://github.com/satyamgonkar/Snake-Game-C',
    readmeUrl: 'https://github.com/satyamgonkar/Snake-Game-C#build--run',
    featured: true,
    caseStudy: {
      quickStats: [
        { value: '32 × 18', label: 'Board Grid (576 Cells)' },
        { value: '170→60ms', label: 'Speed Scaling Range' },
        { value: '6 / 6', label: 'Unit Tests Passed' },
        { value: '0', label: 'External Libraries' }
      ],
      mechanics: [
        {
          key: 'movement',
          label: 'MOVEMENT',
          criteria: 'Linked-List + Turn Guard',
          meaning: 'Prepends a new head each tick and ignores 180° turns against the last committed direction.'
        },
        {
          key: 'scoring',
          label: 'SCORING',
          criteria: '+10 pts • −10ms / Food',
          meaning: 'Skips tail trimming to grow, ramps speed toward 60ms, and updates high_score live.'
        },
        {
          key: 'collision',
          label: 'COLLISION',
          criteria: 'Wall, Self & Full Board',
          meaning: 'Flags bounds hits and body overlaps while allowing moves into the vacating tail cell.'
        }
      ],
      loopSteps: [
        { step: '01', title: 'Init State', desc: 'Loads highscore.txt and spawns a 4-segment linked list centered on the grid.' },
        { step: '02', title: 'Render Grid', desc: 'Moves cursor to (0,0) and draws the 32×18 HUD, borders, @ head, o body & * food.' },
        { step: '03', title: 'Frame Delay', desc: 'Sleeps for state.delay_ms (170ms start, scaling down to 60ms as score rises).' },
        { step: '04', title: 'Poll Input', desc: 'Drains buffered WASD/arrow keys without blocking; Q exits cleanly.' },
        { step: '05', title: 'Step Engine', desc: 'Validates walls/self, handles growth, updates score & spawns next food safely.' },
        { step: '06', title: 'Save & Replay', desc: 'Writes new high score to disk, clears buffer on game over, and awaits R or Q.' }
      ],
      explorerTabs: [
        {
          id: 'controls',
          label: 'Controls',
          items: [
            { title: 'W / ↑', desc: 'Turn snake upward' },
            { title: 'S / ↓', desc: 'Turn snake downward' },
            { title: 'A / ←', desc: 'Turn snake left' },
            { title: 'D / →', desc: 'Turn snake right' },
            { title: 'R', desc: 'Instant replay on Game Over' },
            { title: 'Q', desc: 'Quit & restore console cursor' }
          ]
        },
        {
          id: 'windows',
          label: 'Windows (MinGW)',
          code: 'gcc -Wall -Wextra -Werror -std=c11 -Iinclude \\\n  src/main.c src/snake.c src/render.c src/input.c src/highscore.c -o snake.exe\n.\\snake.exe'
        },
        {
          id: 'posix',
          label: 'Linux / macOS',
          code: 'make\n./snake\n\n# Or run unit tests:\nmake test'
        },
        {
          id: 'tests',
          label: 'Unit Tests (6/6)',
          items: [
            { title: 'test_init_and_movement', desc: 'Verifies initial length, clamped high score, and step advance' },
            { title: 'test_reverse_direction_guard', desc: 'Blocks immediate and rapid 2-key 180° reversals' },
            { title: 'test_food_growth_and_speed_scaling', desc: 'Confirms length +1, +10 score, −10ms delay & safe respawn' },
            { title: 'test_wall_collision', desc: 'Ensures stepping past board boundary triggers game over' },
            { title: 'test_self_collision', desc: 'Loops a 5-segment snake into its own body to trigger game over' },
            { title: 'test_highscore_persistence', desc: 'Saves, reloads, removes file & defaults cleanly to 0' }
          ]
        }
      ],
      modules: [
        { path: 'include/snake.h', desc: 'Board constants, Direction enum, Segment/GameState structs & prototypes' },
        { path: 'src/main.c', desc: 'Main loop, cursor visibility, replay/quit flow & clean memory free' },
        { path: 'src/snake.c', desc: 'Linked-list step, reverse guard, food fallback scan & collision checks' },
        { path: 'src/render.c', desc: 'Flicker-free ASCII board renderer & full console clear on game over' },
        { path: 'src/input.c', desc: 'Win32 <conio.h> & POSIX <termios.h> non-blocking keyboard handlers' },
        { path: 'src/highscore.c', desc: 'Safe read/write persistence against highscore.txt' },
        { path: 'tests/test_snake.c', desc: '6 automated assert-based unit tests covering core game mechanics' },
        { path: 'Makefile', desc: 'Standard gcc build, test, and clean targets' }
      ],
      limitations: [
        'Terminal ASCII rendering only (no SDL/OpenGL window); look depends on console font.',
        'High score is stored in a plain local file (highscore.txt) without cloud sync.',
        'Automated tests verify engine & file I/O; live keyboard play is tested interactively.'
      ]
    }
  },
  {
    id: 'tictactoe',
    name: 'Tic Tac Toe in C++',
    subtitle: 'Two-Player Console Game with OOP Class & Multi-Round Scoreboard',
    year: '3rd Sem',
    version: 'C++14',
    category: 'cpp',
    badge: 'OOP Game • C++14',
    icon: '⭕',
    customView: 'tictactoe',
    tags: ['C++14', 'OOP', 'CLI', 'Algorithms', 'Input Validation', '2-Player Local', 'Scoreboard', 'Zero Libs'],
    summary: 'Beginner-friendly two-player Tic Tac Toe in single-file C++14 with OOP class design, 8-line win/draw detection, trimmed input validation, alternating starters, and a session scoreboard.',
    description: 'A clean, single-file C++14 implementation of classic two-player Tic Tac Toe (main.cpp, 264 lines) with zero external libraries. Encapsulates the 3×3 char board, turn tracking, and win/draw counters inside a readable TicTacToe class, paired with whitespace-trimmed getline input validation, clean quit/EOF handling, alternating starting players across rounds, and compilation under strict -Wall -Wextra -Werror flags.',
    highlights: [
      'Readable single-file OOP TicTacToe class encapsulating board[3][3], active turn, and scoreboard counters',
      'Checks all 8 winning lines (3 rows, 3 columns, 2 diagonals) plus full-board draw detection',
      'Whitespace-trimmed getline input parsing rejecting out-of-range, non-numeric, or occupied cells',
      'Clean quit (q/Q) and EOF handling without stuck loops or undefined input stream states',
      'Multi-round replay loop with alternating starting players (X → O → X) and live X / O / Draws scoreboard',
      'Zero external dependencies — compiles cleanly under g++ -Wall -Wextra -Werror -std=c++14'
    ],
    status: '2-Player',
    statusClass: 'status-done',
    github: 'https://github.com/satyamgonkar/Tic-Tac-Toe-CPP',
    readmeUrl: 'https://github.com/satyamgonkar/Tic-Tac-Toe-CPP#build--run',
    featured: false,
    caseStudy: {
      quickStats: [
        { value: '3 × 3', label: 'Game Board (9 Cells)' },
        { value: '8 Lines', label: 'Rows, Cols & Diagonals' },
        { value: '264 LOC', label: 'Single-File main.cpp' },
        { value: '0', label: 'External Libraries' }
      ],
      mechanics: [
        {
          key: 'movement',
          label: 'INPUT',
          criteria: '1–9 Mapped & Trimmed',
          meaning: 'Reads a full line via getline, trims spaces/tabs/CR, and rejects taken or invalid entries.'
        },
        {
          key: 'detection',
          label: 'DETECTION',
          criteria: '8 Winning Lines & Draws',
          meaning: 'Scans 3 rows, 3 columns, and 2 diagonals after every move, then checks full-board ties.'
        },
        {
          key: 'scoreboard',
          label: 'REPLAY',
          criteria: 'X / O / Draws Counter',
          meaning: 'Tracks session wins and draws while alternating which player starts each new round.'
        }
      ],
      loopSteps: [
        { step: '01', title: 'Init & Round', desc: 'Initializes TicTacToe counters, fills board[3][3] with 1–9, and announces starter.' },
        { step: '02', title: 'Render Board', desc: 'Prints the numbered 3×3 grid with dividers so available moves stay obvious.' },
        { step: '03', title: 'Read Input', desc: 'readMove() trims input and handles 1–9 moves, q/Q quit, or EOF cleanly.' },
        { step: '04', title: 'Validate Move', desc: 'makeMove() converts 1–9 to (row, col) and rejects already-occupied cells.' },
        { step: '05', title: 'Check Result', desc: 'checkWinner() scans all 8 lines; isBoardFull() detects a draw round.' },
        { step: '06', title: 'Score & Replay', desc: 'Updates scoreboard, prompts y/n, and alternates starting player for next round.' }
      ],
      explorerTabs: [
        {
          id: 'controls',
          label: 'Controls',
          items: [
            { title: '1 – 9', desc: 'Place X or O in the numbered cell' },
            { title: 'q / Q', desc: 'Quit game cleanly (prints scoreboard after Round 1)' },
            { title: 'y / yes', desc: 'Start next round with alternating starter' },
            { title: 'n / no', desc: 'Exit after showing session scoreboard' },
            { title: 'EOF', desc: 'Handled safely to exit without infinite prompts' },
            { title: 'Trim Guard', desc: 'Strips leading/trailing spaces, tabs & carriage returns' }
          ]
        },
        {
          id: 'windows',
          label: 'Windows (MinGW)',
          code: 'g++ -Wall -Wextra -Werror -std=c++14 main.cpp -o tictactoe.exe\n.\\tictactoe.exe'
        },
        {
          id: 'posix',
          label: 'Linux / macOS',
          code: 'g++ -Wall -Wextra -Werror -std=c++14 main.cpp -o tictactoe\n./tictactoe'
        },
        {
          id: 'api',
          label: 'OOP Class API',
          items: [
            { title: 'resetBoard(char)', desc: 'Refills 3×3 grid with 1–9 and sets starting player' },
            { title: 'displayBoard()', desc: 'Prints the current 3×3 grid layout to stdout' },
            { title: 'makeMove(int)', desc: 'Maps 1–9 to (row, col) and blocks occupied cells' },
            { title: 'checkWinner()', desc: 'Checks 3 rows, 3 columns, and 2 diagonals for X or O' },
            { title: 'isBoardFull()', desc: 'Returns true when no numbered open cells remain' },
            { title: 'displayScoreboard()', desc: 'Prints session totals for X wins, O wins, and draws' }
          ]
        }
      ],
      modules: [
        { path: 'main.cpp', desc: 'Complete TicTacToe class, input helpers (trim/readMove/askPlayAgain) & loop' },
        { path: 'README.md', desc: 'Features list, controls table, and Windows / Linux / macOS build guide' },
        { path: '.gitignore', desc: 'Ignores compiled binaries (*.exe, *.out, *.o, tictactoe, build/) & IDE files' },
        { path: 'g++ -std=c++14', desc: 'Single-command build using only <iostream> and <string> under -Werror' }
      ],
      limitations: [
        'Local two-player CLI only — no single-player AI (minimax) opponent yet.',
        'Plain-text console rendering without ANSI colors or highlighted win lines.',
        'Scoreboard persists in memory for the current session only.'
      ]
    }
  },
  {
    id: 'number-guess',
    name: 'Number Guessing Game',
    subtitle: 'Binary-Search Range-Narrowing Mind Reader in C++14',
    year: '1st Sem • 2024',
    version: 'C++14',
    category: 'cpp',
    badge: 'Binary Search • C++14',
    icon: '🎯',
    customView: 'numberguess',
    tags: ['C++14', 'Binary Search', 'CLI', 'Algorithms', 'Input Validation', 'Session Stats', 'Zero Libs'],
    summary: 'Think of any secret number and the C++14 engine pinpoints it in at most ⌈log₂ N⌉ yes/no range questions, with custom ranges up to ±1,000,000, mismatch detection, and per-mode best scores.',
    description: 'A single-file C++14 console mind-reader (main.cpp, 432 lines) with zero external libraries. Instead of making you guess, the computer applies overflow-safe binary search — splitting [low, high] at mid = low + (high - low) / 2 — to pinpoint your secret number in at most ⌈log₂(max − min + 1)⌉ yes/no questions. Supports Easy, Medium, Hard, and signed Custom ranges (−1,000,000 to 1,000,000), strict integer parsing, clean q/EOF exits, contradictory-answer mismatch detection, and a full session summary.',
    highlights: [
      'Overflow-safe binary search (mid = low + (high - low) / 2) guaranteeing at most ⌈log₂(max − min + 1)⌉ questions',
      '4 modes: Easy (1–50, ≤6 Qs), Medium (1–100, ≤7 Qs), Hard (1–500, ≤9 Qs), and Custom (−1,000,000 to 1,000,000)',
      'Strict ASCII whitespace-trimmed parseInt() & readYesNo() rejecting non-numeric, float, overflow & out-of-range input',
      'Detects contradictory yes/no answers via RoundOutcome::Mismatch when no number remains in the range',
      'Tracks fewest questions per mode (bestScores[4]) and prints rounds, wins, mismatches, quits & average questions on exit',
      'Zero external libraries (<iomanip>, <iostream>, <string>) — compiles under g++ -Wall -Wextra -Werror -pedantic -std=c++14'
    ],
    status: '1-Player',
    statusClass: 'status-done',
    github: 'https://github.com/satyamgonkar/Number-Guessing-Game-CPP',
    readmeUrl: 'https://github.com/satyamgonkar/Number-Guessing-Game-CPP#how-to-play',
    featured: false,
    caseStudy: {
      quickStats: [
        { value: '4 Modes', label: 'Easy, Med, Hard, Custom' },
        { value: '⌈log₂ N⌉', label: 'Worst-Case Guarantee' },
        { value: '432 LOC', label: 'Single-File main.cpp' },
        { value: '0', label: 'External Libraries' }
      ],
      mechanics: [
        {
          key: 'halving',
          label: 'HALVING',
          criteria: 'O(log N) Midpoint Split',
          meaning: 'Computes low + (high - low) / 2 every turn to cut the remaining range in half without integer overflow.'
        },
        {
          key: 'validation',
          label: 'VALIDATION',
          criteria: 'Strict parseInt & EOF',
          meaning: 'Trims whitespace, enforces base-10 integers inside ±1,000,000, and exits cleanly on q/quit or EOF.'
        },
        {
          key: 'mismatch',
          label: 'MISMATCH',
          criteria: 'Contradiction & Stats',
          meaning: 'Flags inconsistent yes/no answers when the final candidate is rejected, and records bestScores[4].'
        }
      ],
      loopSteps: [
        { step: '01', title: 'Select Range', desc: 'Pick Easy (1–50), Medium (1–100), Hard (1–500), or any signed Custom range.' },
        { step: '02', title: 'Show Cap', desc: 'calculateMaxQuestions() computes exact ⌈log₂(span)⌉ limit before play.' },
        { step: '03', title: 'Ask Midpoint', desc: 'Prints Q# and current [low, high], asking if the secret lies in [low, mid].' },
        { step: '04', title: 'Halve Bounds', desc: 'y/yes sets high = mid; n/no sets low = mid + 1 until one number remains.' },
        { step: '05', title: 'Confirm / Catch', desc: 'Confirms the final candidate — or flags RoundOutcome::Mismatch on conflict.' },
        { step: '06', title: 'Score & Summary', desc: 'Updates fewest questions per mode and displays average stats on exit.' }
      ],
      explorerTabs: [
        {
          id: 'ranges',
          label: 'Ranges',
          items: [
            { title: '1. Easy', desc: '1 to 50 — at most 6 yes/no questions' },
            { title: '2. Medium', desc: '1 to 100 — at most 7 yes/no questions' },
            { title: '3. Hard', desc: '1 to 500 — at most 9 yes/no questions' },
            { title: '4. Custom', desc: '−1,000,000 to 1,000,000 (up to 21 Qs max)' }
          ]
        },
        {
          id: 'controls',
          label: 'Controls',
          items: [
            { title: '1 – 4', desc: 'Choose Easy, Medium, Hard, or Custom range' },
            { title: 'Enter', desc: 'Confirm once your secret number is ready' },
            { title: 'y / yes', desc: 'Secret number is inside [low, mid]' },
            { title: 'n / no', desc: 'Secret number is outside [low, mid]' },
            { title: 'q / quit', desc: 'Cancel current round or exit cleanly' },
            { title: 'EOF', desc: 'Handled safely without infinite prompts' }
          ]
        },
        {
          id: 'windows',
          label: 'Windows (MinGW)',
          code: 'g++ -Wall -Wextra -Werror -pedantic -std=c++14 main.cpp -o number_guess.exe\n.\\number_guess.exe'
        },
        {
          id: 'posix',
          label: 'Linux / macOS',
          code: 'g++ -Wall -Wextra -Werror -pedantic -std=c++14 main.cpp -o number_guess\n./number_guess'
        },
        {
          id: 'api',
          label: 'Core Functions',
          items: [
            { title: 'calculateMaxQuestions()', desc: 'Computes exact ⌈log₂(max − min + 1)⌉ via power doubling' },
            { title: 'parseInt()', desc: 'Strictly parses signed base-10 ints within ±1,000,000' },
            { title: 'readIntInRange()', desc: 'Loops with range checks, trim(), q/Q quit & EOF handling' },
            { title: 'readYesNo()', desc: 'Accepts y/yes/n/no (case-insensitive) plus quit & EOF' },
            { title: 'playRound()', desc: 'Runs midpoint binary search & detects answer mismatches' },
            { title: 'displaySessionSummary()', desc: 'Prints rounds, wins, mismatches, quits & average Qs' }
          ]
        }
      ],
      modules: [
        { path: 'main.cpp', desc: 'Difficulty presets, binary-search engine, strict parsers & session summary (432 LOC)' },
        { path: 'README.md', desc: 'Example gameplay, range table, controls & Windows / Linux / macOS run guide' },
        { path: '.gitignore', desc: 'Ignores compiled binaries (*.exe, *.out, *.o, number_guess, build/) & notes' },
        { path: 'g++ -std=c++14', desc: 'Zero-dependency build using <iomanip>, <iostream> & <string> under -Werror -pedantic' }
      ],
      limitations: [
        'Plain-text CLI only — no GUI window or ANSI color styling.',
        'Fewest-question best scores persist in memory for the current session only.',
        'Single mode (computer guesses your number) rather than two-way guessing.'
      ]
    }
  },
  {
    id: 'multi-portfolio',
    name: 'Responsive Personal Portfolio',
    subtitle: 'Single-Page React & Vite Portfolio with Interactive Case Studies',
    year: '2025 – 2026',
    version: 'React 18',
    category: 'web',
    badge: 'React + Vite • SPA',
    icon: '🌐',
    customView: 'portfolio',
    tags: ['React 18', 'Vite 5', 'JavaScript', 'CSS3', 'Canvas API', 'Dark/Light Theme', 'GitHub Pages', 'Netlify'],
    summary: 'Personal engineering portfolio upgraded from static HTML/CSS/JS into a React 18 + Vite 5 SPA featuring a particle constellation hero, theme tokens, live project filters, and custom case-study modals.',
    description: 'Originally built as a static multi-page HTML/CSS/JS site, this portfolio was upgraded into a fast, zero-bloat React 18 + Vite 5 single-page application deployed to GitHub Pages (with Netlify config included). Powered by centralized content data, custom theme and scroll hooks, a mouse-reactive HTML5 constellation canvas (up to 90 particles), searchable project filters, dedicated case-study modals for flagship builds, and a validated contact workflow.',
    highlights: [
      'Upgraded from static multi-page HTML/CSS/JS to modular React 18 + Vite 5 architecture (19 components, 2 custom hooks)',
      'Mouse-reactive HTML5 ParticleCanvas constellation in the hero (up to 90 nodes linked within 100px)',
      'Persistent dark/light theme system via CSS custom properties (useTheme + src/lib/storage.js)',
      'Passive scroll progress bar, sticky header transitions, and back-to-top controls (useScroll)',
      'Live category filtering + keyword search across 9 projects with custom case-study modals',
      'Validated contact form with pre-filled mailto launch, clipboard copy, and privacy-safe LinkedIn phone request modal',
      'Accessible skip-to-content link, reduced-motion media rules, print stylesheet, and injected Vite build date'
    ],
    status: 'Live',
    statusClass: 'status-live',
    github: 'https://github.com/satyamgonkar/Portfolio',
    liveUrl: 'https://satyamgonkar.github.io/Portfolio/',
    featured: false,
    caseStudy: {
      quickStats: [
        { value: '8', label: 'Page Sections' },
        { value: '9', label: 'Project Entries' },
        { value: '19', label: 'React Components' },
        { value: '2', label: 'Custom Hooks' }
      ],
      pillars: [
        {
          key: 'motion',
          label: 'MOTION',
          criteria: 'ParticleCanvas + Typewriter',
          meaning: 'Renders up to 90 mouse-reactive violet particles linked within 100px alongside smooth scroll tracking.'
        },
        {
          key: 'showcases',
          label: 'SHOWCASES',
          criteria: 'Custom Modal Views',
          meaning: 'Dedicated interactive case-study modals for Sentify, Snake in C, Tic Tac Toe & this Portfolio.'
        },
        {
          key: 'delivery',
          label: 'DELIVERY',
          criteria: 'Zero UI Framework Bloat',
          meaning: 'Pure CSS3 tokens, print styles, Escape-key modal handling, and a lightweight Vite static dist/ bundle.'
        }
      ],
      pipelineSteps: [
        { step: '01', title: 'Content Schema', desc: 'src/data/content.js centralizes projects, skills, timeline, FAQ, and profile links.' },
        { step: '02', title: 'Theme & Scroll', desc: 'useTheme() persists data-theme; useScroll() updates the progress bar & sticky nav.' },
        { step: '03', title: 'Filter & Search', desc: 'Projects.jsx filters 9 entries across 5 categories with instant keyword matching.' },
        { step: '04', title: 'Showcase Modals', desc: 'Modal.jsx routes customView cards to rich tabbed case studies with scroll lock.' },
        { step: '05', title: 'Contact Privacy', desc: 'Validates form input for mailto launch and moves phone requests behind LinkedIn.' },
        { step: '06', title: 'Vite Build', desc: 'Injects __BUILD_DATE__ and bundles dist/ for GitHub Pages and Netlify hosting.' }
      ],
      explorerTabs: [
        {
          id: 'features',
          label: 'Key Features',
          items: [
            { title: 'ParticleCanvas', desc: 'Up to 90 mouse-reactive nodes connected with violet lines (<100px)' },
            { title: 'useTheme', desc: 'Switches dark/light data-theme attribute and persists via storage.js' },
            { title: 'useScroll', desc: 'Passive scroll listener driving progress bar, sticky nav & back-to-top' },
            { title: 'Projects Filter', desc: '5 category tabs + live search bar across names, summaries & tags' },
            { title: 'Modal Dialogs', desc: 'ARIA dialog role, Escape close, body scroll lock & custom showcase views' },
            { title: 'Contact Privacy', desc: 'Clipboard email copy, mailto form, and LinkedIn phone request modal' }
          ]
        },
        {
          id: 'dev',
          label: 'Local Dev',
          code: 'git clone https://github.com/satyamgonkar/Portfolio.git\ncd Portfolio\nnpm install\nnpm run dev   # http://localhost:5173'
        },
        {
          id: 'deploy',
          label: 'Build & Deploy',
          code: 'npm run build     # outputs static bundle to dist/\nnpm run preview   # preview production build locally\n\n# Deployed via GitHub Pages; netlify.toml included'
        },
        {
          id: 'hooks',
          label: 'Hooks & Config',
          items: [
            { title: 'src/hooks/useTheme.js', desc: 'Reads/writes saved theme and syncs documentElement.dataset.theme' },
            { title: 'src/hooks/useScroll.js', desc: 'Tracks scrollY and scroll percentage for UI chrome' },
            { title: 'src/lib/storage.js', desc: 'Safe localStorage wrapper for persisted UI preferences' },
            { title: 'vite.config.js', desc: 'Enables React plugin and injects __BUILD_DATE__ into Footer' }
          ]
        }
      ],
      modules: [
        { path: 'src/App.jsx', desc: 'Root layout connecting hooks, 8 sections, floating UI & modal state' },
        { path: 'src/data/content.js', desc: 'Single source of truth for projects, skills, experience, timeline & FAQ' },
        { path: 'src/styles.css', desc: 'Theme tokens, responsive grids, showcase styling & print stylesheet' },
        { path: 'src/components/', desc: '19 components including Hero, KeyHighlights, Projects & 4 Showcases' },
        { path: 'src/hooks/', desc: 'useTheme.js and useScroll.js for persisted theme & scroll progress' },
        { path: 'src/lib/', desc: 'Storage helper and link utilities' },
        { path: 'vite.config.js', desc: 'Vite 5 config with @vitejs/plugin-react and build date define' },
        { path: 'netlify.toml', desc: 'Netlify build command (npm run build) and dist/ publish config' }
      ],
      limitations: [
        'Content is maintained in src/data/content.js rather than a headless CMS or database.',
        'Contact form opens a pre-filled mailto: client (no server backend or EmailJS in the React build).',
        'All styles live in one centralized stylesheet (src/styles.css) rather than scoped CSS modules.'
      ]
    }
  }
]

export const skillsData = {
  bars: [
    { name: 'Python (Pandas, NumPy, Scikit-learn, NLTK)', level: 85, icon: '🐍' },
    { name: 'C++ & C', level: 82, icon: '⚡' },
    { name: 'HTML5 & CSS3 (Glassmorphism, Animations)', level: 88, icon: '🌐' },
    { name: 'JavaScript & React.js', level: 80, icon: '⚛️' },
    { name: 'SQL & Database Design (MySQL, Postgres)', level: 75, icon: '🗄️' },
    { name: 'Java (Core & OOP)', level: 70, icon: '☕' }
  ],
  categories: [
    {
      title: 'Data Science & Machine Learning',
      icon: '📊',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'NLTK', 'VADER', 'Power BI', 'Word Clouds']
    },
    {
      title: 'Programming Languages',
      icon: '💻',
      items: ['Python', 'C++', 'C', 'Java', 'JavaScript', 'SQL']
    },
    {
      title: 'Web & Frameworks',
      icon: '🚀',
      items: ['React.js', 'Next.js', 'Tailwind CSS', 'Django', 'Flask', 'Node.js', 'HTML5/CSS3']
    },
    {
      title: 'Tools & Development',
      icon: '🛠️',
      items: ['Git & GitHub', 'VS Code', 'Jupyter Notebook', 'Netlify', 'IntelliJ IDEA', 'MS Excel (Advanced)']
    }
  ],
  concepts: [
    { title: 'Data Structures', icon: '🔗', desc: 'Arrays, Linked Lists, Stacks, Queues, Trees, Hash Tables' },
    { title: 'Algorithms', icon: '📐', desc: 'Sorting, Searching, Dynamic Programming, Recursion' },
    { title: 'OOP Principles', icon: '🏗️', desc: 'Inheritance, Polymorphism, Encapsulation, Abstraction' },
    { title: 'DBMS & SQL', icon: '🗄️', desc: 'Relational Schemas, Normalization, Complex Queries' },
    { title: 'OS Concepts', icon: '🖥️', desc: 'Process Control, Threading, Memory Allocation, Scheduling' }
  ],
  learning: [
    { status: 'In Progress', icon: '⚛️', title: 'Advanced React & Next.js Architecture', desc: 'Building full-stack server-rendered applications with TypeScript and server components.' },
    { status: 'Studying', icon: '🧮', title: 'Competitive Coding & Advanced DSA', desc: 'Mastering graph theory, dynamic programming, and algorithmic problem solving.' },
    { status: 'Exploring', icon: '🤖', title: 'Deep Learning & LLM Integration', desc: 'Integrating Gemini AI APIs and neural network pipelines into production web services.' }
  ]
}

export const experienceData = {
  highlights: [
    {
      type: 'Freelance Case Study',
      title: 'Civil Builder — Mumbai',
      subtitle: 'Web Design & Brand Logo',
      icon: '🤝',
      accentColor: '#f97316',
      description: 'Secured via Internshala. Delivered a complete landing page website and brand vector logo for a Mumbai-based civil construction firm.',
      deliverables: [
        { icon: '🌐', label: 'Landing Page', detail: 'Responsive lead generation website built with custom HTML & CSS' },
        { icon: '🎨', label: 'Logo Design', detail: 'Brand vector identity mark for corporate materials' },
        { icon: '📱', label: 'Mobile Optimized', detail: 'Cross-browser rendering across desktop and mobile screens' }
      ],
      tags: ['HTML5', 'CSS3', 'Logo Design', 'Client Work', 'Internshala']
    },
    {
      type: 'Appointment Letter',
      title: 'Digital Crest.cloud',
      subtitle: 'Freelance Website Developer • Issued 26 Dec 2026',
      icon: '📄',
      accentColor: '#00e5ff',
      description: 'Appointed as an independent Freelance Website Developer for Digital Crest.cloud (Mumbai jurisdiction) to design, develop, test, and deliver a custom website per written specifications with full source handover.',
      deliverables: [
        { icon: '📅', label: 'Engagement Window', detail: 'Start: 27 Dec 2026 → Delivery: 03 Jan 2027 (electronic acceptance)' },
        { icon: '🛠️', label: 'Scope & Support', detail: 'Full website design, build & testing plus 15-day post-delivery bug fixes' },
        { icon: '🔐', label: 'Handover & Terms', detail: 'Independent contractor • IP assignment, confidentiality & complete handover' }
      ],
      tags: ['Freelance Developer', 'Digital Crest.cloud', 'Appointment Letter', 'Mumbai', 'Dec 2026 – Jan 2027']
    }
  ],
  achievements: [
    { title: '1st Prize — TechnoVision 2026', badge: 'State Level', desc: 'Awarded first place at the state-level TechnoVision project exposition for outstanding engineering implementation.' },
    { title: 'Grand Finalist — Ideathon 2026', badge: 'National Level', desc: 'Selected as Grand Finalist at Ideathon 2026 (PIMR) among hundreds of student innovations.' },
    { title: 'Treasure Hunt Champion 2026', badge: 'College Event', desc: '1st rank winner at Bansal College for algorithmic puzzle solving and team leadership under pressure.' },
    { title: 'Cyber Security & AI/ML Cert', badge: 'SSRGSP 2026', desc: 'Certified in Cyber Security fundamentals and Machine Learning application pipelines at SSRGSP.' }
  ]
}

export const timeline = [
  { year: '2022', title: 'Class 10 — Govt. Excellence School Barghat', desc: 'Scored excellent marks under MP Board with strong math and science foundation.' },
  { year: '2024', title: 'Class 12 & B.Tech CSE Start', desc: 'Completed higher secondary education at Govt. Excellence School Barghat and started B.Tech in CSE at Bansal College of Engineering (RGPV, Batch 2024–2028).' },
  { year: '1st Sem • 2024', title: 'Number Guessing Game (C++)', desc: 'Built my first CLI project in Semester 1 while learning C & C++ fundamentals — later refined into a binary-search range-narrowing mind reader in C++14.' },
  { year: '2nd Sem', title: 'Snake Game in C', desc: 'Developed a modular 32×18 terminal Snake engine using linked lists, non-blocking keyboard input, speed scaling, and persistent high scores.' },
  { year: '3rd Sem', title: 'Tic Tac Toe in C++ & Certifications', desc: 'Built a single-file OOP two-player Tic Tac Toe game with 8-line win detection and scoreboard; earned Microsoft Excel, Cisco IoT & NASSCOM credentials.' },
  { year: '4th Sem', title: 'Civil Builder Website (Freelance)', desc: 'Delivered a paid freelance landing page and logo for Lotus Builders & Developers (Dombivli-Kalyan, Mumbai) secured via Internshala.' },
  { year: '5th Sem • 2026', title: 'AgriConnect, Sentify, MusafirHub & New Appointment', desc: 'Built AgriConnect (Next.js + 3-tier Voice AI), Sentify v1.0.5 (Streamlit + Gemini AI + Android APK), and MusafirHub (ML travel analytics). Won 1st Prize at TechnoVision 2026, Grand Finalist at Ideathon 2026 (PIMR), earned SSRGSP Cyber Security & AI/ML cert, and received a Freelance Website Developer appointment letter from Digital Crest.cloud (Dec 2026).' }
]

export const certifications = [
  { name: 'Microsoft Excel Credential', year: '2025', issuer: 'Microsoft' },
  { name: 'Cisco IoT Fundamentals', year: '2025', issuer: 'Cisco Networking Academy' },
  { name: 'Cyber Security & AI/ML', year: '2026', issuer: 'SSRGSP' },
  { name: 'Data Entry Operator', year: '2025', issuer: 'NASSCOM Sector Skill Council' }
]

export const faqs = [
  {
    q: 'What kind of roles are you currently looking for?',
    a: 'I am actively seeking Data Science, Machine Learning, Python Development, or Full-Stack Web Development internships and junior roles where I can contribute to real datasets and software products.'
  },
  {
    q: 'Which project showcases your Data Science skills best?',
    a: 'Sentify and MusafirHub. Sentify pairs vaderSentiment, rating-vs-text mismatch detection, 5-domain complaint drivers, and Gemini AI summaries inside a Dockerized Streamlit dashboard and Kotlin Android app. MusafirHub adds demand forecasting with Scikit-learn, fraud detection logic, and user segmentation.'
  },
  {
    q: 'Can you work on freelance or client projects?',
    a: 'Yes! I have already completed freelance web development and branding work for a Mumbai-based civil construction firm with 100% client satisfaction.'
  },
  {
    q: 'Where are you located and are you open to remote work?',
    a: 'I am based in Bhopal, Madhya Pradesh, India. I am fully equipped and ready to work remotely or relocate for promising opportunities.'
  }
]
