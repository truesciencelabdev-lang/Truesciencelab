"use client";

import React, { useActionState, useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { submitContactMessage, type ContactFormState } from "@/app/(frontend)/contact-us/actions";

interface ContactSectionProps {
  id?: string;
}

const initialState: ContactFormState = { success: false };

// Accurate simplified [lon, lat] continent polygons for crisp dotted-globe landmass rendering
const CONTINENT_POLYGONS: [number, number][][] = [
  // North & Central America
  [
    [-168, 65], [-162, 70], [-140, 70], [-125, 71], [-110, 70], [-95, 68],
    [-82, 64], [-80, 56], [-85, 52], [-78, 52], [-75, 60], [-65, 60],
    [-55, 52], [-60, 46], [-67, 45], [-70, 42], [-75, 38], [-80, 32],
    [-80, 25], [-82, 25], [-83, 29], [-88, 30], [-94, 29], [-97, 26],
    [-96, 19], [-90, 21], [-87, 21], [-88, 16], [-84, 14], [-83, 10],
    [-78, 8], [-80, 7], [-85, 10], [-92, 14], [-103, 18], [-106, 23],
    [-110, 24], [-114, 31], [-117, 32], [-122, 37], [-124, 42], [-125, 49],
    [-132, 54], [-140, 59], [-152, 60], [-162, 55], [-166, 60],
  ],
  // Greenland
  [
    [-55, 60], [-44, 60], [-34, 68], [-20, 76], [-24, 82], [-45, 83],
    [-68, 77], [-56, 70], [-52, 64],
  ],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -13],
    [-40, -21], [-48, -28], [-53, -34], [-58, -38], [-65, -43], [-68, -52],
    [-73, -54], [-75, -46], [-72, -35], [-70, -18], [-77, -12], [-81, -5],
    [-79, 2],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [10, 58],
    [5, 61], [15, 69], [28, 71], [40, 67], [42, 55], [38, 46], [28, 41],
    [22, 37], [15, 38], [12, 43], [7, 44], [3, 42], [-5, 36],
  ],
  // Africa
  [
    [-17, 15], [-16, 21], [-12, 28], [-6, 36], [10, 37], [12, 33], [25, 32],
    [33, 31], [39, 20], [43, 12], [51, 12], [45, 2], [40, -10], [35, -24],
    [28, -33], [18, -35], [14, -22], [12, -6], [9, 4], [2, 6], [-8, 5],
    [-15, 11],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -15], [49, -12], [44, -17],
  ],
  // Asia & Middle East
  [
    [28, 41], [36, 36], [35, 31], [44, 13], [59, 22], [56, 26], [62, 25],
    [68, 24], [72, 20], [77, 8], [81, 15], [88, 22], [93, 20], [98, 15],
    [100, 13], [104, 2], [104, 10], [109, 13], [108, 21], [114, 22], [121, 25],
    [122, 31], [120, 36], [126, 38], [129, 35], [131, 42], [141, 52], [142, 60],
    [160, 60], [175, 66], [170, 70], [135, 72], [105, 76], [72, 73], [60, 70],
    [42, 67], [42, 55], [38, 46],
  ],
  // Japan
  [
    [130, 32], [135, 34], [140, 36], [142, 41], [145, 44], [140, 44], [136, 37], [130, 34],
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -13], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [136, -35], [129, -32], [116, -34],
    [113, -27],
  ],
];

function pointInPolygon(lon: number, lat: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Lightweight interactive dotted-sphere globe canvas centered on North America.
 * Supports pointer drag rotation ("Drag to explore") with zero external dependencies.
 */
function DottedReachGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef({ lon: 1.52, lat: 0.48 }); // Centered on North America
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Precompute dense 13,000-point fibonacci sphere lattice with crisp continent masks
    const total = 13000;
    const points: { x: number; y: number; z: number; isLand: boolean }[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    const checkLand = (latDeg: number, lonDeg: number): boolean => {
      for (let i = 0; i < CONTINENT_POLYGONS.length; i++) {
        if (pointInPolygon(lonDeg, latDeg, CONTINENT_POLYGONS[i])) return true;
      }
      return false;
    };

    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const latDeg = (Math.asin(y) * 180) / Math.PI;
      const lonDeg = (Math.atan2(x, z) * 180) / Math.PI;
      const isLand = checkLand(latDeg, lonDeg);
      if (isLand) {
        points.push({ x, y, z, isLand: true });
      }
    }

    // Lab marker (US Central: ~39.5°N, -84°W)
    const pinLatRad = (39.5 * Math.PI) / 180;
    const pinLonRad = (-84.0 * Math.PI) / 180;
    const pinVec = {
      x: Math.cos(pinLatRad) * Math.sin(pinLonRad),
      y: Math.sin(pinLatRad),
      z: Math.cos(pinLatRad) * Math.cos(pinLonRad),
    };

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Smooth continuous rotation when not actively dragging
      if (!dragRef.current.active) {
        rotationRef.current.lon += dt * 0.16;
      }

      const dpr = window.devicePixelRatio || 1;
      const size = canvas.clientWidth || 440;
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.46;

      // Soft light-silver sphere base shading matching reference
      const grad = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.28,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.72, "#F5F5F5");
      grad.addColorStop(1, "#E4E4E4");

      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.08)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 0, 0, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const cosLon = Math.cos(rotationRef.current.lon);
      const sinLon = Math.sin(rotationRef.current.lon);
      const cosLat = Math.cos(rotationRef.current.lat);
      const sinLat = Math.sin(rotationRef.current.lat);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const x1 = p.x * cosLon - p.z * sinLon;
        const z1 = p.x * sinLon + p.z * cosLon;
        const y2 = p.y * cosLat - z1 * sinLat;
        const z2 = p.y * sinLat + z1 * cosLat;

        if (z2 < 0) continue; // Backface cull

        const px = cx + x1 * radius;
        const py = cy - y2 * radius;
        const alpha = 0.28 + 0.62 * z2;

        ctx.fillStyle = `rgba(115, 115, 115, ${Math.min(0.84, alpha)})`;
        ctx.fillRect(px - 0.8, py - 0.8, 1.6, 1.6);
      }

      // Project floating Lab pin in 3D
      if (pinRef.current) {
        const px1 = pinVec.x * cosLon - pinVec.z * sinLon;
        const pz1 = pinVec.x * sinLon + pinVec.z * cosLon;
        const py2 = pinVec.y * cosLat - pz1 * sinLat;
        const pz2 = pinVec.y * sinLat + pz1 * cosLat;

        if (pz2 > 0.08) {
          const sx = cx + px1 * radius;
          const sy = cy - py2 * radius;
          pinRef.current.style.opacity = String(Math.min(1, (pz2 - 0.08) * 4));
          pinRef.current.style.transform = `translate(${sx}px, ${sy}px) translate(-50%, -100%)`;
        } else {
          pinRef.current.style.opacity = "0";
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active || !canvasRef.current) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotationRef.current.lon += dx * 0.008;
    rotationRef.current.lat = Math.max(-1.0, Math.min(1.0, rotationRef.current.lat + dy * 0.006));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="relative w-full max-w-[440px] aspect-square mx-auto lg:ml-auto select-none">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* 3D-Projected Floating Lab Location Pin & White Callout Card */}
      <div
        ref={pinRef}
        className="pointer-events-none absolute top-0 left-0 flex flex-col items-center transition-opacity duration-150"
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderColor: "rgba(0, 0, 0, 0.08)",
          }}
          className="font-editorial-sans px-4 py-2.5 rounded-xl border shadow-[0_12px_30px_rgba(0,0,0,0.08)] mb-2 text-left min-w-[200px]"
        >
          <span
            style={{ color: "#111111" }}
            className="block text-xs font-semibold leading-tight"
          >
            Axiom One Research Central Lab
          </span>
          <span
            style={{ color: "#666666" }}
            className="block text-[10px] mt-0.5 leading-snug"
          >
            US Synthesis &amp; Analytical Facility
          </span>
        </div>
        <div
          style={{ backgroundColor: "#111111", color: "#FFFFFF" }}
          className="w-7 h-7 rounded-full flex items-center justify-center shadow-md ring-4 ring-white"
        >
          <MapPin className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Bottom-Left Hint */}
      <span
        style={{ color: "#777777" }}
        className="absolute bottom-4 left-2 text-[11px] font-normal pointer-events-none"
      >
        Drag to explore
      </span>
    </div>
  );
}

export default function ContactSection({ id = "sec11" }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [state, formAction, isPending] = useActionState(submitContactMessage, initialState);

  useEffect(() => {
    if (state.success) {
      setFormData({ name: "", email: "", subject: "", phone: "", message: "" });
    }
  }, [state.success]);

  const feedback = state.success
    ? "Thank you. Your inquiry has been received by our laboratory support team."
    : state.error ?? "";

  return (
    <section
      id={id}
      data-motion-owner="contact"
      style={{
        backgroundColor: "#EFEFEF",
      }}
      className="relative pt-10 sm:pt-14 pb-28 sm:pb-36 px-4 sm:px-6 md:px-12 lg:px-20 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Editorial Headline + Minimal Underline Form */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 mb-4">
            <span
              style={{ backgroundColor: "#111111" }}
              className="w-2 h-2 rounded-full inline-block"
            />
            <span
              style={{ color: "#444444" }}
              className="text-[10px] font-semibold uppercase tracking-[0.16em]"
            >
              Where Quality Meets Trust
            </span>
          </div>

          <h2
            style={{ color: "#111111" }}
            className="font-editorial-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] leading-[1.02] tracking-[-0.02em]"
          >
            Direct support.
            <br />
            Lasting connections.
          </h2>

          <p
            style={{ color: "#666666" }}
            className="font-editorial-sans mt-4 mb-9 text-xs sm:text-sm leading-[1.65] max-w-md"
          >
            US laboratory peptide supply and batch COA documentation. Tell us about your research requirements — our team will take care of the rest.
          </p>

          <form action={formAction} className="font-editorial-sans space-y-6 max-w-xl">
            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  style={{ color: "#222222" }}
                  className="block text-[11px] font-semibold mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  maxLength={200}
                  placeholder="Dr. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ borderColor: "#D0D0D0", color: "#111111" }}
                  className="w-full bg-transparent border-b py-2.5 text-sm placeholder:text-[#999999] outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  style={{ color: "#222222" }}
                  className="block text-[11px] font-semibold mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  placeholder="research@laboratory.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{ borderColor: "#D0D0D0", color: "#111111" }}
                  className="w-full bg-transparent border-b py-2.5 text-sm placeholder:text-[#999999] outline-none focus:border-[#111111] transition-colors"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-phone"
                  style={{ color: "#222222" }}
                  className="block text-[11px] font-semibold mb-1.5"
                >
                  Phone number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  maxLength={40}
                  placeholder="(800) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={{ borderColor: "#D0D0D0", color: "#111111" }}
                  className="w-full bg-transparent border-b py-2.5 text-sm placeholder:text-[#999999] outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  style={{ color: "#222222" }}
                  className="block text-[11px] font-semibold mb-1.5"
                >
                  Subject or Lab City
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  maxLength={300}
                  placeholder="Batch COA / Bulk Quote"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  style={{ borderColor: "#D0D0D0", color: "#111111" }}
                  className="w-full bg-transparent border-b py-2.5 text-sm placeholder:text-[#999999] outline-none focus:border-[#111111] transition-colors"
                />
              </div>
            </div>

            {/* Row 3: Message */}
            <div>
              <label
                htmlFor="contact-message"
                style={{ color: "#222222" }}
                className="block text-[11px] font-semibold mb-1.5"
              >
                How can we help?
              </label>
              <textarea
                id="contact-message"
                rows={3}
                name="message"
                required
                maxLength={5000}
                placeholder="Tell us about your compound inquiry, lot number, or laboratory requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ borderColor: "#D0D0D0", color: "#111111" }}
                className="w-full bg-transparent border-b py-2.5 text-sm placeholder:text-[#999999] outline-none focus:border-[#111111] transition-colors resize-y min-h-[84px]"
              />
            </div>

            {/* Submit Row */}
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="submit"
                disabled={isPending}
                style={{ backgroundColor: "#111111", color: "#FFFFFF" }}
                className="px-7 py-3 rounded-lg text-xs font-semibold tracking-wide hover:bg-black active:scale-[0.98] transition-all disabled:opacity-60 cursor-pointer shadow-sm"
              >
                {isPending ? "Submitting..." : "Submit"}
              </button>

              <div className="text-xs leading-tight">
                <span style={{ color: "#777777" }} className="block text-[11px]">
                  Prefer a call?
                </span>
                <a
                  href="tel:+18005291037"
                  style={{ color: "#111111" }}
                  className="font-semibold hover:opacity-70 transition-opacity"
                >
                  +1 (800) 529-1037
                </a>
              </div>
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`p-3.5 rounded-xl text-xs font-medium ${
                  state.success
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                {feedback}
              </div>
            )}
          </form>
        </div>

        {/* Right Column: Research Reach + Interactive Dotted Globe */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="mb-2">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span
                style={{ backgroundColor: "#111111" }}
                className="w-2 h-2 rounded-full inline-block"
              />
              <span
                style={{ color: "#444444" }}
                className="text-[10px] font-semibold uppercase tracking-[0.16em]"
              >
                Our Research Reach
              </span>
            </div>

            <h3
              style={{ color: "#111111" }}
              className="font-editorial-serif text-2xl sm:text-[28px] font-semibold tracking-[-0.015em]"
            >
              United States &amp; Beyond
            </h3>
            <p style={{ color: "#666666" }} className="font-editorial-sans text-xs mt-1">
              Cold-chain fulfillment &amp; verified COA support
            </p>
            <div
              style={{ color: "#777777" }}
              className="font-editorial-sans mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium"
            >
              <span>Northeast</span>
              <span>Midwest</span>
              <span>West Coast</span>
              <span>South</span>
            </div>
          </div>

          <DottedReachGlobe />
        </div>
      </div>
    </section>
  );
}
