"use client";

import { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  Award,
  BookOpen,
} from "lucide-react";

export default function Education() {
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
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080B12] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#00FF9D]/5 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/5 blur-[150px]" />

      <div className="mx-auto max-w-7xl">
        {/* =====================================================
            SECTION HEADER
        ====================================================== */}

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
              Education
            </span>
          </div>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            My academic{" "}
            <span className="text-[#00FF9D]">journey.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            My educational background and the foundation that helped me begin
            my journey into technology.
          </p>
        </div>

        {/* =====================================================
            EDUCATION TIMELINE
        ====================================================== */}

        <div className="relative mx-auto max-w-4xl">
          {/* Timeline Line */}
          <div
            className={`absolute left-[21px] top-0 hidden h-full w-px bg-gradient-to-b from-[#00FF9D]/60 via-[#00FF9D]/20 to-transparent sm:block transition-all duration-[1500ms] ${
              visible ? "scale-y-100" : "scale-y-0"
            }`}
            style={{
              transformOrigin: "top",
            }}
          />

          {/* Education Card */}
          <div
            className={`relative transition-all duration-1000 ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-0 top-8 hidden h-[43px] w-[43px] items-center justify-center rounded-full border border-[#00FF9D]/30 bg-[#080B12] shadow-[0_0_25px_rgba(0,255,157,0.12)] sm:flex">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00FF9D]/10">
                <GraduationCap
                  size={16}
                  className="text-[#00FF9D]"
                />
              </div>
            </div>

            {/* Card */}
            <div className="ml-0 rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-500 hover:border-[#00FF9D]/30 hover:bg-[#00FF9D]/[0.02] sm:ml-[70px] sm:p-8">
              {/* Top Glow */}
              <div className="absolute left-[70px] right-0 top-0 h-px bg-gradient-to-r from-[#00FF9D]/50 via-[#00FF9D]/10 to-transparent opacity-0 transition-opacity duration-500 hover:opacity-100" />

              {/* Header */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  {/* Mobile Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00FF9D]/15 bg-[#00FF9D]/5 text-[#00FF9D] sm:hidden">
                    <GraduationCap size={23} />
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FF9D]">
                      Higher Secondary Certificate
                    </span>

                    <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                      HSC
                    </h3>
                  </div>
                </div>

                {/* Status */}
                <div className="flex w-fit items-center gap-2 rounded-full border border-[#00FF9D]/15 bg-[#00FF9D]/5 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]" />

                  <span className="text-xs font-medium text-[#B7FFD9]">
                    Completed
                  </span>
                </div>
              </div>

              {/* College */}
              <div className="mt-7">
                <h4 className="text-xl font-semibold text-gray-100">
                  Baneshwar Government College
                </h4>

                <div className="mt-3 flex flex-col gap-2 text-sm text-gray-500 sm:flex-row sm:gap-5">
                  <span className="flex items-center gap-2">
                    <MapPin size={15} className="text-[#00FF9D]" />
                    Rajshahi, Bangladesh
                  </span>

                  <span className="flex items-center gap-2">
                    <BookOpen size={15} className="text-[#00FF9D]" />
                    Higher Secondary Education
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-6 max-w-3xl text-sm leading-7 text-gray-400 sm:text-base">
                I completed my Higher Secondary Certificate (HSC) from
                Baneshwar Government College. This stage of my education
                helped me build a strong academic foundation while developing
                my interest in technology and programming.
              </p>

              {/* Info Grid */}
              <div className="mt-8 grid gap-3 border-t border-white/10 pt-7 sm:grid-cols-2">
                <InfoItem
                  icon={<CalendarDays size={17} />}
                  label="Qualification"
                  value="HSC"
                />

                <InfoItem
                  icon={<Award size={17} />}
                  label="Status"
                  value="Completed"
                />
              </div>
            </div>
          </div>

          {/* Future Education */}
          <div
            className={`relative mt-8 transition-all duration-1000 delay-300 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] p-5 text-center">
              <p className="text-sm text-gray-500">
                <span className="text-[#00FF9D]">Currently</span> continuing
                to learn, grow and build my career in technology.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   INFO ITEM
========================================================= */

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <div className="text-[#00FF9D]">{icon}</div>

      <div>
        <p className="text-[11px] uppercase tracking-wider text-gray-600">
          {label}
        </p>

        <p className="mt-0.5 text-sm font-medium text-gray-300">
          {value}
        </p>
      </div>
    </div>
  );
}