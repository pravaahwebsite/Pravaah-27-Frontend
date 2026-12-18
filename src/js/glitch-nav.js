// Glitch Navigation & Cosmic Nav Controller (Pravaah '27)
(function () {
    function normalizePageName(path) {
        const clean = (path || '').split('?')[0].split('#')[0].split('/').pop() || 'index.html';
        return clean.replace(/\.html$/i, '').toLowerCase() || 'index';
    }

    const currentPageNorm = normalizePageName(window.location.pathname);
    const isHomePage = currentPageNorm === 'index';

    function runWhenBodyReady(fn) {
        if (document.body) {
            fn();
        } else {
            document.addEventListener('DOMContentLoaded', fn, { once: true });
        }
    }

    function runWhenDomReady(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn, { once: true });
        } else {
            fn();
        }
    }

    // Mark portalEntered for all subpages so navigating to Home goes straight to fest homepage
    try {
        if (!isHomePage) {
            sessionStorage.setItem('portalEntered', 'true');
        }
    } catch (e) {}

    // Determine if arriving from an in-site page transition
    let isTransitArrival = false;
    let startTime = Date.now();
    try {
        if (sessionStorage.getItem('pravaahPortalTransit') === 'true') {
            const startTimeStr = sessionStorage.getItem('pravaahTransitStartTime');
            const parsedStart = startTimeStr ? parseInt(startTimeStr, 10) : 0;
            if (!parsedStart || (Date.now() - parsedStart) < 8000) {
                isTransitArrival = true;
                startTime = parsedStart || Date.now();
            } else {
                sessionStorage.removeItem('pravaahPortalTransit');
                sessionStorage.removeItem('pravaahTransitStartTime');
            }
        }
    } catch (e) {}

    function ensurePageLoader() {
        let pageLoader = document.getElementById('cosmic-page-loader');
        if (!pageLoader) {
            pageLoader = document.createElement('div');
            pageLoader.id = 'cosmic-page-loader';
            pageLoader.className = 'cosmic-page-loader';
            pageLoader.setAttribute('aria-hidden', 'true');
            pageLoader.innerHTML = `
                <div class="loader-content">
                    <div class="circular-dotted-loader-container">
                        <svg class="circular-dotted-svg" viewBox="0 0 160 160" width="160" height="160">
                            <defs>
                                <filter id="dot-glow" x="-50%" y="-50%" width="200%" height="200%">
                                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                                <filter id="dot-glow-intense" x="-50%" y="-50%" width="200%" height="200%">
                                    <feGaussianBlur stdDeviation="4" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>
                            <g class="dotted-ring-group">
                                <circle cx="140.00" cy="80.00" r="1.40" fill="#00d8ff" opacity="0.15" filter="url(#dot-glow)" class="loader-dot dot-0" />
                                <circle cx="137.96" cy="95.53" r="1.63" fill="#00d8ff" opacity="0.19" filter="url(#dot-glow)" class="loader-dot dot-1" />
                                <circle cx="131.96" cy="110.00" r="1.85" fill="#00d8ff" opacity="0.22" filter="url(#dot-glow)" class="loader-dot dot-2" />
                                <circle cx="122.43" cy="122.43" r="2.08" fill="#00d8ff" opacity="0.26" filter="url(#dot-glow)" class="loader-dot dot-3" />
                                <circle cx="110.00" cy="131.96" r="2.30" fill="#00c0ff" opacity="0.30" filter="url(#dot-glow)" class="loader-dot dot-4" />
                                <circle cx="95.53" cy="137.96" r="2.53" fill="#00c0ff" opacity="0.33" filter="url(#dot-glow)" class="loader-dot dot-5" />
                                <circle cx="80.00" cy="140.00" r="2.76" fill="#00c0ff" opacity="0.37" filter="url(#dot-glow)" class="loader-dot dot-6" />
                                <circle cx="64.47" cy="137.96" r="2.98" fill="#00a8ff" opacity="0.41" filter="url(#dot-glow)" class="loader-dot dot-7" />
                                <circle cx="50.00" cy="131.96" r="3.21" fill="#00a8ff" opacity="0.45" filter="url(#dot-glow)" class="loader-dot dot-8" />
                                <circle cx="37.57" cy="122.43" r="3.43" fill="#0090ff" opacity="0.48" filter="url(#dot-glow)" class="loader-dot dot-9" />
                                <circle cx="28.04" cy="110.00" r="3.66" fill="#0090ff" opacity="0.52" filter="url(#dot-glow)" class="loader-dot dot-10" />
                                <circle cx="22.04" cy="95.53" r="3.89" fill="#0090ff" opacity="0.56" filter="url(#dot-glow)" class="loader-dot dot-11" />
                                <circle cx="20.00" cy="80.00" r="4.11" fill="#0077ff" opacity="0.59" filter="url(#dot-glow)" class="loader-dot dot-12" />
                                <circle cx="22.04" cy="64.47" r="4.34" fill="#0077ff" opacity="0.63" filter="url(#dot-glow)" class="loader-dot dot-13" />
                                <circle cx="28.04" cy="50.00" r="4.57" fill="#0077ff" opacity="0.67" filter="url(#dot-glow-intense)" class="loader-dot dot-14" />
                                <circle cx="37.57" cy="37.57" r="4.79" fill="#0066ff" opacity="0.70" filter="url(#dot-glow-intense)" class="loader-dot dot-15" />
                                <circle cx="50.00" cy="28.04" r="5.02" fill="#0066ff" opacity="0.74" filter="url(#dot-glow-intense)" class="loader-dot dot-16" />
                                <circle cx="64.47" cy="22.04" r="5.24" fill="#0066ff" opacity="0.78" filter="url(#dot-glow-intense)" class="loader-dot dot-17" />
                                <circle cx="80.00" cy="20.00" r="5.47" fill="#0055ff" opacity="0.82" filter="url(#dot-glow-intense)" class="loader-dot dot-18" />
                                <circle cx="95.53" cy="22.04" r="5.70" fill="#0055ff" opacity="0.85" filter="url(#dot-glow-intense)" class="loader-dot dot-19" />
                                <circle cx="110.00" cy="28.04" r="5.92" fill="#0055ff" opacity="0.89" filter="url(#dot-glow-intense)" class="loader-dot dot-20" />
                                <circle cx="122.43" cy="37.57" r="6.15" fill="#0044ff" opacity="0.93" filter="url(#dot-glow-intense)" class="loader-dot dot-21" />
                                <circle cx="131.96" cy="50.00" r="6.37" fill="#0044ff" opacity="0.96" filter="url(#dot-glow-intense)" class="loader-dot dot-22" />
                                <circle cx="137.96" cy="64.47" r="6.60" fill="#0044ff" opacity="1.00" filter="url(#dot-glow-intense)" class="loader-dot dot-23" />
                            </g>
                        </svg>
                    </div>
                    <div class="loader-info">
                        <div class="loader-tag">PRAVAAH '27</div>
                    </div>
                </div>
            `;
            document.body.appendChild(pageLoader);
        } else {
            const legacyStatus = pageLoader.querySelector('.loader-status');
            if (legacyStatus) legacyStatus.remove();
        }
        return pageLoader;
    }

    let pageLoader = null;
    let glitchOverlay = null;
    let isNavigating = false;
    let loaderFaded = false;
    const REQUIRED_LOADER_DURATION = 1500;
    const TRANSIT_FADE_IN_MS = 260;

    function triggerGlitch() {
        if (!glitchOverlay || isHomePage) return;
        glitchOverlay.classList.remove('glitch-active');
        void glitchOverlay.offsetWidth;
        glitchOverlay.classList.add('glitch-active');

        const titles = document.querySelectorAll('.spider-title, .logo-title, .calendar-page-heading, .universe-page-heading, .events-hero-title, .pass-title, .contact-name, .agent-name, [data-text]');
        titles.forEach(t => {
            t.classList.remove('spider-glitch-active');
            void t.offsetWidth;
            t.classList.add('spider-glitch-active');
        });

        setTimeout(() => {
            glitchOverlay.classList.remove('glitch-active');
            titles.forEach(t => t.classList.remove('spider-glitch-active'));
        }, 220);
    }

    function revealDestination() {
        if (loaderFaded) return;

        const elapsedTime = Date.now() - startTime;
        const remainingTime = isTransitArrival ? Math.max(0, REQUIRED_LOADER_DURATION - elapsedTime) : 0;

        setTimeout(() => {
            if (loaderFaded) return;
            loaderFaded = true;

            try {
                sessionStorage.removeItem('pravaahPortalTransit');
                sessionStorage.removeItem('pravaahTransitStartTime');
            } catch (e) {}

            document.documentElement.classList.remove('pravaah-transit-active');

            const wasLoaderActive = pageLoader && pageLoader.classList.contains('loader-active');
            if (pageLoader) {
                pageLoader.classList.remove('loader-instant', 'loader-active');
            }

            if (!isHomePage) {
                if (wasLoaderActive) {
                    setTimeout(() => {
                        triggerGlitch();
                    }, 100);
                } else {
                    triggerGlitch();
                }
            }
        }, remainingTime);
    }

    function navigateTo(href) {
        if (!href || isNavigating) return;
        isNavigating = true;

        if (!pageLoader && document.body) {
            pageLoader = ensurePageLoader();
        }

        if (pageLoader) {
            const ringGroup = pageLoader.querySelector('.dotted-ring-group');
            const dotContainer = pageLoader.querySelector('.circular-dotted-loader-container');
            if (ringGroup) ringGroup.style.animationDelay = '';
            if (dotContainer) dotContainer.style.animationDelay = '';

            pageLoader.classList.remove('loader-instant');
            void pageLoader.offsetWidth;
            pageLoader.classList.add('loader-active');
        }

        try {
            sessionStorage.setItem('portalEntered', 'true');
            sessionStorage.setItem('pravaahPortalTransit', 'true');
            sessionStorage.setItem('pravaahTransitStartTime', Date.now().toString());
        } catch (err) {}

        setTimeout(() => {
            window.location.href = href;
        }, TRANSIT_FADE_IN_MS);
    }

    window.pravaahNavigateTo = navigateTo;

    // Mount loader immediately when body is ready so transit arrival has zero flash
    runWhenBodyReady(() => {
        pageLoader = ensurePageLoader();

        if (isHomePage) {
            document.body.classList.add('pravaah-home');
        } else {
            document.body.classList.add('pravaah-subpage');
        }

        if (isTransitArrival && pageLoader) {
            const elapsed = Math.max(0, Date.now() - startTime);
            const ringGroup = pageLoader.querySelector('.dotted-ring-group');
            const dotContainer = pageLoader.querySelector('.circular-dotted-loader-container');
            if (ringGroup) ringGroup.style.animationDelay = `-${elapsed % 1500}ms`;
            if (dotContainer) dotContainer.style.animationDelay = `-${elapsed % 3000}ms`;

            pageLoader.classList.add('loader-instant', 'loader-active');
            requestAnimationFrame(() => {
                pageLoader.classList.remove('loader-instant');
                document.documentElement.classList.remove('pravaah-transit-active');
            });
        } else {
            document.documentElement.classList.remove('pravaah-transit-active');
        }
    });

    runWhenDomReady(() => {
        if (!pageLoader) pageLoader = ensurePageLoader();

        // Ensure Screen Glitch Overlay exists in DOM on subpages
        if (!isHomePage) {
            glitchOverlay = document.getElementById('screen-glitch-overlay');
            if (!glitchOverlay) {
                glitchOverlay = document.createElement('div');
                glitchOverlay.id = 'screen-glitch-overlay';
                glitchOverlay.className = 'screen-glitch-overlay';
                document.body.appendChild(glitchOverlay);
            }
            const existingShards = glitchOverlay.querySelectorAll('.glitch-shard');
            if (existingShards.length < 24) {
                let shardsHtml = '<div class="glitch-halftone"></div>\n';
                for (let i = 1; i <= 24; i++) {
                    shardsHtml += `            <div class="glitch-shard shard-${i}"></div>\n`;
                }
                shardsHtml += '            <div class="glitch-noise"></div>';
                glitchOverlay.innerHTML = shardsHtml;
            }
        }

        // Connect fade out to page load readiness + 1.5s total minimum duration
        if (document.readyState === 'complete') {
            revealDestination();
        } else {
            window.addEventListener('load', revealDestination, { once: true });
            setTimeout(revealDestination, 2500);
        }

        // Attach single delegated navigation handler for all internal links
        function processLinkClick(link, e) {
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
                return;
            }

            if (link.getAttribute('target') === '_blank' || link.hasAttribute('download')) {
                return;
            }

            try {
                const resolved = new URL(href, window.location.href);
                if (window.location.protocol !== 'file:' && resolved.origin !== window.location.origin) {
                    return;
                }
            } catch (err) {}

            const targetPageNorm = normalizePageName(href);

            // If on home page and clicking Home in nav bar, smooth scroll to top/about
            if (targetPageNorm === 'index' && isHomePage) {
                e.preventDefault();
                const aboutSec = document.getElementById('about-page');
                if (aboutSec && (document.body.classList.contains('portal-entered') || document.documentElement.classList.contains('portal-entered-fast'))) {
                    aboutSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                return;
            }

            if (targetPageNorm !== currentPageNorm) {
                e.preventDefault();
                navigateTo(href);
            }
        }

        document.body.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (link && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                processLinkClick(link, e);
            }
        });

        // Cosmic Nav Wheel Active Indicator & Hover Pill Tracker (subpages)
        function getActiveNav() {
            let activeNav = document.querySelector('.nav-item.active');
            if (!activeNav) {
                activeNav = Array.from(document.querySelectorAll('.nav-item')).find(item => {
                    const href = item.getAttribute('href');
                    return normalizePageName(href) === currentPageNorm;
                }) || document.querySelector('.nav-item[href="index.html"]') || document.querySelector('.nav-item');
                if (activeNav) {
                    activeNav.classList.add('active');
                }
            }
            return activeNav;
        }

        function updateNavPill() {
            const activeNav = getActiveNav();
            const pill = document.getElementById('nav-indicator-pill');
            const wheel = document.getElementById('cosmic-nav-wheel');
            if (activeNav && pill) {
                pill.style.left = `${activeNav.offsetLeft}px`;
                pill.style.width = `${activeNav.offsetWidth}px`;
            }
            if (wheel && activeNav) {
                const href = (activeNav.getAttribute('href') || '').toLowerCase();
                let theme = 'home';
                if (href.includes('events')) theme = 'portals';
                else if (href.includes('photo-gallery')) theme = 'gallery';
                else if (href.includes('register')) theme = 'calendar';
                else if (href.includes('accommodation') || href.includes('contact') || href.includes('our-seniors')) theme = 'team';
                else if (href.includes('sponsors')) theme = 'about';
                wheel.setAttribute('data-active-theme', theme);
            }
        }

        const navWheel = document.getElementById('cosmic-nav-wheel');
        const navTrack = document.querySelector('.nav-wheel-track');

        if (navWheel && navTrack) {
            let hoverPill = document.getElementById('nav-hover-pill');
            if (!hoverPill) {
                hoverPill = document.createElement('div');
                hoverPill.id = 'nav-hover-pill';
                hoverPill.className = 'nav-hover-pill';
                navTrack.insertBefore(hoverPill, navTrack.firstChild);
            }

            function showHoverPill(item) {
                if (!item) return;
                const activeNav = getActiveNav();
                const indicatorPill = document.getElementById('nav-indicator-pill');
                navTrack.querySelectorAll('.nav-item.is-hovered').forEach(el => {
                    if (el !== item) el.classList.remove('is-hovered');
                });
                item.classList.add('is-hovered');
                if (indicatorPill) {
                    indicatorPill.style.opacity = item === activeNav ? '0' : '1';
                }
                hoverPill.style.left = `${item.offsetLeft}px`;
                hoverPill.style.width = `${item.offsetWidth}px`;
                hoverPill.classList.add('active-hover');
                hoverPill.style.opacity = '1';
            }

            function hideHoverPill() {
                const indicatorPill = document.getElementById('nav-indicator-pill');
                navTrack.querySelectorAll('.nav-item.is-hovered').forEach(el => {
                    el.classList.remove('is-hovered');
                });
                if (indicatorPill) {
                    indicatorPill.style.opacity = '1';
                }
                hoverPill.classList.remove('active-hover');
                hoverPill.style.opacity = '0';
            }

            updateNavPill();
            setTimeout(updateNavPill, 120);
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(updateNavPill).catch(() => {});
            }
            window.addEventListener('resize', () => {
                updateNavPill();
                hideHoverPill();
            });
            window.addEventListener('load', updateNavPill);

            document.querySelectorAll('.nav-item').forEach(item => {
                item.addEventListener('mouseenter', () => showHoverPill(item));
                item.addEventListener('focus', () => showHoverPill(item));
            });

            navTrack.addEventListener('mouseleave', hideHoverPill);
            navTrack.addEventListener('focusout', (e) => {
                if (!navTrack.contains(e.relatedTarget)) {
                    hideHoverPill();
                }
            });
            navWheel.addEventListener('mouseleave', hideHoverPill);
        }

        // Mobile Navigation & Bottom Drawer Controller (subpages; index.html manages its own drawer)
        if (!isHomePage) {
            const menuTriggers = document.querySelectorAll('#mobile-menu-trigger, #mobile-bottom-menu-trigger, .menu-trigger-btn');
            const menuClose = document.getElementById('mobile-menu-close');
            const sideMenu = document.getElementById('mobile-side-menu');
            const backdrop = document.getElementById('mobile-menu-backdrop');

            function openSideMenu() {
                if (sideMenu) {
                    sideMenu.classList.add('is-open');
                    sideMenu.setAttribute('aria-hidden', 'false');
                }
                if (backdrop) {
                    backdrop.classList.add('is-open');
                    backdrop.setAttribute('aria-hidden', 'false');
                }
                menuTriggers.forEach(btn => {
                    btn.setAttribute('aria-expanded', 'true');
                    btn.classList.add('is-active');
                });
                document.body.classList.add('side-menu-locked');
            }

            function closeSideMenu() {
                if (sideMenu) {
                    sideMenu.classList.remove('is-open');
                    sideMenu.setAttribute('aria-hidden', 'true');
                }
                if (backdrop) {
                    backdrop.classList.remove('is-open');
                    backdrop.setAttribute('aria-hidden', 'true');
                }
                menuTriggers.forEach(btn => {
                    btn.setAttribute('aria-expanded', 'false');
                    btn.classList.remove('is-active');
                });
                document.body.classList.remove('side-menu-locked');
            }

            menuTriggers.forEach(trigger => {
                trigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (sideMenu && sideMenu.classList.contains('is-open')) {
                        closeSideMenu();
                    } else {
                        openSideMenu();
                    }
                });
            });

            if (menuClose) {
                menuClose.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    closeSideMenu();
                });
            }

            if (backdrop) {
                backdrop.addEventListener('click', (e) => {
                    e.preventDefault();
                    closeSideMenu();
                });
            }

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && sideMenu && sideMenu.classList.contains('is-open')) {
                    closeSideMenu();
                }
            });

            document.querySelectorAll('.side-menu-link, .bottom-nav-item:not(.menu-trigger-btn)').forEach(link => {
                link.addEventListener('click', () => {
                    closeSideMenu();
                });
            });

            let touchStartY = 0;
            let touchEndY = 0;
            let touchStartX = 0;
            let touchEndX = 0;
            if (sideMenu) {
                sideMenu.addEventListener('touchstart', (e) => {
                    if (e.changedTouches && e.changedTouches[0]) {
                        touchStartY = e.changedTouches[0].clientY;
                        touchStartX = e.changedTouches[0].clientX;
                    }
                }, { passive: true });

                sideMenu.addEventListener('touchend', (e) => {
                    if (e.changedTouches && e.changedTouches[0]) {
                        touchEndY = e.changedTouches[0].clientY;
                        touchEndX = e.changedTouches[0].clientX;
                        const diffY = touchEndY - touchStartY;
                        const diffX = touchEndX - touchStartX;
                        if (diffY > 45 && Math.abs(diffY) > Math.abs(diffX)) {
                            closeSideMenu();
                        }
                    }
                }, { passive: true });
            }

            function syncMobileActiveNav() {
                const rawPath = window.location.pathname.split('/').pop() || 'index.html';
                const normalizedPath = (rawPath === '' || rawPath === '/') ? 'index.html' : rawPath;

                document.querySelectorAll('.bottom-nav-item[href]').forEach(item => {
                    const href = item.getAttribute('href');
                    if (href === normalizedPath) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });

                const subpages = ['accommodation.html', 'sponsors.html', 'contact.html', 'our-seniors.html', 'become-sponsor.html'];
                menuTriggers.forEach(btn => {
                    if (subpages.includes(normalizedPath)) {
                        btn.classList.add('has-active-subpage');
                    } else {
                        btn.classList.remove('has-active-subpage');
                    }
                });

                document.querySelectorAll('.side-menu-link[href]').forEach(item => {
                    const href = item.getAttribute('href');
                    if (href === normalizedPath) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }

            syncMobileActiveNav();
            window.addEventListener('popstate', syncMobileActiveNav);
        }
    });

    // Dismiss loader if restored from browser bfcache / history navigation
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) {
            isNavigating = false;
            loaderFaded = false;
            try {
                sessionStorage.removeItem('pravaahPortalTransit');
                sessionStorage.removeItem('pravaahTransitStartTime');
            } catch (err) {}
            document.documentElement.classList.remove('pravaah-transit-active');
            if (pageLoader) pageLoader.classList.remove('loader-instant', 'loader-active');
            if (!isHomePage) triggerGlitch();
        }
    });
})();
