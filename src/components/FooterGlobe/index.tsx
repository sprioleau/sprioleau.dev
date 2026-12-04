"use client";

import { useEffect, useRef } from "react";
import continentOutlines from "@/data/continent-outlines.json";
import { onClapBeacon, readClapGeoOverride, type ClapOrigin } from "@/utils/clapBeacon";

const DEG = Math.PI / 180;
const TILT = 0.46; // radians — leans the north pole toward the viewer
const SPIN_SPEED = (Math.PI * 2) / 140; // rad/s — one revolution ≈ 2m20s
const BEACON_LIFETIME_MS = 3200;
const STATIC_BEACON_LIFETIME_MS = 4000;

const GOLD = "255, 196, 0";

type Beacon = { origin: ClapOrigin; startedAt: number; static: boolean };

export default function FooterGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx: CanvasRenderingContext2D = context;
    const el: HTMLCanvasElement = canvas;

    // Pre-flatten the rings once: Float32Arrays of lon/lat pairs, in radians.
    const rings = continentOutlines.map((ring) => {
      const flat = new Float32Array(ring.length * 2);
      ring.forEach(([lon, lat], index) => {
        flat[index * 2] = lon * DEG;
        flat[index * 2 + 1] = lat * DEG;
      });
      return flat;
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const beacons: Beacon[] = [];
    let inView = true;
    let frameId = 0;
    let lastTime = 0;
    let spin = -0.9; // start with the Americas front and center
    let size = 0;

    function project(lon: number, lat: number, cosSpin: number, sinSpin: number) {
      const cosLat = Math.cos(lat);
      const x = cosLat * Math.cos(lon);
      const y = Math.sin(lat);
      const z = cosLat * Math.sin(lon);
      const x1 = x * cosSpin + z * sinSpin;
      const z1 = -x * sinSpin + z * cosSpin;
      const cosTilt = Math.cos(TILT);
      const sinTilt = Math.sin(TILT);
      return {
        x: x1,
        y: y * cosTilt - z1 * sinTilt,
        z: y * sinTilt + z1 * cosTilt,
      };
    }

    function render() {
      const dpr = window.devicePixelRatio || 1;
      const diameter = size;
      if (!diameter) return;
      const radius = diameter * 0.46;
      const center = diameter / 2;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, diameter, diameter);

      // Raised disc behind the outlines, fading into the page background.
      const disc = ctx.createRadialGradient(center, center, radius * 0.1, center, center, radius);
      disc.addColorStop(0, "rgba(36, 4, 69, 0.9)");
      disc.addColorStop(1, "rgba(22, 3, 44, 0)");
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(${GOLD}, 0.14)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      const cosSpin = Math.cos(spin);
      const sinSpin = Math.sin(spin);

      // Continent outlines — front hemisphere only.
      ctx.strokeStyle = `rgba(${GOLD}, 0.62)`;
      ctx.lineWidth = 1.2;
      ctx.lineJoin = "round";
      for (const ring of rings) {
        ctx.beginPath();
        let drawing = false;
        for (let i = 0; i < ring.length; i += 2) {
          const point = project(ring[i], ring[i + 1], cosSpin, sinSpin);
          if (point.z <= 0) {
            drawing = false;
            continue;
          }
          const sx = center + radius * point.x;
          const sy = center - radius * point.y;
          if (drawing) ctx.lineTo(sx, sy);
          else ctx.moveTo(sx, sy);
          drawing = true;
        }
        ctx.stroke();
      }

      // Light-pillar beacons at clap origins.
      const now = Date.now();
      for (const beacon of beacons) {
        const point = project(
          beacon.origin.longitude * DEG,
          beacon.origin.latitude * DEG,
          cosSpin,
          sinSpin
        );
        if (point.z <= 0) continue;

        const age = beacon.static ? 0 : (now - beacon.startedAt) / BEACON_LIFETIME_MS;
        if (age >= 1) continue;
        const fade = beacon.static ? 1 : 1 - age;
        const sx = center + radius * point.x;
        const sy = center - radius * point.y;

        if (!beacon.static) {
          // Expanding ring
          const ringAge = Math.min(1, age / 0.7);
          ctx.strokeStyle = `rgba(${GOLD}, ${0.85 * fade})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(sx, sy, 3 + 26 * (1 - (1 - ringAge) ** 3), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Pillar of light rising from the surface
        const pillarHeight = beacon.static ? 34 : 52 * (1 - age * 0.35);
        const pillar = ctx.createLinearGradient(sx, sy, sx, sy - pillarHeight);
        pillar.addColorStop(0, `rgba(${GOLD}, ${0.9 * fade})`);
        pillar.addColorStop(1, `rgba(${GOLD}, 0)`);
        ctx.fillStyle = pillar;
        ctx.beginPath();
        ctx.moveTo(sx - 2.5, sy);
        ctx.lineTo(sx + 2.5, sy);
        ctx.lineTo(sx, sy - pillarHeight);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = `rgba(${GOLD}, ${0.95 * fade})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function prune() {
      const now = Date.now();
      for (let i = beacons.length - 1; i >= 0; i -= 1) {
        const lifetime = beacons[i].static
          ? STATIC_BEACON_LIFETIME_MS
          : BEACON_LIFETIME_MS;
        if (now - beacons[i].startedAt >= lifetime) beacons.splice(i, 1);
      }
    }

    function loop(time: number) {
      if (!lastTime) lastTime = time;
      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      spin += delta * SPIN_SPEED;
      prune();
      render();
      frameId = requestAnimationFrame(loop);
    }

    function start() {
      if (reducedMotion || frameId || !inView) return;
      lastTime = 0;
      frameId = requestAnimationFrame(loop);
    }

    function stop() {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }

    function resize() {
      const diameter = Math.min(el.parentElement?.clientWidth ?? 320, 560);
      size = diameter;
      const dpr = window.devicePixelRatio || 1;
      el.width = diameter * dpr;
      el.height = diameter * dpr;
      el.style.width = `${diameter}px`;
      el.style.height = `${diameter}px`;
      if (reducedMotion) render();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    visibility.observe(el);

    const unsubscribe = onClapBeacon((detail) => {
      const override = readClapGeoOverride(window.location.search);
      const origin = override ?? detail;
      if (!origin) return;
      beacons.push({
        origin,
        startedAt: Date.now(),
        static: reducedMotion,
      });
      if (reducedMotion) {
        render();
        window.setTimeout(() => {
          prune();
          render();
        }, STATIC_BEACON_LIFETIME_MS + 100);
      }
    });

    start();

    return () => {
      stop();
      observer.disconnect();
      visibility.disconnect();
      unsubscribe();
    };
  }, []);

  return (
    <div className="footer-globe" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
