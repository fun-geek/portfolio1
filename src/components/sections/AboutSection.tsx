"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight, stagger, viewport } from "@/lib/animations";
import { personalInfo, achievements } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/counter";
import { Code2, Brain, Layers, Zap } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    title: "AI-First Thinking",
    description: "Every product decision starts with: can intelligence make this better?",
    color: "#6C63FF",
  },
  {
    icon: Code2,
    title: "Full-Stack Ownership",
    description: "From database schema to pixel-perfect UI — I own the entire stack.",
    color: "#00D4FF",
  },
  {
    icon: Layers,
    title: "Systems Mindset",
    description: "Building for scale from day one. Architecture is never an afterthought.",
    color: "#10B981",
  },
  {
    icon: Zap,
    title: "Founder Drive",
    description: "Shipping fast, iterating faster. Product sense meets engineering depth.",
    color: "#F59E0B",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-32 md:py-44 bg-[#080B16] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-dot opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(108,99,255,0.05) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mb-16"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#6C63FF]">
            <span className="inline-block w-8 h-px bg-[#6C63FF]" />
            About Me
            <span className="inline-block w-8 h-px bg-[#6C63FF]" />
          </span>
        </motion.div>

        {/* Main content — two column */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-24">

          {/* Left: Heading */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <h2 className="font-heading font-black text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-white mb-8">
              Building at the
              <br />
              <span className="gradient-text-static">intersection</span>
              <br />
              of AI & Code.
            </h2>

            <div className="space-y-4 text-white/50 text-lg leading-relaxed">
              <p>
                I&apos;m <span className="text-white/90 font-medium">{personalInfo.name}</span> — an AI Engineer and Full Stack Developer who builds systems that think. I specialize in taking AI from research to production, crafting everything from LLM pipelines and deepfake detectors to scalable Java microservices.
              </p>
              <p>
                With a <span className="text-white/70">9.2 CGPA</span> in Computer Science and a founder&apos;s mindset, I don&apos;t just write code — I architect systems that scale and products people actually use.
              </p>
            </div>

            <motion.a
              href={personalInfo.resume}
              whileHover={{ x: 5 }}
              className="mt-8 inline-flex items-center gap-2 text-sm font-mono text-[#6C63FF] hover:text-[#00D4FF] transition-colors"
            >
              Download Resume →
            </motion.a>
          </motion.div>

          {/* Right: Philosophy pillars */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUp}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="p-6 rounded-2xl glass border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 cursor-default group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${pillar.color}18` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: pillar.color }} />
                  </div>
                  <h3 className="font-heading font-bold text-white text-base mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="circuit-divider mb-16" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid grid-cols-2 md:grid-cols-5 gap-8"
        >
          {achievements.map((item) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              className="text-center group"
            >
              <div className="text-4xl md:text-5xl font-heading font-black text-white mb-2 group-hover:gradient-text transition-all">
                <AnimatedCounter
                  value={parseFloat(item.value)}
                  suffix={item.suffix}
                  decimals={item.value.includes(".") ? 1 : 0}
                  duration={2.2}
                />
              </div>
              <div className="text-xs font-mono text-white/30 uppercase tracking-widest">
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
