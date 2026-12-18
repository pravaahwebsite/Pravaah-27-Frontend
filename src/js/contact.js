/**
 * PRAVAAH 2026 - TEAM DIRECTORY ENGINE
 */

document.addEventListener("DOMContentLoaded", () => {
    // Cosmic Nav indicator alignment
    const activeNav = document.querySelector('.nav-item.active');
    const pill = document.getElementById('nav-indicator-pill');
    if (activeNav && pill) {
        setTimeout(() => {
            pill.style.left = `${activeNav.offsetLeft}px`;
            pill.style.width = `${activeNav.offsetWidth}px`;
        }, 120);
    }

    // Smooth scroll for "SCROLL DOWN" cue at the end of the team grid
    const scrollCue = document.getElementById('contact-scroll-cue');
    const seniorsSection = document.getElementById('our-seniors');
    if (scrollCue && seniorsSection) {
        scrollCue.addEventListener('click', (event) => {
            event.preventDefault();
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            seniorsSection.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        });
    }

    // Fade-in reveal on scroll for "Our Seniors" section
    const revealItems = document.querySelectorAll('.seniors-section .reveal');
    if (revealItems.length > 0 && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('js');
        const watcher = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealItems.forEach((el) => watcher.observe(el));
    }

    // Shared horizontal swipe (touch + mouse drag + trackpad wheel) handler
    function attachHorizontalSwipe(targetEl, onNext, onPrev, ignoreSelector) {
        if (!targetEl) return;
        targetEl.addEventListener('dragstart', (e) => e.preventDefault());
        let startX = 0;
        let startY = 0;
        let isSwiping = false;
        let suppressClick = false;
        const SWIPE_THRESHOLD = 32;

        function shouldIgnore(target) {
            if (!target) return false;
            if (target.closest('button')) return true;
            return Boolean(ignoreSelector && target.closest(ignoreSelector));
        }

        function handleSwipeStart(x, y, target) {
            if (shouldIgnore(target)) return;
            startX = x;
            startY = y;
            isSwiping = true;
            suppressClick = false;
        }

        function handleSwipeEnd(endX, endY) {
            if (!isSwiping) return;
            isSwiping = false;
            const diffX = endX - startX;
            const diffY = endY - startY;
            if (Math.abs(diffX) >= SWIPE_THRESHOLD && Math.abs(diffX) > Math.abs(diffY)) {
                suppressClick = true;
                setTimeout(() => { suppressClick = false; }, 120);
                if (diffX < 0) onNext();
                else onPrev();
            }
        }

        // Prevent click firing right after a mouse drag on clickable elements
        targetEl.addEventListener('click', (e) => {
            if (suppressClick) {
                e.preventDefault();
                e.stopPropagation();
                suppressClick = false;
            }
        }, true);

        // Native touch events for reliable mobile/tablet swipe gestures
        targetEl.addEventListener('touchstart', (e) => {
            if (e.changedTouches && e.changedTouches[0]) {
                handleSwipeStart(e.changedTouches[0].clientX, e.changedTouches[0].clientY, e.target);
            }
        }, { passive: true });
        targetEl.addEventListener('touchend', (e) => {
            if (e.changedTouches && e.changedTouches[0]) {
                handleSwipeEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
            }
        }, { passive: true });
        targetEl.addEventListener('touchcancel', () => { isSwiping = false; }, { passive: true });

        // Mouse pointer drag (touch handled natively above)
        if ('PointerEvent' in window) {
            targetEl.addEventListener('pointerdown', (e) => {
                if (e.pointerType === 'touch' || e.button !== 0) return;
                handleSwipeStart(e.clientX, e.clientY, e.target);
            });
            window.addEventListener('pointerup', (e) => {
                if (e.pointerType === 'touch') return;
                handleSwipeEnd(e.clientX, e.clientY);
            });
            window.addEventListener('pointercancel', () => { isSwiping = false; });
        }

        // Trackpad two-finger horizontal swipe
        let wheelLocked = false;
        targetEl.addEventListener('wheel', (e) => {
            if (shouldIgnore(e.target)) return;
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 25) {
                e.preventDefault();
                if (wheelLocked) return;
                wheelLocked = true;
                if (e.deltaX > 0) onNext();
                else onPrev();
                setTimeout(() => { wheelLocked = false; }, 480);
            }
        }, { passive: false });
    }

    // Group photo side buttons & swipe support (reusable per carousel)
    function initGroupCarousel(carousel) {
        const prevPhotoBtn = carousel.querySelector('.seniors-prev-btn');
        const nextPhotoBtn = carousel.querySelector('.seniors-next-btn');
        const slides = Array.from(carousel.querySelectorAll('.seniors-slide'));
        let currentIndex = 0;

        function updateCarousel(newIndex) {
            if (slides.length === 0) return;
            slides[currentIndex].classList.remove('is-active');

            currentIndex = Math.max(0, Math.min(newIndex, slides.length - 1));

            slides[currentIndex].classList.add('is-active');

            if (prevPhotoBtn) prevPhotoBtn.classList.toggle('is-hidden', currentIndex === 0);
            if (nextPhotoBtn) nextPhotoBtn.classList.toggle('is-hidden', currentIndex === slides.length - 1);
        }

        if (prevPhotoBtn) {
            prevPhotoBtn.addEventListener('click', () => updateCarousel(currentIndex - 1));
        }
        if (nextPhotoBtn) {
            nextPhotoBtn.addEventListener('click', () => updateCarousel(currentIndex + 1));
        }

        attachHorizontalSwipe(
            carousel.querySelector('.seniors-slides'),
            () => updateCarousel(currentIndex + 1),
            () => updateCarousel(currentIndex - 1)
        );

        updateCarousel(0);
    }

    document.querySelectorAll('.seniors-carousel').forEach(initGroupCarousel);

    // Bottom arrow/swipe bar & section swipe gestures with 3D page-turning effect
    const pageBar = document.getElementById('seniors-page-bar');
    const pagePrevBtn = document.getElementById('seniors-page-prev');
    const pageNextBtn = document.getElementById('seniors-page-next');
    const pageText = document.getElementById('seniors-page-text');
    const seniorsPagesWrap = document.getElementById('seniors-pages-wrap');
    const seniorsPages = seniorsPagesWrap ? Array.from(seniorsPagesWrap.querySelectorAll('.seniors-page')) : [];

    if (pageBar && seniorsPages.length > 1) {
        let activePageIndex = 0;
        let isTurning = false;
        const TURN_CLASSES = [
            'is-turning-out-next',
            'is-turning-in-next',
            'is-turning-out-prev',
            'is-turning-in-prev'
        ];

        function finishTurn(outgoingPage, incomingPage) {
            outgoingPage.classList.remove(...TURN_CLASSES);
            outgoingPage.hidden = true;
            incomingPage.classList.remove(...TURN_CLASSES);
            isTurning = false;
        }

        function switchSeniorsPage(step) {
            if (isTurning) return;
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const outgoingPage = seniorsPages[activePageIndex];
            activePageIndex = (activePageIndex + step + seniorsPages.length) % seniorsPages.length;
            const incomingPage = seniorsPages[activePageIndex];

            outgoingPage.classList.remove('is-active', ...TURN_CLASSES);
            incomingPage.classList.remove(...TURN_CLASSES);
            incomingPage.hidden = false;
            incomingPage.querySelectorAll('.reveal').forEach((el) => el.classList.add('show'));
            incomingPage.classList.add('is-active');

            if (prefersReducedMotion) {
                outgoingPage.hidden = true;
            } else {
                isTurning = true;
                const isForward = step >= 0;
                void incomingPage.offsetWidth;
                outgoingPage.classList.add(isForward ? 'is-turning-out-next' : 'is-turning-out-prev');
                incomingPage.classList.add(isForward ? 'is-turning-in-next' : 'is-turning-in-prev');

                setTimeout(() => finishTurn(outgoingPage, incomingPage), 530);
            }

            seniorsPagesWrap.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        }

        if (pagePrevBtn) {
            pagePrevBtn.addEventListener('click', () => switchSeniorsPage(-1));
        }
        if (pageNextBtn) {
            pageNextBtn.addEventListener('click', () => switchSeniorsPage(1));
        }
        if (pageText) {
            pageText.addEventListener('click', () => switchSeniorsPage(1));
        }

        // Swipe gestures work on both the bottom bar and the seniors section (outside photo carousels)
        attachHorizontalSwipe(
            pageBar,
            () => switchSeniorsPage(1),
            () => switchSeniorsPage(-1)
        );
        attachHorizontalSwipe(
            seniorsPagesWrap,
            () => switchSeniorsPage(1),
            () => switchSeniorsPage(-1),
            '.seniors-carousel'
        );
    }
});
