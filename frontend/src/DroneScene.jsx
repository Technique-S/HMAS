import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ACCENT = 0x2a75ff;

function makeContactShadowTexture(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(0,0,0,0.55)');
  gradient.addColorStop(0.45, 'rgba(0,0,0,0.28)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Build the procedural drone and return { group, rotors } for animation.
function buildDrone() {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2c2e33, roughness: 0.55, metalness: 0.4 });
  const armMat = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.6, metalness: 0.45 });
  const rotorMat = new THREE.MeshStandardMaterial({
    color: 0x15161a,
    roughness: 0.7,
    side: THREE.DoubleSide,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: ACCENT,
    emissive: ACCENT,
    emissiveIntensity: 0.8,
  });
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x0b0c0e,
    roughness: 0.1,
    metalness: 0.8,
  });

  const rotors = [];

  // Central body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.28, 0.7), bodyMat);
  body.castShadow = true;
  group.add(body);

  // Four arms + rotor assemblies
  const armLength = 0.62;
  const positions = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ];
  for (const [dx, dz] of positions) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, armLength), armMat);
    arm.position.set((dx * 0.55) / 2, -0.06, (dz * armLength) / 2);
    arm.rotation.y = Math.PI / 4;
    arm.castShadow = true;
    group.add(arm);

    const paddle = new THREE.Mesh(new THREE.BoxGeometry(armLength - 0.22, 0.05, 0.22), armMat);
    paddle.rotation.y = -Math.PI / 4;
    paddle.position.set((dx * 0.55) / 2, -0.06, (dz * armLength) / 2);
    group.add(paddle);

    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 12), bodyMat);
    motor.position.set(dx * 0.55, 0.12, dz * armLength);
    motor.castShadow = true;
    group.add(motor);

    const rotor = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.015, 0.12), rotorMat);
    rotor.position.set(dx * 0.55, 0.22, dz * armLength);
    rotor.castShadow = true;
    group.add(rotor);
    rotors.push(rotor);

    const rotorTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), accentMat);
    rotorTip.position.set(dx * 0.55 + dx * 0.4, 0.22, dz * armLength);
    group.add(rotorTip);
  }

  // Gimbal turret + camera under the body
  const gimbal = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 16), bodyMat);
  gimbal.position.set(0, -0.22, 0);
  gimbal.castShadow = true;
  group.add(gimbal);

  const gimbalRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 12, 24), accentMat);
  gimbalRing.position.set(0, -0.22, 0);
  group.add(gimbalRing);

  const cameraHousing = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 20), bodyMat);
  cameraHousing.position.set(0, -0.3, 0);
  cameraHousing.castShadow = true;
  group.add(cameraHousing);

  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), lensMat);
  lens.position.set(0.05, -0.3, 0.1);
  group.add(lens);

  const cameraGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), accentMat);
  cameraGlow.position.set(-0.07, -0.3, 0.1);
  group.add(cameraGlow);

  return { group, rotors };
}

export default function DroneScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 900px)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.5, 3.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xcfd8ff, 1.6);
    key.position.set(3, 6, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 8;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const fill = new THREE.PointLight(0x2a75ff, 0.5, 12);
    fill.position.set(-3, 1.5, -2);
    scene.add(fill);

    // Drone + soft ground shadow
    const { group, rotors } = buildDrone();
    group.position.y = 1.9;
    group.castShadow = true;
    scene.add(group);

    const shadowTexture = makeContactShadowTexture();
    const groundShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
      })
    );
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.y = 0.001;
    scene.add(groundShadow);

    // Subtle ground disc to seat the shadow
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 48),
      new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.9, metalness: 0 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    scene.add(ground);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    const clock = new THREE.Clock();
    let frame = 0;
    let running = false;

    const step = () => {
      if (!running) return;
      frame = requestAnimationFrame(step);
      const t = clock.getElapsedTime();
      group.position.y = 1.9 + Math.sin(t * 1.2) * 0.06;
      group.rotation.y = Math.sin(t * 0.35) * 0.06;
      for (let i = 0; i < rotors.length; i++) rotors[i].rotation.y += 0.6;
      renderer.render(scene, camera);
    };

    let visibilityObserver = null;
    if (reduced) {
      renderer.render(scene, camera);
    } else {
      visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          running = entry.isIntersecting;
          if (running) {
            clock.getDelta();
            step();
          }
        },
        { threshold: 0.05 }
      );
      visibilityObserver.observe(mount);
    }

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      if (visibilityObserver) visibilityObserver.disconnect();
      observer.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
    };
  }, []);

  return <div ref={mountRef} className="drone-scene" aria-hidden="true" />;
}