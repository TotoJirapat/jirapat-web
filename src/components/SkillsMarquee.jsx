import React from "react";
import { MARQUEE_SKILLS } from "../data/portfolioData";

export default function SkillsMarquee() {
  const doubled = MARQUEE_SKILLS ? [...MARQUEE_SKILLS, ...MARQUEE_SKILLS] : [];

  return (
    <section className="relative bg-[radial-gradient(circle_at_50%_0%,#2d0707_0%,#0f0202_70%)] text-white py-12 border-t border-white/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-6 flex items-center justify-between">
        <span className="text-xs md:text-sm uppercase tracking-[0.14em] text-red-300 font-bold">
          ✦ My Skills 
        </span>
      </div>

      <div className="relative flex overflow-x-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0f0202] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0f0202] to-transparent z-10" />

        <div className="flex gap-5 animate-marquee whitespace-nowrap py-2">
          {doubled.map((skill, idx) => (
            <div
              key={idx}
              title={skill.name}
              className="h-16 px-5 shrink-0 rounded-2xl bg-white/5 border border-white/15 flex items-center gap-3.5 hover:bg-red-600/25 hover:border-red-400/60 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(220,38,38,0.25)] transition-all duration-200"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-8 h-8 object-contain"
              />
              <span className="text-sm font-semibold text-white/90">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
