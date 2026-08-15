"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  // { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = navItems
        .map((item) => document.querySelector(item.href))
        .filter(Boolean);

      let current = "Home";

      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top;

        if (top <= 150) {
          current =
            navItems.find((item) => item.href === `#${section.id}`)?.name ||
            current;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (name) => {
    setActive(name);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "bg-[#080B12]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="#home"
          onClick={() => handleClick("Home")}
          className="group relative text-2xl font-bold tracking-tight"
        >
          <span className="text-white">Nahid</span>
          <span className="text-[#00FF9D]">.</span>

          {/* Logo underline animation */}
          <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#00FF9D] transition-all duration-300 group-hover:w-full" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => handleClick(item.name)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === item.name
                  ? "text-[#00FF9D]"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {/* Animated active background */}
              {active === item.name && (
                <span className="absolute inset-0 -z-10 rounded-full bg-[#00FF9D]/10 shadow-[0_0_20px_rgba(0,255,157,0.12)]" />
              )}

              <span className="relative z-10">{item.name}</span>

              {/* Active indicator */}
              {active === item.name && (
                <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]" />
              )}
            </Link>
          ))}
        </div>

        {/* Resume Button */}
        <div className="hidden md:block">
          <a
            href="/resume.pdf"
            download
            className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-[#00FF9D]/40 px-5 py-2.5 text-sm font-semibold text-[#00FF9D] transition-all duration-300 hover:border-[#00FF9D] hover:shadow-[0_0_25px_rgba(0,255,157,0.2)]"
          >
            {/* Animated background */}
            <span className="absolute inset-0 -translate-x-full bg-[#00FF9D] transition-transform duration-500 group-hover:translate-x-0" />

            <Download
              size={16}
              className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-black"
            />

            <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
              Resume
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white transition-all duration-300 hover:border-[#00FF9D]/50 hover:text-[#00FF9D] md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#080B12]/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-1 px-5 py-5">
          {navItems.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => handleClick(item.name)}
              className={`group flex items-center justify-between rounded-xl px-4 py-3 transition-all duration-300 ${
                active === item.name
                  ? "bg-[#00FF9D]/10 text-[#00FF9D]"
                  : "text-gray-300 hover:bg-white/5 hover:text-white"
              }`}
              style={{
                transitionDelay: isOpen ? `${index * 40}ms` : "0ms",
              }}
            >
              <span>{item.name}</span>

              <span className="translate-x-[-8px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                →
              </span>
            </Link>
          ))}

          {/* Mobile Resume */}
          <a
            href="/resume.pdf"
            download
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#00FF9D] px-4 py-3 font-semibold text-black transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,157,0.3)]"
          >
            <Download size={17} />
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}