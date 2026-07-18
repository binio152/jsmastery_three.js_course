import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { aspective, dvh, dvw } from "./js/constant";
import { degreesToGradians } from "./js/utils";
import GUI from "lil-gui";

const scence = new THREE.Scene();
const gui = new GUI();

const camera = new THREE.PerspectiveCamera(70, aspective, 0.1, 100);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(dvw, dvh);
document.body.appendChild(renderer.domElement);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2, 2, 2, 10, 10, 10),
  new THREE.MeshBasicMaterial({ wireframe: true }),
);
cube.position.set(-1, 0, 0);

const cube2 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1, 5, 5, 5),
  new THREE.MeshBasicMaterial({ wireframe: true }),
);
cube2.position.set(1, 0, 0);

const settings = {
  size: 1,
  posX: 0,
  posY: 0,
  posZ: 0,
  color: "#00ff00",
  background: "#030659",
  visible: true,
  wireframe: false,
};

const sizeFolder = gui.addFolder("Size Controls");
sizeFolder.add(settings, "size", 0.1, 5, 0.1).onChange((value) => {
  cube.scale.set(value, value, value);
});
sizeFolder.add(settings, "size", 0.1, 5, 0.1).onChange((value) => {
  cube.scale.set(value, value, value);
});
sizeFolder.add(settings, "posX", -5, 5, 0.1).onChange((value) => {
  cube.position.x = value;
});
sizeFolder.add(settings, "posY", -5, 5, 0.1).onChange((value) => {
  cube.position.y = value;
});
sizeFolder.add(settings, "posZ", -5, 5, 0.1).onChange((value) => {
  cube.position.z = value;
});

const colorControl = gui.addFolder("Color Control");
colorControl.addColor(settings, "color").onChange((value) => {
  cube.material.color.set(value);
});
colorControl.addColor(settings, "background").onChange((value) => {
  scence.background = new THREE.Color(value);
});

const visibleControl = gui.addFolder("Visible Control");
visibleControl
  .add(settings, "visible")
  .name("cube-1-visible")
  .onChange((value) => {
    cube.visible = value;
  });
visibleControl
  .add(settings, "visible")
  .name("cube-2-visible")
  .onChange((value) => {
    cube2.visible = value;
  });
visibleControl.add(settings, "wireframe").onChange((value) => {
  cube.material.wireframe = value;
});

const group = new THREE.Group().add(cube, cube2);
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
