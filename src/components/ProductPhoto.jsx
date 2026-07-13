/**
 * Real color product photography (studio shots on a black backdrop) — a
 * different treatment than Photo.jsx, which is built for the black-and-
 * white portrait/tattoo photos. Here we keep the actual color but soften
 * contrast and lift the blacks so the stark backdrop reads as faded
 * charcoal rather than a stark high-contrast block, and pull the
 * saturation down slightly toward the ash palette. No cropping: the image
 * always renders at its own natural aspect ratio.
 */
export default function ProductPhoto({ src, alt = "", className = "", style = {} }) {
  return (
    <div className={`relative block ${className}`} style={style}>
      <img
        src={src}
        alt={alt}
        className="block h-auto w-full"
        style={{ filter: "saturate(0.8) contrast(0.86) brightness(1.14)" }}
      />
    </div>
  );
}
