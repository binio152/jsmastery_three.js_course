import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { aspective, dvh, dvw } from "./js/constant";

const scence = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(70, aspective, 0.1, 100);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(dvw, dvh);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: "blue" });
const cube = new THREE.Mesh(geometry, material);
scence.add(cube);

const controls = new OrbitControls(camera, renderer.domElement);
// cho phep su dung chuot de tuong tac voi object
controls.enableDamping = false;
controls.dampingFactor = 0.1;
// gioi han xoay theo truc y
controls.maxPolarAngle = Math.PI / 2;
// gioi han xoay theo truc x
controls.minAzimuthAngle = -Math.PI / 2;
controls.maxAzimuthAngle = Math.PI / 2;
// gioi han zoom
controls.maxDistance = 10;
controls.minDistance = 2;

const animate = () => {
  requestAnimationFrame(animate);
  controls.update(); // update moi lan damping lam thay doi
  renderer.render(scence, camera);
};
animate();
