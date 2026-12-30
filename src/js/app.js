/* =========================================================
   PRAVAAH — Intro & Portal Transition Controller
   (Dedicated lightweight controller for #pravaah-intro-screen,
    #splash-screen, and #loader-screen on index.html)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splash-screen');
    const loaderScreen = document.getElementById('loader-screen');
    const pravaahIntro = document.getElementById('pravaah-intro-screen');
    const portalFlashOverlay = document.getElementById('portal-flash-overlay');
    const portalLoaderBar = document.querySelector('.portal-loader-bar');

    let hasAlreadyEnteredPortal = false;
    try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('firsttime') === 'true' || params.get('replay') === 'true') {
            sessionStorage.removeItem('portalEntered');
            hasAlreadyEnteredPortal = false;
        } else {
            hasAlreadyEnteredPortal =
                (sessionStorage.getItem('portalEntered') === 'true') ||
                (params.get('skipintro') === 'true');
        }
    } catch (e) {}

    let portalPlaybackActive = false;
    let portalHasEntered = hasAlreadyEnteredPortal;
    let introDismissed = hasAlreadyEnteredPortal;
    let flashTriggered = false;
    let splashAnimFrameId = null;
    let portalAnimFrameId = null;
    let cyberAudioInstance = null;
    let portalSoundMuted = true;
    let portalAudioCtx = null;

    if (portalHasEntered) {
        document.body.classList.add('portal-entered');
        document.documentElement.classList.add('portal-entered-fast');
        if (splashScreen) {
            splashScreen.classList.add('hidden');
            splashScreen.classList.remove('active-screen');
            splashScreen.style.display = 'none';
        }
        if (pravaahIntro) {
            pravaahIntro.classList.add('hidden');
            pravaahIntro.style.display = 'none';
        }
        if (loaderScreen) {
            loaderScreen.classList.add('hidden');
            loaderScreen.classList.remove('active-screen');
            loaderScreen.style.display = 'none';
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        return; // Nothing else needed once portal has been entered
    }

    document.body.classList.remove('portal-entered');
    document.documentElement.classList.remove('portal-entered-fast');
    if (splashScreen) {
        splashScreen.classList.remove('hidden');
        splashScreen.classList.add('active-screen');
    }

    function stopPravaahSplashAnimation() {
        if (splashAnimFrameId) {
            cancelAnimationFrame(splashAnimFrameId);
            splashAnimFrameId = null;
        }
        if (cyberAudioInstance && cyberAudioInstance.ctx && cyberAudioInstance.ctx.state !== 'closed') {
            try { cyberAudioInstance.ctx.suspend(); } catch (err) {}
        }
    }

    function proceedToFirstPage() {
        if (introDismissed) return;
        introDismissed = true;
        if (pravaahIntro) {
            pravaahIntro.classList.add('intro-fade-out');
            setTimeout(() => {
                pravaahIntro.classList.add('hidden');
                stopPravaahSplashAnimation();
                if (window.resizeHeroWarp) window.resizeHeroWarp();
            }, 500);
        }
        if (splashScreen) {
            splashScreen.classList.add('hero-active-revealed');
        }
    }
    window.proceedToFirstPage = proceedToFirstPage;

    function initPravaahSplashAnimation() {
        if (portalHasEntered) return;

        const splashCanvas = document.getElementById('pravaah-glitch-canvas');
        if (!splashCanvas) return;

        const ctx = splashCanvas.getContext('2d');
        const offCanvas = document.createElement('canvas');
        const offCtx = offCanvas.getContext('2d');
        const mosaicCanvas = document.createElement('canvas');
        const mosaicCtx = mosaicCanvas.getContext('2d');
        let offCanvasReadyKey = '';

        class CyberAudio {
            constructor() { this.ctx = null; this.enabled = false; this.masterGain = null; }
            init() {
                if (this.ctx) {
                    if (this.ctx.state === 'suspended') this.ctx.resume();
                    return;
                }
                try {
                    const AudioContext = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioContext();
                    this.masterGain = this.ctx.createGain();
                    this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
                    this.masterGain.connect(this.ctx.destination);
                } catch (e) {}
            }
            toggle() {
                this.init();
                this.enabled = !this.enabled;
                if (this.masterGain && this.ctx) {
                    this.masterGain.gain.setValueAtTime(this.enabled ? 0.35 : 0, this.ctx.currentTime);
                }
                return this.enabled;
            }
            playGlitchCrunch() {
                if (!this.enabled || !this.ctx) return;
                try {
                    const now = this.ctx.currentTime;
                    const bufferSize = Math.floor(this.ctx.sampleRate * 0.07);
                    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
                    const data = buffer.getChannelData(0);
                    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
                    const noise = this.ctx.createBufferSource();
                    noise.buffer = buffer;
                    const filter = this.ctx.createBiquadFilter();
                    filter.type = 'bandpass';
                    filter.frequency.setValueAtTime(1400 + Math.random() * 2200, now);
                    filter.Q.setValueAtTime(3.5, now);
                    const gain = this.ctx.createGain();
                    gain.gain.setValueAtTime(0.2, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
                    noise.connect(filter); filter.connect(gain); gain.connect(this.masterGain);
                    noise.start(now);
                } catch (e) {}
            }
            playScanLaser(progress) {
                if (!this.enabled || !this.ctx || Math.random() > 0.4) return;
                try {
                    const now = this.ctx.currentTime;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sawtooth';
                    const startFreq = 260 + progress * 550;
                    osc.frequency.setValueAtTime(startFreq, now);
                    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.5, now + 0.05);
                    gain.gain.setValueAtTime(0.06, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
                    osc.connect(gain); gain.connect(this.masterGain);
                    osc.start(now); osc.stop(now + 0.05);
                } catch (e) {}
            }
            playImpactBoom() {
                if (!this.enabled || !this.ctx) return;
                try {
                    const now = this.ctx.currentTime;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(130, now);
                    osc.frequency.exponentialRampToValueAtTime(32, now + 0.8);
                    gain.gain.setValueAtTime(0.48, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
                    osc.connect(gain); gain.connect(this.masterGain);
                    osc.start(now); osc.stop(now + 0.8);
                } catch (e) {}
            }
        }

        const audio = new CyberAudio();
        cyberAudioInstance = audio;

        class SparkParticle {
            constructor(x, y, vx, vy, size, color, life) {
                this.x = x; this.y = y; this.vx = vx; this.vy = vy;
                this.size = size; this.color = color;
                this.life = life; this.maxLife = life; this.alpha = 1;
            }
            update(dt) {
                this.x += this.vx * dt * 60;
                this.y += this.vy * dt * 60;
                this.vy += 0.02;
                this.life -= dt;
                this.alpha = Math.max(0, this.life / this.maxLife);
            }
            draw(targetCtx) {
                if (this.alpha <= 0) return;
                targetCtx.globalAlpha = this.alpha;
                targetCtx.fillStyle = this.color;
                targetCtx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
            }
        }

        const state = {
            currentLogo: 'blue',
            isPlaying: true,
            time: 0,
            duration: 1.8,
            scanStart: 0.1,
            scanEnd: 1.4,
            sheenStart: 1.42,
            sheenEnd: 1.78,
            speed: 1.0,
            hasPlayedBoom: false,
            targetTiltX: 0,
            targetTiltY: 0,
            currentTiltX: 0,
            currentTiltY: 0,
            particles: [],
            images: {},
            imagesLoaded: false
        };

        const imageSources = {
            blue: 'assets/videos/pravaah animation/pravaah_blue.png',
            edges: 'assets/videos/pravaah animation/pravaah_edges_blue.png'
        };

        let loadedCount = 0;
        const totalImages = Object.keys(imageSources).length;
        for (const key in imageSources) {
            const img = new Image();
            img.onload = () => {
                loadedCount++;
                state.images[key] = img;
                if (key === state.currentLogo) {
                    offCanvas.width = img.width;
                    offCanvas.height = img.height;
                    offCanvasReadyKey = key;
                }
                if (loadedCount === totalImages) {
                    state.imagesLoaded = true;
                }
            };
            img.src = imageSources[key];
        }

        function spawnScanSparks(x, y, count, color) {
            for (let i = 0; i < count; i++) {
                const angle = (Math.random() * Math.PI) + Math.PI;
                const speed = 0.8 + Math.random() * 3.5;
                const vx = Math.cos(angle) * speed + (Math.random() - 0.5) * 2;
                const vy = Math.sin(angle) * speed * 0.8;
                const size = 1.5 + Math.random() * 3.5;
                const life = 0.4 + Math.random() * 0.6;
                state.particles.push(new SparkParticle(x + (Math.random() - 0.5) * 40, y, vx, vy, size, color, life));
            }
            if (state.particles.length > 160) {
                state.particles.splice(0, state.particles.length - 160);
            }
        }

        const ambientDust = [];
        for (let i = 0; i < 32; i++) {
            ambientDust.push({
                x: Math.random(),
                y: Math.random(),
                vx: (Math.random() - 0.5) * 0.0003,
                vy: -0.0002 - Math.random() * 0.0004,
                size: 1 + Math.random() * 2.2,
                alpha: 0.15 + Math.random() * 0.45,
                hue: Math.random() > 0.5 ? 'rgba(0, 242, 254, ' : 'rgba(56, 189, 248, '
            });
        }

        let viewW = 0;
        let viewH = 0;

        function onResize() {
            if (portalHasEntered || introDismissed) return;
            const rect = splashCanvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            viewW = rect.width || window.innerWidth;
            viewH = rect.height || window.innerHeight;
            splashCanvas.width = Math.round(viewW * dpr);
            splashCanvas.height = Math.round(viewH * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        window.addEventListener('resize', onResize, { passive: true });
        onResize();

        function onMouseMove(e) {
            if (portalHasEntered || introDismissed) return;
            state.targetTiltX = (e.clientX - viewW / 2) / (viewW / 2) * 12;
            state.targetTiltY = (e.clientY - viewH / 2) / (viewH / 2) * 8;
        }
        function onTouchMove(e) {
            if (portalHasEntered || introDismissed || !e.touches[0]) return;
            state.targetTiltX = (e.touches[0].clientX - viewW / 2) / (viewW / 2) * 12;
            state.targetTiltY = (e.touches[0].clientY - viewH / 2) / (viewH / 2) * 8;
        }
        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: true });

        splashCanvas.addEventListener('click', (e) => {
            e.preventDefault();
            proceedToFirstPage();
        });

        if (pravaahIntro) {
            pravaahIntro.addEventListener('click', (e) => {
                if (e.target.closest('.intro-top-controls')) return;
                proceedToFirstPage();
            });
        }

        function renderWetFloorReflection(logoX, logoY, logoW, logoH, horizonY) {
            ctx.save();
            const floorH = viewH - horizonY;
            if (floorH <= 0) {
                ctx.restore();
                return;
            }

            const floorGrad = ctx.createLinearGradient(0, horizonY, 0, viewH);
            floorGrad.addColorStop(0, 'rgba(0, 0, 0, 0.45)');
            floorGrad.addColorStop(0.35, 'rgba(0, 0, 0, 0.88)');
            floorGrad.addColorStop(1, '#000000');
            ctx.fillStyle = floorGrad;
            ctx.fillRect(0, horizonY, viewW, floorH);

            const reflW = logoW * 1.05;
            const reflH = logoH * 0.65;
            const reflX = logoX - (reflW - logoW) / 2;
            const reflY = horizonY;

            ctx.save();
            ctx.beginPath();
            ctx.rect(0, horizonY, viewW, floorH);
            ctx.clip();

            ctx.translate(reflX + reflW / 2, reflY);
            ctx.scale(1, -1);
            ctx.translate(-(reflX + reflW / 2), -reflY);

            ctx.globalAlpha = 0.28;
            ctx.drawImage(offCanvas, reflX, reflY - reflH, reflW, reflH);
            ctx.restore();

            const horizonLine = ctx.createLinearGradient(viewW * 0.15, horizonY, viewW * 0.85, horizonY);
            horizonLine.addColorStop(0, 'rgba(0, 242, 254, 0)');
            horizonLine.addColorStop(0.5, 'rgba(0, 242, 254, 0.35)');
            horizonLine.addColorStop(1, 'rgba(0, 242, 254, 0)');
            ctx.strokeStyle = horizonLine;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(viewW * 0.15, horizonY);
            ctx.lineTo(viewW * 0.85, horizonY);
            ctx.stroke();

            ctx.restore();
        }

        let lastFrameTime = performance.now();

        function renderSplashGlitch(now) {
            if (portalHasEntered || introDismissed) {
                window.removeEventListener('resize', onResize);
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('touchmove', onTouchMove);
                stopPravaahSplashAnimation();
                return;
            }

            splashAnimFrameId = requestAnimationFrame(renderSplashGlitch);
            if (document.hidden) {
                lastFrameTime = now;
                return;
            }

            const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
            lastFrameTime = now;

            if (state.isPlaying) {
                state.time += dt * state.speed;
                if (state.time >= state.duration) {
                    state.time = state.duration;
                    state.isPlaying = false;
                    setTimeout(() => {
                        if (!introDismissed) proceedToFirstPage();
                    }, 400);
                }
            }

            state.currentTiltX += (state.targetTiltX - state.currentTiltX) * 0.08;
            state.currentTiltY += (state.targetTiltY - state.currentTiltY) * 0.08;

            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, viewW, viewH);
            if (!state.imagesLoaded) return;

            const activeImg = state.images[state.currentLogo] || state.images.blue;
            const edgeImg = state.images.edges;

            // Allocate offCanvas once per active image instead of reallocating backing bitmap every frame
            if (offCanvasReadyKey !== state.currentLogo || offCanvas.width !== activeImg.width || offCanvas.height !== activeImg.height) {
                offCanvas.width = activeImg.width;
                offCanvas.height = activeImg.height;
                offCanvasReadyKey = state.currentLogo;
            }
            offCtx.clearRect(0, 0, offCanvas.width, offCanvas.height);

            const maxLogoW = Math.min(viewW * (viewW < 768 ? 0.86 : 0.62), 540);
            const scale = maxLogoW / activeImg.width;
            const logoW = activeImg.width * scale;
            const logoH = activeImg.height * scale;

            const logoCenterX = viewW / 2 + state.currentTiltX * 1.5;
            const floatOffset = Math.sin(state.time * 2.2) * 4;
            const logoCenterY = (viewH * (viewW < 768 ? 0.38 : 0.40)) + floatOffset + state.currentTiltY * 1.2;

            const logoX = logoCenterX - logoW / 2;
            const logoY = logoCenterY - logoH / 2;
            const horizonY = logoCenterY + logoH * 0.62;

            // Ambient radial halo
            const radialGlow = ctx.createRadialGradient(logoCenterX, logoCenterY, 20, logoCenterX, logoCenterY, logoW * 0.85);
            let glowAlpha = 0.22;
            if (state.time > state.scanStart && state.time < state.scanEnd) {
                glowAlpha = 0.36 + Math.sin(state.time * 25) * 0.1;
                audio.playScanLaser((state.time - state.scanStart) / (state.scanEnd - state.scanStart));
                if (Math.random() < 0.15) audio.playGlitchCrunch();
            } else if (state.time >= state.sheenStart && state.time <= state.sheenEnd) {
                glowAlpha = 0.48;
                if (!state.hasPlayedBoom) {
                    audio.playImpactBoom();
                    state.hasPlayedBoom = true;
                }
            }
            radialGlow.addColorStop(0, `rgba(0, 242, 254, ${glowAlpha})`);
            radialGlow.addColorStop(0.5, `rgba(0, 120, 255, ${glowAlpha * 0.35})`);
            radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

            ctx.fillStyle = radialGlow;
            ctx.beginPath();
            ctx.arc(logoCenterX, logoCenterY, logoW * 0.9, 0, Math.PI * 2);
            ctx.fill();

            // Ambient cyber dust
            for (let i = 0; i < ambientDust.length; i++) {
                const p = ambientDust[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.y < 0) p.y = 1;
                if (p.x < 0) p.x = 1;
                if (p.x > 1) p.x = 0;
                ctx.fillStyle = p.hue + p.alpha + ')';
                ctx.fillRect(p.x * viewW, p.y * viewH, p.size, p.size);
            }

            const natW = activeImg.width;
            const natH = activeImg.height;

            let scanProgress = 0;
            if (state.time >= state.scanEnd) {
                scanProgress = 1;
            } else if (state.time >= state.scanStart) {
                const norm = (state.time - state.scanStart) / (state.scanEnd - state.scanStart);
                scanProgress = norm < 0.5 ? 4 * norm * norm * norm : 1 - Math.pow(-2 * norm + 2, 3) / 2;
            }

            const scanCurrentY = scanProgress * natH;
            const scanBandHeight = Math.round(natH * 0.17);

            if (scanProgress < 1.0) {
                offCtx.save();
                offCtx.globalAlpha = 0.35 + Math.sin(state.time * 30 + Math.random()) * 0.15;
                offCtx.drawImage(edgeImg, 0, 0);
                offCtx.restore();
            }

            if (scanCurrentY > 0) {
                const revealTopH = Math.max(0, scanCurrentY - scanBandHeight * 0.5);
                if (revealTopH > 0) {
                    offCtx.save();
                    offCtx.beginPath();
                    offCtx.rect(0, 0, natW, revealTopH);
                    offCtx.clip();
                    offCtx.drawImage(activeImg, 0, 0);
                    offCtx.restore();
                }
            }

            if (scanProgress > 0 && scanProgress < 1.0) {
                const bandTop = Math.max(0, scanCurrentY - scanBandHeight);
                const bandBottom = Math.min(natH, scanCurrentY + scanBandHeight * 0.45);
                const bandH = bandBottom - bandTop;

                if (bandH > 0) {
                    offCtx.save();
                    offCtx.beginPath();
                    offCtx.rect(0, bandTop, natW, bandH);
                    offCtx.clip();

                    const blockSize = Math.max(14, Math.round(natW / 40));
                    const downW = Math.max(1, Math.floor(natW / blockSize));
                    const downH = Math.max(1, Math.floor(bandH / blockSize));
                    if (mosaicCanvas.width !== downW || mosaicCanvas.height !== downH) {
                        mosaicCanvas.width = downW;
                        mosaicCanvas.height = downH;
                    }
                    mosaicCtx.imageSmoothingEnabled = false;
                    mosaicCtx.drawImage(activeImg, 0, bandTop, natW, bandH, 0, 0, downW, downH);

                    const chromOffset = Math.round(5 + Math.random() * 8);
                    offCtx.imageSmoothingEnabled = false;
                    offCtx.globalAlpha = 0.7;
                    offCtx.drawImage(mosaicCanvas, 0, 0, downW, downH, -chromOffset, bandTop, natW, bandH);
                    offCtx.drawImage(mosaicCanvas, 0, 0, downW, downH, chromOffset, bandTop, natW, bandH);
                    offCtx.globalAlpha = 1;
                    offCtx.drawImage(mosaicCanvas, 0, 0, downW, downH, 0, bandTop, natW, bandH);
                    offCtx.imageSmoothingEnabled = true;

                    for (let r = 0; r < downH; r++) {
                        const by = bandTop + r * blockSize;
                        for (let c = 0; c < downW; c++) {
                            const bx = c * blockSize;
                            if (Math.random() < 0.35) {
                                const isCyan = Math.random() < 0.65;
                                offCtx.fillStyle = isCyan ? '#00f2fe' : '#38bdf8';
                                offCtx.fillRect(bx, by, blockSize - 1, blockSize - 1);
                                if (Math.random() < 0.08) {
                                    spawnScanSparks(logoX + (bx / natW) * logoW, logoY + (by / natH) * logoH, 1, isCyan ? '#00f2fe' : '#38bdf8');
                                }
                            }
                        }
                    }
                    offCtx.restore();

                    const laserHalf = Math.max(6, Math.round(natH * 0.012));
                    const laserGrad = offCtx.createLinearGradient(0, scanCurrentY - laserHalf, 0, scanCurrentY + laserHalf);
                    laserGrad.addColorStop(0, 'rgba(0, 242, 254, 0)');
                    laserGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
                    laserGrad.addColorStop(1, 'rgba(0, 242, 254, 0)');
                    offCtx.fillStyle = laserGrad;
                    offCtx.fillRect(0, scanCurrentY - laserHalf, natW, laserHalf * 2);
                }
            }

            if (state.time >= state.sheenStart && state.time <= state.sheenEnd) {
                const sheenNorm = (state.time - state.sheenStart) / (state.sheenEnd - state.sheenStart);
                const sheenX = -natW * 0.4 + sheenNorm * (natW * 1.8);
                const sheenWidth = Math.round(natW * 0.25);

                offCtx.save();
                offCtx.globalCompositeOperation = 'source-atop';
                const sheenGrad = offCtx.createLinearGradient(sheenX - sheenWidth, 0, sheenX + sheenWidth, natH);
                sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
                sheenGrad.addColorStop(0.4, 'rgba(0, 242, 254, 0.45)');
                sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
                sheenGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.52)');
                sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
                offCtx.fillStyle = sheenGrad;
                offCtx.fillRect(0, 0, natW, natH);
                offCtx.restore();
            }

            // Draw primary logo without expensive per-frame shadowBlur
            ctx.save();
            ctx.translate(logoCenterX, logoCenterY);
            ctx.transform(1, state.currentTiltY * 0.005, state.currentTiltX * 0.005, 1, 0, 0);
            ctx.translate(-logoCenterX, -logoCenterY);
            ctx.drawImage(offCanvas, logoX, logoY, logoW, logoH);
            ctx.restore();

            ctx.save();
            for (let i = state.particles.length - 1; i >= 0; i--) {
                const p = state.particles[i];
                p.update(dt);
                if (p.alpha <= 0) state.particles.splice(i, 1);
                else p.draw(ctx);
            }
            ctx.restore();

            renderWetFloorReflection(logoX, logoY, logoW, logoH, horizonY);
        }

        splashAnimFrameId = requestAnimationFrame(renderSplashGlitch);
    }

    initPravaahSplashAnimation();

    function playPortalSFX() {
        if (portalSoundMuted) return;
        try {
            if (!portalAudioCtx) {
                portalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (portalAudioCtx.state === 'suspended') portalAudioCtx.resume();
            const now = portalAudioCtx.currentTime;
            const osc = portalAudioCtx.createOscillator();
            const gain = portalAudioCtx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 1.0);
            const filter = portalAudioCtx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1200, now);
            filter.frequency.exponentialRampToValueAtTime(8000, now + 1.0);
            gain.gain.setValueAtTime(0.35, now);
            gain.gain.linearRampToValueAtTime(0.55, now + 0.9);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
            osc.connect(filter); filter.connect(gain); gain.connect(portalAudioCtx.destination);
            osc.start(now); osc.stop(now + 1.35);
        } catch (e) {}
    }

    window.launchPortalVideo = launchPortalVideo;
    function launchPortalVideo() {
        if (portalHasEntered || portalPlaybackActive) return;
        stopPravaahSplashAnimation();
        portalPlaybackActive = true;
        flashTriggered = false;

        if (loaderScreen) {
            loaderScreen.classList.remove('hidden', 'fade-out-loader');
            loaderScreen.classList.add('active-screen');
        }
        if (portalFlashOverlay) {
            portalFlashOverlay.classList.remove('active-flash', 'fade-out');
        }

        const canvas = document.getElementById('portal-warp-canvas');
        if (!canvas) {
            enterUniverse();
            return;
        }

        const ctx = canvas.getContext('2d');
        const shockwave1 = document.getElementById('portal-shockwave-ring');
        const shockwave2 = document.getElementById('portal-shockwave-ring-2');
        const glitchOverlay = document.getElementById('portal-glitch-overlay');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let cx = width / 2;
        let cy = height / 2;

        const onResize = () => {
            if (!portalPlaybackActive) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            cx = width / 2;
            cy = height / 2;
        };
        window.addEventListener('resize', onResize, { passive: true });

        if (portalLoaderBar) {
            portalLoaderBar.style.transition = 'none';
            portalLoaderBar.style.width = '0%';
            requestAnimationFrame(() => {
                portalLoaderBar.style.transition = 'width 2.2s linear';
                portalLoaderBar.style.width = '100%';
            });
        }

        if (shockwave1) shockwave1.classList.remove('blast');
        if (shockwave2) shockwave2.classList.remove('blast');
        if (glitchOverlay) glitchOverlay.classList.remove('active');

        playPortalSFX();

        const STAR_COUNT = 240;
        const stars = [];
        const COLOR_PALETTE = ['#00f2fe', '#ff007f', '#ff5722', '#ffffff'];

        class WarpStar {
            constructor() { this.reset(true); }
            reset(initial = false) {
                this.x = (Math.random() - 0.5) * width * 2.2;
                this.y = (Math.random() - 0.5) * height * 2.2;
                this.z = initial ? Math.random() * 2000 : 2000;
                this.pz = this.z;
                const p = Math.random();
                this.colorIdx = p < 0.40 ? 0 : p < 0.70 ? 1 : p < 0.88 ? 2 : 3;
                this.baseSize = Math.random() * 1.8 + 0.8;
            }
            update(speed) {
                this.pz = this.z;
                this.z -= speed;
                if (this.z <= 1) this.reset(false);
            }
        }

        for (let i = 0; i < STAR_COUNT; i++) stars.push(new WarpStar());

        function drawAllStars(speed) {
            for (let i = 0; i < STAR_COUNT; i++) stars[i].update(speed);
            const isStreaking = speed > 10;
            ctx.lineCap = 'round';

            for (let c = 0; c < 4; c++) {
                ctx.beginPath();
                ctx.strokeStyle = COLOR_PALETTE[c];
                ctx.fillStyle = COLOR_PALETTE[c];
                let hasDrawn = false;

                for (let i = 0; i < STAR_COUNT; i++) {
                    const s = stars[i];
                    if (s.colorIdx !== c) continue;
                    const k = 420 / s.z;
                    const px = s.x * k + cx;
                    const py = s.y * k + cy;
                    if (px < -80 || px > width + 80 || py < -80 || py > height + 80) continue;

                    if (isStreaking) {
                        const pk = 420 / s.pz;
                        ctx.moveTo(s.x * pk + cx, s.y * pk + cy);
                        ctx.lineTo(px, py);
                        hasDrawn = true;
                    } else {
                        const size = Math.max(1, (1 - s.z / 2000) * s.baseSize * 2);
                        ctx.fillRect(px - size * 0.5, py - size * 0.5, size, size);
                    }
                }
                if (hasDrawn && isStreaking) {
                    ctx.lineWidth = speed > 35 ? 2.2 : 1.5;
                    ctx.stroke();
                }
            }
        }

        const RING_COUNT = 12;
        const tunnelRings = [];
        for (let i = 0; i < RING_COUNT; i++) {
            tunnelRings.push({ z: (i / RING_COUNT) * 1900, angle: i * 0.22 });
        }

        function drawSeptagon(targetCtx, x, y, radius, rotation) {
            targetCtx.beginPath();
            for (let i = 0; i < 7; i++) {
                const a = rotation + (i * Math.PI * 2 / 7);
                const sx = x + Math.cos(a) * radius;
                const sy = y + Math.sin(a) * radius;
                if (i === 0) targetCtx.moveTo(sx, sy);
                else targetCtx.lineTo(sx, sy);
            }
            targetCtx.closePath();
        }

        const animStartTime = performance.now();
        let warpSpeed = 95;
        let currentPhase = 'fast_warp';
        let globalRotation = 0;
        let frameCount = 0;

        function renderPortalFrame(now) {
            if (!portalPlaybackActive || portalHasEntered) {
                window.removeEventListener('resize', onResize);
                return;
            }
            portalAnimFrameId = requestAnimationFrame(renderPortalFrame);
            frameCount++;

            const elapsed = (now - animStartTime) / 1000;
            ctx.fillStyle = warpSpeed > 30 ? 'rgba(3, 0, 20, 0.35)' : 'rgba(3, 0, 20, 0.65)';
            ctx.fillRect(0, 0, width, height);

            if (elapsed < 1.05) {
                currentPhase = 'fast_warp';
                warpSpeed = 115 + Math.sin(elapsed * 6) * 20;
                if (glitchOverlay) {
                    if (frameCount % 8 === 0) glitchOverlay.classList.add('active');
                    else if (frameCount % 4 === 0) glitchOverlay.classList.remove('active');
                }
            } else if (elapsed < 1.38) {
                currentPhase = 'singularity';
                warpSpeed = 35 - ((elapsed - 1.05) / 0.33) * 30;
                if (glitchOverlay) glitchOverlay.classList.add('active');
            } else {
                if (!flashTriggered) {
                    flashTriggered = true;
                    if (glitchOverlay) glitchOverlay.classList.remove('active');
                    if (portalFlashOverlay) portalFlashOverlay.classList.add('active-flash');
                    if (shockwave1 && shockwave2) {
                        requestAnimationFrame(() => {
                            shockwave1.classList.add('blast');
                            shockwave2.classList.add('blast');
                        });
                    }
                    setTimeout(() => { enterUniverse(); }, 120);
                }
                return;
            }

            drawAllStars(warpSpeed);

            if (currentPhase === 'fast_warp' || currentPhase === 'singularity') {
                globalRotation += 0.030;
                for (let i = 0; i < tunnelRings.length; i++) {
                    const r = tunnelRings[i];
                    r.z -= warpSpeed * 1.5;
                    if (r.z <= 20) r.z += 1900;
                    const k = 420 / r.z;
                    const radius = 280 * k;
                    if (radius > 1 && radius < width * 1.25) {
                        ctx.lineWidth = Math.max(1, 3.5 * k);
                        ctx.strokeStyle = i % 3 === 0 ? 'rgba(0, 242, 254, 0.55)'
                            : i % 3 === 1 ? 'rgba(255, 0, 127, 0.55)'
                            : 'rgba(255, 87, 34, 0.55)';
                        drawSeptagon(ctx, cx, cy, radius, r.angle + globalRotation);
                        ctx.stroke();
                    }
                }
            }
        }

        portalAnimFrameId = requestAnimationFrame(renderPortalFrame);

        setTimeout(() => {
            if (portalPlaybackActive && !portalHasEntered) enterUniverse();
        }, 1500);
    }

    function onWheelPrePortal(e) {
        if (portalHasEntered) return;
        if (!introDismissed) {
            if (e.deltaY > 15) {
                e.preventDefault();
                proceedToFirstPage();
            }
            return;
        }
        if (!portalPlaybackActive && e.deltaY > 15) {
            e.preventDefault();
            launchPortalVideo();
        }
    }

    function onKeyDownPrePortal(e) {
        if (portalPlaybackActive && !portalHasEntered) {
            if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                enterUniverse();
            }
        }
    }

    window.addEventListener('wheel', onWheelPrePortal, { passive: false });
    window.addEventListener('keydown', onKeyDownPrePortal);

    let prePortalTouchY = 0;
    if (pravaahIntro) {
        pravaahIntro.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches[0]) prePortalTouchY = e.touches[0].clientY;
        }, { passive: true });
        pravaahIntro.addEventListener('touchend', (e) => {
            if (!introDismissed && e.changedTouches && e.changedTouches[0]) {
                const diff = prePortalTouchY - e.changedTouches[0].clientY;
                if (diff > 20 || Math.abs(diff) < 10) proceedToFirstPage();
            }
        }, { passive: true });
    }

    if (splashScreen) {
        splashScreen.addEventListener('touchstart', (e) => {
            if (!portalHasEntered && e.touches && e.touches[0]) {
                prePortalTouchY = e.touches[0].clientY;
            }
        }, { passive: true });
        splashScreen.addEventListener('touchend', (e) => {
            if (!introDismissed) {
                proceedToFirstPage();
                return;
            }
            if (!portalHasEntered && !portalPlaybackActive && e.changedTouches && e.changedTouches[0]) {
                const diff = prePortalTouchY - e.changedTouches[0].clientY;
                if (diff > 25) launchPortalVideo();
            }
        }, { passive: true });
    }

    function enterUniverse() {
        if (portalHasEntered) return;
        portalHasEntered = true;
        portalPlaybackActive = false;
        stopPravaahSplashAnimation();

        // Remove all pre-portal global listeners once user enters the site
        window.removeEventListener('wheel', onWheelPrePortal);
        window.removeEventListener('keydown', onKeyDownPrePortal);

        if (portalAnimFrameId) {
            cancelAnimationFrame(portalAnimFrameId);
            portalAnimFrameId = null;
        }

        try { sessionStorage.setItem('portalEntered', 'true'); } catch (e) {}

        if (splashScreen) {
            splashScreen.classList.add('hidden');
            splashScreen.classList.remove('active-screen');
        }

        document.body.classList.add('portal-entered');
        document.documentElement.classList.add('portal-entered-fast');
        window.scrollTo({ top: 0, behavior: 'instant' });

        if (portalFlashOverlay) {
            portalFlashOverlay.classList.add('fade-out');
            setTimeout(() => {
                portalFlashOverlay.classList.remove('active-flash', 'fade-out');
            }, 700);
        }

        if (loaderScreen) {
            loaderScreen.classList.add('fade-out-loader');
            setTimeout(() => {
                loaderScreen.classList.remove('active-screen', 'fade-out-loader');
                loaderScreen.classList.add('hidden');
            }, 360);
        }
    }
});
