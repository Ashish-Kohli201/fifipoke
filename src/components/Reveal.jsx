import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsapSetup";

/**
 * Fades + lifts children in as they enter the viewport. Pass `lines` to
 * stagger an array of strings (each becomes its own animated line) instead
 * of animating `children` as a single block.
 */
export default function Reveal({
  children,
  lines,
  as: Tag = "div",
  lineTag: LineTag = "span",
  className = "",
  lineClassName = "",
  delay = 0,
  y = 22,
  stagger = 0.12,
  start = "top 82%",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = lines ? el.querySelectorAll(".reveal-line") : el;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power2.out",
          stagger: lines ? stagger : 0,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [lines, delay, y, stagger, start]);

  if (lines) {
    return (
      <Tag ref={ref} className={className}>
        {lines.map((line, i) => (
          <LineTag key={i} className={`reveal-line inline-block ${lineClassName}`}>
            {line}
          </LineTag>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
