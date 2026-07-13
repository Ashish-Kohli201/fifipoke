import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import workshop1 from "../assets/images/workshop-1.jpg";
import workshop2 from "../assets/images/workshop-2.jpg";
import workshop3 from "../assets/images/workshop-3.jpg";
import workshop4 from "../assets/images/workshop-4.jpg";
import workshop5 from "../assets/images/workshop-5.jpg";
import workshop6 from "../assets/images/workshop-6.jpg";
import workshop7 from "../assets/images/workshop-7.jpg";
import workshop8 from "../assets/images/workshop-8.jpg";
import workshop9 from "../assets/images/workshop-9.jpg";

const CANVAS_WIDTH = 2950;
const MAX_SPEED = 9; // px per frame at the extreme edge

// Each tile gets a target width; height follows the photo's own aspect
// ratio (Photo renders h-auto) — nothing is cropped or forced into a box.
const tiles = [
  { x: 40, y: 60, width: 300, rotate: -4, src: workshop1, label: "workshop — kit &amp; flash sheets" },
  { x: 380, y: 240, width: 210, rotate: 5, src: workshop2, label: "workshop — set your vibe" },
  { x: 630, y: 20, width: 340, rotate: -3, src: workshop3, label: "workshop — group session" },
  { x: 1010, y: 300, width: 250, rotate: 4, src: workshop4, label: "workshop — hand practice" },
  { x: 1300, y: 60, width: 190, rotate: -5, src: workshop5, label: "workshop — welcome poster" },
  { x: 1530, y: 320, width: 270, rotate: 3, src: workshop6, label: "workshop — before we start" },
  { x: 1840, y: 40, width: 300, rotate: -4, src: workshop7, label: "workshop — live demonstration" },
  { x: 2180, y: 300, width: 320, rotate: 4, src: workshop8, label: "workshop — full circle" },
  { x: 2560, y: 90, width: 260, rotate: -3, src: workshop9, label: "workshop — mid-session" },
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
            className="absolute"
            style={{
              left: tile.x,
              top: tile.y,
              width: tile.width,
              transform: `rotate(${tile.rotate}deg)`,
            }}
          >
            <Photo src={tile.src} alt={tile.label} />
          </div>
        ))}
      </div>
    </div>
  );
}
