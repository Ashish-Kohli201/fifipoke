import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsapSetup";
import Placeholder from "../components/Placeholder";
import Butterfly from "../components/Butterfly";

export default function Hero() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-ash-fill"
    >
      <div ref={imgRef} className="absolute inset-0 -top-[6%] h-[112%] w-full">
        <Placeholder
          tone="a"
          className="h-full w-full"
          label="photo — fifi at work, soft/faded color"
        />
      </div>

      <div className="absolute inset-0 bg-ash-ink/[0.04]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
        <Butterfly className="h-9 w-11" />
        <h1 className="font-serif text-[13vw] leading-none tracking-tight text-ash-ink sm:text-6xl md:text-7xl">
          fifi poke
        </h1>
        <p className="eyebrow">handpoke &amp; machine tattoo · new delhi</p>
      </div>
    </section>
  );
}
