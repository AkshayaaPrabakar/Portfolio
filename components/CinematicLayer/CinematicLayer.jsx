"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * CinematicLayer
 * A transparent, GPU-friendly floating bokeh field rendered with Three.js.
 * - Warm orange + white glowing particles with additive blending
 * - Soft, dreamy depth via a radial-gradient sprite texture
 * - Slow sine-wave drift + gentle mouse parallax on the camera
 * - Fully disposed on unmount; pauses rendering when offscreen / tab hidden
 */
export default function CinematicLayer({ className }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- Renderer -----------------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    const DPR = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(DPR);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ---- Scene & camera -----------------------------------------------------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 26;

    // ---- Soft circular bokeh sprite (generated, no asset) -------------------
    const makeSprite = () => {
      const size = 128;
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const ctx = c.getContext("2d");
      const g = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      g.addColorStop(0.0, "rgba(255,255,255,1)");
      g.addColorStop(0.25, "rgba(255,230,205,0.85)");
      g.addColorStop(0.55, "rgba(255,150,80,0.35)");
      g.addColorStop(1.0, "rgba(255,120,50,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };
    const sprite = makeSprite();

    // ---- Particle field -----------------------------------------------------
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const COUNT = isMobile ? 120 : 260;

    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const scales = new Float32Array(COUNT);
    // per-particle drift params (kept on CPU, cheap for this count)
    const phase = new Float32Array(COUNT);
    const speed = new Float32Array(COUNT);
    const ampX = new Float32Array(COUNT);
    const ampY = new Float32Array(COUNT);
    const baseX = new Float32Array(COUNT);
    const baseY = new Float32Array(COUNT);
    const baseZ = new Float32Array(COUNT);

    const warm = new THREE.Color(0xff7a2f);
    const warmSoft = new THREE.Color(0xffcaa0);
    const white = new THREE.Color(0xffffff);
    const blue = new THREE.Color(0x6fb0ff);

    // deterministic-ish spread without Math.random dependency on first frame
    for (let i = 0; i < COUNT; i++) {
      const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const rx = x - Math.floor(x);
      const y = (Math.sin(i * 78.233) * 12543.1234) % 1;
      const ry = y - Math.floor(y);
      const z = (Math.sin(i * 39.425) * 9123.77) % 1;
      const rz = z - Math.floor(z);

      const px = (rx - 0.5) * 64;
      const py = (ry - 0.5) * 40;
      const pz = (rz - 0.5) * 38 - 6;

      baseX[i] = px;
      baseY[i] = py;
      baseZ[i] = pz;
      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;

      // colour mix: mostly warm, a few whites, rare soft-blue monitor glow
      let col;
      const pick = (rx + ry) % 1;
      if (pick > 0.82) col = white;
      else if (pick > 0.74) col = blue.clone().lerp(white, 0.4);
      else col = warm.clone().lerp(warmSoft, ry);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      scales[i] = 0.5 + rz * 2.6;
      phase[i] = rx * Math.PI * 2;
      speed[i] = 0.06 + ry * 0.14;
      ampX[i] = 0.6 + rz * 2.2;
      ampY[i] = 0.6 + rx * 2.0;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    // Custom shader so particle size respects perspective + per-point scale,
    // and so we get soft, depth-faded additive bokeh.
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTexture: { value: sprite },
        uSize: { value: 46 * DPR },
        uOpacity: { value: 0.0 }, // fades in
      },
      vertexShader: /* glsl */ `
        attribute float aScale;
        varying vec3 vColor;
        uniform float uSize;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * aScale * (1.0 / -mv.z);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uTexture;
        uniform float uOpacity;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          gl_FragColor = vec4(vColor, 1.0) * tex.a * uOpacity;
        }
      `,
    });
    material.vertexColors = true;

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // A faint warm fog plane far behind for atmosphere depth
    const fogTex = makeSprite();
    const fogMat = new THREE.SpriteMaterial({
      map: fogTex,
      color: 0xff8a45,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const fog = new THREE.Sprite(fogMat);
    fog.scale.set(90, 70, 1);
    fog.position.set(6, -4, -30);
    scene.add(fog);

    // ---- Resize -------------------------------------------------------------
    const resize = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ---- Mouse parallax -----------------------------------------------------
    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const onPointer = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.x = nx;
      target.y = ny;
    };
    const onOrient = (e) => {
      if (e.gamma == null || e.beta == null) return;
      target.x = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
      target.y = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("deviceorientation", onOrient, { passive: true });

    // ---- Visibility / offscreen gating -------------------------------------
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(mount);

    // ---- Animation loop -----------------------------------------------------
    const clock = new THREE.Clock();
    let raf = 0;
    let opacity = 0;
    const posAttr = geometry.getAttribute("position");

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;

      const t = clock.getElapsedTime();
      const dt = Math.min(clock.getDelta(), 0.05);

      // fade in
      if (opacity < 1) {
        opacity = Math.min(1, opacity + dt * 0.4);
        material.uniforms.uOpacity.value = opacity * 0.95;
        fogMat.opacity = opacity * 0.5;
      }

      // slow sine-wave drift
      if (!prefersReduced) {
        for (let i = 0; i < COUNT; i++) {
          const s = t * speed[i] + phase[i];
          posAttr.array[i * 3] = baseX[i] + Math.sin(s) * ampX[i];
          posAttr.array[i * 3 + 1] =
            baseY[i] + Math.cos(s * 0.85) * ampY[i];
          posAttr.array[i * 3 + 2] =
            baseZ[i] + Math.sin(s * 0.5) * 1.4;
        }
        posAttr.needsUpdate = true;
      }

      // eased mouse parallax on camera
      eased.x += (target.x - eased.x) * 0.035;
      eased.y += (target.y - eased.y) * 0.035;
      camera.position.x = eased.x * 3.2;
      camera.position.y = -eased.y * 2.2;
      camera.rotation.z = eased.x * 0.01;
      camera.lookAt(0, 0, 0);

      points.rotation.z = Math.sin(t * 0.03) * 0.04;

      renderer.render(scene, camera);
    };
    tick();

    // ---- Cleanup ------------------------------------------------------------
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onOrient);
      geometry.dispose();
      material.dispose();
      sprite.dispose();
      fogTex.dispose();
      fogMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
