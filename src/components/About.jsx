"use client";

import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Rocket,
  Lightbulb,
  Heart,
  ArrowUpRight,
} from "lucide-react";

export default function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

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

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description:
        "I focus on writing clean, reusable and maintainable code that is easy to understand and scale.",
    },
    {
      icon: Rocket,
      title: "Modern Web",
      description:
        "I enjoy building fast, responsive and modern web applications using React and Next.js.",
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description:
        "I love turning challenging problems into simple, practical and user-friendly solutions.",
    },
    {
      icon: Heart,
      title: "Passion",
      description:
        "For me, programming is not just a skill. I genuinely enjoy learning, experimenting and creating.",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080B12] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-[#00FF9D]/5 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/5 blur-[140px]" />

      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div
          className={`mb-16 transition-all duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#00FF9D]" />

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#00FF9D]">
              About Me
            </span>
          </div>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Turning ideas into{" "}
            <span className="text-[#00FF9D]">digital experiences.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            A little bit about who I am, what I do, and why I love building
            things for the web.
          </p>
        </div>

        {/* Main About Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left - Story */}
          <div
            className={`transition-all duration-1000 delay-150 ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-12 opacity-0"
            }`}
          >
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.025] p-7 backdrop-blur-xl sm:p-9">
              {/* Top glow */}
              <div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00FF9D]/60 to-transparent" />

              <span className="mb-5 inline-block text-sm font-medium text-[#00FF9D]">
                My Journey
              </span>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                From curiosity to{" "}
                <span className="text-[#00FF9D]">code.</span>
              </h3>

              <div className="mt-6 space-y-5 text-[15px] leading-7 text-gray-400 sm:text-base">
                <p>
                  My programming journey started with curiosity about how
                  websites work behind the scenes. What began with simple
                  HTML and CSS gradually turned into a passion for creating
                  complete web experiences.
                </p>

                <p>
                  As I continued learning, I explored JavaScript, React and
                  Next.js. Every project gave me a new opportunity to solve
                  problems, understand users and improve the way I write code.
                </p>

                <p>
                  Today, I enjoy building responsive and interactive
                  applications where design, performance and functionality
                  work together. I am always looking for new technologies and
                  better ways to turn ideas into useful products.
                </p>
              </div>

              {/* Small Stats */}
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-7">
                <Stat number="10+" label="Projects" />
                <Stat number="3+" label="Tech Areas" />
                <Stat number="100%" label="Passion" />
              </div>
            </div>
          </div>

          {/* Right - Personality */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-12 opacity-0"
            }`}
          >
            <div className="mb-8">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                What I Enjoy
              </span>

              <h3 className="mt-3 text-3xl font-bold text-white">
                More than just{" "}
                <span className="text-[#00FF9D]">coding.</span>
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:-translate-y-2 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/[0.04] ${
                      visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                    }`}
                    style={{
                      transitionDelay: `${450 + index * 100}ms`,
                    }}
                  >
                    {/* Hover Glow */}
                    <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#00FF9D]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative">
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#00FF9D]/15 bg-[#00FF9D]/5 text-[#00FF9D] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#00FF9D]/10">
                        <Icon size={21} />
                      </div>

                      <h4 className="font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div
          className={`mt-16 flex justify-center transition-all duration-1000 delay-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="group relative max-w-3xl text-center">
            <div className="absolute inset-0 rounded-full bg-[#00FF9D]/5 blur-3xl" />

            <p className="relative text-xl font-medium leading-8 text-gray-300 sm:text-2xl">
              “I do not just write code.
              <span className="text-[#00FF9D]">
                {" "}
                I create experiences
              </span>{" "}
              that people enjoy using.”
            </p>

            <div className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500">
              <span className="h-px w-8 bg-[#00FF9D]/50" />
              Nahid Hasan
              <ArrowUpRight
                size={14}
                className="text-[#00FF9D] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   STAT COMPONENT
========================================================= */

function Stat({ number, label }) {
  return (
    <div className="text-center">
      <p className="text-xl font-bold text-[#00FF9D] sm:text-2xl">
        {number}
      </p>

      <p className="mt-1 text-xs text-gray-500 sm:text-sm">{label}</p>
    </div>
  );
}