import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * An original 3D visual for the "biology as textile" concept: two ribbon-like
 * strands woven around each other like warp threads on a loom, cross-linked by
 * short rungs (an intentional nod to base pairs, restyled as woven ties rather
 * than a literal DNA illustration). Built with raw Three.js — no scene copied
 * from any reference site.
 */
export default function LoomScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // graceful bail if WebGL isn't available
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) {
      setSupported(false);
      return;
    }

    let width = mount.clientWidth;
    let height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ---- lighting: warm rose-gold glow, matching the site's new light palette ----
    scene.add(new THREE.AmbientLight(0xf4f1ee, 1.7));
    const rose = new THREE.PointLight(0xf5836a, 13, 20);
    rose.position.set(-4, 3, 4);
    scene.add(rose);
    const champagne = new THREE.PointLight(0xc97b5a, 11, 20);
    champagne.position.set(4, -2, 4);
    scene.add(champagne);
    const rim = new THREE.PointLight(0xffffff, 3, 20);
    rim.position.set(0, 0, 6);
    scene.add(rim);

    // ---- the two woven strands ----
    const group = new THREE.Group();
    scene.add(group);

    const TURNS = 4.5;
    const HEIGHT = 7.2;
    const RADIUS = 1.15;
    const SEGMENTS = 220;

    function strandPoints(phase: number) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= SEGMENTS; i++) {
        const t = i / SEGMENTS;
        const angle = t * Math.PI * 2 * TURNS + phase;
        const y = (t - 0.5) * HEIGHT;
        pts.push(new THREE.Vector3(Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS));
      }
      return pts;
    }

    function makeStrand(phase: number, color: number) {
      const curve = new THREE.CatmullRomCurve3(strandPoints(phase));
      const geo = new THREE.TubeGeometry(curve, 260, 0.052, 10, false);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.24,
        roughness: 0.62,
        metalness: 0.2,
      });
      return new THREE.Mesh(geo, mat);
    }

    // rose-red + champagne-gold — a "rose gold" dual weave, in place of the
    // earlier fluorescence cyan/emerald, to match the site's new light identity
    const strandA = makeStrand(0, 0xf5836a);
    const strandB = makeStrand(Math.PI, 0xc97b5a);
    group.add(strandA, strandB);

    // cross-links ("woven ties") between the two strands at regular intervals
    const rungMat = new THREE.MeshStandardMaterial({
      color: 0xe8654f,
      emissive: 0xf5836a,
      emissiveIntensity: 0.22,
      roughness: 0.68,
      metalness: 0.12,
      transparent: true,
      opacity: 0.75,
    });
    // a third accent for knot markers — small onyx-black beads, echoing the
    // "black" note in the palette, rendered as polish rather than glow
    const signalMat = new THREE.MeshStandardMaterial({
      color: 0x3a3f45,
      emissive: 0x20252b,
      emissiveIntensity: 0.14,
      roughness: 0.55,
      metalness: 0.25,
      transparent: true,
      opacity: 0.95,
    });
    const RUNGS = 26;
    const knots: THREE.Mesh[] = [];
    for (let i = 0; i < RUNGS; i++) {
      const t = i / (RUNGS - 1);
      const angle = t * Math.PI * 2 * TURNS;
      const y = (t - 0.5) * HEIGHT;
      const p1 = new THREE.Vector3(Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS);
      const p2 = new THREE.Vector3(Math.cos(angle + Math.PI) * RADIUS, y, Math.sin(angle + Math.PI) * RADIUS);
      const dist = p1.distanceTo(p2);
      const rungGeo = new THREE.CylinderGeometry(0.014, 0.014, dist, 6);
      const rung = new THREE.Mesh(rungGeo, rungMat);
      rung.position.copy(p1).lerp(p2, 0.5);
      rung.lookAt(p2);
      rung.rotateX(Math.PI / 2);
      group.add(rung);

      // small knot markers at each tie point — every 6th uses the coral "signal"
      // channel, the rest use the mint channel, echoing a real fluorescence panel
      if (i % 2 === 0) {
        const knotGeo = new THREE.SphereGeometry(0.045, 12, 12);
        const useSignal = i % 6 === 0;
        const knot = new THREE.Mesh(knotGeo, useSignal ? signalMat : rungMat);
        knot.position.copy(p1);
        group.add(knot);
        knots.push(knot);
      }
    }

    // ---- ambient particle field: soft drifting points suggesting cells / signal in solution ----
    const PARTICLE_COUNT = 90;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(PARTICLE_COUNT * 3);
    const particleSeed = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const radius = 2.4 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * HEIGHT * 1.3;
      particlePos[i * 3] = Math.cos(theta) * radius;
      particlePos[i * 3 + 1] = y;
      particlePos[i * 3 + 2] = Math.sin(theta) * radius;
      particleSeed[i] = Math.random() * Math.PI * 2;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));

    // soft round sprite drawn on a small canvas, used as the particle texture —
    // baked in a warm rose-gold tint so it reads clearly against the light background
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const sctx = spriteCanvas.getContext("2d")!;
    const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(245,131,106,0.9)");
    grad.addColorStop(0.4, "rgba(201,123,90,0.4)");
    grad.addColorStop(1, "rgba(201,123,90,0)");
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 64, 64);
    const spriteTex = new THREE.CanvasTexture(spriteCanvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.09,
      map: spriteTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    group.rotation.z = 0.18;

    // ---- interaction: pointer parallax + drag-to-spin ----
    let targetRotY = 0;
    let targetRotX = 0;
    let autoSpeed = reduceMotion ? 0 : 0.0028;
    let dragging = false;
    let lastX = 0;
    let spinVelocity = 0;

    function onPointerMove(e: PointerEvent) {
      const rect = mount!.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = nx * 0.5;
      targetRotX = ny * -0.3;
      if (dragging) {
        spinVelocity = (e.clientX - lastX) * 0.006;
        lastX = e.clientX;
      }
    }
    function onPointerDown(e: PointerEvent) {
      dragging = true;
      lastX = e.clientX;
    }
    function onPointerUp() {
      dragging = false;
    }

    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    let raf = 0;
    let baseRotation = 0;
    let elapsed = 0;
    const strandAMat = strandA.material as THREE.MeshStandardMaterial;
    const strandBMat = strandB.material as THREE.MeshStandardMaterial;
    const baseParticleY = Float32Array.from(particlePos);

    // ---- visibility gating: only spend GPU/CPU on this scene while it's
    // actually on screen and the tab is in the foreground. Without this the
    // render loop (particle updates, material shimmer, a full WebGL draw
    // call) keeps running forever even after scrolling three sections past
    // the hero, which is pure wasted work and a common source of scroll
    // jank elsewhere on the page. ----
    let inView = true;
    let tabVisible = document.visibilityState !== "hidden";
    let loopRunning = false;

    function wantsLoop() {
      if (!inView || !tabVisible) return false;
      return !reduceMotion || dragging || Math.abs(spinVelocity) > 0.0001;
    }

    function kickLoop() {
      if (loopRunning || !wantsLoop()) return;
      loopRunning = true;
      raf = requestAnimationFrame(render);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) kickLoop();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(mount);

    function onVisibilityChange() {
      tabVisible = document.visibilityState !== "hidden";
      if (tabVisible) kickLoop();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    function render(timeMs?: number) {
      const dt = 0.016;
      elapsed += dt;
      baseRotation += autoSpeed + spinVelocity;
      spinVelocity *= 0.92;
      group.rotation.y += (baseRotation + targetRotY - group.rotation.y) * 0.06;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.06;

      // slow "breathing" glow on the two strands — like a live fluorescence read
      const pulse = 0.32 + Math.sin(elapsed * 0.9) * 0.1;
      strandAMat.emissiveIntensity = pulse;
      strandBMat.emissiveIntensity = pulse * 0.95 + 0.04;

      // knot shimmer — a gentle per-marker twinkle, offset by index
      knots.forEach((k, i) => {
        const mat = k.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.35 + Math.sin(elapsed * 1.4 + i * 0.7) * 0.2;
      });

      // ambient particles drift slowly upward and wrap around
      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        let y = baseParticleY[i * 3 + 1] + Math.sin(elapsed * 0.3 + particleSeed[i]) * 0.4 + elapsed * 0.05;
        const range = HEIGHT * 1.3;
        y = ((((y + range / 2) % range) + range) % range) - range / 2;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      particles.rotation.y += 0.0006;

      renderer.render(scene, camera);
      if (wantsLoop()) {
        raf = requestAnimationFrame(render);
      } else {
        loopRunning = false;
      }
      void timeMs;
    }

    // static single frame for reduced-motion (or while off-screen at mount
    // time), otherwise kick off the gated loop
    renderer.render(scene, camera);
    kickLoop();

    function onResize() {
      width = mount!.clientWidth;
      height = mount!.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      if (!loopRunning) renderer.render(scene, camera);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      mount!.removeEventListener("pointermove", onPointerMove);
      mount!.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      particleGeo.dispose();
      particleMat.dispose();
      spriteTex.dispose();
      if (renderer.domElement.parentElement === mount) mount!.removeChild(renderer.domElement);
    };
  }, [reduceMotion]);

  if (!supported) return null;

  return <div ref={mountRef} className="h-full w-full" />;
}
