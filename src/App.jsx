import React from "react";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import SkillsMarquee from "./components/SkillsMarquee";

export default function App() {
  return (
    <div className="min-h-screen bg-portfolio-mesh text-gray-900">
      <Hero />
      <Projects />
      <SkillsMarquee />
    </div>
  );
}
