//  import Navbar from "@/components/Navbar";

// export default function Home() {
//   return (
//     <>
//       <Navbar />

//       <main>
//         <section id="home" className="min-h-screen">
//           {/* Hero */}
//         </section>

//         <section id="about" className="min-h-screen">
//           {/* About */}
//         </section>

//         <section id="skills" className="min-h-screen">
//           {/* Skills */}
//         </section>

//         <section id="education" className="min-h-screen">
//           {/* Education */}
//         </section>

//         <section id="projects" className="min-h-screen">
//           {/* Projects */}
//         </section>

//         <section id="contact" className="min-h-screen">
//           {/* Contact */}
//         </section>
//       </main>
//     </>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
 ;
import Navbar from "@/components/Navbar";
import { ArrowRight, Code2, Download, FaceAngryIcon, GitBranchPlusIcon, LucidePaintBucket, Sparkles,ArrowDown } from "lucide-react";
import About from "@/components/About";
import Skills from "@/components/Skills";
 
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import Footer from "@/components/Footer";
 

const roles = [
  "Frontend Developer",
  "React Developer",
  "Next.js Developer",
  "Full Stack Developer",
  
];

const particles = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 61) % 100}%`,
  delay: `${(i % 8) * 0.5}s`,
  duration: `${4 + (i % 6)}s`,
  size: `${2 + (i % 3)}px`,
}));

export default function Home() {
  
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  // Typing animation
  useEffect(() => {
    const currentRole = roles[roleIndex];

    const typingSpeed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));

        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setDisplayText(currentRole.slice(0, displayText.length - 1));

        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  // Mouse spotlight
  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;

      setMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <Navbar />
     

      <main className="relative min-h-screen overflow-hidden bg-[#080B12] text-white">
        {/* =====================================================
            ANIMATED BACKGROUND
        ====================================================== */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Mouse-follow spotlight */}
          <div
            className="mouse-glow absolute h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: `${mouse.x}%`,
              top: `${mouse.y}%`,
            }}
          />

          {/* Main glowing orbs */}
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-orb orb-three" />

          {/* Cyber grid */}
          <div className="cyber-grid absolute inset-0" />

          {/* Vertical light beam */}
          <div className="light-beam" />

          {/* Particles */}
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="particle"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
              }}
            />
          ))}
        </div>

        {/* Top gradient */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#080B12] to-transparent" />

        {/* =====================================================
            HERO CONTENT
        ====================================================== */}

        <section
          id="home"
          className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 lg:px-12"
        >
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
            {/* LEFT SIDE */}
            <div className="hero-content max-w-3xl">
              {/* Available badge */}
              <div className="hero-item mb-7 inline-flex items-center gap-2 rounded-full border border-[#00FF9D]/20 bg-[#00FF9D]/5 px-4 py-2 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FF9D] opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00FF9D]" />
                </span>

                <span className="text-xs font-medium tracking-wide text-[#B7FFD9] sm:text-sm">
                  Available for new opportunities
                </span>

                <Sparkles size={14} className="text-[#00FF9D]" />
              </div>

              {/* Greeting */}
              <p className="hero-item mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gray-400 sm:text-base">
                Hello, I&apos;m
              </p>

              {/* Name */}
              <h1 className="hero-item text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                <span className="text-white">Nahid</span>
                <br />
                <span className="gradient-text">Hasan</span>
                <span className="text-[#00FF9D]">.</span>
              </h1>

              {/* Designation */}
              <div className="hero-item mt-7 flex min-h-[42px] items-center text-xl font-semibold sm:text-2xl md:text-3xl">
                <span className="mr-2 text-gray-400">&lt;</span>

                <span className="text-[#00FF9D]">{displayText}</span>

                <span className="typing-cursor ml-1 h-7 w-[2px] bg-[#00FF9D] sm:h-8" />

                <span className="ml-2 text-gray-400">/&gt;</span>
              </div>

              {/* Description */}
              <p className="hero-item mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">
                I build modern, responsive and user-focused web experiences
                using React, Next.js and modern web technologies. I enjoy
                turning complex ideas into clean and meaningful digital
                products.
              </p>

              {/* Buttons */}
              <div className="hero-item mt-9 flex flex-col gap-4 sm:flex-row">
                {/* Projects */}
                <Link
                  href="#projects"
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#00FF9D] px-7 py-3.5 font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,255,157,0.3)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-0" />

                  <span className="relative">View My Projects</span>

                  <ArrowRight
                    size={18}
                    className="relative transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                {/* Resume */}
                <a
                  href="/resume.pdf"
                  download
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00FF9D]/50 hover:bg-[#00FF9D]/10 hover:text-[#00FF9D]"
                >
                  <Download
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  Download Resume
                </a>
              </div>

              {/* Social Links */}
              <div className="hero-item mt-10 flex items-center gap-3">
                <span className="mr-2 text-xs uppercase tracking-[0.2em] text-gray-500">
                  Connect
                </span>

                <SocialLink
                  href="https://github.com/"
                  label="GitHub"
                  icon={<GitBranchPlusIcon size={18} />}
                />

                <SocialLink
                  href="https://linkedin.com/"
                  label="LinkedIn"
                  icon={<LucidePaintBucket size={18} />}
                />

                <SocialLink
                  href="https://facebook.com/"
                  label="Facebook"
                  icon={<FaceAngryIcon size={18} />}
                />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative mx-auto flex w-full max-w-[460px] justify-center lg:justify-end">
              {/* Rotating rings */}
              <div className="profile-ring ring-one" />
              <div className="profile-ring ring-two" />
              <div className="profile-ring ring-three" />

              {/* Decorative dots */}
              <div className="absolute -right-2 top-12 h-3 w-3 rounded-full bg-[#00FF9D] shadow-[0_0_20px_#00FF9D] sm:right-5" />

              <div className="absolute -bottom-3 left-6 h-2.5 w-2.5 rounded-full bg-purple-500 shadow-[0_0_20px_#8B5CF6] sm:left-12" />

              {/* Profile Card */}
              <div className="profile-card relative aspect-square w-[280px] sm:w-[360px] lg:w-[390px]">
                {/* Glow */}
                <div className="absolute -inset-5 rounded-[45px] bg-[#00FF9D]/10 blur-3xl" />

                {/* Outer border */}
                <div className="absolute inset-0 rounded-[40px] border border-[#00FF9D]/20 bg-white/[0.03] p-3 shadow-[0_0_80px_rgba(0,255,157,0.08)] backdrop-blur-xl">
                  <div className="relative h-full w-full overflow-hidden rounded-[30px] border border-white/10 bg-[#0D121C]">
                    {/* Image */}
                    {/* <img
                      src="/profile.jpg"
                      alt="Nahid Hasan"
                      className="h-full w-full object-cover object-center grayscale-[15%] transition-all duration-700 hover:scale-105 hover:grayscale-0"
                    /> */}

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent" />

                    {/* Corner glow */}
                    <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-[#00FF9D]/20 blur-3xl" />

                    {/* Floating code badge */}
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 backdrop-blur-md">
                      <Code2 size={15} className="text-[#00FF9D]" />
                      <span className="text-xs font-medium text-gray-200">
                        Developer
                      </span>
                    </div>

                    {/* Bottom badge */}
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-xl">
                      <div>
                        <p className="text-xs text-gray-400">Currently</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">
                          Building the Web
                        </p>
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00FF9D]/10">
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#00FF9D] shadow-[0_0_12px_#00FF9D]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Tech Card */}
              <div className="floating-tech absolute -left-1 bottom-10 hidden rounded-2xl border border-white/10 bg-[#101722]/80 p-4 shadow-2xl backdrop-blur-xl sm:block lg:-left-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00FF9D]/10 text-[#00FF9D]">
                    <Code2 size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Specialized in</p>
                    <p className="text-sm font-semibold text-white">
                      React & Next.js
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Experience Card */}
              <div className="floating-tech absolute -right-1 top-10 hidden rounded-2xl border border-white/10 bg-[#101722]/80 p-4 shadow-2xl backdrop-blur-xl sm:block lg:-right-8">
                <p className="text-xs text-gray-500">Focus</p>
                <p className="mt-1 text-sm font-semibold text-[#00FF9D]">
                  Clean UI + UX
                </p>
              </div>
            </div>
          </div>
        </section>

         
        
    
         <About />
         <Skills />
         
         <Projects />
         <Contact />  
         <Footer />
        
      </main>
    </>
    
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-400 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00FF9D]/40 hover:bg-[#00FF9D]/10 hover:text-[#00FF9D] hover:shadow-[0_0_20px_rgba(0,255,157,0.12)]"
    >
      {icon}
    </a>
  );
}

 