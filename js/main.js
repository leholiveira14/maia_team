/* =============================================
   RODRIGO MAIA TEAM – Main JS
============================================= */

// ── Navbar scroll effect ──────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Mobile nav toggle ─────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Units tabs (Horários) ─────────────────────
document.querySelectorAll('.unit-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.unit-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.unit-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + tab.dataset.unit).classList.add('active');
  });
});

// ── Graduações tabs ───────────────────────────
document.querySelectorAll('.grad-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.grad-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.grad-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('grad-' + tab.dataset.grad).classList.add('active');
  });
});

// ── Fade-in on scroll ─────────────────────────
const fadeEls = document.querySelectorAll(
  '.modal-card, .map-card, .contato-card, .placeholder-box, .section-header, .video-wrap, .video-placeholder'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ── YouTube Videos ────────────────────────────
// Para adicionar vídeos: substitua os IDs abaixo pelos IDs reais do YouTube
// Exemplo: 'dQw4w9WgXcQ' é o ID do vídeo em youtube.com/watch?v=dQw4w9WgXcQ
const youtubeVideos = [
  'dq2BLZzK0gQ',
  'TCNdJPaC22o',
  'cP7nWmhu-No'
  // 'ID_DO_VIDEO_1',
  // 'ID_DO_VIDEO_2',
  // 'ID_DO_VIDEO_3',
];

if (youtubeVideos.length > 0) {
  const grid = document.getElementById('videosGrid');
  grid.innerHTML = '';
  youtubeVideos.forEach(id => {
    const wrap = document.createElement('div');
    wrap.className = 'video-wrap';
    wrap.innerHTML = `<iframe
      src="https://www.youtube.com/embed/${id}"
      title="Rodrigo Maia Team"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen>
    </iframe>`;
    grid.appendChild(wrap);
  });
}
