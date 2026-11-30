import React, { useState } from "react";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [spot, setSpot] = useState({ x: 50, y: 35 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_26%,#691414_0%,#2b0707_48%,#110202_100%)] text-white py-20 md:py-24 px-6 border-b border-white/10"
    >
      {/* 1. แสงสีแดงลอยตัวด้านหลัง + ตาราง Grid แบบมีมิติ */}
      <div className="pointer-events-none absolute -top-24 left-[12%] w-80 h-80 rounded-full bg-red-600/25 blur-[75px] animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-24 right-[10%] w-72 h-72 rounded-full bg-rose-500/20 blur-[75px] animate-float-slow" />

      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, #000 35%, transparent 100%)"
        }}
      />

      {/* 2. แสง Spotlight วิ่งตามเมาส์ */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(550px circle at ${spot.x}% ${spot.y}%, rgba(239, 68, 68, 0.18), transparent 65%)`
        }}
      />

      {/* ลายน้ำคำว่า PORTFOLIO จางๆ ด้านหลัง */}
      <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center">
        <span className="text-[4.2rem] md:text-[9.5rem] font-extrabold tracking-[0.14em] text-white/[0.035]">
          PORTFOLIO
        </span>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* ป้ายตำแหน่งพร้อมไฟกระพริบ */}
        <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-red-600/20 border border-red-300/35 text-red-200 text-xs font-semibold uppercase tracking-[0.14em] mb-6 backdrop-blur-md shadow-lg">
          <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse" />
          System Analyst
        </span>

        {/* รูปโปรไฟล์พร้อมวงแหวนหมุนรอบเบาๆ */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-2.5 rounded-full border border-dashed border-red-300/35 animate-spin-slow pointer-events-none" />
          <div className="w-40 h-40 md:w-44 md:h-44 rounded-full p-1.5 bg-gradient-to-tr from-white via-red-500 to-red-900 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_40px_rgba(220,38,38,0.45)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="w-full h-full rounded-full object-cover bg-[#2d0a0a]"
            />
          </div>
        </div>

        {/* ชื่อ-นามสกุล */}
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3 bg-gradient-to-b from-white via-white to-red-200 bg-clip-text text-transparent drop-shadow">
          {PROFILE.name}
        </h1>

        {PROFILE.headline && (
          <h2 className="text-xl md:text-2xl font-semibold text-red-300 mb-3">
            {PROFILE.headline}
          </h2>
        )}

        {PROFILE.subheadline && (
          <p className="max-w-2xl text-white/80 text-base md:text-lg leading-relaxed mb-8">
            {PROFILE.subheadline}
          </p>
        )}

        {/* ปุ่ม Call to Action ทั้ง 3 ปุ่ม พร้อม SVG Logo คมชัด */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          {/* 1. ปุ่มดูผลงาน */}
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white font-semibold border border-white/20 shadow-[0_10px_28px_rgba(220,38,38,0.45)] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(220,38,38,0.65)] transition-all duration-200"
          >
            <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </span>
            <span>ดูผลงาน</span>
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>

          {/* 2. ปุ่มดาวน์โหลด Resume (PDF) */}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/25 hover:border-white/45 backdrop-blur-md shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <span className="w-7 h-7 rounded-lg bg-red-500/25 border border-red-300/30 text-red-200 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M12 18v-6" />
                <path d="m9 15 3 3 3-3" />
              </svg>
            </span>
            <span>ดาวน์โหลด Resume (PDF)</span>
          </a>

          {/* 3. ปุ่ม GitHub พร้อม Official GitHub Logo */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#0d0202] hover:bg-[#1c0606] text-white font-semibold border border-white/25 hover:border-white shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                />
              </svg>
            </span>
            <span>GitHub</span>
            <svg className="w-4 h-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
