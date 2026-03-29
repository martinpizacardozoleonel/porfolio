
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": ["#38bdf8", "#a855f7"] }, // Colores de acento
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": false },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#94a3b8", "opacity": 0.3, "width": 1 },
                "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
                "modes": { "repulse": { "distance": 100, "duration": 0.4 }, "push": { "particles_nb": 4 } }
            },
            "retina_detect": true
        });
        const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // Posición X del mouse dentro de la card
        const y = e.clientY - rect.top;  // Posición Y del mouse dentro de la card

        // Creamos un degradado radial que sigue al mouse
        card.style.background = `
            radial-gradient(
                circle at ${x}px ${y}px, 
                rgba(56, 189, 248, 0.15), 
                rgba(30, 41, 59, 0.7) 80%
            )
        `;
    });

    // Cuando el mouse sale, vuelve al fondo original
    card.addEventListener('mouseleave', () => {
        card.style.background = 'rgba(30, 41, 59, 0.7)';
    });
});

const input = document.getElementById('terminal-input');
const output = document.getElementById('terminal-output');



input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const valor = input.value.toLowerCase().trim();
        
        // 1. Mostrar lo que escribiste
        const p = document.createElement('p');
        p.innerHTML = `<span style="color: #38bdf8">martin@tecnica5:~$</span> ${valor}`;
        output.appendChild(p);

        // 2. ACCIONES ESPECIALES (Lo que la consola "HACE")
        if (valor === 'exit') {
            document.getElementById('terminal-window').style.display = 'none';
            document.getElementById('toggle-terminal').innerText = ">_ Abrir Consola";
        } 
        else if (valor === 'cv') {
            document.getElementById("cv-modal").style.display = "block";
        }
        else if (valor === 'social') {
            window.open('https://www.instagram.com/chico_m.o.d.e.l/', '_blank');
        }
        else if (valor === 'clear') {
            output.innerHTML = '';
        }
        
        // 3. RESPUESTAS DE TEXTO (Lo que la consola "DICE")
        else if (comandos[valor]) {
            const response = document.createElement('p');
            response.style.color = '#fff';
            response.innerText = `> ${comandos[valor]}`;
            output.appendChild(response);
        } 
        else {
            const error = document.createElement('p');
            error.style.color = '#ff5f56';
            error.innerText = `> Comando no reconocido. Escribí 'help'`;
            output.appendChild(error);
        }

        input.value = '';
        output.scrollTop = output.scrollHeight;
    }
});

class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#________'; // Caracteres "hacker"
    this.update = this.update.bind(this);
  }
  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => (this.resolve = resolve));
    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      this.queue.push({ from, to, start, end });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }
  update() {
    let output = '';
    let complete = 0;
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.randomChar();
          this.queue[i].char = char;
        }
        output += `<span style="color: var(--accent-color)">${char}</span>`;
      } else {
        output += from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
  randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }
}

// APLICAR EL EFECTO AL NOMBRE
const el = document.querySelector('header h1');
const fx = new TextScramble(el);

// Cuando pasas el mouse por el nombre, se activa
el.addEventListener('mouseenter', () => {
    fx.setText('Martín Piza'); // Acá pone tu nombre o lo que quieras que diga
});

const tiltCards = document.querySelectorAll('.card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        
        // Calculamos la posición del mouse relativa al centro de la tarjeta
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calculamos la rotación (máximo 15 grados)
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;
        
        // Aplicamos la transformación 3D
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        
        // Actualizamos las variables para el brillo (glare)
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    });

    // Cuando el mouse sale, la tarjeta vuelve a su estado normal
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});
const botonesFiltro = document.querySelectorAll('.skill-item[data-filter]');
const tarjetas = document.querySelectorAll('.card[data-tech]');

botonesFiltro.forEach(boton => {
    boton.addEventListener('click', () => {
        const categoria = boton.getAttribute('data-filter');

        tarjetas.forEach(tarjeta => {
            // Si elegimos "all", mostramos todo. Si no, comparamos la etiqueta.
            if (categoria === 'all' || tarjeta.getAttribute('data-tech') === categoria) {
                tarjeta.style.display = 'block';
                // Opcional: Agregar una pequeña animación de entrada
                tarjeta.style.animation = 'fadeIn 0.5s ease forwards';
            } else {
                tarjeta.style.display = 'none';
            }
        });
    });
});
// Buscá esta línea y agregá la clase del botón de CV
const clickables = document.querySelectorAll('a, button, .card, .skill-item, #terminal-input, .cv-button');

const modal = document.getElementById("cv-modal");
const btnPreview = document.getElementById("preview-cv");
const spanClose = document.getElementsByClassName("close-modal")[0];

// Al hacer clic, se abre el modal
btnPreview.onclick = function() {
  modal.style.display = "block";
}

// Al hacer clic en la (X), se cierra
spanClose.onclick = function() {
  modal.style.display = "none";
}

// Si el usuario hace clic fuera de la ventana blanca, también se cierra
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
const btnTerminal = document.getElementById('toggle-terminal');
const terminalWindow = document.getElementById('terminal-window');
const termInput = document.getElementById('terminal-input');

btnTerminal.addEventListener('click', () => {
    // Si está oculta la muestra, si está a la vista la oculta
    if (terminalWindow.style.display === "none") {
        terminalWindow.style.display = "block";
        termInput.focus(); // Le da el foco automáticamente al abrir
        btnTerminal.innerText = "Cerrar Consola";
    } else {
        terminalWindow.style.display = "none";
        btnTerminal.innerText = ">_ Abrir Consola de Desarrollador";
    }
});

const comandos = {
    'help': 'Comandos: whoami, skills, proyectos, cv, contact, social, clear, exit',
    'whoami': 'Martín Leonel Piza Cardozo. 17 años. Estudiante de 7mo año en Técnica 5.',
    'skills': 'HTML, CSS, JS, Three.js, PHP, MySQL, Godot y Redes Cisco.',
    'proyectos': 'Gestión Escolar (PHP), Web 3D (Three.js) y Prototipos en Godot.',
    'contact': 'Email: martinleonelpizacardozo@gmail.com | Cel: 11 5140-0610',
    'social': 'Abriendo Instagram...',
    'cv': 'Abriendo previsualización de CV...',
    'exit': 'Cerrando terminal...',
    'clear': 'limpiar'
};

// Modificamos un poquito el evento del Enter para el comando 'exit'
termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const valor = termInput.value.toLowerCase().trim();
        if (valor === 'exit') {
            terminalWindow.style.display = "none";
            btnTerminal.innerText = ">_ Abrir Consola de Desarrollador";
            termInput.value = '';
            return;
        }
        if (valor === 'cv') {
            document.getElementById("cv-modal").style.display = "block";
        }
        // ... acá sigue el resto de tu lógica de comandos que ya tenías
    }
});

// Seleccionamos todos los botones que queremos que tengan efecto 3D
const botonesTech = document.querySelectorAll('.btn-tech');

botonesTech.forEach(boton => {
    boton.addEventListener('mousemove', (e) => {
        // Obtenemos la posición del mouse relativa al botón
        const rec = boton.getBoundingClientRect();
        const mouseX = e.clientX - rec.left;
        const mouseY = e.clientY - rec.top;
        
        // Calculamos el centro del botón
        const centerX = rec.width / 2;
        const centerY = rec.height / 2;
        
        // Calculamos la inclinación (multiplicá el 10 o 15 para más/menos efecto)
        const angleX = (mouseY - centerY) / 10;
        const angleY = (centerX - mouseX) / 10;
        
        // Aplicamos la rotación 3D
        boton.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.05) translateY(-5px)`;
    });

    // Resetear el botón cuando el mouse sale
    boton.addEventListener('mouseleave', () => {
        boton.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)';
        boton.style.transition = 'all 0.5s ease-out'; // Suavidad al volver
    });
    
    // Suavidad al entrar
    boton.addEventListener('mouseenter', () => {
        boton.style.transition = 'none'; // Quita la transición para que reaccione rápido al mouse
    });
});
