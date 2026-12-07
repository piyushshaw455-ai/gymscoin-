import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { site } from "../data/content";
import { cn } from "../utils/cn";

const links = [
  { to: "/", label: "Home" },
  { to: "/programs", label: "Programs & Facilities" },
  { to: "/membership", label: "Membership" },
  { to: "/trainers", label: "Trainers & Transformations" },
  { to: "/contact", label: "Contact & Location" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          : "bg-gradient-to-b from-black/70 to-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        <Link to="/" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-white">
            AURUM
          </span>
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-gold group-hover:text-gold-light transition-colors">
            Athletics
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative px-3 py-2 text-sm font-medium tracking-wide transition-colors",
                  isActive ? "text-white" : "text-white/70 hover:text-white",
                  "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-crimson after:to-gold after:transition-transform after:duration-300 hover:after:scale-x-100",
                  isActive && "after:scale-x-100"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold hover:bg-gold hover:text-black transition-all duration-300"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden relative h-10 w-10 rounded-full border border-white/15 bg-white/5 text-white hover:border-gold/50 transition-colors"
        >
          <span
            className={cn(
              "absolute left-1/2 top-1/2 block h-[2px] w-5 -translate-x-1/2 bg-current transition-all",
              open ? "rotate-45" : "-translate-y-[6px]"
            )}
          />
          <span
            className={cn(
              "absolute left-1/2 top-1/2 block h-[2px] w-5 -translate-x-1/2 -translate-y-1/2 bg-current transition-all",
              open ? "opacity-0" : "opacity-100"
            )}
          />
          <span
            className={cn(
              "absolute left-1/2 top-1/2 block h-[2px] w-5 -translate-x-1/2 bg-current transition-all",
              open ? "-rotate-45" : "translate-y-[6px]"
            )}
          />
        </button>
      </nav>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "max-h-[520px] border-t border-white/10" : "max-h-0"
        )}
      >
        <div className="bg-black/95 backdrop-blur-xl px-4 sm:px-6 py-4 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "block rounded-lg px-4 py-3 text-base font-medium transition-colors",
                  isActive
                    ? "bg-white/5 text-white border border-gold/20"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-crimson to-crimson-light px-4 py-3 font-semibold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden>
      <path d="M19.11 17.53c-.27-.14-1.6-.79-1.84-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.64 1.11 2.82c.14.18 1.93 2.95 4.68 4.14.65.28 1.16.45 1.56.58.66.21 1.25.18 1.72.11.53-.08 1.6-.65 1.82-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32zM16.02 5.33c-5.88 0-10.66 4.78-10.66 10.66 0 1.88.49 3.72 1.43 5.34l-1.52 5.56 5.69-1.49a10.6 10.6 0 0 0 5.06 1.29h.01c5.88 0 10.66-4.78 10.66-10.66 0-2.85-1.11-5.52-3.13-7.54a10.58 10.58 0 0 0-7.54-3.16zm0 19.5h-.01a8.84 8.84 0 0 1-4.51-1.24l-.32-.19-3.38.89.9-3.29-.21-.34a8.84 8.84 0 1 1 7.53 4.17z" />
    </svg>
  );
}