import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Crown } from "lucide-react";

const links = [
  { to: "/", label: "Giới thiệu", end: true },
  { to: "/du-an", label: "Dự án" },
  { to: "/tong-ket", label: "Tổng kết" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-5"}`}>
      <div className="container-x">
        <nav className={`flex items-center justify-between px-6 py-3 transition-all duration-300 ${
          scrolled ? "border border-noir-border/60 bg-champagne/95 shadow-soft backdrop-blur-md" : "bg-transparent"
        }`}>
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-8 w-8 place-items-center border border-brand-400/60 text-brand-500">
              <Crown className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-semibold tracking-wide text-ink">
              HTT <span className="text-brand-500">·</span> <span className="text-sm font-normal text-ink-muted">Portfolio</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `block px-5 py-2 text-[10px] font-semibold uppercase tracking-luxe transition-all ${
                      isActive
                        ? "border-b border-brand-500 text-brand-600"
                        : "text-ink-muted hover:text-ink"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            className="grid h-9 w-9 place-items-center text-ink-muted hover:text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Mở menu"
            type="button"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-1 border border-noir-border/40 bg-champagne/98 p-3 shadow-card backdrop-blur-md md:hidden"
            >
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 text-[10px] font-semibold uppercase tracking-luxe ${
                        isActive ? "text-brand-600" : "text-ink-muted"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
