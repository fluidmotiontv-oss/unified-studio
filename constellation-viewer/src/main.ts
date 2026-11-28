import * as THREE from 'three';
import { createPortalHUD } from './portalUI';

// --- 1. Three.js Spatial Constellation Setup ---
const scene = new THREE.Scene();
scene.background = new THREE.Color('#05050a');

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 12);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Ambient & Point Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0x00ffcc, 2, 50);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

// --- 2. Constellation Nodes (Hub & Pillars) ---
const nodeGroup = new THREE.Group();
scene.add(nodeGroup);

const sphereGeo = new THREE.SphereGeometry(0.6, 32, 32);
const materials = [
  new THREE.MeshStandardMaterial({ color: 0x00ffcc, emissive: 0x00ffcc, emissiveIntensity: 0.5, roughness: 0.2 }), // Audio
  new THREE.MeshStandardMaterial({ color: 0xff00aa, emissive: 0xff00aa, emissiveIntensity: 0.5, roughness: 0.2 }), // Visuals
  new THREE.MeshStandardMaterial({ color: 0x3388ff, emissive: 0x3388ff, emissiveIntensity: 0.5, roughness: 0.2 }), // Architecture
  new THREE.MeshStandardMaterial({ color: 0xffaa00, emissive: 0xffaa00, emissiveIntensity: 0.5, roughness: 0.2 })  // Tech / ISP Node
];

const nodes = [
  { name: 'Audio Portal', pos: [-3, 2, 0] },
  { name: 'Visuals Portal', pos: [3, 2, 0] },
  { name: 'Architecture Portal', pos: [-3, -2, 0] },
  { name: 'Sovereign ISP Node', pos: [3, -2, 0] }
];

nodes.forEach((data, index) => {
  const mesh = new THREE.Mesh(sphereGeo, materials[index % materials.length]);
  mesh.position.set(data.pos[0], data.pos[1], data.pos[2]);
  mesh.userData = { title: data.name };
  nodeGroup.add(mesh);
});

// Connecting Lines (Mesh Constellation)
const lineMat = new THREE.LineBasicMaterial({ color: 0x00ffcc, transparent: true, opacity: 0.25 });
const lineGeo = new THREE.BufferGeometry();
const positions = new Float32Array([
  -3, 2, 0,  3, 2, 0,
   3, 2, 0,  3,-2, 0,
   3,-2, 0, -3,-2, 0,
  -3,-2, 0, -3, 2, 0,
  -3, 2, 0,  3,-2, 0
]);
lineGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const wireMesh = new THREE.LineSegments(lineGeo, lineMat);
scene.add(wireMesh);

// --- 3. Animation Loop ---
function animate() {
  requestAnimationFrame(animate);
  nodeGroup.rotation.y += 0.002;
  wireMesh.rotation.y += 0.002;
  renderer.render(scene, camera);
}
animate();

// Handle Window Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- 4. Initialize Portal UI HUD & Modals ---
createPortalHUD();
console.log("[FluidmotionTV] 3D Spatial Portal & Campaign HUD successfully initialized.");
