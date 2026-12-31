/* ==========================================================================
   PRAVAAH'27 — FULL-PAGE 3D EDITORIAL ALBUM ENGINE (MULTIVERSE EDITION)
   Standalone JS — zero external libraries, zero dependency on contact.js
   Colors & glowing neon/cyber effects matched to contact.html / contactus.css:
     Cyan #00f2fe / #22e4ff · Blue #0066ff · Purple #b026ff / #8b5cf6
     Magenta #cf3ad6 / #ec4899 · Deep Space #050414 -> #0d0826 -> #180b38
   ========================================================================== */

(() => {
    'use strict';

    /* ======================================================================
       1. EDITABLE FEST CALENDAR CONFIG (Page 12 Save-the-Date)
       ====================================================================== */
    const FEST_CALENDAR_CONFIG = {
        year: 2027,
        monthIndex: 1, // 0 = Jan, 1 = Feb, 2 = Mar...
        monthLabel: 'February 2027',
        highlightDays: [5, 6, 7], // Fri–Sun, Feb 5–7, 2027
        dateRangeText: '05 — 07 FEBRUARY 2027',
        venueText: 'IIT BHUBANESWAR · ARGUL',
        tagline: 'Three days of worlds unbound — see you under the lights.'
    };

    /* ======================================================================
       2. EDITABLE 12-PAGE LOOKBOOK DATA
          Swap any image path, name, role, title, script, or caption here.
       ====================================================================== */
    const MEMORIES_PAGES = [
        {
            id: 1,
            label: "Pravaah'27 — Cover",
            layout: 'cover',
            accent: '#00f2fe',
            secondary: '#b026ff',
            hero: 'assets/images/seniors/group1.webp',
            heroFocusY: 0.32,
            kicker: 'IIT BHUBANESWAR  ·  ANNUAL FEST ARCHIVE',
            title: "PRAVAAH’27",
            script: 'Memories',
            subtitle: 'OUR SENIORS  ·  LEGACY  ·  MOMENTS',
            edition: 'VOLUME XXVII  ·  LIMITED EDITION',
            tagline: 'A tribute to the seniors who lit the path.'
        },
        {
            id: 2,
            label: 'Together — Opening Note',
            layout: 'editorial-intro',
            accent: '#22e4ff',
            secondary: '#8b5cf6',
            numeral: '01',
            kicker: 'DEDICATION',
            title: ['THE WAY', 'WE BEGIN'],
            script: 'always together',
            hero: 'assets/images/seniors/group2.webp',
            heroFocusY: 0.32,
            polaroid: 'assets/images/seniors/group1.webp',
            polaroidCaption: 'where it all started',
            body: 'Before the stage lights rose and the gates opened wide, there were seniors who stayed back past midnight — showing us how to lead with grace, warmth, and conviction.'
        },
        {
            id: 3,
            label: 'Chief Coordinator — Kandula Joji Kumar',
            layout: 'spotlight-editorial',
            accent: '#00f2fe',
            secondary: '#ec4899',
            numeral: '02',
            kicker: 'LEADERSHIP',
            title: ['GUIDING', 'LIGHT'],
            script: 'Chief Coordinator',
            portrait: 'assets/images/seniors/senior.webp',
            portraitFocusY: 0.20,
            name: 'Kandula Joji Kumar',
            role: 'CHIEF COORDINATOR',
            polaroid: 'assets/images/gallery/DSC_0377.webp',
            polaroidCaption: 'leading from the front',
            quote: '“Every unforgettable edition begins with someone who believes in the team before the crowd ever arrives.”'
        },
        {
            id: 4,
            label: 'Sponsorship & Treasury',
            layout: 'trio-polaroid',
            accent: '#22e4ff',
            secondary: '#b026ff',
            numeral: '03',
            kicker: 'PARTNERSHIPS & STEWARDSHIP',
            title: ['BUILT WITH', 'BELIEF'],
            script: 'sponsorship & treasury',
            banner: 'assets/images/seniors/group3.webp',
            bannerFocusY: 0.36,
            people: [
                { src: 'assets/images/seniors/senior2.webp', name: 'Vesalapu Varshitha', role: 'Sponsorship Coord.', tilt: -3.2 },
                { src: 'assets/images/seniors/senior3.webp', name: 'Metla Dhanush Ram', role: 'Sponsorship Coord.', tilt: 1.5 },
                { src: 'assets/images/seniors/senior_sp3.webp', name: 'Reddy Raghavendra', role: 'Treasurer', tilt: -1.8 }
            ],
            note: 'Every grand dream needs steady hands behind the vision.'
        },
        {
            id: 5,
            label: 'After Sunset — Electric Nights',
            layout: 'fullbleed-moody',
            accent: '#00f2fe',
            secondary: '#cf3ad6',
            numeral: '04',
            kicker: 'INTERLUDE  ·  MEMORIES',
            title: ['AFTER', 'SUNSET'],
            script: 'electric nights',
            hero: 'assets/images/gallery/Informal_night.webp',
            heroFocusY: 0.45,
            polaroid: 'assets/images/seniors/group4.webp',
            polaroidCaption: 'late night rehearsals',
            caption: 'When the campus turned neon and electric, laughter echoed louder than every amplifier on stage.'
        },
        {
            id: 6,
            label: 'Publicity Team',
            layout: 'dual-split-torn',
            accent: '#22e4ff',
            secondary: '#8b5cf6',
            numeral: '05',
            kicker: 'OUTREACH & STORY',
            title: 'PUBLICITY',
            script: 'the voice of the fest',
            hero: 'assets/images/seniors/group5.webp',
            heroFocusY: 0.36,
            people: [
                { src: 'assets/images/seniors/senior4.webp', name: 'Dumalwad Pavanraj Shankar', role: 'Publicity Coordinator' },
                { src: 'assets/images/seniors/senior5.webp', name: 'Erikireddy Vaibhav Reddy', role: 'Publicity Coordinator' }
            ],
            note: 'Turning whispers into a roar felt across every campus in the country.'
        },
        {
            id: 7,
            label: 'Moments in Motion',
            layout: 'scrapbook-mosaic',
            accent: '#00f2fe',
            secondary: '#ec4899',
            numeral: '06',
            kicker: 'FEST ARCHIVE',
            title: ['MOMENTS', 'IN MOTION'],
            script: 'stage, rhythm & wonder',
            photoMain: 'assets/images/seniors/group6.webp',
            photoSide: 'assets/images/seniors/group7.webp',
            photoCutout: 'assets/images/gallery/Fashion_show.webp',
            mainCaption: 'behind the curtain',
            sideCaption: 'all smiles after showtime',
            marginTag: '#pravaah27',
            note: 'Candid laughter, packed auditoriums, and the quiet pride of watching it all unfold.'
        },
        {
            id: 8,
            label: 'Events Coordinators',
            layout: 'trio-editorial-strip',
            accent: '#22e4ff',
            secondary: '#b026ff',
            numeral: '07',
            kicker: 'CURATION & STAGE',
            title: ['THE', 'ARCHITECTS'],
            script: 'events team',
            strip: 'assets/images/seniors/group8.webp',
            stripFocusY: 0.38,
            people: [
                { src: 'assets/images/seniors/senior6.webp', name: 'Venkata Vasista Yadav', role: 'Events Coordinator' },
                { src: 'assets/images/seniors/senior7.webp', name: 'Kinjarapu Renuka', role: 'Events Coordinator' },
                { src: 'assets/images/seniors/senior8.webp', name: 'Baman Teja', role: 'Events Coordinator' }
            ]
        },
        {
            id: 9,
            label: 'Worlds Unbound — Triptych',
            layout: 'triptych-collage',
            accent: '#00f2fe',
            secondary: '#cf3ad6',
            numeral: '08',
            kicker: 'CULTURE  ·  TECH  ·  ENTERPRISE',
            title: ['WORLDS', 'UNBOUND'],
            script: 'unforgettable energy',
            hero: 'assets/images/gallery/Group_dance.webp',
            polaroid: 'assets/images/gallery/Street_Battle.webp',
            polaroidCaption: 'pure crowd magic',
            strip: 'assets/images/gallery/Startup_Expo.webp',
            body: 'From roaring dance battles to midnight innovation sprints — every corner of campus held its own pulse.'
        },
        {
            id: 10,
            label: 'Web, Design & Media',
            layout: 'studio-grid',
            accent: '#22e4ff',
            secondary: '#8b5cf6',
            numeral: '09',
            kicker: 'DIGITAL & VISUAL CRAFT',
            title: ['CRAFTED', 'FRAME BY FRAME'],
            script: 'web, design & media',
            banner: 'assets/images/seniors/group9.webp',
            bannerFocusY: 0.38,
            people: [
                { src: 'assets/images/seniors/senior9.webp', name: 'Jadhav Parmeshwar', role: 'Web Coordinator' },
                { src: 'assets/images/seniors/senior10.webp', name: 'Gorli Raj Vardhan', role: 'Design Coordinator' },
                { src: 'assets/images/seniors/senior11.webp', name: 'Abhinav Rayala', role: 'Media & Editing' }
            ],
            note: 'Every pixel, poster, and frame preserved so the story lives on.'
        },
        {
            id: 11,
            label: 'Hospitality & Logistics',
            layout: 'hospitality-collage',
            accent: '#00f2fe',
            secondary: '#ec4899',
            numeral: '10',
            kicker: 'CARE & PRECISION',
            title: ['EVERY', 'DETAIL', 'MATTERS'],
            script: 'warmth & care',
            groupTop: 'assets/images/seniors/group10.webp',
            groupBottom: 'assets/images/seniors/group11.webp',
            people: [
                { src: 'assets/images/seniors/senior12.webp', name: 'Mittireddi Priyavardhan Sai', role: 'Logistics Coordinator' },
                { src: 'assets/images/seniors/senior13.webp', name: 'Bayana Pavan Venkata Sai', role: 'Hospitality Coordinator' }
            ],
            note: 'Making every visitor feel at home — long before the opening ceremony.'
        },
        {
            id: 12,
            label: "Save the Date — Pravaah'27",
            layout: 'closing-calendar',
            accent: '#00f2fe',
            secondary: '#b026ff',
            kicker: 'THE NEXT CHAPTER BEGINS',
            script: 'save the date',
            title: "PRAVAAH’27",
            photoLeft: 'assets/images/gallery/Comedy_night.webp',
            photoRight: 'assets/images/gallery/Blast_off.webp',
            polaroidCaption: 'see you in february'
        }
    ];

    /* ======================================================================
       3. PALETTE CONSTANTS (Direct match to src/css/contactus.css)
       ====================================================================== */
    const PR_CYAN = '#00f2fe';
    const PR_CYAN_SOFT = '#22e4ff';
    const PR_BLUE = '#0066ff';
    const PR_PURPLE = '#b026ff';
    const PR_VIOLET = '#8b5cf6';
    const PR_PINK = '#ec4899';
    const PR_TEXT = '#dbe7ff';
    const PR_TEXT_MUTED = '#c4d2f0';

    const ART_W = 1280;
    const ART_H = 760;
    const PORT_W = 720;
    const TOTAL_PAGES = MEMORIES_PAGES.length;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ======================================================================
       4. DOM REFERENCES
       ====================================================================== */
    const canvas = document.getElementById('flipbook-canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    const btnPrev = document.getElementById('btn-prev-page');
    const btnNext = document.getElementById('btn-next-page');
    const pageCurrentEl = document.getElementById('page-current');
    const pageTotalEl = document.getElementById('page-total');
    const progressFill = document.getElementById('flipbook-progress-fill');
    const pageLabelEl = document.getElementById('page-label');
    const liveEl = document.getElementById('flipbook-live');
    const hintEl = document.getElementById('flipbook-hint');
    const edgeLeft = document.getElementById('edge-left');
    const edgeRight = document.getElementById('edge-right');
    const edgeBottom = document.getElementById('edge-bottom');
    const peelCueLeft = document.getElementById('peel-cue-left');
    const peelCueRight = document.getElementById('peel-cue-right');

    const menuBtn = document.getElementById('studio-menu-btn');
    const drawer = document.getElementById('studio-drawer');
    const drawerBackdrop = document.getElementById('studio-drawer-backdrop');
    const drawerClose = document.getElementById('studio-drawer-close');

    /* ======================================================================
       5. STATE
       ====================================================================== */
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let currentIndex = 0;
    let isAnimating = false;
    let isDragging = false;
    let hasInteracted = false;

    let turnFrontIdx = 0;
    let turnUnderIdx = 0;
    let turnProgress = 0;
    let turnTilt = 0;
    let rafId = null;

    let dragPointerId = null;
    let dragStartX = 0;
    let dragLastX = 0;
    let dragLastTime = 0;
    let dragVelocity = 0;
    let dragActivated = false;
    let dragTargetDir = 1;

    const imageCache = new Map();
    const pageCache = new Map();
    const pageDirty = new Set();

    /* ======================================================================
       6. HELPERS & COSMIC DRAWING PRIMITIVES
       ====================================================================== */
    function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function seededRandom(seed) {
        let s = seed >>> 0;
        return () => {
            s = (s * 1664525 + 1013904223) >>> 0;
            return s / 4294967296;
        };
    }

    function collectPageImageUrls(page) {
        const urls = [];
        ['hero', 'polaroid', 'portrait', 'banner', 'photoMain', 'photoSide', 'photoCutout', 'strip', 'groupTop', 'groupBottom', 'photoLeft', 'photoRight'].forEach((k) => {
            if (page[k]) urls.push(page[k]);
        });
        if (Array.isArray(page.people)) {
            page.people.forEach((p) => { if (p && p.src) urls.push(p.src); });
        }
        return urls;
    }

    function ensureImage(src) {
        if (!src) return null;
        if (imageCache.has(src)) return imageCache.get(src);

        const entry = { img: new Image(), status: 'loading' };
        entry.img.decoding = 'async';
        imageCache.set(src, entry);

        entry.img.onload = () => {
            entry.status = 'ok';
            MEMORIES_PAGES.forEach((p, idx) => {
                if (collectPageImageUrls(p).includes(src)) {
                    pageDirty.add(idx);
                    if (idx === currentIndex || ((isAnimating || isDragging) && (idx === turnFrontIdx || idx === turnUnderIdx))) {
                        getPageCanvas(idx, true);
                        renderFrame();
                    }
                }
            });
        };
        entry.img.onerror = () => { entry.status = 'err'; };
        entry.img.src = src;
        return entry;
    }

    function preloadPageAssets(idx) {
        if (idx < 0 || idx >= TOTAL_PAGES) return;
        collectPageImageUrls(MEMORIES_PAGES[idx]).forEach(ensureImage);
    }

    function drawImageCover(c, src, x, y, w, h, focusX = 0.5, focusY = 0.35) {
        const entry = ensureImage(src);
        if (entry && entry.status === 'ok' && entry.img.naturalWidth > 0) {
            const img = entry.img;
            const ir = img.naturalWidth / img.naturalHeight;
            const br = w / h;
            let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
            if (ir > br) {
                sw = img.naturalHeight * br;
                sx = (img.naturalWidth - sw) * focusX;
            } else {
                sh = img.naturalWidth / br;
                sy = (img.naturalHeight - sh) * focusY;
            }
            c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
        } else {
            const grad = c.createLinearGradient(x, y, x + w, y + h);
            grad.addColorStop(0, '#0d0924');
            grad.addColorStop(0.5, '#190f3d');
            grad.addColorStop(1, '#09061e');
            c.fillStyle = grad;
            c.fillRect(x, y, w, h);
            c.save();
            c.strokeStyle = 'rgba(0, 242, 254, 0.28)';
            c.lineWidth = 1;
            c.strokeRect(x + 12, y + 12, Math.max(0, w - 24), Math.max(0, h - 24));
            c.fillStyle = 'rgba(0, 242, 254, 0.65)';
            c.font = '600 11px "Orbitron", sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('PRAVAAH’27', x + w / 2, y + h / 2);
            c.restore();
        }
    }

    function drawTrackedText(c, text, x, y, letterSpacing, align = 'center') {
        const str = String(text || '');
        if (!str) return;
        const chars = Array.from(str);
        const widths = chars.map((ch) => c.measureText(ch).width);
        const total = widths.reduce((a, b) => a + b, 0) + letterSpacing * Math.max(0, chars.length - 1);
        let cursor = x;
        if (align === 'center') cursor = x - total / 2;
        else if (align === 'right') cursor = x - total;
        c.save();
        c.textAlign = 'left';
        chars.forEach((ch, i) => {
            c.fillText(ch, cursor, y);
            cursor += widths[i] + letterSpacing;
        });
        c.restore();
    }

    function drawWrappedText(c, text, x, y, maxWidth, lineHeight, align = 'left') {
        const words = String(text || '').split(/\s+/);
        let line = '';
        let cy = y;
        c.save();
        c.textAlign = align;
        for (let i = 0; i < words.length; i++) {
            const test = line ? `${line} ${words[i]}` : words[i];
            if (c.measureText(test).width > maxWidth && line) {
                c.fillText(line, x, cy);
                line = words[i];
                cy += lineHeight;
            } else {
                line = test;
            }
        }
        if (line) c.fillText(line, x, cy);
        c.restore();
        return cy + lineHeight;
    }

    function drawNeonFrame(c, x, y, w, h, radius = 16, borderWidth = 3) {
        c.save();
        c.shadowColor = 'rgba(0, 242, 254, 0.36)';
        c.shadowBlur = 28;
        c.shadowOffsetY = 10;
        const grad = c.createLinearGradient(x, y, x + w, y + h);
        grad.addColorStop(0, PR_CYAN);
        grad.addColorStop(0.55, PR_BLUE);
        grad.addColorStop(1, PR_PURPLE);
        c.fillStyle = grad;
        roundRectPath(c, x - borderWidth, y - borderWidth, w + borderWidth * 2, h + borderWidth * 2, radius + 2);
        c.fill();
        c.restore();
    }

    function roundRectPath(c, x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        c.beginPath();
        c.moveTo(x + rr, y);
        c.arcTo(x + w, y, x + w, y + h, rr);
        c.arcTo(x + w, y + h, x, y + h, rr);
        c.arcTo(x, y + h, x, y, rr);
        c.arcTo(x, y, x + w, y, rr);
        c.closePath();
    }

    function drawFramedPhoto(c, src, x, y, w, h, focusY = 0.28, radius = 14) {
        drawNeonFrame(c, x, y, w, h, radius, 3);
        c.save();
        roundRectPath(c, x, y, w, h, radius);
        c.clip();
        drawImageCover(c, src, x, y, w, h, 0.5, focusY);
        c.restore();
    }

    function buildTornRectPath(c, x, y, w, h, edges = {}, seed = 7, amp = 7) {
        const rnd = seededRandom(seed);
        const step = 13;
        c.beginPath();
        c.moveTo(x, y);
        if (edges.top) {
            for (let px = step; px < w; px += step) {
                c.lineTo(x + px, y + (rnd() - 0.5) * amp * 1.6);
            }
        }
        c.lineTo(x + w, y);
        if (edges.right) {
            for (let py = step; py < h; py += step) {
                c.lineTo(x + w + (rnd() - 0.5) * amp * 1.6, y + py);
            }
        }
        c.lineTo(x + w, y + h);
        if (edges.bottom) {
            for (let px = w - step; px > 0; px -= step) {
                c.lineTo(x + px, y + h + (rnd() - 0.5) * amp * 1.6);
            }
        }
        c.lineTo(x, y + h);
        if (edges.left) {
            for (let py = h - step; py > 0; py -= step) {
                c.lineTo(x + (rnd() - 0.5) * amp * 1.6, y + py);
            }
        }
        c.closePath();
    }

    function drawTornPhoto(c, src, x, y, w, h, edges, seed, options = {}) {
        const { border = 0, focusY = 0.35, shadow = true, amp = 8 } = options;
        c.save();
        if (shadow) {
            c.shadowColor = 'rgba(0, 242, 254, 0.32)';
            c.shadowBlur = 24;
            c.shadowOffsetY = 8;
        }
        buildTornRectPath(c, x, y, w, h, edges, seed, amp);
        const borderGrad = c.createLinearGradient(x, y, x + w, y + h);
        borderGrad.addColorStop(0, PR_CYAN_SOFT);
        borderGrad.addColorStop(0.5, PR_VIOLET);
        borderGrad.addColorStop(1, PR_PINK);
        c.fillStyle = borderGrad;
        c.fill();
        c.restore();

        c.save();
        buildTornRectPath(c, x + border, y + border, w - border * 2, h - border * 2, edges, seed, Math.max(4, amp - 1));
        c.clip();
        drawImageCover(c, src, x + border, y + border, w - border * 2, h - border * 2, 0.5, focusY);
        c.restore();
    }

    function drawHoloTape(c, cx, cy, w, h, angleDeg) {
        c.save();
        c.translate(cx, cy);
        c.rotate((angleDeg * Math.PI) / 180);
        const g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
        g.addColorStop(0, 'rgba(0, 242, 254, 0.36)');
        g.addColorStop(0.5, 'rgba(139, 92, 246, 0.38)');
        g.addColorStop(1, 'rgba(236, 72, 153, 0.34)');
        c.fillStyle = g;
        c.shadowColor = 'rgba(0, 242, 254, 0.28)';
        c.shadowBlur = 10;
        c.beginPath();
        c.moveTo(-w / 2, -h / 2);
        c.lineTo(w / 2, -h / 2 + 1);
        c.lineTo(w / 2 - 2, h / 2);
        c.lineTo(-w / 2 + 2, h / 2 - 1);
        c.closePath();
        c.fill();
        c.strokeStyle = 'rgba(255, 255, 255, 0.32)';
        c.lineWidth = 0.8;
        c.stroke();
        c.restore();
    }

    /* Cosmic obsidian glossy polaroid (matches Srijan-style black bottom + cyan glow border) */
    function drawPolaroid(c, src, cx, cy, w, h, angleDeg, caption = '', options = {}) {
        const {
            pad = 10,
            chin = 46,
            focusY = 0.28,
            tape = true,
            tapeAngle = -6
        } = options;
        const fullW = w + pad * 2;
        const fullH = h + pad + chin;

        c.save();
        c.translate(cx, cy);
        c.rotate((angleDeg * Math.PI) / 180);

        // Glowing cyan-to-purple gradient card border
        c.save();
        c.shadowColor = 'rgba(0, 242, 254, 0.34)';
        c.shadowBlur = 26;
        c.shadowOffsetX = 0;
        c.shadowOffsetY = 12;
        const bGrad = c.createLinearGradient(-fullW / 2, -fullH / 2, fullW / 2, fullH / 2);
        bGrad.addColorStop(0, PR_CYAN);
        bGrad.addColorStop(0.55, PR_BLUE);
        bGrad.addColorStop(1, PR_PURPLE);
        c.fillStyle = bGrad;
        roundRectPath(c, -fullW / 2 - 2, -fullH / 2 - 2, fullW + 4, fullH + 4, 14);
        c.fill();
        c.restore();

        // Solid dark obsidian inner plate (matching contactus.css black card content!)
        c.fillStyle = '#070516';
        roundRectPath(c, -fullW / 2, -fullH / 2, fullW, fullH, 12);
        c.fill();

        const px = -fullW / 2 + pad;
        const py = -fullH / 2 + pad;
        c.save();
        roundRectPath(c, px, py, w, h, 8);
        c.clip();
        drawImageCover(c, src, px, py, w, h, 0.5, focusY);
        c.restore();

        if (caption) {
            c.save();
            c.fillStyle = PR_CYAN_SOFT;
            c.shadowColor = 'rgba(34, 228, 255, 0.55)';
            c.shadowBlur = 10;
            c.font = `400 ${Math.round(clamp(fullW * 0.095, 18, 26))}px "Caveat", cursive`;
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(caption, 0, fullH / 2 - chin * 0.48);
            c.restore();
        }

        if (tape) {
            drawHoloTape(c, 0, -fullH / 2 + 1, clamp(fullW * 0.34, 52, 92), 16, tapeAngle);
        }

        c.restore();
    }

    function drawGlowOrbitron(c, text, x, y, font, color = PR_CYAN, align = 'left', letterSpacing = 0) {
        c.save();
        c.font = font;
        c.fillStyle = color;
        c.shadowColor = 'rgba(0, 242, 254, 0.62)';
        c.shadowBlur = 22;
        if (letterSpacing) {
            drawTrackedText(c, text, x, y, letterSpacing, align);
        } else {
            c.textAlign = align;
            c.fillText(text, x, y);
        }
        c.restore();
    }

    function drawGlowScript(c, text, x, y, size, color = PR_PINK, align = 'left') {
        c.save();
        c.font = `400 ${size}px "Pinyon Script", cursive`;
        c.fillStyle = color;
        c.shadowColor = color === PR_PINK ? 'rgba(236, 72, 153, 0.68)' : 'rgba(176, 38, 255, 0.68)';
        c.shadowBlur = 18;
        c.textAlign = align;
        c.fillText(text, x, y);
        c.restore();
    }

    function drawNeonRingPortrait(c, src, cx, cy, r) {
        // Spinning-style conic neon ring matching .seniors-section .ring::before in contactus.css
        c.save();
        c.shadowColor = 'rgba(139, 92, 246, 0.55)';
        c.shadowBlur = 24;
        if (typeof c.createConicGradient === 'function') {
            const cg = c.createConicGradient(-Math.PI / 4, cx, cy);
            cg.addColorStop(0, PR_CYAN_SOFT);
            cg.addColorStop(0.35, PR_VIOLET);
            cg.addColorStop(0.7, PR_PINK);
            cg.addColorStop(1, PR_CYAN_SOFT);
            c.fillStyle = cg;
        } else {
            const lg = c.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
            lg.addColorStop(0, PR_CYAN_SOFT);
            lg.addColorStop(0.5, PR_VIOLET);
            lg.addColorStop(1, PR_PINK);
            c.fillStyle = lg;
        }
        c.beginPath();
        c.arc(cx, cy, r + 6, 0, Math.PI * 2);
        c.fill();
        c.restore();

        c.save();
        c.beginPath();
        c.arc(cx, cy, r, 0, Math.PI * 2);
        c.clip();
        drawImageCover(c, src, cx - r, cy - r, r * 2, r * 2, 0.5, 0.22);
        c.restore();
    }

    /* Full-bleed Pravaah deep multiverse gradient + subtle cyber grid + nebula blooms */
    function applyCosmicBase(c, W, H, seed = 1) {
        const bg = c.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#050414');
        bg.addColorStop(0.35, '#0d0826');
        bg.addColorStop(0.70, '#180b38');
        bg.addColorStop(1, '#08061e');
        c.fillStyle = bg;
        c.fillRect(0, 0, W, H);

        // Ambient cyan/purple/magenta radial glow blooms
        const rnd = seededRandom(seed * 917 + 13);
        const cx1 = W * (0.18 + rnd() * 0.25);
        const cy1 = H * (0.18 + rnd() * 0.28);
        const bloom1 = c.createRadialGradient(cx1, cy1, 0, cx1, cy1, Math.max(W, H) * 0.42);
        bloom1.addColorStop(0, 'rgba(0, 242, 254, 0.14)');
        bloom1.addColorStop(0.55, 'rgba(0, 102, 255, 0.06)');
        bloom1.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.fillStyle = bloom1;
        c.fillRect(0, 0, W, H);

        const cx2 = W * (0.65 + rnd() * 0.26);
        const cy2 = H * (0.52 + rnd() * 0.34);
        const bloom2 = c.createRadialGradient(cx2, cy2, 0, cx2, cy2, Math.max(W, H) * 0.45);
        bloom2.addColorStop(0, 'rgba(176, 38, 255, 0.16)');
        bloom2.addColorStop(0.5, 'rgba(207, 58, 214, 0.07)');
        bloom2.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.fillStyle = bloom2;
        c.fillRect(0, 0, W, H);

        // Subtle cyber subpage grid overlay matching .subpage-grid-overlay
        c.save();
        c.strokeStyle = 'rgba(0, 242, 254, 0.055)';
        c.lineWidth = 1;
        const grid = 64;
        for (let x = 0; x < W; x += grid) {
            c.beginPath();
            c.moveTo(x + 0.5, 0);
            c.lineTo(x + 0.5, H);
            c.stroke();
        }
        for (let y = 0; y < H; y += grid) {
            c.beginPath();
            c.moveTo(0, y + 0.5);
            c.lineTo(W, y + 0.5);
            c.stroke();
        }
        c.restore();

        // Subtle starfield dust
        c.save();
        for (let i = 0; i < 42; i++) {
            const sx = rnd() * W;
            const sy = rnd() * H;
            const sr = 0.6 + rnd() * 1.4;
            c.fillStyle = i % 3 === 0 ? `rgba(0, 242, 254, ${0.18 + rnd() * 0.32})` : `rgba(219, 231, 255, ${0.12 + rnd() * 0.25})`;
            c.beginPath();
            c.arc(sx, sy, sr, 0, Math.PI * 2);
            c.fill();
        }
        c.restore();
    }

    function drawHairlineRule(c, x1, y, x2, color = 'rgba(0, 242, 254, 0.45)') {
        c.save();
        c.strokeStyle = color;
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(x1, y);
        c.lineTo(x2, y);
        c.stroke();
        c.restore();
    }

    function drawOuterBorder(c, W, H, color, inset = 22) {
        c.save();
        c.strokeStyle = color;
        c.lineWidth = 1;
        c.strokeRect(inset, inset, W - inset * 2, H - inset * 2);
        c.restore();
    }

    /* Helper: auto-wrapped glowing Orbitron name inside a card footer */
    function drawGlowWrappedName(c, text, x, y, maxW, lineH, font, color = PR_CYAN) {
        c.save();
        c.font = font;
        c.fillStyle = color;
        c.shadowColor = 'rgba(0, 242, 254, 0.55)';
        c.shadowBlur = 12;
        const nextY = drawWrappedText(c, String(text || '').toUpperCase(), x, y, maxW, lineH, 'center');
        c.restore();
        return nextY;
    }

    /* Helper: razor-sharp structured member card (matches contact.html aesthetic) */
    function drawMobileMemberCard(c, src, x, y, w, h, name, role, focusY = 0.20) {
        const radius = 18;
        const border = 3;
        const footerH = clamp(Math.round(h * 0.23), 76, 104);
        const photoH = Math.max(80, h - footerH);

        // Glowing cyan-blue-purple gradient frame
        c.save();
        c.shadowColor = 'rgba(0, 242, 254, 0.34)';
        c.shadowBlur = 22;
        c.shadowOffsetY = 8;
        const grad = c.createLinearGradient(x, y, x + w, y + h);
        grad.addColorStop(0, PR_CYAN);
        grad.addColorStop(0.55, PR_BLUE);
        grad.addColorStop(1, PR_PURPLE);
        c.fillStyle = grad;
        roundRectPath(c, x - border, y - border, w + border * 2, h + border * 2, radius + 2);
        c.fill();
        c.restore();

        // Clipped dark card body
        c.save();
        roundRectPath(c, x, y, w, h, radius);
        c.clip();

        // Top photo region
        drawImageCover(c, src, x, y, w, photoH, 0.5, focusY);

        // Subtle solid obsidian footer (zero text clash over photo)
        c.fillStyle = '#070516';
        c.fillRect(x, y + photoH, w, footerH + 2);
        c.strokeStyle = 'rgba(0, 242, 254, 0.34)';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(x, y + photoH + 0.5);
        c.lineTo(x + w, y + photoH + 0.5);
        c.stroke();

        // Centered wrapped name & role
        const nameSize = clamp(Math.round(w * 0.062), 14, 19);
        const roleSize = clamp(Math.round(w * 0.045), 11.5, 14);
        const upperName = String(name || '').toUpperCase();
        c.font = `700 ${nameSize}px "Orbitron", sans-serif`;
        const twoLine = c.measureText(upperName).width > (w - 22);
        const nameY = twoLine ? y + photoH + footerH * 0.30 : y + photoH + footerH * 0.38;
        const lineH = Math.round(nameSize * 1.22);
        const afterNameY = drawGlowWrappedName(c, upperName, x + w / 2, nameY, w - 20, lineH, `700 ${nameSize}px "Orbitron", sans-serif`);
        c.fillStyle = PR_TEXT_MUTED;
        c.font = `500 ${roleSize}px "Inter", sans-serif`;
        drawTrackedText(c, role, x + w / 2, Math.min(y + h - 14, afterNameY + 6), 0.7, 'center');

        c.restore();
    }

    /* Helper: structured glowing photo card with optional bottom obsidian caption */
    function drawMobilePhotoCard(c, src, x, y, w, h, caption = '', focusY = 0.34, radius = 18) {
        drawNeonFrame(c, x, y, w, h, radius, 3);
        c.save();
        roundRectPath(c, x, y, w, h, radius);
        c.clip();
        if (caption) {
            const capH = 44;
            drawImageCover(c, src, x, y, w, h - capH, 0.5, focusY);
            c.fillStyle = '#070516';
            c.fillRect(x, y + h - capH, w, capH + 1);
            c.strokeStyle = 'rgba(0, 242, 254, 0.28)';
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(x, y + h - capH + 0.5);
            c.lineTo(x + w, y + h - capH + 0.5);
            c.stroke();
            c.fillStyle = PR_CYAN_SOFT;
            c.font = '400 26px "Caveat", cursive';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(caption, x + w / 2, y + h - capH / 2 + 1);
        } else {
            drawImageCover(c, src, x, y, w, h, 0.5, focusY);
        }
        c.restore();
    }

    /* Helper: compact frosted glass editorial callout box */
    function drawMobileGlassBlock(c, x, y, w, h, radius = 18) {
        c.save();
        roundRectPath(c, x, y, w, h, radius);
        c.fillStyle = 'rgba(10, 7, 32, 0.72)';
        c.fill();
        c.strokeStyle = 'rgba(0, 242, 254, 0.28)';
        c.lineWidth = 1.2;
        c.stroke();
        c.restore();
    }

    /* Helper: clean centered section header for mobile pages */
    function drawMobileHeader(c, cx, topY, kicker, title, script, titleSize = 44) {
        c.fillStyle = PR_CYAN_SOFT;
        c.font = '700 13.5px "Orbitron", sans-serif';
        c.textBaseline = 'middle';
        drawTrackedText(c, kicker, cx, topY + 12, 2.8, 'center');
        drawGlowOrbitron(c, title, cx, topY + 62, `900 ${titleSize}px "Orbitron", sans-serif`, PR_CYAN, 'center');
        drawGlowScript(c, script, cx, topY + 114, 58, PR_PINK, 'center');
    }

    /* ======================================================================
       7A. 12 FULL-HEIGHT DYNAMIC PORTRAIT LAYOUTS (ZERO EMPTY VOID ON PHONES)
           Coordinate width is locked to 720, height adapts EXACTLY to W/H:
           On 390×844 phone -> 720×1558 | On 360×740 -> 720×1480
       ====================================================================== */
    function renderPortraitPageContent(c, p, W, H) {
        applyCosmicBase(c, W, H, p.id);

        const scale = W / PORT_W;
        const CH = H / scale;          // Full virtual height filling 100% of phone screen!
        const padX = 38;
        const innerW = PORT_W - padX * 2; // 644
        const topY = CH > 1150 ? 104 : 84;
        const botPad = CH > 1150 ? 140 : 114;
        const safeH = CH - topY - botPad;
        const gap = clamp(Math.round(safeH * 0.024), 18, 30);

        // Helper mapping proportional vertical bands [0..1] across full safeH
        const by = (f) => topY + safeH * f;
        const bh = (f) => safeH * f;

        // Full-bleed edge backdrops for special spreads
        switch (p.layout) {
            case 'cover':
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.28)', 10);
                drawOuterBorder(c, W, H, 'rgba(176, 38, 255, 0.18)', 16);
                break;
            case 'fullbleed-moody': {
                drawImageCover(c, p.hero, 0, 0, W, H, 0.5, p.heroFocusY);
                const g = c.createLinearGradient(0, 0, 0, H);
                g.addColorStop(0, 'rgba(5, 4, 20, 0.88)');
                g.addColorStop(0.45, 'rgba(24, 11, 56, 0.42)');
                g.addColorStop(1, 'rgba(8, 6, 30, 0.90)');
                c.fillStyle = g;
                c.fillRect(0, 0, W, H);
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.30)', 12);
                break;
            }
            case 'dual-split-torn': {
                drawTornPhoto(c, p.hero, 0, 0, W, H * 0.31, { bottom: true }, 61, {
                    border: 0, focusY: p.heroFocusY, shadow: true, amp: 8
                });
                const tv = c.createLinearGradient(0, 0, 0, 96);
                tv.addColorStop(0, 'rgba(5, 4, 20, 0.72)');
                tv.addColorStop(1, 'rgba(5, 4, 20, 0)');
                c.fillStyle = tv;
                c.fillRect(0, 0, W, 96);
                break;
            }
            case 'triptych-collage': {
                drawImageCover(c, p.hero, 0, 0, W, H * 0.34, 0.5, 0.34);
                const ov = c.createLinearGradient(0, H * 0.18, 0, H * 0.34);
                ov.addColorStop(0, 'rgba(13, 8, 38, 0)');
                ov.addColorStop(1, 'rgba(13, 8, 38, 0.96)');
                c.fillStyle = ov;
                c.fillRect(0, H * 0.18, W, H * 0.17);
                break;
            }
            case 'closing-calendar':
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.24)', 12);
                break;
        }

        c.save();
        c.scale(scale, scale);

        switch (p.layout) {

            // ── PAGE 1: FULL-HEIGHT COVER ──────────────────────────────────
            case 'cover': {
                c.save();
                c.fillStyle = 'rgba(0, 242, 254, 0.12)';
                c.strokeStyle = 'rgba(0, 242, 254, 0.50)';
                c.lineWidth = 1.5;
                roundRectPath(c, 112, by(0.015), 496, 44, 22);
                c.fill();
                c.stroke();
                c.restore();

                c.fillStyle = PR_CYAN;
                c.font = '700 13.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, p.kicker, 360, by(0.015) + 22, 1.8, 'center');

                drawGlowOrbitron(c, p.title, 360, by(0.115), '900 72px "Orbitron", sans-serif', PR_CYAN, 'center');
                drawGlowScript(c, p.script, 360, by(0.185), 116, PR_PINK, 'center');

                const heroTop = by(0.22);
                const heroH = bh(0.58);
                drawMobilePhotoCard(c, p.hero, padX, heroTop, innerW, heroH, '', p.heroFocusY, 22);

                drawHairlineRule(c, 176, by(0.84), 544, 'rgba(0, 242, 254, 0.50)');
                c.fillStyle = PR_TEXT;
                c.font = '600 16.5px "Inter", sans-serif';
                drawTrackedText(c, p.subtitle, 360, by(0.88), 3.0, 'center');

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 28px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.tagline, 360, by(0.925));

                c.fillStyle = 'rgba(219, 231, 255, 0.60)';
                c.font = '600 13px "Orbitron", sans-serif';
                drawTrackedText(c, p.edition, 360, by(0.97), 2.8, 'center');
                break;
            }

            // ── PAGE 2: EDITORIAL INTRO (Clean 3-Band Magazine Stack) ──────
            case 'editorial-intro': {
                const h1 = bh(0.36);
                drawMobilePhotoCard(c, p.hero, padX, topY, innerW, h1, '', p.heroFocusY, 20);

                const cardY = topY + h1 + gap;
                const cardH = bh(0.31);
                drawMobileGlassBlock(c, padX, cardY, innerW, cardH, 20);

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 360, cardY + 38, 3.0, 'center');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 360, cardY + cardH * 0.28, '800 46px "Orbitron", sans-serif', PR_CYAN, 'center');
                drawGlowScript(c, p.script, 360, cardY + cardH * 0.44, 64, PR_PINK, 'center');
                drawHairlineRule(c, 260, cardY + cardH * 0.51, 460, 'rgba(0, 242, 254, 0.40)');
                c.fillStyle = PR_TEXT;
                c.font = '400 24px "Inter", sans-serif';
                drawWrappedText(c, p.body, 360, cardY + cardH * 0.62, innerW - 72, 36, 'center');

                const bY = cardY + cardH + gap;
                const bH = Math.max(140, (topY + safeH) - bY);
                drawMobilePhotoCard(c, p.polaroid, padX, bY, innerW, bH, p.polaroidCaption, 0.35, 20);
                break;
            }

            // ── PAGE 3: CHIEF COORDINATOR SPOTLIGHT ────────────────────────
            case 'spotlight-editorial': {
                const archH = bh(0.38);
                const archW = Math.min(innerW - 60, archH * 0.86);
                const ax = (PORT_W - archW) / 2;
                const ay = topY;

                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.42)';
                c.shadowBlur = 32;
                const fg = c.createLinearGradient(ax, ay, ax + archW, ay + archH);
                fg.addColorStop(0, PR_CYAN);
                fg.addColorStop(0.55, PR_BLUE);
                fg.addColorStop(1, PR_PURPLE);
                c.fillStyle = fg;
                c.beginPath();
                c.moveTo(ax, ay + archW / 2);
                c.arc(ax + archW / 2, ay + archW / 2, archW / 2, Math.PI, 0, false);
                c.lineTo(ax + archW, ay + archH);
                c.lineTo(ax, ay + archH);
                c.closePath();
                c.fill();
                c.restore();

                c.save();
                const ix = ax + 6, iy = ay + 6, iw = archW - 12, ih = archH - 12;
                c.beginPath();
                c.moveTo(ix, iy + iw / 2);
                c.arc(ix + iw / 2, iy + iw / 2, iw / 2, Math.PI, 0, false);
                c.lineTo(ix + iw, iy + ih);
                c.lineTo(ix, iy + ih);
                c.closePath();
                c.clip();
                drawImageCover(c, p.portrait, ix, iy, iw, ih, 0.5, p.portraitFocusY);
                c.restore();

                const midY = ay + archH + gap;
                const midH = bh(0.31);
                drawMobileGlassBlock(c, padX, midY, innerW, midH, 20);
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 360, midY + 34, 3.0, 'center');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 360, midY + midH * 0.27, '900 46px "Orbitron", sans-serif', PR_CYAN, 'center');
                drawGlowScript(c, p.script, 360, midY + midH * 0.42, 60, PR_PINK, 'center');
                drawHairlineRule(c, 220, midY + midH * 0.49, 500, 'rgba(0, 242, 254, 0.45)');
                drawGlowOrbitron(c, p.name.toUpperCase(), 360, midY + midH * 0.59, '800 25px "Orbitron", sans-serif', '#ffffff', 'center', 1.4);
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '600 13.5px "Inter", sans-serif';
                drawTrackedText(c, p.role, 360, midY + midH * 0.68, 3.0, 'center');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 24.5px "Cormorant Garamond", serif';
                drawWrappedText(c, p.quote, 360, midY + midH * 0.79, innerW - 76, 33, 'center');

                const botY = midY + midH + gap;
                const botH = Math.max(130, (topY + safeH) - botY);
                drawMobilePhotoCard(c, p.polaroid, padX, botY, innerW, botH, p.polaroidCaption, 0.40, 20);
                break;
            }

            // ── PAGE 4: SPONSORSHIP & TREASURY (Structured Banner + 2+1 Grid)
            case 'trio-polaroid': {
                drawMobileHeader(c, 360, topY, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 44);
                const bannerY = topY + 148;
                const bannerH = bh(0.20);
                drawMobilePhotoCard(c, p.banner, padX, bannerY, innerW, bannerH, '', p.bannerFocusY, 18);

                const gridY = bannerY + bannerH + gap;
                const availH = (topY + safeH) - gridY;
                const rowH = (availH - gap) / 2;
                const colW = (innerW - 22) / 2;

                drawMobileMemberCard(c, p.people[0].src, padX, gridY, colW, rowH, p.people[0].name, p.people[0].role);
                drawMobileMemberCard(c, p.people[1].src, padX + colW + 22, gridY, colW, rowH, p.people[1].name, p.people[1].role);
                // Centered bottom member card matching exact width of top row cards
                drawMobileMemberCard(c, p.people[2].src, (PORT_W - colW * 1.18) / 2, gridY + rowH + gap, colW * 1.18, rowH, p.people[2].name, p.people[2].role);
                break;
            }

            // ── PAGE 5: FULL-BLEED MOODY NIGHT ─────────────────────────────
            case 'fullbleed-moody': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 14px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 360, by(0.06), 3.6, 'center');

                drawGlowOrbitron(c, p.title[0], 360, by(0.16), '900 88px "Orbitron", sans-serif', PR_CYAN, 'center');
                drawGlowOrbitron(c, p.title[1], 360, by(0.24), '900 88px "Orbitron", sans-serif', '#ffffff', 'center');
                drawGlowScript(c, p.script, 360, by(0.32), 98, PR_PINK, 'center');

                drawHairlineRule(c, 220, by(0.37), 500, 'rgba(0, 242, 254, 0.70)');
                c.fillStyle = 'rgba(219, 231, 255, 0.94)';
                c.font = 'italic 400 28px "Cormorant Garamond", serif';
                drawWrappedText(c, p.caption, 360, by(0.42), innerW - 60, 39, 'center');

                const pY = by(0.54);
                const pH = (topY + safeH) - pY;
                drawMobilePhotoCard(c, p.polaroid, padX, pY, innerW, pH, p.polaroidCaption, 0.35, 22);
                break;
            }

            // ── PAGE 6: PUBLICITY (Top Full-Bleed Torn + 2 Equal Cards) ────
            case 'dual-split-torn': {
                const startY = Math.max(topY, CH * 0.33);
                drawMobileHeader(c, 360, startY, `${p.numeral}  ·  ${p.kicker}`, p.title, p.script, 52);

                const colW = (innerW - 22) / 2;
                const cardsY = startY + 162;
                const maxCardsH = (topY + safeH) - cardsY - 90;
                const cardsH = clamp(maxCardsH, 260, 456);
                const extraY = Math.max(0, (maxCardsH - cardsH) * 0.38);
                drawMobileMemberCard(c, p.people[0].src, padX, cardsY + extraY, colW, cardsH, p.people[0].name, p.people[0].role);
                drawMobileMemberCard(c, p.people[1].src, padX + colW + 22, cardsY + extraY, colW, cardsH, p.people[1].name, p.people[1].role);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 23.5px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 360, cardsY + extraY + cardsH + 40, innerW - 60, 32, 'center');
                break;
            }

            // ── PAGE 7: MOMENTS IN MOTION (Clean Editorial Bento Grid) ─────
            case 'scrapbook-mosaic': {
                drawMobileHeader(c, 360, topY, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 42);

                const topPhotoY = topY + 148;
                const topPhotoH = bh(0.30);
                drawMobilePhotoCard(c, p.photoMain, padX, topPhotoY, innerW, topPhotoH, p.mainCaption, 0.34, 20);

                const rowY = topPhotoY + topPhotoH + gap;
                const rowH = Math.max(220, (topY + safeH) - rowY - 84);
                const colW = (innerW - 22) / 2;
                drawMobilePhotoCard(c, p.photoCutout, padX, rowY, colW, rowH, p.marginTag, 0.30, 18);
                drawMobilePhotoCard(c, p.photoSide, padX + colW + 22, rowY, colW, rowH, p.sideCaption, 0.34, 18);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 23px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 360, rowY + rowH + 34, innerW - 50, 31, 'center');
                break;
            }

            // ── PAGE 8: EVENTS COORDINATORS (Exact Symmetrical 2×2 Grid) ───
            case 'trio-editorial-strip': {
                drawMobileHeader(c, 360, topY, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 44);

                const gridY = topY + 154;
                const availH = (topY + safeH) - gridY;
                const rowH = clamp((availH - gap) / 2, 240, 480);
                const gridTop = gridY + Math.max(0, (availH - (rowH * 2 + gap)) * 0.45);
                const colW = (innerW - 22) / 2;

                drawMobileMemberCard(c, p.people[0].src, padX, gridTop, colW, rowH, p.people[0].name, p.people[0].role);
                drawMobileMemberCard(c, p.people[1].src, padX + colW + 22, gridTop, colW, rowH, p.people[1].name, p.people[1].role);
                drawMobileMemberCard(c, p.people[2].src, padX, gridTop + rowH + gap, colW, rowH, p.people[2].name, p.people[2].role);
                drawMobilePhotoCard(c, p.strip, padX + colW + 22, gridTop + rowH + gap, colW, rowH, 'events team', p.stripFocusY, 18);
                break;
            }

            // ── PAGE 9: WORLDS UNBOUND (Full-Bleed Top + 2-Col Gallery) ────
            case 'triptych-collage': {
                const startY = Math.max(topY, CH * 0.36);
                drawMobileHeader(c, 360, startY, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 46);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 24px "Cormorant Garamond", serif';
                drawWrappedText(c, p.body, 360, startY + 166, innerW - 56, 33, 'center');

                const galY = startY + 258;
                const galH = Math.max(200, (topY + safeH) - galY);
                const colW = (innerW - 22) / 2;
                drawMobilePhotoCard(c, p.strip, padX, galY, colW, galH, 'startup expo', 0.42, 18);
                drawMobilePhotoCard(c, p.polaroid, padX + colW + 22, galY, colW, galH, p.polaroidCaption, 0.34, 18);
                break;
            }

            // ── PAGE 10: WEB, DESIGN & MEDIA (Banner + Crisp 2+1 Neon Rings)
            case 'studio-grid': {
                drawMobileHeader(c, 360, topY, `SECTION ${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 32);

                const bannerY = topY + 144;
                const bannerH = bh(0.24);
                drawMobilePhotoCard(c, p.banner, padX, bannerY, innerW, bannerH, '', p.bannerFocusY, 18);

                const ringZoneY = bannerY + bannerH + gap;
                const ringZoneH = (topY + safeH) - ringZoneY - 52;
                const r = clamp(Math.round(Math.min(innerW * 0.16, ringZoneH * 0.18)), 64, 96);
                const row1Y = ringZoneY + r + 14;
                const row2Y = ringZoneY + ringZoneH * 0.72;

                const positions = [
                    { cx: 198, cy: row1Y },
                    { cx: 522, cy: row1Y },
                    { cx: 360, cy: row2Y }
                ];
                p.people.forEach((person, i) => {
                    const slot = positions[i];
                    drawNeonRingPortrait(c, person.src, slot.cx, slot.cy, r);
                    const ny = drawGlowWrappedName(c, person.name, slot.cx, slot.cy + r + 26, 260, 19, '700 15px "Orbitron", sans-serif');
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, slot.cx, ny + 5, 0.8, 'center');
                });

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 360, topY + safeH - 28, innerW - 60, 28, 'center');
                break;
            }

            // ── PAGE 11: HOSPITALITY & LOGISTICS (Balanced 2-Tier Grid) ────
            case 'hospitality-collage': {
                drawMobileHeader(c, 360, topY, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]} ${p.title[2]}`, p.script, 36);

                const colW = (innerW - 22) / 2;
                const gY = topY + 154;
                const gH = clamp(bh(0.28), 180, 360);
                drawMobilePhotoCard(c, p.groupTop, padX, gY, colW, gH, 'welcoming guests', 0.34, 18);
                drawMobilePhotoCard(c, p.groupBottom, padX + colW + 22, gY, colW, gH, 'quiet dedication', 0.34, 18);

                const cY = gY + gH + gap;
                const maxCH = (topY + safeH) - cY - 92;
                const cH = clamp(maxCH, 260, 468);
                const extraY = Math.max(0, (maxCH - cH) * 0.38);
                drawMobileMemberCard(c, p.people[0].src, padX, cY + extraY, colW, cH, p.people[0].name, p.people[0].role);
                drawMobileMemberCard(c, p.people[1].src, padX + colW + 22, cY + extraY, colW, cH, p.people[1].name, p.people[1].role);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22.5px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 360, cY + extraY + cH + 40, innerW - 56, 30, 'center');
                break;
            }

            // ── PAGE 12: CLOSING SAVE-THE-DATE CALENDAR COLLAGE ────────────
            case 'closing-calendar': {
                const colW = (innerW - 22) / 2;
                const pH = bh(0.22);
                drawMobilePhotoCard(c, p.photoLeft, padX, topY, colW, pH, 'unforgettable nights', 0.42, 18);
                drawMobilePhotoCard(c, p.photoRight, padX + colW + 22, topY, colW, pH, p.polaroidCaption, 0.44, 18);

                const headY = topY + pH + gap + 8;
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                drawTrackedText(c, p.kicker, 360, headY + 12, 3.0, 'center');
                drawGlowScript(c, p.script, 360, headY + 68, 78, PR_PINK, 'center');
                drawGlowOrbitron(c, p.title, 360, headY + 124, '900 50px "Orbitron", sans-serif', PR_CYAN, 'center', 2.8);

                const calY = headY + 162;
                const maxCalH = (topY + safeH) - calY - 126;
                const calH = clamp(maxCalH, 320, 470);
                const calW = innerW - 20;
                const calX = padX + 10;
                const shiftY = Math.max(0, (maxCalH - calH) * 0.38);
                const cTop = calY + shiftY;

                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.30)';
                c.shadowBlur = 30;
                roundRectPath(c, calX, cTop, calW, calH, 20);
                c.fillStyle = 'rgba(8, 6, 30, 0.90)';
                c.fill();
                c.strokeStyle = 'rgba(0, 242, 254, 0.48)';
                c.lineWidth = 1.6;
                c.stroke();
                c.restore();

                drawGlowOrbitron(c, FEST_CALENDAR_CONFIG.monthLabel.toUpperCase(), 360, cTop + 46, '700 20px "Orbitron", sans-serif', PR_CYAN, 'center', 3.4);
                drawHairlineRule(c, calX + 40, cTop + 74, calX + calW - 40, 'rgba(0, 242, 254, 0.28)');

                const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
                const gridLeft = calX + 54;
                const gridRight = calX + calW - 54;
                const colStep = (gridRight - gridLeft) / 6;

                c.fillStyle = 'rgba(219, 231, 255, 0.62)';
                c.font = '700 14px "Orbitron", sans-serif';
                c.textAlign = 'center';
                c.textBaseline = 'middle';
                days.forEach((d, idx) => c.fillText(d, gridLeft + idx * colStep, cTop + 108));

                const firstDay = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex, 1).getDay();
                const monOffset = (firstDay + 6) % 7;
                const daysInMonth = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex + 1, 0).getDate();
                const highlightSet = new Set(FEST_CALENDAR_CONFIG.highlightDays);
                const rowStep = clamp((calH - 160) / 4, 46, 68);

                for (let day = 1; day <= daysInMonth; day++) {
                    const pos = monOffset + (day - 1);
                    const row = Math.floor(pos / 7);
                    const col = pos % 7;
                    const dx = gridLeft + col * colStep;
                    const dy = cTop + 154 + row * rowStep;

                    if (highlightSet.has(day)) {
                        c.save();
                        const hg = c.createLinearGradient(dx - 20, dy - 20, dx + 20, dy + 20);
                        hg.addColorStop(0, PR_CYAN);
                        hg.addColorStop(0.55, PR_BLUE);
                        hg.addColorStop(1, PR_PURPLE);
                        c.fillStyle = hg;
                        c.shadowColor = 'rgba(0, 242, 254, 0.80)';
                        c.shadowBlur = 18;
                        c.beginPath();
                        c.arc(dx, dy, 23, 0, Math.PI * 2);
                        c.fill();
                        c.fillStyle = '#050414';
                        c.font = '800 16.5px "Orbitron", sans-serif';
                        c.fillText(String(day), dx, dy + 0.5);
                        c.restore();
                    } else {
                        c.fillStyle = PR_TEXT;
                        c.font = '500 17.5px "Inter", sans-serif';
                        c.fillText(String(day), dx, dy + 0.5);
                    }
                }

                const footY = cTop + calH + 38;
                drawGlowOrbitron(c, FEST_CALENDAR_CONFIG.dateRangeText, 360, footY, '700 18px "Orbitron", sans-serif', '#ffffff', 'center', 2.8);
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 24.5px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(FEST_CALENDAR_CONFIG.tagline, 360, footY + 38);
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '600 13px "Orbitron", sans-serif';
                drawTrackedText(c, FEST_CALENDAR_CONFIG.venueText, 360, footY + 72, 2.8, 'center');
                break;
            }
        }

        c.restore();

        // Compact top-right folio label on mobile
        c.save();
        c.fillStyle = 'rgba(219, 231, 255, 0.62)';
        c.font = '600 10px "Orbitron", sans-serif';
        c.textBaseline = 'middle';
        drawTrackedText(c, `${String(p.id).padStart(2, '0')} / ${TOTAL_PAGES}`, W - 18, 28, 1.8, 'right');
        c.restore();
    }

    /* ======================================================================
       7B. 12 FULL-PAGE MULTIVERSE EDITORIAL LAYOUTS (Landscape / Desktop)
       ====================================================================== */
    function renderPageContent(c, p, W, H) {
        if (W / H < 1.05) {
            renderPortraitPageContent(c, p, W, H);
            return;
        }
        applyCosmicBase(c, W, H, p.id);

        const scale = Math.min(W / ART_W, H / ART_H);
        const ox = (W - ART_W * scale) * 0.5;
        const oy = (H - ART_H * scale) * 0.5;
        const gx = (x) => ox + x * scale;

        // Full-bleed edge background accents per layout
        switch (p.layout) {
            case 'cover': {
                c.fillStyle = 'rgba(139, 92, 246, 0.08)';
                c.fillRect(W * 0.46, 0, W * 0.54, H);
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.28)', 18);
                drawOuterBorder(c, W, H, 'rgba(176, 38, 255, 0.20)', 26);
                break;
            }
            case 'editorial-intro': {
                c.fillStyle = 'rgba(0, 102, 255, 0.09)';
                c.fillRect(0, 0, gx(560), H);
                break;
            }
            case 'spotlight-editorial': {
                c.fillStyle = 'rgba(176, 38, 255, 0.08)';
                c.fillRect(gx(440), 0, W - gx(440), H);
                break;
            }
            case 'trio-polaroid': {
                c.fillStyle = 'rgba(0, 242, 254, 0.05)';
                c.fillRect(0, 0, W, H * 0.46);
                break;
            }
            case 'fullbleed-moody': {
                drawImageCover(c, p.hero, 0, 0, W, H, 0.5, p.heroFocusY);
                const g = c.createLinearGradient(0, 0, W, H);
                g.addColorStop(0, 'rgba(5, 4, 20, 0.86)');
                g.addColorStop(0.45, 'rgba(24, 11, 56, 0.42)');
                g.addColorStop(1, 'rgba(8, 6, 30, 0.86)');
                c.fillStyle = g;
                c.fillRect(0, 0, W, H);
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.34)', 22);
                break;
            }
            case 'dual-split-torn': {
                drawTornPhoto(c, p.hero, 0, 0, W, Math.max(210, H * 0.44), { bottom: true }, 61, {
                    border: 0,
                    focusY: p.heroFocusY,
                    shadow: true,
                    amp: 11
                });
                const tv = c.createLinearGradient(0, 0, 0, 120);
                tv.addColorStop(0, 'rgba(5, 4, 20, 0.72)');
                tv.addColorStop(1, 'rgba(5, 4, 20, 0)');
                c.fillStyle = tv;
                c.fillRect(0, 0, W, 120);
                break;
            }
            case 'scrapbook-mosaic': {
                c.fillStyle = 'rgba(207, 58, 214, 0.07)';
                c.fillRect(W * 0.58, 0, W * 0.42, H);
                break;
            }
            case 'trio-editorial-strip': {
                c.fillStyle = 'rgba(0, 102, 255, 0.08)';
                c.fillRect(0, H * 0.64, W, H * 0.36);
                break;
            }
            case 'triptych-collage': {
                drawImageCover(c, p.hero, gx(470), 0, W - gx(470), H * 0.66, 0.5, 0.36);
                const ov = c.createLinearGradient(gx(470), 0, gx(620), 0);
                ov.addColorStop(0, 'rgba(13, 8, 38, 0.85)');
                ov.addColorStop(1, 'rgba(13, 8, 38, 0)');
                c.fillStyle = ov;
                c.fillRect(gx(470), 0, 160 * scale, H * 0.66);
                break;
            }
            case 'studio-grid': {
                c.fillStyle = 'rgba(0, 242, 254, 0.05)';
                c.fillRect(0, 0, W, H * 0.26);
                break;
            }
            case 'hospitality-collage': {
                c.fillStyle = 'rgba(139, 92, 246, 0.09)';
                c.fillRect(0, 0, W, H * 0.48);
                break;
            }
            case 'closing-calendar': {
                c.fillStyle = 'rgba(0, 102, 255, 0.08)';
                c.fillRect(0, 0, W * 0.48, H);
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.28)', 20);
                break;
            }
        }

        // Artboard content (1280×760 scaled cleanly into full viewport)
        c.save();
        c.translate(ox, oy);
        c.scale(scale, scale);

        switch (p.layout) {

            // PAGE 1 — COVER
            case 'cover': {
                // Pill badge matching .srijan-team-pill
                c.save();
                c.fillStyle = 'rgba(0, 242, 254, 0.10)';
                c.strokeStyle = 'rgba(0, 242, 254, 0.42)';
                c.lineWidth = 1.2;
                roundRectPath(c, 78, 106, 372, 32, 16);
                c.fill();
                c.stroke();
                c.restore();

                c.fillStyle = PR_CYAN;
                c.font = '700 10.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, p.kicker, 264, 122, 1.8, 'center');

                drawGlowOrbitron(c, p.title, 74, 286, '900 66px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 92, 386, 120, PR_PINK, 'left');

                drawHairlineRule(c, 78, 462, 380, 'rgba(0, 242, 254, 0.45)');

                c.fillStyle = PR_TEXT;
                c.font = '600 11.5px "Inter", sans-serif';
                drawTrackedText(c, p.subtitle, 78, 506, 3.2, 'left');

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 22px "Cormorant Garamond", serif';
                c.textAlign = 'left';
                c.fillText(p.tagline, 78, 558);

                c.fillStyle = 'rgba(219, 231, 255, 0.56)';
                c.font = '600 10.5px "Orbitron", sans-serif';
                drawTrackedText(c, p.edition, 78, 668, 2.6, 'left');

                drawFramedPhoto(c, p.hero, 610, 78, 590, 604, p.heroFocusY, 18);
                break;
            }

            // PAGE 2 — EDITORIAL INTRO
            case 'editorial-intro': {
                drawFramedPhoto(c, p.hero, 82, 76, 442, 596, p.heroFocusY, 18);

                c.fillStyle = 'rgba(0, 242, 254, 0.10)';
                c.font = '900 156px "Orbitron", sans-serif';
                c.textAlign = 'right';
                c.textBaseline = 'top';
                c.fillText(p.numeral, 1212, 38);

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, p.kicker, 646, 146, 3.0, 'left');

                drawGlowOrbitron(c, p.title[0], 642, 224, '800 56px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 642, 288, '800 56px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 656, 358, 56, PR_PINK, 'left');

                drawHairlineRule(c, 646, 392, 790, 'rgba(139, 92, 246, 0.65)');

                c.fillStyle = PR_TEXT;
                c.font = '400 20.5px "Inter", sans-serif';
                drawWrappedText(c, p.body, 646, 434, 470, 31, 'left');

                drawPolaroid(c, p.polaroid, 874, 598, 286, 176, -3.5, p.polaroidCaption, {
                    pad: 10,
                    chin: 42,
                    focusY: 0.35,
                    tapeAngle: 7
                });

                c.save();
                c.fillStyle = PR_CYAN_SOFT;
                c.shadowColor = 'rgba(0, 242, 254, 0.5)';
                c.shadowBlur = 10;
                c.font = '400 34px "Caveat", cursive';
                c.translate(1090, 560);
                c.rotate(0.08);
                c.fillText('forever grateful', 0, 0);
                c.restore();
                break;
            }

            // PAGE 3 — CHIEF COORDINATOR SPOTLIGHT
            case 'spotlight-editorial': {
                // Arched glowing neon frame
                const ax = 128, ay = 82, aw = 430, ah = 590;
                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.42)';
                c.shadowBlur = 32;
                const fg = c.createLinearGradient(ax, ay, ax + aw, ay + ah);
                fg.addColorStop(0, PR_CYAN);
                fg.addColorStop(0.55, PR_BLUE);
                fg.addColorStop(1, PR_PURPLE);
                c.fillStyle = fg;
                c.beginPath();
                c.moveTo(ax, ay + aw / 2);
                c.arc(ax + aw / 2, ay + aw / 2, aw / 2, Math.PI, 0, false);
                c.lineTo(ax + aw, ay + ah);
                c.lineTo(ax, ay + ah);
                c.closePath();
                c.fill();
                c.restore();

                c.save();
                const inPad = 6;
                const ix = ax + inPad, iy = ay + inPad, iw = aw - inPad * 2, ih = ah - inPad * 2;
                c.beginPath();
                c.moveTo(ix, iy + iw / 2);
                c.arc(ix + iw / 2, iy + iw / 2, iw / 2, Math.PI, 0, false);
                c.lineTo(ix + iw, iy + ih);
                c.lineTo(ix, iy + ih);
                c.closePath();
                c.clip();
                drawImageCover(c, p.portrait, ix, iy, iw, ih, 0.5, p.portraitFocusY);
                c.restore();

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 652, 118, 3.0, 'left');

                drawGlowOrbitron(c, p.title[0], 646, 206, '900 62px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 646, 276, '900 62px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 658, 344, 62, PR_PINK, 'left');

                drawHairlineRule(c, 650, 382, 890, 'rgba(0, 242, 254, 0.45)');
                drawGlowOrbitron(c, p.name.toUpperCase(), 650, 424, '800 22px "Orbitron", sans-serif', '#ffffff', 'left', 1.4);
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '600 11px "Inter", sans-serif';
                drawTrackedText(c, p.role, 650, 456, 3.0, 'left');

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 22.5px "Cormorant Garamond", serif';
                drawWrappedText(c, p.quote, 650, 506, 340, 32, 'left');

                drawPolaroid(c, p.polaroid, 1080, 536, 240, 166, 3.8, p.polaroidCaption, {
                    pad: 10,
                    chin: 40,
                    focusY: 0.40,
                    tapeAngle: -10
                });
                break;
            }

            // PAGE 4 — SPONSORSHIP & TREASURY TRIO
            case 'trio-polaroid': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 76, 86, 2.8, 'left');

                drawGlowOrbitron(c, p.title[0], 72, 158, '800 46px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 72, 214, '800 46px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 78, 282, 54, PR_PINK, 'left');

                drawTornPhoto(c, p.banner, 520, 48, 690, 266, { left: true, bottom: true }, 44, {
                    border: 5,
                    focusY: p.bannerFocusY,
                    shadow: true,
                    amp: 7
                });

                const slots = [
                    { cx: 268, cy: 520, w: 236, h: 254 },
                    { cx: 640, cy: 500, w: 244, h: 262 },
                    { cx: 1012, cy: 522, w: 236, h: 254 }
                ];
                p.people.forEach((person, i) => {
                    const slot = slots[i];
                    drawPolaroid(c, person.src, slot.cx, slot.cy, slot.w, slot.h, person.tilt, '', {
                        pad: 9,
                        chin: 58,
                        focusY: 0.22,
                        tape: true,
                        tapeAngle: i === 1 ? 6 : -8
                    });
                    c.save();
                    c.translate(slot.cx, slot.cy);
                    c.rotate((person.tilt * Math.PI) / 180);
                    const fullH = slot.h + 9 + 58;
                    drawGlowOrbitron(c, person.name.toUpperCase(), 0, fullH / 2 - 35, '700 12px "Orbitron", sans-serif', PR_CYAN, 'center', 0.8);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 10.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, 0, fullH / 2 - 15, 0.8, 'center');
                    c.restore();
                });

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 19.5px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.note, ART_W / 2, 718);
                break;
            }

            // PAGE 5 — FULL-BLEED MOODY NIGHT
            case 'fullbleed-moody': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 86, 128, 3.4, 'left');

                drawGlowOrbitron(c, p.title[0], 80, 260, '900 84px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 80, 354, '900 84px "Orbitron", sans-serif', '#ffffff', 'left');
                drawGlowScript(c, p.script, 92, 444, 86, PR_PINK, 'left');

                drawHairlineRule(c, 86, 508, 220, 'rgba(0, 242, 254, 0.68)');
                c.fillStyle = 'rgba(219, 231, 255, 0.92)';
                c.font = 'italic 400 24px "Cormorant Garamond", serif';
                drawWrappedText(c, p.caption, 86, 550, 460, 34, 'left');

                drawPolaroid(c, p.polaroid, 960, 444, 380, 258, 4.0, p.polaroidCaption, {
                    pad: 11,
                    chin: 46,
                    focusY: 0.35,
                    tape: true,
                    tapeAngle: -7
                });
                break;
            }

            // PAGE 6 — PUBLICITY TORN-EDGE SPLIT
            case 'dual-split-torn': {
                c.fillStyle = PR_CYAN;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, ART_W / 2, 48, 3.2, 'center');

                drawGlowOrbitron(c, p.title, 80, 456, '900 54px "Orbitron", sans-serif', PR_CYAN, 'left', 4.0);
                drawGlowScript(c, p.script, 84, 518, 54, PR_PINK, 'left');

                drawHairlineRule(c, 82, 556, 210, 'rgba(139, 92, 246, 0.65)');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 21px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 82, 594, 330, 30, 'left');

                const cards = [
                    { x: 520, y: 376, w: 300, h: 274 },
                    { x: 874, y: 376, w: 300, h: 274 }
                ];
                p.people.forEach((person, i) => {
                    const box = cards[i];
                    drawFramedPhoto(c, person.src, box.x, box.y, box.w, box.h, 0.22, 16);
                    drawGlowOrbitron(c, person.name.toUpperCase(), box.x + box.w / 2, box.y + box.h + 34, '700 13px "Orbitron", sans-serif', PR_CYAN, 'center', 0.8);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 11px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, box.y + box.h + 56, 0.9, 'center');
                });
                break;
            }

            // PAGE 7 — EVENTS SCRAPBOOK MOSAIC
            case 'scrapbook-mosaic': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 76, 98, 3.0, 'left');

                drawGlowOrbitron(c, p.title[0], 72, 174, '900 50px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 72, 232, '900 50px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 78, 296, 52, PR_PINK, 'left');

                c.save();
                c.fillStyle = PR_CYAN_SOFT;
                c.shadowColor = 'rgba(0, 242, 254, 0.6)';
                c.shadowBlur = 14;
                c.font = '600 48px "Caveat", cursive';
                c.translate(84, 536);
                c.rotate(-0.07);
                c.fillText(p.marginTag, 0, 0);
                c.restore();

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 20.5px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 82, 588, 290, 29, 'left');

                drawPolaroid(c, p.photoMain, 616, 266, 360, 240, -3.4, p.mainCaption, {
                    pad: 10,
                    chin: 44,
                    focusY: 0.34,
                    tapeAngle: 9
                });
                drawTornPhoto(c, p.photoCutout, 888, 86, 300, 412, { left: true, bottom: true, top: true, right: true }, 77, {
                    border: 5,
                    focusY: 0.32,
                    shadow: true,
                    amp: 6
                });
                drawPolaroid(c, p.photoSide, 760, 542, 340, 224, 3.0, p.sideCaption, {
                    pad: 10,
                    chin: 42,
                    focusY: 0.35,
                    tapeAngle: -8
                });
                break;
            }

            // PAGE 8 — EVENTS COORDINATORS TRIO
            case 'trio-editorial-strip': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 76, 86, 3.0, 'left');

                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 72, 152, '800 46px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 1200, 150, 54, PR_PINK, 'right');

                const cols = [
                    { x: 78, y: 204, w: 224, h: 274 },
                    { x: 344, y: 184, w: 224, h: 274 },
                    { x: 610, y: 204, w: 224, h: 274 }
                ];
                p.people.forEach((person, i) => {
                    const box = cols[i];
                    drawFramedPhoto(c, person.src, box.x, box.y, box.w, box.h, 0.22, 16);
                    drawGlowOrbitron(c, person.name.toUpperCase(), box.x + box.w / 2, box.y + box.h + 32, '700 11.5px "Orbitron", sans-serif', PR_CYAN, 'center', 0.6);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 10.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, box.y + box.h + 52, 0.8, 'center');
                });

                drawTornPhoto(c, p.strip, 888, 250, 326, 408, { top: true, bottom: true, left: true }, 88, {
                    border: 5,
                    focusY: p.stripFocusY,
                    shadow: true,
                    amp: 6
                });
                break;
            }

            // PAGE 9 — WORLDS UNBOUND TRIPTYCH
            case 'triptych-collage': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 10.5px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 72, 108, 2.4, 'left');

                drawGlowOrbitron(c, p.title[0], 68, 200, '900 54px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 68, 264, '900 54px "Orbitron", sans-serif', '#ffffff', 'left');
                drawGlowScript(c, p.script, 74, 336, 54, PR_PINK, 'left');

                drawHairlineRule(c, 72, 380, 188, 'rgba(0, 242, 254, 0.55)');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 21px "Cormorant Garamond", serif';
                drawWrappedText(c, p.body, 72, 420, 344, 30, 'left');

                drawTornPhoto(c, p.strip, 72, 540, 560, 176, { right: true, top: true, bottom: true }, 91, {
                    border: 5,
                    focusY: 0.42,
                    shadow: true,
                    amp: 7
                });

                drawPolaroid(c, p.polaroid, 870, 542, 306, 204, 4.2, p.polaroidCaption, {
                    pad: 10,
                    chin: 42,
                    focusY: 0.35,
                    tapeAngle: -9
                });
                break;
            }

            // PAGE 10 — WEB, DESIGN & MEDIA STUDIO (Conic Neon Rings!)
            case 'studio-grid': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 10.5px "Orbitron", sans-serif';
                drawTrackedText(c, `SECTION ${p.numeral}  ·  ${p.kicker}`, 76, 62, 2.6, 'left');

                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 72, 128, '800 38px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 1200, 128, 52, PR_PINK, 'right');

                drawFramedPhoto(c, p.banner, 86, 238, 492, 376, p.bannerFocusY, 18);

                p.people.forEach((person, i) => {
                    const slot = i < 2 ? { cx: 760 + i * 270, cy: 290 } : { cx: 895, cy: 556 };
                    const r = 74;
                    drawNeonRingPortrait(c, person.src, slot.cx, slot.cy, r);
                    drawGlowOrbitron(c, person.name.toUpperCase(), slot.cx, slot.cy + r + 32, '700 12px "Orbitron", sans-serif', PR_CYAN, 'center', 0.8);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 10.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, slot.cx, slot.cy + r + 52, 0.9, 'center');
                });

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 19.5px "Cormorant Garamond", serif';
                c.textAlign = 'left';
                c.fillText(p.note, 76, 668);
                break;
            }

            // PAGE 11 — HOSPITALITY & LOGISTICS
            case 'hospitality-collage': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 76, 76, 2.8, 'left');

                drawGlowOrbitron(c, p.title[0], 72, 146, '900 46px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 72, 202, '900 46px "Orbitron", sans-serif', '#ffffff', 'left');
                drawGlowOrbitron(c, p.title[2], 72, 258, '900 46px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 76, 326, 52, PR_PINK, 'left');

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 20px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 76, 404, 390, 29, 'left');

                drawPolaroid(c, p.groupTop, 740, 206, 286, 186, -3.4, 'welcoming every guest', {
                    pad: 9,
                    chin: 38,
                    focusY: 0.35,
                    tapeAngle: 7
                });
                drawPolaroid(c, p.groupBottom, 1020, 224, 272, 178, 3.8, 'quiet dedication', {
                    pad: 9,
                    chin: 38,
                    focusY: 0.35,
                    tapeAngle: -8
                });

                const hCards = [
                    { x: 520, y: 404, w: 280, h: 256 },
                    { x: 860, y: 404, w: 280, h: 256 }
                ];
                p.people.forEach((person, i) => {
                    const box = hCards[i];
                    drawTornPhoto(c, person.src, box.x, box.y, box.w, box.h, { top: i === 0, bottom: true }, 110 + i * 7, {
                        border: 5,
                        focusY: 0.22,
                        shadow: true,
                        amp: 5
                    });
                    drawGlowOrbitron(c, person.name.toUpperCase(), box.x + box.w / 2, box.y + box.h + 32, '700 11.5px "Orbitron", sans-serif', PR_CYAN, 'center', 0.6);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 10.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, box.y + box.h + 52, 0.9, 'center');
                });
                break;
            }

            // PAGE 12 — CLOSING SAVE-THE-DATE CALENDAR COLLAGE
            case 'closing-calendar': {
                drawPolaroid(c, p.photoLeft, 282, 260, 322, 214, -4.5, 'unforgettable nights', {
                    pad: 10,
                    chin: 40,
                    focusY: 0.42,
                    tapeAngle: 6
                });
                drawPolaroid(c, p.photoRight, 384, 514, 322, 214, 3.8, p.polaroidCaption, {
                    pad: 10,
                    chin: 40,
                    focusY: 0.45,
                    tapeAngle: -8
                });

                const rcx = 928;
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 11px "Orbitron", sans-serif';
                drawTrackedText(c, p.kicker, rcx, 96, 3.0, 'center');

                drawGlowScript(c, p.script, rcx, 166, 80, PR_PINK, 'center');
                drawGlowOrbitron(c, p.title, rcx, 236, '900 46px "Orbitron", sans-serif', PR_CYAN, 'center', 3.2);

                // Cosmic glass calendar card
                const calX = 688, calY = 278, calW = 480, calH = 312;
                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.28)';
                c.shadowBlur = 28;
                roundRectPath(c, calX, calY, calW, calH, 16);
                c.fillStyle = 'rgba(8, 6, 30, 0.88)';
                c.fill();
                c.strokeStyle = 'rgba(0, 242, 254, 0.45)';
                c.lineWidth = 1.4;
                c.stroke();
                c.restore();

                drawGlowOrbitron(c, FEST_CALENDAR_CONFIG.monthLabel.toUpperCase(), rcx, calY + 38, '700 15px "Orbitron", sans-serif', PR_CYAN, 'center', 3.4);
                drawHairlineRule(c, calX + 34, calY + 60, calX + calW - 34, 'rgba(0, 242, 254, 0.28)');

                const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
                const gridLeft = calX + 46;
                const gridRight = calX + calW - 46;
                const colStep = (gridRight - gridLeft) / 6;

                c.fillStyle = 'rgba(219, 231, 255, 0.56)';
                c.font = '700 10.5px "Orbitron", sans-serif';
                c.textAlign = 'center';
                c.textBaseline = 'middle';
                days.forEach((d, idx) => c.fillText(d, gridLeft + idx * colStep, calY + 86));

                const firstDay = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex, 1).getDay();
                const monOffset = (firstDay + 6) % 7;
                const daysInMonth = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex + 1, 0).getDate();
                const highlightSet = new Set(FEST_CALENDAR_CONFIG.highlightDays);

                for (let day = 1; day <= daysInMonth; day++) {
                    const pos = monOffset + (day - 1);
                    const row = Math.floor(pos / 7);
                    const col = pos % 7;
                    const dx = gridLeft + col * colStep;
                    const dy = calY + 126 + row * 44;

                    if (highlightSet.has(day)) {
                        c.save();
                        const hg = c.createLinearGradient(dx - 16, dy - 16, dx + 16, dy + 16);
                        hg.addColorStop(0, PR_CYAN);
                        hg.addColorStop(0.55, PR_BLUE);
                        hg.addColorStop(1, PR_PURPLE);
                        c.fillStyle = hg;
                        c.shadowColor = 'rgba(0, 242, 254, 0.75)';
                        c.shadowBlur = 16;
                        c.beginPath();
                        c.arc(dx, dy, 17, 0, Math.PI * 2);
                        c.fill();
                        c.fillStyle = '#050414';
                        c.font = '800 12.5px "Orbitron", sans-serif';
                        c.fillText(String(day), dx, dy + 0.5);
                        c.restore();
                    } else {
                        c.fillStyle = PR_TEXT;
                        c.font = '500 13px "Inter", sans-serif';
                        c.fillText(String(day), dx, dy + 0.5);
                    }
                }

                drawGlowOrbitron(c, FEST_CALENDAR_CONFIG.dateRangeText, rcx, 628, '700 13px "Orbitron", sans-serif', '#ffffff', 'center', 2.8);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 19.5px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(FEST_CALENDAR_CONFIG.tagline, rcx, 666);

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '600 10.5px "Orbitron", sans-serif';
                drawTrackedText(c, FEST_CALENDAR_CONFIG.venueText, rcx, 704, 2.8, 'center');
                break;
            }
        }

        c.restore();

        // Top-right folio label
        c.save();
        c.fillStyle = 'rgba(219, 231, 255, 0.52)';
        c.font = '600 10px "Orbitron", sans-serif';
        c.textBaseline = 'middle';
        drawTrackedText(c, `${String(p.id).padStart(2, '0')}  ·  IIT BHUBANESWAR`, W - 32, 32, 2.2, 'right');
        c.restore();
    }

    /* ======================================================================
       8. HIGH-DPI PAGE BUFFER CACHE
       ====================================================================== */
    function getPageCanvas(idx, forceRedraw = false) {
        if (idx < 0 || idx >= TOTAL_PAGES) return null;
        let off = pageCache.get(idx);
        const tw = Math.round(vw * dpr);
        const th = Math.round(vh * dpr);

        if (!off || off.width !== tw || off.height !== th) {
            off = document.createElement('canvas');
            off.width = tw;
            off.height = th;
            pageCache.set(idx, off);
            forceRedraw = true;
        }

        if (forceRedraw || pageDirty.has(idx)) {
            pageDirty.delete(idx);
            const octx = off.getContext('2d');
            octx.setTransform(dpr, 0, 0, dpr, 0, 0);
            octx.clearRect(0, 0, vw, vh);
            renderPageContent(octx, MEMORIES_PAGES[idx], vw, vh);
        }

        return off;
    }

    /* ======================================================================
       9. FULL-SCREEN 3D FLEXIBLE PAPER-CURL ENGINE (Cosmic Satin Stock)
       ====================================================================== */
    function resizeCanvas() {
        vw = window.innerWidth;
        vh = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        pageCache.forEach((_, idx) => pageDirty.add(idx));
        renderFrame();
    }

    function drawStaticSpineAndSheen(c, pageIdx) {
        const strength = pageIdx === 0 ? 0.35 : 0.48;
        const spine = c.createLinearGradient(0, 0, 56, 0);
        spine.addColorStop(0, `rgba(0, 0, 0, ${strength})`);
        spine.addColorStop(0.28, `rgba(176, 38, 255, ${0.10})`);
        spine.addColorStop(0.65, 'rgba(0, 242, 254, 0.04)');
        spine.addColorStop(1, 'rgba(0, 0, 0, 0)');
        c.fillStyle = spine;
        c.fillRect(0, 0, 56, vh);

        const sheen = c.createLinearGradient(0, 0, vw, vh * 0.85);
        sheen.addColorStop(0, 'rgba(0, 242, 254, 0.04)');
        sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
        sheen.addColorStop(0.58, 'rgba(176, 38, 255, 0.035)');
        sheen.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
        c.fillStyle = sheen;
        c.fillRect(0, 0, vw, vh);
    }

    function projectPoint(x, y, z) {
        const zCam = Math.max(vw, vh) * 1.95;
        const k = zCam / Math.max(240, zCam - z);
        return {
            x: vw * 0.5 + (x - vw * 0.5) * k,
            y: vh * 0.5 + (y - vh * 0.5) * k
        };
    }

    function drawFlexiblePaperCurl(frontCanvas, underCanvas, p, tiltRad) {
        const cp = clamp(p, 0, 1);

        // 1. Underlying full-viewport page
        ctx.drawImage(underCanvas, 0, 0, vw, vh);
        drawStaticSpineAndSheen(ctx, turnUnderIdx);

        const sheetAlpha = cp > 0.88 ? clamp((1 - cp) / 0.12, 0, 1) : 1;
        const R = vw * (0.036 + 0.058 * Math.sin(Math.PI * cp));
        const arcLen = Math.PI * R;
        const f = lerp(vw, -vw * 0.04, cp);
        const clampedTilt = clamp(tiltRad * Math.sin(Math.PI * cp), -0.075, 0.075);

        // 2. Dynamic deep crease shadow cast onto underlying page
        ctx.save();
        ctx.translate(vw * 0.5, vh * 0.5);
        ctx.rotate(clampedTilt);
        ctx.translate(-vw * 0.5, -vh * 0.5);

        const shadowW = Math.max(40, R * 1.85);
        const shadowStrength = 0.68 * Math.sin(Math.PI * clamp(cp * 1.05, 0, 1));
        const creaseGrad = ctx.createLinearGradient(f - 6, 0, f + shadowW, 0);
        creaseGrad.addColorStop(0, `rgba(2, 1, 10, ${shadowStrength})`);
        creaseGrad.addColorStop(0.28, `rgba(8, 5, 28, ${shadowStrength * 0.68})`);
        creaseGrad.addColorStop(0.65, `rgba(24, 11, 56, ${shadowStrength * 0.28})`);
        creaseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = creaseGrad;
        ctx.fillRect(f - 10, -220, shadowW + 16, vh + 440);
        ctx.restore();

        // 3. Turning sheet
        ctx.save();
        ctx.globalAlpha = sheetAlpha;

        const flatEnd = clamp(f, 0, vw);
        if (flatEnd > 0.5) {
            ctx.save();
            const dy = Math.tan(clampedTilt) * (vh * 0.5);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(clamp(f - dy, 0, vw), 0);
            ctx.lineTo(clamp(f + dy, 0, vw), vh);
            ctx.lineTo(0, vh);
            ctx.closePath();
            ctx.clip();

            ctx.drawImage(frontCanvas, 0, 0, vw, vh);
            drawStaticSpineAndSheen(ctx, turnFrontIdx);

            const bendShadeW = Math.min(flatEnd, R * 0.9 + 30);
            const bendShade = ctx.createLinearGradient(flatEnd - bendShadeW, 0, flatEnd, 0);
            bendShade.addColorStop(0, 'rgba(4, 2, 16, 0)');
            bendShade.addColorStop(1, `rgba(4, 2, 16, ${0.32 * Math.sin(Math.PI * cp)})`);
            ctx.fillStyle = bendShade;
            ctx.fillRect(flatEnd - bendShadeW, 0, bendShadeW + 2, vh);
            ctx.restore();
        }

        // Lifted curl slices tilted smoothly around crease line
        ctx.save();
        ctx.translate(f, vh * 0.5);
        ctx.rotate(clampedTilt);
        ctx.translate(-f, -vh * 0.5);

        const srcW = frontCanvas.width;
        const srcH = frontCanvas.height;
        const scaleX = srcW / vw;

        // 4. Zone 3: Raised dark cosmic satin backside flap + mirrored holographic show-through
        const flapStartS = Math.max(0, f + arcLen);
        if (flapStartS < vw - 0.5 && cp > 0.04) {
            const zFlap = 2 * R;
            const sLen = vw - flapStartS;
            const pNearTop = projectPoint(f, 0, zFlap);
            const pNearBot = projectPoint(f, vh, zFlap);
            const pFarTop = projectPoint(f - sLen, 0, zFlap);
            const pFarBot = projectPoint(f - sLen, vh, zFlap);
            const flapH = pFarBot.y - pFarTop.y;
            const flapW = pNearTop.x - pFarTop.x;

            if (flapW > 0.5) {
                ctx.save();
                const fsGrad = ctx.createLinearGradient(pNearTop.x, 0, pFarTop.x - 60, 0);
                fsGrad.addColorStop(0, `rgba(2, 1, 10, ${0.55 * Math.sin(Math.PI * cp)})`);
                fsGrad.addColorStop(0.55, `rgba(10, 6, 30, ${0.28 * Math.sin(Math.PI * cp)})`);
                fsGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = fsGrad;
                ctx.fillRect(pFarTop.x - 60, pFarTop.y - 40, flapW + 66, flapH + 80);
                ctx.restore();

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(pFarTop.x, pFarTop.y);
                ctx.lineTo(pNearTop.x + 1, pNearTop.y);
                ctx.lineTo(pNearBot.x + 1, pNearBot.y);
                ctx.lineTo(pFarBot.x, pFarBot.y);
                ctx.closePath();
                ctx.clip();

                const revGrad = ctx.createLinearGradient(pFarTop.x, 0, pNearTop.x, 0);
                revGrad.addColorStop(0, '#0a0720');
                revGrad.addColorStop(0.45, '#171038');
                revGrad.addColorStop(0.85, '#100a2c');
                revGrad.addColorStop(1, '#070417');
                ctx.fillStyle = revGrad;
                ctx.fillRect(pFarTop.x, pFarTop.y, flapW + 2, flapH);

                // Subtle holographic mirrored bleed-through
                ctx.save();
                ctx.globalAlpha = 0.14 * sheetAlpha;
                ctx.translate(pNearTop.x, pFarTop.y);
                ctx.scale(-1, 1);
                const sxFlap = clamp(flapStartS * scaleX, 0, srcW - 1);
                const swFlap = clamp(sLen * scaleX, 0.5, srcW - sxFlap);
                ctx.drawImage(frontCanvas, sxFlap, 0, swFlap, srcH, 0, 0, flapW, flapH);
                ctx.restore();

                // Glossy cyan-purple sheen across reverse flap
                const backGloss = ctx.createLinearGradient(pFarTop.x, pFarTop.y, pNearTop.x, pNearBot.y);
                backGloss.addColorStop(0, 'rgba(0, 242, 254, 0.12)');
                backGloss.addColorStop(0.5, 'rgba(176, 38, 255, 0.04)');
                backGloss.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
                ctx.fillStyle = backGloss;
                ctx.fillRect(pFarTop.x, pFarTop.y, flapW + 2, flapH);

                // Luminous outer paper lip edge
                ctx.strokeStyle = 'rgba(0, 242, 254, 0.58)';
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(pFarTop.x + 0.7, pFarTop.y);
                ctx.lineTo(pFarBot.x + 0.7, pFarBot.y);
                ctx.stroke();
                ctx.restore();
            }
        }

        // 5. Zone 2a: Ascending FRONT curved cylinder half (θ: 0 → π/2)
        const FRONT_STEPS = 38;
        const frontStartS = Math.max(0, f);
        const frontEndS = Math.min(vw, f + arcLen * 0.5);
        if (frontEndS > frontStartS + 0.3 && R > 0.5) {
            const ds = (frontEndS - frontStartS) / FRONT_STEPS;
            for (let i = 0; i < FRONT_STEPS; i++) {
                const s0 = frontStartS + i * ds;
                const s1 = s0 + ds;
                const th0 = (s0 - f) / R;
                const th1 = (s1 - f) / R;
                const thm = (th0 + th1) * 0.5;

                const pt0 = projectPoint(f + R * Math.sin(th0), 0, R * (1 - Math.cos(th0)));
                const pb0 = projectPoint(f + R * Math.sin(th0), vh, R * (1 - Math.cos(th0)));
                const pt1 = projectPoint(f + R * Math.sin(th1), 0, R * (1 - Math.cos(th1)));

                const stripW = Math.max(0.8, pt1.x - pt0.x) + 1.1;
                const stripH = pb0.y - pt0.y;
                const sx = clamp(s0 * scaleX, 0, srcW - 1);
                const sw = clamp(Math.max(0.8, ds * scaleX), 0.5, srcW - sx);
                ctx.drawImage(frontCanvas, sx, 0, sw, srcH, pt0.x, pt0.y, stripW, stripH);

                const nx = Math.sin(thm);
                const nz = Math.cos(thm);
                const ndotl = clamp(nx * -0.28 + nz * 0.96, 0, 1);
                const shade = clamp((1 - ndotl) * 0.62, 0, 0.48);
                if (shade > 0.01) {
                    ctx.fillStyle = `rgba(4, 2, 16, ${shade})`;
                    ctx.fillRect(pt0.x, pt0.y, stripW, stripH);
                }

                // Subtle cyan specular glint riding front ridge
                const spec = Math.pow(clamp(nx * 0.34 + nz * 0.94, 0, 1), 16) * 0.18;
                if (spec > 0.008) {
                    ctx.fillStyle = `rgba(180, 248, 255, ${spec})`;
                    ctx.fillRect(pt0.x, pt0.y, stripW, stripH);
                }
            }
        }

        // 6. Zone 2b: Descending BACKSIDE curved cylinder half (θ: π → π/2)
        const BACK_STEPS = 44;
        const backStartS = Math.max(0, f + arcLen * 0.5);
        const backEndS = Math.min(vw, f + arcLen);
        if (backEndS > backStartS + 0.3 && R > 0.5) {
            const ds = (backEndS - backStartS) / BACK_STEPS;
            for (let i = BACK_STEPS - 1; i >= 0; i--) {
                const s0 = backStartS + i * ds;
                const s1 = s0 + ds;
                const th0 = (s0 - f) / R;
                const th1 = (s1 - f) / R;
                const thm = (th0 + th1) * 0.5;

                const pt0 = projectPoint(f + R * Math.sin(th0), 0, R * (1 - Math.cos(th0)));
                const pb0 = projectPoint(f + R * Math.sin(th0), vh, R * (1 - Math.cos(th0)));
                const pt1 = projectPoint(f + R * Math.sin(th1), 0, R * (1 - Math.cos(th1)));

                const leftX = Math.min(pt0.x, pt1.x);
                const stripW = Math.abs(pt0.x - pt1.x) + 1.2;
                const stripH = pb0.y - pt0.y;

                const nx = -Math.sin(thm);
                const nz = -Math.cos(thm);
                const dot = clamp(nx * -0.34 + nz * 0.94, 0, 1);

                // Deep cosmic satin ridge shading (indigo -> luminous violet-cyan crest)
                const rr = Math.round(lerp(8, 36, dot));
                const gg = Math.round(lerp(5, 24, dot));
                const bb = Math.round(lerp(24, 78, dot));
                ctx.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;
                ctx.fillRect(leftX, pt0.y, stripW, stripH);

                // Faint mirrored artwork show-through on reverse curve
                ctx.save();
                ctx.globalAlpha = 0.13 * sheetAlpha;
                ctx.translate(leftX + stripW, pt0.y);
                ctx.scale(-1, 1);
                const sx = clamp(s0 * scaleX, 0, srcW - 1);
                const sw = clamp(Math.max(0.8, ds * scaleX), 0.5, srcW - sx);
                ctx.drawImage(frontCanvas, sx, 0, sw, srcH, 0, 0, stripW, stripH);
                ctx.restore();

                // Luminous cyan-white glossy specular highlight along curved crest!
                const halfDot = clamp(nx * -0.22 + nz * 0.97, 0, 1);
                const ridgeGloss = Math.pow(halfDot, 12) * 0.55;
                if (ridgeGloss > 0.01) {
                    ctx.fillStyle = `rgba(120, 242, 255, ${ridgeGloss})`;
                    ctx.fillRect(leftX, pt0.y, stripW, stripH);
                }

                // Deep indigo valley shadow
                const valley = Math.pow(clamp(1 - dot, 0, 1), 1.6) * 0.40;
                if (valley > 0.01) {
                    ctx.fillStyle = `rgba(3, 2, 14, ${valley})`;
                    ctx.fillRect(leftX, pt0.y, stripW, stripH);
                }
            }
        }

        ctx.restore();
        ctx.restore();
    }

    function renderFrame() {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (isAnimating || (isDragging && dragActivated)) {
            const front = getPageCanvas(turnFrontIdx);
            const under = getPageCanvas(turnUnderIdx);
            if (front && under) {
                drawFlexiblePaperCurl(front, under, turnProgress, turnTilt);
            }
        } else {
            const flat = getPageCanvas(currentIndex);
            if (flat) {
                ctx.drawImage(flat, 0, 0, vw, vh);
                drawStaticSpineAndSheen(ctx, currentIndex);
            }
        }
    }

    /* ======================================================================
       10. UI CONTROLS, EDGE STACKS & STRICT ARROW VISIBILITY
       ====================================================================== */
    function updateStackedEdges(idx) {
        const remainingRight = TOTAL_PAGES - 1 - idx;
        const turnedLeft = idx;

        const rWidth = clamp(Math.round(remainingRight * 1.05), 0, 12);
        const lWidth = clamp(Math.round(2 + turnedLeft * 0.45), 2, 7);
        const bHeight = clamp(Math.round(4 + remainingRight * 0.35), 4, 8);

        if (edgeRight) {
            edgeRight.style.width = `${rWidth}px`;
            edgeRight.style.opacity = rWidth > 0 ? '1' : '0';
        }
        if (edgeLeft) edgeLeft.style.width = `${lWidth}px`;
        if (edgeBottom) edgeBottom.style.height = `${bHeight}px`;
    }

    function updateUI(displayIdx = currentIndex) {
        const page = MEMORIES_PAGES[displayIdx];
        const isFirst = currentIndex === 0;
        const isLast = currentIndex === TOTAL_PAGES - 1;

        btnPrev.classList.toggle('is-hidden', isFirst);
        btnPrev.disabled = isFirst;
        btnPrev.setAttribute('aria-hidden', String(isFirst));

        btnNext.classList.toggle('is-hidden', isLast);
        btnNext.disabled = isLast;
        btnNext.setAttribute('aria-hidden', String(isLast));

        peelCueLeft.classList.toggle('is-active', !isFirst && !isAnimating);
        peelCueRight.classList.toggle('is-active', !isLast && !isAnimating);
        canvas.classList.toggle('is-locked', isAnimating);

        if (pageCurrentEl) pageCurrentEl.textContent = String(currentIndex + 1).padStart(2, '0');
        if (pageTotalEl) pageTotalEl.textContent = String(TOTAL_PAGES).padStart(2, '0');
        if (progressFill) progressFill.style.width = `${((currentIndex + 1) / TOTAL_PAGES) * 100}%`;
        if (pageLabelEl) pageLabelEl.textContent = page.label;
        if (liveEl) liveEl.textContent = `Page ${currentIndex + 1} of ${TOTAL_PAGES}: ${page.label}`;

        if (hasInteracted && hintEl) hintEl.classList.add('is-faded');
        updateStackedEdges(currentIndex);
    }

    /* ======================================================================
       11. ANIMATION & DRAG ENGINE
       ====================================================================== */
    function cancelTurnAnimation() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function animateTurn(fromIdx, targetIdx, startProgress, endProgress, durationMs, tiltRad = 0) {
        if (isAnimating) return;
        isAnimating = true;
        hasInteracted = true;
        cancelTurnAnimation();

        const dir = targetIdx > fromIdx ? 1 : -1;
        turnFrontIdx = dir === 1 ? fromIdx : targetIdx;
        turnUnderIdx = dir === 1 ? targetIdx : fromIdx;
        turnTilt = tiltRad;

        preloadPageAssets(targetIdx);
        preloadPageAssets(targetIdx + 1);
        preloadPageAssets(targetIdx - 1);
        getPageCanvas(turnFrontIdx);
        getPageCanvas(turnUnderIdx);

        if (prefersReducedMotion) {
            currentIndex = targetIdx;
            isAnimating = false;
            updateUI();
            renderFrame();
            return;
        }

        canvas.classList.add('is-locked');
        const startTime = performance.now();

        function step(now) {
            const rawT = clamp((now - startTime) / durationMs, 0, 1);
            const eased = startProgress === 0 || startProgress === 1
                ? easeInOutCubic(rawT)
                : easeOutCubic(rawT);

            turnProgress = lerp(startProgress, endProgress, eased);
            renderFrame();

            if (rawT < 1) {
                rafId = requestAnimationFrame(step);
            } else {
                rafId = null;
                currentIndex = targetIdx;
                isAnimating = false;
                turnProgress = 0;
                turnTilt = 0;
                updateUI();
                renderFrame();
            }
        }

        rafId = requestAnimationFrame(step);
    }

    function goNext() {
        if (isAnimating || isDragging || currentIndex >= TOTAL_PAGES - 1) return;
        animateTurn(currentIndex, currentIndex + 1, 0, 1, 820, -0.036);
    }

    function goPrev() {
        if (isAnimating || isDragging || currentIndex <= 0) return;
        animateTurn(currentIndex, currentIndex - 1, 1, 0, 820, 0.036);
    }

    function finishDragRelease(commit) {
        isDragging = false;
        dragActivated = false;
        canvas.classList.remove('is-dragging');

        const startP = turnProgress;
        const startTilt = turnTilt;

        if (dragTargetDir === 1) {
            if (commit) {
                animateTurn(currentIndex, currentIndex + 1, startP, 1, clamp((1 - startP) * 650, 220, 560), startTilt);
            } else {
                isAnimating = true;
                const dur = clamp(startP * 460, 180, 420);
                const t0 = performance.now();
                function snap(now) {
                    const rt = clamp((now - t0) / dur, 0, 1);
                    turnProgress = lerp(startP, 0, easeOutCubic(rt));
                    turnTilt = lerp(startTilt, 0, easeOutCubic(rt));
                    renderFrame();
                    if (rt < 1) rafId = requestAnimationFrame(snap);
                    else {
                        rafId = null;
                        isAnimating = false;
                        turnProgress = 0;
                        turnTilt = 0;
                        updateUI();
                        renderFrame();
                    }
                }
                rafId = requestAnimationFrame(snap);
            }
        } else {
            if (commit) {
                animateTurn(currentIndex, currentIndex - 1, startP, 0, clamp(startP * 650, 220, 560), startTilt);
            } else {
                isAnimating = true;
                const dur = clamp((1 - startP) * 460, 180, 420);
                const t0 = performance.now();
                function snapPrev(now) {
                    const rt = clamp((now - t0) / dur, 0, 1);
                    turnProgress = lerp(startP, 1, easeOutCubic(rt));
                    turnTilt = lerp(startTilt, 0, easeOutCubic(rt));
                    renderFrame();
                    if (rt < 1) rafId = requestAnimationFrame(snapPrev);
                    else {
                        rafId = null;
                        isAnimating = false;
                        turnProgress = 0;
                        turnTilt = 0;
                        updateUI();
                        renderFrame();
                    }
                }
                rafId = requestAnimationFrame(snapPrev);
            }
        }
    }

    /* ======================================================================
       12. EVENTS
       ====================================================================== */
    btnNext.addEventListener('click', goNext);
    btnPrev.addEventListener('click', goPrev);

    window.addEventListener('keydown', (e) => {
        if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        if (drawer && drawer.classList.contains('is-open')) {
            if (e.key === 'Escape') closeDrawer();
            return;
        }
        if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
        else if (e.key === 'Home' && currentIndex !== 0 && !isAnimating) {
            e.preventDefault();
            animateTurn(currentIndex, 0, 1, 0, 740, 0.03);
        } else if (e.key === 'End' && currentIndex !== TOTAL_PAGES - 1 && !isAnimating) {
            e.preventDefault();
            animateTurn(currentIndex, TOTAL_PAGES - 1, 0, 1, 740, -0.03);
        }
    });

    canvas.addEventListener('pointerdown', (e) => {
        if (isAnimating || isDragging) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;

        isDragging = true;
        dragActivated = false;
        dragPointerId = e.pointerId;
        dragStartX = e.clientX;
        dragLastX = e.clientX;
        dragLastTime = performance.now();
        dragVelocity = 0;

        const normX = e.clientX / vw;
        if (normX < 0.34 && currentIndex > 0) dragTargetDir = -1;
        else if (currentIndex < TOTAL_PAGES - 1) dragTargetDir = 1;
        else if (currentIndex > 0) dragTargetDir = -1;
        else { isDragging = false; return; }

        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });

    canvas.addEventListener('pointermove', (e) => {
        if (!isDragging || e.pointerId !== dragPointerId) return;
        const dx = e.clientX - dragStartX;
        const now = performance.now();
        const dt = Math.max(1, now - dragLastTime);
        dragVelocity = (e.clientX - dragLastX) / dt;
        dragLastX = e.clientX;
        dragLastTime = now;

        if (!dragActivated) {
            if (Math.abs(dx) < 8) return;
            if (dx < -8 && currentIndex < TOTAL_PAGES - 1) dragTargetDir = 1;
            else if (dx > 8 && currentIndex > 0) dragTargetDir = -1;
            else return;

            dragActivated = true;
            hasInteracted = true;
            canvas.classList.add('is-dragging');
            turnFrontIdx = dragTargetDir === 1 ? currentIndex : currentIndex - 1;
            turnUnderIdx = dragTargetDir === 1 ? currentIndex + 1 : currentIndex;
            preloadPageAssets(turnFrontIdx);
            preloadPageAssets(turnUnderIdx);
            getPageCanvas(turnFrontIdx);
            getPageCanvas(turnUnderIdx);
        }

        const sensitivity = vw * 0.72;
        turnProgress = dragTargetDir === 1
            ? clamp(-dx / sensitivity, 0, 0.99)
            : clamp(1 - dx / sensitivity, 0.01, 1);

        const normY = e.clientY / vh;
        turnTilt = clamp((normY - 0.5) * 0.14, -0.075, 0.075) * (dragTargetDir === 1 ? 1 : -1);
        renderFrame();
    });

    canvas.addEventListener('pointerup', (e) => {
        if (!isDragging || e.pointerId !== dragPointerId) return;
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
        if (!dragActivated) { isDragging = false; return; }
        const commit = dragTargetDir === 1
            ? (turnProgress >= 0.30 || dragVelocity < -0.42)
            : (turnProgress <= 0.70 || dragVelocity > 0.42);
        finishDragRelease(commit);
    });

    canvas.addEventListener('pointercancel', (e) => {
        if (!isDragging || e.pointerId !== dragPointerId) return;
        finishDragRelease(false);
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeCanvas, 90);
    });

    function openDrawer() {
        drawerBackdrop.hidden = false;
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        menuBtn.setAttribute('aria-expanded', 'true');
    }

    function closeDrawer() {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        menuBtn.setAttribute('aria-expanded', 'false');
        drawerBackdrop.hidden = true;
    }

    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    /* ======================================================================
       13. INIT
       ====================================================================== */
    function init() {
        updateUI();
        resizeCanvas();

        preloadPageAssets(0);
        preloadPageAssets(1);
        preloadPageAssets(2);

        let i = 3;
        function loadRest() {
            if (i >= TOTAL_PAGES) return;
            preloadPageAssets(i++);
            setTimeout(loadRest, 160);
        }
        setTimeout(loadRest, 350);

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                pageCache.forEach((_, idx) => pageDirty.add(idx));
                getPageCanvas(currentIndex, true);
                renderFrame();
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
