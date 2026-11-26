/* Datos de proyectos generados desde projects-data/*.json.
   Generar de nuevo con: node js/build-projects-data.js
   Se incluyen en línea para que el panel funcione también abriendo index.html con file:// */
window.PROJECTS_DATA = {
  "asistencia-eest5": {
    "id": "asistencia-eest5",
    "name": "Sistema de Asistencia E.E.S.T N°5",
    "category": "ASISTENCIA",
    "shortDescription": "Aplicación web para gestión de asistencia escolar con control de alumnos, reportes académicos y análisis estadístico.",
    "detailedExplanation": "Sistema integral de gestión de asistencia desarrollado específicamente para la E.E.S.T N°5 de Berazategui. Implementa registro digital de asistencia diaria con interfaz intuitiva para docentes, permitiendo marcar presentes, ausentes, y tardanzas con un solo clic. El sistema genera reportes automáticos de asistencia mensual, alertas para alumnos con riesgo de perder regularidad, y estadísticas visuales con gráficos de tendencias. Backend construido con JavaScript y almacenamiento local utilizando LocalStorage para funcionamiento offline, con sincronización opcional cuando hay conectividad. Incluye panel administrativo para gestión de cursos, materias, y horarios. Sistema de exportación de datos a formato CSV para integración con sistemas externos. Validación de datos en tiempo real, búsqueda rápida de alumnos por nombre o legajo, y filtros avanzados por curso, división y turno. Diseño responsive optimizado para tablets que utilizan los profesores durante las clases.",
    "technologies": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "LocalStorage",
      "Chart.js"
    ],
    "images": [
      "asistencia-eest5-logo.png"
    ],
    "links": [
      {
        "type": "demo",
        "url": "asistencia-app - copia/index.html",
        "label": "Ver Demo"
      }
    ],
    "metadata": {
      "moduleNumber": "MODULO_08",
      "completionDate": "2024-09-10",
      "featured": true
    }
  },
  "code-invaders-completo": {
    "id": "code-invaders-completo",
    "name": "Code Invaders Completo",
    "category": "GAME_COMPLETE",
    "shortDescription": "Versión completa del juego educativo con ranking global, sistema de clanes, perfiles personalizados y mecánicas avanzadas de programación.",
    "detailedExplanation": "Evolución completa de Code Invaders con arquitectura full-stack robusta. El frontend implementa Canvas avanzado con múltiples capas de renderizado, sistema de partículas para efectos visuales, y state management complejo para gestionar sesiones multijugador. Backend construido con Node.js y Express, utilizando WebSockets para comunicación en tiempo real entre jugadores. Base de datos PostgreSQL con esquema normalizado almacena perfiles de usuario, estadísticas detalladas, logros desbloqueables, y sistema de clanes con jerarquías. Implementa autenticación JWT, validación de datos server-side, y rate limiting para prevenir abuso. Sistema de ranking con algoritmo ELO modificado para calcular puntuaciones competitivas. Incluye panel de administración para moderación, analytics dashboard con métricas de engagement, y sistema de reportes. Mecánicas de juego incluyen desafíos de código interactivos donde los jugadores deben completar snippets JavaScript para activar power-ups especiales.",
    "technologies": [
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "WebSocket",
      "JWT",
      "HTML5 Canvas"
    ],
    "images": [
      "code-invaders.png"
    ],
    "links": [
      {
        "type": "demo",
        "url": "Proyecto-Juego-tutorial(completo)/Code-InvadersVcomplete1.0/public/index.html",
        "label": "Jugar Versión Completa"
      },
      {
        "type": "github",
        "url": "https://github.com/martinpizacardozoleonel",
        "label": "Ver en GitHub"
      }
    ],
    "metadata": {
      "moduleNumber": "MODULO_07",
      "completionDate": "2024-08-25",
      "featured": true
    }
  },
  "code-invaders-junior": {
    "id": "code-invaders-junior",
    "name": "Code Invaders - Versión Junior",
    "category": "GAME_TUTORIAL",
    "shortDescription": "Versión tutorial de Code Invaders para aprender HTML, CSS y JavaScript mediante un juego educativo estilo Galaga.",
    "detailedExplanation": "Juego educativo tipo shoot'em up inspirado en Space Invaders y Galaga, diseñado específicamente para enseñar fundamentos de programación web. Implementado con JavaScript vanilla utilizando Canvas API para renderizado 2D, sistema de animación con requestAnimationFrame, y detección de colisiones mediante AABB (Axis-Aligned Bounding Box). La arquitectura del juego sigue un patrón de game loop clásico con separación de lógica de update y render. Incluye sistema de puntuación, múltiples niveles de dificultad, power-ups, y efectos de sonido. El código está extensamente comentado para facilitar el aprendizaje, con ejemplos de manipulación del DOM, event listeners, y gestión de estado del juego. Integración con backend Node.js y PostgreSQL para almacenar puntuaciones y perfiles de usuario.",
    "technologies": [
      "JavaScript",
      "HTML5 Canvas",
      "CSS3",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "images": [
      "code-invaders.png"
    ],
    "links": [
      {
        "type": "demo",
        "url": "Juego_tutorial-junior/public/index.html",
        "label": "Jugar Ahora"
      }
    ],
    "metadata": {
      "moduleNumber": "MODULO_04",
      "completionDate": "2024-06-10",
      "featured": true
    }
  },
  "dibujo-academia": {
    "id": "dibujo-academia",
    "name": "DibujoAcademia — Plataforma de Cursos",
    "category": "E-LEARNING",
    "shortDescription": "Plataforma completa de cursos de dibujo online: catálogo, inscripciones, aula virtual, certificados, pagos y panel de administración.",
    "detailedExplanation": "Plataforma e-learning full-stack especializada en cursos de dibujo y arte digital. Frontend desarrollado con JavaScript vanilla y arquitectura de componentes modulares, implementando SPA (Single Page Application) con routing manual para navegación fluida sin recargas. Backend con Express.js y SQLite proporciona API RESTful para gestión de usuarios, cursos, lecciones y progreso. Sistema de autenticación con sesiones seguras, hashing de contraseñas con bcrypt, y roles diferenciados (estudiante, instructor, admin). Los estudiantes pueden explorar catálogo de cursos con filtros por categoría y nivel, inscribirse, acceder a aula virtual con reproductor de video custom, descargar materiales complementarios, y realizar ejercicios prácticos con sistema de entrega y feedback. Instructores tienen panel para crear cursos, subir contenido multimedia, gestionar alumnos y revisar entregas. Administradores acceden a dashboard con métricas de engagement, gestión de pagos (integración simulada con Stripe), y herramientas de moderación. Sistema de certificados automáticos generados con Canvas al completar 80% del curso. Diseño responsive con breakpoints optimizados para escritorio, tablet y móvil. Base de datos relacional con esquema normalizado para escalabilidad.",
    "technologies": [
      "JavaScript",
      "Node.js",
      "Express",
      "SQLite",
      "HTML5",
      "CSS3",
      "RESTful API"
    ],
    "images": [
      "tecnicadibujo-curso-logo.png"
    ],
    "links": [
      {
        "type": "demo",
        "url": "proyecto de curso(AGOSTO)/index.html",
        "label": "Ver Demo Interactiva"
      }
    ],
    "metadata": {
      "moduleNumber": "MODULO_11",
      "completionDate": "2024-12-01",
      "featured": true
    }
  },
  "duck-game": {
    "id": "duck-game",
    "name": "Duck Game Rematerizado",
    "category": "PYGAME",
    "shortDescription": "Remasterización con temática invernal: 4 patos en un mismo teclado, 31 armas únicas, bots inteligentes, lobby con chat y sistema de rondas.",
    "detailedExplanation": "Reimaginación completa del clásico Duck Game con temática invernal, desarrollado en Python utilizando Pygame. Soporta hasta 4 jugadores simultáneos en el mismo teclado con esquemas de controles independientes optimizados para evitar conflictos de teclas. Arsenal de 31 armas diferentes, cada una con características únicas: daño, cadencia de disparo, retroceso, munición y efectos especiales. Sistema de físicas 2D personalizado implementa movimiento realista con aceleración, fricción, y detección de colisiones pixel-perfect utilizando máscaras de Pygame. Los bots utilizan algoritmo de pathfinding A* para navegación inteligente y toma de decisiones basada en árboles de comportamiento, evaluando distancia a armas, cobertura, y posición de enemigos. Lobby multiplayer local con chat en tiempo real, selección de mapas (8 escenarios únicos con elementos destructibles), y personalización de reglas (rondas para ganar, tiempo límite, friendly fire). Sistema de partículas avanzado para efectos de nieve, sangre, explosiones y casquillos. Música dinámica que cambia según intensidad de combate. Renderizado optimizado con dirty rectangles para mantener 60 FPS constantes.",
    "technologies": [
      "Python",
      "Pygame",
      "NumPy",
      "Game AI",
      "Pixel Art"
    ],
    "images": [
      "duckgame-rematerizado-logo.svg"
    ],
    "links": [],
    "metadata": {
      "moduleNumber": "MODULO_10",
      "completionDate": "2024-11-15",
      "featured": true
    }
  },
  "lista-tareas-firebase": {
    "id": "lista-tareas-firebase",
    "name": "Lista de Tareas Firebase",
    "category": "FIREBASE",
    "shortDescription": "Aplicación web de gestión de tareas con autenticación de usuarios y datos en la nube usando Firebase Auth y Firestore.",
    "detailedExplanation": "Aplicación de gestión de tareas construida con JavaScript vanilla y Firebase. Implementa autenticación completa con Firebase Authentication (email/password y proveedores sociales), almacenamiento en tiempo real con Firestore, y sincronización automática entre dispositivos. La arquitectura utiliza listeners en tiempo real para actualizaciones instantáneas de tareas, gestión de estado local para offline-first functionality, y queries optimizadas para renderizado eficiente. Incluye validación de formularios, manejo de errores con mensajes localizados, y diseño responsive con CSS Grid. Los usuarios pueden crear, editar, eliminar y marcar tareas como completadas, con persistencia automática en la nube.",
    "technologies": [
      "JavaScript",
      "Firebase",
      "Firestore",
      "Firebase Auth",
      "HTML5",
      "CSS3"
    ],
    "images": [
      "lista-tareas-firebase.png"
    ],
    "links": [
      {
        "type": "demo",
        "url": "crear nuestra base de datos/lista de tareas/index.html",
        "label": "Ver Demo en Vivo"
      }
    ],
    "metadata": {
      "moduleNumber": "MODULO_01",
      "completionDate": "2024-03-15",
      "featured": true
    }
  },
  "olimpiadas-programacion": {
    "id": "olimpiadas-programacion",
    "name": "Sello Viajero — Olimpiadas de Programación",
    "category": "PROYECTO EN EQUIPO",
    "shortDescription": "Agencia de viajes interactiva desarrollada en equipo para las Olimpiadas de Programación: paquetes, vuelos y hoteles con carrito, filtros y reserva online.",
    "detailedExplanation": "Aplicación web de una agencia de viajes creada de forma colaborativa para la competencia de programación. Implementa un catálogo de 19 destinos (paquetes, vuelos y hoteles) con búsqueda por destino, filtros por tipo, presupuesto máximo y cantidad de pasajeros. Cada producto tiene ficha detallada con itinerario, precio en ARS/USD y alta al carrito de compras. La interfaz incluye modo oscuro, selector de moneda, panel de ajustes y diseño responsive. Todas las imágenes de destinos son locales, optimizadas y corresponden al lugar que representan, evitando dependencias de servicios externos y tiempos de carga. El proyecto se complementa con los diagramas de casos de uso y el diseño de la base de datos incluidos en la carpeta.",
    "technologies": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "LocalStorage",
      "SPA",
      "Diseño responsive"
    ],
    "images": [
      "olimpiadas-programacion.jpg"
    ],
    "links": [
      {
        "type": "demo",
        "url": "Olimpiadas PROGRAMACION/pagina de vuelos/sello-viajero.html",
        "label": "Ver demo"
      }
    ],
    "metadata": {
      "moduleNumber": "OLIMPIADAS",
      "completionDate": "2026-11-26",
      "featured": false
    }
  },
  "ozark-emprendimiento": {
    "id": "ozark-emprendimiento",
    "name": "Ozark — Juego de Emprendimiento",
    "category": "NARRATIVA_3D",
    "shortDescription": "Aventura narrativa 3D con decisiones ramificadas y múltiples finales. Escenas del lago Ozark renderizadas en tiempo real con Three.js.",
    "detailedExplanation": "Experiencia narrativa interactiva en 3D que simula el proceso de emprendimiento a través de una historia situada en el lago Ozark. Desarrollado con Three.js para renderizado WebGL, el proyecto presenta escenas 3D fotorealistas con iluminación dinámica, reflejos de agua implementados con shaders personalizados, y sistema de cámara cinemática con interpolación suave. La narrativa utiliza un árbol de decisiones complejo donde cada elección del jugador afecta el desarrollo de su emprendimiento virtual, con 8 finales únicos basados en decisiones éticas y estratégicas. Implementa sistema de inventario, gestión de recursos (tiempo, dinero, reputación), y diálogos con NPCs que reaccionan al historial de decisiones del jugador. El motor de diálogos soporta condiciones lógicas complejas y variables de estado persistentes. Arquitectura modular con separación clara entre lógica de juego, renderizado 3D, y gestión de UI. Build optimizado con Vite para carga rápida y code splitting. Incluye sistema de guardado automático y manual utilizando localStorage.",
    "technologies": [
      "JavaScript",
      "Three.js",
      "WebGL",
      "GLSL Shaders",
      "Vite",
      "HTML5",
      "CSS3"
    ],
    "images": [
      "ozark-interactivo-logo.png"
    ],
    "links": [
      {
        "type": "demo",
        "url": "juego de emprendimiento/dist/index.html",
        "label": "Jugar Ahora"
      }
    ],
    "metadata": {
      "moduleNumber": "MODULO_09",
      "completionDate": "2024-10-05",
      "featured": true
    }
  },
  "prototipos-godot": {
    "id": "prototipos-godot",
    "name": "Prototipos Físicos en Godot",
    "category": "GODOT_PHYSICS",
    "shortDescription": "Prototipado rápido de videojuegos 3D con físicas avanzadas, colisiones y lógica de enemigos en Godot Engine.",
    "detailedExplanation": "Serie de prototipos experimentales desarrollados en Godot Engine 4 para explorar mecánicas de juego 3D y sistemas de físicas. Implementa detección de colisiones avanzada utilizando el motor físico integrado de Godot, sistema de navegación con NavMesh para enemigos AI, y mecánicas de movimiento de personaje con RigidBody y CharacterBody3D. Los prototipos incluyen sistemas de combate básico, interacción con objetos del entorno, y efectos visuales utilizando shaders personalizados. El código está estructurado en componentes reutilizables con GDScript, siguiendo patrones de diseño como State Machine para comportamiento de enemigos. Perfecto para iterar rápidamente sobre ideas de gameplay y validar conceptos antes de desarrollo completo.",
    "technologies": [
      "GDScript",
      "Godot 4",
      "3D Physics",
      "Shaders",
      "AI Navigation"
    ],
    "images": [
      "godot.png"
    ],
    "links": [],
    "metadata": {
      "moduleNumber": "MODULO_03",
      "completionDate": "2024-05-20",
      "featured": true
    }
  }
};
