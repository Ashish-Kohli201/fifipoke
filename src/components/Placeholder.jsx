const TONES = {
  a: "linear-gradient(155deg, #d8d6cd 0%, #c7c5bc 45%, #b9b7ad 100%)",
  b: "linear-gradient(160deg, #dad8d0 0%, #cac8bf 50%, #bcbab0 100%)",
  c: "linear-gradient(145deg, #d4d2c9 0%, #c2c0b6 55%, #aeaca2 100%)",
  d: "linear-gradient(170deg, #dedcd4 0%, #cecdc3 50%, #c0beb4 100%)",
};

/**
 * Stand-in for a real photograph. Swap the parent's background-image
 * for an actual asset later — the label names the shot this represents.
 */
export default function Placeholder({
  tone = "a",
  ratio,
  label,
  className = "",
  style = {},
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        aspectRatio: ratio,
        backgroundImage: TONES[tone] || TONES.a,
        ...style,
      }}
    >
      {label && (
        <span className="eyebrow absolute bottom-3 left-3 opacity-40 !text-[10px]">
          {label}
        </span>
      )}
    </div>
  );
}
