import { useEffect, useRef, useState } from "react";
import Placeholder from "./Placeholder";

const CANVAS_WIDTH = 2500;
const MAX_SPEED = 9; // px per frame at the extreme edge

const tiles = [
  { x: 40, y: 40, w: 240, h: 300, rotate: -4, tone: "a" },
  { x: 300, y: 160, w: 200, h: 260, rotate: 5, tone: "b" },
  { x: 520, y: 20, w: 280, h: 340, rotate: -2, tone: "c" },
  { x: 830, y: 200, w: 220, h: 280, rotate: 4, tone: "d" },
  { x: 1080, y: 60, w: 260, h: 320, rotate: -5, tone: "a" },
  { x: 1360, y: 220, w: 240, h: 260, rotate: 3, tone: "b" },
  { x: 1620, y: 40, w: 220, h: 300, rotate: -3, tone: "c" },
  { x: 1860, y: 180, w: 280, h: 320, rotate: 5, tone: "d" },
  { x: 2140, y: 60, w: 230, h: 280, rotate: -4, tone: "b" },
  { x: 220, y: 440, w: 200, h: 220, rotate: 3, tone: "c" },
  { x: 950, y: 460, w: 220, h: 220, rotate: -3, tone: "a" },
  { x: 1750, y: 460, w: 200, h: 220, rotate: 4, tone: "d" },
];

export default function ScatteredWall() {
  const viewportRef = useRef(null);
  const canvasRef = useRef(null);
  const posRef = useRef(0);
  const velocityRef = useRef(0);
  const rafRef = useRef(null);
  const [desktopMode, setDesktopMode] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setDesktopMode(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!desktopMode) return;
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewport || !canvas) return;

    const tick = () => {
      if (velocityRef.current !== 0) {
        const minX = viewport.clientWidth - CANVAS_WIDTH;
        posRef.current = Math.min(
          0,
          Math.max(minX, posRef.current + velocityRef.current)
        );
        canvas.style.transform = `translateX(${posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    const onMove = (e) => {
      const rect = viewport.getBoundingClientRect();
      const xFrac = (e.clientX - rect.left) / rect.width;
      const centered = xFrac - 0.5; // -0.5 (left edge) .. 0.5 (right edge)
      velocityRef.current = -centered * 2 * MAX_SPEED;
    };
    const onLeave = () => {
      velocityRef.current = 0;
    };

    viewport.addEventListener("mousemove", onMove);
    viewport.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(rafRef.current);
      viewport.removeEventListener("mousemove", onMove);
      viewport.removeEventListener("mouseleave", onLeave);
    };
  }, [desktopMode]);

  return (
    <div
      ref={viewportRef}
      className={`relative h-[62vh] w-full ${
        desktopMode ? "overflow-hidden" : "overflow-x-auto overflow-y-hidden no-scrollbar"
      }`}
      style={{ touchAction: desktopMode ? "none" : "pan-x" }}
    >
      <div
        ref={canvasRef}
        className="relative h-full"
        style={{ width: CANVAS_WIDTH }}
      >
        {tiles.map((tile, i) => (
          <div
            key={i}
            className="absolute shadow-none"
            style={{
              left: tile.x,
              top: tile.y,
              width: tile.w,
              height: tile.h,
              transform: `rotate(${tile.rotate}deg)`,
            }}
          >
            <Placeholder tone={tile.tone} className="h-full w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
