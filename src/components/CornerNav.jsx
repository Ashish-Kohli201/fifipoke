import { useState } from "react";
import { Link } from "react-router-dom";
import Butterfly from "./Butterfly";

const links = [
  { label: "Book", to: "/book" },
  { label: "Shop", to: "/shop" },
  { label: "Workshop", to: "/workshop" },
];

export default function CornerNav() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 md:bottom-8 md:right-8"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className={`flex flex-col items-end gap-2 transition-all duration-300 ease-out ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {links.map((l) => (
          <Link
            key={l.label}
            to={l.to}
            className="rounded-full bg-ash-ink px-4 py-2 text-[0.72rem] tracking-wide text-ash-bg"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <button
        type="button"
        aria-label="Site links"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ash-bg-deep text-ash-ink ring-1 ring-ash-line"
      >
        <Butterfly className="h-4 w-5" />
      </button>
    </div>
  );
}
