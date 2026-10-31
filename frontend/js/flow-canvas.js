// SYSTEM ARCHITECTURE FLOW CANVAS MODULE
export function initFlowCanvas() {
  const canvas = document.getElementById('flow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const nodes = [
    { id: 1, label: 'Jeevan Core Engine', x: 0.5, y: 0.5, color: '#E63946', radius: 24, desc: 'Central architecture orchestrating full-stack FastAPI/React services, local RAGs, and SIH autonomous stacks.' },
    { id: 2, label: 'JobMatcher.io', x: 0.25, y: 0.3, color: '#E63946', radius: 18, desc: 'Deployed AI resume & job matching platform with 3-service Docker Compose on Render.' },
    { id: 3, label: 'DSCE Project Tracker', x: 0.75, y: 0.3, color: '#E63946', radius: 18, desc: 'Active DSCE AIML Dept platform managing reviews, evaluations, and AI project queries.' },
    { id: 4, label: 'SIH Autonomous Stack', x: 0.25, y: 0.7, color: '#E63946', radius: 18, desc: 'MATLAB/Simulink locked-parameter bicycle dynamics model & NMPC trajectory tracking.' },
    { id: 5, label: 'Local RAG Assistant', x: 0.75, y: 0.7, color: '#E63946', radius: 18, desc: 'Offline Ollama vector store indexing PDFs and study notes with citation citations.' }
  ];

  const connections = [
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 1, to: 4 },
    { from: 1, to: 5 }
  ];

  let signals = [];

  function triggerBurst() {
    connections.forEach(c => {
      signals.push({
        from: c.from,
        to: c.to,
        progress: 0,
        speed: 0.015 + Math.random() * 0.01
      });
    });
  }

  const pulseBtn = document.getElementById('pulse-btn');
  const resetBtn = document.getElementById('reset-flow-btn');

  if (pulseBtn) pulseBtn.onclick = triggerBurst;
  if (resetBtn) resetBtn.onclick = () => {
    signals = [];
    const infoBox = document.getElementById('flow-info');
    if (infoBox) infoBox.classList.add('hidden');
  };

  let hoveredNode = null;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    hoveredNode = null;
    nodes.forEach(n => {
      const nx = n.x * canvas.width;
      const ny = n.y * canvas.height;
      const dist = Math.hypot(mouseX - nx, mouseY - ny);
      if (dist < n.radius) {
        hoveredNode = n;
      }
    });

    if (hoveredNode) {
      canvas.style.cursor = 'pointer';
      showNodeInfo(hoveredNode);
    } else {
      canvas.style.cursor = 'crosshair';
    }
  });

  function showNodeInfo(node) {
    const infoBox = document.getElementById('flow-info');
    const titleEl = document.getElementById('flow-title');
    const descEl = document.getElementById('flow-desc');
    if (titleEl) titleEl.innerText = node.label;
    if (descEl) descEl.innerText = node.desc;
    if (infoBox) infoBox.classList.remove('hidden');
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    connections.forEach(c => {
      const source = nodes.find(n => n.id === c.from);
      const target = nodes.find(n => n.id === c.to);
      if (!source || !target) return;

      const sx = source.x * canvas.width;
      const sy = source.y * canvas.height;
      const tx = target.x * canvas.width;
      const ty = target.y * canvas.height;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = 'rgba(230, 57, 70, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    signals.forEach((s, idx) => {
      s.progress += s.speed;
      const source = nodes.find(n => n.id === s.from);
      const target = nodes.find(n => n.id === s.to);

      if (source && target) {
        const sx = source.x * canvas.width;
        const sy = source.y * canvas.height;
        const tx = target.x * canvas.width;
        const ty = target.y * canvas.height;

        const cx = sx + (tx - sx) * s.progress;
        const cy = sy + (ty - sy) * s.progress;

        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#E63946';
        ctx.shadowColor = '#E63946';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (s.progress >= 1) {
        signals.splice(idx, 1);
      }
    });

    nodes.forEach(n => {
      const nx = n.x * canvas.width;
      const ny = n.y * canvas.height;

      ctx.beginPath();
      ctx.arc(nx, ny, n.radius + 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(230, 57, 70, 0.12)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(nx, ny, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = hoveredNode === n ? 20 : 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#F8FAFC' : '#0F172A';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, nx, ny + n.radius + 18);
    });

    requestAnimationFrame(draw);
  }

  draw();
}
