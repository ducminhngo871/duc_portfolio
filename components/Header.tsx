"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import NavLinks from "@/components/NavLinks";
import ThemeToggle from "@/components/ThemeToggle";
import ViewSwitcher from "@/components/ViewSwitcher";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50 bg-bg/90 backdrop-blur border-b border-border">
      <div className="site-header-row max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="site-brand group flex items-center gap-2.5 text-text hover:text-accent transition-colors"
          aria-label="Duc (Daniel) Ngo — home"
        >
          <Image
            src="/images/logo.svg"
            alt=""
            width={32}
            height={32}
            className="rounded-lg shadow-sm transition-transform group-hover:scale-105"
            priority
          />
          <span className="font-semibold text-sm tracking-tight">
            Duc (Daniel) Ngo
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="desktop-nav hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <NavLinks
            linkClassName="text-sm transition-colors"
            activeClassName="text-accent font-medium"
            idleClassName="text-muted hover:text-text"
          />
          <a
            href="mailto:ducminhngo871@gmail.com"
            className="text-sm bg-accent text-white px-4 py-1.5 rounded-full hover:bg-accent-dark transition-colors"
          >
            Contact
          </a>
          <ViewSwitcher />
          <ThemeToggle />
        </nav>

        {/* Mobile controls */}
        <div className="mobile-controls flex items-center gap-1 lg:hidden">
        <ViewSwitcher />
        <ThemeToggle />
        <button
          className="p-2 text-muted hover:text-text transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4l12 12M16 4L4 16" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 5h14M3 10h14M3 15h14" strokeLinecap="round" />
            </svg>
          )}
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu lg:hidden border-t border-border bg-bg">
          <nav className="max-w-5xl mx-auto px-6 py-4 flex flex-col gap-3" aria-label="Mobile navigation">
            <NavLinks
              showHome
              onNavigate={() => setMenuOpen(false)}
              linkClassName="text-sm py-1 transition-colors"
              activeClassName="text-accent font-medium"
              idleClassName="text-muted hover:text-text"
            />
            <a
              href="mailto:ducminhngo871@gmail.com"
              className="text-sm text-accent font-medium py-1"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
