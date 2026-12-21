import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/venus-logo.webp";

const NAV = [
  { label: "Home", href: "/" },
  { label: "The Universe", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Locations", href: "/locations/nehrunagar" },
  { label: "3 BHK", href: "/3-bhk-ahmedabad" },
  { label: "4 BHK", href: "/luxury-4bhk-ahmedabad" },
  { label: "5 BHK", href: "/luxury-5bhk-ahmedabad" },
  { label: "Insights", href: "/insights" },
];

export function Header({ brand }: { brand: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const contactHref =
    pathname === "/" || pathname.startsWith("/insights") ? "/#contact" : "#contact";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "bg-black/94 backdrop-blur-xl border-b border-gold/25 shadow-lg py-2" : "bg-black/75 backdrop-blur-md py-3"}`}
    >
      <div className="container-luxe flex items-center justify-between gap-4">
        <Link to="/" aria-label={`${brand} home`} className="flex items-center group">
          <img
            src={logo}
            alt={brand}
            width={256}
            height={60}
            className={`${scrolled ? "h-5 md:h-6" : "h-6 md:h-7"} w-auto object-contain transition-all duration-300`}
          />
        </Link>

        <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="text-[13px] font-medium text-foreground/75 hover:text-gold transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={contactHref}
            className="inline-flex min-h-11 items-center px-3 sm:px-5 py-2 text-xs sm:text-[13px] font-semibold rounded-md text-black hover:brightness-110 transition"
            style={{ background: "var(--accent-red)" }}
          >
            Enquire Now
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center text-foreground"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={`xl:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${open ? "max-h-[70vh] opacity-100" : "max-h-0 opacity-0"} bg-black/98 backdrop-blur-xl border-t border-gold/25`}
      >
        <nav className="container-luxe py-3 grid gap-1" aria-label="Mobile navigation">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-foreground/80 hover:bg-muted hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
