// A.3.T.H.E.R MUSIC - Desktop Renderer

// ===== DATA =====
const recentlyPlayed = [
  { id: '0', title: 'Liked Songs', artist: 'Playlist', art: null, isHeart: true },
  { id: '1', title: 'Chill Lofi', artist: 'Playlist', art: 'https://picsum.photos/seed/chill/300/300' },
  { id: '2', title: 'PHONK DRIVE', artist: 'Playlist', art: 'https://picsum.photos/seed/phonk/300/300' },
  { id: '3', title: 'Spacewave', artist: 'Playlist', art: 'https://picsum.photos/seed/space/300/300' },
  { id: '4', title: 'Aurora', artist: 'Album • AURØ', art: 'https://picsum.photos/seed/aurora/300/300' },
  { id: '5', title: 'Main Character', artist: 'Playlist', art: 'https://picsum.photos/seed/main/300/300' },
];

const madeForYou = [
  { id: 'm1', title: 'Daily Mix 1', desc: 'Weather, Avicii, Alan Walker and more', art: 'https://picsum.photos/seed/mix1/200/200' },
  { id: 'm2', title: 'Daily Mix 2', desc: 'Imagine Dragons, OneRepublic and more', art: 'https://picsum.photos/seed/mix2/200/200' },
  { id: 'm3', title: 'Focus Mix', desc: 'Instrumental, Lofi, Ambient and more', art: 'https://picsum.photos/seed/mix3/200/200' },
  { id: 'm4', title: 'Gym Mix', desc: 'Rock, EDM, Hip-Hop and more', art: 'https://picsum.photos/seed/mix4/200/200' },
];

const queue = [
  { num: 1, title: 'The Night We Met', artist: 'Lord Huron', art: 'https://picsum.photos/seed/q1/100/100', active: true },
  { num: 2, title: 'Sweater Weather', artist: 'The Neighbourhood', art: 'https://picsum.photos/seed/q2/100/100' },
  { num: 3, title: 'Until I Found You', artist: 'Stephen Sanchez', art: 'https://picsum.photos/seed/q3/100/100' },
  { num: 4, title: 'Arcade', artist: 'Duncan Laurence', art: 'https://picsum.photos/seed/q4/100/100' },
  { num: 5, title: 'Someone You Loved', artist: 'Lewis Capaldi', art: 'https://picsum.photos/seed/q5/100/100' },
  { num: 6, title: 'About You', artist: 'The 1975', art: 'https://picsum.photos/seed/q6/100/100' },
  { num: 7, title: 'After Dark', artist: 'Mr.Kitty', art: 'https://picsum.photos/seed/q7/100/100' },
  { num: 8, title: 'Let Her Go', artist: 'Passenger', art: 'https://picsum.photos/seed/q8/100/100' },
];

// ===== RENDER RECENTLY PLAYED =====
function renderRecentlyPlayed() {
  const grid = document.getElementById('recentlyPlayed');
  grid.innerHTML = recentlyPlayed.map((item, i) => `
    <div class="album-card" style="animation-delay: ${i * 0.05}s">
      ${item.isHeart ? `
        <div class="album-art" style="background: linear-gradient(135deg, #4c1d95, #7c3aed); display: flex; align-items: center; justify-content: center;">
          <span style="font-size: 40px;">&#9829;</span>
        </div>
      ` : `
        <img class="album-art" src="${item.art}" alt="${item.title}" loading="lazy">
      `}
      <div class="album-card-title">${item.title}</div>
      <div class="album-card-sub">${item.artist}</div>
    </div>
  `).join('');
}

// ===== RENDER MADE FOR YOU =====
function renderMadeForYou() {
  const grid = document.getElementById('madeForYou');
  grid.innerHTML = madeForYou.map((item, i) => `
    <div class="mix-card" style="animation-delay: ${i * 0.05 + 0.1}s">
      <img class="mix-art" src="${item.art}" alt="${item.title}" loading="lazy">
      <div class="mix-info">
        <div class="mix-title">${item.title}</div>
        <div class="mix-desc">${item.desc}</div>
      </div>
      <button class="mix-play">&#9654;</button>
    </div>
  `).join('');
}

// ===== RENDER QUEUE =====
function renderQueue() {
  const list = document.getElementById('queueList');
  list.innerHTML = queue.map(item => `
    <div class="queue-item ${item.active ? 'active' : ''}">
      <span class="queue-drag">&#8942;&#8942;</span>
      <span class="queue-num">${item.num}</span>
      <img class="queue-art" src="${item.art}" alt="${item.title}" loading="lazy">
      <div class="queue-info">
        <div class="queue-song" style="${item.active ? 'color: var(--primary)' : ''}">${item.title}</div>
        <div class="queue-artist">${item.artist}</div>
      </div>
      ${item.active ? `
        <div class="queue-playing-icon">
          <div class="bar"></div>
          <div class="bar"></div>
          <div class="bar"></div>
        </div>
      ` : `
        <span class="queue-more">&#8943;</span>
      `}
    </div>
  `).join('');
}

// ===== VISUALIZER =====
function initVisualizer() {
  const canvas = document.getElementById('visualizerCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  // Match canvas to display size
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  
  const w = rect.width;
  const h = rect.height;
  const bars = 60;
  const barWidth = w / bars;
  const maxHeight = h * 0.85;
  
  // Simulated frequency data
  const freqs = Array.from({ length: bars }, () => Math.random() * maxHeight);
  const targets = Array.from({ length: bars }, () => Math.random() * maxHeight);
  
  function updateTargets() {
    for (let i = 0; i < bars; i++) {
      // Create wave-like pattern
      const wave = Math.sin(Date.now() / 600 + i * 0.3) * 0.5 + 0.5;
      const bass = i < 10 ? 0.8 : 1;
      targets[i] = (wave * maxHeight * 0.6 + Math.random() * maxHeight * 0.4) * bass;
    }
  }
  
  function draw() {
    ctx.clearRect(0, 0, w, h);
    
    for (let i = 0; i < bars; i++) {
      // Smooth interpolation
      freqs[i] += (targets[i] - freqs[i]) * 0.12;
      
      const barH = freqs[i];
      const x = i * barWidth;
      const y = h - barH;
      
      // Gradient from primary to accent
      const gradient = ctx.createLinearGradient(x, h, x, y);
      gradient.addColorStop(0, 'rgba(139, 92, 246, 0.9)');
      gradient.addColorStop(0.5, 'rgba(167, 139, 250, 0.7)');
      gradient.addColorStop(1, 'rgba(192, 132, 252, 0.4)');
      
      ctx.fillStyle = gradient;
      
      // Rounded bar
      const radius = Math.min(barWidth / 2 - 1, 3);
      const bw = barWidth - 2;
      ctx.beginPath();
      ctx.moveTo(x + 1 + radius, y);
      ctx.lineTo(x + 1 + bw - radius, y);
      ctx.quadraticCurveTo(x + 1 + bw, y, x + 1 + bw, y + radius);
      ctx.lineTo(x + 1 + bw, h);
      ctx.lineTo(x + 1, h);
      ctx.lineTo(x + 1, y + radius);
      ctx.quadraticCurveTo(x + 1, y, x + 1 + radius, y);
      ctx.fill();
      
      // Glow effect for taller bars
      if (barH > maxHeight * 0.5) {
        ctx.shadowColor = 'rgba(139, 92, 246, 0.6)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
    
    updateTargets();
    requestAnimationFrame(draw);
  }
  
  draw();
}

// ===== NAVIGATION =====
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

// ===== TITLE BAR CONTROLS =====
function initTitleBar() {
  // These would need IPC for real Electron, but we keep the UI wired
  document.getElementById('minimizeBtn')?.addEventListener('click', () => {
    // window.electron?.minimize?.();
  });
  document.getElementById('maximizeBtn')?.addEventListener('click', () => {
    // window.electron?.maximize?.();
  });
  document.getElementById('closeBtn')?.addEventListener('click', () => {
    // window.electron?.close?.();
  });
}

// ===== PLAYER CONTROLS =====
let isPlaying = false;
let liked = true;

function initPlayerControls() {
  const mainPlayBtn = document.getElementById('mainPlayBtn');
  const npPlayBtn = document.getElementById('npPlayBtn');
  const likeBtn = document.getElementById('playerLikeBtn');
  const shuffleBtn = document.getElementById('shuffleBtn');
  const repeatBtn = document.getElementById('repeatBtn');
  const progressBar = document.getElementById('progressBar');
  
  mainPlayBtn?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    updatePlayState();
  });
  
  npPlayBtn?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    updatePlayState();
  });
  
  likeBtn?.addEventListener('click', () => {
    liked = !liked;
    likeBtn.style.color = liked ? 'var(--accent-pink)' : 'var(--text-muted)';
  });
  
  shuffleBtn?.addEventListener('click', () => {
    shuffleBtn.classList.toggle('active');
  });
  
  repeatBtn?.addEventListener('click', () => {
    repeatBtn.classList.toggle('active');
  });
  
  progressBar?.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressThumb').style.left = pct + '%';
    updateTimeDisplay(pct);
  });
}

function updatePlayState() {
  const mainSvg = isPlaying 
    ? '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
    : '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
  document.getElementById('mainPlayBtn').innerHTML = mainSvg;
  
  const npText = isPlaying ? '\u275A\u275A' : '\u25B6';
  document.getElementById('npPlayBtn').textContent = npText;
}

function updateTimeDisplay(pct) {
  const totalSec = 208; // 3:28
  const currentSec = Math.floor(totalSec * pct / 100);
  const min = Math.floor(currentSec / 60);
  const sec = currentSec % 60;
  document.getElementById('timeElapsed').textContent = `${min}:${sec.toString().padStart(2, '0')}`;
}

// ===== SIMULATED PROGRESS =====
let progressInterval;
function startProgressSimulation() {
  let pct = 45;
  progressInterval = setInterval(() => {
    if (!isPlaying) return;
    pct += 0.05;
    if (pct >= 100) pct = 0;
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressThumb').style.left = pct + '%';
    updateTimeDisplay(pct);
  }, 100);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderRecentlyPlayed();
  renderMadeForYou();
  renderQueue();
  initVisualizer();
  initNavigation();
  initTitleBar();
  initPlayerControls();
  isPlaying = true;
  startProgressSimulation();
});
