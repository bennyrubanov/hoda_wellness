"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TELEGRAM_URL } from "./telegram";

const navLinks = [
  { label: "Our Approach", href: "/#pillars" },
  { label: "Programs", href: "/programs" },
  { label: "Team", href: "/#team" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: TELEGRAM_URL },
  { label: "Contact", href: "/#contact" },
];

function NavLink({
  link,
  className,
  onClick,
}: {
  link: { label: string; href: string };
  className: string;
  onClick?: () => void;
}) {
  const isExternal = link.href.startsWith("http");
  const isHash = link.href.includes("#");

  if (isExternal) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {link.label}
      </a>
    );
  }

  if (isHash) {
    return (
      <a
        href={link.href}
        className={className}
        onClick={(e) => {
          const hash = link.href.split("#")[1];
          const el = document.getElementById(hash);
          if (el) {
            e.preventDefault();
            el.scrollIntoView({ behavior: "smooth" });
          }
          onClick?.();
        }}
      >
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-sm shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav
        className="w-full px-6 lg:px-10 flex items-center justify-between h-20 overflow-visible"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 relative z-10 mt-4">
          <Image
            src={scrolled ? "/LogoHodaHorizontalGreen.png" : "/LogoHodaHorizontalWhite.png"}
            alt="HODA Wellness Group"
            width={500}
            height={500}
            className="h-36 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                link={link}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-[#5B7461] ${
                  scrolled ? "text-[#2E2A26]" : "text-white/90"
                }`}
              />
            </li>
          ))}
        </ul>

        {/* CTA */}
        <NavLink
          link={{ label: "Book Consultation", href: "/#contact" }}
          className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-[#5B7461] text-white text-sm font-medium tracking-wide hover:bg-[#4a6050] transition-colors duration-200"
        />

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden p-2 rounded-full transition-colors ${
            scrolled ? "text-[#2E2A26]" : "text-white bg-black/25 backdrop-blur-sm"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#FAF7F2]/98 backdrop-blur-sm border-t border-[#E7DFD3] px-6 py-4 relative z-20">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  link={link}
                  className="block w-full text-left text-[#2E2A26] text-base font-medium py-1 hover:text-[#5B7461] transition-colors"
                  onClick={() => setMenuOpen(false)}
                />
              </li>
            ))}
            <li>
              <NavLink
                link={{ label: "Book Consultation", href: "/#contact" }}
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#5B7461] text-white text-sm font-medium mt-2"
                onClick={() => setMenuOpen(false)}
              />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
