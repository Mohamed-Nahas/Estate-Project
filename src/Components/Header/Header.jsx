import React, { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      id="home"
      className="relative w-full bg-slate-950 text-slate-50 shadow"
    >
      {/* background effect */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.25),transparent_55%),radial-gradient(circle_at_bottom,rgba(129,140,248,0.18),transparent_55%)]" />

      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <img src="/logo.svg" alt="Logo" className="h-8 w-auto" />
          <span className="hidden sm:inline text-sm font-semibold">
            DreamHomes
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="rounded-full border border-slate-700 px-4 py-1.5 text-xs hover:border-sky-400">
            Sign in
          </button>
          <a
            href="#contact"
            className="rounded-full bg-sky-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden rounded-full border border-slate-700 p-2"
        >
          {isOpen ? <IoMdClose size={20} /> : <CiMenuBurger size={20} />}
        </button>
      </div>

      {/* Mobile menu (NOT fixed – moves with page) */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-2 px-4 py-4 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-900 hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-3 px-4 pb-4">
            <button className="flex-1 rounded-full border border-slate-700 py-2 text-xs">
              Sign in
            </button>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex-1 rounded-full bg-sky-500 py-2 text-xs font-semibold text-slate-950 text-center"
            >
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
export default Header;
