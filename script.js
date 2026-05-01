// ---- loader ----
const loader = document.getElementById('loader');

function hideLoader() {
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 2500);
  }
}

if (document.readyState === 'complete') {
  hideLoader();
} else {
  window.addEventListener('load', hideLoader);
}

// ---- nav toggle ----
const btn = document.getElementById('menubtn');
const links = document.getElementById('navlinks');
if (btn && links) {
  btn.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

// // ---- flying image (homepage only) ----
// const placeholder = document.getElementById('targetbox');
// if (placeholder) {
//   const flyer = document.createElement('div');
//   flyer.style.cssText = `
//     position: fixed;
//     top: 0; left: 0;
//     width: 100vw; height: 100vh;
//     background: url("images/DSC00670.jpg") center/cover no-repeat;
//     z-index: 1;
//     pointer-events: none;
//     opacity: 0;
//     box-shadow: 0px 0px 25px 5px #567C8D;
//     will-change: width, height, top, left, border-radius, opacity, filter;
//   `;
//   document.body.appendChild(flyer);

//   let startW, startH, endX, endY, endW, endH;

//   function measure() {
//     startW = window.innerWidth;
//     startH = window.innerHeight;
//     const rect = placeholder.getBoundingClientRect();
//     endX = rect.left;
//     endY = rect.top + window.scrollY;
//     endW = rect.width;
//     endH = rect.height;
//   }

//   measure();
//   window.addEventListener('resize', measure);

//   const ANIM_START = window.innerHeight * 0.05;
//   const ANIM_END   = window.innerHeight * 1;

//   function easeInOut(t) { return 1 - Math.pow(1 - t, 3); }
//   function lerp(a, b, n) { return a + (b - a) * n; }

//   let curW = window.innerWidth;
//   let curH = window.innerHeight;
//   let curX = 0, curY = 0, curR = 0, curO = 0, curB = 8;
//   const SMOOTH = 0.18;

//   function tick() {
//     const s = window.scrollY;
//     const t = Math.max(0, Math.min(1, (s - ANIM_START) / (ANIM_END - ANIM_START)));
//     const e = easeInOut(t);

//     const targetTop  = endY - s;
//     const targetLeft = endX;
//     const targetW    = startW + (endW - startW) * e;
//     const targetH    = startH + (endH - startH) * e;
//     const targetX    = targetLeft * e;
//     const targetY    = targetTop  * e;
//     const targetR    = 12 * e;
//     const targetO    = e;
//     const targetBlur = (1 - e) * 8;

//     curW = lerp(curW, targetW, SMOOTH);
//     curH = lerp(curH, targetH, SMOOTH);
//     curX = lerp(curX, targetX, SMOOTH);
//     curY = lerp(curY, targetY, SMOOTH);
//     curR = lerp(curR, targetR, SMOOTH);
//     curO = lerp(curO, targetO, SMOOTH);
//     curB = lerp(curB, targetBlur, SMOOTH);

//     flyer.style.width        = curW + 'px';
//     flyer.style.height       = curH + 'px';
//     flyer.style.left         = curX + 'px';
//     flyer.style.top          = curY + 'px';
//     flyer.style.borderRadius = curR + 'px';
//     flyer.style.opacity      = curO;
//     flyer.style.filter       = `blur(${curB}px)`;

//     requestAnimationFrame(tick);
//   }

//   tick();
// }

// ---- navbar fade on scroll ----
const navbar = document.querySelector('.navbar');
const hero = document.querySelector('.hero') || document.querySelector('.landing');

function updateNavbar() {
  if (!hero || !navbar) return;
  const heroH = hero.offsetHeight;
  const fadeStart = heroH * 0.7;
  const fadeEnd   = heroH * 1.0;
  const t = Math.max(0, Math.min(1, (window.scrollY - fadeStart) / (fadeEnd - fadeStart)));

  navbar.style.backgroundColor = `rgba(255, 255, 255, ${t})`;
  navbar.style.boxShadow = `0 2px 20px rgba(0,0,0,${t * 0.08})`;

  const linkColor = t > 0.5 ? `#2F4156` : `#FFFFFF`;
  document.querySelectorAll('.nav-links a').forEach(a => a.style.color = linkColor);
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// ---- finisher header (homepage only) ----
window.addEventListener('DOMContentLoaded', () => {
  if (typeof FinisherHeader !== 'undefined' && document.querySelector('.hero')) {
    new FinisherHeader({
      "count": 10,
      "size": { "min": 2, "max": 40, "pulse": 0 },
      "speed": {
        "x": { "min": 0, "max": 0.8 },
        "y": { "min": 0, "max": 0.2 }
      },
      "colors": {
        "background": "#15182e",
        "particles": ["#ff926b", "#87ddfe", "#acaaff", "#1bffc2", "#f9a5fe"]
      },
      "blending": "screen",
      "opacity": { "center": 1, "edge": 1 },
      "skew": -0.4,
      "shapes": []
    });
  }

  // ---- count up ----
  const counters = document.querySelectorAll('.count-up');
  if (counters.length > 0) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'));
          const step = target / (2000 / 16);
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target.toLocaleString();
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(current).toLocaleString();
            }
          }, 16);

          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => countObserver.observe(el));
  }
});

// ---- fade and slide on scroll ----
document.addEventListener('DOMContentLoaded', () => {
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    fadeEls.forEach(el => observer.observe(el));
  }
});

// ---- typewriter ----
const typeEl = document.getElementById('typewriter');
if (typeEl) {
  const words = ['Coming Soon.', 'Stay Tuned.', 'Almost Ready.'];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const cursor = document.createElement('span');
  cursor.classList.add('cursor');
  typeEl.after(cursor);

  function type() {
    const current = words[wordIndex];
    if (!deleting) {
      typeEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      typeEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 60 : 100);
  }

  type();
}

// ---- org chart collapse ----
const levelToggles = document.querySelectorAll('.level-toggle');
if (levelToggles.length > 0) {
  levelToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const cards = document.getElementById(targetId);
      if (cards) {
        cards.classList.toggle('collapsed');
        btn.classList.toggle('collapsed');
      }
    });
  });
}