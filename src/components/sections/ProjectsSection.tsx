"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, fadeLeft, stagger, scaleIn, viewport } from "@/lib/animations";
import { projects } from "@/lib/data";
import { ExternalLink, Github, ArrowUpRight, ChevronRight } from "lucide-react";

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(0);

  const project = projects[activeProject];

  return (
    <section id="projects" className="relative py-32 md:py-44 bg-[#080B16] overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewport}>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#6C63FF] mb-4">
              <span className="inline-block w-8 h-px bg-[#6C63FF]" />
              Featured Work
            </span>
            <h2 className="font-heading font-black text-5xl md:text-6xl lg:text-7xl tracking-tight text-white leading-[1.05]">
              Products I&apos;ve
              <br />
              <span className="gradient-text-static">Shipped.</span>
            </h2>
          </motion.div>
          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}
            className="max-w-xs text-white/40 text-sm leading-relaxed"
          >
            Every project is engineered for production — not just a demo. Built to scale, designed to impress.
          </motion.p>
        </div>

        {/* Project selector tabs */}
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}
          className="flex flex-wrap gap-3 mb-12"
        >
          {projects.map((p, i) => (
            <motion.button
              key={p.id}
              variants={fadeUp}
              onClick={() => setActiveProject(i)}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeProject === i
                  ? "text-white border"
                  : "text-white/40 border border-white/[0.06] hover:text-white/70 hover:border-white/10"
              }`}
              style={
                activeProject === i
                  ? {
                      background: `${p.color}15`,
                      borderColor: `${p.color}40`,
                      color: "white",
                    }
                  : {}
              }
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: activeProject === i ? p.color : "rgba(255,255,255,0.2)" }}
              />
              {p.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Active project display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
          >
            {/* Left: Visual */}
            <div className="relative">
              <div
                className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.08]"
                style={{ background: `${project.color}12` }}
              >
                {/* Abstract project visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Neural-inspired abstract visual */}
                  <svg
                    viewBox="0 0 400 300"
                    className="w-full h-full opacity-40"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id={`grad-${project.id}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor={project.color} stopOpacity="0.4" />
                        <stop offset="100%" stopColor={project.accentColor} stopOpacity="0.05" />
                      </radialGradient>
                    </defs>
                    <ellipse cx="200" cy="150" rx="180" ry="130" fill={`url(#grad-${project.id})`} />
                    {/* Circuit-like lines */}
                    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                      const x1 = 200 + 60 * Math.cos((angle * Math.PI) / 180);
                      const y1 = 150 + 50 * Math.sin((angle * Math.PI) / 180);
                      const x2 = 200 + 140 * Math.cos((angle * Math.PI) / 180);
                      const y2 = 150 + 110 * Math.sin((angle * Math.PI) / 180);
                      return (
                        <g key={i}>
                          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={project.color} strokeWidth="0.5" strokeOpacity="0.4" />
                          <circle cx={x2} cy={y2} r="3" fill={project.accentColor} fillOpacity="0.5" />
                          <circle cx={x1} cy={y1} r="5" fill={project.color} fillOpacity="0.6" />
                        </g>
                      );
                    })}
                    <circle cx="200" cy="150" r="30" fill={project.color} fillOpacity="0.2" stroke={project.color} strokeWidth="1" strokeOpacity="0.4" />
                    <circle cx="200" cy="150" r="15" fill={project.color} fillOpacity="0.3" />
                  </svg>
                </div>

                {/* Project name overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono font-medium text-white/80"
                        style={{ background: `${project.color}25`, border: `1px solid ${project.color}30` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-white/20 font-mono text-xs">
                    {project.role} · {project.duration}
                  </div>
                </div>

                {/* Shimmer overlay on hover */}
                <div className="absolute inset-0 shimmer opacity-0 hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Impact badge */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -bottom-4 -right-4 glass rounded-2xl border border-white/[0.08] p-4"
              >
                <div className="text-xs font-mono text-white/30 uppercase tracking-widest mb-1">Impact</div>
                <div className="text-sm font-bold text-white">{project.impact}</div>
              </motion.div>
            </div>

            {/* Right: Details */}
            <div className="flex flex-col justify-center">
              <h3 className="font-heading font-black text-4xl md:text-5xl text-white tracking-tight mb-2">
                {project.title}
              </h3>
              <p className="text-sm font-mono text-white/30 mb-5">{project.subtitle}</p>
              <p className="text-white/60 leading-relaxed mb-8 text-base">{project.longDescription}</p>

              {/* Challenge / Architecture / Results */}
              <div className="space-y-4 mb-8">
                {[
                  { label: "Challenge", value: project.challenge, color: "#EF4444" },
                  { label: "Architecture", value: project.architecture, color: "#6C63FF" },
                  { label: "Results", value: project.results, color: "#10B981" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="flex gap-4">
                    <div
                      className="w-1 rounded-full flex-shrink-0 mt-1"
                      style={{ background: color, minHeight: "1.5em" }}
                    />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color }}>
                        {label}
                      </div>
                      <p className="text-sm text-white/50 leading-relaxed">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex gap-3">
                {project.demo && (
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all"
                    style={{ background: `linear-gradient(135deg, ${project.color}, ${project.accentColor})` }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </motion.a>
                )}
                {project.github && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white/70 hover:text-white glass border border-white/[0.08] hover:border-white/[0.15] transition-all"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Project number nav */}
        <div className="flex justify-center gap-2 mt-12">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveProject(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeProject === i ? "w-8 bg-[#6C63FF]" : "w-4 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Project ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
