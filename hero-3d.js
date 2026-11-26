const heroSection = document.querySelector('.hero-section');
const heroCanvas = document.getElementById('hero-canvas');
if (!heroSection || !heroCanvas) {
    console.log('hero-3d: no hero section on this page');
} else {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, heroSection.offsetWidth / heroSection.offsetHeight, 0.1, 100);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(heroSection.offsetWidth, heroSection.offsetHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    heroCanvas.appendChild(renderer.domElement);

    const shapes = [];
    const shapeData = [
        { type: 'icosahedron', size: 0.7, x: -4, y: 1.5, z: -2, rotSpeed: 0.004 },
        { type: 'octahedron', size: 0.6, x: 4.5, y: -1, z: -3, rotSpeed: 0.006 },
        { type: 'torusKnot', size: 0.5, x: -3.5, y: -2, z: -4, rotSpeed: 0.005 },
        { type: 'dodecahedron', size: 0.55, x: 3, y: 2.5, z: -3.5, rotSpeed: 0.003 },
        { type: 'tetrahedron', size: 0.65, x: -5, y: -0.5, z: -5, rotSpeed: 0.007 },
        { type: 'icosahedron', size: 0.4, x: 5.5, y: 1, z: -5, rotSpeed: 0.005 },
    ];

    shapeData.forEach((data) => {
        let geo;
        switch (data.type) {
            case 'icosahedron': geo = new THREE.IcosahedronGeometry(data.size, 0); break;
            case 'octahedron': geo = new THREE.OctahedronGeometry(data.size, 0); break;
            case 'torusKnot': geo = new THREE.TorusKnotGeometry(data.size * 0.8, data.size * 0.3, 40, 8); break;
            case 'dodecahedron': geo = new THREE.DodecahedronGeometry(data.size, 0); break;
            case 'tetrahedron': geo = new THREE.TetrahedronGeometry(data.size, 0); break;
        }
        const mat = new THREE.MeshStandardMaterial({
            color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.15,
            emissive: 0x6366f1, emissiveIntensity: 0.05,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(data.x, data.y, data.z);
        mesh.userData = { rotSpeed: data.rotSpeed, phase: Math.random() * 10, baseX: data.x, baseY: data.y };
        scene.add(mesh);
        shapes.push(mesh);

        const innerMat = new THREE.MeshBasicMaterial({
            color: 0x6366f1, transparent: true, opacity: 0.04, wireframe: false,
        });
        const innerMesh = new THREE.Mesh(geo.clone(), innerMat);
        innerMesh.position.copy(mesh.position);
        innerMesh.scale.setScalar(0.6);
        scene.add(innerMesh);
        shapes.push(innerMesh);
    });

    const clock = new THREE.Clock();
    let mouseWorldX = 0, mouseWorldY = 0;

    function animate() {
        const t = clock.getElapsedTime();
        const mx = mouseWorldX * 0.3;
        const my = mouseWorldY * 0.3;

        shapes.forEach((mesh, i) => {
            const ud = mesh.userData;
            const speed = ud.rotSpeed || 0.003;
            mesh.rotation.x += speed + Math.sin(t * 0.3 + i) * 0.001;
            mesh.rotation.y += speed * 1.3 + Math.cos(t * 0.4 + i * 0.5) * 0.001;
            if (ud.baseX !== undefined) {
                mesh.position.x = ud.baseX + Math.sin(t * 0.15 + ud.phase) * 0.3 + mx * 0.1;
                mesh.position.y = ud.baseY + Math.cos(t * 0.12 + ud.phase) * 0.3 + my * 0.1;
            }
        });

        camera.position.x += (mx * 0.3 - camera.position.x) * 0.02;
        camera.position.y += (my * 0.3 - camera.position.y) * 0.02;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }

    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouseWorldX = (e.clientX - rect.left - rect.width / 2) / rect.width;
        mouseWorldY = (e.clientY - rect.top - rect.height / 2) / rect.height;
    });

    window.addEventListener('resize', () => {
        const w = heroSection.offsetWidth;
        const h = heroSection.offsetHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });

    animate();
}
