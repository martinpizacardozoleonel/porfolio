/* ==========================================================
   CODE EFFECTS — experiencia de scroll "programación"
   ----------------------------------------------------------
   - Barra de progreso de scroll + HUD tipo devtools
   - Lluvia de código que reacciona a la velocidad y
     dirección del scroll (baja = compila, sube = revierte)
   - Foco de luz que sigue al cursor
   ========================================================== */
(function () {
    'use strict';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    /* ------------------------------------------------------
       1. Referencias de UI
       ------------------------------------------------------ */
    const progressBar = document.getElementById('scroll-progress-bar');
    const hud = document.getElementById('dev-hud');
    const hudFill = document.getElementById('hud-fill');
    const hudBuild = document.getElementById('hud-build');
    const hudDir = document.getElementById('hud-dir');
    const hudSector = document.getElementById('hud-sector');
    const hudStatus = document.getElementById('hud-status');

    const SECTORS = [
        { id: 'core', name: 'sobre-mi' },
        { id: 'quantum', name: 'proyectos' },
        { id: 'solution', name: 'habilidades' },
        { id: 'systems', name: 'contacto' }
    ];

    const sectionEls = SECTORS
        .map((sector) => {
            const el = document.getElementById(sector.id);
            return el ? { el, name: sector.name } : null;
        })
        .filter(Boolean);

    /* ------------------------------------------------------
       2. Estado del scroll
       ------------------------------------------------------ */
    const scroll = {
        last: window.scrollY,
        velocity: 0,
        direction: 0,      // 1 = abajo, -1 = arriba, 0 = quieto
        idleFrames: 0,
        energy: 0          // 0..1 — intensidad del efecto
    };

    let lastPct = -1;
    let lastSectorName = '';
    let lastDirLabel = '';
    let lastStatus = '';

    function currentSectorName() {
        const probe = window.innerHeight * 0.4;
        let name = sectionEls.length ? sectionEls[0].name : 'sobre-mi';
        for (let i = 0; i < sectionEls.length; i++) {
            if (sectionEls[i].el.getBoundingClientRect().top <= probe) {
                name = sectionEls[i].name;
            }
        }
        return name;
    }

    function updateScrollUI() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        const rounded = Math.round(pct);

        if (rounded !== lastPct) {
            lastPct = rounded;
            if (progressBar) progressBar.style.width = pct.toFixed(2) + '%';
            if (hudFill) hudFill.style.transform = 'scaleX(' + (pct / 100).toFixed(4) + ')';
            if (hudBuild) hudBuild.textContent = rounded + '%';
        }

        const sectorName = currentSectorName();
        if (sectorName !== lastSectorName) {
            lastSectorName = sectorName;
            if (hudSector) hudSector.textContent = sectorName;
        }

        let dirLabel = 'IDLE';
        let status = 'scroll --watch';
        if (scroll.direction > 0) {
            dirLabel = '▼ DOWN';
            status = 'fetching next.module()';
        } else if (scroll.direction < 0) {
            dirLabel = '▲ UP';
            status = 'git revert --scroll';
        }

        if (dirLabel !== lastDirLabel) {
            lastDirLabel = dirLabel;
            if (hudDir) hudDir.textContent = dirLabel;
        }
        if (status !== lastStatus) {
            lastStatus = status;
            if (hudStatus) hudStatus.textContent = status;
        }
        if (hud) {
            hud.classList.toggle('is-active', scroll.direction !== 0);
            hud.classList.toggle('is-reverse', scroll.direction < 0);
        }
    }

    /* ------------------------------------------------------
       3. Lluvia de código (canvas)
       ------------------------------------------------------ */
    const rain = document.getElementById('code-rain');
    let rainCtx = null;
    let columns = [];
    let rainW = 0;
    let rainH = 0;

    const GLYPHS = (
        '{}[]()<>=+-*/;:?!01&|^~$#abcdefghijklmnopqrstuvwxyz' +
        '{}[]()<>=+-*/;:?!01&|^~'
    );
    const TOKENS = ['const', 'let', 'fn', '=>', 'async', 'await', 'return', 'class',
        'if', 'else', 'for', 'true', 'false', 'null', '0x1F', '</>', 'git', 'npm'];
    const COLORS = ['129,140,248', '6,182,212', '168,85,247'];

    function randomGlyph() {
        if (Math.random() < 0.05) {
            return TOKENS[(Math.random() * TOKENS.length) | 0];
        }
        return GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }

    function buildColumns() {
        const fontSize = 14;
        const step = 18;
        const count = Math.ceil(rainW / step);
        columns = [];
        for (let i = 0; i < count; i++) {
            columns.push({
                x: i * step + 4,
                head: -Math.random() * rainH,
                speed: 0.45 + Math.random() * 1.5,
                glyph: randomGlyph(),
                rgb: COLORS[(Math.random() * COLORS.length) | 0],
                fontSize: fontSize
            });
        }
    }

    function resizeRain() {
        if (!rain) return;
        rainW = rain.clientWidth;
        rainH = rain.clientHeight;
        // Presupuesto de píxeles: el efecto es decorativo, no necesita DPR completo en pantallas grandes
        const area = rainW * rainH;
        const maxDpr = area > 1500000 ? 1 : (area > 800000 ? 1.25 : 2);
        const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
        rain.width = Math.round(rainW * dpr);
        rain.height = Math.round(rainH * dpr);
        if (rainCtx) {
            rainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        buildColumns();
    }

    function setupRain() {
        if (!rain) return;
        rainCtx = rain.getContext('2d');
        resizeRain();
        window.addEventListener('resize', debounce(resizeRain, 180));
    }

    function drawRain() {
        if (!rainCtx || rainW < 1 || rainH < 1) return;

        // Estela: borra suavemente lo anterior
        rainCtx.globalCompositeOperation = 'destination-out';
        rainCtx.fillStyle = 'rgba(0,0,0,0.075)';
        rainCtx.fillRect(0, 0, rainW, rainH);
        rainCtx.globalCompositeOperation = 'source-over';

        const boost = 1 + scroll.energy * 5.5;
        const dir = scroll.direction === 0 ? 1 : scroll.direction;
        const glow = 0.13 + Math.min(0.4, scroll.energy * 0.45);

        for (let i = 0; i < columns.length; i++) {
            const col = columns[i];
            col.head += dir * col.speed * boost * (dir > 0 ? 1 : 1.35);

            if (col.head > rainH + 60) {
                col.head = -Math.random() * rainH * 0.7;
                col.glyph = randomGlyph();
                col.speed = 0.45 + Math.random() * 1.5;
            } else if (col.head < -80) {
                col.head = rainH + Math.random() * rainH * 0.4;
                col.glyph = randomGlyph();
                col.speed = 0.45 + Math.random() * 1.5;
            }

            if (Math.random() < 0.1) col.glyph = randomGlyph();

            rainCtx.font = col.fontSize + 'px "JetBrains Mono", monospace';
            rainCtx.fillStyle = 'rgba(' + col.rgb + ',' + glow.toFixed(3) + ')';
            rainCtx.fillText(col.glyph, col.x, col.head);

            // Cabeza brillante
            if (col.speed > 1.1 || scroll.energy > 0.35) {
                rainCtx.fillStyle = 'rgba(226,232,240,' + (glow + 0.18).toFixed(3) + ')';
                rainCtx.fillText(col.glyph, col.x, col.head);
            }
        }
    }

    /* ------------------------------------------------------
       4. Lazo de animación
       ------------------------------------------------------ */
    function updateScrollState() {
        const y = window.scrollY;
        const delta = y - scroll.last;
        const abs = Math.abs(delta);

        if (abs > 0.4) {
            scroll.direction = delta > 0 ? 1 : -1;
            scroll.velocity = abs;
            scroll.idleFrames = 0;
            scroll.energy = Math.min(1, scroll.energy + abs / 70);
        } else {
            scroll.idleFrames++;
            scroll.velocity *= 0.88;
            scroll.energy *= 0.965;
            if (scroll.energy < 0.01) scroll.energy = 0;
            if (scroll.idleFrames > 10) scroll.direction = 0;
        }

        scroll.last = y;
        updateScrollUI();
    }

    function tick() {
        requestAnimationFrame(tick);
        if (document.hidden) return;
        updateScrollState();
        drawRain();
    }

    /* ------------------------------------------------------
       5. Foco de luz del cursor
       ------------------------------------------------------ */
    function setupCursorSpot() {
        const spot = document.getElementById('cursor-spot');
        if (!spot || !finePointer || prefersReduced) return;
        let pending = false;
        let px = window.innerWidth / 2;
        let py = window.innerHeight / 2;

        window.addEventListener('pointermove', (e) => {
            px = e.clientX;
            py = e.clientY;
            spot.style.opacity = '1';
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => {
                spot.style.setProperty('--x', px + 'px');
                spot.style.setProperty('--y', py + 'px');
                pending = false;
            });
        }, { passive: true });

        document.documentElement.addEventListener('mouseleave', () => {
            spot.style.opacity = '0';
        });
    }

    /* ------------------------------------------------------
       6. Utilidades
       ------------------------------------------------------ */
    function debounce(fn, wait) {
        let t = null;
        return function () {
            clearTimeout(t);
            t = setTimeout(fn, wait);
        };
    }

    /* ------------------------------------------------------
       7. Init
       ------------------------------------------------------ */
    function init() {
        window.addEventListener('scroll', updateScrollUI, { passive: true });

        if (!prefersReduced) {
            setupRain();
            setupCursorSpot();
            requestAnimationFrame(tick);
        } else {
            // Sin movimiento: sólo progreso y HUD estático
            updateScrollUI();
        }
        window.addEventListener('resize', debounce(updateScrollUI, 150));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
