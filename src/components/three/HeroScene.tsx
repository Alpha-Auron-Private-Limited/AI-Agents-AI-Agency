import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const VERT = /* glsl */ `
varying vec3 vN; varying vec3 vV;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */ `
uniform float uTime; uniform vec3 uA; uniform vec3 uB;
varying vec3 vN; varying vec3 vV;
void main(){
  float f = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.0);
  float band = 0.5 + 0.5 * sin(vN.y * 5.0 + vN.x * 3.0 + uTime * 0.9);
  vec3 col = mix(uA, uB, band);
  vec3 c = col * (0.2 + f * 1.9) + vec3(0.93, 0.91, 1.0) * pow(f, 5.0) * 0.9;
  gl_FragColor = vec4(c, 0.55 + f * 0.45);
}`;

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.22, "rgba(255,255,255,0.55)");
  grd.addColorStop(0.55, "rgba(255,255,255,0.13)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const RINGS = [
  { r: 2.75, e: new THREE.Euler(0.42, 0, 0.18), s: 0.17 },
  { r: 3.15, e: new THREE.Euler(1.12, 0.2, -0.5), s: -0.12 },
  { r: 3.55, e: new THREE.Euler(0.8, -0.3, 0.95), s: 0.09 },
];
const ASSIGN = [0, 0, 0, 1, 1, 1, 2, 2];
const PHASE = [0, 2.09, 4.19, 0.6, 2.7, 4.8, 1.2, 4.3];

function build(lite: boolean) {
  const stage = new THREE.Group();
  const root = new THREE.Group();
  const far = new THREE.Group();
  stage.add(far, root);

  const glow = glowTexture();
  const blue = new THREE.Color("#3B82F6");
  const purple = new THREE.Color("#A855F7");
  const add = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } as const;

  /* --- central AI core --- */
  const coreMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uA: { value: new THREE.Color("#2563EB") }, uB: { value: new THREE.Color("#A855F7") } },
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.92, 48, 48), coreMat);
  const cage1 = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.2, 1)),
    new THREE.LineBasicMaterial({ color: "#3B82F6", opacity: 0.6, ...add })
  );
  const cage2 = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.52, 2)),
    new THREE.LineBasicMaterial({ color: "#A855F7", opacity: 0.17, ...add })
  );
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: "#7C3AED", opacity: 0.85, ...add }));
  halo.scale.setScalar(6.2);
  const halo2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: "#3B82F6", opacity: 0.7, ...add }));
  halo2.scale.setScalar(3.4);
  root.add(halo, halo2, core, cage1, cage2);

  /* --- neural shell --- */
  const shell = new THREE.Group();
  const N = lite ? 64 : 120;
  const R = 2.05;
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = i * golden;
    pts.push(new THREE.Vector3(Math.cos(th) * rad, y, Math.sin(th) * rad).multiplyScalar(R * (0.86 + Math.random() * 0.26)));
  }
  const lp: number[] = [];
  const lc: number[] = [];
  const pc: number[] = [];
  const tmp = new THREE.Color();
  const thr = lite ? 1.02 : 0.78;
  for (let i = 0; i < N; i++) {
    tmp.copy(blue).lerp(purple, (pts[i].y / R + 1) / 2);
    pc.push(tmp.r, tmp.g, tmp.b);
    for (let j = i + 1; j < N; j++) {
      if (pts[i].distanceTo(pts[j]) < thr) {
        lp.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        tmp.copy(blue).lerp(purple, (pts[i].y / R + 1) / 2);
        lc.push(tmp.r, tmp.g, tmp.b);
        tmp.copy(blue).lerp(purple, (pts[j].y / R + 1) / 2);
        lc.push(tmp.r, tmp.g, tmp.b);
      }
    }
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
  lineGeo.setAttribute("color", new THREE.Float32BufferAttribute(lc, 3));
  shell.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ vertexColors: true, opacity: 0.42, ...add })));
  const ptGeo = new THREE.BufferGeometry().setFromPoints(pts);
  ptGeo.setAttribute("color", new THREE.Float32BufferAttribute(pc, 3));
  shell.add(new THREE.Points(ptGeo, new THREE.PointsMaterial({ map: glow, size: 0.2, vertexColors: true, ...add })));
  root.add(shell);

  /* --- orbits + agent nodes --- */
  const ringQ = RINGS.map((d) => new THREE.Quaternion().setFromEuler(d.e));
  RINGS.forEach((d, i) => {
    const circle: THREE.Vector3[] = [];
    for (let k = 0; k < 120; k++) {
      const a = (k / 120) * Math.PI * 2;
      circle.push(new THREE.Vector3(Math.cos(a) * d.r, 0, Math.sin(a) * d.r));
    }
    const ring = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(circle),
      new THREE.LineBasicMaterial({ color: i === 1 ? "#A855F7" : "#3B82F6", opacity: 0.3, ...add })
    );
    ring.quaternion.copy(ringQ[i]);
    root.add(ring);
  });

  const agentGeo = new THREE.SphereGeometry(0.085, 16, 16);
  const agents = ASSIGN.map((_, i) => {
    const m = new THREE.Mesh(agentGeo, new THREE.MeshBasicMaterial({ color: "#F8FAFC" }));
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: i % 2 ? "#A855F7" : "#3B82F6", ...add }));
    s.scale.setScalar(0.95);
    m.add(s);
    root.add(m);
    return { m, s };
  });

  const linkPos = new Float32Array(8 * 6);
  const linkGeo = new THREE.BufferGeometry();
  linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPos, 3).setUsage(THREE.DynamicDrawUsage));
  root.add(new THREE.LineSegments(linkGeo, new THREE.LineBasicMaterial({ color: "#93C5FD", opacity: 0.34, ...add })));

  const pulsePos = new Float32Array(8 * 2 * 3);
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3).setUsage(THREE.DynamicDrawUsage));
  root.add(new THREE.Points(pulseGeo, new THREE.PointsMaterial({ map: glow, size: 0.3, color: "#EDE9FE", ...add })));

  /* --- ambient particle field --- */
  const P = lite ? 160 : 420;
  const fp = new Float32Array(P * 3);
  const fc = new Float32Array(P * 3);
  for (let i = 0; i < P; i++) {
    fp[i * 3] = (Math.random() - 0.5) * 17;
    fp[i * 3 + 1] = (Math.random() - 0.5) * 12;
    fp[i * 3 + 2] = -7 + Math.random() * 9;
    tmp.copy(blue).lerp(purple, Math.random());
    fc.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  const fieldGeo = new THREE.BufferGeometry();
  fieldGeo.setAttribute("position", new THREE.BufferAttribute(fp, 3));
  fieldGeo.setAttribute("color", new THREE.BufferAttribute(fc, 3));
  far.add(new THREE.Points(fieldGeo, new THREE.PointsMaterial({ map: glow, size: 0.11, vertexColors: true, opacity: 0.85, ...add })));

  const v = new THREE.Vector3();
  const n = new THREE.Vector3();

  const update = (t: number, dt: number, px: number, py: number, scroll: number, fit: number) => {
    coreMat.uniforms.uTime.value = t;
    cage1.rotation.set(t * 0.12, t * 0.25, 0);
    cage2.rotation.set(0, -t * 0.1, t * 0.06);
    shell.rotation.set(Math.sin(t * 0.1) * 0.16, t * 0.07, 0);
    halo.scale.setScalar(6.2 + Math.sin(t * 1.3) * 0.4);

    for (let i = 0; i < 8; i++) {
      const d = RINGS[ASSIGN[i]];
      const a = PHASE[i] + t * d.s;
      v.set(Math.cos(a) * d.r, 0, Math.sin(a) * d.r).applyQuaternion(ringQ[ASSIGN[i]]);
      agents[i].m.position.copy(v);
      agents[i].s.scale.setScalar(0.9 + Math.sin(t * 2 + i * 1.7) * 0.28);
      n.copy(v).normalize().multiplyScalar(1.22);
      linkPos.set([n.x, n.y, n.z, v.x, v.y, v.z], i * 6);
      for (let k = 0; k < 2; k++) {
        let p = (t * 0.34 + i * 0.137 + k * 0.5) % 1;
        if (i % 2) p = 1 - p;
        pulsePos.set([n.x + (v.x - n.x) * p, n.y + (v.y - n.y) * p, n.z + (v.z - n.z) * p], (i * 2 + k) * 3);
      }
    }
    linkGeo.attributes.position.needsUpdate = true;
    pulseGeo.attributes.position.needsUpdate = true;

    const k = Math.min(1, dt * 3);
    root.rotation.x += (py * 0.2 + scroll * 0.3 - root.rotation.x) * k;
    root.rotation.y += (px * 0.34 + scroll * 0.9 - root.rotation.y) * k;
    root.scale.setScalar(fit * (1 - Math.min(scroll, 1) * 0.22));
    root.position.y = scroll * 1.5;
    far.rotation.y = t * 0.012 + px * 0.05;
    far.position.x += (-px * 0.4 - far.position.x) * k;
    far.position.y += (py * 0.28 + scroll * 0.7 - far.position.y) * k;
  };

  const dispose = () => {
    stage.traverse((o) => {
      const any = o as THREE.Mesh;
      any.geometry?.dispose?.();
      const m = any.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else m?.dispose?.();
    });
    glow.dispose();
  };

  return { stage, update, dispose };
}

function Rig({ lite }: { lite: boolean }) {
  const viewport = useThree((s) => s.viewport);
  const scene = useMemo(() => build(lite), [lite]);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const on = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);
  useEffect(() => () => scene.dispose(), [scene]);

  useFrame((state, delta) => {
    const fit = Math.min(viewport.width, viewport.height) / 7.7;
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    scene.update(state.clock.elapsedTime, Math.min(delta, 0.05), pointer.current.x, pointer.current.y, scroll, fit);
  });

  return <primitive object={scene.stage} />;
}

export default function HeroScene({ active, lite }: { active: boolean; lite: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 40 }}
      dpr={[1, lite ? 1.25 : 1.75]}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      aria-hidden="true"
    >
      <Rig lite={lite} />
    </Canvas>
  );
}
