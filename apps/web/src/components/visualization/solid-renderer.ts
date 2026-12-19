import {
  Color, DirectionalLight, Group, HemisphereLight, Mesh, MeshStandardMaterial,
  OrthographicCamera, Scene, SphereGeometry, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { SceneModel } from "./scene";

const enamel = { idle: 0x496fd2, focus: 0xffad42, done: 0x20d9b1, muted: 0x324361 };

// All labels and links stay in the SVG overlay. Both cameras use the same world
// transform, including the letterboxing applied by SVG's xMidYMid meet.
export function createRenderer(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const world = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.01, 250);
  camera.position.z = 100;
  const rig = new Group();
  world.add(rig, new HemisphereLight(0xd9eaff, 0x596fc0, 1.38));
  const key = new DirectionalLight(0xfff6ea, 2.3);
  key.position.set(-4, 7, 4);
  const rim = new DirectionalLight(0xabbaff, 3.8);
  rim.position.set(1, 4, -5);
  const fill = new DirectionalLight(0x85e3ff, 0.85);
  fill.position.set(4, -1, 2);
  world.add(key, rim, fill);
  const cube = new RoundedBoxGeometry(1, 1, 1, 4, 0.105);
  const ball = new SphereGeometry(0.54, 40, 28);
  const meshes: Mesh<typeof cube | typeof ball, MeshStandardMaterial>[] = [];
  let width = 0, height = 0;
  const tint = new Color();

  function draw({ blocks, pitch, yaw, scale, centerX, centerY, viewWidth, round }: SceneModel) {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    if (width !== canvas.clientWidth || height !== canvas.clientHeight) {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      renderer.setSize(width, height, false);
    }
    const pixels = Math.min(width / viewWidth, height / 350) * scale;
    camera.left = -width / (2 * pixels);
    camera.right = -camera.left;
    camera.top = height / (2 * pixels);
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    rig.rotation.set(pitch, yaw, 0, "XYZ");
    rig.position.set(-centerX, centerY + 12 / scale, 0);
    while (meshes.length < blocks.length) {
      const material = new MeshStandardMaterial({ roughness: 0.32, metalness: 0.16 });
      const mesh = new Mesh<typeof cube | typeof ball, MeshStandardMaterial>(round ? ball : cube, material);
      meshes.push(mesh);
      rig.add(mesh);
    }
    meshes.forEach((mesh, index) => {
      const block = blocks[index];
      mesh.visible = Boolean(block);
      if (!block) return;
      const { position: [x, y, z], height: h, state, label, previousState, progress } = block;
      mesh.position.set(x, y + h / 2, z);
      mesh.scale.set(1, round ? 1 : h, 1);
      const material = mesh.material;
      const vacant = label === "·";
      material.color.setHex(enamel[previousState ?? state]).lerp(tint.setHex(enamel[state]), progress ?? 1);
      if (vacant) material.color.multiplyScalar(0.27);
      material.emissive.copy(material.color);
      material.emissiveIntensity = state === "focus" || state === "done" ? 0.24 : 0.06;
    });
    renderer.render(world, camera);
  }

  function dispose() {
    cube.dispose();
    ball.dispose();
    meshes.forEach((mesh) => mesh.material.dispose());
    renderer.dispose();
  }
  return { draw, dispose };
}
