/**
 * Real photography, softened and tinted toward the ash palette, always at
 * its own natural aspect ratio — no aspect-ratio box, no object-fit
 * cropping. Two layout modes:
 *  - "stretch" (default): fills the container's width, height follows —
 *    for masonry/grid tiles where the container should feel intentional.
 *  - "contain": shrink-wraps to the image's intrinsic size, capped by
 *    max-width/max-height on `className` — for the uncropped detail view.
 */
export default function Photo({ src, alt = "", className = "", style = {}, fit = "stretch" }) {
  const contain = fit === "contain";
  return (
    <div
      className={`relative ${contain ? "inline-block" : "block"} ${className}`}
      style={style}
    >
      <img
        src={src}
        alt={alt}
        className={contain ? "block h-auto max-h-full w-auto max-w-full" : "block h-auto w-full"}
        style={{ filter: "grayscale(1) contrast(0.86) brightness(1.08)" }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: "#6b6862", mixBlendMode: "color", opacity: 0.4 }}
      />
    </div>
  );
}
