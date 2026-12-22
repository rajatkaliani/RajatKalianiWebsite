"use client";

import { lockPageScroll } from "./scrollLock";
import { useEffect, useRef, useState } from "react";
import type * as THREE from "three";

// A WASD / arrow-key driving game: steer a car down an endless city street at
// sunset and dodge the potholes. Launched by the `/game` terminal command
// (which fires an "ag:open-game" event). three.js is imported dynamically so it
// never lands in the main bundle — it only loads when someone actually plays.

type GameApi = { begin: () => void; restart: () => void; dispose: () => void };
type Phase = "ready" | "playing" | "over";

export function CarGame() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("ready");
  const [finalScore, setFinalScore] = useState(0);

  const mountRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const apiRef = useRef<GameApi | null>(null);

  // open when the terminal (or anything) requests the game
  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener("ag:open-game", openIt);
    return () => window.removeEventListener("ag:open-game", openIt);
  }, []);

  // scroll-lock + Escape while the game is open
  useEffect(() => {
    if (!open) return;
    const unlockScroll = lockPageScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // build the three.js scene when opened
  useEffect(() => {
    if (!open) return;
    let disposed = false;
    let api: GameApi | null = null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhase("ready");

    (async () => {
      const THREE = await import("three");
      if (disposed || !mountRef.current) return;
      api = setupGame(THREE, mountRef.current, {
        onScore: (n) => {
          if (scoreRef.current) scoreRef.current.textContent = String(n);
        },
        onBegin: () => setPhase("playing"),
        onGameOver: (n) => {
          setFinalScore(n);
          setPhase("over");
        },
      });
      apiRef.current = api;
    })();

    return () => {
      disposed = true;
      api?.dispose();
      apiRef.current = null;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="ag-game-overlay">
      <div className="ag-game-canvas" ref={mountRef} />

      <div className="ag-game-hud">
        <span className="ag-game-score">
          <b ref={scoreRef}>0</b> m
        </span>
      </div>

      <button
        type="button"
        className="ag-game-close"
        onClick={() => setOpen(false)}
        aria-label="Close game"
      >
        ✕
      </button>

      {phase === "ready" && (
        <div className="ag-game-panel">
          <h3>City Drive</h3>
          <p>Steer into the sunset and dodge the potholes.</p>
          <button
            type="button"
            className="ag-btn ag-btn--solid"
            onClick={() => apiRef.current?.begin()}
          >
            Drive →
          </button>
          <span className="ag-game-keys">WASD / arrows · Esc to quit</span>
        </div>
      )}

      {phase === "over" && (
        <div className="ag-game-panel">
          <h3>Pothole!</h3>
          <p>
            You drove <b>{finalScore} m</b>.
          </p>
          <button
            type="button"
            className="ag-btn ag-btn--solid"
            onClick={() => apiRef.current?.restart()}
          >
            Drive again ↻
          </button>
          <span className="ag-game-keys">or Esc to quit</span>
        </div>
      )}

      {phase === "playing" && (
        <div className="ag-game-hint">← → / A D to steer · ↑ ↓ throttle & brake</div>
      )}
    </div>
  );
}

// ── three.js scene ──────────────────────────────────────────────
type Callbacks = {
  onScore: (n: number) => void;
  onBegin: () => void;
  onGameOver: (n: number) => void;
};

function setupGame(
  THREE: typeof import("three"),
  mount: HTMLElement,
  cb: Callbacks
): GameApi {
  const W = () => mount.clientWidth;
  const H = () => mount.clientHeight;

  // tuning
  const ROAD_HALF = 7;
  const CLAMP = ROAD_HALF - 1.4;
  const IDLE = 10;
  const CRUISE = 34;
  const MAXV = 80;
  const MINV = 18;
  const FOG = 0xffa06a;

  const canvas2d = (w: number, h: number) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W(), H());
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(FOG, 55, 300);

  // sunset sky gradient
  const skyCanvas = () => {
    const c = canvas2d(64, 512);
    const x = c.getContext("2d")!;
    const g = x.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "#0f1f3d");
    g.addColorStop(0.42, "#3a3a6b");
    g.addColorStop(0.6, "#9a5a86");
    g.addColorStop(0.76, "#ff8a5b");
    g.addColorStop(0.88, "#ffce85");
    g.addColorStop(1, "#ffe7ad");
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 512);
    return c;
  };
  const skyTex = new THREE.CanvasTexture(skyCanvas());
  skyTex.colorSpace = THREE.SRGBColorSpace;
  scene.background = skyTex;

  // environment map for car reflections (sunset)
  const envSrc = new THREE.CanvasTexture(skyCanvas());
  envSrc.mapping = THREE.EquirectangularReflectionMapping;
  envSrc.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(envSrc);
  scene.environment = envRT.texture;
  envSrc.dispose();
  pmrem.dispose();

  // lights
  scene.add(new THREE.HemisphereLight(0xffd9b0, 0x2a2438, 0.55));
  scene.add(new THREE.AmbientLight(0xff9e6b, 0.22));
  const sun = new THREE.DirectionalLight(0xffb066, 2.3);
  sun.position.set(6, 11, -34);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const sc = sun.shadow.camera;
  sc.near = 1;
  sc.far = 90;
  sc.left = -18;
  sc.right = 18;
  sc.top = 20;
  sc.bottom = -14;
  scene.add(sun);
  scene.add(sun.target);

  // sun disc + glow low on the horizon (you drive toward it)
  const glowCanvas = () => {
    const c = canvas2d(128, 128);
    const x = c.getContext("2d")!;
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,244,206,1)");
    g.addColorStop(0.3, "rgba(255,183,110,0.85)");
    g.addColorStop(1, "rgba(255,150,90,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return c;
  };
  const glowTex = new THREE.CanvasTexture(glowCanvas());
  const sunGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    })
  );
  sunGlow.scale.set(120, 120, 1);
  sunGlow.position.set(5, 26, -270);
  scene.add(sunGlow);
  const sunDisc = new THREE.Mesh(
    new THREE.CircleGeometry(11, 32),
    new THREE.MeshBasicMaterial({ color: 0xfff0c4, fog: false })
  );
  sunDisc.position.set(5, 26, -268);
  scene.add(sunDisc);

  // ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 900),
    new THREE.MeshStandardMaterial({ color: 0x3a3040, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.z = -250;
  ground.receiveShadow = true;
  scene.add(ground);

  // road with a scrolling asphalt texture
  const asphaltCanvas = () => {
    const c = canvas2d(128, 256);
    const x = c.getContext("2d")!;
    x.fillStyle = "#202329";
    x.fillRect(0, 0, 128, 256);
    for (let i = 0; i < 1600; i++) {
      const v = 28 + Math.random() * 42;
      x.fillStyle = `rgba(${v},${v},${v + 5},0.25)`;
      x.fillRect(Math.random() * 128, Math.random() * 256, 2, 2);
    }
    x.fillStyle = "#d8d1bc"; // edge lines
    x.fillRect(7, 0, 4, 256);
    x.fillRect(117, 0, 4, 256);
    x.fillStyle = "#e8e1c6"; // centre dash
    x.fillRect(62, 34, 4, 96);
    return c;
  };
  const roadTex = new THREE.CanvasTexture(asphaltCanvas());
  roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping;
  roadTex.repeat.set(1, 42);
  roadTex.colorSpace = THREE.SRGBColorSpace;
  roadTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(ROAD_HALF * 2, 900),
    new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.9 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.01, -250);
  road.receiveShadow = true;
  scene.add(road);

  // raised sidewalks
  const walkMat = new THREE.MeshStandardMaterial({
    color: 0x8a8479,
    roughness: 0.95,
  });
  for (const s of [-1, 1]) {
    const walk = new THREE.Mesh(new THREE.BoxGeometry(6, 0.3, 900), walkMat);
    walk.position.set(s * (ROAD_HALF + 3), 0.15, -250);
    walk.receiveShadow = true;
    scene.add(walk);
  }

  // building templates (facade textures with lit windows for dusk)
  const facade = (w: number, h: number, base: string, lit: number) => {
    const cols = Math.max(2, Math.round(w / 2.1));
    const rows = Math.max(3, Math.round(h / 3.4));
    const cw = 22;
    const ch = 26;
    const map = canvas2d(cols * cw, rows * ch);
    const mx = map.getContext("2d")!;
    mx.fillStyle = base;
    mx.fillRect(0, 0, map.width, map.height);
    const em = canvas2d(cols * cw, rows * ch);
    const ex = em.getContext("2d")!;
    ex.fillStyle = "#000";
    ex.fillRect(0, 0, em.width, em.height);
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const px = col * cw + 4;
        const py = r * ch + 5;
        const ww = cw - 8;
        const hh = ch - 9;
        const isLit = Math.random() < lit;
        mx.fillStyle = isLit ? "#ffd7a0" : "#2b3039";
        mx.fillRect(px, py, ww, hh);
        if (isLit) {
          ex.fillStyle = "#ffcf92";
          ex.fillRect(px, py, ww, hh);
        }
      }
    }
    const mapTex = new THREE.CanvasTexture(map);
    mapTex.colorSpace = THREE.SRGBColorSpace;
    const emTex = new THREE.CanvasTexture(em);
    return { mapTex, emTex };
  };
  const bases = ["#8a8f98", "#9a8f82", "#78828d", "#a59a8c", "#6d7783", "#95867d"];
  const templates = Array.from({ length: 8 }, () => {
    const w = 6 + Math.random() * 7;
    const d = 6 + Math.random() * 5;
    const h = 14 + Math.random() * 54;
    const { mapTex, emTex } = facade(
      w,
      h,
      bases[(Math.random() * bases.length) | 0],
      0.3 + Math.random() * 0.22
    );
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      map: mapTex,
      emissiveMap: emTex,
      emissive: 0xffb066,
      emissiveIntensity: 1.3,
      roughness: 0.82,
      metalness: 0.12,
    });
    return { geo, mat, h };
  });
  const pick = () => templates[(Math.random() * templates.length) | 0];

  const BLD_FIELD = 352;
  const buildings: THREE.Mesh[] = [];
  const placeBld = (b: THREE.Mesh) => {
    const t = pick();
    b.geometry = t.geo;
    b.material = t.mat;
    b.position.y = t.h / 2;
    b.position.x =
      Math.sign(b.position.x || 1) * (ROAD_HALF + 5 + Math.random() * 12);
  };
  for (const side of [-1, 1]) {
    for (let z = 6; z > -BLD_FIELD + 6; z -= 16) {
      const t = pick();
      const b = new THREE.Mesh(t.geo, t.mat);
      b.position.set(
        side * (ROAD_HALF + 5 + Math.random() * 12),
        t.h / 2,
        z + (Math.random() * 6 - 3)
      );
      scene.add(b);
      buildings.push(b);
    }
  }

  // car
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x2f4d6b,
    metalness: 0.72,
    roughness: 0.3,
    envMapIntensity: 1.15,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0a0d12,
    metalness: 0.25,
    roughness: 0.08,
    envMapIntensity: 1.4,
  });
  const addBody = (
    w: number,
    h: number,
    d: number,
    y: number,
    z: number,
    mat: THREE.Material
  ) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(0, y, z);
    m.castShadow = true;
    car.add(m);
    return m;
  };
  addBody(2, 0.5, 4.2, 0.72, 0, bodyMat); // lower body
  addBody(1.9, 0.46, 3.4, 1.06, -0.1, bodyMat); // mid
  addBody(1.66, 0.62, 1.9, 1.5, -0.25, bodyMat); // cabin roof
  const glass = addBody(1.7, 0.5, 1.72, 1.5, -0.25, glassMat); // greenhouse
  glass.castShadow = false;
  // headlights + taillights
  const hlMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c6,
    emissive: 0xfff0b0,
    emissiveIntensity: 2.4,
  });
  const tlMat = new THREE.MeshStandardMaterial({
    color: 0x3a0000,
    emissive: 0xff2a2a,
    emissiveIntensity: 1.8,
  });
  for (const x of [-0.62, 0.62]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.12), hlMat);
    hl.position.set(x, 0.78, -2.12);
    car.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.2, 0.12), tlMat);
    tl.position.set(x, 0.82, 2.12);
    car.add(tl);
  }
  // wheels (groups so they can roll on x and steer on y)
  const tireGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.34, 20);
  const rimGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.36, 12);
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x0c0e11,
    roughness: 0.9,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xb9bfc6,
    metalness: 0.9,
    roughness: 0.25,
  });
  const makeWheel = (x: number, z: number) => {
    const g = new THREE.Group();
    g.position.set(x, 0.5, z);
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.z = Math.PI / 2;
    g.add(tire, rim);
    car.add(g);
    return g;
  };
  const wFL = makeWheel(-0.96, 1.35);
  const wFR = makeWheel(0.96, 1.35);
  const wRL = makeWheel(-0.96, -1.4);
  const wRR = makeWheel(0.96, -1.4);
  const allWheels = [wFL, wFR, wRL, wRR];
  const frontWheels = [wFL, wFR];
  scene.add(car);

  // potholes (pool)
  const potGeo = new THREE.CircleGeometry(0.95, 22);
  const potMat = new THREE.MeshStandardMaterial({
    color: 0x0c0e11,
    roughness: 1,
  });
  const potholes: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const p = new THREE.Mesh(potGeo, potMat);
    p.rotation.x = -Math.PI / 2;
    p.position.set(0, 0.03, 60);
    p.visible = false;
    scene.add(p);
    potholes.push(p);
  }

  const camera = new THREE.PerspectiveCamera(62, W() / H(), 0.1, 700);
  camera.position.set(0, 5.4, 11);

  // input + state
  const keys = new Set<string>();
  const state = {
    running: false,
    over: false,
    speed: IDLE,
    vLat: 0,
    tilt: 0,
    pitch: 0,
    score: 0,
    spawnT: 0,
    raf: 0,
  };
  const left = () => keys.has("arrowleft") || keys.has("a");
  const right = () => keys.has("arrowright") || keys.has("d");
  const up = () => keys.has("arrowup") || keys.has("w");
  const down = () => keys.has("arrowdown") || keys.has("s");

  const begin = () => {
    if (state.running || state.over) return;
    state.running = true;
    state.score = 0;
    state.spawnT = 0.6;
    cb.onBegin();
  };
  const restart = () => {
    potholes.forEach((p) => (p.visible = false));
    car.position.x = 0;
    state.vLat = 0;
    state.over = false;
    state.running = false;
    state.speed = IDLE;
    begin();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (["arrowleft", "arrowright", "arrowup", "arrowdown", " "].includes(k))
      e.preventDefault();
    keys.add(k);
    if (!state.running && !state.over) begin();
  };
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  // touch: hold either half of the screen to steer
  const releaseTouch = () => {
    keys.delete("arrowleft");
    keys.delete("arrowright");
  };
  const onPointerDown = (e: PointerEvent) => {
    releaseTouch();
    keys.add(e.clientX < window.innerWidth / 2 ? "arrowleft" : "arrowright");
  };
  mount.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointerup", releaseTouch);
  window.addEventListener("pointercancel", releaseTouch);

  const onResize = () => {
    camera.aspect = W() / H();
    camera.updateProjectionMatrix();
    renderer.setSize(W(), H());
  };
  window.addEventListener("resize", onResize);

  const spawnPothole = () => {
    const p = potholes.find((x) => !x.visible);
    if (!p) return;
    p.position.set((Math.random() * 2 - 1) * (ROAD_HALF - 1), 0.03, -300);
    p.visible = true;
  };

  const clock = new THREE.Clock();
  const animate = () => {
    state.raf = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    // longitudinal: throttle / brake / coast toward cruise (momentum)
    const target = state.running
      ? up()
        ? MAXV
        : down()
        ? MINV
        : CRUISE
      : IDLE;
    const k = target < state.speed ? 2.4 : 1.4;
    state.speed += (target - state.speed) * Math.min(1, k * dt);
    const dz = state.speed * dt;

    if (state.running) {
      state.score += state.speed * dt * 0.5;
      cb.onScore(Math.floor(state.score));
    }

    // lateral steering with easing + soft walls + body roll
    const steer = (left() ? -1 : 0) + (right() ? 1 : 0);
    const grip = 0.55 + 0.45 * Math.min(1, state.speed / CRUISE);
    state.vLat += (steer * 9 * grip - state.vLat) * Math.min(1, 9 * dt);
    car.position.x += state.vLat * dt;
    if (car.position.x < -CLAMP) {
      car.position.x = -CLAMP;
      state.vLat *= -0.25;
    } else if (car.position.x > CLAMP) {
      car.position.x = CLAMP;
      state.vLat *= -0.25;
    }
    state.tilt += (-state.vLat * 0.03 - state.tilt) * 0.12;
    state.pitch += ((down() ? 0.05 : up() ? -0.03 : 0) - state.pitch) * 0.1;
    car.rotation.z = state.tilt;
    car.rotation.x = state.pitch;
    car.rotation.y = -state.vLat * 0.02;
    car.position.y = Math.sin(clock.elapsedTime * 22) * 0.015;

    // wheels: roll + steer
    const roll = dz * 0.5;
    allWheels.forEach((w) => (w.rotation.x -= roll));
    frontWheels.forEach((w) => (w.rotation.y = -steer * 0.4));

    // scroll road + recycle buildings
    roadTex.offset.y -= dz / (900 / 42);
    for (const b of buildings) {
      b.position.z += dz;
      if (b.position.z > 42) {
        b.position.z -= BLD_FIELD;
        placeBld(b);
      }
    }

    // potholes + collision
    if (state.running) {
      state.spawnT -= dt;
      if (state.spawnT <= 0) {
        spawnPothole();
        state.spawnT = Math.max(0.3, 28 / state.speed);
      }
    }
    for (const p of potholes) {
      if (!p.visible) continue;
      p.position.z += dz;
      if (p.position.z > 26) {
        p.visible = false;
        continue;
      }
      if (
        state.running &&
        Math.abs(p.position.z) < 1.7 &&
        Math.abs(p.position.x - car.position.x) < 1.45
      ) {
        state.running = false;
        state.over = true;
        cb.onGameOver(Math.floor(state.score));
      }
    }

    // chase camera with a touch of speed feel
    camera.position.x += (car.position.x * 0.4 - camera.position.x) * 0.08;
    camera.position.y += (5.4 - camera.position.y) * 0.1;
    camera.lookAt(car.position.x * 0.5, 1.3, -18);
    camera.fov += (62 + (state.speed / MAXV) * 10 - camera.fov) * 0.06;
    camera.updateProjectionMatrix();

    // keep the shadow following the car
    sun.target.position.set(car.position.x, 0, -6);
    sun.position.set(car.position.x + 6, 11, -34);

    renderer.render(scene, camera);
  };
  animate();

  const dispose = () => {
    cancelAnimationFrame(state.raf);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    mount.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointerup", releaseTouch);
    window.removeEventListener("pointercancel", releaseTouch);
    window.removeEventListener("resize", onResize);
    envRT.dispose();
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    skyTex.dispose();
    roadTex.dispose();
    glowTex.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === mount)
      mount.removeChild(renderer.domElement);
  };

  return { begin, restart, dispose };
}
