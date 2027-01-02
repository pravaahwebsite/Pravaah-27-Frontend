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
    const MEMORIES_2026_PAGES = [
        {
            id: 1,
            label: '',
            layout: 'cover',
            accent: '#00f2fe',
            secondary: '#b026ff',
            hero: 'assets/images/seniors/group1.webp',
            heroFocusY: 0.32,
            kicker: 'IIT BHUBANESWAR  ·  ANNUAL FEST ARCHIVE',
            title: "PRAVAAH’26",
            script: 'Memories',
            subtitle: 'OUR SENIORS  ·  THE JOURNEY  ·  THE MEMORIES',
            edition: '',
            tagline: 'The team behind Pravaah’26'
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
            hero: 'assets/images/seniors/group1.webp',
            heroFocusY: 0.30,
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
       2B. EDITABLE 2025 ARCHIVE PAGES
           Keep image paths blank ('') until you add the 2025 photos.
           Swap any name, role, quote, title, script, or image path here.
       ====================================================================== */
    const MEMORIES_2025_PAGES = [
        {
            id: 1,
            label: '',
            layout: 'cover',
            accent: '#00f2fe',
            secondary: '#b026ff',
            hero: '',
            heroFocusY: 0.32,
            kicker: 'IIT BHUBANESWAR  ·  2025 EDITION ARCHIVE',
            title: "PRAVAAH’25",
            script: 'Chronicles',
            subtitle: 'THE ROOTS  ·  THE TEAM  ·  THE LEGACY',
            edition: '',
            tagline: 'Where the Pravaah’25 story began'
        },
        {
            id: 2,
            label: 'Pravaah 2025 — Opening Note',
            layout: 'editorial-intro',
            accent: '#22e4ff',
            secondary: '#8b5cf6',
            numeral: '01',
            kicker: 'THE BEGINNING',
            title: ['WHERE IT', 'STARTED'],
            script: 'chapter twenty-five',
            hero: '',
            heroFocusY: 0.32,
            polaroid: '',
            polaroidCaption: 'first chapter memories',
            body: 'Long before our newest chapter unfolded, the Pravaah’25 team turned ambition into tradition — setting the energy, teamwork, and spirit we still carry forward.'
        },
        {
            id: 3,
            label: 'Chief Coordinator — Pravaah 2025',
            layout: 'spotlight-editorial',
            accent: '#00f2fe',
            secondary: '#ec4899',
            numeral: '02',
            kicker: 'LEADERSHIP',
            title: ['THE', 'ANCHOR'],
            script: 'Chief Coordinator',
            portrait: '',
            portraitFocusY: 0.18,
            name: 'Chief Coordinator',
            role: 'CHIEF COORDINATOR · 2025',
            polaroid: '',
            polaroidCaption: 'leading the charge',
            quote: '“Great fests are never built in a day — they are shaped by a team willing to dream bigger together.”'
        },
        {
            id: 4,
            label: 'Sponsorship & Treasury — 2025',
            layout: 'trio-polaroid',
            accent: '#22e4ff',
            secondary: '#b026ff',
            numeral: '03',
            kicker: 'PARTNERSHIPS & STEWARDSHIP',
            title: ['POWERING', 'THE VISION'],
            script: 'sponsorship & treasury',
            banner: '',
            bannerFocusY: 0.36,
            people: [
                { src: '', name: 'Sponsorship Coord.', role: 'Sponsorship Coord.', tilt: 0 },
                { src: '', name: 'Sponsorship Coord.', role: 'Sponsorship Coord.', tilt: 0 },
                { src: '', name: 'Treasurer', role: 'Treasurer', tilt: 0 }
            ],
            note: 'Turning bold ideas into reality with trust and steady stewardship.'
        },
        {
            id: 5,
            label: 'Echoes of 2025',
            layout: 'fullbleed-moody',
            accent: '#00f2fe',
            secondary: '#cf3ad6',
            numeral: '04',
            kicker: 'INTERLUDE  ·  ARCHIVE',
            title: ['ECHOES', 'OF 2025'],
            script: 'moments that stayed',
            hero: '',
            heroFocusY: 0.30,
            polaroid: '',
            polaroidCaption: 'unforgettable evenings',
            caption: 'Under the night sky of Argul, every cheer, spotlight, and late-night run became a story worth keeping.'
        },
        {
            id: 6,
            label: 'Publicity Team — 2025',
            layout: 'dual-split-torn',
            accent: '#22e4ff',
            secondary: '#8b5cf6',
            numeral: '05',
            kicker: 'OUTREACH & STORY',
            title: 'PUBLICITY',
            script: 'carrying the spark',
            hero: '',
            heroFocusY: 0.36,
            people: [
                { src: '', name: 'Publicity Coord.', role: 'Publicity Coordinator' },
                { src: '', name: 'Publicity Coord.', role: 'Publicity Coordinator' }
            ],
            note: 'Bringing voices from campuses everywhere under one glowing roof.'
        },
        {
            id: 7,
            label: 'Frames from 2025',
            layout: 'scrapbook-mosaic',
            accent: '#00f2fe',
            secondary: '#ec4899',
            numeral: '06',
            kicker: 'FEST ARCHIVE',
            title: ['FRAMES', 'FROM 2025'],
            script: 'unfiltered joy',
            photoMain: '',
            photoSide: '',
            photoCutout: '',
            mainCaption: 'lights & energy',
            sideCaption: 'all in together',
            marginTag: '#pravaah25',
            note: 'Candid smiles, roaring halls, and snapshots that never lose their glow.'
        },
        {
            id: 8,
            label: 'Events Coordinators — 2025',
            layout: 'trio-editorial-strip',
            accent: '#22e4ff',
            secondary: '#b026ff',
            numeral: '07',
            kicker: 'CURATION & STAGE',
            title: ['STAGE', 'MAKERS'],
            script: 'events team',
            strip: '',
            stripFocusY: 0.38,
            people: [
                { src: '', name: 'Events Coord.', role: 'Events Coordinator' },
                { src: '', name: 'Events Coord.', role: 'Events Coordinator' },
                { src: '', name: 'Events Coord.', role: 'Events Coordinator' }
            ]
        },
        {
            id: 9,
            label: 'Beyond the Stage — 2025',
            layout: 'triptych-collage',
            accent: '#00f2fe',
            secondary: '#cf3ad6',
            numeral: '08',
            kicker: 'CULTURE  ·  TECH  ·  ENTERPRISE',
            title: ['BEYOND', 'THE STAGE'],
            script: 'energy & wonder',
            hero: '',
            polaroid: '',
            polaroidCaption: 'crowd magic',
            strip: '',
            body: 'From thrilling competitions to packed arenas — every arena carried its own unmistakable heartbeat.'
        },
        {
            id: 10,
            label: 'Web, Design & Media — 2025',
            layout: 'studio-grid',
            accent: '#22e4ff',
            secondary: '#8b5cf6',
            numeral: '09',
            kicker: 'DIGITAL & VISUAL CRAFT',
            title: ['PIXELS,', 'POSTERS & FILM'],
            script: 'web, design & media',
            banner: '',
            bannerFocusY: 0.38,
            people: [
                { src: '', name: 'Web Coordinator', role: 'Web Coordinator' },
                { src: '', name: 'Design Coordinator', role: 'Design Coordinator' },
                { src: '', name: 'Media & Editing', role: 'Media & Editing' }
            ],
            note: 'Every frame designed, coded, and cut to keep the memories alive.'
        },
        {
            id: 11,
            label: 'Hospitality & Logistics — 2025',
            layout: 'hospitality-collage',
            accent: '#00f2fe',
            secondary: '#ec4899',
            numeral: '10',
            kicker: 'CARE & PRECISION',
            title: ['BEHIND', 'EVERY', 'MOMENT'],
            script: 'warmth & precision',
            groupTop: '',
            groupBottom: '',
            people: [
                { src: '', name: 'Logistics Coord.', role: 'Logistics Coordinator' },
                { src: '', name: 'Hospitality Coord.', role: 'Hospitality Coordinator' }
            ],
            note: 'Keeping every detail effortless so every guest felt right at home.'
        },
        {
            id: 12,
            label: 'Pravaah 2025 — Closing',
            layout: 'closing-calendar',
            accent: '#00f2fe',
            secondary: '#b026ff',
            kicker: 'ARCHIVE EDITION  ·  2025',
            script: 'thank you',
            title: "PRAVAAH’25",
            photoLeft: '',
            photoRight: '',
            polaroidCaption: 'forever part of the story',
            closingHeading: 'EDITION XXV',
            closingDate: 'FEBRUARY 2025  ·  IIT BHUBANESWAR',
            closingLine: 'Thank you to the entire Pravaah’25 team for building the foundation.'
        }
    ];

    const MEMORIES_BY_YEAR = {
        '2026': { pages: MEMORIES_2026_PAGES },
        '2025': { pages: MEMORIES_2025_PAGES }
    };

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
    let currentYear = '2026';
    let MEMORIES_PAGES = MEMORIES_BY_YEAR[currentYear].pages;
    let TOTAL_PAGES = MEMORIES_PAGES.length;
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
    const flipbookShell = document.getElementById('flipbook-shell');
    const yearTabBtns = Array.from(document.querySelectorAll('.year-tab-btn'));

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
            grad.addColorStop(0, '#09071d');
            grad.addColorStop(0.5, '#150d35');
            grad.addColorStop(1, '#08061a');
            c.fillStyle = grad;
            c.fillRect(x, y, w, h);

            // Subtle cyber sheen & dashed blueprint border for blank/loading slots
            c.save();
            const inset = Math.min(14, Math.min(w, h) * 0.08);
            c.strokeStyle = 'rgba(0, 242, 254, 0.34)';
            c.lineWidth = 1.2;
            c.setLineDash([7, 6]);
            c.strokeRect(x + inset, y + inset, Math.max(0, w - inset * 2), Math.max(0, h - inset * 2));
            c.setLineDash([]);

            const cx = x + w / 2;
            const cy = y + h / 2;
            const showIcon = w >= 120 && h >= 100;
            if (showIcon) {
                const iw = Math.min(34, Math.max(22, Math.min(w, h) * 0.16));
                const ih = iw * 0.72;
                c.strokeStyle = 'rgba(0, 242, 254, 0.56)';
                c.lineWidth = 1.6;
                roundRectPath(c, cx - iw / 2, cy - ih / 2 - 12, iw, ih, 4);
                c.stroke();
                c.beginPath();
                c.arc(cx, cy - 12, ih * 0.24, 0, Math.PI * 2);
                c.stroke();
            }

            c.fillStyle = 'rgba(219, 231, 255, 0.58)';
            c.font = `600 ${clamp(Math.round(Math.min(w, h) * 0.06), 10, 13)}px "Orbitron", sans-serif`;
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(!src ? 'PHOTO COMING SOON' : 'LOADING…', cx, showIcon ? cy + 16 : cy);
            c.restore();
        }
    }

    /* 2025 Alternate Frame Helpers — Same multiverse palette, refreshed geometry */
    function chamferRectPath(c, x, y, w, h, cut = 22) {
        const k = Math.min(cut, w * 0.25, h * 0.25);
        c.beginPath();
        c.moveTo(x + k, y);
        c.lineTo(x + w - k, y);
        c.lineTo(x + w, y + k);
        c.lineTo(x + w, y + h - k);
        c.lineTo(x + w - k, y + h);
        c.lineTo(x + k, y + h);
        c.lineTo(x, y + h - k);
        c.lineTo(x, y + k);
        c.closePath();
    }

    function drawChamferPhoto(c, src, x, y, w, h, cut = 24, focusY = 0.28) {
        c.save();
        c.shadowColor = 'rgba(176, 38, 255, 0.36)';
        c.shadowBlur = 24;
        c.shadowOffsetY = 8;
        const grad = c.createLinearGradient(x, y, x + w, y + h);
        grad.addColorStop(0, PR_PINK);
        grad.addColorStop(0.5, PR_VIOLET);
        grad.addColorStop(1, PR_CYAN);
        c.fillStyle = grad;
        chamferRectPath(c, x - 3, y - 3, w + 6, h + 6, cut + 2);
        c.fill();
        c.restore();

        c.save();
        chamferRectPath(c, x, y, w, h, cut);
        c.clip();
        drawImageCover(c, src, x, y, w, h, 0.5, focusY);
        c.restore();
    }

    function drawCornerBracketPhoto(c, src, x, y, w, h, focusY = 0.30, radius = 14) {
        c.save();
        c.shadowColor = 'rgba(0, 242, 254, 0.26)';
        c.shadowBlur = 22;
        roundRectPath(c, x - 2, y - 2, w + 4, h + 4, radius + 2);
        c.fillStyle = 'rgba(0, 242, 254, 0.24)';
        c.fill();
        c.restore();

        c.save();
        roundRectPath(c, x, y, w, h, radius);
        c.clip();
        drawImageCover(c, src, x, y, w, h, 0.5, focusY);
        c.restore();

        // Crisp glowing neon L-brackets hugging corners
        const b = Math.min(24, w * 0.14, h * 0.14);
        const pad = 6;
        c.save();
        c.strokeStyle = PR_CYAN;
        c.lineWidth = 2.6;
        c.shadowColor = 'rgba(0, 242, 254, 0.72)';
        c.shadowBlur = 10;
        const corners = [
            [x - pad, y - pad, 1, 1],
            [x + w + pad, y - pad, -1, 1],
            [x - pad, y + h + pad, 1, -1],
            [x + w + pad, y + h + pad, -1, -1]
        ];
        corners.forEach(([cx, cy, dx, dy]) => {
            c.beginPath();
            c.moveTo(cx + dx * b, cy);
            c.lineTo(cx, cy);
            c.lineTo(cx, cy + dy * b);
            c.stroke();
        });
        c.restore();
    }

    function drawArchFramePhoto(c, src, x, y, w, h, focusY = 0.18) {
        c.save();
        c.shadowColor = 'rgba(0, 242, 254, 0.34)';
        c.shadowBlur = 22;
        const grad = c.createLinearGradient(x, y, x + w, y + h);
        grad.addColorStop(0, PR_CYAN);
        grad.addColorStop(0.55, PR_VIOLET);
        grad.addColorStop(1, PR_PINK);
        c.fillStyle = grad;
        c.beginPath();
        c.moveTo(x - 4, y + w / 2);
        c.arc(x + w / 2, y + w / 2, w / 2 + 4, Math.PI, 0, false);
        c.lineTo(x + w + 4, y + h + 4);
        c.lineTo(x - 4, y + h + 4);
        c.closePath();
        c.fill();
        c.restore();

        c.save();
        c.beginPath();
        c.moveTo(x, y + w / 2);
        c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0, false);
        c.lineTo(x + w, y + h);
        c.lineTo(x, y + h);
        c.closePath();
        c.clip();
        drawImageCover(c, src, x, y, w, h, 0.5, focusY);
        c.restore();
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

    function drawFittedOrbitron(c, text, x, y, maxW, startSize, minSize, weight = 900, color = PR_CYAN, align = 'left', letterSpacing = 0) {
        let size = startSize;
        const str = String(text || '');
        while (size > minSize) {
            c.font = `${weight} ${size}px "Orbitron", sans-serif`;
            const total = c.measureText(str).width + letterSpacing * Math.max(0, str.length - 1);
            if (total <= maxW) break;
            size -= 1;
        }
        drawGlowOrbitron(c, str, x, y, `${weight} ${size}px "Orbitron", sans-serif`, color, align, letterSpacing);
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

    function drawNeonRingPortrait(c, src, cx, cy, r, focusY = 0.18) {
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
        drawImageCover(c, src, cx - r, cy - r, r * 2, r * 2, 0.5, focusY);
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

    /* Helper: fit any tracked text inside maxW by shrinking fontSize safely */
    function drawFittedTrackedText(c, text, x, y, maxW, startSize, minSize, fontFamily, weight, letterSpacing, align = 'center', color = null) {
        let size = startSize;
        const str = String(text || '');
        while (size > minSize) {
            c.font = `${weight} ${size}px ${fontFamily}`;
            const w = c.measureText(str).width + letterSpacing * Math.max(0, str.length - 1);
            if (w <= maxW) break;
            size -= 0.5;
        }
        c.font = `${weight} ${size}px ${fontFamily}`;
        if (color) c.fillStyle = color;
        drawTrackedText(c, str, x, y, letterSpacing, align);
        return size;
    }

    /* Helper: measure wrapped line count without drawing */
    function countWrappedLines(c, text, maxW, font) {
        c.save();
        c.font = font;
        const words = String(text || '').split(/\s+/).filter(Boolean);
        if (!words.length) { c.restore(); return 0; }
        let lines = 1;
        let line = words[0];
        for (let i = 1; i < words.length; i++) {
            const test = `${line} ${words[i]}`;
            if (c.measureText(test).width > maxW) {
                lines++;
                line = words[i];
            } else {
                line = test;
            }
        }
        c.restore();
        return lines;
    }

    /* Helper: compute natural aspect-ratio card rect fitted inside a slot (0% crop) */
    function fitCardRect(src, x, y, slotW, slotH, extraH = 0, fallbackRatio = 1.5) {
        const entry = ensureImage(src);
        const ir = (entry && entry.status === 'ok' && entry.img.naturalWidth > 0 && entry.img.naturalHeight > 0)
            ? (entry.img.naturalWidth / entry.img.naturalHeight)
            : fallbackRatio;
        const maxPhotoH = Math.max(40, slotH - extraH);
        let fw = slotW;
        let fh = fw / ir;
        if (fh > maxPhotoH) {
            fh = maxPhotoH;
            fw = fh * ir;
        }
        const totalH = fh + extraH;
        return {
            x: x + (slotW - fw) * 0.5,
            y: y + (slotH - totalH) * 0.5,
            w: fw,
            h: totalH,
            photoH: fh
        };
    }

    /* Helper: razor-sharp structured member card fitted to exact photo aspect ratio (0% crop) */
    function drawMobileMemberCard(c, src, x, y, slotW, slotH, name, role, focusY = 0.16) {
        const radius = 16;
        const border = 3;
        const compact = slotW < 245;
        const footerH = compact ? 98 : clamp(Math.round(slotH * 0.22), 84, 106);
        const fitted = fitCardRect(src, x, y, slotW, slotH, footerH, 2 / 3);
        // Keep card wide enough for crisp typography even if slot is tall/narrow
        const cardW = compact ? slotW : Math.max(fitted.w, Math.min(slotW, 240));
        const cardX = x + (slotW - cardW) * 0.5;
        const cardY = fitted.y;
        const cardH = fitted.h;
        const photoH = fitted.photoH;

        // Glowing cyan-blue-purple gradient frame
        c.save();
        c.shadowColor = 'rgba(0, 242, 254, 0.34)';
        c.shadowBlur = 20;
        c.shadowOffsetY = 8;
        const grad = c.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
        grad.addColorStop(0, PR_CYAN);
        grad.addColorStop(0.55, PR_BLUE);
        grad.addColorStop(1, PR_PURPLE);
        c.fillStyle = grad;
        roundRectPath(c, cardX - border, cardY - border, cardW + border * 2, cardH + border * 2, radius + 2);
        c.fill();
        c.restore();

        // Clipped dark card body
        c.save();
        roundRectPath(c, cardX, cardY, cardW, cardH, radius);
        c.clip();

        // Solid dark backdrop behind photo edge (only visible if cardW > fitted.w)
        c.fillStyle = '#070516';
        c.fillRect(cardX, cardY, cardW, photoH + 1);
        drawImageCover(c, src, cardX + (cardW - fitted.w) * 0.5, cardY, fitted.w, photoH, 0.5, focusY);

        // Solid obsidian footer (zero text clash over photo)
        c.fillStyle = '#070516';
        c.fillRect(cardX, cardY + photoH, cardW, footerH + 2);
        c.strokeStyle = 'rgba(0, 242, 254, 0.34)';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(cardX, cardY + photoH + 0.5);
        c.lineTo(cardX + cardW, cardY + photoH + 0.5);
        c.stroke();

        // Centered wrapped name & auto-fitted role
        const upperName = String(name || '').toUpperCase();
        const padSide = compact ? 10 : 16;
        const nameSize = compact ? 12 : clamp(Math.round(cardW * 0.056), 13, 17);
        const lineH = Math.round(nameSize * 1.20);
        const lineCount = countWrappedLines(c, upperName, cardW - padSide * 2, `700 ${nameSize}px "Orbitron", sans-serif`);
        const nameTop = lineCount >= 3
            ? cardY + photoH + 18
            : (lineCount === 2 ? cardY + photoH + footerH * 0.28 : cardY + photoH + footerH * 0.35);
        c.textBaseline = 'middle';
        const afterNameY = drawGlowWrappedName(c, upperName, cardX + cardW / 2, nameTop, cardW - padSide * 2, lineH, `700 ${nameSize}px "Orbitron", sans-serif`);
        c.fillStyle = PR_TEXT_MUTED;
        c.textBaseline = 'middle';
        drawFittedTrackedText(c, role, cardX + cardW / 2, Math.min(cardY + cardH - 15, afterNameY + 5), cardW - padSide * 2, compact ? 12 : 13.5, 9.5, '"Inter", sans-serif', 500, 0.3, 'center');

        c.restore();
    }

    /* Helper: structured glowing photo card fitted to exact photo aspect ratio (0% crop) */
    function drawMobilePhotoCard(c, src, x, y, slotW, slotH, caption = '', focusY = 0.34, radius = 18, fallbackRatio = 1.5) {
        const capH = caption ? 42 : 0;
        const f = fitCardRect(src, x, y, slotW, slotH, capH, fallbackRatio);
        drawNeonFrame(c, f.x, f.y, f.w, f.h, radius, 3);
        c.save();
        roundRectPath(c, f.x, f.y, f.w, f.h, radius);
        c.clip();
        drawImageCover(c, src, f.x, f.y, f.w, f.photoH, 0.5, focusY);
        if (caption) {
            c.fillStyle = '#070516';
            c.fillRect(f.x, f.y + f.photoH, f.w, capH + 1);
            c.strokeStyle = 'rgba(0, 242, 254, 0.28)';
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(f.x, f.y + f.photoH + 0.5);
            c.lineTo(f.x + f.w, f.y + f.photoH + 0.5);
            c.stroke();
            c.fillStyle = PR_CYAN_SOFT;
            c.font = `400 ${clamp(Math.round(f.w * 0.085), 21, 27)}px "Caveat", cursive`;
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(caption, f.x + f.w / 2, f.y + f.photoH + capH / 2 + 1);
        }
        c.restore();
        return f;
    }

    /* Helper: compact frosted glass editorial callout box */
    function drawMobileGlassBlock(c, x, y, w, h, radius = 18) {
        c.save();
        roundRectPath(c, x, y, w, h, radius);
        c.fillStyle = 'rgba(10, 7, 32, 0.76)';
        c.fill();
        c.strokeStyle = 'rgba(0, 242, 254, 0.30)';
        c.lineWidth = 1.2;
        c.stroke();
        c.restore();
    }

    /* Helper: clean centered auto-fitted section header for mobile pages */
    function drawMobileHeader(c, cx, topY, maxW, kicker, title, script, titleSize = 44) {
        c.textBaseline = 'middle';
        drawFittedTrackedText(c, kicker, cx, topY + 14, maxW, 15, 11.5, '"Orbitron", sans-serif', 700, 1.8, 'center', PR_CYAN_SOFT);
        drawFittedOrbitron(c, title, cx, topY + 62, maxW, titleSize, 24, 900, PR_CYAN, 'center');
        drawGlowScript(c, script, cx, topY + 110, clamp(Math.round(titleSize * 1.18), 46, 60), PR_PINK, 'center');
        return topY + 138;
    }

    /* ======================================================================
       7A. 12 FULL-HEIGHT DYNAMIC PORTRAIT LAYOUTS
           - Clears fixed top menu/logo/auth AND bottom arrows/counter/bottom nav
           - Every single photo frame fits its image's natural aspect ratio (0% crop)
       ====================================================================== */
    function renderPortraitPageContent(c, p, W, H) {
        applyCosmicBase(c, W, H, p.id);

        const scale = W / PORT_W;
        const CH = H / scale;
        const padX = 28;
        const innerW = PORT_W - padX * 2; // 664

        // Convert real CSS fixed UI heights into virtual 720px coordinates so NOTHING overlaps!
        const topCssPx = 108;  // clears fixed top navbar + compact 2026/2025 year pill bar
        const botCssPx = 132;  // clears fixed mobile bottom nav (58px) + arrows/counter (44px) + margin
        const topY = Math.round(topCssPx / scale);
        const botPad = Math.round(botCssPx / scale);
        const safeH = Math.max(540, CH - topY - botPad);
        const gap = clamp(Math.round(safeH * 0.020), 14, 22);
        const safeBottom = topY + safeH;

        // Full-bleed edge backdrops
        switch (p.layout) {
            case 'cover':
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.28)', 8);
                drawOuterBorder(c, W, H, 'rgba(176, 38, 255, 0.18)', 14);
                break;
            case 'fullbleed-moody': {
                drawImageCover(c, p.hero, 0, 0, W, H, 0.5, p.heroFocusY);
                const g = c.createLinearGradient(0, 0, 0, H);
                g.addColorStop(0, 'rgba(5, 4, 20, 0.90)');
                g.addColorStop(0.45, 'rgba(10, 8, 30, 0.66)');
                g.addColorStop(1, 'rgba(5, 4, 20, 0.92)');
                c.fillStyle = g;
                c.fillRect(0, 0, W, H);
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.36)', 10);
                break;
            }
            case 'closing-calendar':
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.24)', 10);
                break;
        }

        c.save();
        c.scale(scale, scale);

        switch (p.layout) {

            // ── PAGE 1: FULL-HEIGHT COVER ──────────────────────────────────
            case 'cover': {
                const pillW = Math.min(innerW - 24, 588);
                const pillX = (PORT_W - pillW) / 2;
                const pillY = topY + 12;
                c.save();
                c.fillStyle = 'rgba(0, 242, 254, 0.12)';
                c.strokeStyle = 'rgba(0, 242, 254, 0.50)';
                c.lineWidth = 1.5;
                roundRectPath(c, pillX, pillY, pillW, 44, 22);
                c.fill();
                c.stroke();
                c.restore();

                c.textBaseline = 'middle';
                drawFittedTrackedText(c, p.kicker, 360, pillY + 22, pillW - 36, 14, 11, '"Orbitron", sans-serif', 700, 1.4, 'center', PR_CYAN);

                const titleY = pillY + 104;
                drawFittedOrbitron(c, p.title, 360, titleY, innerW - 12, 68, 38, 900, PR_CYAN, 'center');
                const scriptY = titleY + 78;
                drawGlowScript(c, p.script, 360, scriptY, 114, PR_PINK, 'center');

                const footerReserve = 128;
                const heroSlotTop = scriptY + 42;
                const heroSlotH = Math.max(220, safeBottom - footerReserve - heroSlotTop);
                const heroRect = drawMobilePhotoCard(c, p.hero, padX, heroSlotTop, innerW, heroSlotH, '', p.heroFocusY, 20, 1.50);

                const ruleY = heroRect.y + heroRect.h + 36;
                drawHairlineRule(c, 120, ruleY, 600, 'rgba(0, 242, 254, 0.50)');
                drawFittedTrackedText(c, p.subtitle, 360, ruleY + 34, innerW - 16, 15.5, 11, '"Inter", sans-serif', 600, 1.6, 'center', PR_TEXT);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 28px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.tagline, 360, ruleY + 78);
                break;
            }

            // ── PAGE 2: EDITORIAL INTRO (Exact 3:2 Photo + Card + Exact 3:2 Photo)
            case 'editorial-intro': {
                const bodyFont = '400 23px "Inter", sans-serif';
                const bodyLineH = 33;
                const bodyLines = countWrappedLines(c, p.body, innerW - 64, bodyFont);
                const cardH = Math.max(264, 198 + bodyLines * bodyLineH + 26);

                const remPhotoH = Math.max(260, safeH - cardH - gap * 2);
                const slot1H = Math.round(remPhotoH * 0.50);
                const slot2H = remPhotoH - slot1H;

                drawMobilePhotoCard(c, p.hero, padX, topY, innerW, slot1H, '', p.heroFocusY, 20, 1.50);

                const cardY = topY + slot1H + gap;
                drawMobileGlassBlock(c, padX, cardY, innerW, cardH, 20);
                c.textBaseline = 'middle';
                drawFittedTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 360, cardY + 34, innerW - 40, 15, 11.5, '"Orbitron", sans-serif', 700, 2.2, 'center', PR_CYAN_SOFT);
                drawFittedOrbitron(c, `${p.title[0]} ${p.title[1]}`, 360, cardY + 86, innerW - 40, 44, 26, 800, PR_CYAN, 'center');
                drawGlowScript(c, p.script, 360, cardY + 136, 58, PR_PINK, 'center');
                drawHairlineRule(c, 220, cardY + 166, 500, 'rgba(0, 242, 254, 0.42)');
                c.fillStyle = PR_TEXT;
                c.font = bodyFont;
                drawWrappedText(c, p.body, 360, cardY + 202, innerW - 64, bodyLineH, 'center');

                drawMobilePhotoCard(c, p.polaroid, padX, cardY + cardH + gap, innerW, slot2H, p.polaroidCaption, 0.35, 20, 1.50);
                break;
            }

            // ── PAGE 3: CHIEF COORDINATOR SPOTLIGHT (Exact 2:3 Arch + Card + Exact 3:2 Photo)
            case 'spotlight-editorial': {
                const quoteFont = 'italic 500 24px "Cormorant Garamond", serif';
                const quoteLineH = 32;
                const quoteLines = countWrappedLines(c, p.quote, innerW - 64, quoteFont);
                const midH = Math.max(296, 252 + quoteLines * quoteLineH + 22);

                const remH = Math.max(280, safeH - midH - gap * 2);
                const archH = Math.min(Math.round(remH * 0.56), 440);
                const archW = Math.round(archH * (2 / 3)); // exact 2:3 portrait ratio!
                const ax = (PORT_W - archW) / 2;
                const ay = topY;

                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.42)';
                c.shadowBlur = 28;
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
                drawImageCover(c, p.portrait, ix, iy, iw, ih, 0.5, 0.16);
                c.restore();

                const midY = ay + archH + gap;
                drawMobileGlassBlock(c, padX, midY, innerW, midH, 20);
                c.textBaseline = 'middle';
                drawFittedTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 360, midY + 30, innerW - 40, 15, 11.5, '"Orbitron", sans-serif', 700, 2.2, 'center', PR_CYAN_SOFT);
                drawFittedOrbitron(c, `${p.title[0]} ${p.title[1]}`, 360, midY + 76, innerW - 40, 44, 26, 900, PR_CYAN, 'center');
                drawGlowScript(c, p.script, 360, midY + 124, 54, PR_PINK, 'center');
                drawHairlineRule(c, 220, midY + 152, 500, 'rgba(0, 242, 254, 0.45)');
                drawFittedOrbitron(c, p.name.toUpperCase(), 360, midY + 186, innerW - 44, 24, 16, 800, '#ffffff', 'center', 1.0);
                drawFittedTrackedText(c, p.role, 360, midY + 218, innerW - 44, 15, 11.5, '"Inter", sans-serif', 600, 2.2, 'center', PR_CYAN_SOFT);
                c.fillStyle = PR_TEXT_MUTED;
                c.font = quoteFont;
                drawWrappedText(c, p.quote, 360, midY + 258, innerW - 64, quoteLineH, 'center');

                const botY = midY + midH + gap;
                drawMobilePhotoCard(c, p.polaroid, padX, botY, innerW, Math.max(120, safeBottom - botY), p.polaroidCaption, 0.40, 20, 1.50);
                break;
            }

            // ── PAGE 4: SPONSORSHIP & TREASURY (Full-Width 3:2 Banner + 3-Col Portraits)
            case 'trio-polaroid': {
                const afterHead = drawMobileHeader(c, 360, topY, innerW - 12, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 42);
                const availAfterHead = safeBottom - afterHead - gap * 2;
                const bannerH = Math.min(Math.round(innerW / 1.50), Math.round(availAfterHead * 0.50));
                drawMobilePhotoCard(c, p.banner, padX, afterHead + gap, innerW, bannerH, '', p.bannerFocusY, 18, 1.50);

                const rowY = afterHead + gap + bannerH + gap;
                const rowH = Math.max(220, safeBottom - rowY);
                const colGap = 14;
                const colW = (innerW - colGap * 2) / 3;
                p.people.forEach((person, i) => {
                    drawMobileMemberCard(c, person.src, padX + i * (colW + colGap), rowY, colW, rowH, person.name, person.role);
                });
                break;
            }

            // ── PAGE 5: FULL-BLEED MOODY NIGHT (Sequential + Full 3:2 Polaroid)
            case 'fullbleed-moody': {
                let cy = topY + 20;
                c.save();
                c.shadowColor = 'rgba(0, 0, 0, 0.90)';
                c.shadowBlur = 14;
                c.shadowOffsetY = 2;
                c.textBaseline = 'middle';
                drawFittedTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 360, cy, innerW - 24, 15.5, 11.5, '"Orbitron", sans-serif', 700, 2.6, 'center', '#9ef9ff');
                c.restore();

                const titleSize = safeH < 900 ? 64 : 82;
                cy += titleSize * 0.85;
                c.save();
                c.shadowColor = 'rgba(0, 0, 0, 0.86)';
                c.shadowBlur = 18;
                c.shadowOffsetY = 4;
                c.textAlign = 'center';
                c.font = `900 ${titleSize}px "Orbitron", sans-serif`;
                c.fillStyle = PR_CYAN;
                c.fillText(p.title[0], 360, cy);
                cy += titleSize * 0.96;
                c.fillStyle = '#ffffff';
                c.fillText(p.title[1], 360, cy);
                cy += Math.round(titleSize * 0.88);
                c.font = `400 ${Math.round(titleSize * 1.12)}px "Pinyon Script", cursive`;
                c.fillStyle = '#ff68b8';
                c.fillText(p.script, 360, cy);
                c.restore();

                cy += 42;
                drawHairlineRule(c, 220, cy, 500, 'rgba(0, 242, 254, 0.85)');

                const capFont = 'italic 500 26px "Cormorant Garamond", serif';
                const capLineH = 35;
                const capLines = countWrappedLines(c, p.caption, innerW - 76, capFont);
                const boxH = 26 + capLines * capLineH + 14;
                const boxY = cy + 20;

                c.save();
                roundRectPath(c, padX + 12, boxY, innerW - 24, boxH, 16);
                c.fillStyle = 'rgba(5, 4, 20, 0.68)';
                c.fill();
                c.strokeStyle = 'rgba(0, 242, 254, 0.32)';
                c.lineWidth = 1.2;
                c.stroke();
                c.restore();

                c.fillStyle = '#ffffff';
                c.font = capFont;
                c.textBaseline = 'middle';
                drawWrappedText(c, p.caption, 360, boxY + 26, innerW - 76, capLineH, 'center');

                const pY = boxY + boxH + gap;
                drawMobilePhotoCard(c, p.polaroid, padX, pY, innerW, Math.max(180, safeBottom - pY), p.polaroidCaption, 0.35, 20, 1.50);
                break;
            }

            // ── PAGE 6: PUBLICITY (Exact 3:2 Group Card + 2 Exact 2:3 Portraits)
            case 'dual-split-torn': {
                const noteFont = 'italic 400 22px "Cormorant Garamond", serif';
                const noteLines = countWrappedLines(c, p.note, innerW - 44, noteFont);
                const noteReserve = 24 + noteLines * 30;
                const availPhotosH = Math.max(320, safeH - 138 - noteReserve - gap * 2);
                const heroH = Math.min(Math.round(innerW / 1.50), Math.round(availPhotosH * 0.44));
                drawMobilePhotoCard(c, p.hero, padX, topY, innerW, heroH, '', p.heroFocusY, 20, 1.50);

                const afterHead = drawMobileHeader(c, 360, topY + heroH + gap, innerW - 12, `${p.numeral}  ·  ${p.kicker}`, p.title, p.script, 48);
                const cardsY = afterHead + 8;
                const cardsH = Math.max(220, safeBottom - cardsY - noteReserve);
                const colW = (innerW - 22) / 2;
                drawMobileMemberCard(c, p.people[0].src, padX, cardsY, colW, cardsH, p.people[0].name, p.people[0].role);
                drawMobileMemberCard(c, p.people[1].src, padX + colW + 22, cardsY, colW, cardsH, p.people[1].name, p.people[1].role);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = noteFont;
                c.textBaseline = 'middle';
                drawWrappedText(c, p.note, 360, cardsY + cardsH + 26, innerW - 44, 30, 'center');
                break;
            }

            // ── PAGE 7: MOMENTS IN MOTION (Full-Width 3:2 + 2-Col Landscape Pair)
            case 'scrapbook-mosaic': {
                const afterHead = drawMobileHeader(c, 360, topY, innerW - 12, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 42);
                const noteFont = 'italic 400 22px "Cormorant Garamond", serif';
                const noteLines = countWrappedLines(c, p.note, innerW - 44, noteFont);
                const noteReserve = 24 + noteLines * 30;

                const availPhotosH = Math.max(320, safeBottom - afterHead - 8 - gap - noteReserve);
                const topPhotoH = Math.min(Math.round(innerW / 1.50) + 42, Math.round(availPhotosH * 0.62));
                const rowH = Math.max(160, availPhotosH - topPhotoH);
                const colW = (innerW - 22) / 2;

                const topPhotoY = afterHead + 8;
                drawMobilePhotoCard(c, p.photoMain, padX, topPhotoY, innerW, topPhotoH, p.mainCaption, 0.34, 20, 1.50);

                const rowY = topPhotoY + topPhotoH + gap;
                drawMobilePhotoCard(c, p.photoCutout, padX, rowY, colW, rowH, p.marginTag, 0.34, 18, 1.43);
                drawMobilePhotoCard(c, p.photoSide, padX + colW + 22, rowY, colW, rowH, p.sideCaption, 0.34, 18, 1.50);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = noteFont;
                c.textBaseline = 'middle';
                drawWrappedText(c, p.note, 360, rowY + rowH + 26, innerW - 44, 30, 'center');
                break;
            }

            // ── PAGE 8: EVENTS COORDINATORS (3-Col Portraits + Full-Width 3:2 Team Photo)
            case 'trio-editorial-strip': {
                const afterHead = drawMobileHeader(c, 360, topY, innerW - 12, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 44);
                const availAfterHead = safeBottom - afterHead - gap * 2;
                const rowH = Math.max(220, Math.round(availAfterHead * 0.45));
                const colGap = 14;
                const colW = (innerW - colGap * 2) / 3;
                p.people.forEach((person, i) => {
                    drawMobileMemberCard(c, person.src, padX + i * (colW + colGap), afterHead + gap, colW, rowH, person.name, person.role);
                });

                const stripY = afterHead + gap + rowH + gap;
                drawMobilePhotoCard(c, p.strip, padX, stripY, innerW, Math.max(160, safeBottom - stripY), 'events team', p.stripFocusY, 20, 1.50);
                break;
            }

            // ── PAGE 9: WORLDS UNBOUND (Full-Width 3:2 Hero + 2-Col 3:2 Gallery)
            case 'triptych-collage': {
                const bodyFont = 'italic 400 23px "Cormorant Garamond", serif';
                const bodyLines = countWrappedLines(c, p.body, innerW - 44, bodyFont);
                const bodyH = 18 + bodyLines * 32;

                const availPhotosH = Math.max(320, safeH - 138 - bodyH - gap * 2);
                const heroH = Math.min(Math.round(innerW / 1.50), Math.round(availPhotosH * 0.58));
                drawMobilePhotoCard(c, p.hero, padX, topY, innerW, heroH, '', 0.34, 20, 1.50);

                const afterHead = drawMobileHeader(c, 360, topY + heroH + gap, innerW - 12, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 44);
                c.fillStyle = PR_TEXT_MUTED;
                c.font = bodyFont;
                c.textBaseline = 'middle';
                drawWrappedText(c, p.body, 360, afterHead + 18, innerW - 44, 32, 'center');

                const galY = afterHead + bodyH + gap;
                const galH = Math.max(160, safeBottom - galY);
                const colW = (innerW - 22) / 2;
                drawMobilePhotoCard(c, p.strip, padX, galY, colW, galH, 'startup expo', 0.42, 18, 1.50);
                drawMobilePhotoCard(c, p.polaroid, padX + colW + 22, galY, colW, galH, p.polaroidCaption, 0.34, 18, 1.50);
                break;
            }

            // ── PAGE 10: WEB, DESIGN & MEDIA (Exact 3:2 Banner + Non-Overlapping 2+1 Rings)
            case 'studio-grid': {
                const afterHead = drawMobileHeader(c, 360, topY, innerW - 12, `SECTION ${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]}`, p.script, 36);
                const bannerY = afterHead + 8;
                const bannerSlotH = Math.min(Math.round(innerW / 1.50), Math.round(safeH * 0.33));
                const drawnBanner = drawMobilePhotoCard(c, p.banner, padX, bannerY, innerW, bannerSlotH, '', p.bannerFocusY, 18, 1.50);

                const noteReserve = 42;
                const ringZoneY = drawnBanner.y + drawnBanner.h + gap;
                const ringZoneH = Math.max(260, safeBottom - ringZoneY - noteReserve);
                const captionH = 64;
                const rFromH = Math.floor((ringZoneH - 2 * captionH - 24) / 4);
                const rFromW = Math.floor(innerW * 0.16);
                const r = clamp(Math.min(rFromH, rFromW), 44, 88);

                const row1CenterY = ringZoneY + r + 8;
                const row2CenterY = ringZoneY + (2 * r + captionH) + 22 + r;

                const positions = [
                    { cx: 196, cy: row1CenterY },
                    { cx: 524, cy: row1CenterY },
                    { cx: 360, cy: row2CenterY }
                ];
                p.people.forEach((person, i) => {
                    const slot = positions[i];
                    drawNeonRingPortrait(c, person.src, slot.cx, slot.cy, r, 0.16);
                    const ny = drawGlowWrappedName(c, person.name, slot.cx, slot.cy + r + 24, 270, 18, '700 14px "Orbitron", sans-serif');
                    c.fillStyle = PR_TEXT_MUTED;
                    c.textBaseline = 'middle';
                    drawFittedTrackedText(c, person.role, slot.cx, ny + 6, 260, 13.5, 11, '"Inter", sans-serif', 500, 0.5, 'center');
                });

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 21px "Cormorant Garamond", serif';
                c.textBaseline = 'middle';
                drawWrappedText(c, p.note, 360, safeBottom - 16, innerW - 44, 28, 'center');
                break;
            }

            // ── PAGE 11: HOSPITALITY & LOGISTICS (2-Col 3:2 Groups + 2-Col 2:3 Portraits)
            case 'hospitality-collage': {
                const afterHead = drawMobileHeader(c, 360, topY, innerW - 12, `${p.numeral}  ·  ${p.kicker}`, `${p.title[0]} ${p.title[1]} ${p.title[2]}`, p.script, 38);
                const noteFont = 'italic 400 22px "Cormorant Garamond", serif';
                const noteLines = countWrappedLines(c, p.note, innerW - 44, noteFont);
                const noteReserve = 24 + noteLines * 30;

                const avail = Math.max(320, safeBottom - afterHead - 8 - gap - noteReserve);
                const colW = (innerW - 22) / 2;
                const gH = Math.min(Math.round(colW / 1.50) + 42, Math.round(avail * 0.36));
                const cH = Math.max(200, avail - gH);

                const gY = afterHead + 8;
                drawMobilePhotoCard(c, p.groupTop, padX, gY, colW, gH, 'welcoming guests', 0.34, 18, 1.50);
                drawMobilePhotoCard(c, p.groupBottom, padX + colW + 22, gY, colW, gH, 'quiet dedication', 0.34, 18, 1.50);

                const cY = gY + gH + gap;
                drawMobileMemberCard(c, p.people[0].src, padX, cY, colW, cH, p.people[0].name, p.people[0].role);
                drawMobileMemberCard(c, p.people[1].src, padX + colW + 22, cY, colW, cH, p.people[1].name, p.people[1].role);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = noteFont;
                c.textBaseline = 'middle';
                drawWrappedText(c, p.note, 360, cY + cH + 26, innerW - 44, 30, 'center');
                break;
            }

            // ── PAGE 12: CLOSING SAVE-THE-DATE CALENDAR (Exact 3:2 / 1.40 Photos)
            case 'closing-calendar': {
                const colW = (innerW - 22) / 2;
                const tagFont = 'italic 500 23px "Cormorant Garamond", serif';
                const tagLines = countWrappedLines(c, FEST_CALENDAR_CONFIG.tagline, innerW - 36, tagFont);
                const footReserve = 42 + tagLines * 30 + 34;

                const headH = 148;
                const remH = Math.max(380, safeH - headH - footReserve - gap * 2);
                const pH = Math.min(Math.round(colW / 1.40) + 42, Math.round(remH * 0.38));
                const calH = clamp(remH - pH, 240, 420);

                drawMobilePhotoCard(c, p.photoLeft, padX, topY, colW, pH, 'unforgettable nights', 0.42, 18, 1.50);
                drawMobilePhotoCard(c, p.photoRight, padX + colW + 22, topY, colW, pH, p.polaroidCaption, 0.44, 18, 1.40);

                const headY = topY + pH + gap;
                c.textBaseline = 'middle';
                drawFittedTrackedText(c, p.kicker, 360, headY + 14, innerW - 24, 14.5, 11, '"Orbitron", sans-serif', 700, 2.2, 'center', PR_CYAN_SOFT);
                drawGlowScript(c, p.script, 360, headY + 64, 70, PR_PINK, 'center');
                drawFittedOrbitron(c, p.title, 360, headY + 116, innerW - 24, 48, 30, 900, PR_CYAN, 'center', 2.2);

                const cTop = headY + headH;
                const calW = innerW - 12;
                const calX = padX + 6;

                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.30)';
                c.shadowBlur = 28;
                roundRectPath(c, calX, cTop, calW, calH, 20);
                c.fillStyle = 'rgba(8, 6, 30, 0.90)';
                c.fill();
                c.strokeStyle = 'rgba(0, 242, 254, 0.48)';
                c.lineWidth = 1.6;
                c.stroke();
                c.restore();

                if (p.closingHeading) {
                    c.textBaseline = 'middle';
                    drawFittedOrbitron(c, p.closingHeading, 360, cTop + calH * 0.28, calW - 60, 40, 24, 900, PR_CYAN, 'center', 2.8);
                    drawHairlineRule(c, calX + 64, cTop + calH * 0.44, calX + calW - 64, 'rgba(0, 242, 254, 0.36)');
                    drawFittedTrackedText(c, p.closingDate, 360, cTop + calH * 0.57, calW - 60, 17, 12, '"Orbitron", sans-serif', 700, 2.0, 'center', '#ffffff');
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = 'italic 500 26px "Cormorant Garamond", serif';
                    drawWrappedText(c, p.closingLine, 360, cTop + calH * 0.72, calW - 72, 34, 'center');
                    break;
                }

                drawFittedOrbitron(c, FEST_CALENDAR_CONFIG.monthLabel.toUpperCase(), 360, cTop + 38, calW - 48, 20, 15, 700, PR_CYAN, 'center', 2.6);
                drawHairlineRule(c, calX + 36, cTop + 64, calX + calW - 36, 'rgba(0, 242, 254, 0.28)');

                const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
                const gridLeft = calX + 48;
                const gridRight = calX + calW - 48;
                const colStep = (gridRight - gridLeft) / 6;

                c.fillStyle = 'rgba(219, 231, 255, 0.72)';
                c.font = '700 14px "Orbitron", sans-serif';
                c.textAlign = 'center';
                c.textBaseline = 'middle';
                days.forEach((d, idx) => c.fillText(d, gridLeft + idx * colStep, cTop + 92));

                const firstDay = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex, 1).getDay();
                const monOffset = (firstDay + 6) % 7;
                const daysInMonth = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex + 1, 0).getDate();
                const highlightSet = new Set(FEST_CALENDAR_CONFIG.highlightDays);
                const rowStep = clamp((calH - 134) / 3.8, 34, 62);
                const dotR = clamp(Math.round(rowStep * 0.40), 15, 22);

                for (let day = 1; day <= daysInMonth; day++) {
                    const pos = monOffset + (day - 1);
                    const row = Math.floor(pos / 7);
                    const col = pos % 7;
                    const dx = gridLeft + col * colStep;
                    const dy = cTop + 128 + row * rowStep;

                    if (highlightSet.has(day)) {
                        c.save();
                        const hg = c.createLinearGradient(dx - dotR, dy - dotR, dx + dotR, dy + dotR);
                        hg.addColorStop(0, PR_CYAN);
                        hg.addColorStop(0.55, PR_BLUE);
                        hg.addColorStop(1, PR_PURPLE);
                        c.fillStyle = hg;
                        c.shadowColor = 'rgba(0, 242, 254, 0.80)';
                        c.shadowBlur = 16;
                        c.beginPath();
                        c.arc(dx, dy, dotR, 0, Math.PI * 2);
                        c.fill();
                        c.fillStyle = '#050414';
                        c.font = `800 ${clamp(dotR - 5, 13, 16)}px "Orbitron", sans-serif`;
                        c.fillText(String(day), dx, dy + 0.5);
                        c.restore();
                    } else {
                        c.fillStyle = PR_TEXT;
                        c.font = '500 16.5px "Inter", sans-serif';
                        c.fillText(String(day), dx, dy + 0.5);
                    }
                }

                const footY = cTop + calH + 28;
                drawFittedOrbitron(c, FEST_CALENDAR_CONFIG.dateRangeText, 360, footY, innerW - 24, 18, 13, 700, '#ffffff', 'center', 2.2);
                c.fillStyle = PR_TEXT_MUTED;
                c.font = tagFont;
                const afterTag = drawWrappedText(c, FEST_CALENDAR_CONFIG.tagline, 360, footY + 34, innerW - 36, 30, 'center');
                drawFittedTrackedText(c, FEST_CALENDAR_CONFIG.venueText, 360, afterTag + 6, innerW - 24, 13.5, 11, '"Orbitron", sans-serif', 600, 2.2, 'center', PR_CYAN_SOFT);
                break;
            }
        }

        c.restore();
    }

    /* ======================================================================
       7B-ALT. 2025 EDITION DESKTOP LAYOUTS
               Same multiverse theme, refreshed frame geometry & compositions
       ====================================================================== */
    function renderPageContent2025(c, p, W, H) {
        applyCosmicBase(c, W, H, p.id + 20);

        const topSafe = 112;
        const bottomSafe = 14;
        const sideSafe = 12;
        const availW = Math.max(640, W - sideSafe * 2);
        const availH = Math.max(360, H - topSafe - bottomSafe);
        const scale = Math.min(availW / ART_W, availH / ART_H);
        const ox = sideSafe + (availW - ART_W * scale) * 0.5;
        const oy = topSafe + (availH - ART_H * scale) * 0.5;

        // Subtle alternate ambient panel accents per spread
        switch (p.layout) {
            case 'cover':
                c.fillStyle = 'rgba(176, 38, 255, 0.08)';
                c.fillRect(0, 0, W * 0.52, H);
                drawOuterBorder(c, W, H, 'rgba(236, 72, 153, 0.24)', 18);
                break;
            case 'fullbleed-moody':
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.30)', 20);
                break;
            case 'closing-calendar':
                drawOuterBorder(c, W, H, 'rgba(176, 38, 255, 0.26)', 20);
                break;
        }

        c.save();
        c.translate(ox, oy);
        c.scale(scale, scale);

        switch (p.layout) {

            // PAGE 1 — REVERSED COVER (Chamfered frame LEFT, Title block RIGHT)
            case 'cover': {
                drawChamferPhoto(c, p.hero, 54, 152, 636, 424, 30, p.heroFocusY);

                const rightX = 736;
                const textMaxW = 492;
                const colCenter = rightX + textMaxW / 2;

                c.save();
                c.fillStyle = 'rgba(236, 72, 153, 0.12)';
                c.strokeStyle = 'rgba(236, 72, 153, 0.50)';
                c.lineWidth = 1.2;
                roundRectPath(c, rightX + 12, 168, 468, 38, 19);
                c.fill();
                c.stroke();
                c.restore();

                c.textBaseline = 'middle';
                drawFittedTrackedText(c, p.kicker, colCenter, 187, 438, 12.5, 9.5, '"Orbitron", sans-serif', 700, 1.4, 'center', '#ff99cc');
                drawFittedOrbitron(c, p.title, colCenter, 274, textMaxW, 62, 36, 900, PR_CYAN, 'center');
                drawGlowScript(c, p.script, colCenter, 368, 118, PR_PINK, 'center');
                drawHairlineRule(c, rightX + 24, 428, rightX + textMaxW - 24, 'rgba(236, 72, 153, 0.52)');
                drawFittedTrackedText(c, p.subtitle, colCenter, 470, textMaxW, 14, 10, '"Inter", sans-serif', 600, 1.6, 'center', PR_TEXT);
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 27px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.tagline, colCenter, 522);
                break;
            }

            // PAGE 2 — OPENING NOTE (Text LEFT, Bracketed Photo Stack RIGHT)
            case 'editorial-intro': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 14px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 58, 92, 2.6, 'left');
                drawFittedOrbitron(c, p.title[0], 54, 162, 520, 56, 36, 800, PR_CYAN, 'left');
                drawFittedOrbitron(c, p.title[1], 54, 224, 520, 56, 36, 800, '#ffffff', 'left');
                drawGlowScript(c, p.script, 62, 290, 56, PR_PINK, 'left');
                drawHairlineRule(c, 58, 326, 250, 'rgba(0, 242, 254, 0.55)');
                c.fillStyle = PR_TEXT;
                c.font = '400 21px "Inter", sans-serif';
                drawWrappedText(c, p.body, 58, 366, 512, 31, 'left');

                drawCornerBracketPhoto(c, p.hero, 636, 74, 582, 388, p.heroFocusY, 14);
                drawChamferPhoto(c, p.polaroid, 780, 496, 336, 224, 18, 0.34);
                break;
            }

            // PAGE 3 — CHIEF COORDINATOR (Spotlight LEFT, Chamfered Portrait RIGHT)
            case 'spotlight-editorial': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 14px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 58, 92, 2.6, 'left');
                drawGlowOrbitron(c, p.title[0], 54, 178, '900 66px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 54, 250, '900 66px "Orbitron", sans-serif', '#ffffff', 'left');
                drawGlowScript(c, p.script, 62, 320, 64, PR_PINK, 'left');
                drawHairlineRule(c, 58, 360, 310, 'rgba(176, 38, 255, 0.65)');
                drawGlowOrbitron(c, p.name.toUpperCase(), 58, 408, '800 26px "Orbitron", sans-serif', '#ffffff', 'left', 1.4);
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '600 15px "Inter", sans-serif';
                drawTrackedText(c, p.role, 58, 444, 2.2, 'left');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 23px "Cormorant Garamond", serif';
                drawWrappedText(c, p.quote, 58, 492, 420, 33, 'left');

                drawCornerBracketPhoto(c, p.polaroid, 504, 486, 268, 178, 0.38, 12);
                drawChamferPhoto(c, p.portrait, 810, 62, 412, 618, 30, p.portraitFocusY);
                break;
            }

            // PAGE 4 — SPONSORSHIP & TREASURY (Straight Neon Cards + Centered Top Banner)
            case 'trio-polaroid': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 640, 42, 2.6, 'center');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 640, 96, '800 44px "Orbitron", sans-serif', PR_CYAN, 'center');
                drawCornerBracketPhoto(c, p.banner, 424, 134, 432, 288, p.bannerFocusY, 12);

                const xs = [180, 536, 892];
                p.people.forEach((person, i) => {
                    const bx = xs[i];
                    drawChamferPhoto(c, person.src, bx, 448, 200, 210, 18, 0.18);
                    drawGlowOrbitron(c, person.name.toUpperCase(), bx + 100, 686, '700 13px "Orbitron", sans-serif', PR_CYAN, 'center', 0.6);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, bx + 100, 710, 0.6, 'center');
                });
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 20px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.note, 640, 744);
                break;
            }

            // PAGE 5 — ECHOES OF 2025 (Feature Card LEFT, Headlines RIGHT)
            case 'fullbleed-moody': {
                drawChamferPhoto(c, p.polaroid, 58, 174, 576, 384, 28, 0.35);

                const rx = 690;
                c.fillStyle = '#9ef9ff';
                c.font = '700 14.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, rx, 130, 2.6, 'left');
                drawGlowOrbitron(c, p.title[0], rx, 232, '900 84px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], rx, 326, '900 84px "Orbitron", sans-serif', '#ffffff', 'left');
                drawGlowScript(c, p.script, rx + 6, 418, 80, PR_PINK, 'left');
                drawHairlineRule(c, rx, 470, rx + 210, 'rgba(0, 242, 254, 0.72)');
                c.save();
                roundRectPath(c, rx - 4, 496, 530, 118, 16);
                c.fillStyle = 'rgba(10, 7, 32, 0.72)';
                c.fill();
                c.strokeStyle = 'rgba(0, 242, 254, 0.28)';
                c.lineWidth = 1.2;
                c.stroke();
                c.restore();
                c.fillStyle = '#ffffff';
                c.font = 'italic 500 25px "Cormorant Garamond", serif';
                drawWrappedText(c, p.caption, rx + 18, 534, 488, 35, 'left');
                break;
            }

            // PAGE 6 — PUBLICITY (2 Arch Portraits LEFT, Wide Team Card & Title RIGHT)
            case 'dual-split-torn': {
                c.fillStyle = PR_CYAN;
                c.font = '700 14px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 640, 42, 2.8, 'center');

                const archCards = [
                    { x: 52, y: 102, w: 280, h: 420 },
                    { x: 368, y: 102, w: 280, h: 420 }
                ];
                p.people.forEach((person, i) => {
                    const box = archCards[i];
                    drawArchFramePhoto(c, person.src, box.x, box.y, box.w, box.h, 0.18);
                    drawGlowOrbitron(c, person.name.toUpperCase(), box.x + box.w / 2, box.y + box.h + 36, '700 14px "Orbitron", sans-serif', PR_CYAN, 'center', 0.6);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 13px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, box.y + box.h + 62, 0.6, 'center');
                });

                drawCornerBracketPhoto(c, p.hero, 694, 88, 534, 356, p.heroFocusY, 14);
                drawGlowOrbitron(c, p.title, 694, 514, '900 58px "Orbitron", sans-serif', PR_CYAN, 'left', 3.4);
                drawGlowScript(c, p.script, 698, 578, 56, PR_PINK, 'left');
                drawHairlineRule(c, 696, 612, 870, 'rgba(139, 92, 246, 0.65)');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 696, 646, 510, 30, 'left');
                break;
            }

            // PAGE 7 — FRAMES FROM 2025 (Clean Straight 3-Photo Editorial Grid)
            case 'scrapbook-mosaic': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 60, 62, 2.4, 'left');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 56, 124, '900 52px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 1224, 124, 56, PR_PINK, 'right');

                drawCornerBracketPhoto(c, p.photoMain, 56, 178, 666, 444, 0.34, 16);
                drawChamferPhoto(c, p.photoCutout, 762, 178, 462, 260, 20, 0.36);
                drawCornerBracketPhoto(c, p.photoSide, 762, 468, 462, 250, 0.35, 14);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 58, 666, 660, 30, 'left');
                break;
            }

            // PAGE 8 — EVENTS COORDINATORS (Wide Banner TOP, 3 Arch Portraits BOTTOM)
            case 'trio-editorial-strip': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 640, 40, 2.6, 'center');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 640, 96, '800 46px "Orbitron", sans-serif', PR_CYAN, 'center');
                drawCornerBracketPhoto(c, p.strip, 412, 132, 456, 260, p.stripFocusY, 14);

                const xs = [180, 534, 888];
                p.people.forEach((person, i) => {
                    const bx = xs[i];
                    drawArchFramePhoto(c, person.src, bx, 420, 196, 250, 0.18);
                    drawGlowOrbitron(c, person.name.toUpperCase(), bx + 98, 698, '700 13px "Orbitron", sans-serif', PR_CYAN, 'center', 0.6);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, bx + 98, 722, 0.6, 'center');
                });
                break;
            }

            // PAGE 9 — BEYOND THE STAGE (Clean 3-Card Showcase Row)
            case 'triptych-collage': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 640, 58, 2.2, 'center');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 640, 124, '900 56px "Orbitron", sans-serif', PR_CYAN, 'center');
                drawGlowScript(c, p.script, 640, 186, 56, PR_PINK, 'center');

                const cards = [
                    { src: p.hero, label: 'MAIN STAGE' },
                    { src: p.strip, label: 'INNOVATION & TECH' },
                    { src: p.polaroid, label: p.polaroidCaption.toUpperCase() }
                ];
                cards.forEach((item, i) => {
                    const cx = 56 + i * 398;
                    drawCornerBracketPhoto(c, item.src, cx, 246, 372, 248, 0.36, 14);
                    c.fillStyle = PR_CYAN_SOFT;
                    c.font = '700 12.5px "Orbitron", sans-serif';
                    drawTrackedText(c, item.label, cx + 186, 528, 1.8, 'center');
                });

                drawHairlineRule(c, 420, 580, 860, 'rgba(0, 242, 254, 0.42)');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 24px "Cormorant Garamond", serif';
                drawWrappedText(c, p.body, 640, 624, 820, 34, 'center');
                break;
            }

            // PAGE 10 — WEB, DESIGN & MEDIA (3 Rounded-Square Badges LEFT, Banner RIGHT)
            case 'studio-grid': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `SECTION ${p.numeral}  ·  ${p.kicker}`, 52, 52, 2.2, 'left');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 48, 114, '800 40px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 1232, 114, 54, PR_PINK, 'right');

                const slots = [
                    { x: 94, y: 188, w: 176, h: 176 },
                    { x: 320, y: 188, w: 176, h: 176 },
                    { x: 207, y: 446, w: 176, h: 176 }
                ];
                p.people.forEach((person, i) => {
                    const s = slots[i];
                    drawChamferPhoto(c, person.src, s.x, s.y, s.w, s.h, 24, 0.16);
                    drawGlowOrbitron(c, person.name.toUpperCase(), s.x + s.w / 2, s.y + s.h + 26, '700 13px "Orbitron", sans-serif', PR_CYAN, 'center', 0.5);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12px "Inter", sans-serif';
                    drawTrackedText(c, person.role, s.x + s.w / 2, s.y + s.h + 48, 0.5, 'center');
                });

                drawCornerBracketPhoto(c, p.banner, 594, 212, 636, 424, p.bannerFocusY, 16);
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22px "Cormorant Garamond", serif';
                c.textAlign = 'right';
                c.fillText(p.note, 1228, 686);
                break;
            }

            // PAGE 11 — HOSPITALITY & LOGISTICS (Stacked Groups LEFT, Arch Portraits RIGHT)
            case 'hospitality-collage': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 52, 54, 2.2, 'left');
                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]} ${p.title[2]}`, 48, 114, '900 44px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 1228, 114, 52, PR_PINK, 'right');

                drawCornerBracketPhoto(c, p.groupTop, 56, 174, 412, 240, 0.34, 14);
                drawCornerBracketPhoto(c, p.groupBottom, 56, 444, 412, 240, 0.34, 14);

                const pCards = [
                    { x: 546, y: 174, w: 288, h: 432 },
                    { x: 906, y: 174, w: 288, h: 432 }
                ];
                p.people.forEach((person, i) => {
                    const box = pCards[i];
                    drawArchFramePhoto(c, person.src, box.x, box.y, box.w, box.h, 0.18);
                    drawGlowOrbitron(c, person.name.toUpperCase(), box.x + box.w / 2, box.y + box.h + 32, '700 13.5px "Orbitron", sans-serif', PR_CYAN, 'center', 0.6);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, box.y + box.h + 56, 0.6, 'center');
                });
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 20.5px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.note, 640, 732);
                break;
            }

            // PAGE 12 — CLOSING ARCHIVE TRIBUTE (Glass Tribute Card LEFT, 2 Photo Cards RIGHT)
            case 'closing-calendar': {
                const lcx = 344;
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 14px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, p.kicker, lcx, 126, 2.6, 'center');
                drawGlowScript(c, p.script, lcx, 200, 96, PR_PINK, 'center');
                drawGlowOrbitron(c, p.title, lcx, 282, '900 58px "Orbitron", sans-serif', PR_CYAN, 'center', 3.0);

                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.24)';
                c.shadowBlur = 26;
                roundRectPath(c, 74, 344, 540, 266, 20);
                c.fillStyle = 'rgba(8, 6, 30, 0.88)';
                c.fill();
                c.strokeStyle = 'rgba(176, 38, 255, 0.52)';
                c.lineWidth = 1.6;
                c.stroke();
                c.restore();

                drawGlowOrbitron(c, p.closingHeading, lcx, 412, '800 32px "Orbitron", sans-serif', '#ffffff', 'center', 3.2);
                drawHairlineRule(c, 150, 450, 538, 'rgba(0, 242, 254, 0.42)');
                drawFittedTrackedText(c, p.closingDate, lcx, 492, 480, 15, 11, '"Orbitron", sans-serif', 700, 2.0, 'center', PR_CYAN_SOFT);
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 24px "Cormorant Garamond", serif';
                drawWrappedText(c, p.closingLine, lcx, 542, 460, 34, 'center');

                drawChamferPhoto(c, p.photoLeft, 680, 94, 540, 280, 24, 0.42);
                drawCornerBracketPhoto(c, p.photoRight, 680, 412, 540, 280, 0.44, 16);
                break;
            }
        }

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
        if (currentYear === '2025') {
            renderPageContent2025(c, p, W, H);
            return;
        }
        applyCosmicBase(c, W, H, p.id);

        const topSafe = 112;
        const bottomSafe = 12;
        const sideSafe = 12;
        const availW = Math.max(640, W - sideSafe * 2);
        const availH = Math.max(360, H - topSafe - bottomSafe);
        const scale = Math.min(availW / ART_W, availH / ART_H);
        const ox = sideSafe + (availW - ART_W * scale) * 0.5;
        const oy = topSafe + (availH - ART_H * scale) * 0.5;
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
                // Balanced dark scrim tailored for warm-lit group1.webp so photo stays visible while text pops
                const g = c.createLinearGradient(0, 0, W, 0);
                g.addColorStop(0, 'rgba(5, 4, 20, 0.86)');
                g.addColorStop(0.50, 'rgba(10, 8, 30, 0.62)');
                g.addColorStop(1, 'rgba(6, 5, 24, 0.74)');
                c.fillStyle = g;
                c.fillRect(0, 0, W, H);
                drawOuterBorder(c, W, H, 'rgba(0, 242, 254, 0.36)', 22);
                break;
            }
            case 'dual-split-torn': {
                c.fillStyle = 'rgba(0, 242, 254, 0.05)';
                c.fillRect(0, 0, W, H * 0.58);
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
                const leftX = 48;
                const textMaxW = 490;
                const colCenter = leftX + textMaxW / 2;

                // Pill badge centered cleanly in left column
                c.save();
                c.fillStyle = 'rgba(0, 242, 254, 0.10)';
                c.strokeStyle = 'rgba(0, 242, 254, 0.44)';
                c.lineWidth = 1.2;
                roundRectPath(c, leftX + 6, 156, 478, 40, 20);
                c.fill();
                c.stroke();
                c.restore();

                let kickerSize = 12.5;
                const kickerSpacing = 1.4;
                while (kickerSize > 9.5) {
                    c.font = `700 ${kickerSize}px "Orbitron", sans-serif`;
                    const kw = c.measureText(p.kicker).width + kickerSpacing * Math.max(0, p.kicker.length - 1);
                    if (kw <= 448) break;
                    kickerSize -= 0.5;
                }
                c.fillStyle = PR_CYAN;
                c.font = `700 ${kickerSize}px "Orbitron", sans-serif`;
                c.textBaseline = 'middle';
                drawTrackedText(c, p.kicker, colCenter, 176, kickerSpacing, 'center');

                // Auto-fit Orbitron heading centered inside left column
                drawFittedOrbitron(c, p.title, colCenter, 266, textMaxW, 62, 36, 900, PR_CYAN, 'center');
                drawGlowScript(c, p.script, colCenter, 366, 124, PR_PINK, 'center');

                drawHairlineRule(c, leftX + 20, 428, leftX + textMaxW - 20, 'rgba(0, 242, 254, 0.48)');

                // Fit subtitle comfortably centered within left column width
                let subSize = 14.5;
                const subSpacing = 1.6;
                while (subSize > 10) {
                    c.font = `600 ${subSize}px "Inter", sans-serif`;
                    const subW = c.measureText(p.subtitle).width + subSpacing * Math.max(0, p.subtitle.length - 1);
                    if (subW <= textMaxW) break;
                    subSize -= 0.5;
                }
                c.fillStyle = PR_TEXT;
                c.font = `600 ${subSize}px "Inter", sans-serif`;
                drawTrackedText(c, p.subtitle, colCenter, 470, subSpacing, 'center');

                // Centered tagline directly beneath subtitle
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 28px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.tagline, colCenter, 524);

                if (p.edition) {
                    c.fillStyle = 'rgba(219, 231, 255, 0.62)';
                    c.font = '600 12.5px "Orbitron", sans-serif';
                    drawTrackedText(c, p.edition, colCenter, 668, 2.2, 'center');
                }

                // True 3:2 landscape container matching group1.webp (1024×682)
                drawFramedPhoto(c, p.hero, 564, 144, 672, 448, p.heroFocusY, 20);
                break;
            }

            // PAGE 2 — EDITORIAL INTRO
            case 'editorial-intro': {
                // Larger true 3:2 landscape container matching group2.webp (1024×682)
                drawFramedPhoto(c, p.hero, 44, 142, 588, 392, p.heroFocusY, 20);

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 14px "Orbitron", sans-serif';
                c.textBaseline = 'middle';
                drawTrackedText(c, p.kicker, 668, 72, 2.6, 'left');

                drawGlowOrbitron(c, p.title[0], 664, 140, '800 56px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 664, 200, '800 56px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 676, 264, 58, PR_PINK, 'left');

                drawHairlineRule(c, 668, 294, 832, 'rgba(139, 92, 246, 0.65)');

                c.fillStyle = PR_TEXT;
                c.font = '400 20px "Inter", sans-serif';
                drawWrappedText(c, p.body, 668, 322, 556, 28, 'left');

                // Larger polaroid positioned cleanly below body text with full caption visible
                drawPolaroid(c, p.polaroid, 944, 584, 324, 216, -2.6, p.polaroidCaption, {
                    pad: 10,
                    chin: 46,
                    focusY: 0.35,
                    tapeAngle: 7
                });
                break;
            }

            // PAGE 3 — CHIEF COORDINATOR SPOTLIGHT
            case 'spotlight-editorial': {
                // Larger arched glowing neon frame sized to exact 2:3 portrait ratio (senior.webp 610×915)
                const ax = 64, ay = 62, aw = 428, ah = 642;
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
                drawImageCover(c, p.portrait, ix, iy, iw, ih, 0.5, 0.16);
                c.restore();

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 14px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 538, 92, 2.6, 'left');

                drawGlowOrbitron(c, p.title[0], 532, 180, '900 68px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 532, 252, '900 68px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 544, 326, 68, PR_PINK, 'left');

                drawHairlineRule(c, 536, 368, 816, 'rgba(0, 242, 254, 0.45)');
                drawGlowOrbitron(c, p.name.toUpperCase(), 536, 416, '800 26px "Orbitron", sans-serif', '#ffffff', 'left', 1.4);
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '600 15px "Inter", sans-serif';
                drawTrackedText(c, p.role, 536, 452, 2.6, 'left');

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 24px "Cormorant Garamond", serif';
                drawWrappedText(c, p.quote, 536, 504, 356, 34, 'left');

                drawPolaroid(c, p.polaroid, 1074, 554, 294, 196, 3.4, p.polaroidCaption, {
                    pad: 10,
                    chin: 42,
                    focusY: 0.40,
                    tapeAngle: -10
                });
                break;
            }

            // PAGE 4 — SPONSORSHIP & TREASURY TRIO
            case 'trio-polaroid': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 54, 66, 2.2, 'left');

                drawGlowOrbitron(c, p.title[0], 50, 134, '800 52px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 50, 192, '800 52px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 56, 260, 60, PR_PINK, 'left');

                // True 3:2 landscape banner (group3.webp 1024×682)
                drawTornPhoto(c, p.banner, 668, 14, 468, 312, { left: true, bottom: true }, 44, {
                    border: 5,
                    focusY: p.bannerFocusY,
                    shadow: true,
                    amp: 7
                });

                // Larger exact 2:3 portrait polaroids matching senior2/3/sp3 (610×915)
                const slots = [
                    { cx: 248, cy: 534, w: 200, h: 300 },
                    { cx: 640, cy: 528, w: 206, h: 309 },
                    { cx: 1032, cy: 534, w: 200, h: 300 }
                ];
                p.people.forEach((person, i) => {
                    const slot = slots[i];
                    drawPolaroid(c, person.src, slot.cx, slot.cy, slot.w, slot.h, person.tilt, '', {
                        pad: 8,
                        chin: 60,
                        focusY: 0.18,
                        tape: true,
                        tapeAngle: i === 1 ? 6 : -8
                    });
                    c.save();
                    c.translate(slot.cx, slot.cy);
                    c.rotate((person.tilt * Math.PI) / 180);
                    const fullH = slot.h + 8 + 60;
                    const ny = drawGlowWrappedName(c, person.name, 0, fullH / 2 - 40, slot.w + 4, 15, '700 11.5px "Orbitron", sans-serif');
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12px "Inter", sans-serif';
                    drawTrackedText(c, person.role, 0, Math.min(fullH / 2 - 12, ny + 4), 0.5, 'center');
                    c.restore();
                });

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 21px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(p.note, ART_W / 2, 740);
                break;
            }

            // PAGE 5 — FULL-BLEED MOODY NIGHT (group1 background + high-contrast text)
            case 'fullbleed-moody': {
                c.save();
                c.shadowColor = 'rgba(0, 0, 0, 0.92)';
                c.shadowBlur = 12;
                c.shadowOffsetY = 2;
                c.fillStyle = '#9ef9ff';
                c.font = '700 14.5px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 66, 108, 2.8, 'left');
                c.restore();

                c.save();
                c.shadowColor = 'rgba(0, 0, 0, 0.88)';
                c.shadowBlur = 18;
                c.shadowOffsetY = 4;
                c.textAlign = 'left';
                c.font = '900 96px "Orbitron", sans-serif';
                c.fillStyle = PR_CYAN;
                c.fillText(p.title[0], 60, 240);
                c.fillStyle = '#ffffff';
                c.fillText(p.title[1], 60, 344);
                c.font = '400 96px "Pinyon Script", cursive';
                c.fillStyle = '#ff68b8';
                c.fillText(p.script, 70, 442);
                c.restore();

                drawHairlineRule(c, 66, 496, 256, 'rgba(0, 242, 254, 0.88)');

                // Frosted dark glass card behind caption so it stays sharp over the warm-lit group photo
                c.save();
                roundRectPath(c, 58, 520, 548, 124, 16);
                c.fillStyle = 'rgba(5, 4, 20, 0.64)';
                c.fill();
                c.strokeStyle = 'rgba(0, 242, 254, 0.30)';
                c.lineWidth = 1.2;
                c.stroke();
                c.restore();

                c.fillStyle = '#ffffff';
                c.font = 'italic 500 27px "Cormorant Garamond", serif';
                drawWrappedText(c, p.caption, 80, 560, 504, 36, 'left');

                drawPolaroid(c, p.polaroid, 956, 420, 468, 312, 3.4, p.polaroidCaption, {
                    pad: 12,
                    chin: 50,
                    focusY: 0.35,
                    tape: true,
                    tapeAngle: -7
                });
                break;
            }

            // PAGE 6 — PUBLICITY TORN-EDGE SPLIT
            case 'dual-split-torn': {
                c.fillStyle = PR_CYAN;
                c.font = '700 14px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, ART_W / 2, 40, 2.8, 'center');

                // True 3:2 landscape group photo (group5.webp 1024×682)
                drawTornPhoto(c, p.hero, 44, 82, 552, 368, { right: true, bottom: true }, 61, {
                    border: 5,
                    focusY: p.heroFocusY,
                    shadow: true,
                    amp: 7
                });

                drawGlowOrbitron(c, p.title, 48, 520, '900 58px "Orbitron", sans-serif', PR_CYAN, 'left', 3.4);
                drawGlowScript(c, p.script, 52, 582, 56, PR_PINK, 'left');

                drawHairlineRule(c, 50, 616, 210, 'rgba(139, 92, 246, 0.65)');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 50, 650, 520, 30, 'left');

                // Larger exact 2:3 portrait frames matching senior4/5.webp (610×915)
                const cards = [
                    { x: 632, y: 96, w: 296, h: 444 },
                    { x: 956, y: 96, w: 296, h: 444 }
                ];
                p.people.forEach((person, i) => {
                    const box = cards[i];
                    drawFramedPhoto(c, person.src, box.x, box.y, box.w, box.h, 0.18, 16);
                    const ny = drawGlowWrappedName(c, person.name, box.x + box.w / 2, box.y + box.h + 30, box.w + 8, 20, '700 14px "Orbitron", sans-serif');
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 13.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, ny + 6, 0.6, 'center');
                });
                break;
            }

            // PAGE 7 — EVENTS SCRAPBOOK MOSAIC (Strict non-overlapping left text column + right 3-photo mosaic)
            case 'scrapbook-mosaic': {
                const textX = 48;
                const textMaxW = 364;

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, textX + 2, 86, 2.4, 'left');

                drawFittedOrbitron(c, p.title[0], textX, 166, textMaxW, 52, 34, 900, PR_CYAN, 'left');
                drawFittedOrbitron(c, p.title[1], textX, 224, textMaxW, 52, 34, 900, PR_CYAN, 'left');
                drawGlowScript(c, p.script, textX + 4, 290, 46, PR_PINK, 'left');

                c.save();
                c.fillStyle = PR_CYAN_SOFT;
                c.shadowColor = 'rgba(0, 242, 254, 0.6)';
                c.shadowBlur = 14;
                c.font = '600 50px "Caveat", cursive';
                c.translate(textX + 6, 496);
                c.rotate(-0.06);
                c.fillText(p.marginTag, 0, 0);
                c.restore();

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 21px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, textX + 4, 554, textMaxW - 8, 30, 'left');

                // Natural ratios: group6 (1.50), Fashion_show (1.43), group7 (1.50) — zero overlap with text or each other
                drawPolaroid(c, p.photoMain, 640, 216, 336, 224, -2.0, p.mainCaption, {
                    pad: 10,
                    chin: 42,
                    focusY: 0.34,
                    tapeAngle: 9
                });
                drawTornPhoto(c, p.photoCutout, 846, 52, 390, 273, { left: true, bottom: true, top: true, right: true }, 77, {
                    border: 5,
                    focusY: 0.36,
                    shadow: true,
                    amp: 6
                });
                drawPolaroid(c, p.photoSide, 846, 552, 396, 264, 2.0, p.sideCaption, {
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
                c.font = '700 13.5px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 50, 62, 2.6, 'left');

                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 46, 130, '800 52px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 1234, 130, 60, PR_PINK, 'right');

                // Larger exact 2:3 portrait frames matching senior6/7/8.webp (610×915)
                const cols = [
                    { x: 44, y: 192, w: 220, h: 330 },
                    { x: 286, y: 176, w: 220, h: 330 },
                    { x: 528, y: 192, w: 220, h: 330 }
                ];
                p.people.forEach((person, i) => {
                    const box = cols[i];
                    drawFramedPhoto(c, person.src, box.x, box.y, box.w, box.h, 0.18, 16);
                    const ny = drawGlowWrappedName(c, person.name, box.x + box.w / 2, box.y + box.h + 30, box.w + 18, 18, '700 13px "Orbitron", sans-serif');
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, ny + 6, 0.5, 'center');
                });

                // Larger exact 3:2 landscape container matching group8.webp (1024×682)
                drawTornPhoto(c, p.strip, 780, 224, 468, 312, { top: true, bottom: true, left: true }, 88, {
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
                c.font = '700 13px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 52, 74, 2.0, 'left');

                drawGlowOrbitron(c, p.title[0], 48, 158, '900 58px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 48, 222, '900 58px "Orbitron", sans-serif', '#ffffff', 'left');
                drawGlowScript(c, p.script, 54, 286, 58, PR_PINK, 'left');

                drawHairlineRule(c, 52, 318, 200, 'rgba(0, 242, 254, 0.55)');
                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 21px "Cormorant Garamond", serif';
                drawWrappedText(c, p.body, 52, 348, 400, 28, 'left');

                // Larger true 3:2 landscape frame matching Startup_Expo.webp (6000×4000)
                drawTornPhoto(c, p.strip, 52, 446, 426, 284, { right: true, top: true, bottom: true }, 91, {
                    border: 5,
                    focusY: 0.42,
                    shadow: true,
                    amp: 7
                });

                drawPolaroid(c, p.polaroid, 924, 538, 396, 264, 3.6, p.polaroidCaption, {
                    pad: 10,
                    chin: 44,
                    focusY: 0.35,
                    tapeAngle: -9
                });
                break;
            }

            // PAGE 10 — WEB, DESIGN & MEDIA STUDIO (Conic Neon Rings!)
            case 'studio-grid': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13px "Orbitron", sans-serif';
                drawTrackedText(c, `SECTION ${p.numeral}  ·  ${p.kicker}`, 52, 50, 2.2, 'left');

                drawGlowOrbitron(c, `${p.title[0]} ${p.title[1]}`, 48, 114, '800 42px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 1232, 114, 56, PR_PINK, 'right');

                // Larger true 3:2 landscape frame matching group9.webp (1024×682)
                drawFramedPhoto(c, p.banner, 48, 200, 600, 400, p.bannerFocusY, 20);

                p.people.forEach((person, i) => {
                    const slot = i < 2 ? { cx: 816 + i * 284, cy: 286 } : { cx: 958, cy: 560 };
                    const r = 88;
                    drawNeonRingPortrait(c, person.src, slot.cx, slot.cy, r, 0.16);
                    drawGlowOrbitron(c, person.name.toUpperCase(), slot.cx, slot.cy + r + 32, '700 14px "Orbitron", sans-serif', PR_CYAN, 'center', 0.6);
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 13px "Inter", sans-serif';
                    drawTrackedText(c, person.role, slot.cx, slot.cy + r + 54, 0.7, 'center');
                });

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22px "Cormorant Garamond", serif';
                c.textAlign = 'left';
                c.fillText(p.note, 52, 654);
                break;
            }

            // PAGE 11 — HOSPITALITY & LOGISTICS
            case 'hospitality-collage': {
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                drawTrackedText(c, `${p.numeral}  ·  ${p.kicker}`, 52, 62, 2.4, 'left');

                drawGlowOrbitron(c, p.title[0], 48, 134, '900 52px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowOrbitron(c, p.title[1], 48, 196, '900 52px "Orbitron", sans-serif', '#ffffff', 'left');
                drawGlowOrbitron(c, p.title[2], 48, 258, '900 52px "Orbitron", sans-serif', PR_CYAN, 'left');
                drawGlowScript(c, p.script, 52, 330, 58, PR_PINK, 'left');

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 400 22px "Cormorant Garamond", serif';
                drawWrappedText(c, p.note, 52, 412, 390, 31, 'left');

                drawPolaroid(c, p.groupTop, 698, 178, 306, 204, -2.8, 'welcoming every guest', {
                    pad: 9,
                    chin: 40,
                    focusY: 0.35,
                    tapeAngle: 7
                });
                drawPolaroid(c, p.groupBottom, 1048, 194, 300, 200, 3.0, 'quiet dedication', {
                    pad: 9,
                    chin: 40,
                    focusY: 0.35,
                    tapeAngle: -8
                });

                // Larger exact 2:3 portrait frames matching senior12/13.webp (610×915)
                const hCards = [
                    { x: 558, y: 342, w: 216, h: 324 },
                    { x: 898, y: 342, w: 216, h: 324 }
                ];
                p.people.forEach((person, i) => {
                    const box = hCards[i];
                    drawTornPhoto(c, person.src, box.x, box.y, box.w, box.h, { top: i === 0, bottom: true }, 110 + i * 7, {
                        border: 5,
                        focusY: 0.18,
                        shadow: true,
                        amp: 5
                    });
                    const ny = drawGlowWrappedName(c, person.name, box.x + box.w / 2, box.y + box.h + 28, box.w + 56, 18, '700 13px "Orbitron", sans-serif');
                    c.fillStyle = PR_TEXT_MUTED;
                    c.font = '500 12.5px "Inter", sans-serif';
                    drawTrackedText(c, person.role, box.x + box.w / 2, ny + 6, 0.6, 'center');
                });
                break;
            }

            // PAGE 12 — CLOSING SAVE-THE-DATE CALENDAR COLLAGE
            case 'closing-calendar': {
                drawPolaroid(c, p.photoLeft, 268, 200, 390, 260, -3.4, 'unforgettable nights', {
                    pad: 10,
                    chin: 42,
                    focusY: 0.42,
                    tapeAngle: 6
                });
                drawPolaroid(c, p.photoRight, 378, 544, 378, 270, 3.0, p.polaroidCaption, {
                    pad: 10,
                    chin: 42,
                    focusY: 0.45,
                    tapeAngle: -8
                });

                const rcx = 958;
                c.fillStyle = PR_CYAN_SOFT;
                c.font = '700 13.5px "Orbitron", sans-serif';
                drawTrackedText(c, p.kicker, rcx, 64, 2.6, 'center');

                drawGlowScript(c, p.script, rcx, 132, 88, PR_PINK, 'center');
                drawGlowOrbitron(c, p.title, rcx, 204, '900 52px "Orbitron", sans-serif', PR_CYAN, 'center', 3.0);

                // Larger cosmic glass calendar card
                const calX = 686, calY = 246, calW = 544, calH = 366;
                c.save();
                c.shadowColor = 'rgba(0, 242, 254, 0.28)';
                c.shadowBlur = 28;
                roundRectPath(c, calX, calY, calW, calH, 18);
                c.fillStyle = 'rgba(8, 6, 30, 0.88)';
                c.fill();
                c.strokeStyle = 'rgba(0, 242, 254, 0.45)';
                c.lineWidth = 1.4;
                c.stroke();
                c.restore();

                drawGlowOrbitron(c, FEST_CALENDAR_CONFIG.monthLabel.toUpperCase(), rcx, calY + 42, '700 17px "Orbitron", sans-serif', PR_CYAN, 'center', 3.4);
                drawHairlineRule(c, calX + 38, calY + 68, calX + calW - 38, 'rgba(0, 242, 254, 0.28)');

                const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
                const gridLeft = calX + 52;
                const gridRight = calX + calW - 52;
                const colStep = (gridRight - gridLeft) / 6;

                c.fillStyle = 'rgba(219, 231, 255, 0.74)';
                c.font = '700 14px "Orbitron", sans-serif';
                c.textAlign = 'center';
                c.textBaseline = 'middle';
                days.forEach((d, idx) => c.fillText(d, gridLeft + idx * colStep, calY + 98));

                const firstDay = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex, 1).getDay();
                const monOffset = (firstDay + 6) % 7;
                const daysInMonth = new Date(FEST_CALENDAR_CONFIG.year, FEST_CALENDAR_CONFIG.monthIndex + 1, 0).getDate();
                const highlightSet = new Set(FEST_CALENDAR_CONFIG.highlightDays);

                for (let day = 1; day <= daysInMonth; day++) {
                    const pos = monOffset + (day - 1);
                    const row = Math.floor(pos / 7);
                    const col = pos % 7;
                    const dx = gridLeft + col * colStep;
                    const dy = calY + 144 + row * 52;

                    if (highlightSet.has(day)) {
                        c.save();
                        const hg = c.createLinearGradient(dx - 18, dy - 18, dx + 18, dy + 18);
                        hg.addColorStop(0, PR_CYAN);
                        hg.addColorStop(0.55, PR_BLUE);
                        hg.addColorStop(1, PR_PURPLE);
                        c.fillStyle = hg;
                        c.shadowColor = 'rgba(0, 242, 254, 0.75)';
                        c.shadowBlur = 16;
                        c.beginPath();
                        c.arc(dx, dy, 20, 0, Math.PI * 2);
                        c.fill();
                        c.fillStyle = '#050414';
                        c.font = '800 16px "Orbitron", sans-serif';
                        c.fillText(String(day), dx, dy + 0.5);
                        c.restore();
                    } else {
                        c.fillStyle = PR_TEXT;
                        c.font = '500 16px "Inter", sans-serif';
                        c.fillText(String(day), dx, dy + 0.5);
                    }
                }

                drawGlowOrbitron(c, FEST_CALENDAR_CONFIG.dateRangeText, rcx, 650, '700 17px "Orbitron", sans-serif', '#ffffff', 'center', 2.4);

                c.fillStyle = PR_TEXT_MUTED;
                c.font = 'italic 500 22px "Cormorant Garamond", serif';
                c.textAlign = 'center';
                c.fillText(FEST_CALENDAR_CONFIG.tagline, rcx, 690);

                c.fillStyle = PR_CYAN_SOFT;
                c.font = '600 13.5px "Orbitron", sans-serif';
                drawTrackedText(c, FEST_CALENDAR_CONFIG.venueText, rcx, 726, 2.4, 'center');
                break;
            }
        }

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
        const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : null;
        vw = Math.max(1, Math.round((rect && rect.width) || window.innerWidth));
        vh = Math.max(1, Math.round((rect && rect.height) || window.innerHeight));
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
        if (pageLabelEl) {
            pageLabelEl.textContent = '';
            pageLabelEl.hidden = true;
        }
        if (liveEl) {
            liveEl.textContent = page.label
                ? `Page ${currentIndex + 1} of ${TOTAL_PAGES}: ${page.label}`
                : `Page ${currentIndex + 1} of ${TOTAL_PAGES}`;
        }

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

        const rect = canvas.getBoundingClientRect();
        const normY = (e.clientY - rect.top) / vh;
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

    function switchYear(year) {
        if (!MEMORIES_BY_YEAR[year] || year === currentYear) return;
        cancelTurnAnimation();
        isAnimating = false;
        isDragging = false;
        dragActivated = false;
        canvas.classList.remove('is-dragging', 'is-locked');

        currentYear = year;
        MEMORIES_PAGES = MEMORIES_BY_YEAR[year].pages;
        TOTAL_PAGES = MEMORIES_PAGES.length;
        currentIndex = 0;
        turnProgress = 0;
        turnTilt = 0;

        pageCache.clear();
        pageDirty.clear();

        yearTabBtns.forEach((btn) => {
            const active = btn.dataset.year === year;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
        });

        const shortYr = year.slice(-2);
        if (flipbookShell) flipbookShell.setAttribute('aria-label', `Pravaah’${shortYr} Memories Full-Page Flipbook`);
        canvas.setAttribute('aria-label', `Pravaah’${shortYr} Memories interactive 3D photobook`);

        try {
            const url = new URL(window.location.href);
            url.searchParams.set('year', year);
            window.history.replaceState({}, '', url.toString());
        } catch (_) {}

        preloadPageAssets(0);
        preloadPageAssets(1);
        preloadPageAssets(2);
        updateUI();
        renderFrame();
    }

    yearTabBtns.forEach((btn) => {
        btn.addEventListener('click', () => switchYear(btn.dataset.year));
    });

    /* ======================================================================
       13. INIT
       ====================================================================== */
    function init() {
        try {
            const requestedYear = new URLSearchParams(window.location.search).get('year');
            if (requestedYear && MEMORIES_BY_YEAR[requestedYear] && requestedYear !== currentYear) {
                currentYear = requestedYear;
                MEMORIES_PAGES = MEMORIES_BY_YEAR[currentYear].pages;
                TOTAL_PAGES = MEMORIES_PAGES.length;
                yearTabBtns.forEach((btn) => {
                    const active = btn.dataset.year === currentYear;
                    btn.classList.toggle('is-active', active);
                    btn.setAttribute('aria-selected', String(active));
                });
            }
        } catch (_) {}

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
