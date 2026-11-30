import React, { useState } from "react";
import { PROJECTS } from "../data/portfolioData";

export default function Projects() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="projects" className="max-w-6xl mx-auto py-16 md:py-20 px-6">
      <div className="mb-10">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-bold uppercase tracking-widest mb-2.5">
          ✦ Featured Showcase
        </span>
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 tracking-tight">
          ผลงานและระบบที่พัฒนา (Selected Projects)
        </h2>
      </div>

      <div className="space-y-12">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group/card bg-white/95 backdrop-blur-sm rounded-3xl border border-gray-200/90 shadow-[0_14px_38px_rgba(17,24,39,0.06)] hover:shadow-[0_24px_52px_rgba(153,27,27,0.12)] hover:border-red-300 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            {/* Header Bar */}
            <div className="bg-gradient-to-r from-[#160303] via-[#2e0808] to-[#450d0d] text-white p-6 md:px-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 border border-white/25 shadow-lg shadow-red-600/30 flex items-center justify-center font-bold text-lg shrink-0">
                  {project.rank}
                </span>
                <div>
                  {project.badge && (
                    <span className="text-xs text-red-300 font-medium block mb-0.5">
                      {project.badge}
                    </span>
                  )}
                  <h3 className="text-lg md:text-xl font-bold leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1.5 rounded-full bg-white/10 text-red-200 border border-red-300/20 group-hover/card:bg-red-600/25 group-hover/card:text-white transition"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8 space-y-6">
              {project.whyHighlight && (
                <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-xl">
                  <p className="text-xs font-bold text-red-600 uppercase mb-1">
                    ★ จุดเด่นและความเชื่อมโยงกับตำแหน่งงาน
                  </p>
                  <p className="text-sm text-gray-800 font-medium">
                    {project.whyHighlight}
                  </p>
                </div>
              )}

              {project.saPoints && project.saPoints.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-3">
                    มุมมอง System Analyst & Developer:
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
                    {project.saPoints.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Image Gallery */}
              <div
                className={
                  project.layout === "mobile"
                    ? "grid grid-cols-2 md:grid-cols-4 gap-5"
                    : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"
                }
              >
                {project.images.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    className="group cursor-pointer rounded-2xl overflow-hidden border border-gray-200 hover:border-red-400 bg-[#120303] flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_center,#260707_0%,#0d0202_100%)]">
                      <img
                        src={img.src}
                        alt={img.caption}
                        className={
                          project.layout === "mobile"
                            ? "h-64 w-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                            : "h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        }
                      />
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-medium border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
                        คลิกขยาย ⤢
                      </span>
                    </div>
                    <div className="p-3.5 bg-white text-xs md:text-[13px] font-semibold text-gray-800 border-t border-gray-100">
                      {img.caption}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="bg-[#180606] text-white px-5 py-3.5 flex justify-between items-center">
              <span className="font-bold text-sm">{selectedImage.caption}</span>
              <button
                onClick={() => setSelectedImage(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-red-600 flex items-center justify-center transition"
              >
                ✕
              </button>
            </div>
            <img
              src={selectedImage.src}
              alt={selectedImage.caption}
              className="w-full max-h-[75vh] object-contain bg-[#0b0202]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
