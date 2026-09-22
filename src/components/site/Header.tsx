import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/venus-logo.png";

const NAV = [
  { label: "Home", href: "/" },
  { label: "The Universe", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Location", href: "/#location" },
];

export function Header({ brand }: { brand: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const contactHref = pathname.startsWith("/projects/") ? "#contact" : "/#contact";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "bg-black/94 backdrop-blur-xl border-b border-gold/25 shadow-lg py-2" : "bg-black/75 backdrop-blur-md py-3"}`}>
      <div className="container-luxe flex items-center justify-between gap-4">
        <Link to="/" aria-label={`${brand} home`} className="flex items-center group">
          <img src={logo} alt={brand} style={{ filter: "brightness(0) saturate(100%) invert(76%) sepia(31%) saturate(767%) hue-rotate(2deg) brightness(90%) contrast(88%)" }} className={`${scrolled ? "h-5 md:h-6" : "h-6 md:h-7"} w-auto object-contain transition-all duration-300`} />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="text-[13px] font-medium text-foreground/75 hover:text-gold transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={contactHref} className="inline-flex min-h-11 items-center px-3 sm:px-5 py-2 text-xs sm:text-[13px] font-semibold rounded-md text-black hover:brightness-110 transition" style={{ background: "var(--accent-red)" }}>
            Enquire Now
          </a>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-foreground">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${open ? "max-h-[70vh] opacity-100" : "max-h-0 opacity-0"} bg-black/98 backdrop-blur-xl border-t border-gold/25`}>
        <nav className="container-luxe py-3 grid gap-1" aria-label="Mobile navigation">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-foreground/80 hover:bg-muted hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
