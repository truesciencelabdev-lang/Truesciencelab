"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useScroll, useSpring } from "framer-motion";

/**
 * Exact 3D TSL Retatrutide 10 mg Vial ported from TSL Retatrutide 3D Vial(1).html.
 * - Uses the full 360° studio label (/assets/brand/tsl-retatrutide-3d-label.jpg)
 *   showing Front, Storage, Details, and Back as it revolves.
 * - Revolves 360° in place around its vertical Y-axis while scrolling.
 * - Micro-vibrates gently at a very slow frequency when idle.
 */
export default function Legal3DVial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.5,
  });
  const scrollRef = useRef(smoothScrollY);

  useEffect(() => {
    scrollRef.current = smoothScrollY;
  }, [smoothScrollY]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 200;
    const height = container.clientHeight || 300;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 2.3, 6.8);
    camera.lookAt(0, 1.92, 0);

    const disposables: Array<{ dispose: () => void }> = [];

    // Painted studio environment reflections (bright ceiling, two soft windows, grey floor)
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 512;
    envCanvas.height = 256;
    const ectx = envCanvas.getContext("2d")!;
    const grad = ectx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#c3ccd3");
    grad.addColorStop(0.42, "#98a2aa");
    grad.addColorStop(0.58, "#78818a");
    grad.addColorStop(1, "#454b52");
    ectx.fillStyle = grad;
    ectx.fillRect(0, 0, 512, 256);
    ectx.fillStyle = "rgba(255,255,255,0.95)";
    ectx.fillRect(56, 34, 92, 118);
    ectx.fillRect(330, 26, 64, 96);
    ectx.fillStyle = "rgba(255,255,255,0.55)";
    ectx.fillRect(196, 52, 40, 84);
    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    scene.environment = envTex;
    disposables.push(envTex);

    // Studio Lights (key, cool fill, rim, subtle ambient)
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(2.2, 9, 5);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xdfe9f2, 0.7);
    fill.position.set(-5, 3.5, 4);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 1.5);
    rim.position.set(-2.5, 6, -5.5);
    scene.add(rim);

    scene.add(new THREE.AmbientLight(0xffffff, 0.25));

    // Procedural micro-textures
    function canvasTexture(
      w: number,
      h: number,
      draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
    ) {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      draw(c.getContext("2d")!, w, h);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      disposables.push(t);
      return t;
    }

    const brushed = canvasTexture(512, 128, (ctx, w, h) => {
      ctx.fillStyle = "#4d4d4d";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) {
        const v = 66 + Math.random() * 38;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(Math.random() * w, 0, 1, h);
      }
    });

    const crimp = canvasTexture(256, 64, (ctx, w, h) => {
      for (let x = 0; x < w; x++) {
        const v = 128 + Math.round(90 * Math.sin((x / w) * Math.PI * 2 * 32));
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, 0, 1, h);
      }
    });

    const grain = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) {
        const v = 100 + Math.random() * 80;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
      }
    });
    grain.repeat.set(3, 3);

    // Pivot around vial center (0, 1.92, 0) so the tilt + idle vibration stay centered
    const pivotGroup = new THREE.Group();
    pivotGroup.position.set(0, 1.92, 0);
    pivotGroup.rotation.z = -0.17; // subtle ~10° header lean
    scene.add(pivotGroup);

    const vial = new THREE.Group();
    vial.position.set(0, -1.92, 0);
    pivotGroup.add(vial);

    function lathe(
      points: Array<[number, number]>,
      material: THREE.Material,
      segments = 72
    ) {
      const pts = points.map((p) => new THREE.Vector2(p[0], p[1]));
      const geo = new THREE.LatheGeometry(pts, segments);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, material);
      vial.add(mesh);
      return mesh;
    }

    // 1. White lyophilized powder cake at base
    const powderMat = new THREE.MeshStandardMaterial({
      color: 0xf6f5f0,
      roughness: 0.96,
      metalness: 0,
      bumpMap: grain,
      bumpScale: 0.6,
      envMapIntensity: 0.35,
    });
    disposables.push(powderMat);
    lathe(
      [
        [0.001, 0.05],
        [0.62, 0.05],
        [0.84, 0.07],
        [0.90, 0.12],
        [0.905, 0.2],
        [0.88, 0.26],
        [0.73, 0.31],
        [0.45, 0.335],
        [0.001, 0.345],
      ],
      powderMat,
      72
    );

    // 2. Glass body
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x71858f,
      metalness: 0,
      roughness: 0.04,
      transparent: true,
      opacity: 0.07,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 0.55,
      specularIntensity: 1.1,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    disposables.push(glassMat);
    const glass = lathe(
      [
        [0.001, 0.035],
        [0.55, 0.035],
        [0.82, 0.045],
        [0.95, 0.085],
        [0.995, 0.16],
        [1.0, 0.3],
        [1.0, 2.56],
        [0.99, 2.64],
        [0.94, 2.72],
        [0.84, 2.79],
        [0.72, 2.84],
        [0.635, 2.88],
        [0.61, 2.92],
        [0.61, 3.12],
      ],
      glassMat,
      72
    );
    glass.renderOrder = 4;

    const innerGeo = new THREE.CylinderGeometry(0.925, 0.925, 2.3, 64, 1, true);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x71858f,
      roughness: 0.25,
      metalness: 0,
      transparent: true,
      opacity: 0.03,
      side: THREE.BackSide,
      depthWrite: false,
    });
    disposables.push(innerGeo, innerMat);
    const innerWall = new THREE.Mesh(innerGeo, innerMat);
    innerWall.position.y = 1.25;
    innerWall.renderOrder = 2;
    vial.add(innerWall);

    // 3. Thick glass base disc
    const baseMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef2f3,
      metalness: 0,
      roughness: 0.12,
      transparent: true,
      opacity: 0.22,
      clearcoat: 1,
      envMapIntensity: 1.3,
      depthWrite: false,
    });
    disposables.push(baseMat);
    const base = lathe(
      [
        [0.001, 0.012],
        [0.67, 0.012],
        [0.89, 0.03],
        [0.975, 0.08],
        [0.99, 0.15],
      ],
      baseMat,
      72
    );
    base.renderOrder = 3;

    // 4. Stopper
    const stopperGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.3, 64);
    const stopperMat = new THREE.MeshStandardMaterial({
      color: 0x565d63,
      roughness: 0.75,
      metalness: 0,
    });
    disposables.push(stopperGeo, stopperMat);
    const stopper = new THREE.Mesh(stopperGeo, stopperMat);
    stopper.position.y = 3.14;
    vial.add(stopper);

    // 5. Full 360° supplied label (/assets/brand/tsl-retatrutide-3d-label.jpg)
    const labelMat = new THREE.MeshStandardMaterial({
      color: 0x11181a,
      roughness: 0.38,
      metalness: 0,
      envMapIntensity: 0.35,
    });
    const labelGeo = new THREE.CylinderGeometry(1.012, 1.012, 2.22, 96, 1, true);
    disposables.push(labelGeo, labelMat);
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.position.y = 1.39;
    label.rotation.y = Math.PI; // center front panel to camera
    vial.add(label);

    const labelImg = new window.Image();
    labelImg.onload = () => {
      const tex = new THREE.Texture(labelImg);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      disposables.push(tex);
      labelMat.map = tex;
      labelMat.color.set(0xffffff);
      labelMat.needsUpdate = true;
    };
    labelImg.src = "/assets/brand/tsl-retatrutide-3d-label.jpg";

    // 6. Darker silver crimped seal ring
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x878e96,
      metalness: 1,
      roughness: 0.34,
      bumpMap: crimp,
      bumpScale: 0.5,
      envMapIntensity: 1.2,
    });
    disposables.push(ringMat);
    lathe(
      [
        [0.61, 2.96],
        [0.72, 2.97],
        [0.755, 3.02],
        [0.76, 3.1],
        [0.76, 3.24],
        [0.745, 3.31],
        [0.7, 3.34],
        [0.61, 3.34],
      ],
      ringMat,
      72
    );

    // 7. Wide brushed-silver flip cap
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xc6c9cd,
      metalness: 1,
      roughness: 1,
      roughnessMap: brushed,
      envMapIntensity: 1.15,
    });
    disposables.push(capMat);
    lathe(
      [
        [0.76, 3.26],
        [0.9, 3.31],
        [0.94, 3.37],
        [0.94, 3.74],
        [0.925, 3.81],
        [0.87, 3.84],
        [0.001, 3.84],
      ],
      capMat,
      72
    );

    let lastScrollVal = scrollRef.current.get();
    let idleBlend = 1;
    let lastChangeTime = performance.now();

    let rafId = 0;
    const renderFrame = (now: number) => {
      const sy = scrollRef.current.get();
      if (Math.abs(sy - lastScrollVal) > 0.25) {
        lastScrollVal = sy;
        lastChangeTime = now;
      }

      const isIdle = now - lastChangeTime > 160;
      idleBlend += ((isIdle ? 1 : 0) - idleBlend) * 0.08;

      // Revolve 360° in place around vertical Y-axis while scrolling (900px = 1 full 360° turn)
      vial.rotation.y = (sy / 900) * Math.PI * 2;

      // Very slow-frequency gentle micro-vibration in place when not scrolling (~5.5s cycle)
      const tSec = now * 0.001;
      pivotGroup.position.x = Math.sin(tSec * 1.15) * 0.04 * idleBlend;
      pivotGroup.position.y = 1.92 + Math.cos(tSec * 0.92) * 0.05 * idleBlend;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full pointer-events-none select-none" />;
}
