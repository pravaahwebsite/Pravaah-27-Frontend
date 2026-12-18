/* =========================================================
   PRAVAAH — KAIROS: Worlds Unbound
   Hero Section Controller (Scoped to #splash-screen)
   ========================================================= */

(function initKairosHero() {
  const CONFIG = {
    // Pravaah fest start date (Feb 5, 2027, 12:00 AM IST)
    festDate: '2027-02-05T00:00:00+05:30',
  };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Quick, Energetic Warp-speed Starfield Canvas ---------- */
  (function warp() {
    const canvas = document.getElementById('warp');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const colors = ['#00f2fe', '#38bdf8', '#0066ff', '#6366f1', '#8b5cf6', '#a855f7', '#c4b5fd'];
    let w, h, cx, cy, stars = [], dpr = 1;
    // Energetic, quicker cosmic warp motion
    let speed = reduced ? 1.0 : 8.2;
    let boost = 0;
    let px = 0, py = 0; // parallax target
    let sx = 0, sy = 0;
    let visible = true;
    let warpRaf = 0;

    const isMobile = () => innerWidth < 800;
    const COUNT = () => Math.min(isMobile() ? 160 : 260, Math.floor((innerWidth * innerHeight) / 5500));

    function resize() {
      dpr = Math.min(devicePixelRatio || 1, isMobile() ? 1 : 1.5);
      w = canvas.clientWidth || innerWidth;
      h = canvas.clientHeight || innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h / 2;
      stars = Array.from({ length: COUNT() }, () => spawn(true));
    }
    window.resizeHeroWarp = resize;

    function spawn(initial) {
      return {
        x: (Math.random() - 0.5) * w * 2.2,
        y: (Math.random() - 0.5) * h * 2.2,
        z: initial ? Math.random() * w : w,
        pz: 0,
        ci: (Math.random() * colors.length) | 0,
      };
    }

    function isPortalClosed() {
      return !document.body.classList.contains('portal-entered') &&
             !document.documentElement.classList.contains('portal-entered-fast');
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      if (!visible || !isPortalClosed()) return;
      px = (e.clientX / innerWidth - 0.5) * 1.8;
      py = (e.clientY / innerHeight - 0.5) * 1.8;
    }, { passive: true });

    // Hold anywhere on the hero section to jump to hyperdrive warp speed
    const hero = document.getElementById('splash-screen');
    if (hero) {
      const down = (e) => {
        if (e.target.closest('a, button, [role="button"]')) return;
        boost = 30;
      };
      const up = () => { boost = 0; };
      hero.addEventListener('pointerdown', down);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);

      if (window.IntersectionObserver) {
        new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          if (visible && !warpRaf) startWarp();
        }).observe(hero);
      }
    }

    function startWarp() {
      if (!warpRaf && visible && !document.hidden && isPortalClosed()) {
        warpRaf = requestAnimationFrame(frame);
      }
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) startWarp();
    });

    function frame() {
      warpRaf = 0;
      if (!visible || document.hidden || !isPortalClosed()) return;
      warpRaf = requestAnimationFrame(frame);

      const target = (reduced ? 1.0 : 8.2) + boost;
      speed += (target - speed) * 0.08;
      sx += (px * 70 - sx) * 0.08;
      sy += (py * 45 - sy) * 0.08;

      // Clear & darken slightly instead of expensive destination-out compositing
      ctx.globalAlpha = boost ? 0.18 : 0.28;
      ctx.fillStyle = '#07050f';
      ctx.fillRect(0, 0, w, h);

      const tail = Math.max(3.2, speed * 2.8);
      // Batch strokes by color bucket to drastically cut Canvas2D state/draw calls
      for (let c = 0; c < colors.length; c++) {
        ctx.strokeStyle = colors[c];
        ctx.fillStyle = colors[c];
        ctx.beginPath();
        let hasStrokes = false;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.6;

        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          if (s.ci !== c) continue;
          s.pz = s.z;
          s.z -= speed;
          if (s.z < 1) {
            Object.assign(s, spawn(false));
            s.pz = s.z;
            continue;
          }

          const pz = Math.min(w * 1.5, s.z + tail);
          const k = 260 / s.z;
          const pk = 260 / pz;
          const x = cx + sx + s.x * k;
          const y = cy + sy + s.y * k;
          const ox = cx + sx + s.x * pk;
          const oy = cy + sy + s.y * pk;

          if (x < -80 || x > w + 80 || y < -80 || y > h + 80) {
            Object.assign(s, spawn(false));
            continue;
          }

          ctx.moveTo(ox, oy);
          ctx.lineTo(x, y);
          hasStrokes = true;

          // Lightweight rect head for close/distant stars instead of arc()
          if (s.z < w * 0.38) {
            const sz = Math.max(1.5, (1 - s.z / w) * 4.2);
            ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz);
          }
        }
        if (hasStrokes) ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    resize();
    ctx.fillStyle = '#07050f';
    ctx.fillRect(0, 0, w, h);
    startWarp();
  })();

  /* ---------- Hero title: interactive 3D magnetic pull on letters (cached centers + rAF) ---------- */
  (function titleParallax() {
    const title = document.getElementById('heroTitle');
    if (!title) return;
    const letters = title.querySelectorAll('.ltr');

    if (finePointer && !reduced && letters.length) {
      let centers = [];
      let mx = 0, my = 0, rafPending = false;

      function cacheCenters() {
        centers = Array.from(letters).map((l) => {
          const r = l.getBoundingClientRect();
          return { el: l, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
        });
      }
      window.addEventListener('resize', cacheCenters, { passive: true });
      window.addEventListener('load', cacheCenters, { once: true });

      title.addEventListener('mouseenter', cacheCenters);
      title.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          if (!centers.length) cacheCenters();
          for (let i = 0; i < centers.length; i++) {
            const c = centers[i];
            const dx = mx - c.cx;
            const dy = my - c.cy;
            const d = Math.hypot(dx, dy);
            const pull = Math.max(0, 1 - d / 320);
            c.el.style.transform = `translate(${-dx * pull * 0.18}px, ${-dy * pull * 0.28}px) scale(${1 + pull * 0.15})`;
          }
        });
      });
      title.addEventListener('mouseleave', () => {
        letters.forEach((l) => { l.style.transform = ''; });
      });
    }
  })();

  /* ---------- Rotating "Unbound" typewriter words ---------- */
  (function typer() {
    const el = document.getElementById('unbound');
    if (!el || !el.dataset.words) return;
    const words = el.dataset.words.split('|');
    if (reduced) return;
    let i = 0, j = words[0].length, deleting = true;
    setTimeout(function step() {
      const word = words[i];
      if (deleting) { j--; } else { j++; }
      el.textContent = word.slice(0, j);
      let delay = deleting ? 45 : 90;
      if (!deleting && j === word.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && j === 0) {
        deleting = false;
        i = (i + 1) % words.length;
        delay = 300;
      }
      setTimeout(step, delay);
    }, 2800);
  })();

  /* ---------- Real-time Countdown ---------- */
  (function countdown() {
    const target = new Date(CONFIG.festDate).getTime();
    const d = document.getElementById('cd-d');
    const h = document.getElementById('cd-h');
    const m = document.getElementById('cd-m');
    const s = document.getElementById('cd-s');
    if (!d || !h || !m || !s) return;

    const pad = (n) => String(n).padStart(2, '0');
    function update() {
      let t = Math.max(0, target - Date.now());
      const days = Math.floor(t / 864e5); t -= days * 864e5;
      const hrs = Math.floor(t / 36e5); t -= hrs * 36e5;
      const min = Math.floor(t / 6e4); t -= min * 6e4;
      const sec = Math.floor(t / 1000);
      d.textContent = pad(days);
      h.textContent = pad(hrs);
      m.textContent = pad(min);
      s.textContent = pad(sec);
    }
    update();
    setInterval(update, 1000);
  })();

  /* ---------- Click triggers for "Scroll to Next Page", "Step through portal", "Explore Worlds" ---------- */
  (function scrollTriggers() {
    function triggerEnter(e) {
      if (e) e.preventDefault();
      if (window.launchPortalVideo && !window.portalHasEntered) {
        window.launchPortalVideo();
      } else {
        const about = document.getElementById('about-page');
        if (about) {
          about.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    const scrollCue = document.getElementById('scroll-to-next-trigger');
    if (scrollCue) {
      scrollCue.addEventListener('click', triggerEnter);
      scrollCue.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          triggerEnter(e);
        }
      });
    }

    const exploreBtn = document.getElementById('explore-worlds-btn');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', triggerEnter);
    }

    const portalTrigger = document.getElementById('portal-entry-trigger');
    if (portalTrigger) {
      portalTrigger.addEventListener('click', triggerEnter);
    }
  })();
})();
