import { Link } from "react-router-dom";
import Butterfly from "../components/Butterfly";

const links = [
  { label: "Book", to: "/book" },
  { label: "Shop", to: "/shop" },
  { label: "Workshop", to: "/workshop" },
];

export default function Footer() {
  return (
    <footer className="relative bg-ash-bg-deep px-6 pb-10 pt-24 md:pt-32">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-16 md:gap-24">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Butterfly className="mb-6 h-6 w-8" />
            <h2 className="max-w-sm font-serif text-3xl leading-tight text-ash-ink md:text-4xl">
              Quiet work, made carefully.
            </h2>
          </div>

          <nav className="flex gap-10">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="nav-label border-b border-transparent pb-1 hover:border-ash-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-ash-line pt-8 text-xs text-ash-ink-soft md:flex-row md:items-center">
          <p>fifi poke · handpoke &amp; machine tattoo · new delhi</p>
          <p>&copy; {new Date().getFullYear()} fifi poke. all rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
