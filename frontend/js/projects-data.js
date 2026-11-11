// PROJECTS DATA & RENDERING MODULE
export const STATIC_PROJECTS = [
  {
    id: 'jobmatcher-io',
    project_id: 'jobmatcher-io',
    title: 'JobMatcher.io — AI Resume & Job Matching Platform',
    category: 'web',
    repoName: 'JobMatcher.io',
    description: 'Deployed production platform that parses PDF resumes and matches them against 90+ live job postings using TF-IDF + cosine similarity (35%) and skill overlap (65%). Includes skill-gap learning plans (exportable PDFs) and salary benchmarks.',
    tags: ['FastAPI', 'React 19', 'PostgreSQL', 'Docker', 'scikit-learn', 'Render'],
    highlights: [
      'Full-stack 3-service Docker Compose architecture live on Render',
      'JWT authentication with FastAPI, SQLAlchemy 2.0 & Alembic migrations',
      'Skill-gap analysis with exportable PDF learning paths and BLS salary metrics'
    ],
    githubUrl: 'https://github.com/Jeevan-33'
  },
  {
    id: 'dept-tracker',
    project_id: 'dept-tracker',
    title: 'DSCE Department Project Tracker',
    category: 'web',
    repoName: 'Department-Project-Tracker',
    description: 'Active departmental platform at Dayananda Sagar College of Engineering (AIML Dept) managing academic project lifecycles, reviews, marks, bulk Excel team imports, GitHub README analysis, and AI chatbot queries.',
    tags: ['React', 'FastAPI', 'Supabase', 'PostgreSQL', 'AI Chatbot'],
    highlights: [
      'Role-based workflow (HOD, Admin, Coordinator, Guide, Evaluator, Student)',
      'Automated GitHub repo analysis and evaluation rubric entry',
      'In active daily use across DSCE AIML batches replacing manual spreadsheets'
    ],
    githubUrl: 'https://github.com/Jeevan-33'
  },
  {
    id: 'sih-autonomous',
    project_id: 'sih-autonomous',
    title: 'Smart India Hackathon 2026 — Autonomous Vehicle Stack',
    category: 'systems',
    repoName: 'SIH-2026-Autonomous-Stack',
    description: 'Vehicle dynamics and trajectory tracking control stack for autonomous vehicles (PS-37). Built locked-parameter bicycle kinematics model and NMPC trajectory tracking in MATLAB/Simulink.',
    tags: ['MATLAB', 'Simulink', 'NMPC Control', 'Vehicle Kinematics', 'Git'],
    highlights: [
      'Locked-parameter bicycle model modeling wheelbase, turning radius & steering limits',
      'Closed-loop NMPC control integration supplying ego-trajectories downstream',
      'Shared data contract integration across 6-member team perception pipeline'
    ],
    githubUrl: 'https://github.com/Jeevan-33'
  },
  {
    id: 'bev-occupancy',
    project_id: 'bev-occupancy',
    title: 'BEV 2D Occupancy Mapping — CV Pipeline',
    category: 'ai',
    repoName: 'BEV-2D-Occupancy-Mapping',
    description: 'Camera-to-bird\'s-eye-view perception pipeline featuring low-light enhancement, U-Net binary segmentation trained on nuScenes dataset, and homographic BEV warping generating 64x64 occupancy grids.',
    tags: ['PyTorch', 'OpenCV', 'nuScenes SDK', 'U-Net', 'Streamlit'],
    highlights: [
      'Generated 404 ground-truth masks across 8 object classes from nuScenes 3D boxes',
      'Achieved 0.578 segmentation IoU and 0.588 BEV IoU on validation set',
      'Interactive Streamlit deployment with real-time inspection controls'
    ],
    githubUrl: 'https://github.com/Jeevan-33'
  },
  {
    id: 'local-rag-assistant',
    project_id: 'local-rag-assistant',
    title: 'Local RAG Study Assistant',
    category: 'ai',
    repoName: 'local-rag-assistant',
    description: '100% offline study assistant indexing personal PDFs and notes into a local vector store, allowing context-cited Q&A via Ollama local LLMs without external API keys.',
    tags: ['Python', 'Ollama', 'RAG', 'Vector Index', 'Flask'],
    highlights: [
      'Private offline document embedding with zero data leakage',
      'Context citation links pointing directly to PDF page sources',
      'Zero subscription cost utilizing lightweight local LLM inference'
    ],
    githubUrl: 'https://github.com/Jeevan-33/local-rag-assistant'
  },
  {
    id: 'data-integration-short',
    project_id: 'data-integration-short',
    title: 'Data Integration Remotion Video Pipeline',
    category: 'systems',
    repoName: 'data-integration-short',
    description: 'Automated 60s Remotion video generation pipeline using RobustVideoMatting (ONNX) for face preservation, Edge-TTS for voiceovers, and dynamic synced captions.',
    tags: ['Remotion', 'RobustVideoMatting', 'Edge-TTS', 'TypeScript', 'ONNX'],
    highlights: [
      'Presenter face preservation guarantee with high-precision alpha matte extraction',
      'Automated Edge-TTS audio sync with dynamic caption timing',
      'Custom synthesized sound effects and video composite layers'
    ],
    githubUrl: 'https://github.com/Jeevan-33/data-integration-short'
  },
  {
    id: 'orbital-foundry',
    project_id: 'orbital-foundry',
    title: 'Orbital Foundry — Predictive Maintenance Platform',
    category: 'ai',
    repoName: 'Orbital-Foundry',
    description: 'Real-time machinery anomaly detection and predictive telemetry system utilizing Z-score analysis, Isolation Forest algorithms, and health trend scoring.',
    tags: ['FastAPI', 'React', 'scikit-learn', 'Isolation Forest', 'Pandas'],
    highlights: [
      'Industrial telemetry anomaly detection with early failure alerts',
      'FastAPI REST endpoints serving live anomaly scores',
      'Interactive React dashboard visualizing sensor drift'
    ],
    githubUrl: 'https://github.com/Jeevan-33'
  },
  {
    id: 'growguide',
    project_id: 'growguide',
    title: 'GrowGuide — AI Crop Advisory Platform',
    category: 'ai',
    repoName: 'GrowGuide-AI',
    description: 'Hackathon project delivering intelligent crop recommendations and market price forecasting for farmers using ML predictive models.',
    tags: ['React', 'FastAPI', 'scikit-learn', 'Pandas', 'Tailwind'],
    highlights: [
      'Soil and weather parameter ML classification model',
      'Price trend forecasting across regional markets',
      'Clean accessible interface tailored for rapid mobile lookups'
    ],
    githubUrl: 'https://github.com/Jeevan-33'
  },
  {
    id: 'wellness-planner',
    project_id: 'wellness-planner',
    title: 'Constraint-First Wellness Planner',
    category: 'web',
    repoName: 'wellness-planner',
    description: 'Constraint-aware activity planning engine ensuring zero schedule collisions and optimized daily health routines.',
    tags: ['React', 'FastAPI', 'LangGraph', 'JWT', 'Tailwind'],
    highlights: [
      'Rule-validated scheduling engine resolving overlapping conflicts',
      'LangGraph simulation endpoint for personalized activity adjustments',
      'Full-stack REST API with JWT security'
    ],
    githubUrl: 'https://github.com/Jeevan-33/wellness-planner'
  },
  {
    id: 'jeevos',
    project_id: 'jeevos',
    title: 'JeevOS Desktop & Web OS',
    category: 'web',
    repoName: 'JeevOS',
    description: 'Simulated web desktop operating system with window management controls, integrated terminal simulator, and text editor.',
    tags: ['JavaScript', 'HTML5 Canvas', 'Web Components', 'CSS3'],
    highlights: [
      'Window management controls (minimize, maximize, drag, stack depth)',
      'Custom web terminal emulator supporting local shell commands',
      'Responsive glassmorphism desktop environment'
    ],
    githubUrl: 'https://github.com/Jeevan-33/JeevOS'
  },
  {
    id: 'lan-chat',
    project_id: 'lan-chat',
    title: 'Lan-Chat Real-Time Application',
    category: 'web',
    repoName: 'Lan-Chat',
    description: 'Real-time local network messaging application built with Python Flask and Flask-SocketIO featuring sub-10ms latency.',
    tags: ['Python', 'Flask', 'SocketIO', 'WebSockets', 'Tailwind'],
    highlights: [
      'Sub-10ms LAN latency WebSocket broadcast communication',
      'Multi-room chat support and dynamic online user lists',
      'Dark mode interface optimized for team dev sessions'
    ],
    githubUrl: 'https://github.com/Jeevan-33/Lan-Chat'
  }
];

export async function initProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  let projectsList = STATIC_PROJECTS;

  // Attempt to fetch from backend API
  try {
    const response = await fetch('/api/projects');
    if (response.ok) {
      const data = await response.json();
      if (data && data.length > 0) {
        projectsList = data;
      }
    }
  } catch (err) {
    console.warn('Backend API not reachable, using static fallback projects.');
  }

  function render(category = 'all') {
    container.innerHTML = '';
    const filtered = category === 'all' ? projectsList : projectsList.filter(p => p.category === category);

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'glass-card rounded-3xl p-6 flex flex-col justify-between hover:border-brand-red/50 transition-all cursor-pointer group';
      card.onclick = () => openModal(p.project_id || p.id);

      const tags = p.tags || (p.tags_str ? p.tags_str.split(',').map(t => t.trim()) : []);
      const highlights = p.highlights || (p.highlights_str ? p.highlights_str.split(';').map(h => h.trim()) : []);

      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-[10px] font-mono px-2.5 py-1 rounded-md apple-pill font-bold uppercase tracking-wider">${p.category}</span>
            <svg class="w-4 h-4 text-[var(--text-secondary)] group-hover:text-brand-red group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </div>
          <h3 class="text-base font-bold mb-2 group-hover:text-brand-red transition-colors line-clamp-2">${p.title}</h3>
          <p class="text-xs text-[var(--text-secondary)] line-clamp-3 mb-4 leading-relaxed">${p.description}</p>
        </div>
        <div>
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${tags.map(t => `<span class="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-main)] text-[var(--text-secondary)] border border-[var(--border-color)]">${t}</span>`).join('')}
          </div>
          <div class="pt-3 border-t border-[var(--border-color)] flex justify-between items-center text-xs">
            <span class="text-brand-red font-semibold font-mono">View Details →</span>
            <span class="text-[var(--text-secondary)] font-mono">Jeevan-33</span>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // Modal setup
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const closeModalBtn = document.getElementById('close-modal');

  if (closeModalBtn) {
    closeModalBtn.onclick = closeModal;
  }

  function openModal(id) {
    const p = projectsList.find(item => (item.project_id === id || item.id === id));
    if (!p) return;

    const tags = p.tags || (p.tags_str ? p.tags_str.split(',').map(t => t.trim()) : []);
    const highlights = p.highlights || (p.highlights_str ? p.highlights_str.split(';').map(h => h.trim()) : []);
    const repoName = p.repo_name || p.repoName || 'repository';

    modalContent.innerHTML = `
      <div class="inline-block px-3 py-1 rounded-md apple-pill font-mono text-xs mb-3 font-bold uppercase">
        ${p.category} • ${repoName}
      </div>
      <h2 class="text-2xl font-bold mb-3">${p.title}</h2>
      <p class="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">${p.description}</p>

      <h4 class="text-xs font-mono font-bold text-brand-red uppercase tracking-widest mb-3">Key Architectural Highlights</h4>
      <ul class="space-y-2 mb-6">
        ${highlights.map(h => `<li class="flex items-start space-x-2 text-xs text-[var(--text-primary)]"><span class="text-brand-red font-bold">▹</span><span>${h}</span></li>`).join('')}
      </ul>

      <h4 class="text-xs font-mono font-bold text-brand-red uppercase tracking-widest mb-3">Tech Stack</h4>
      <div class="flex flex-wrap gap-2 mb-8">
        ${tags.map(t => `<span class="px-3 py-1 rounded-lg apple-pill text-xs font-mono font-semibold">${t}</span>`).join('')}
      </div>

      <a href="${p.github_url || p.githubUrl || 'https://github.com/Jeevan-33'}" target="_blank" rel="noopener" class="w-full py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white font-bold text-sm shadow-lg shadow-brand-red/20 flex items-center justify-center space-x-2 transition-all">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        <span>Inspect Repository on GitHub</span>
      </a>
    `;

    modal.classList.remove('hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) closeModal();
    };
  }

  // Filter Buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => {
        b.classList.remove('apple-pill', 'border-brand-red');
        b.classList.add('glass-card', 'text-[var(--text-secondary)]');
      });
      btn.classList.add('apple-pill', 'border-brand-red');
      btn.classList.remove('glass-card', 'text-[var(--text-secondary)]');
      render(btn.getAttribute('data-category'));
    };
  });

  render();
}
