"use client";

import { useEffect, useRef } from "react";
import continentOutlines from "@/data/continent-outlines.json";
import { onClapBeacon, readClapGeoOverride, type ClapOrigin } from "@/utils/clapBeacon";

const DEG = Math.PI / 180;
const TILT = 0.46; // radians — leans the north pole toward the viewer
const TILT_MIN = -0.95; // deep enough to focus southern-hemisphere claps into view
const TILT_MAX = 1.15;
const SPIN_SPEED = (Math.PI * 2) / 140; // rad/s — one revolution ≈ 2m20s
const BEACON_LIFETIME_MS = 3200;
const STATIC_BEACON_LIFETIME_MS = 4000;
const FOCUS_DURATION_MS = 1100; // clap rotation — finishes before the beacon peaks
const MAX_RECENT_DOTS = 100; // history dots kept on the globe
// Clap focus aims the origin at point.y = 0.4 on the sphere, which lands about
// a third of the way down the visible (top-half) band.
const FOCUS_TILT_OFFSET = Math.asin(0.4);
const AUTO_RESUME_MS = 5000; // idle time after interaction before auto-spin resumes
const INERTIA_DECAY = 2.5; // per second
const INERTIA_MIN = 0.02; // rad/s — below this the fling is considered finished

const GOLD = "255, 196, 0";

type Beacon = { origin: ClapOrigin; startedAt: number; static: boolean };

type Props = { recentOrigins?: ClapOrigin[] };

export default function FooterGlobe({ recentOrigins = [] }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recentRef = useRef<ClapOrigin[]>(recentOrigins);

  useEffect(() => {
    recentRef.current = recentOrigins;
  }, [recentOrigins]);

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
    let spin = -0.9; // start with Africa/Europe toward the front
    let tilt = TILT;
    let size = 0;
    // Clap focus: animates spin along the shortest arc to the clap's longitude
    // and tilt so the origin lands inside the visible top half of the globe.
    let focus: {
      fromSpin: number;
      deltaSpin: number;
      fromTilt: number;
      deltaTilt: number;
      startedAt: number;
    } | null = null;
    // Drag-to-spin state.
    let dragging = false;
    let pointerId = -1;
    let lastPointer = { x: 0, y: 0 };
    let lastMoveTime = 0;
    let velocity = 0; // rad/s, for the fling after release
    let lastInteraction = -Infinity; // rAF time of the last user-driven motion

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
    }

    function focusOnOrigin(origin: ClapOrigin) {
      const turn = Math.PI * 2;
      // spin = longitude − π/2 puts the longitude on the front-center meridian.
      const targetSpin = origin.longitude * DEG - Math.PI / 2;
      const deltaSpin = (((targetSpin - spin) % turn) + turn * 1.5) % turn - Math.PI;
      // Tilt so the origin's latitude sits in the visible band, not below the
      // page-bottom clip.
      const targetTilt = Math.min(
        TILT_MAX,
        Math.max(TILT_MIN, origin.latitude * DEG - FOCUS_TILT_OFFSET)
      );
      const deltaTilt = targetTilt - tilt;
      if (Math.abs(deltaSpin) < 0.01 && Math.abs(deltaTilt) < 0.01) return;
      focus = { fromSpin: spin, deltaSpin, fromTilt: tilt, deltaTilt, startedAt: performance.now() };
      velocity = 0;
    }

    function project(lon: number, lat: number, cosSpin: number, sinSpin: number) {
      const cosLat = Math.cos(lat);
      const x = cosLat * Math.cos(lon);
      const y = Math.sin(lat);
      const z = cosLat * Math.sin(lon);
      const x1 = x * cosSpin + z * sinSpin;
      const z1 = -x * sinSpin + z * cosSpin;
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);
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

      // Recent clap origins — small pulsing dots, front hemisphere only.
      const now = Date.now();
      const pulseTime = now / 1000;
      const visibleRecent = recentRef.current.slice(-MAX_RECENT_DOTS);
      for (let i = 0; i < visibleRecent.length; i += 1) {
        const origin = visibleRecent[i];
        const point = project(origin.longitude * DEG, origin.latitude * DEG, cosSpin, sinSpin);
        if (point.z <= 0) continue;
        // Fade toward the silhouette so dots never pop in at the edge.
        const edgeFade = Math.min(1, point.z * 3);
        const pulse = reducedMotion ? 0 : Math.sin(pulseTime * 2.2 + i * 1.7);
        ctx.fillStyle = `rgba(${GOLD}, ${(0.4 + 0.25 * pulse) * edgeFade})`;
        ctx.beginPath();
        ctx.arc(
          center + radius * point.x,
          center - radius * point.y,
          2.2 + Math.max(0, pulse) * 1.4,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // Light-pillar beacons at clap origins.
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

      if (focus) {
        const progress = Math.min(1, (time - focus.startedAt) / FOCUS_DURATION_MS);
        const eased = easeInOutCubic(progress);
        spin = focus.fromSpin + focus.deltaSpin * eased;
        tilt = focus.fromTilt + focus.deltaTilt * eased;
        if (progress >= 1) {
          focus = null;
          lastInteraction = time;
        }
      } else if (!dragging) {
        if (Math.abs(velocity) > INERTIA_MIN) {
          spin += velocity * delta;
          velocity *= Math.exp(-INERTIA_DECAY * delta);
          lastInteraction = time;
        } else if (time - lastInteraction >= AUTO_RESUME_MS) {
          spin += delta * SPIN_SPEED;
        }
      }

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
      // Paint immediately — a background tab pauses the rAF loop, and the
      // first frame should never wait on it.
      render();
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

    // Drag to spin: horizontal drag rotates, vertical drag nudges the tilt.
    // touch-action: pan-y keeps vertical page scrolling working on touch.
    function onPointerDown(event: PointerEvent) {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      focus = null;
      velocity = 0;
      lastPointer = { x: event.clientX, y: event.clientY };
      lastMoveTime = performance.now();
      el.setPointerCapture(event.pointerId);
      el.classList.add("is-dragging");
    }

    function onPointerMove(event: PointerEvent) {
      if (!dragging || event.pointerId !== pointerId) return;
      const dx = event.clientX - lastPointer.x;
      const dy = event.clientY - lastPointer.y;
      lastPointer = { x: event.clientX, y: event.clientY };
      const radius = Math.max(40, size * 0.46);
      const dSpin = dx / radius;
      spin += dSpin;
      tilt = Math.min(TILT_MAX, Math.max(TILT_MIN, tilt - dy / radius));

      const now = performance.now();
      const elapsed = (now - lastMoveTime) / 1000;
      if (elapsed > 0) velocity = 0.75 * velocity + 0.25 * (dSpin / elapsed);
      lastMoveTime = now;

      // Redraw here too: the rAF loop is paused in background tabs and while
      // the globe is offscreen, but a drag should always leave a live frame.
      render();
    }

    function onPointerEnd(event: PointerEvent) {
      if (!dragging || event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = -1;
      el.classList.remove("is-dragging");
      // A gesture that paused before release shouldn't fling the globe.
      if (performance.now() - lastMoveTime > 120) velocity = 0;
    }

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerEnd);
    el.addEventListener("pointercancel", onPointerEnd);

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
      } else {
        // Roll the globe so the clap's region sits front and center in the
        // visible top half.
        focusOnOrigin(origin);
      }
    });

    start();

    return () => {
      stop();
      observer.disconnect();
      visibility.disconnect();
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerEnd);
      el.removeEventListener("pointercancel", onPointerEnd);
      unsubscribe();
    };
  }, []);

  return (
    <div className="footer-globe" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
