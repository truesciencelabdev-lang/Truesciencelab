"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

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
  /** Enable click-and-drag manual orbit */
  interactive?: boolean;
  /** Continuous slow Y-axis revolution speed in radians/sec (0 = off) */
  autoRotateSpeed?: number;
  /** Which 3D compound label to render */
  labelVariant?: "retatrutide" | "glow70" | "klow80" | "bpc157" | "tb500";
  /** Spin around the vial's own long axis even when it is tilted */
  spinOnOwnAxis?: boolean;
  className?: string;
}

/**
 * Exact hyper-real 3D TSL Retatrutide 10 mg Vial ported from TSL Retatrutide 3D Vial(2).html:
 * - Painted studio reflection map with dark window mullions
 * - Custom Fresnel edge shader + clear glass shoulder & vertical reflection streaks
 * - Thick glass base + dark edge ring
 * - Full 360° supplied label (/assets/brand/tsl-retatrutide-3d-label.jpg) with teal-boost pass
 * - Slim seal groove, crimped silver ring, and wide brushed-silver flip cap
 */
export default function TrlVial3D({
  compoundName = "RETATRUTIDE",
  dosage = "10 mg",
  scrollProgress = 0,
  pointerX = 0,
  pointerY = 0,
  baseTiltZ = 0,
  baseSpinY = 0,
  interactive = false,
  autoRotateSpeed = 0,
  labelVariant = "retatrutide",
  spinOnOwnAxis = false,
  className = "",
}: TrlVial3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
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

  useEffect(() => {
    stateRef.current.scrollProgress = scrollProgress;
    stateRef.current.pointerX = pointerX;
    stateRef.current.pointerY = pointerY;
  }, [scrollProgress, pointerX, pointerY]);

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
    camera.position.set(0, 0.12, 8.6);
    camera.lookAt(0, 0, 0);

    const disposables: Array<{ dispose: () => void }> = [];

    // Painted studio reflections (bright ceiling, soft windows, dark mullions)
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 512;
    envCanvas.height = 256;
    const ectx = envCanvas.getContext("2d")!;
    const grad = ectx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#ccd1d6");
    grad.addColorStop(0.38, "#aeb6be");
    grad.addColorStop(0.56, "#8a939c");
    grad.addColorStop(1, "#646c74");
    ectx.fillStyle = grad;
    ectx.fillRect(0, 0, 512, 256);
    ectx.fillStyle = "rgba(255,255,255,0.88)";
    ectx.fillRect(52, 18, 74, 150);
    ectx.fillRect(372, 26, 40, 118);
    ectx.fillStyle = "rgba(255,255,255,0.45)";
    ectx.fillRect(196, 40, 26, 104);
    ectx.fillStyle = "rgba(16,22,28,0.36)";
    ectx.fillRect(156, 14, 24, 190);
    ectx.fillRect(436, 14, 30, 190);
    ectx.fillRect(0, 14, 18, 190);
    ectx.fillStyle = "rgba(16,22,28,0.24)";
    ectx.fillRect(262, 20, 16, 170);
    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    scene.environment = envTex;
    disposables.push(envTex);

    // Lights: key, cool fill, rim, subtle ambient
    const key = new THREE.DirectionalLight(0xffffff, 2.15);
    key.position.set(-2.2, 9, 7);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xdfe9f2, 0.7);
    fill.position.set(-5, 3.5, 4);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 2.0);
    rim.position.set(-2.5, 6, -5.5);
    scene.add(rim);

    scene.add(new THREE.AmbientLight(0xffffff, 0.16));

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

    const brushed = canvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = "#a6a6a6";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 5200; i++) {
        const v = 142 + Math.random() * 42;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(0, Math.random() * h, w, 1);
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

    const streakTex = canvasTexture(512, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      let x = 0;
      while (x < w) {
        const bw = 6 + Math.random() * 26;
        const dark = Math.random() < 0.62;
        const a = dark ? 0.3 + Math.random() * 0.34 : 0.26 + Math.random() * 0.36;
        ctx.fillStyle = dark ? `rgba(8,14,18,${a})` : `rgba(255,255,255,${a})`;
        ctx.fillRect(x, 0, bw, h);
        x += bw + 4 + Math.random() * 16;
      }
      const fade = ctx.createLinearGradient(0, 0, 0, h);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(0.72, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,1)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    });
    streakTex.repeat.set(2, 1);

    // Pivot group centered at vial midpoint (y = 2.08)
    const pivot = new THREE.Group();
    if (spinOnOwnAxis) pivot.rotation.order = "ZXY";
    scene.add(pivot);

    const vial = new THREE.Group();
    vial.position.y = -2.08;
    pivot.add(vial);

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

    // 0. Full-body white lyophilized powder cake (visible at base AND just above the label below the glass neck)
    const powderMat = new THREE.MeshStandardMaterial({
      color: 0xf4f5f6,
      roughness: 0.94,
      metalness: 0,
      bumpMap: grain,
      bumpScale: 0.55,
      envMapIntensity: 0.4,
    });
    disposables.push(powderMat);
    const powderCake = lathe(
      [
        [0.001, 0.05],
        [0.62, 0.05],
        [0.84, 0.07],
        [0.9, 0.12],
        [0.905, 0.3],
        [0.905, 2.74],
        [0.88, 2.81],
        [0.74, 2.84],
        [0.45, 2.85],
        [0.001, 2.85],
      ],
      powderMat,
      72
    );
    powderCake.renderOrder = 1;

    // 1. Glass body
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9d6dd,
      metalness: 0,
      roughness: 0.03,
      transparent: true,
      opacity: 0.07,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.5,
      specularIntensity: 1.0,
      side: THREE.FrontSide,
      depthWrite: false,
    });
    disposables.push(glassMat);
    const glass = lathe(
      [
        [0.001, 0.03],
        [0.52, 0.03],
        [0.8, 0.04],
        [0.925, 0.08],
        [0.965, 0.15],
        [0.97, 0.3],
        [0.97, 2.8],
        [0.955, 2.87],
        [0.89, 2.94],
        [0.78, 3.0],
        [0.68, 3.04],
        [0.625, 3.08],
        [0.61, 3.14],
        [0.61, 3.3],
      ],
      glassMat,
      72
    );
    glass.renderOrder = 4;

    // Fresnel edge definition (keeps shoulder bright & clear)
    const fresnelMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec3 vN; varying vec3 vV; varying float vY;" +
        "void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0);" +
        " vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = position.y;" +
        " gl_Position = projectionMatrix * mv; }",
      fragmentShader:
        "varying vec3 vN; varying vec3 vV; varying float vY;" +
        "void main(){ float raw = 1.0 - abs(dot(normalize(vN), normalize(vV)));" +
        " float body = pow(raw, 1.35) * 0.92;" +
        " float edgeOnly = smoothstep(0.36, 0.92, raw) * 0.85;" +
        " float shoulder = smoothstep(2.58, 2.78, vY);" +
        " gl_FragColor = vec4(vec3(0.03,0.05,0.07), mix(body, edgeOnly, shoulder)); }",
    });
    disposables.push(fresnelMat);
    const fresnelShell = new THREE.Mesh(glass.geometry, fresnelMat);
    fresnelShell.scale.set(1.012, 1.0, 1.012);
    fresnelShell.renderOrder = 5;
    vial.add(fresnelShell);

    // 2. Thick glass base + dark edge ring
    const baseMat = new THREE.MeshPhysicalMaterial({
      color: 0x2e3a42,
      metalness: 0,
      roughness: 0.03,
      transparent: true,
      opacity: 0.66,
      clearcoat: 1,
      envMapIntensity: 2.7,
      depthWrite: false,
    });
    disposables.push(baseMat);
    const base = lathe(
      [
        [0.001, 0.015],
        [0.6, 0.015],
        [0.85, 0.03],
        [0.945, 0.07],
        [0.965, 0.14],
        [0.955, 0.2],
        [0.9, 0.24],
      ],
      baseMat,
      72
    );
    base.renderOrder = 3;

    const baseEdgeMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d252c,
      metalness: 0,
      roughness: 0.05,
      transparent: true,
      opacity: 0.92,
      clearcoat: 1,
      envMapIntensity: 2.2,
      depthWrite: false,
    });
    disposables.push(baseEdgeMat);
    const baseEdge = lathe(
      [
        [0.86, 0.012],
        [0.94, 0.03],
        [0.968, 0.075],
        [0.955, 0.115],
        [0.9, 0.1],
      ],
      baseEdgeMat,
      72
    );
    baseEdge.renderOrder = 3;

    // 3. Clear neck/shoulder wash + vertical reflection streaks
    const clearMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      vertexShader:
        "varying vec3 vN; varying vec3 vV; varying float vY;" +
        "void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0);" +
        " vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = position.y;" +
        " gl_Position = projectionMatrix * mv; }",
      fragmentShader:
        "varying vec3 vN; varying vec3 vV; varying float vY;" +
        "void main(){ float facing = abs(dot(normalize(vN), normalize(vV)));" +
        " float vfade = smoothstep(2.66, 2.84, vY) * (1.0 - smoothstep(3.18, 3.30, vY) * 0.55);" +
        " float a = pow(facing, 3.0) * 0.13 * vfade;" +
        " gl_FragColor = vec4(vec3(0.94, 0.98, 1.0), a); }",
    });
    disposables.push(clearMat);
    const clearShell = lathe(
      [
        [0.945, 2.66],
        [0.952, 2.8],
        [0.935, 2.87],
        [0.87, 2.94],
        [0.76, 3.0],
        [0.66, 3.04],
        [0.605, 3.08],
        [0.59, 3.14],
        [0.59, 3.3],
      ],
      clearMat,
      72
    );
    clearShell.renderOrder = 3;

    const streakMat = new THREE.ShaderMaterial({
      uniforms: { map: { value: streakTex } },
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      vertexShader:
        "varying vec2 vUv; varying vec3 vN; varying vec3 vV;" +
        "void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0);" +
        " vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);" +
        " gl_Position = projectionMatrix * mv; }",
      fragmentShader:
        "uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying vec3 vV;" +
        "void main(){ vec4 t = texture2D(map, vUv);" +
        " float raw = 1.0 - abs(dot(normalize(vN), normalize(vV)));" +
        " float edge = smoothstep(0.30, 0.85, raw);" +
        " gl_FragColor = vec4(t.rgb, t.a * edge); }",
    });
    disposables.push(streakMat);
    const streakShell = lathe(
      [
        [0.9, 2.64],
        [0.945, 2.8],
        [0.925, 2.88],
        [0.855, 2.95],
        [0.73, 3.01],
        [0.635, 3.06],
        [0.595, 3.14],
        [0.595, 3.3],
      ],
      streakMat,
      72
    );
    streakShell.renderOrder = 3;

    // 4. Exact supplied 360° label with teal-boost pass
    const labelMat = new THREE.MeshPhysicalMaterial({
      color: 0x11181a,
      roughness: 0.82,
      metalness: 0,
      specularIntensity: 0.12,
      envMapIntensity: 0.0,
    });
    const labelGeo = new THREE.CylinderGeometry(0.982, 0.982, 2.29, 96, 1, true);
    disposables.push(labelGeo, labelMat);
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.position.y = 1.515;
    label.rotation.y = Math.PI;
    vial.add(label);

    const labelImg = new window.Image();
    labelImg.onload = () => {
      const lc = document.createElement("canvas");
      const lx = lc.getContext("2d");
      if (lx) {
        if (labelVariant !== "retatrutide") {
          const wrapAspect = (2 * Math.PI * 0.982) / 2.29;
          const cw = Math.round(labelImg.height * wrapAspect);
          lc.width = cw;
          lc.height = labelImg.height;
          lx.fillStyle = "#04080a";
          lx.fillRect(0, 0, cw, lc.height);

          const iw = labelImg.width;
          const ih = labelImg.height;
          const K = iw / 1600;
          const S = 1.14;
          const topCrop = 14 * K;
          const botCrop = ih - 14 * K;
          const panelH = (botCrop - topCrop) * S;
          const panelY = -11 * K;
          const drawPanel = (
            srcX0: number,
            srcX1: number,
            destX: number,
            scaleX: number
          ) => {
            lx.drawImage(
              labelImg,
              srcX0,
              topCrop,
              srcX1 - srcX0,
              botCrop - topCrop,
              destX,
              panelY,
              (srcX1 - srcX0) * scaleX,
              panelH
            );
          };

          const centreX = Math.round(cw / 2 - (798 - 478) * K * S);
          const centreW = (1195 - 478) * K * S;
          const splitY = 313 * K;
          lx.drawImage(
            labelImg,
            478 * K,
            topCrop,
            (1195 - 478) * K,
            splitY - topCrop,
            centreX,
            panelY,
            centreW,
            (splitY - topCrop) * S
          );
          lx.save();
          lx.beginPath();
          lx.rect(centreX, panelY + (splitY - topCrop) * S, centreW, ih);
          lx.clip();
          lx.drawImage(
            labelImg,
            478 * K,
            splitY,
            (1195 - 478) * K,
            botCrop - splitY,
            centreX + 132 * K * S,
            panelY + (splitY - topCrop) * S,
            centreW,
            (botCrop - splitY) * S
          );
          lx.restore();
          lx.fillStyle = "#04080a";
          lx.fillRect(centreX + (1127 - 478) * K * S, 0, 20 * K * S, ih);

          const storageW = (462 - 14) * K;
          const detailsW = (1586 - 1146) * K;
          const storageX = centreX - 135 * K - storageW;
          const detailsX = centreX + (1195 - 478) * K * S + 115 * K;
          drawPanel(14 * K, 462 * K, storageX, 1);
          drawPanel(1146 * K, 1586 * K, detailsX, 1);
        } else {
          lc.width = labelImg.naturalWidth || labelImg.width;
          lc.height = labelImg.naturalHeight || labelImg.height;
          lx.drawImage(labelImg, 0, 0, lc.width, lc.height);
        }

        const imgData = lx.getImageData(0, 0, lc.width, lc.height);
        const px = imgData.data;
        for (let i = 0; i < px.length; i += 4) {
          if (px[i + 1] - px[i] > 40) {
            px[i] = px[i] * 0.03;
            px[i + 1] = Math.min(255, px[i + 1] * 1.04);
            px[i + 2] = Math.min(255, px[i + 2] * 1.02);
          }
        }
        lx.putImageData(imgData, 0, 0);
        const tex = new THREE.Texture(lc);
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        disposables.push(tex);
        labelMat.map = tex;
        labelMat.color.setRGB(0.92, 0.92, 0.92);
        labelMat.needsUpdate = true;
      }
    };
    labelImg.src =
      labelVariant === "glow70"
        ? "/assets/brand/tsl-glow-70mg-3d-label.png"
        : labelVariant === "klow80"
        ? "/assets/brand/tsl-klow-80mg-3d-label.png"
        : labelVariant === "bpc157"
        ? "/assets/brand/tsl-bpc157-10mg-3d-label.png"
        : labelVariant === "tb500"
        ? "/assets/brand/tsl-tb500-10mg-3d-label.png"
        : "/assets/brand/tsl-retatrutide-3d-label.jpg";

    // 5. Crimped silver seal ring & slim seal groove
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xa8adb3,
      metalness: 0.88,
      roughness: 0.48,
      bumpMap: crimp,
      bumpScale: 0.07,
      envMapIntensity: 0.8,
    });
    disposables.push(ringMat);
    lathe(
      [
        [0.6, 3.17],
        [0.74, 3.18],
        [0.785, 3.21],
        [0.79, 3.25],
        [0.79, 3.47],
        [0.785, 3.51],
        [0.74, 3.54],
        [0.6, 3.54],
      ],
      ringMat,
      72
    );

    const grooveMat = new THREE.MeshStandardMaterial({
      color: 0x59636c,
      metalness: 0.85,
      roughness: 0.42,
      envMapIntensity: 0.9,
    });
    disposables.push(grooveMat);
    lathe(
      [
        [0.62, 3.125],
        [0.675, 3.135],
        [0.685, 3.155],
        [0.675, 3.18],
        [0.62, 3.185],
      ],
      grooveMat,
      72
    );

    // 6. Wide brushed-silver flip cap
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xb7bbc0,
      metalness: 0.88,
      roughness: 0.5,
      roughnessMap: brushed,
      bumpMap: brushed,
      bumpScale: 0.008,
      envMapIntensity: 0.88,
    });
    disposables.push(capMat);
    lathe(
      [
        [0.78, 3.54],
        [0.93, 3.56],
        [0.985, 3.61],
        [1.0, 3.67],
        [1.0, 4.075],
        [0.998, 4.115],
        [0.972, 4.136],
        [0.92, 4.14],
        [0.001, 4.14],
      ],
      capMat,
      96
    );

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

      const idleFloat = prefersReduced ? 0 : Math.sin(t * 1.15) * 0.05;
      const idleSway = prefersReduced || autoRotateSpeed !== 0 ? 0 : Math.sin(t * 0.85) * 0.05;
      const autoSpin = prefersReduced ? 0 : t * autoRotateSpeed;

      const targetY =
        baseSpinY +
        autoSpin +
        s.scrollProgress * Math.PI * 1.35 +
        s.pointerX * 0.24 +
        s.dragSpinY +
        idleSway;
      const targetX = 0.08 + s.pointerY * 0.12 + s.dragTiltX;
      const targetZ = baseTiltZ + s.pointerX * 0.04;

      currentRotY += (targetY - currentRotY) * 0.08;
      currentRotX += (targetX - currentRotX) * 0.08;
      currentRotZ += (targetZ - currentRotZ) * 0.08;

      pivot.rotation.set(currentRotX, currentRotY, currentRotZ, pivot.rotation.order);
      pivot.position.y = idleFloat;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [baseTiltZ, baseSpinY, autoRotateSpeed, labelVariant, spinOnOwnAxis]);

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
    stateRef.current.dragTiltX = Math.max(
      -0.45,
      Math.min(0.45, stateRef.current.dragTiltX + dy * 0.006)
    );
  };

  const handlePointerUp = () => {
    stateRef.current.isDragging = false;
  };

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src="/assets/brand/tsl-hero-vial-3d.png"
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
      className={`select-none ${
        interactive ? "cursor-grab active:cursor-grabbing touch-none" : "pointer-events-none"
      } ${className}`}
      aria-label={interactive ? `Interactive 3D ${compoundName} ${dosage} vial` : undefined}
    />
  );
}
