import { Link, NavLink } from "react-router-dom";
import Butterfly from "./Butterfly";

const links = [
  { label: "home", to: "/" },
  { label: "shop", to: "/shop" },
  { label: "book", to: "/book" },
  { label: "workshop", to: "/workshop" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-ash-line bg-ash-bg">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-3">
          <Butterfly className="h-4 w-5" />
          <span className="font-serif text-lg text-ash-ink">fifi poke</span>
        </Link>

        <nav className="flex items-center gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `nav-label border-b pb-1 ${
                  isActive ? "border-ash-ink" : "border-transparent hover:border-ash-line"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
