"use client";

import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Server,
  Database,
  Wrench,
  GitBranch,
  Braces,
  Globe,
  Palette,
  Terminal,
  Layers3,
  Zap,
  CheckCircle2,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    subtitle: "Building modern interfaces",
    icon: Code2,
    skills: [
      { name: "HTML", level: 95, icon: Globe },
      { name: "CSS", level: 90, icon: Palette },
      { name: "JavaScript", level: 88, icon: Braces },
      { name: "React", level: 85, icon: Code2 },
      { name: "Next.js", level: 82, icon: Layers3 },
      { name: "Tailwind CSS", level: 90, icon: Palette },
    ],
  },
  {
    title: "Backend",
    subtitle: "Powering applications",
    icon: Server,
    skills: [
      { name: "Node.js", level: 78, icon: Server },
      { name: "Express.js", level: 78, icon: Terminal },
      { name: "MongoDB", level: 75, icon: Database },
      { name: "REST API", level: 82, icon: Globe },
    ],
  },
  {
    title: "Tools",
    subtitle: "Development workflow",
    icon: Wrench,
    skills: [
      { name: "Git", level: 85, icon: GitBranch },
      { name: "GitHub", level: 85, icon: GitBranch },
      { name: "VS Code", level: 92, icon: Code2 },
      { name: "NPM", level: 82, icon: Terminal },
    ],
  },
];

const technologies = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "REST API",
];

export default function Skills() {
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
        threshold: 0.12,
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

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080B12] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/4 top-20 h-72 w-72 rounded-full bg-[#00FF9D]/5 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 right-10 h-80 w-80 rounded-full bg-purple-600/5 blur-[140px]" />

      <div className="mx-auto max-w-7xl">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div
          className={`mx-auto mb-16 max-w-3xl text-center transition-all duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#00FF9D]" />

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#00FF9D]">
              My Skills
            </span>

            <span className="h-px w-10 bg-[#00FF9D]" />
          </div>

          <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Tools I use to{" "}
            <span className="text-[#00FF9D]">build.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            A collection of technologies and tools I use to turn ideas into
            fast, responsive and scalable digital experiences.
          </p>
        </div>

        {/* =====================================================
            SKILL CATEGORIES
        ====================================================== */}

        <div className="grid gap-6 lg:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;

            return (
              <div
                key={category.title}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-700 hover:-translate-y-2 hover:border-[#00FF9D]/25 hover:bg-[#00FF9D]/[0.02] sm:p-7 ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }`}
                style={{
                  transitionDelay: `${150 + categoryIndex * 150}ms`,
                }}
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-[#00FF9D]/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

                {/* Top Line */}
                <div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00FF9D]/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Category Header */}
                <div className="relative mb-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00FF9D]/15 bg-[#00FF9D]/5 text-[#00FF9D] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#00FF9D]/10 group-hover:shadow-[0_0_25px_rgba(0,255,157,0.12)]">
                    <CategoryIcon size={23} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {category.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Skills */}
                <div className="relative space-y-6">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon;

                    return (
                      <SkillItem
                        key={skill.name}
                        skill={skill}
                        Icon={SkillIcon}
                        visible={visible}
                        delay={
                          450 +
                          categoryIndex * 120 +
                          skillIndex * 80
                        }
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* =====================================================
            TECH STACK
        ====================================================== */}

        <div
          className={`mt-20 transition-all duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
          style={{
            transitionDelay: "700ms",
          }}
        >
          <div className="mb-8 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
              Tech Stack
            </span>

            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Technologies I{" "}
              <span className="text-[#00FF9D]">work with.</span>
            </h3>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((technology, index) => (
              <div
                key={technology}
                className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-sm text-gray-400 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/5 hover:text-[#00FF9D]"
                style={{
                  transitionDelay: `${index * 40}ms`,
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_8px_#00FF9D]" />

                {technology}
              </div>
            ))}
          </div>
        </div>

        {/* =====================================================
            BOTTOM FEATURE
        ====================================================== */}

        <div
          className={`mt-16 grid gap-4 sm:grid-cols-3 transition-all duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
          style={{
            transitionDelay: "900ms",
          }}
        >
          <Feature
            icon={<Zap size={18} />}
            title="Performance"
            text="Fast and optimized experiences."
          />

          <Feature
            icon={<Layers3 size={18} />}
            title="Scalable"
            text="Clean and maintainable architecture."
          />

          <Feature
            icon={<CheckCircle2 size={18} />}
            title="Responsive"
            text="Beautiful on every screen size."
          />
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SKILL ITEM
========================================================= */

function SkillItem({ skill, Icon, visible, delay }) {
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Icon
            size={15}
            className="text-gray-500 transition-colors duration-300 group-hover:text-[#00FF9D]"
          />

          <span className="text-sm font-medium text-gray-300">
            {skill.name}
          </span>
        </div>

        <span className="text-xs font-medium text-gray-500">
          {skill.level}%
        </span>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#00FF9D]/50 via-[#00FF9D] to-[#7CFFD1] shadow-[0_0_10px_rgba(0,255,157,0.25)] transition-all duration-[1400ms] ease-out"
          style={{
            width: visible ? `${skill.level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

/* =========================================================
   FEATURE
========================================================= */

function Feature({ icon, title, text }) {
  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#00FF9D]/20 hover:bg-[#00FF9D]/[0.03]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00FF9D]/5 text-[#00FF9D] transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white">{title}</h4>

        <p className="mt-1 text-xs text-gray-500">{text}</p>
      </div>
    </div>
  );
}