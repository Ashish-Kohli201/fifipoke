import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsapSetup";
import Placeholder from "./Placeholder";
import Photo from "./Photo";

export default function GalleryTile({ item, onOpen }) {
  const tileRef = useRef(null);

  useEffect(() => {
    const el = tileRef.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const rotX = gsap.quickTo(el, "rotateX", { duration: 0.4, ease: "power3.out" });
    const rotY = gsap.quickTo(el, "rotateY", { duration: 0.4, ease: "power3.out" });
    const lift = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(px * 6);
      rotX(-py * 6);
      lift(-6);
    };
    const onLeave = () => {
      rotX(0);
      rotY(0);
      lift(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={tileRef}
      className="masonry-item group relative cursor-pointer overflow-hidden"
      style={{ perspective: 800, transformStyle: "preserve-3d" }}
      onClick={() => onOpen(item)}
    >
      {item.photo ? (
        <Photo
          src={item.photo}
          alt={item.label}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <Placeholder
          tone={item.tone}
          ratio={item.ratio || "4/5"}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          label={item.label}
        />
      )}
    </div>
  );
}
