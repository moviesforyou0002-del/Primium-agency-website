import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

const container = document.getElementById("scene-container");

if (container) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const geometry = new THREE.IcosahedronGeometry(1.4, 2);

  const material = new THREE.MeshStandardMaterial({
    color: 0x9333ea,
    metalness: 0.7,
    roughness: 0.25,
    wireframe: false
  });

  const object = new THREE.Mesh(geometry, material);
  scene.add(object);

  const light = new THREE.PointLight(0xc084fc, 30);
  light.position.set(3, 3, 4);
  scene.add(light);

  scene.add(new THREE.AmbientLight(0xffffff, 1));

  function animate() {
    requestAnimationFrame(animate);

    object.rotation.x += 0.003;
    object.rotation.y += 0.006;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });
}
