/**
 * Real photography, softened and tinted toward the ash palette. Source
 * photos are black-and-white; `mix-blend-mode: color` imposes the ash hue
 * on top of the original luminance so they read as faded, not stark mono.
 */
export default function Photo({ src, alt = "", ratio, className = "", style = {} }) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        style={{ filter: "grayscale(1) contrast(0.86) brightness(1.08)" }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: "#6b6862", mixBlendMode: "color", opacity: 0.4 }}
      />
    </div>
  );
}
