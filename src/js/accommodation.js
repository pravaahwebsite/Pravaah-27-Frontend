/**
 * PRAVAAH 2026 - 3D SOLID ROOM CHAMBER (ACCOMMODATION)
 * Full-viewport spatial room • 4-wall rigid 3D room rotation engine & interactive booking module
 */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       1. NAV INDICATOR PILL ALIGNMENT (Cosmic Nav Wheel)
       ========================================================================== */
    const activeNav = document.querySelector('.nav-item.active');
    const pill = document.getElementById('nav-indicator-pill');
    
    if (activeNav && pill) {
        const updatePill = () => {
            pill.style.left = `${activeNav.offsetLeft}px`;
            pill.style.width = `${activeNav.offsetWidth}px`;
        };

        updatePill();
        setTimeout(updatePill, 100);
        window.addEventListener('resize', updatePill);
    }

    /* ==========================================================================
       2. 4-WALL RIGID ROOM ROTATION ENGINE (PREV / NEXT Button Driven)
       ========================================================================== */
    const TOTAL_WALLS = 4;
    let currentWallIndex = 1;
    let isGestureLocked = false;

    const stage = document.getElementById("roomStickyStage");
    const chamber = document.getElementById("roomChamber");
    const wallFaces = document.querySelectorAll(".room-wall-face[data-wall-index]");
    const prevBtn = document.getElementById("accomPrevBtn");
    const nextBtn = document.getElementById("accomNextBtn");

    const isRoomActive = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop3D = isRoomActive;

    // Rotate the ENTIRE 4-wall room chamber around the viewer's position
    let rotateTimer = null;
    function finishRotation() {
        if (rotateTimer) {
            clearTimeout(rotateTimer);
            rotateTimer = null;
        }
        if (chamber) chamber.classList.remove("is-rotating");
    }
    if (chamber) {
        chamber.addEventListener("transitionend", (e) => {
            if (e.target === chamber && e.propertyName === "transform") {
                finishRotation();
            }
        });
    }

    function updateNavButtons() {
        if (prevBtn) prevBtn.disabled = currentWallIndex <= 1;
        if (nextBtn) nextBtn.disabled = currentWallIndex >= TOTAL_WALLS;
    }

    function setWall(targetIndex) {
        if (targetIndex < 1 || targetIndex > TOTAL_WALLS) return;

        const wallChanged = targetIndex !== currentWallIndex;
        currentWallIndex = targetIndex;
        updateNavButtons();

        if (chamber && isDesktop3D()) {
            if (wallChanged) {
                chamber.classList.add("is-rotating");
                if (rotateTimer) clearTimeout(rotateTimer);
                rotateTimer = setTimeout(finishRotation, 700);
            }
            // Turning right: room rotates by +90deg per wall index
            const rotAngle = (currentWallIndex - 1) * 90;
            chamber.style.transform = `translateZ(var(--cam-z)) rotateY(${rotAngle}deg)`;
        }

        // Toggle active-wall & is-side-wall classes on the rotating chamber faces
        wallFaces.forEach(face => {
            const idx = parseInt(face.getAttribute("data-wall-index"), 10);
            if (idx === currentWallIndex) {
                face.classList.add("active-wall");
                face.classList.remove("is-side-wall");
            } else {
                face.classList.remove("active-wall");
                face.classList.add("is-side-wall");
            }
        });

        // Reduced-motion fallback: bring chosen section into view
        if (!isDesktop3D()) {
            const targetSection = document.getElementById(`wall-${targetIndex}`);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'auto', block: 'start' });
            }
        }
    }

    // Wire PREV / NEXT buttons (exact same function as Registration page)
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentWallIndex > 1) {
                setWall(currentWallIndex - 1);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (currentWallIndex < TOTAL_WALLS) {
                setWall(currentWallIndex + 1);
            }
        });
    }

    // Initial setup
    setWall(1);

    /* ==========================================================================
       3. KEYBOARD LEFT/RIGHT NAVIGATION (No scroll-to-next-wall)
       ========================================================================== */
    window.addEventListener("keydown", (e) => {
        if (!isDesktop3D() || isGestureLocked) return;

        // Do not intercept keystrokes when typing or interacting with form inputs/controls
        if (e.target && (e.target.matches("input, select, textarea, button") || e.target.isContentEditable)) {
            return;
        }

        if (e.key === "ArrowRight") {
            if (currentWallIndex < TOTAL_WALLS) {
                e.preventDefault();
                setWall(currentWallIndex + 1);
            }
        } else if (e.key === "ArrowLeft") {
            if (currentWallIndex > 1) {
                e.preventDefault();
                setWall(currentWallIndex - 1);
            }
        }
    });

    /* ==========================================================================
       4. HORIZONTAL-ONLY TOUCH SWIPE (Vertical scroll NEVER switches walls)
       ========================================================================== */
    let touchStartX = 0;
    let touchStartY = 0;
    let touchCurrentX = 0;
    let touchCurrentY = 0;
    let isTrackingTouch = false;
    let touchInitiatedOnForm = false;

    const SWIPE_THRESHOLD = 45;
    const SWIPE_LOCK_DURATION = 500;

    function navigateWallSwipe(targetWall) {
        if (targetWall < 1 || targetWall > TOTAL_WALLS) return;
        if (isGestureLocked || targetWall === currentWallIndex) return;

        isGestureLocked = true;
        setWall(targetWall);
        setTimeout(() => {
            isGestureLocked = false;
        }, SWIPE_LOCK_DURATION);
    }

    const touchTarget = stage || window;
    touchTarget.addEventListener("touchstart", (e) => {
        if (!isDesktop3D() || e.touches.length !== 1) return;

        if (e.target && e.target.closest("#mobile-bottom-nav, #mobile-side-menu, #mobile-menu-backdrop, #cosmic-nav-wheel, .accom-wall-nav, nav")) {
            isTrackingTouch = false;
            return;
        }

        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchCurrentX = touchStartX;
        touchCurrentY = touchStartY;
        isTrackingTouch = true;
        touchInitiatedOnForm = !!(e.target && e.target.closest("input, select, textarea"));
    }, { passive: true });

    touchTarget.addEventListener("touchmove", (e) => {
        if (!isTrackingTouch || e.touches.length !== 1) return;
        touchCurrentX = e.touches[0].clientX;
        touchCurrentY = e.touches[0].clientY;
    }, { passive: true });

    touchTarget.addEventListener("touchend", () => {
        if (!isTrackingTouch) return;
        isTrackingTouch = false;
        if (isGestureLocked || touchInitiatedOnForm) return;

        const diffX = touchStartX - touchCurrentX;
        const diffY = touchStartY - touchCurrentY;
        const absX = Math.abs(diffX);
        const absY = Math.abs(diffY);

        // Only turn wall on a clear horizontal swipe; never on vertical scroll
        if (absX < SWIPE_THRESHOLD || absX <= absY * 1.25) return;

        if (diffX > 0 && currentWallIndex < TOTAL_WALLS) {
            navigateWallSwipe(currentWallIndex + 1);
        } else if (diffX < 0 && currentWallIndex > 1) {
            navigateWallSwipe(currentWallIndex - 1);
        }
    }, { passive: true });

    /* ==========================================================================
       7. WALL 4 FORM: INTERACTIVE INPUTS, DYNAMIC HOSTEL SELECTION & VALIDATION
       ========================================================================== */
    const bookingForm = document.getElementById("accommodationBookingForm");
    const categorySelect = document.getElementById("acc-category");
    const hostelSelect = document.getElementById("acc-hostel");

    // Dynamic Hostels mapping per Category
    const HOSTEL_OPTIONS = {
        Girls: [
            "Sangam Hall of Residence",
            "Ganga Hall of Residence"
        ],
        Boys: [
            "Rusikulya Hall of Residence",
            "Brahmaputra Hall of Residence"
        ]
    };

    // Ensure every input and select field is directly clickable, focusable, and typable
    if (bookingForm) {
        const formFields = bookingForm.querySelectorAll("input, select");
        formFields.forEach(field => {
            field.addEventListener("click", (e) => {
                e.stopPropagation();
                field.focus();
            });
            field.addEventListener("mousedown", (e) => {
                e.stopPropagation();
            });
            field.addEventListener("focus", () => {
                field.classList.remove("has-error");
            });
        });

        // Clicking on an input wrapper or icon focuses the inner input
        bookingForm.querySelectorAll(".input-wrapper").forEach(wrapper => {
            wrapper.addEventListener("click", (e) => {
                const innerInput = wrapper.querySelector("input, select");
                if (innerInput && innerInput !== document.activeElement) {
                    innerInput.focus();
                }
            });
        });
    }

    // Fail-safe hit testing for Wall 4 inputs in 3D perspective
    window.addEventListener("click", (e) => {
        if (currentWallIndex !== 4) return;
        if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;

        const form = document.getElementById("accommodationBookingForm");
        if (!form) return;

        const inputs = form.querySelectorAll("input, select");
        for (const input of inputs) {
            const rect = input.getBoundingClientRect();
            if (
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom
            ) {
                input.focus();
                break;
            }
        }
    });

    if (categorySelect && hostelSelect) {
        categorySelect.addEventListener("change", () => {
            const selectedCategory = categorySelect.value;
            const hostels = HOSTEL_OPTIONS[selectedCategory];

            // Reset and populate hostels
            hostelSelect.innerHTML = "";

            if (hostels && hostels.length > 0) {
                const defaultOption = document.createElement("option");
                defaultOption.value = "";
                defaultOption.textContent = `Select ${selectedCategory} Hostel`;
                defaultOption.disabled = true;
                defaultOption.selected = true;
                hostelSelect.appendChild(defaultOption);

                hostels.forEach(h => {
                    const opt = document.createElement("option");
                    opt.value = h;
                    opt.textContent = `${h} (${selectedCategory})`;
                    hostelSelect.appendChild(opt);
                });
            } else {
                const placeholder = document.createElement("option");
                placeholder.value = "";
                placeholder.textContent = "Select hostel";
                placeholder.disabled = true;
                placeholder.selected = true;
                hostelSelect.appendChild(placeholder);
            }

            clearError("acc-category");
            clearError("acc-hostel");
        });

        // Auto-synchronize category if user selects a hostel first
        hostelSelect.addEventListener("change", () => {
            clearError("acc-hostel");
            const val = hostelSelect.value;
            if (val && !categorySelect.value) {
                if (HOSTEL_OPTIONS.Girls.some(h => val.includes(h))) {
                    categorySelect.value = "Girls";
                    clearError("acc-category");
                } else if (HOSTEL_OPTIONS.Boys.some(h => val.includes(h))) {
                    categorySelect.value = "Boys";
                    clearError("acc-category");
                }
            }
        });
    }

    // Helper: Show Inline Error
    function showError(fieldId, errorMsg) {
        const inputElem = document.getElementById(fieldId);
        const errElem = document.getElementById(`err-${fieldId}`);
        if (inputElem) {
            inputElem.classList.add("has-error");
        }
        if (errElem) {
            errElem.textContent = errorMsg;
        }
    }

    // Helper: Clear Inline Error
    function clearError(fieldId) {
        const inputElem = document.getElementById(fieldId);
        const errElem = document.getElementById(`err-${fieldId}`);
        if (inputElem) {
            inputElem.classList.remove("has-error");
        }
        if (errElem) {
            errElem.textContent = "";
        }
    }

    // Live validation error clearing on input/change
    const formFieldIds = ["acc-fullname", "acc-email", "acc-phone", "acc-college", "acc-category", "acc-hostel"];
    formFieldIds.forEach(id => {
        const elem = document.getElementById(id);
        if (elem) {
            elem.addEventListener("input", () => clearError(id));
            elem.addEventListener("change", () => clearError(id));
        }
    });

    // Form submission validation
    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();

            let isValid = true;
            let firstInvalid = null;

            // 1. Full Name
            const nameInput = document.getElementById("acc-fullname");
            const nameVal = nameInput ? nameInput.value.trim() : "";
            if (!nameVal || nameVal.length < 2) {
                showError("acc-fullname", "Please enter your full name.");
                isValid = false;
                if (!firstInvalid) firstInvalid = nameInput;
            } else {
                clearError("acc-fullname");
            }

            // 2. Email Address
            const emailInput = document.getElementById("acc-email");
            const emailVal = emailInput ? emailInput.value.trim() : "";
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailVal || !emailRegex.test(emailVal)) {
                showError("acc-email", "Please enter a valid email address.");
                isValid = false;
                if (!firstInvalid) firstInvalid = emailInput;
            } else {
                clearError("acc-email");
            }

            // 3. Phone Number (10-digit Indian mobile)
            const phoneInput = document.getElementById("acc-phone");
            const phoneVal = phoneInput ? phoneInput.value.trim() : "";
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneVal || !phoneRegex.test(phoneVal)) {
                showError("acc-phone", "Please enter a valid 10-digit mobile number.");
                isValid = false;
                if (!firstInvalid) firstInvalid = phoneInput;
            } else {
                clearError("acc-phone");
            }

            // 4. College / Institution
            const collegeInput = document.getElementById("acc-college");
            const collegeVal = collegeInput ? collegeInput.value.trim() : "";
            if (!collegeVal || collegeVal.length < 2) {
                showError("acc-college", "Please enter your college or institution.");
                isValid = false;
                if (!firstInvalid) firstInvalid = collegeInput;
            } else {
                clearError("acc-college");
            }

            // 5. Participant Category
            const catVal = categorySelect ? categorySelect.value : "";
            if (!catVal) {
                showError("acc-category", "Please select your category.");
                isValid = false;
                if (!firstInvalid) firstInvalid = categorySelect;
            } else {
                clearError("acc-category");
            }

            // 6. Hostel Selection
            const hostelVal = hostelSelect ? hostelSelect.value : "";
            if (!hostelVal) {
                showError("acc-hostel", "Please select a hostel.");
                isValid = false;
                if (!firstInvalid) firstInvalid = hostelSelect;
            } else {
                clearError("acc-hostel");
            }

            if (!isValid && firstInvalid) {
                firstInvalid.focus();
            }
        });
    }

});
