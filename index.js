import * as THREE from "three";
import { aspective, dvh, dvw } from "./js/constant";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";

const scene = new THREE.Scene();
const gui = new GUI();

const camera = new THREE.PerspectiveCamera(70, aspective, 0.1, 100);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(dvw, dvh);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: "blue" });
let element = new THREE.Mesh(geometry, material);
scene.add(element);

gui
  .add({ shape: "cube" }, "shape", ["cube", "sphere", "cylinder"])
  .onChange((value) => {
    scene.remove(element); // Remove previous shape

    let geometry;
    if (value === "cube") geometry = new THREE.BoxGeometry();
    if (value === "sphere") geometry = new THREE.SphereGeometry(0.7, 32, 32);
    if (value === "cylinder")
      geometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 32);

    element = new THREE.Mesh(geometry, material);
    scene.add(element);
  });


const control = new OrbitControls(camera, renderer.domElement);
control.enableDamping = true;
control.dampingFactor = 0.1;

const animation = () => {
  requestAnimationFrame(animation);
  control.update();
  renderer.render(scene, camera);
};

animation();
