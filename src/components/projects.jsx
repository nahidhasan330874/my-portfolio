 

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
 

  {
    id: "keenkeeper",
    title: "KeenKeeper",
    category: "Friend Management",
    description:
      "A personal friendkeeping application designed to help users remember important people, track communication and manage relationships.",
    image: "/keenkeeper.png",
    technologies: ["Next.js", "React", "Tailwind CSS", "JSON"],
    liveUrl: "https://keen-keeper-app-murex.vercel.app/",
    githubUrl: "https://github.com/nahidhasan330874/keen-keeper-app",
  },

  {
    id: "book-borrowing",
    title: "Book Borrowing",
    category: "Online Library",
    description:
      "An online book borrowing platform that helps users discover books, search by title, filter categories and explore book details.",
    image: "/book-borrowing.png",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    liveUrl: "https://book-borrowing-platform-k266.vercel.app/",
    githubUrl:
      "https://github.com/nahidhasan330874/book-borrowing-platform",
  },
  
  {
  id: "sportnest",
  title: "SportNest",
  category: "Sports Facility Booking",
  description:
    "A modern sports facility booking platform where users can explore facilities, make bookings and manage their reservations.",
  image: "/sportnest.png",
  technologies: ["Next.js", "Express.js", "MongoDB", "HeroUI"],
  liveUrl: null,
  githubUrl: null,
},

];

export default function Projects() {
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
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080B12] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/4 h-80 w-80 rounded-full bg-[#00FF9D]/5 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/5 blur-[150px]" />

      <div className="mx-auto max-w-7xl">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div
          className={`mb-16 flex flex-col justify-between gap-6 transition-all duration-1000 lg:flex-row lg:items-end ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#00FF9D]" />

              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#00FF9D]">
                My Projects
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Things I&apos;ve{" "}
              <span className="text-[#00FF9D]">built.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
            A selection of projects where I turned ideas into functional,
            responsive and user-friendly digital experiences.
          </p>
        </div>

        {/* =====================================================
            PROJECT GRID
        ====================================================== */}

        <div className="grid gap-7 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              visible={visible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PROJECT CARD
========================================================= */

function ProjectCard({ project, index, visible }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] backdrop-blur-xl transition-all duration-700 hover:-translate-y-3 hover:border-[#00FF9D]/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.35)] ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-14 opacity-0"
      }`}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      {/* =====================================================
          PROJECT IMAGE
      ====================================================== */}

      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/10 to-transparent opacity-80" />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-[#00FF9D]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Category */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]" />

          <span className="text-xs font-medium text-gray-200">
            {project.category}
          </span>
        </div>

        {/* Project Number */}
        <span className="absolute bottom-4 right-5 text-5xl font-black text-white/10 transition-colors duration-500 group-hover:text-[#00FF9D]/20">
          0{index + 1}
        </span>
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="p-6">
        {/* Title */}
        <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-[#00FF9D]">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-gray-400 transition-colors duration-300 group-hover:border-[#00FF9D]/15"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* =====================================================
            BUTTONS
        ====================================================== */}

        <div className="mt-7 flex items-center gap-3">
          {/* View Details */}
          <Link
            href={`/projects/${project.id}`}
            className="group/button flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#00FF9D] px-4 py-3 text-sm font-bold text-black transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,157,0.2)]"
          >
            View Details

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
            />
          </Link>

          {/* =================================================
              LIVE WEBSITE
          ================================================= */}

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/5 hover:text-[#00FF9D]"
            aria-label={`View ${project.title} live website`}
          >
            <ExternalLink size={17} />
          </a>

          {/* =================================================
              GITHUB
          ================================================= */}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/5 hover:text-[#00FF9D]"
            aria-label={`View ${project.title} GitHub repository`}
          >
            <FaGithub size={17} />
          </a>
        </div>
      </div>
    </article>
  );
}