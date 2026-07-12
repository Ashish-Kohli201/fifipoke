import { Link } from "react-router-dom";

const BRUSH_PATH =
  "M4,35 C10,10 25,55 45,38 C65,20 80,58 105,40 C130,22 148,55 175,36 C200,18 220,54 245,38 C262,27 275,45 288,34 C293,30 296,38 296,35 L296,66 C200,70 100,70 4,64 Z";

/**
 * Outlined at rest; an irregular ink-brush stroke wipes in behind the label
 * on hover, flipping the text to the light tone. Renders as a Link (`to`),
 * anchor (`href`), or plain button.
 */
export default function InkButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  className = "",
}) {
  const classes = `group relative isolate inline-flex items-center justify-center overflow-hidden rounded-sm border border-ash-ink px-9 py-4 ${className}`;

  const content = (
    <>
      <svg
        className="absolute inset-0 h-full w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
        viewBox="0 0 300 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={BRUSH_PATH} fill="#37362F" />
      </svg>
      <span className="nav-label relative z-10 tracking-[0.12em] transition-colors duration-300 group-hover:text-ash-bg">
        {children}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
