"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { MotionValue } from "framer-motion";

interface UnifiedVialBoxSceneProps {
  handoffContainerRef: React.RefObject<HTMLDivElement | null>;
  bannerSlotRef: React.RefObject<HTMLDivElement | null>;
  boxSlotRef: React.RefObject<HTMLDivElement | null>;
  boxProgress: MotionValue<number>;
}

/**
 * Generates a subtle tactile forest-teal cardstock texture for the sliding box lid.
 */
function createBoxLidTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(360, 300, 60, 512, 512, 760);
  grad.addColorStop(0, "#1C4940");
  grad.addColorStop(0.55, "#102E28");
  grad.addColorStop(1, "#091B17");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.018)" : "rgba(0,0,0,0.03)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Teal ring emblem
  ctx.save();
  ctx.translate(490, 460);
  ctx.beginPath();
  ctx.arc(0, 0, 185, 0, Math.PI * 2);
  ctx.strokeStyle = "#2EE6B8";
  ctx.lineWidth = 10;
  ctx.shadowColor = "rgba(46, 230, 184, 0.35)";
  ctx.shadowBlur = 18;
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#F4FBF9";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 112px Inter, system-ui, sans-serif";
  ctx.fillText("TSL", 0, -20);

  ctx.font = "600 28px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#D4F2EB";
  ctx.fillText("R E S E A R C H", 0, 66);
  ctx.restore();

  // Bottom-right spec label
  ctx.save();
  ctx.fillStyle = "rgba(244,251,249,0.88)";
  ctx.textAlign = "right";
  ctx.font = "600 32px Inter, system-ui, sans-serif";
  ctx.fillText("2 × 10 mg", 940, 860);
  ctx.fillStyle = "rgba(212,242,235,0.72)";
  ctx.font = "500 26px Inter, system-ui, sans-serif";
  ctx.fillText("Vials", 940, 898);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Builds a crisp, true-color 3D curved vial using the exact TSL studio cutout texture.
 */
function buildMatchingVial(
  imageUrl: string,
  aspectRatio: number,
  loader: THREE.TextureLoader
) {
  const group = new THREE.Group();

  const vialHeight = 2.08;
  const vialWidth = vialHeight * aspectRatio;

  const tex = loader.load(imageUrl);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const thetaLength = 1.05;
  const radius = vialWidth / thetaLength;
  const geo = new THREE.CylinderGeometry(
    radius,
    radius,
    vialHeight,
    36,
    1,
    true,
    -thetaLength / 2,
    thetaLength
  );
  geo.translate(0, 0, -radius * Math.cos(thetaLength / 2));

  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    alphaTest: 0.05,
    toneMapped: false,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.z = 0.03;
  group.add(mesh);

  // Soft grounded contact shadow underneath the vial (fades in as it enters the box)
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext("2d")!;
  const sg = sctx.createRadialGradient(64, 128, 12, 64, 128, 60);
  sg.addColorStop(0, "rgba(0,0,0,0.82)");
  sg.addColorStop(0.6, "rgba(0,0,0,0.35)");
  sg.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 256);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);

  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.0,
  });
  const shadowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(vialWidth * 1.12, vialHeight * 1.04),
    shadowMat
  );
  shadowMesh.position.z = -0.02;
  group.add(shadowMesh);

  return { group, tex, mat, shadowTex, shadowMat };
}

/**
 * Projects a screen-space viewport coordinate (px) onto a world-space plane z = targetZ
 * using an orthographic-feeling PerspectiveCamera looking straight along -Z.
 */
function screenToWorldAtZ(
  pxX: number,
  pxY: number,
  vw: number,
  vh: number,
  camera: THREE.PerspectiveCamera,
  targetZ: number,
  out: THREE.Vector3
) {
  const ndcX = (pxX / vw) * 2 - 1;
  const ndcY = -(pxY / vh) * 2 + 1;
  const ray = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera).sub(camera.position).normalize();
  const dist = (targetZ - camera.position.z) / ray.z;
  out.copy(camera.position).addScaledVector(ray, dist);
  return out;
}

/**
 * Single unified WebGL scene containing BOTH the forest-teal box + sliding lid
 * AND the exact single pair of BPC-157 & GLOW 3D vials.
 * Zero swap, zero handoff, zero "two takes" — one continuous 3D object from banner to sealed box.
 */
export default function UnifiedVialBoxScene({
  bannerSlotRef,
  boxSlotRef,
  boxProgress,
}: UnifiedVialBoxSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const boxProgressRef = useRef<number>(boxProgress.get());

  useEffect(() => {
    const unsub = boxProgress.on("change", (v) => {
      boxProgressRef.current = v;
    });
    return () => unsub();
  }, [boxProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let vw = container.clientWidth || window.innerWidth;
    let vh = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    // Camera looks straight down -Z so screen-aligned DOM anchors line up seamlessly
    const camera = new THREE.PerspectiveCamera(34, vw / vh, 0.1, 100);
    camera.position.set(0, 0, 14);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(vw, vh);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffdf8, 2.2);
    keyLight.position.set(4.5, 9.5, 8.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const tealRim = new THREE.DirectionalLight(0x2ee6b8, 0.9);
    tealRim.position.set(-5.5, 4.0, -3.5);
    scene.add(tealRim);

    const boxMat = new THREE.MeshStandardMaterial({
      color: 0x0d2621,
      roughness: 0.72,
      metalness: 0.06,
      envMapIntensity: 0.35,
    });
    const trayMat = new THREE.MeshPhysicalMaterial({
      color: 0x16201e,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.75,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.5,
    });
    const cavityMat = new THREE.MeshStandardMaterial({
      color: 0x070d0c,
      roughness: 0.45,
      metalness: 0.08,
      envMapIntensity: 0.2,
    });

    // Box world group — positioned cleanly over `boxSlotRef` on every frame
    const boxWorldGroup = new THREE.Group();
    scene.add(boxWorldGroup);

    // Base tilt matches the original elevated 3/4 camera angle (+0.52 yaw, +0.74 pitch)
    const BASE_YAW = 0.52;
    const BASE_PITCH = 0.74;
    let targetYawOffset = 0;
    let targetPitchOffset = 0;
    let currentYawOffset = 0;
    let currentPitchOffset = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYawOffset += dx * 0.008;
      targetPitchOffset = Math.max(-0.5, Math.min(0.6, targetPitchOffset + dy * 0.006));
    };
    const onPointerUp = () => {
      dragging = false;
    };

    const slotEl = boxSlotRef.current;
    if (slotEl) {
      slotEl.style.cursor = "grab";
      slotEl.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    }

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

    const cradle1 = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 2.2), cavityMat);
    cradle1.position.set(-0.72, -0.12, 0);
    cradle1.receiveShadow = true;
    boxGroup.add(cradle1);

    const cradle2 = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 2.2), cavityMat);
    cradle2.position.set(0.72, -0.12, 0);
    cradle2.receiveShadow = true;
    boxGroup.add(cradle2);

    // Invisible anchor objects inside the box cradles (give exact world position & orientation for landing!)
    const cradleAnchor1 = new THREE.Object3D();
    cradleAnchor1.position.set(-0.72, 0.05, 0.04);
    cradleAnchor1.rotation.x = -Math.PI / 2;
    boxWorldGroup.add(cradleAnchor1);

    const cradleAnchor2 = new THREE.Object3D();
    cradleAnchor2.position.set(0.72, 0.05, 0.04);
    cradleAnchor2.rotation.x = -Math.PI / 2;
    boxWorldGroup.add(cradleAnchor2);

    // Sliding 3D Forest-Teal Box Lid
    const lidTex = createBoxLidTexture();
    const lidTopMat = new THREE.MeshStandardMaterial({
      map: lidTex,
      roughness: 0.58,
      metalness: 0.08,
      envMapIntensity: 0.4,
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

    // Soft grounded shadow plane underneath the box
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 9),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.61;
    shadowPlane.receiveShadow = true;
    boxWorldGroup.add(shadowPlane);

    // SINGLE PAIR OF 3D VIALS — never duplicated, never swapped, never disappears!
    const loader = new THREE.TextureLoader();
    const vial1 = buildMatchingVial("/assets/brand/tsl-bpc157-cutout.png", 377 / 855, loader);
    scene.add(vial1.group);

    const vial2 = buildMatchingVial("/assets/brand/tsl-glow-cutout.png", 397 / 899, loader);
    scene.add(vial2.group);

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };
    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

    // Reusable scratch vectors/quaternions (zero GC during scroll)
    const _boxPos = new THREE.Vector3();
    const _startPos1 = new THREE.Vector3();
    const _startPos2 = new THREE.Vector3();
    const _endPos1 = new THREE.Vector3();
    const _endPos2 = new THREE.Vector3();
    const _endQuat1 = new THREE.Quaternion();
    const _endQuat2 = new THREE.Quaternion();
    const _startQuat1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.18, 0.10));
    const _startQuat2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.18, -0.10));
    const _vialArcPos = new THREE.Vector3();

    let rafId = 0;
    const renderFrame = () => {
      const bannerEl = bannerSlotRef.current;
      const boxEl = boxSlotRef.current;
      if (!bannerEl || !boxEl) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const cRect = container.getBoundingClientRect();
      const bRect = bannerEl.getBoundingClientRect();
      const boxRect = boxEl.getBoundingClientRect();

      // Convert viewport coordinates into this canvas's local pixel coordinates
      // (critical while `sticky` is entering or leaving the viewport!)
      const bLocalCx = bRect.left - cRect.left + bRect.width * 0.5;
      const bLocalCy = bRect.top - cRect.top + bRect.height * 0.5;
      const boxLocalCx = boxRect.left - cRect.left + boxRect.width * 0.5;
      const boxLocalCy = boxRect.top - cRect.top + boxRect.height * 0.52;

      // Smooth damped 360° drag rotation on the box
      currentYawOffset += (targetYawOffset - currentYawOffset) * 0.1;
      currentPitchOffset += (targetPitchOffset - currentPitchOffset) * 0.1;
      boxWorldGroup.rotation.set(
        BASE_PITCH + currentPitchOffset,
        BASE_YAW + currentYawOffset,
        0
      );

      // Scale box proportionally to slot width so it fits cleanly inside the viewport
      const boxScale = clamp(boxRect.width / 560, 0.68, 1.04);
      boxWorldGroup.scale.setScalar(boxScale);

      // Place the 3D box directly centered over `boxSlotRef`
      screenToWorldAtZ(boxLocalCx, boxLocalCy, vw, vh, camera, 0, _boxPos);
      boxWorldGroup.position.copy(_boxPos);

      // Lid animation driven by Section 6.5 scroll progress (waits until vials are seated)
      const p = boxProgressRef.current;
      const lidT = smoothstep(0.42, 0.88, p);
      lidGroup.position.z = THREE.MathUtils.lerp(-2.95, 0, lidT);
      lidGroup.position.y = 0;

      // Update world matrices so cradle anchors are exact
      boxWorldGroup.updateMatrixWorld(true);
      cradleAnchor1.getWorldPosition(_endPos1);
      cradleAnchor1.getWorldQuaternion(_endQuat1);
      cradleAnchor2.getWorldPosition(_endPos2);
      cradleAnchor2.getWorldQuaternion(_endQuat2);

      // Start positions of the TWO 3D vials on the right side of the blue Lab Calculator banner
      const spreadPx = clamp(bRect.width * 0.18, 56, 86);
      screenToWorldAtZ(bLocalCx - spreadPx, bLocalCy, vw, vh, camera, 0.6, _startPos1);
      screenToWorldAtZ(bLocalCx + spreadPx, bLocalCy, vw, vh, camera, 0.6, _startPos2);

      // Responsive scroll-driven flight:
      // 0 = standing in the blue Lab Calculator banner
      // 1 = seated flush inside the molded cradles of the open 3D box
      const bannerMidY = bRect.top + bRect.height * 0.5;
      const startY = vh * 0.52;
      const endY = vh * 0.02;
      const rawFlight = clamp((startY - bannerMidY) / (startY - endY), 0, 1);
      const t = smoothstep(0, 1, rawFlight);

      // Smooth forward arc so vials clear the box walls naturally
      const arcLift = Math.sin(t * Math.PI) * 1.1;

      // Vial 1 (BPC-157) — single 3D object from banner to box!
      _vialArcPos.lerpVectors(_startPos1, _endPos1, t);
      _vialArcPos.z += arcLift;
      vial1.group.position.copy(_vialArcPos);
      vial1.group.quaternion.slerpQuaternions(_startQuat1, _endQuat1, t);
      const startScale = clamp(boxScale * 1.02, 0.85, 1.15);
      vial1.group.scale.setScalar(THREE.MathUtils.lerp(startScale, boxScale, t));
      vial1.shadowMat.opacity = smoothstep(0.65, 1.0, t) * 0.85;

      // Vial 2 (GLOW) — subtle stagger for natural weight
      const t2 = smoothstep(0.04, 1.0, rawFlight);
      const arcLift2 = Math.sin(t2 * Math.PI) * 1.25;
      _vialArcPos.lerpVectors(_startPos2, _endPos2, t2);
      _vialArcPos.z += arcLift2;
      vial2.group.position.copy(_vialArcPos);
      vial2.group.quaternion.slerpQuaternions(_startQuat2, _endQuat2, t2);
      vial2.group.scale.setScalar(THREE.MathUtils.lerp(startScale, boxScale, t2));
      vial2.shadowMat.opacity = smoothstep(0.65, 1.0, t2) * 0.85;

      // Keep vials cleanly tucked beneath the sliding lid once seated
      vial1.group.renderOrder = t > 0.9 ? 1 : 10;
      vial2.group.renderOrder = t2 > 0.9 ? 1 : 10;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);

    const onResize = () => {
      vw = container.clientWidth || window.innerWidth;
      vh = container.clientHeight || window.innerHeight;
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
      renderer.setSize(vw, vh);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      if (slotEl) {
        slotEl.removeEventListener("pointerdown", onPointerDown);
      }
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      vial1.tex.dispose();
      vial1.mat.dispose();
      vial1.shadowTex.dispose();
      vial1.shadowMat.dispose();
      vial2.tex.dispose();
      vial2.mat.dispose();
      vial2.shadowTex.dispose();
      vial2.shadowMat.dispose();
      lidTex.dispose();
      lidTopMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      boxMat.dispose();
      trayMat.dispose();
      cavityMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [bannerSlotRef, boxSlotRef]);

  return <div ref={mountRef} className="w-full h-full pointer-events-none select-none" />;
}
