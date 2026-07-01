import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X, MessageCircle, Calendar } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-18 py-3">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "text-primary bg-primary-soft"
                    : "text-foreground/80 hover:text-primary hover:bg-primary-soft/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={`tel:${site.phones[0]}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary-soft text-primary text-sm font-semibold hover:bg-primary/10 transition"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold shadow-soft hover:opacity-90 transition"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full gradient-brand text-white text-sm font-semibold shadow-glow hover:translate-y-[-1px] transition"
          >
            <Calendar className="h-4 w-4" /> Free Consultation
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full glass"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 glass">
          <div className="container-x py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-4 py-3 rounded-2xl text-[15px] font-medium hover:bg-primary-soft"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={`tel:${site.phones[0]}`} className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-primary-soft text-primary font-semibold">
                <Phone className="h-4 w-4" /> Call
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-secondary text-white font-semibold">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <Link to="/contact" className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl gradient-brand text-white font-semibold">
              <Calendar className="h-4 w-4" /> Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
