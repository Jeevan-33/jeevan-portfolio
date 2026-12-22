<div align="center">

# Jeevan A E — Developer Portfolio

**I build things *that think* & ship.**

AI/ML engineering student · Full-stack developer · UI/UX designer — Bengaluru, India

[![Live Site](https://img.shields.io/badge/Live-jeevan--portfolio--inky.vercel.app-e5483f?style=for-the-badge&logo=vercel&logoColor=white)](https://jeevan-portfolio-inky.vercel.app)

![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)
![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## 🔗 Live demo

**👉 [https://jeevan-portfolio-inky.vercel.app](https://jeevan-portfolio-inky.vercel.app)**

## 📖 About

A single-page, motion-driven portfolio that presents my projects, skills, education and hackathon journey. It is built with **vanilla JavaScript and no UI framework**, so the focus stays on performance, animation craft and clean, data-driven content.

All site content (projects, skills, timeline, skill graph) lives in one file, [`src/data.js`](src/data.js), so updating the portfolio never means touching the layout code.

## ✨ Features

- **Scroll-driven landing** — the portrait grows to full screen, breaks into tiles and rebuilds inside the home frame (Canvas + GSAP ScrollTrigger)
- **Interactive node graph** — drag nodes and hover to trace how skills connect to projects
- **Horizontal project showcase** — featured work slides past as you scroll
- **Polished micro-interactions** — custom cursor, magnetic buttons, tilt cards, preloader and animated counters
- **Smooth scrolling** — inertia-based scrolling powered by Lenis
- **Data-driven content** — projects, skills and timeline rendered from a single data module
- **Responsive** layout with a red-and-cream visual identity

## 🚀 Featured projects

| Project | Description | Stack | Links |
|---|---|---|---|
| **NEXUS AI** | AI business-intelligence and operations platform for SMBs with multi-tenant row-level security (in development) | FastAPI, PostgreSQL, React, TypeScript, Docker | — |
| **JobMatcher.io** | Ranks 90+ real job postings against a PDF resume using skill overlap + TF-IDF similarity | FastAPI, PostgreSQL, React 19, Docker, scikit-learn | [Live](https://ai-resume-matcher-web.onrender.com) · [Code](https://github.com/Jeevan-33/ai-resume-job-matcher) |
| **Department Project Tracker** | Role-based platform used by the AIML department to track academic projects from team formation to marks entry | React, FastAPI, Supabase, PostgreSQL | [Live](https://mini-project-tracker-henna.vercel.app) · [Code](https://github.com/Jeevan-33/MiniProjectTracker) |
| **BEV 2D Occupancy Mapping** | Camera → bird's-eye-view perception pipeline trained from scratch on nuScenes (0.578 seg IoU / 0.588 BEV IoU) | PyTorch, OpenCV, Streamlit | — |
| **Deal Hunter** | Multi-agent shopping assistant with a deterministic deal score and explainable recommendations | LangGraph, FastAPI, React, Ollama | [Code](https://github.com/Jeevan-33/DealHunter) |

More builds — Local RAG Assistant, LogLM-Lite, Orbital Foundry, GrowGuide, GestureMouse and others — are on the site and on [GitHub](https://github.com/Jeevan-33?tab=repositories).

## 🛠️ Tech stack

| Area | Tools |
|---|---|
| Build tool | [Vite](https://vitejs.dev/) |
| Animation | [GSAP](https://gsap.com/) + ScrollTrigger |
| Smooth scroll | [Lenis](https://github.com/darkroomengineering/lenis) |
| Core | HTML5, CSS3, vanilla JavaScript (ES modules), Canvas API |
| Hosting | [Vercel](https://vercel.com/) |

## 📁 Project structure

```
jeevan-portfolio/
├── index.html        # Page layout and static copy
├── public/
│   └── jeevan.jpg    # Portrait used by the canvas animation
├── src/
│   ├── data.js       # Projects, skills, timeline and skill-graph data
│   ├── main.js       # Animations, scroll logic and interactions
│   └── style.css     # Styling
└── package.json
```

## 💻 Getting started

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or newer and npm.

```bash
# 1. Clone the repository
git clone https://github.com/Jeevan-33/jeevan-portfolio.git
cd jeevan-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:5173)
npm run dev
```

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## ✏️ Customizing

Edit [`src/data.js`](src/data.js) to change:

- `projects` — featured project cards (title, description, bullet points, tags, links)
- `more` — additional builds list
- `skills` — grouped skill sets
- `timeline` — education, hackathons and milestones
- `flow` — nodes and edges of the interactive skill graph

## ☁️ Deployment

The site is a static Vite build deployed on **Vercel**.

1. Push the repository to GitHub.
2. Import it in Vercel (framework preset: **Vite**).
3. Build command: `npm run build` — output directory: `dist`.

Every push to `main` triggers a new deployment.

## 🎓 About me

B.E. in Artificial Intelligence & Machine Learning (2024–2028) at Dayananda Sagar College of Engineering, Bengaluru. I enjoy building agentic AI systems, computer-vision pipelines and full-stack products, and I compete in hackathons and practise DSA on LeetCode.

## 📬 Connect

[![Portfolio](https://img.shields.io/badge/Portfolio-jeevan--portfolio--inky.vercel.app-e5483f?logo=vercel&logoColor=white)](https://jeevan-portfolio-inky.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Jeevan--33-181717?logo=github)](https://github.com/Jeevan-33)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Jeevan%20A%20E-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jeevan-ae-360176334/)
[![LeetCode](https://img.shields.io/badge/LeetCode-jeevanAE-FFA116?logo=leetcode&logoColor=black)](https://leetcode.com/u/jeevanAE/)
[![Email](https://img.shields.io/badge/Email-jeevanshetty444%40gmail.com-D14836?logo=gmail&logoColor=white)](mailto:jeevanshetty444@gmail.com)

---

<div align="center">

Designed and built by **Jeevan A E** · If you like this project, consider giving it a ⭐

</div>
