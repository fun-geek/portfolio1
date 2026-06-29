"use client";

import { motion } from "framer-motion";
import { fadeUp, viewport } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  delay?: number;
}

export function SectionHeader({
  eyebrow,
  title,
  titleHighlight,
  subtitle,
  align = "left",
  className,
  delay = 0,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ delay }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#6C63FF]">
            <span className="inline-block w-8 h-px bg-[#6C63FF]" />
            {eyebrow}
            <span className="inline-block w-8 h-px bg-[#6C63FF]" />
          </span>
        </motion.div>
      )}

      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ delay: delay + 0.1 }}
        className="font-heading font-black tracking-tighter text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05]"
      >
        {title}{" "}
        {titleHighlight && (
          <span className="gradient-text-static">{titleHighlight}</span>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ delay: delay + 0.2 }}
          className={cn(
            "mt-5 text-lg text-muted-foreground leading-relaxed",
            align === "center" ? "max-w-2xl" : "max-w-xl"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
