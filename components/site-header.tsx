"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { contact, whatsappLink } from "@/data/contact";

const navItems = [
  { label: "Materials", href: "#materials" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 text-white">
      <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between border-b border-white/15 px-5 sm:px-8 lg:px-14">
        <a href="#home" aria-label="M I Group home" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center border border-lime/70 text-sm font-bold tracking-[-0.12em] text-lime">
            MI
          </span>
          <span className="text-[15px] font-semibold tracking-[0.08em]">{contact.companyName}</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-[13px] text-white/70 transition hover:text-lime">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 bg-lime px-4 py-3 text-[12px] font-semibold text-ink transition hover:bg-white md:flex"
        >
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-white/25 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="border-b border-white/10 bg-ink px-5 py-5 md:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/10 py-3 text-sm text-white/80 last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-lime px-4 py-3 text-xs font-semibold text-ink"
          >
            Contact on WhatsApp <ArrowUpRight size={15} />
          </a>
        </nav>
      )}
    </header>
  );
}
