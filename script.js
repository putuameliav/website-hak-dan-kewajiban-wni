// --- Transisi antar halaman ---
document.addEventListener('click', function (e) {
  const link = e.target.closest('a.page-link');
  if (link && link.getAttribute('href')) {
    const href = link.getAttribute('href');
    if (href.startsWith('http') || href.startsWith('mailto:')) return;
    e.preventDefault();
    document.body.classList.add('fade-out');
    setTimeout(() => {
      window.location.href = href;
    }, 400);
  }
});

window.addEventListener('pageshow', () => {
  document.body.classList.remove('fade-out');
});

// --- Musik background ---
const bg = document.getElementById('bg-music');
const btn = document.getElementById('music-toggle');
let musicOn = false;

function toggleMusic() {
  if (!bg) return;
  if (musicOn) {
    bg.pause();
    btn.textContent = '🔇';
  } else {
    bg.play().catch(() => {});
    btn.textContent = '🔊';
  }
  musicOn = !musicOn;
}

if (btn) btn.addEventListener('click', toggleMusic);

// --- Reveal saat scroll ---
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('show');
      });
    },
    { threshold: 0.15 }
  );
  reveals.forEach((r) => io.observe(r));
}
