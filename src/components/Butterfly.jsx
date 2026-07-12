import butterflyMark from "../assets/images/butterfly.png";

/**
 * Real hand-drawn mark, scanned on white — mix-blend-mode:multiply drops
 * the white background out against whatever sits behind it. The artwork's
 * outer tendrils are too fine to read at icon sizes, so we crop into the
 * denser central cluster via an oversized, cover-fit image in a clipped box.
 */
export default function Butterfly({ className = "" }) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <img
        src={butterflyMark}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ mixBlendMode: "multiply", transform: "scale(1.9)" }}
      />
    </span>
  );
}
