/* =============================================
   TUTORIAL DATA — real YouTube videos 2025/2026
   ============================================= */
const TUTORIALS = [
  // ── BEGINNER ──────────────────────────────────
  {
    id: 'xjd6DymqGNE',
    level: 'beginner',
    year: '2025',
    title: 'Mobile App Design in Figma — Step-by-Step Beginner Guide',
    channel: 'TD Sunshine',
    duration: '~45 min',
    desc: 'A complete beginner walkthrough for designing a mobile app in Figma from scratch. Covers frames, layers, typography, and basic components — perfect if you have never opened Figma before.',
  },
  {
    id: '1SNZRCVNizg',
    level: 'beginner',
    year: '2026',
    title: 'Free Figma Crash Course for Beginners 2026 | UI/UX Design',
    channel: 'DesignCourse',
    duration: '~60 min',
    desc: 'A full crash course covering every essential Figma feature you need to start designing real mobile UIs. Walks through the interface, shapes, text, frames, and your first mobile screen.',
  },
  {
    id: 'w1IssNgKM28',
    level: 'beginner',
    year: '2026',
    title: 'Free Figma Make Course for Beginners 2026 | Food Delivery App',
    channel: 'Arash / DesignAI',
    duration: '~50 min',
    desc: 'Design a complete food delivery app UI from scratch using Figma Make. This 2026 course covers the newest Figma AI features alongside core design fundamentals for mobile.',
  },

  // ── INTERMEDIATE ──────────────────────────────
  {
    id: 'XakoSN63jns',
    level: 'intermediate',
    year: '2025',
    title: 'Figma Mobile App Design Tutorial 2025 — Modern UI from Scratch',
    channel: 'DesignWithArash',
    duration: '~55 min',
    desc: 'Build a modern mobile app UI step by step. Covers real-world layout techniques, reusable components, and clean visual hierarchy that will level up your design quality.',
  },
  {
    id: 'k1iwiHJrAWI',
    level: 'intermediate',
    year: '2025',
    title: 'Figma Prototyping in 20 Minutes | Beginners Guide 2025',
    channel: 'TD Sunshine',
    duration: '~20 min',
    desc: 'Learn how to connect your mobile screens with smart prototyping flows in Figma. Covers interactions, overlays, and sharing clickable prototypes — all in under 20 minutes.',
  },
  {
    id: 'mcMnx4r22FQ',
    level: 'intermediate',
    year: '2025',
    title: 'How to Work with Design Systems in 2025 | Figma Tutorial',
    channel: 'Agata (UX/UI)',
    duration: '~35 min',
    desc: 'Understand how to build and use a design system in Figma for your mobile projects. Covers component libraries, token organisation, and how to keep your UI consistent at scale.',
  },
  {
    id: 'G2SacVzoqCs',
    level: 'intermediate',
    year: '2025',
    title: 'Figma 2025 Interface Basics — Shapes, Text, Pen Tool & AI',
    channel: 'iOS App Tutorial',
    duration: '~40 min',
    desc: 'A thorough walkthrough of the Figma UI3 interface including the updated shape tools, pen tool, comments, and Figma AI features — essential for efficient mobile design work.',
  },

  // ── ADVANCED ──────────────────────────────────
  {
    id: 'CRJLOlqPkms',
    level: 'advanced',
    year: '2025',
    title: 'Light & Dark Modes with Color Variables — Full 2025 Guide',
    channel: 'Figma Mastery',
    duration: '~30 min',
    desc: 'Create a fully scalable light and dark mode system for your mobile app using Figma color variables and mode inheritance. A must-have skill for production-ready design systems.',
  },
  {
    id: 'L-tpK7Eeuow',
    level: 'advanced',
    year: '2025',
    title: 'Design System & Figma Variable Setup — Full Tutorial',
    channel: 'DesignSystem Pro',
    duration: '~50 min',
    desc: 'Build an enterprise-grade design system from scratch using Figma Variables. Covers semantic tokens, component architecture, and everything needed to keep a large mobile product consistent.',
  },
  {
    id: 'PqFpM4aF9nI',
    level: 'advanced',
    year: '2026',
    title: 'Master Figma Variables in 10 Minutes — 2026',
    channel: 'FigmaShorts',
    duration: '~10 min',
    desc: 'A rapid, focused tutorial on Figma Variables covering light/dark mode, mobile breakpoints, typography variables, and responsive design tokens — all explained in just 10 minutes.',
  },
];

/* =============================================
   BUILD CARDS — click-to-load embedded iframe
   ============================================= */
function buildCard(t, delay) {
  const thumb = `https://img.youtube.com/vi/${t.id}/maxresdefault.jpg`;
  const dotColor = t.level === 'beginner'     ? 'var(--beginner)'
                 : t.level === 'intermediate' ? 'var(--intermediate)'
                 : 'var(--advanced)';

  const card = document.createElement('article');
  card.className = 'tut-card';
  card.style.animationDelay = delay + 'ms';

  card.innerHTML = `
    <div class="tut-embed-wrap" data-id="${t.id}">
      <!-- Thumbnail shown first; click swaps it for the live iframe -->
      <div class="tut-thumb-layer">
        <img
          src="${thumb}"
          alt="${t.title}"
          loading="lazy"
          onerror="this.src='https://img.youtube.com/vi/${t.id}/hqdefault.jpg'"
        />
        <div class="thumb-overlay">
          <button class="play-btn" aria-label="Play ${t.title}">
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
        </div>
        <span class="year-badge">${t.year}</span>
      </div>
    </div>

    <div class="tut-body">
      <div class="tut-meta">
        <span class="tut-level-dot" style="background:${dotColor}"></span>
        <span class="tut-channel">${t.channel}</span>
        <span class="tut-duration">${t.duration}</span>
      </div>
      <h3 class="tut-title">${t.title}</h3>
      <p class="tut-desc">${t.desc}</p>
      <a
        class="tut-yt-link"
        href="https://www.youtube.com/watch?v=${t.id}"
        target="_blank"
        rel="noopener noreferrer"
        onclick="event.stopPropagation()"
      >
        ↗ Watch on YouTube
      </a>
    </div>
  `;

  // Click the thumbnail/play → load the real iframe in place
  const wrap  = card.querySelector('.tut-embed-wrap');
  const layer = card.querySelector('.tut-thumb-layer');

  layer.addEventListener('click', () => {
    wrap.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${t.id}?autoplay=1&rel=0&modestbranding=1"
        title="${t.title}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        loading="lazy"
      ></iframe>
    `;
  });

  return card;
}

/* =============================================
   POPULATE GRIDS
   ============================================= */
function populateGrids() {
  ['beginner', 'intermediate', 'advanced'].forEach(level => {
    const grid  = document.getElementById('grid-' + level);
    const items = TUTORIALS.filter(t => t.level === level);
    items.forEach((t, i) => grid.appendChild(buildCard(t, i * 80)));
  });
}

/* =============================================
   FILTER TABS
   ============================================= */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const level = btn.dataset.level;
    document.querySelectorAll('.level-section').forEach(sec => {
      if (level === 'all' || sec.id === 'sec-' + level) {
        sec.classList.remove('hidden');
      } else {
        sec.classList.add('hidden');
      }
    });
  });
});

/* =============================================
   NAVBAR SCROLL
   ============================================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* =============================================
   HAMBURGER
   ============================================= */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

/* =============================================
   SCROLL REVEAL
   ============================================= */
const revealEls = document.querySelectorAll('.feature-card, .level-section, .about-text, .about-cards');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObs.observe(el);
});

/* =============================================
   INIT
   ============================================= */
populateGrids();
