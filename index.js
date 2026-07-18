import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { aspective, dvh, dvw } from "./js/constant";
import { degreesToGradians } from "./js/utils";

const scence = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(70, aspective, 0.1, 100);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(dvw, dvh);
document.body.appendChild(renderer.domElement);

const cube1 = new THREE.Mesh(
  new THREE.BoxGeometry(),
  new THREE.MeshBasicMaterial({ color: "blue" }),
);
cube1.position.set(-1, 0, 0);

const cube2 = new THREE.Mesh(
  new THREE.BoxGeometry(),
  new THREE.MeshBasicMaterial({ color: "blue" }),
);
cube2.position.set(1, 0, 0);

const group = new THREE.Group().add(cube1, cube2);
group.position.set(0, 0, -1);
group.scale.multiplyScalar(1.5);
cube2.scale.multiplyScalar(2);
scence.add(group);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = false;
controls.dampingFactor = 0.1;

const animate = () => {
  requestAnimationFrame(animate);
  controls.update(); // update moi lan damping lam thay doi
  renderer.render(scence, camera);
};
animate();
