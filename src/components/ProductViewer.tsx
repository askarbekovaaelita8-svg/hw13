import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { MTLLoader } from "three/addons/loaders/MTLLoader.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

type ViewerStatus = "loading" | "ready" | "error";

export default function ProductViewer() {
  const mountRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [status, setStatus] = useState<ViewerStatus>("loading");

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let frameId = 0;
    let chair: THREE.Group | null = null;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#eae6de");

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(2.5, 1.7, -4.6);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.setAttribute("aria-label", "Интерактивная 3D-модель кресла NORD");
    mount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 2.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff3df, 3.2);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 1.35);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 64),
      new THREE.MeshStandardMaterial({ color: "#d9d3c9", roughness: 0.92 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.16;
    scene.add(floor);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.7;
    controls.maxDistance = 7.5;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(mount);

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    new MTLLoader().load(
      `${import.meta.env.BASE_URL}models/chair.mtl`,
      (materials) => {
        if (disposed) return;
        materials.preload();
        const loader = new OBJLoader();
        loader.setMaterials(materials);
        loader.load(
          `${import.meta.env.BASE_URL}models/chair.obj`,
          (object) => {
            if (disposed) {
              disposeObject(object);
              return;
            }
            const bounds = new THREE.Box3().setFromObject(object);
            const size = bounds.getSize(new THREE.Vector3());
            const center = bounds.getCenter(new THREE.Vector3());
            const height = size.y || 1;
            object.scale.setScalar(2.25 / height);
            object.position.set(
              -center.x * object.scale.x,
              -bounds.min.y * object.scale.y - 1.16 + 0.025,
              -center.z * object.scale.z,
            );
            object.traverse((child) => {
              if (child instanceof THREE.Mesh) {
                child.castShadow = false;
                child.receiveShadow = false;
              }
            });
            chair = object;
            scene.add(object);
            setStatus("ready");
          },
          undefined,
          (error: unknown) => {
            if (disposed) return;
            console.error("Не удалось загрузить 3D-модель кресла.", error);
            setStatus("error");
          },
        );
      },
      undefined,
      (error: unknown) => {
        if (disposed) return;
        console.error("Не удалось загрузить материалы кресла.", error);
        setStatus("error");
      },
    );

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      controlsRef.current = null;
      cameraRef.current = null;
      if (chair) {
        scene.remove(chair);
        disposeObject(chair);
      }
      floor.geometry.dispose();
      if (Array.isArray(floor.material)) floor.material.forEach((material) => material.dispose());
      else floor.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const resetCamera = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.set(2.5, 1.7, -4.6);
    controls.target.set(0, 0, 0);
    controls.update();
  };

  return (
    <section className="viewer" aria-label="Просмотр товара в 3D">
      <div className="viewer__topline">
        <span>01 — 03</span>
        <span className="viewer__badge"><i /> 3D ОБЗОР</span>
      </div>
      <div className="viewer__stage" ref={mountRef}>
        {status === "loading" && <div className="viewer-message">Подготавливаем модель…</div>}
        {status === "error" && (
          <div className="viewer-message viewer-message--error">
            Не удалось загрузить 3D-модель. Обновите страницу или попробуйте позже.
          </div>
        )}
        <div className="viewer__ground-label">NORD / 01</div>
      </div>
      <div className="viewer__footer">
        <span className="viewer__hint">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.7-2.9L3.8 15a1.7 1.7 0 0 1 2.7-2.1L8 14.7" /></svg>
          Перетаскивайте, чтобы вращать
        </span>
        <button className="reset-view" type="button" onClick={resetCamera}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.3 8a6.8 6.8 0 1 1-.1 4M3 3.7V8h4.3" /></svg>
          Сбросить вид
        </button>
      </div>
    </section>
  );
}

function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value instanceof THREE.Texture) value.dispose();
      });
      material.dispose();
    });
  });
}
