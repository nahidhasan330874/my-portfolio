"use client";

import { ArrowUpRight, Check, Copy, GitBranch, LucideBanknoteArrowDown, Mail, MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaLinkedinIn, FaMailBulk } from "react-icons/fa";
 

export default function Contact() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "nahidhasan1005004@gmail.com";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080B12] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute left-1/4 top-20 h-80 w-80 rounded-full bg-[#00FF9D]/5 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/5 blur-[150px]" />

      {/* Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.15] [background-image:linear-gradient(rgba(0,255,157,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,157,0.04)_1px,transparent_1px)] [background-size:70px_70px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#00FF9D]" />

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#00FF9D]">
              Contact Me
            </span>

            <span className="h-px w-10 bg-[#00FF9D]" />
          </div>

          <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-[#00FF9D]">great.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Have a project idea, an opportunity, or just want to say hello?
            Feel free to reach out. I&apos;d love to hear from you.
          </p>
        </div>

        {/* =====================================================
            CONTACT CONTENT
        ====================================================== */}

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          {/* LEFT SIDE */}
          <div
            className={`transition-all duration-1000 ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7 backdrop-blur-xl sm:p-8">
              {/* Glow */}
              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#00FF9D]/10 blur-3xl" />

              <div className="relative">
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00FF9D]/20 bg-[#00FF9D]/5 text-[#00FF9D]">
                  <MessageCircle size={25} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Get in touch
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  I&apos;m always open to discussing new projects, creative
                  ideas, collaboration opportunities or anything related to
                  web development.
                </p>

                {/* Email */}
                <div className="mt-8">
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-600">
                    Email
                  </p>

                  <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-[#00FF9D]/25">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00FF9D]/5 text-[#00FF9D]">
                      <Mail size={18} />
                    </div>

                    <a
                      href={`mailto:${email}`}
                      className="min-w-0 flex-1 truncate text-sm text-gray-300 transition-colors hover:text-[#00FF9D]"
                    >
                      {email}
                    </a>

                    <button
                      onClick={copyEmail}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-gray-500 transition-all hover:border-[#00FF9D]/30 hover:text-[#00FF9D]"
                      aria-label="Copy email"
                    >
                      {copied ? (
                        <Check size={16} />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  </div>

                  {copied && (
                    <p className="mt-2 text-xs text-[#00FF9D]">
                      Email copied!
                    </p>
                  )}
                </div>

                {/* Social Links */}
                <div className="mt-8">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gray-600">
                    Find me online
                  </p>

                  <div className="flex gap-3">
                    <SocialButton
                      href="https://github.com/nahidhasan330874"
                      label="GitHub"
                      icon={<FaGithub size={19} />}
                    />

                    <SocialButton
                      href="https://www.linkedin.com/in/nahid-hasan-a84589394"
                      label="LinkedIn"
                      icon={<FaLinkedinIn size={19} />}
                    />

                    <SocialButton
                      href={`mailto:${email}`}
                      label="Email"
                      icon={<Mail size={19} />}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div
            className={`transition-all delay-200 duration-1000 ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7 backdrop-blur-xl sm:p-8">
              {/* Top Glow */}
              <div className="absolute left-10 right-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00FF9D]/60 to-transparent" />

              <div className="mb-8">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FF9D]">
                  Start a conversation
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Have an idea?
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Send me an email and let&apos;s talk about it.
                </p>
              </div>

              {/* Email CTA */}
              <a
                href={`mailto:${email}?subject=Project%20Inquiry`}
                className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-[#00FF9D]/20 bg-[#00FF9D]/5 p-5 transition-all duration-500 hover:border-[#00FF9D]/50 hover:bg-[#00FF9D]/10 hover:shadow-[0_0_40px_rgba(0,255,157,0.08)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00FF9D] text-black transition-transform duration-300 group-hover:scale-110">
                    <Send size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Send an email
                    </p>

                    <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                      Let&apos;s talk about your project
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={21}
                  className="text-[#00FF9D] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* Social Cards */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <SocialCard
                  href="https://github.com/nahidhasan330874"
                  icon={<FaGithub size={20} />}
                  title="GitHub"
                  subtitle="View my repositories"
                />

                <SocialCard
                  href="https://www.linkedin.com/in/nahid-hasan-a84589394"
                  icon={<FaLinkedin size={20} />}
                  title="LinkedIn"
                  subtitle="Connect with me"
                />
              </div>

              {/* Availability */}
              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                <div className="relative flex h-9 w-9 items-center justify-center">
                  <span className="absolute h-3 w-3 animate-ping rounded-full bg-[#00FF9D]/30" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#00FF9D] shadow-[0_0_12px_#00FF9D]" />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-300">
                    Open to opportunities
                  </p>

                  <p className="mt-0.5 text-xs text-gray-600">
                    Available for interesting projects and collaborations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div
          className={`mt-16 text-center transition-all delay-500 duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gray-600">
            Thanks for visiting my portfolio
          </p>

          <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-transparent via-[#00FF9D]/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SOCIAL BUTTON
========================================================= */

function SocialButton({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/5 hover:text-[#00FF9D] hover:shadow-[0_0_20px_rgba(0,255,157,0.1)]"
    >
      {icon}
    </a>
  );
}

/* =========================================================
   SOCIAL CARD
========================================================= */

function SocialCard({ href, icon, title, subtitle }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#00FF9D]/25 hover:bg-[#00FF9D]/[0.03]"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-gray-400 transition-colors duration-300 group-hover:bg-[#00FF9D]/10 group-hover:text-[#00FF9D]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-gray-200">
          {title}
        </p>

        <p className="mt-0.5 truncate text-xs text-gray-600">
          {subtitle}
        </p>
      </div>

      <ArrowUpRight
        size={16}
        className="text-gray-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00FF9D]"
      />
    </a>
  );
}