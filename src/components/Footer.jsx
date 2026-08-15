"use client";

import { ArrowUpRight, GitBranch, Heart, LucideBanknoteArrowDown, Mail } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
 

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  // { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#06090F]">
      {/* =====================================================
          BACKGROUND GLOW
      ====================================================== */}

      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[500px] -translate-x-1/2 rounded-full bg-[#00FF9D]/5 blur-[130px]" />

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* =================================================
              BRAND
          ================================================== */}

          <div>
            <Link
              href="#home"
              className="group inline-block text-2xl font-bold tracking-tight"
            >
              <span className="text-white">Nahid</span>
              <span className="text-[#00FF9D]">.</span>

              <span className="ml-3 inline-block h-[2px] w-0 bg-[#00FF9D] align-middle transition-all duration-300 group-hover:w-8" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
              Frontend / Full Stack Developer passionate about building modern,
              responsive and meaningful digital experiences.
            </p>

            {/* Social */}
            <div className="mt-7 flex gap-3">
              <SocialLink
                href="https://github.com/nahidhasan330874"
                label="GitHub"
                icon={<FaGithub size={17} />}
              />

              <SocialLink
                href="https://www.linkedin.com/in/nahid-hasan-a84589394"
                label="LinkedIn"
                icon={<FaLinkedin size={17} />}
              />

              <SocialLink
                href="mailto:nahidhasan1005004@gmail.com"
                label="Email"
                icon={<Mail size={17} />}
              />
            </div>
          </div>

          {/* =================================================
              QUICK LINKS
          ================================================== */}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit items-center gap-1.5 text-sm text-gray-500 transition-colors duration-300 hover:text-[#00FF9D]"
                >
                  <span>{link.name}</span>

                  <ArrowUpRight
                    size={12}
                    className="translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* =================================================
              CONTACT
          ================================================== */}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Let&apos;s Connect
            </h3>

            <p className="mt-5 text-sm leading-6 text-gray-500">
              Have an idea or project in mind? Let&apos;s create something
              awesome together.
            </p>

            <a
              href="mailto:nahidhasan1005004@gmail.com"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition-colors hover:text-[#00FF9D]"
            >
              <Mail
                size={16}
                className="text-[#00FF9D]"
              />

              <span className="break-all">
                nahidhasan1005004@gmail.com
              </span>

              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* =====================================================
            DIVIDER
        ====================================================== */}

        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* =====================================================
            BOTTOM
        ====================================================== */}

        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          {/* Copyright */}
          <p className="flex items-center gap-1.5 text-xs text-gray-600 sm:text-sm">
            © {currentYear} Nahid Hasan. Made with
            <Heart
              size={13}
              className="fill-[#00FF9D] text-[#00FF9D]"
            />
            and code.
          </p>

          {/* Back To Top */}
          <Link
            href="#home"
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-gray-500 transition-all duration-300 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/5 hover:text-[#00FF9D]"
          >
            Back to top

            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 transition-all duration-300 group-hover:bg-[#00FF9D]/10">
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>
        </div>
      </div>

      {/* =====================================================
          BOTTOM NEON LINE
      ====================================================== */}

      <div className="relative h-px w-full overflow-hidden bg-white/5">
        <div className="footer-line absolute left-0 top-0 h-full w-1/4 bg-gradient-to-r from-transparent via-[#00FF9D] to-transparent" />
      </div>
    </footer>
  );
}

/* =========================================================
   SOCIAL LINK
========================================================= */

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/5 hover:text-[#00FF9D] hover:shadow-[0_0_20px_rgba(0,255,157,0.1)]"
    >
      {icon}
    </a>
  );
}