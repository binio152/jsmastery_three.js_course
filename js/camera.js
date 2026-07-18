import * as THREE from "three";

// create a sence
const scene = new THREE.Scene();
scene.background = new THREE.Color("pink");

// create a camera

// // Perspective Camera
// const camera = new THREE.PerspectiveCamera(
//   70,
//   window.innerWidth / window.innerHeight,
//   0.1,
//   1000,
// );
// camera.position.z = 4;
// camera.position.x = 3;
// camera.position.y = 2;
// camera.lookAt(new THREE.Vector3(0, 0, 0));

const aspectRatio = window.innerWidth / window.innerHeight;

const camera = new THREE.OrthographicCamera(
  -2 * aspectRatio,
  2 * aspectRatio,
  2,
  -2,
  0.1,
  100,
);
camera.position.z = 5;

// create a renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("canvas.word"),
});
renderer.setSize(window.innerWidth, window.innerHeight);

//create a cube
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: "#5d79c7" });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// animate the screen
const animate = () => {
  requestAnimationFrame(animate);
  cube.rotation.y += 0.001;
  cube.rotation.z += 0.001;
  renderer.render(scene, camera);
};
animate();
