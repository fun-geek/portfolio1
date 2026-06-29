"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, fadeLeft, stagger, viewport } from "@/lib/animations";
import { experiences } from "@/lib/data";
import { Building2, Calendar, MapPin, ChevronDown } from "lucide-react";

const companyTypeColors: Record<string, string> = {
  Startup: "#6C63FF",
  "Product Company": "#00D4FF",
  Enterprise: "#F59E0B",
};

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(experiences[0]?.id ?? null);

  return (
    <section id="experience" className="relative py-32 md:py-44 bg-[#0D1117] overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#6C63FF] mb-4">
              <span className="inline-block w-8 h-px bg-[#6C63FF]" />
              Work History
            </span>
            <h2 className="font-heading font-black text-5xl md:text-6xl lg:text-7xl tracking-tight text-white leading-[1.05]">
              Where I&apos;ve
              <br />
              <span className="gradient-text-static">Built Things.</span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="max-w-xs text-white/40 text-sm leading-relaxed"
          >
            {experiences.length} roles across startups, product companies, and enterprise — always building.
          </motion.p>
        </div>

        {/* Experience List */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#6C63FF]/40 via-[#6C63FF]/20 to-transparent hidden md:block" />

          <div className="space-y-4">
            {experiences.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              const accentColor = companyTypeColors[exp.companyType] ?? "#6C63FF";

              return (
                <motion.div
                  key={exp.id}
                  variants={fadeUp}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-6 top-7 w-3 h-3 rounded-full border-2 hidden md:block -translate-x-1/2 z-10 transition-all duration-300"
                    style={{
                      borderColor: isExpanded ? accentColor : "rgba(255,255,255,0.15)",
                      background: isExpanded ? accentColor : "#0D1117",
                      boxShadow: isExpanded ? `0 0 12px ${accentColor}60` : "none",
                    }}
                  />

                  <div className="md:pl-16">
                    {/* Card */}
                    <motion.div
                      layout
                      className="rounded-2xl border overflow-hidden transition-all duration-300"
                      style={{
                        borderColor: isExpanded ? `${accentColor}30` : "rgba(255,255,255,0.06)",
                        background: isExpanded
                          ? `linear-gradient(135deg, ${accentColor}06 0%, rgba(13,17,23,0.95) 100%)`
                          : "rgba(13,17,23,0.6)",
                      }}
                    >
                      {/* Header - always visible */}
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                        className="w-full text-left p-6 md:p-8"
                        aria-expanded={isExpanded}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                              <span
                                className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium"
                                style={{
                                  background: `${accentColor}15`,
                                  color: accentColor,
                                  border: `1px solid ${accentColor}25`,
                                }}
                              >
                                {exp.companyType}
                              </span>
                              <span className="text-xs font-mono text-white/25">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                            </div>

                            <h3 className="font-heading font-black text-white text-xl md:text-2xl tracking-tight mb-1">
                              {exp.role}
                            </h3>

                            <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
                              <span className="flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5" />
                                {exp.company}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                {exp.duration}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5" />
                                {exp.location}
                              </span>
                            </div>
                          </div>

                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                            className="text-white/30 flex-shrink-0 mt-1"
                          >
                            <ChevronDown className="w-5 h-5" />
                          </motion.div>
                        </div>
                      </button>

                      {/* Expanded content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: "easeInOut" }}
                          >
                            <div className="px-6 md:px-8 pb-8 pt-0 border-t border-white/[0.04]">
                              <p className="text-white/50 leading-relaxed mt-6 mb-6 text-base">
                                {exp.description}
                              </p>

                              {/* Highlights */}
                              <div className="space-y-2.5 mb-6">
                                {exp.highlights.map((h, i) => (
                                  <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.07 }}
                                    className="flex items-start gap-3"
                                  >
                                    <div
                                      className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                      style={{ background: accentColor }}
                                    />
                                    <span className="text-sm text-white/60 leading-relaxed">{h}</span>
                                  </motion.div>
                                ))}
                              </div>

                              {/* Tech stack */}
                              <div className="flex flex-wrap gap-2">
                                {exp.tech.map((tech) => (
                                  <span key={tech} className="tech-tag">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
