const sectionConfigs = [
    {
        id: 'quantum',
        color: 0x06b6d4,
        shape: 'sphere',
        count: 30,
        spread: 10,
        speed: 0.15,
    },
    {
        id: 'solution',
        color: 0xa855f7,
        shape: 'box',
        count: 20,
        spread: 8,
        speed: 0.12,
    },
    {
        id: 'systems',
        color: 0xf43f5e,
        shape: 'sphere',
        count: 25,
        spread: 9,
        speed: 0.1,
    },
];

sectionConfigs.forEach((cfg) => {
    const section = document.getElementById(cfg.id);
    if (!section) return;

    const container = document.createElement('div');
    container.className = 'section-3d-bg';
    container.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;';
    section.style.position = 'relative';
    section.style.overflow = 'hidden';
    section.prepend(container);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, section.offsetWidth / section.offsetHeight, 0.1, 50);
    camera.position.set(0, 0, cfg.spread * 1.1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(section.offsetWidth, section.offsetHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const items = [];

    for (let i = 0; i < cfg.count; i++) {
        let geo;
        if (cfg.shape === 'box') {
            geo = new THREE.BoxGeometry(0.15 + Math.random() * 0.15, 0.15 + Math.random() * 0.15, 0.15 + Math.random() * 0.15);
        } else {
            geo = new THREE.SphereGeometry(0.08 + Math.random() * 0.1, 6, 6);
        }
        const mat = new THREE.MeshBasicMaterial({
            color: cfg.color,
            transparent: true,
            opacity: 0.06 + Math.random() * 0.08,
            wireframe: cfg.shape === 'box',
        });
        const mesh = new THREE.Mesh(geo, mat);
        const r = 3 + Math.random() * (cfg.spread - 3);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        mesh.position.set(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
        );
        mesh.userData = {
            basePos: mesh.position.clone(),
            phase: Math.random() * 10,
            speed: 0.2 + Math.random() * 0.3,
            rotSpeed: (Math.random() - 0.5) * 0.02,
        };
        group.add(mesh);
        items.push(mesh);
    }

    let mouseX = 0, mouseY = 0;
    section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        mouseX = (e.clientX - rect.left - rect.width / 2) / rect.width;
        mouseY = (e.clientY - rect.top - rect.height / 2) / rect.height;
    });

    const clock = new THREE.Clock();

    function animate() {
        const t = clock.getElapsedTime() * cfg.speed;
        group.rotation.y = t * 0.05;
        group.rotation.x = Math.sin(t * 0.03) * 0.1;

        items.forEach((mesh, i) => {
            const ud = mesh.userData;
            mesh.rotation.x += ud.rotSpeed;
            mesh.rotation.y += ud.rotSpeed * 1.5;
            const offset = Math.sin(t * ud.speed + ud.phase) * 0.3;
            mesh.position.x = ud.basePos.x + offset * 0.2 + mouseX * 0.3;
            mesh.position.y = ud.basePos.y + Math.cos(t * ud.speed * 0.7 + ud.phase) * 0.3 + mouseY * 0.3;
        });

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        const w = section.offsetWidth;
        const h = section.offsetHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });
});
