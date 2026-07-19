import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { aspective, dvh, dvw } from "./js/constant";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { degToRad } from "three/src/math/MathUtils.js";
import GUI from "lil-gui";

const scene = new THREE.Scene();
const gui = new GUI();

const camera = new THREE.PerspectiveCamera(70, aspective, 0.1, 100);
camera.position.z = 5;

const light1 = new THREE.AmbientLight(0xffffff, 0.6);
const light2 = new THREE.SpotLight("red", 10, 0, degToRad(5));
light2.position.set(-1, -1, 0);
scene.add(light1);
scene.add(light2);
const lightHelper2 = new THREE.SpotLightHelper(light2);
scene.add(lightHelper2);
gui
  .add({ posX: 5 }, "posX", -10, 10, 0.1)
  .onChange((value) => (light2.position.x = value));
gui
  .add({ posY: 0 }, "posY", -10, 30, 0.1)
  .onChange((value) => (light2.position.y = value));
gui
  .add({ posZ: 0 }, "posZ", -10, 10, 0.1)
  .onChange((value) => (light2.position.z = value));

const loader = new GLTFLoader();
loader.load(
  "/models/hedgehog_island_labolatory_fan_art.glb",
  (gltf) => {
    const house = gltf.scene;
    console.log(gltf);
    house.scale.setScalar(0.001);
    // house.rotation.y = degToRad(80);
    // house.rotation.x = degToRad(3);
    house.position.set(0, 0, 0);
    // gui
    //   .add({ scale: 20 }, "scale")
    //   .onChange((value) => house.scale.setScalar(value));

    scene.add(house);
  },
  undefined,
  (error) => {
    console.error("Error loading GLB:", error);
  },
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(dvw, dvh);
document.body.appendChild(renderer.domElement);

const control = new OrbitControls(camera, renderer.domElement);
control.enableDamping = true;
control.dampingFactor = 0.1;

const animation = () => {
  requestAnimationFrame(animation);
  lightHelper2.update();
  control.update();
  renderer.render(scene, camera);
};
animation();
