"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import type { VialLandingFraction } from "./VialBox3DShowcase";

interface VialJourney3DProps {
  progress: MotionValue<number>;
  banner1Ref: React.RefObject<HTMLElement | null>;
  banner2Ref: React.RefObject<HTMLElement | null>;
  boxVisualRef: React.RefObject<HTMLElement | null>;
  vialTargetFracRef?: React.MutableRefObject<{
    v1: VialLandingFraction;
    v2: VialLandingFraction;
  } | null>;
}

interface Real3DVial {
  group: THREE.Group;
  vialHeight: number;
  shadowMat: THREE.MeshBasicMaterial;
  dispose: () => void;
}

/**
 * Generates a subtle tactile forest-teal cardstock texture for the sliding box lid.
 */
function createBoxLidTexture(maxAnisotropy = 16): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 2048;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(2, 2);

  // Clean, even matte forest-teal cardstock matching TSL packaging (no blurry spotlight)
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, "#13302B");
  grad.addColorStop(0.55, "#0F2723");
  grad.addColorStop(1, "#0B1D1A");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle fine paperboard weave (clean, non-blotchy)
  ctx.fillStyle = "rgba(255,255,255,0.012)";
  for (let y = 0; y < 1024; y += 4) {
    ctx.fillRect(0, y, 1024, 1);
  }

  ctx.save();
  ctx.translate(490, 460);
  ctx.beginPath();
  ctx.arc(0, 0, 185, 0, Math.PI * 2);
  ctx.strokeStyle = "#22DFB9";
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.fillStyle = "#F6FAFA";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 112px system-ui, -apple-system, sans-serif";
  ctx.fillText("TSL", 0, -20);

  ctx.font = "600 28px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = "#D4EFEA";
  ctx.fillText("R E S E A R C H", 0, 66);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "rgba(246,250,250,0.92)";
  ctx.textAlign = "right";
  ctx.font = "600 34px system-ui, -apple-system, sans-serif";
  ctx.fillText("2 × 10 mg", 920, 865);
  ctx.fillStyle = "rgba(212,239,234,0.68)";
  ctx.font = "500 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Vials", 920, 906);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

interface VialSharedTextures {
  brushed: THREE.CanvasTexture;
  crimp: THREE.CanvasTexture;
  grain: THREE.CanvasTexture;
}

/**
 * Builds a true 360° solid 3D peptide vial (borosilicate glass LatheGeometry,
 * inner glass wall, thick base disc, lyophilized powder cake, butyl stopper,
 * crimped seal ring, brushed-silver flip cap, and seamless 360° wrap label).
 * Centered at local (0, 0, 0) so compartment seating & rotation are exact.
 */
function buildReal3DVial(
  labelTexUrl: string,
  shared: VialSharedTextures
): Real3DVial {
  const group = new THREE.Group();
  const vialHeight = 3.83;
  const disposables: Array<{ dispose: () => void }> = [];

  // Pivot offset so local (0, 0, 0) is the exact midpoint of the vial (y = 1.92)
  const inner = new THREE.Group();
  inner.position.set(0, -1.92, 0);
  group.add(inner);

  const lathe = (
    points: Array<[number, number]>,
    material: THREE.Material,
    segments = 64
  ) => {
    const pts = points.map((p) => new THREE.Vector2(p[0], p[1]));
    const geo = new THREE.LatheGeometry(pts, segments);
    disposables.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    inner.add(mesh);
    return mesh;
  };

  // 1. White lyophilized powder cake at the base
  const powderMat = new THREE.MeshStandardMaterial({
    color: 0xf6f5f0,
    roughness: 0.96,
    metalness: 0,
    bumpMap: shared.grain,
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
    64
  );

  // 2. Clear borosilicate glass body + inner wall + thick glass base
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x71858f,
    metalness: 0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.09,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 0.7,
    specularIntensity: 1.15,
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
    64
  );
  glass.renderOrder = 4;

  const innerGeo = new THREE.CylinderGeometry(0.925, 0.925, 2.3, 48, 1, true);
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
  inner.add(innerWall);

  const baseMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef2f3,
    metalness: 0,
    roughness: 0.12,
    transparent: true,
    opacity: 0.24,
    clearcoat: 1,
    envMapIntensity: 1.35,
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
    64
  );
  base.renderOrder = 3;

  // 3. Butyl rubber stopper collar
  const stopperGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.3, 48);
  const stopperMat = new THREE.MeshStandardMaterial({
    color: 0x565d63,
    roughness: 0.75,
    metalness: 0,
  });
  disposables.push(stopperGeo, stopperMat);
  const stopper = new THREE.Mesh(stopperGeo, stopperMat);
  stopper.position.y = 3.14;
  inner.add(stopper);

  // 4. Exact 360° supplied label from TSL Retatrutide 3D Vial(1).html
  const labelMat = new THREE.MeshStandardMaterial({
    color: 0x11181a,
    roughness: 0.38,
    metalness: 0,
    envMapIntensity: 0.35,
  });
  const labelGeo = new THREE.CylinderGeometry(1.012, 1.012, 2.22, 64, 1, true);
  disposables.push(labelGeo, labelMat);
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = 1.39;
  labelMesh.rotation.y = Math.PI; // center panel (u = 0.5) faces +Z (up toward camera when seated)
  inner.add(labelMesh);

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
  labelImg.src = labelTexUrl;

  // 5. Crimped silver seal ring
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x878e96,
    metalness: 1,
    roughness: 0.34,
    bumpMap: shared.crimp,
    bumpScale: 0.5,
    envMapIntensity: 1.25,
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
    64
  );

  // 6. Wide brushed-silver flip cap
  const capMat = new THREE.MeshStandardMaterial({
    color: 0xc6c9cd,
    metalness: 1,
    roughness: 1,
    roughnessMap: shared.brushed,
    envMapIntensity: 1.25,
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
    64
  );

  // 7. Grounded soft contact shadow inside the compartment
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext("2d")!;
  const sg = sctx.createRadialGradient(64, 128, 12, 64, 128, 60);
  sg.addColorStop(0, "rgba(0,0,0,0.85)");
  sg.addColorStop(0.6, "rgba(0,0,0,0.35)");
  sg.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 256);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);

  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0,
  });
  const shadowGeo = new THREE.PlaneGeometry(2.15, 3.9);
  disposables.push(shadowGeo, shadowTex, shadowMat);
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.z = -1.01;
  group.add(shadowMesh);

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  return { group, vialHeight, shadowMat, dispose };
}

/**
 * Single unified WebGL scene rendering BOTH the 3D presentation box + sliding lid
 * AND the two true 360° solid 3D vials. Because both share the exact same camera,
 * painted studio reflections, and Z-buffer, both vials land directly inside their
 * 3D compartments and the sliding lid closes physically over them.
 */
export default function VialJourney3D({
  progress,
  banner1Ref,
  banner2Ref,
  boxVisualRef,
}: VialJourney3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<MotionValue<number>>(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    // Painted studio environment reflection (same as TSL Retatrutide 3D Vial)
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

    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 9.5, 7.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdfe9f2, 0.75);
    fillLight.position.set(-5, 3.5, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
    rimLight.position.set(-2.5, 6, -5.5);
    scene.add(rimLight);

    // Shared procedural micro-textures for the 3D vials
    const makeTex = (
      w: number,
      h: number,
      draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
    ) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      draw(c.getContext("2d")!, w, h);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return t;
    };
    const brushed = makeTex(512, 128, (ctx, w, h) => {
      ctx.fillStyle = "#4d4d4d";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) {
        const v = 66 + Math.random() * 38;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(Math.random() * w, 0, 1, h);
      }
    });
    const crimp = makeTex(256, 64, (ctx, w, h) => {
      for (let x = 0; x < w; x++) {
        const v = 128 + Math.round(90 * Math.sin((x / w) * Math.PI * 2 * 32));
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, 0, 1, h);
      }
    });
    const grain = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) {
        const v = 100 + Math.random() * 80;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
      }
    });
    grain.repeat.set(3, 3);

    const boxMat = new THREE.MeshStandardMaterial({
      color: 0x0f2723,
      roughness: 0.90,
      metalness: 0.0,
      envMapIntensity: 0.05,
    });
    const trayMat = new THREE.MeshStandardMaterial({
      color: 0x1a2224,
      roughness: 0.45,
      metalness: 0.02,
      envMapIntensity: 0.10,
    });
    const cavityMat = new THREE.MeshStandardMaterial({
      color: 0x0a0e10,
      roughness: 0.65,
      metalness: 0.02,
      envMapIntensity: 0.05,
    });

    const boxWorldGroup = new THREE.Group();
    boxWorldGroup.rotation.set(0.73, 0.52, 0);
    scene.add(boxWorldGroup);

    const boxGroup = new THREE.Group();
    boxWorldGroup.add(boxGroup);

    const floor = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 2.8), boxMat);
    floor.position.y = -0.52;
    floor.receiveShadow = true;
    boxGroup.add(floor);

    const wallBack = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.04, 0.12), boxMat);
    wallBack.position.set(0, -0.04, -1.34);
    wallBack.castShadow = true;
    wallBack.receiveShadow = true;
    boxGroup.add(wallBack);

    const wallFront = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.04, 0.12), boxMat);
    wallFront.position.set(0, -0.04, 1.34);
    wallFront.castShadow = true;
    wallFront.receiveShadow = true;
    boxGroup.add(wallFront);

    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.04, 2.56), boxMat);
    wallLeft.position.set(-1.64, -0.04, 0);
    wallLeft.castShadow = true;
    wallLeft.receiveShadow = true;
    boxGroup.add(wallLeft);

    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.04, 2.56), boxMat);
    wallRight.position.set(1.64, -0.04, 0);
    wallRight.castShadow = true;
    wallRight.receiveShadow = true;
    boxGroup.add(wallRight);

    const tray = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.32, 2.52), trayMat);
    tray.position.y = -0.3;
    tray.receiveShadow = true;
    boxGroup.add(tray);

    // Molded dark compartments (`cradle1` left, `cradle2` right): 1.12 wide x 2.20 deep, top at y = -0.08
    const cradle1 = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 2.2), cavityMat);
    cradle1.position.set(-0.72, -0.12, 0);
    cradle1.receiveShadow = true;
    boxGroup.add(cradle1);

    const cradle2 = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 2.2), cavityMat);
    cradle2.position.set(0.72, -0.12, 0);
    cradle2.receiveShadow = true;
    boxGroup.add(cradle2);

    // Exact 3D compartment landing anchors:
    // With vial radius scale = 0.285 (bottom sits at y - 0.285), y = -0.08 + 0.285 = 0.205
    // places the bottom flush on the -0.08 cradle floor and the top at 0.49 (under the 0.51 lid).
    const COMPARTMENT_R_SCALE = 0.285;
    const COMPARTMENT_L_SCALE = 0.38;
    const compartment1 = new THREE.Object3D();
    compartment1.position.set(-0.72, 0.205, 0);
    compartment1.rotation.x = -Math.PI / 2;
    boxWorldGroup.add(compartment1);

    const compartment2 = new THREE.Object3D();
    compartment2.position.set(0.72, 0.205, 0);
    compartment2.rotation.x = -Math.PI / 2;
    boxWorldGroup.add(compartment2);

    // Sliding 3D Forest-Teal Box Lid (true matte finish — zero milky specular glare)
    const lidTex = createBoxLidTexture(renderer.capabilities.getMaxAnisotropy());
    const lidTopMat = new THREE.MeshStandardMaterial({
      map: lidTex,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.04,
    });
    const lidGroup = new THREE.Group();
    boxWorldGroup.add(lidGroup);

    const lidTop = new THREE.Mesh(
      new THREE.BoxGeometry(3.56, 0.1, 2.94),
      [boxMat, boxMat, lidTopMat, boxMat, boxMat, boxMat]
    );
    lidTop.position.y = 0.56;
    lidTop.castShadow = true;
    lidTop.receiveShadow = true;
    lidGroup.add(lidTop);

    const lidSkirtFront = new THREE.Mesh(new THREE.BoxGeometry(3.56, 0.34, 0.08), boxMat);
    lidSkirtFront.position.set(0, 0.38, 1.43);
    lidGroup.add(lidSkirtFront);

    const lidSkirtBack = new THREE.Mesh(new THREE.BoxGeometry(3.56, 0.34, 0.08), boxMat);
    lidSkirtBack.position.set(0, 0.38, -1.43);
    lidGroup.add(lidSkirtBack);

    const lidSkirtLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 2.78), boxMat);
    lidSkirtLeft.position.set(-1.74, 0.38, 0);
    lidGroup.add(lidSkirtLeft);

    const lidSkirtRight = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 2.78), boxMat);
    lidSkirtRight.position.set(1.74, 0.38, 0);
    lidGroup.add(lidSkirtRight);

    // Crisp subtle edge highlights on box walls & lid so corners read sharply
    const edgeLineMat = new THREE.LineBasicMaterial({
      color: 0x26544c,
      transparent: true,
      opacity: 0.45,
    });
    const lidEdgeLines = new THREE.LineSegments(new THREE.EdgesGeometry(lidTop.geometry), edgeLineMat);
    lidEdgeLines.position.copy(lidTop.position);
    lidGroup.add(lidEdgeLines);

    // Soft grounded studio contact shadow under box base (replaces harsh CGI rectangular shadows)
    const baseShadowTex = makeTex(256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 18, w / 2, h / 2, w / 2);
      g.addColorStop(0, "rgba(7, 16, 15, 0.34)");
      g.addColorStop(0.55, "rgba(7, 16, 15, 0.14)");
      g.addColorStop(1, "rgba(7, 16, 15, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    baseShadowTex.wrapS = baseShadowTex.wrapT = THREE.ClampToEdgeWrapping;
    const baseShadowMat = new THREE.MeshBasicMaterial({
      map: baseShadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.4), baseShadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(-0.25, -0.61, 0.1);
    boxWorldGroup.add(shadowPlane);

    // Same two exact 3D Retatrutide vials from TSL Retatrutide 3D Vial(1).html
    const vial1 = buildReal3DVial("/assets/brand/tsl-retatrutide-3d-label.jpg", {
      brushed,
      crimp,
      grain,
    });
    const vial2 = buildReal3DVial("/assets/brand/tsl-retatrutide-3d-label.jpg", {
      brushed,
      crimp,
      grain,
    });
    scene.add(vial1.group);
    scene.add(vial2.group);

    const ndc = new THREE.Vector3();
    const rayDir = new THREE.Vector3();
    const screenToWorld = (px: number, py: number, targetZ: number, out: THREE.Vector3) => {
      ndc.set((px / width) * 2 - 1, -(py / height) * 2 + 1, 0.5);
      ndc.unproject(camera);
      rayDir.copy(ndc).sub(camera.position).normalize();
      const dist = (targetZ - camera.position.z) / rayDir.z;
      return out.copy(camera.position).addScaledVector(rayDir, dist);
    };

    const _pA = new THREE.Vector3();
    const _pB = new THREE.Vector3();
    const getPxPerUnitAtZ = (z: number) => {
      screenToWorld(width * 0.5, height * 0.5, z, _pA);
      screenToWorld(width * 0.5 + 100, height * 0.5, z, _pB);
      return 100 / _pA.distanceTo(_pB);
    };
    let pxPerUnit = getPxPerUnitAtZ(0);

    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const s = clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return s * s * (3 - 2 * s);
    };

    const _boxPos = new THREE.Vector3();
    const _startPos1 = new THREE.Vector3();
    const _startPos2 = new THREE.Vector3();
    const _endPos1 = new THREE.Vector3();
    const _endPos2 = new THREE.Vector3();
    const _endQuat1 = new THREE.Quaternion();
    const _endQuat2 = new THREE.Quaternion();
    const _startQuat1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, 0.14, 0.08));
    const _startQuat2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, -0.14, -0.08));

    let lastBp = -1;
    let lastB1Y = -99999;
    let lastBoxY = -99999;
    let needsRender = true;
    let frameCount = 0;

    // Pre-compile WebGL shaders on idle right after mount so scrolling into
    // "Shop by pathway" never stalls the main thread with first-frame compilation.
    const warmupTimer = window.setTimeout(() => {
      renderer.compile(scene, camera);
      needsRender = true;
    }, 120);

    let rafId = 0;
    const renderFrame = () => {
      frameCount++;
      const b1 = banner1Ref.current?.getBoundingClientRect();
      const b2 = banner2Ref.current?.getBoundingClientRect();
      const boxRect = boxVisualRef.current?.getBoundingClientRect();

      if (!b1 || !b2 || !boxRect || boxRect.width <= 0) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const anyVisible =
        (b1.bottom > -160 && b1.top < height + 160) ||
        (boxRect.bottom > -160 && boxRect.top < height + 160);

      renderer.domElement.style.visibility = anyVisible ? "visible" : "hidden";
      if (!anyVisible) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const bp =
        width < 1024
          ? clamp((height * 0.88 - boxRect.top) / (height * 0.72), 0, 1)
          : progressRef.current.get();

      if (
        !needsRender &&
        frameCount > 30 &&
        Math.abs(bp - lastBp) < 0.0002 &&
        Math.abs(b1.top - lastB1Y) < 0.25 &&
        Math.abs(boxRect.top - lastBoxY) < 0.25
      ) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      needsRender = false;
      lastBp = bp;
      lastB1Y = b1.top;
      lastBoxY = boxRect.top;

      const boxScale = clamp(
        boxRect.width / ((width < 640 ? 4.9 : 4.4) * pxPerUnit),
        0.48,
        1.12
      );
      boxWorldGroup.scale.setScalar(boxScale);
      screenToWorld(
        boxRect.left + boxRect.width * 0.5,
        boxRect.top + boxRect.height * 0.52,
        0,
        _boxPos
      );
      boxWorldGroup.position.copy(_boxPos);

      const lidT = smoothstep(0.42, 0.84, bp);
      lidGroup.position.z = THREE.MathUtils.lerp(-2.95, 0, lidT);
      lidGroup.position.y = 0;

      boxWorldGroup.updateMatrixWorld(true);
      compartment1.getWorldPosition(_endPos1);
      compartment1.getWorldQuaternion(_endQuat1);
      compartment2.getWorldPosition(_endPos2);
      compartment2.getWorldQuaternion(_endQuat2);

      screenToWorld(b1.left + b1.width * 0.5, b1.top + b1.height * 0.5, 0.5, _startPos1);
      screenToWorld(b2.left + b2.width * 0.5, b2.top + b2.height * 0.5, 0.5, _startPos2);

      // Banner scale keeps true 1:2.27 vial proportions upright in the dark navy card
      const startHScale = clamp(
        Math.max(b1.height, 96) / pxPerUnit / vial1.vialHeight,
        0.24,
        0.48
      );
      const startRScale = startHScale * 0.82;

      const endRScale = boxScale * COMPARTMENT_R_SCALE;
      const endHScale = boxScale * COMPARTMENT_L_SCALE;

      const rawFlight = clamp(bp / 0.28, 0, 1);
      const t1 = smoothstep(0, 0.92, rawFlight);
      const t2 = smoothstep(0.08, 1.0, rawFlight);

      // Vial 1 (BPC-157 10 mg)
      const arc1 = Math.sin(Math.PI * t1) * 1.15;
      vial1.group.position.lerpVectors(_startPos1, _endPos1, t1);
      vial1.group.position.z += arc1;
      vial1.group.quaternion.slerpQuaternions(_startQuat1, _endQuat1, t1);
      vial1.group.scale.set(
        lerp(startRScale, endRScale, t1),
        lerp(startHScale, endHScale, t1),
        lerp(startRScale, endRScale, t1)
      );
      vial1.shadowMat.opacity = smoothstep(0.65, 1.0, t1) * 0.85;

      // Vial 2 (GLOW 10 mg)
      const arc2 = Math.sin(Math.PI * t2) * 1.25;
      vial2.group.position.lerpVectors(_startPos2, _endPos2, t2);
      vial2.group.position.z += arc2;
      vial2.group.quaternion.slerpQuaternions(_startQuat2, _endQuat2, t2);
      vial2.group.scale.set(
        lerp(startRScale, endRScale, t2),
        lerp(startHScale, endHScale, t2),
        lerp(startRScale, endRScale, t2)
      );
      vial2.shadowMat.opacity = smoothstep(0.65, 1.0, t2) * 0.85;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      pxPerUnit = getPxPerUnitAtZ(0);
      needsRender = true;
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.clearTimeout(warmupTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      vial1.dispose();
      vial2.dispose();
      brushed.dispose();
      crimp.dispose();
      grain.dispose();
      envTex.dispose();
      lidTex.dispose();
      lidTopMat.dispose();
      edgeLineMat.dispose();
      baseShadowTex.dispose();
      baseShadowMat.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      boxMat.dispose();
      trayMat.dispose();
      cavityMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [banner1Ref, banner2Ref, boxVisualRef]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-30 pointer-events-none"
      aria-hidden="true"
    />
  );
}
