"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Programs", href: "#specializations" },
  { label: "How It Works", href: "#process" },
  { label: "Why Us", href: "#analytics" },
  { label: "Success Stories", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled ? "bg-white/90 backdrop-blur shadow-sm" : "bg-white/60 backdrop-blur"
      }`}
    >
      <nav className="container-xl flex items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-xl tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
            A
          </span>
          <span>
            Accredian <span className="text-brand-500">Enterprise</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a href="#contact" className="btn-primary">
            Enquire Now
          </a>
        </div>

        <button
          aria-label="Toggle navigation menu"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`h-0.5 w-6 bg-slate-800 transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-6 bg-slate-800 transition ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-6 bg-slate-800 transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="text-sm font-medium text-slate-600 hover:text-brand-600"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={handleLinkClick} className="btn-primary w-full">
              Enquire Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
