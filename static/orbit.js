// Setup for scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Texture loader
const textureLoader = new THREE.TextureLoader();

// Background (galaxy_texture)
const starTexture = textureLoader.load('/static/textures/galaxy_texture.jpg');
scene.background = starTexture;

// Lighting - Ambient + PointLight (sunlight)
const ambientLight = new THREE.AmbientLight('#DCDCDC'); /// slightly brighter ambient
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 2, 500);
pointLight.position.set(0, 0, 10); // move light in front of the sun
pointLight.castShadow = true;
scene.add(pointLight);

// Function to create a planet with texture
function createPlanet(size, textureFile, distance) {
    const geometry = new THREE.SphereGeometry(size, 64, 64); // high-res sphere
    const material = new THREE.MeshStandardMaterial({
        map: textureLoader.load(textureFile)
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.x = distance;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
}

// Create Sun separately (with emissive glow, no shadow)
const sunGeometry = new THREE.SphereGeometry(5, 64, 64);
const sunMaterial = new THREE.MeshStandardMaterial({
    map: textureLoader.load('/static/textures/sun_texture.jpg'),
    emissive: new THREE.Color(0xffff00),
    emissiveIntensity: 1.5
});
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
sun.position.set(0, 0, 0);
sun.receiveShadow = false;
sun.castShadow = false;
scene.add(sun);

// Planets
const earth = createPlanet(1, '/static/textures/earth_texture.jpg', 12); // Calling Create Planet to make texture for Earth
const mars = createPlanet(0.8, '/static/textures/mars_texture.jpg', 18); // Calling Create Planet to make texture for Mars

// Function to create orbital paths
function createOrbit(radius) {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, 2 * Math.PI);
    const points = curve.getPoints(100);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);

    // Convert 2D ellipse points to 3D (flat on XZ plane)
    for (let i = 0; i < points.length; i++) {
        geometry.attributes.position.setZ(i, 0);
    }

    const material = new THREE.LineBasicMaterial({ color: 0xffffff });
    const orbit = new THREE.LineLoop(geometry, material);
    orbit.rotation.x = Math.PI / 2; // rotate to XZ plane
    scene.add(orbit);
}

createOrbit(12); // Earth orbit
createOrbit(18); // Mars orbit

// Camera position and orientation
camera.position.set(30, 20, 30);
camera.lookAt(0, 0, 0);

// Animation variables
let angleEarth = 0;
let angleMars = 0;

function animate() {
    requestAnimationFrame(animate);

    // Rotate Sun slowly
    sun.rotation.y += 0.002;

    // Earth orbit and rotation
    angleEarth += 0.01;
    earth.position.x = Math.cos(angleEarth) * 12;
    earth.position.z = Math.sin(angleEarth) * 12;
    earth.rotation.y += 0.02;

    // Mars orbit and rotation
    angleMars += 0.008;
    mars.position.x = Math.cos(angleMars) * 18;
    mars.position.z = Math.sin(angleMars) * 18;
    mars.rotation.y += 0.018;

    renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
