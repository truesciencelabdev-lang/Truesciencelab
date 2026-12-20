"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface TrlVial3DProps {
  compoundName?: string;
  dosage?: string;
  accentColor?: string;
  /** Scroll progress 0..1 or pixel offset driving smooth Y-axis spin & subtle lean */
  scrollProgress?: number;
  /** Pointer parallax normalized [-1..1] */
  pointerX?: number;
  pointerY?: number;
  /** Base Z-axis tilt in radians */
  baseTiltZ?: number;
  /** Base Y-axis rotation in radians */
  baseSpinY?: number;
  /** Enable click-and-drag manual orbit (for PDP 3D view) */
  interactive?: boolean;
  className?: string;
}

function buildLabelCanvas(
  compoundName: string,
  dosage: string,
  accentColor: string
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // Matte obsidian label stock
  const bgGrad = ctx.createLinearGradient(0, 0, 1024, 512);
  bgGrad.addColorStop(0, "#121518");
  bgGrad.addColorStop(0.5, "#171B20");
  bgGrad.addColorStop(1, "#101316");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle top & bottom matte edge sheen
  ctx.fillStyle = "rgba(255,255,255,0.035)";
  ctx.fillRect(0, 0, 1024, 6);
  ctx.fillRect(0, 506, 1024, 6);

  // Subtle micro-dot wave texture on right side (matching TRL vial label)
  ctx.fillStyle = accentColor;
  for (let i = 0; i < 160; i++) {
    const px = 640 + ((i * 37) % 340);
    const wave = Math.sin((px - 640) * 0.02) * 52;
    const py = 330 + wave + (((i * 53) % 70) - 35);
    const alpha = Math.max(0.06, 0.36 - Math.abs(py - (330 + wave)) * 0.006);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(px, py, (i % 3) + 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Front face centered at x = 512
  const cx = 512;

  // Circular True Science Lab emblem
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, 128, 62, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.font = "700 44px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("TRL", cx, 134);

  ctx.fillStyle = "#E2E8F0";
  ctx.font = "600 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("R E S E A R C H", cx, 158);

  // Compound Name
  const upperName = compoundName.toUpperCase();
  const nameSize = upperName.length > 14 ? 38 : upperName.length > 10 ? 44 : 50;
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 ${nameSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
  ctx.fillText(upperName, cx, 268);

  // Dosage pill
  const pillW = 190;
  const pillH = 50;
  const pillX = cx - pillW / 2;
  const pillY = 294;
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 25);
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(dosage, cx, pillY + 35);

  // Accent bar + Research Use Only
  ctx.fillStyle = accentColor;
  ctx.fillRect(cx - 56, 378, 112, 4);

  ctx.fillStyle = "#CBD5E1";
  ctx.font = "500 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("Research Use Only", cx, 428);

  // Back side subtle lot / purity micro-specs (visible as vial rotates in 3D!)
  ctx.fillStyle = "#94A3B8";
  ctx.font = "600 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("≥99.0% RP-HPLC  ·  ESI-MS", 145, 238);
  ctx.fillText("LYOPHILIZED  ·  -20°C", 145, 268);
  ctx.fillText("TYPE-1 BOROSILICATE", 880, 252);

  return canvas;
}

export default function TrlVial3D({
  compoundName = "RETATRUTIDE",
  dosage = "10 mg",
  accentColor = "#2EE6B8",
  scrollProgress = 0,
  pointerX = 0,
  pointerY = 0,
  baseTiltZ = -0.22,
  baseSpinY = -0.28,
  interactive = false,
  className = "",
}: TrlVial3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    scrollProgress,
    pointerX,
    pointerY,
    dragSpinY: 0,
    dragTiltX: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
  });

  stateRef.current.scrollProgress = scrollProgress;
  stateRef.current.pointerX = pointerX;
  stateRef.current.pointerY = pointerY;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(120, container.clientWidth);
    const height = Math.max(180, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
    camera.position.set(0, 0.08, 6.2);

    // Studio RoomEnvironment reflections (creates realistic glass & brushed aluminum highlights)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbe5fc, 0.85);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.AmbientLight(0xf8fafc, 0.45);
    scene.add(fillLight);

    // Vial Group
    const vial = new THREE.Group();
    scene.add(vial);

    // 1. Borosilicate Glass Body (Lathe profile matching 10mL serum vial)
    const glassPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.25),
      new THREE.Vector2(0.62, -1.25),
      new THREE.Vector2(0.76, -1.20),
      new THREE.Vector2(0.82, -1.08),
      new THREE.Vector2(0.82, 0.42),
      new THREE.Vector2(0.78, 0.56),
      new THREE.Vector2(0.56, 0.72),
      new THREE.Vector2(0.49, 0.82),
      new THREE.Vector2(0.49, 1.02),
      new THREE.Vector2(0.56, 1.06),
      new THREE.Vector2(0.56, 1.15),
      new THREE.Vector2(0.44, 1.15),
    ];
    const glassGeo = new THREE.LatheGeometry(glassPoints, 64);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f5fbfa"),
      metalness: 0.0,
      roughness: 0.06,
      transmission: 0.9,
      ior: 1.47,
      thickness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.25,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    vial.add(glassMesh);

    // 2. Lyophilized White Powder Cake inside base
    const cakeGeo = new THREE.CylinderGeometry(0.72, 0.70, 0.36, 48);
    const cakeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f6f7f9"),
      roughness: 0.88,
      metalness: 0.02,
    });
    const cakeMesh = new THREE.Mesh(cakeGeo, cakeMat);
    cakeMesh.position.y = -0.96;
    vial.add(cakeMesh);

    // 3. Matte True Science Lab Label Wrap
    const labelCanvas = buildLabelCanvas(compoundName, dosage, accentColor);
    const labelTex = new THREE.CanvasTexture(labelCanvas);
    labelTex.colorSpace = THREE.SRGBColorSpace;
    labelTex.anisotropy = 8;
    const labelGeo = new THREE.CylinderGeometry(0.826, 0.826, 1.34, 64, 1, true);
    const labelMat = new THREE.MeshStandardMaterial({
      map: labelTex,
      roughness: 0.62,
      metalness: 0.05,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.34;
    labelMesh.rotation.y = -Math.PI / 2;
    vial.add(labelMesh);

    // 4. Brushed Aluminum 2-Tier Crimp Cap
    const capLowerGeo = new THREE.CylinderGeometry(0.66, 0.65, 0.34, 64);
    const capMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#d5dae0"),
      metalness: 0.9,
      roughness: 0.26,
      envMapIntensity: 1.15,
    });
    const capLower = new THREE.Mesh(capLowerGeo, capMat);
    capLower.position.y = 0.98;
    vial.add(capLower);

    const capUpperPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 1.48),
      new THREE.Vector2(0.68, 1.48),
      new THREE.Vector2(0.75, 1.44),
      new THREE.Vector2(0.76, 1.15),
      new THREE.Vector2(0.66, 1.12),
      new THREE.Vector2(0.0, 1.12),
    ];
    const capUpperGeo = new THREE.LatheGeometry(capUpperPoints, 64);
    const capUpper = new THREE.Mesh(capUpperGeo, capMat);
    vial.add(capUpper);

    // Center vertically
    vial.position.y = -0.08;

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(120, container.clientWidth);
      const h = Math.max(180, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    const clock = new THREE.Clock();
    let currentRotY = baseSpinY;
    let currentRotX = 0.08;
    let currentRotZ = baseTiltZ;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = stateRef.current;

      const idleFloat = prefersReduced ? 0 : Math.sin(t * 1.15) * 0.045;
      const idleSway = prefersReduced ? 0 : Math.sin(t * 0.85) * 0.05;

      const targetY =
        baseSpinY +
        s.scrollProgress * Math.PI * 1.35 +
        s.pointerX * 0.24 +
        s.dragSpinY +
        idleSway;
      const targetX = 0.08 + s.pointerY * 0.12 + s.dragTiltX;
      const targetZ = baseTiltZ + s.pointerX * 0.04;

      currentRotY += (targetY - currentRotY) * 0.08;
      currentRotX += (targetX - currentRotX) * 0.08;
      currentRotZ += (targetZ - currentRotZ) * 0.08;

      vial.rotation.set(currentRotX, currentRotY, currentRotZ);
      vial.position.y = -0.08 + idleFloat;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      labelTex.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      cakeGeo.dispose();
      cakeMat.dispose();
      labelGeo.dispose();
      labelMat.dispose();
      capLowerGeo.dispose();
      capUpperGeo.dispose();
      capMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [compoundName, dosage, accentColor, baseTiltZ, baseSpinY]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!interactive) return;
    stateRef.current.isDragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!interactive || !stateRef.current.isDragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.dragSpinY += dx * 0.01;
    stateRef.current.dragTiltX = Math.max(-0.45, Math.min(0.45, stateRef.current.dragTiltX + dy * 0.006));
  };

  const handlePointerUp = () => {
    stateRef.current.isDragging = false;
  };

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src="/assets/brand/tsl-hero-retatrutide-cutout.png"
          alt={`${compoundName} ${dosage}`}
          className="w-3/4 h-auto object-contain drop-shadow-xl"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`select-none ${interactive ? "cursor-grab active:cursor-grabbing touch-none" : "pointer-events-none"} ${className}`}
      aria-label={interactive ? `Interactive 3D ${compoundName} ${dosage} vial` : undefined}
    />
  );
}
