import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 px-4 py-8 text-slate-300">
      <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/logo_dark.svg"
            alt="DreamHomes logo"
            className="h-7 w-auto"
          />
          <div className="text-xs">
            <p className="font-semibold text-slate-100">DreamHomes Studio</p>
            <p className="text-slate-400">
              Thoughtful, modern living in every square foot.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400"
        >
          <a href="#home" className="hover:text-sky-200">
            Home
          </a>
          <a href="#about" className="hover:text-sky-200">
            About
          </a>
          <a href="#projects" className="hover:text-sky-200">
            Projects
          </a>
          <a href="#testimonials" className="hover:text-sky-200">
            Testimonials
          </a>
          <a href="#contact" className="hover:text-sky-200">
            Contact
          </a>
        </nav>

        <div className="flex flex-col items-start gap-3 text-xs text-slate-400 md:items-end">
          <div className="flex gap-3">
            <a href="#" className="hover:text-sky-200">
              Instagram
            </a>
            <a href="#" className="hover:text-sky-200">
              Behance
            </a>
            <a href="#" className="hover:text-sky-200">
              LinkedIn
            </a>
          </div>
          <p>© {new Date().getFullYear()} DreamHomes Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


