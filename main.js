// ==========================================
// 1. CANVAS BACKGROUND — AMBIENT NETWORK
// ==========================================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w, h;

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const dots = [];
const DOT_COUNT = 55;
const CONNECT_DIST = 130;

for (let i = 0; i < DOT_COUNT; i++) {
    dots.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.2 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.5 ? '99,102,241' : '6,182,212',
    });
}

let mouseX = -999, mouseY = -999;
window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function drawDots() {
    ctx.clearRect(0, 0, w, h);
    const time = Date.now() * 0.001;

    for (let i = 0; i < DOT_COUNT; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;

        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;

        const pulse = 0.5 + 0.5 * Math.sin(time * 2 + d.phase);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * (0.6 + 0.4 * pulse), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.color}, ${0.12 + 0.1 * pulse})`;
        ctx.fill();

        for (let j = i + 1; j < DOT_COUNT; j++) {
            const o = dots[j];
            const dx = d.x - o.x;
            const dy = d.y - o.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < CONNECT_DIST) {
                const alpha = (1 - dist / CONNECT_DIST) * 0.05;
                ctx.beginPath();
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(o.x, o.y);
                ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
                ctx.lineWidth = 0.4;
                ctx.stroke();
            }
        }

        const dx = d.x - mouseX;
        const dy = d.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST * 1.5) {
            const alpha = (1 - dist / (CONNECT_DIST * 1.5)) * 0.08;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
        }
    }

    requestAnimationFrame(drawDots);
}
drawDots();

// ==========================================
// 2. TYPEWRITER EFFECT
// ==========================================
const typeEl = document.querySelector('.profile-row .sub');
if (typeEl) {
    const text = typeEl.textContent;
    typeEl.textContent = '';
    typeEl.style.display = 'block';
    let idx = 0;
    const cursor = document.createElement('span');
    cursor.className = 'type-cursor';
    cursor.textContent = '|';
    typeEl.appendChild(cursor);

    function typeChar() {
        if (idx < text.length) {
            cursor.before(text[idx]);
            idx++;
            setTimeout(typeChar, 22 + Math.random() * 18);
        } else {
            cursor.remove();
        }
    }
    setTimeout(typeChar, 600);
}

// ==========================================
// 3. INTERSECTION OBSERVER — SCROLL REVEAL
// ==========================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.card, .metric, .section-inner, .progress-group, .terminal-box, .contact-grid, .system-box').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
});

// ==========================================
// 4. SKILL COUNTER ANIMATION
// ==========================================
let skillsAnimated = false;

function animateSkillBars() {
    if (skillsAnimated) return;
    const groups = document.querySelectorAll('#solution .progress-group');
    if (!groups.length) return;
    const section = groups[0].closest('section');
    const rect = section.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.75) return;

    skillsAnimated = true;
    groups.forEach((group) => {
        const bar = group.querySelector('.progress-fill');
        const label = group.querySelector('.progress-label span:last-child');
        if (!bar || !label) return;

        const target = parseInt(label.textContent);
        label.textContent = '0%';

        bar.style.transition = 'none';
        bar.style.width = '0%';
        void bar.offsetHeight;

        bar.style.transition = '';
        void bar.offsetHeight;
        bar.style.width = target + '%';

        let current = 0;
        const step = target / 40;
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            label.textContent = Math.round(current) + '%';
        }, 35);
    });
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// ==========================================
// 5. SECTION REVEAL
// ==========================================

// ==========================================
// 6. AUDIO TOGGLE
// ==========================================
let audioContext = null;
let isAudioPlaying = false;
let overloadMode = false;
let speedMultiplier = 1;

function toggleAudio() {
    const dot = document.getElementById('audio-dot');
    const statusText = document.getElementById('audio-status-text');
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (isAudioPlaying) {
        audioContext.suspend();
        isAudioPlaying = false;
        dot.style.background = '#ef4444';
        statusText.innerText = 'MUTED';
    } else {
        audioContext.resume();
        isAudioPlaying = true;
        dot.style.background = '#22c55e';
        statusText.innerText = 'ONLINE';
        playAmbientDrone();
    }
}

function playSynthSound(freq, type, duration, volume) {
    if (!audioContext || !isAudioPlaying) return;
    try {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioContext.currentTime);
        gain.gain.setValueAtTime(volume, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.start();
        osc.stop(audioContext.currentTime + duration);
    } catch (e) {}
}

function playAmbientDrone() {
    if (!audioContext || !isAudioPlaying) return;
    try {
        const osc1 = audioContext.createOscillator();
        const osc2 = audioContext.createOscillator();
        const gain1 = audioContext.createGain();
        const gain2 = audioContext.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(55, audioContext.currentTime);
        gain1.gain.setValueAtTime(0.04, audioContext.currentTime);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(65, audioContext.currentTime);
        gain2.gain.setValueAtTime(0.025, audioContext.currentTime);
        osc1.connect(gain1);
        gain1.connect(audioContext.destination);
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        osc1.start();
        osc2.start();
    } catch (e) {}
}

// ==========================================
// 7. SCROLL INTERACTION
// ==========================================
const sections = Array.from(document.querySelectorAll('section'));
const navItems = Array.from(document.querySelectorAll('.nav-links a'));
let currentSection = -1;

function getActiveSectionIndex() {
    const probe = window.innerHeight * 0.38;
    let index = 0;
    sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= probe) index = i;
    });
    return index;
}

function updateScrollUI() {
    const index = getActiveSectionIndex();
    if (index !== currentSection) {
        currentSection = index;
        sections.forEach((section, i) => {
            section.classList.toggle('visible', i === index);
        });
        navItems.forEach((link, i) => {
            link.classList.toggle('active', i === index);
        });
        playSynthSound(150, 'sine', 0.2, 0.15);
    }

    const quantum = document.getElementById('quantum');
    const streamText = document.getElementById('stream-percentage');
    if (quantum && streamText) {
        const rect = quantum.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const progress = Math.min(Math.max((window.innerHeight - rect.top) / total, 0), 1);
        const percentage = Math.floor(progress * 100);
        const progressFill = quantum.querySelector('.progress-fill');
        if (progressFill) progressFill.style.width = percentage + '%';
        streamText.innerText = percentage + '%';
    }
}

let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
    });
}, { passive: true });
window.addEventListener('load', updateScrollUI);

// ==========================================
// 8. TERMINAL
// ==========================================
const termBox = document.getElementById('terminal-box');
const termInput = document.getElementById('terminal-input');
const termLog = document.getElementById('terminal-log');
const termState = document.getElementById('term-state');

const TERM_HISTORY = [];
let termHistoryIndex = -1;
let termBusy = false;

function termPrint(text, color) {
    if (!termLog) return;
    const line = document.createElement('div');
    line.className = 'log-line';
    line.textContent = text;
    if (color) line.style.color = color;
    termLog.appendChild(line);
    termLog.scrollTop = termLog.scrollHeight;
}

function termClear() {
    if (termLog) termLog.innerHTML = '';
}

function termOpenCV() {
    termPrint('Abriendo cv.html ...', '#22c55e');
    localStorage.setItem('cvBack', '1');
    termBusy = true;
    setTimeout(() => { window.location.href = 'cv.html'; }, 650);
}

function termShutdown() {
    termPrint('Cerrando sesión... bye.', '#22c55e');
    playSynthSound(320, 'sine', 0.35, 0.15);
    setTimeout(() => {
        if (!termBox) return;
        termBox.classList.add('is-offline');
        if (termState) termState.textContent = 'OFFLINE';
        if (termInput) termInput.blur();
    }, 650);
}

window.rebootTerminal = function () {
    if (!termBox) return;
    termBox.classList.remove('is-offline');
    if (termState) termState.textContent = 'ACTIVO';
    termClear();
    termPrint('> SISTEMA: Terminal reiniciada.', '#22c55e');
    termPrint('> Escribí "help" para ver los comandos.', '#64748b');
    if (termInput) setTimeout(() => termInput.focus(), 60);
};

const TERM_COMMANDS = {
    help: {
        desc: 'Muestra la lista de comandos',
        run() {
            termPrint('// COMANDOS DISPONIBLES', '#22c55e');
            Object.keys(TERM_COMMANDS).forEach((name) => {
                termPrint('  ' + name.padEnd(11, ' ') + ' · ' + TERM_COMMANDS[name].desc);
            });
            termPrint('Tip: ↑/↓ historial · Tab autocompleta · /help comandos del sistema.', '#64748b');
        }
    },
    whoami: {
        desc: 'Perfil del desarrollador',
        run() {
            termPrint('Martín Piza Cardozo — Técnico en Programación & GameDev');
        }
    },
    skills: {
        desc: 'Stack técnico',
        run() {
            termPrint('HTML/CSS · JS · Firebase · PHP · MySQL · Three.js · Godot · Blender · Cisco Packet Tracer');
        }
    },
    proyectos: {
        desc: 'Lista de proyectos',
        run() {
            termPrint('Lista de Tareas Firebase · Code Invaders · Godot Physics · Asistencia EEST5 · Ozark · Duck Game · DibujoAcademia · Sello Viajero (Olimpiadas)');
        }
    },
    cv: {
        desc: 'Abre el CV completo (cv.html)',
        run: termOpenCV
    },
    contact: {
        desc: 'Email y WhatsApp',
        run() {
            termPrint('Email: martinleonelpizacardozo@gmail.com | WhatsApp: +54 11 5140-0610');
        }
    },
    social: {
        desc: 'Redes sociales',
        run() {
            termPrint('LinkedIn: linkedin.com/in/martín-leonel-piza-cardozo');
            termPrint('GitHub: github.com/martinpizacardozoleonel');
            termPrint('Instagram: @chico_m.o.d.e.l | Discord: el_piza_cracks');
        }
    },
    ls: {
        desc: 'Lista las secciones del sitio',
        run() {
            termPrint('core/  quantum/  solution/  systems/  cv.html');
        }
    },
    matrix: {
        desc: 'Activa o desactiva la lluvia de código',
        run() {
            const rainCanvas = document.getElementById('code-rain');
            if (!rainCanvas) return;
            rainCanvas.classList.toggle('is-off');
            const off = rainCanvas.classList.contains('is-off');
            termPrint('code-rain: ' + (off ? 'OFF' : 'ON'), off ? '#64748b' : '#22c55e');
        }
    },
    sudo: {
        desc: 'Intento de escalar privilegios',
        run() {
            termPrint('ERROR: permiso denegado. Este portafolio no corre como root.', '#ff2d55');
        }
    },
    date: {
        desc: 'Fecha y hora local',
        run() {
            termPrint(new Date().toLocaleString('es-AR'));
        }
    },
    clear: {
        desc: 'Limpia la terminal',
        run: termClear
    },
    exit: {
        desc: 'Cierra la terminal',
        run: termShutdown
    }
};

const TERM_ALIASES = {
    projects: 'proyectos',
    cls: 'clear',
    quit: 'exit',
    about: 'whoami',
    bye: 'exit'
};

function termExecute(raw) {
    const input = (raw || '').trim();
    if (!input || termBusy) return;

    termPrint('> ' + input);
    playSynthSound(800, 'sine', 0.05, 0.1);

    if (TERM_HISTORY[TERM_HISTORY.length - 1] !== input) TERM_HISTORY.push(input);
    termHistoryIndex = TERM_HISTORY.length;

    const lower = input.toLowerCase();
    const isSystemCommand = lower.charAt(0) === '/';
    const cmd = isSystemCommand ? lower.slice(1) : lower;

    if (isSystemCommand) {
        if (cmd === 'help') {
            termPrint('SISTEMA: /status /clear /overload /stabilize /exit', '#22c55e');
        } else if (cmd === 'status') {
            termPrint('SISTEMA: MODO: ' + (overloadMode ? 'SOBRECARGA' : 'ESTABLE') + ' | ENGINE: ONLINE', '#22c55e');
        } else if (cmd === 'clear') {
            termClear();
        } else if (cmd === 'overload') {
            if (!overloadMode) triggerOverload();
            termPrint('ALERTA: Sobrecarga del reactor forzada.', '#ff2d55');
        } else if (cmd === 'stabilize') {
            if (overloadMode) triggerOverload();
            termPrint('SISTEMA: Reactor estabilizado.', '#22c55e');
        } else if (cmd === 'exit') {
            termShutdown();
        } else {
            termPrint('ERROR: Comando de sistema inválido. Escribí /help', '#ff2d55');
        }
        return;
    }

    const resolved = TERM_COMMANDS[cmd] ? cmd : TERM_ALIASES[cmd];
    if (resolved && TERM_COMMANDS[resolved]) {
        TERM_COMMANDS[resolved].run();
    } else {
        termPrint('command not found: ' + cmd, '#ff2d55');
        termPrint('Escribí "help" para ver los comandos disponibles.', '#64748b');
    }
}

if (termInput) {
    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const value = termInput.value;
            termInput.value = '';
            termExecute(value);
            return;
        }

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (!TERM_HISTORY.length) return;
            termHistoryIndex = Math.max(0, termHistoryIndex - 1);
            termInput.value = TERM_HISTORY[termHistoryIndex] || '';
            termInput.setSelectionRange(termInput.value.length, termInput.value.length);
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (!TERM_HISTORY.length) return;
            termHistoryIndex = Math.min(TERM_HISTORY.length, termHistoryIndex + 1);
            termInput.value = TERM_HISTORY[termHistoryIndex] || '';
            return;
        }

        if (e.key === 'Tab') {
            e.preventDefault();
            const partial = termInput.value.trim().toLowerCase();
            if (!partial) return;
            const match = Object.keys(TERM_COMMANDS).find((name) => name.startsWith(partial));
            if (match) termInput.value = match;
        }
    });
}

document.querySelectorAll('#terminal-hints button').forEach((btn) => {
    btn.addEventListener('click', () => {
        if (!termInput || termBox?.classList.contains('is-offline')) return;
        termExecute(btn.dataset.cmd || '');
        termInput.focus();
    });
});


// ==========================================
// 10. OVERLOAD MODE
// ==========================================
window.triggerOverload = function () {
    overloadMode = !overloadMode;
    const statusText = document.getElementById('core-status-text');
    const btn = document.getElementById('btn-overload');

    if (overloadMode) {
        playSynthSound(120, 'sawtooth', 0.8, 0.5);
        if (statusText) { statusText.innerText = 'CRÍTICO / SOBRECARGA'; statusText.style.color = '#ff2d55'; }
        if (btn) btn.innerText = 'ESTABILIZAR REACTOR';
        document.body.style.background = '#120005';
        document.querySelector('#bg-canvas').style.opacity = '0.2';
        document.querySelectorAll('.section-inner').forEach((el) => (el.style.borderColor = 'rgba(239,68,68,0.2)'));
    } else {
        playSynthSound(400, 'sine', 0.3, 0.2);
        if (statusText) { statusText.innerText = 'OPERATIVO'; statusText.style.color = '#22c55e'; }
        if (btn) btn.innerText = 'SOBRECARGAR REACTOR';
        document.body.style.background = '';
        document.querySelector('#bg-canvas').style.opacity = '1';
        document.querySelectorAll('.section-inner').forEach((el) => (el.style.borderColor = ''));
    }
};

// ==========================================
// 11. 3D TILT EFFECT ON CARDS
// ==========================================
document.querySelectorAll('.card, .metric').forEach((card) => {
    const glare = document.createElement('div');
    glare.className = 'card-glare';
    card.appendChild(glare);

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rx = ((y - cy) / cy) * -8;
        const ry = ((x - cx) / cx) * 8;
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.03,1.03,1.03)`;
        card.style.transition = 'transform 0.08s ease-out';
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle 120px at ${x}px ${y}px, rgba(99,102,241,0.1), transparent 80%)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
        card.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
        glare.style.opacity = '0';
    });
});

// ==========================================
// 11b. CARTEL DE AUTORÍA EN CADA PROYECTO
// ==========================================
const INDIVIDUAL_PROJECTS = ['duck-game'];
document.querySelectorAll('#project-grid .card[data-project-id]').forEach((card) => {
    const body = card.querySelector('.card-body');
    if (!body || body.querySelector('.project-badge')) return;

    const individual = INDIVIDUAL_PROJECTS.includes(card.dataset.projectId);
    const badge = document.createElement('span');
    badge.className = 'project-badge ' + (individual ? 'badge-individual' : 'badge-equipo');
    badge.textContent = individual ? 'Individual' : 'En equipo';
    badge.setAttribute('aria-label', individual ? 'Proyecto individual' : 'Proyecto en equipo');
    body.appendChild(badge);
});

// ==========================================
// 12. CLOSE SATELLITE POPUP
// ==========================================
window.closeSatellitePopup = function () {
    const popup = document.getElementById('satellite-popup');
    if (popup) popup.style.display = 'none';
};

// ==========================================
// 14. HYPERDRIVE
// ==========================================
window.activateHyperdrive = function () {
    playSynthSound(100, 'sawtooth', 1.2, 0.4);
};

// Init first section
if (sections.length) sections[0].classList.add('visible');
