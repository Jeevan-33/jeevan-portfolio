// All portfolio content lives here — edit this file to update the site.
const GH = 'https://github.com/Jeevan-33';

/* ---------- tiny SVG visuals for the project cards ---------- */
const vis = {
  match: `<svg viewBox="0 0 400 300" fill="none">
    <rect x="30" y="28" width="340" height="244" rx="20" stroke="#f3ebdc" stroke-opacity=".25"/>
    <circle cx="62" cy="58" r="6" fill="#ff6b5e"/><circle cx="82" cy="58" r="6" fill="#f3ebdc" fill-opacity=".4"/><circle cx="102" cy="58" r="6" fill="#f3ebdc" fill-opacity=".4"/>
    ${[['Senior ML Engineer',92],['Full-Stack Developer',84],['Data Analyst',71],['Backend Engineer',63]].map((r,i)=>`
      <rect x="54" y="${88+i*44}" width="292" height="34" rx="10" fill="#f3ebdc" fill-opacity=".07"/>
      <text x="68" y="${110+i*44}" fill="#f3ebdc" font-size="12" font-family="Inter Tight">${r[0]}</text>
      <rect x="226" y="${100+i*44}" width="90" height="8" rx="4" fill="#f3ebdc" fill-opacity=".15"/>
      <rect x="226" y="${100+i*44}" width="${r[1]*.9}" height="8" rx="4" fill="#ff6b5e"/>
      <text x="324" y="${109+i*44}" fill="#ff6b5e" font-size="11" font-family="JetBrains Mono">${r[1]}%</text>`).join('')}
  </svg>`,
  tracker: `<svg viewBox="0 0 400 300" fill="none">
    ${[[200,50,'HOD'],[90,130,'Admin'],[200,130,'Coordinator'],[310,130,'Guide'],[120,225,'Evaluator'],[280,225,'Student']].map(n=>`
      <rect x="${n[0]-48}" y="${n[1]-18}" width="96" height="36" rx="12" fill="#e5483f" fill-opacity="${n[2]==='Coordinator'?1:.18}" stroke="#ff6b5e"/>
      <text x="${n[0]}" y="${n[1]+4}" fill="#f3ebdc" text-anchor="middle" font-size="12" font-family="Inter Tight" font-weight="600">${n[2]}</text>`).join('')}
    <path d="M200 68 V112 M200 68 C200 100 90 90 90 112 M200 68 C200 100 310 90 310 112 M200 148 C200 190 120 180 120 207 M200 148 C200 190 280 180 280 207" stroke="#f3ebdc" stroke-opacity=".5" stroke-dasharray="4 6"/>
  </svg>`,
  bev: `<svg viewBox="0 0 400 300" fill="none">
    <path d="M60 40 H340 L400 150 H0 Z" fill="#f3ebdc" fill-opacity=".05" stroke="#f3ebdc" stroke-opacity=".25"/>
    <g transform="translate(120 175)">
      ${Array.from({length:8*8},(_,i)=>{const x=i%8,y=Math.floor(i/8),on=[9,10,18,19,27,28,45,46,53,54,55,36].includes(i);return `<rect x="${x*20}" y="${y*14}" width="18" height="12" rx="3" fill="${on?'#ff6b5e':'#f3ebdc'}" fill-opacity="${on?1:.12}"/>`}).join('')}
    </g>
    <text x="24" y="28" fill="#f3ebdc" font-size="11" font-family="JetBrains Mono">camera → U-Net → BEV 64×64</text>
    <text x="24" y="276" fill="#ff6b5e" font-size="11" font-family="JetBrains Mono">IoU 0.578 seg · 0.588 BEV</text>
  </svg>`,
  nexus: `<svg viewBox="0 0 400 300" fill="none">
    <text x="24" y="28" fill="#f3ebdc" font-size="11" font-family="JetBrains Mono">CSV / Excel → checks → analytics</text>
    ${[0,1,2].map(i=>`<rect x="${24+i*120}" y="52" width="108" height="56" rx="12" fill="#f3ebdc" fill-opacity=".07" stroke="#f3ebdc" stroke-opacity=".25"/>
      <text x="${38+i*120}" y="75" fill="#f3ebdc" fill-opacity=".7" font-size="10" font-family="JetBrains Mono">${['UPLOAD','VALIDATE','REPORT'][i]}</text>
      <rect x="${38+i*120}" y="86" width="${[70,54,62][i]}" height="8" rx="4" fill="#ff6b5e"/>`).join('')}
    <rect x="24" y="126" width="348" height="140" rx="16" stroke="#f3ebdc" stroke-opacity=".25"/>
    ${[44,62,52,78,70,96,88,112].map((h,i)=>`<rect x="${46+i*40}" y="${250-h}" width="26" height="${h}" rx="6" fill="${i>5?'#ff6b5e':'#f3ebdc'}" fill-opacity="${i>5?1:.18}"/>`).join('')}
  </svg>`,
  deal: `<svg viewBox="0 0 400 300" fill="none">
    <text x="24" y="28" fill="#f3ebdc" font-size="11" font-family="JetBrains Mono">plan → research → compare → verify</text>
    ${[['Product A',86],['Product B',74],['Product C',61]].map((r,i)=>`
      <rect x="40" y="${60+i*68}" width="320" height="52" rx="14" fill="#f3ebdc" fill-opacity="${i?.07:.16}" stroke="#f3ebdc" stroke-opacity="${i?.15:.6}"/>
      <text x="58" y="${91+i*68}" fill="#f3ebdc" font-size="13" font-family="Inter Tight">${r[0]}</text>
      <rect x="166" y="${82+i*68}" width="130" height="8" rx="4" fill="#f3ebdc" fill-opacity=".2"/>
      <rect x="166" y="${82+i*68}" width="${r[1]*1.3}" height="8" rx="4" fill="#f3ebdc"/>
      <text x="312" y="${91+i*68}" fill="#f3ebdc" font-size="13" font-family="JetBrains Mono">${r[1]}</text>`).join('')}
    <text x="24" y="284" fill="#f3ebdc" font-size="11" font-family="JetBrains Mono">deal score 0–100 · sample data</text>
  </svg>`,
};

/* ---------- featured projects ---------- */
export const projects = [
  {
    no: '01', title: 'NEXUS', em: 'AI', badge: 'In development', red: true, vis: vis.nexus,
    desc: 'AI business intelligence and operations platform for small and medium businesses. Currently under development.',
    pts: [
      'FastAPI + PostgreSQL with row-level security to isolate each organization',
      'Argon2id passwords, JWT sessions, three roles and an audit log',
      'CSV / Excel ingestion, analytics and report export APIs; dashboard UI next',
      'Planned: demand forecasting, reorder advice, RAG and LangGraph agents',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    links: [],
  },
  {
    no: '02', title: 'JobMatcher', em: '.io', badge: 'Live on Render', red: false, vis: vis.match,
    desc: 'AI resume & job-matching platform. Upload a PDF resume and it ranks 90+ real job postings by fit.',
    pts: [
      'Fit score = 65% skill overlap + 35% TF-IDF cosine similarity',
      'JWT-auth REST API on FastAPI, SQLAlchemy 2.0, Alembic & PostgreSQL',
      'Skill-gap learning plans (PDF export) and U.S. BLS salary benchmarks',
      '3-service Docker Compose stack: Postgres + API + React 19 / Tailwind',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'React 19', 'Docker', 'scikit-learn'],
    links: [['Live', 'https://ai-resume-matcher-web.onrender.com'], ['Code', `${GH}/ai-resume-job-matcher`]],
  },
  {
    no: '03', title: 'Department', em: 'Project Tracker', badge: 'In real use', red: true, vis: vis.tracker,
    desc: 'Role-based platform used by the AIML department to track academic projects from team formation to marks entry.',
    pts: [
      'I own the evaluation workflow and coordinator-management tab',
      'HOD / Admin / Coordinator / Guide / Evaluator / Student roles',
      'Bulk Excel team import, GitHub README analysis, AI chatbot over the DB',
      'Replacing spreadsheets & email threads, semester after semester',
    ],
    tags: ['React', 'FastAPI', 'Supabase', 'PostgreSQL'],
    links: [['Live', 'https://mini-project-tracker-henna.vercel.app'], ['Code', `${GH}/MiniProjectTracker`]],
  },
  {
    no: '04', title: 'BEV 2D', em: 'Occupancy Mapping', badge: 'Computer vision', red: false, vis: vis.bev,
    desc: 'Camera-to-bird\'s-eye-view perception pipeline built end to end, trained from scratch on nuScenes.',
    pts: [
      'Low-light enhancement → U-Net segmentation → homographic BEV warp',
      '404 ground-truth masks generated from 3D boxes across 8 classes',
      '0.578 segmentation IoU · 0.588 BEV IoU on held-out data',
      'Shipped as a Streamlit app with a built-in review tool',
    ],
    tags: ['PyTorch', 'OpenCV', 'nuScenes', 'Streamlit'],
    links: [],
  },
  {
    no: '05', title: 'Deal', em: 'Hunter', badge: 'Agentic AI', red: true, vis: vis.deal,
    desc: 'Multi-agent shopping assistant that researches products, compares them and explains its recommendation.',
    pts: [
      'LangGraph pipeline: plan, research, compare, verify, personalise',
      'Deterministic 0–100 deal score with "why A over B" explanations',
      'Watchlist, price history and target or percentage-drop alerts',
      'Runs offline in a demo mode with clearly labelled sample data',
    ],
    tags: ['LangGraph', 'FastAPI', 'React', 'Ollama'],
    links: [['Code', `${GH}/DealHunter`]],
  },
];

/* ---------- more builds ---------- */
export const more = [
  ['Orbital Foundry', 'Predictive maintenance — real-time anomaly detection with Z-score, Isolation Forest & trend scoring.', 'https://ai-predictive-maintainance.vercel.app'],
  ['LogLM-Lite', 'Small transformer trained from scratch to classify Hadoop logs & detect anomalies, escalating hard cases to an LLM.', `${GH}/llms_for_log_analysis`],
  ['Local RAG Assistant', 'Chat with your own PDFs offline — BM25 + dense + hybrid retrieval (86.7% top-1) with a local LLM via Ollama.', `${GH}/local-rag-assistant`],
  ['GrowGuide', 'AI crop advisory — recommendations and price forecasting for farmers.', `${GH}/GrowGuide`],
  ['Wellness Planning Agent', 'Constraint-first agent (LangGraph) that builds realistic routines around time, energy & mental load.', `${GH}/wellness-planner`],
  ['JM Motors', 'Car showroom management system — React + Flask/MySQL, JWT auth, role dashboards.', `${GH}/jm-motors`],
  ['JeevOS', 'A simulated desktop OS in vanilla JS — window manager, taskbar and a working terminal. Built for fun.', `${GH}/JeevOS`],
  ['LAN Chat', 'Real-time Flask-SocketIO chat for everyone on the same Wi-Fi — no internet or database.', `${GH}/Lan-Chat`],
  ['GestureMouse', 'Control the Windows mouse with hand gestures through a webcam — MediaPipe, OpenCV & PyAutoGUI.', `${GH}/GestureMouse`],
  ['SakhiMart', 'Multi-seller marketplace for women-led small businesses — MERN + Socket.IO. In progress.', `${GH}/sakhimart`],
  ['Socratic Math Tutor', 'Team build for an NLP hackathon: an AI tutor that guides with hints and never gives away the answer.', 'https://socrate-tutor.vercel.app'],
  ['Credit Card Fraud', 'XGBoost vs LightGBM vs CatBoost on a Kaggle Playground set, tuned with Optuna.', `${GH}/Predicting_Credit_Card_Fraud`],
  ['Titanic Survival', 'Kaggle workflow with cross-validation, Optuna tuning, blending and a holdout check.', `${GH}/Titanic-Survival-Prediction`],
  ['House Price Prediction', 'Feature engineering and regression models in Python.', `${GH}/house-price-prediction-ml`],
  ['WanderPlan', 'Android travel planner in Java — itineraries, Google Maps routes and SQLite storage.', `${GH}/wanderplan-app`],
  ['Air Quality Dashboard', 'Power BI analysis of air quality across Indian cities, 2015–2020.', `${GH}/Air-Quality-PowerBI`],
  ['Library Automation', 'Library management automation built in UiPath Studio.', `${GH}/Library-Management-Automation-UiPath`],
];

/* ---------- skills ---------- */
export const skills = [
  ['Languages', 'Code', ['Python', 'C / C++', 'Java', 'JavaScript', 'SQL', 'MATLAB']],
  ['AI / ML', 'Intelligence', ['PyTorch', 'scikit-learn', 'OpenCV', 'LangGraph', 'RAG', 'U-Net', 'Agentic AI']],
  ['Web & Backend', 'Full-stack', ['React', 'Tailwind', 'FastAPI', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'Supabase', 'JWT']],
  ['Tools & Infra', 'Ship it', ['Docker', 'Ollama', 'MediaPipe', 'Git', 'Render', 'Vercel', 'Streamlit', 'Power BI', 'UiPath']],
  ['Design', 'Feel', ['UI / UX Design', 'Interaction & motion', 'Design systems']],
  ['Problem solving', 'Practice', ['DSA', 'LeetCode', 'Hackathons']],
];

/* ---------- timeline ---------- */
export const timeline = [
  ['Now', 'Building NEXUS AI', 'An AI business intelligence and operations platform for small and medium businesses. Backend foundation, authentication and data ingestion come first; forecasting and agents follow.', 'In development'],
  ['2026', 'Smart India Hackathon 2026 · PS-37', 'Six-member autonomous vehicle stack. I owned vehicle dynamics & control: bicycle model and NMPC trajectory tracking in MATLAB/Simulink.', 'Hackathon'],
  ['DSCE', 'Anokhya 3.0 · Organising team', 'Helped plan, organise and run the event hosted by the AIML department.', 'Volunteering'],
  ['2026', 'Department Project Tracker goes live', 'Built the evaluation workflow & coordinator management for a platform now used by the AIML department.', 'Project'],
  ['2026', 'HackMalenadu', 'Hackathon organised by PES, Shivamogga, where our team built Orbital Foundry, a predictive-maintenance platform.', 'Hackathon'],
  ['Jan 2026', 'Innov-AI-tion · Elan & nVision 2026', 'Participated in the AI challenge at IIT Hyderabad\'s annual fest and received a Certificate of Appreciation. Our team built a constraint-first wellness agent.', 'IIT Hyderabad'],
  ['2026', 'RIFT \'26 Hackathon', 'Participated in the Unstop Freedom Festival hackathon organised by Physics Wallah Institute of Innovation.', 'Hackathon'],
  ['2026', 'Hackwise 2.0 — Selection round', 'Competed as Team ctrl+win in the selection round, organised by Sphere Hive, KVG College of Engineering, Sullia.', 'Hackathon'],
  ['Oct 2025', 'TechFusion 2025 · HACKVERSE', 'Hackathon at BMS College of Engineering, Basavanagudi campus, Oct 13–15, as Team KodeKrew.', 'Hackathon'],
  ['2024 — 2028', 'B.E. Artificial Intelligence & Machine Learning', 'Dayananda Sagar College of Engineering, Bengaluru (VTU). CGPA 9.29 across semesters 1–4. Core focus: agentic AI, generative AI, deep learning & advanced ML.', 'Education'],
  ['Before', 'Pre-University · Class XII', 'Alva\'s PU College, Moodbidri (Mangalore) — 95.5%.', 'Education'],
];

/* ---------- flow-canvas graph (x/y in % of the board) ---------- */
export const flow = {
  nodes: [
    { id: 'me', t: 'Jeevan A E', s: 'AIML · Full-stack', x: 50, y: 50, k: 'root' },
    { id: 'ai', t: 'AI / ML', s: 'group', x: 27, y: 27, k: 'group' },
    { id: 'fs', t: 'Full-Stack', s: 'group', x: 73, y: 27, k: 'group' },
    { id: 'au', t: 'Vision', s: 'group', x: 27, y: 74, k: 'group' },
    { id: 'ds', t: 'Design & Ship', s: 'group', x: 73, y: 74, k: 'group' },
    { id: 'torch', t: 'PyTorch', s: 'framework', x: 9, y: 11 },
    { id: 'lg', t: 'LangGraph', s: 'agents', x: 31, y: 9 },
    { id: 'sk', t: 'scikit-learn', s: 'ml', x: 7, y: 42 },
    { id: 'react', t: 'React', s: 'frontend', x: 92, y: 11 },
    { id: 'fa', t: 'FastAPI', s: 'backend', x: 69, y: 9 },
    { id: 'pg', t: 'PostgreSQL', s: 'data', x: 93, y: 42 },
    { id: 'cv', t: 'OpenCV', s: 'vision', x: 22, y: 91 },
    { id: 'dock', t: 'Docker', s: 'deploy', x: 92, y: 91 },
    { id: 'ux', t: 'UI / UX', s: 'design', x: 64, y: 93 },
    { id: 'p1', t: 'JobMatcher.io', s: 'project · live', x: 50, y: 17, k: 'proj' },
    { id: 'p2', t: 'Project Tracker', s: 'project · in use', x: 88, y: 60, k: 'proj' },
    { id: 'p3', t: 'NEXUS AI', s: 'project · building', x: 50, y: 80, k: 'proj' },
    { id: 'p4', t: 'BEV Occupancy', s: 'project · vision', x: 11, y: 62, k: 'proj' },
  ],
  edges: [
    ['me', 'ai'], ['me', 'fs'], ['me', 'au'], ['me', 'ds'],
    ['torch', 'ai'], ['lg', 'ai'], ['sk', 'ai'],
    ['react', 'fs'], ['fa', 'fs'], ['pg', 'fs'],
    ['cv', 'au'], ['dock', 'ds'], ['ux', 'ds'],
    ['ai', 'p1'], ['fs', 'p1'], ['fs', 'p2'], ['au', 'p4'], ['ai', 'p4'], ['ds', 'p2'], ['ai', 'p3'], ['fs', 'p3'],
  ],
};
