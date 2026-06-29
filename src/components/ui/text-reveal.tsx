"use client";

import { motion } from "framer-motion";
import { stagger, textReveal, viewport } from "@/lib/animations";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  splitBy?: "words" | "chars";
}

export function TextReveal({
  text,
  className = "",
  delay = 0,
  as: Tag = "span",
  splitBy = "words",
}: TextRevealProps) {
  const items = splitBy === "words" ? text.split(" ") : text.split("");

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="inline-flex flex-wrap gap-x-[0.3em]"
        style={{ transitionDelay: `${delay}s` }}
      >
        {items.map((item, i) => (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span
              variants={textReveal}
              className="inline-block"
              transition={{ delay: delay + i * (splitBy === "words" ? 0.07 : 0.03) }}
            >
              {item}
              {splitBy === "words" && i < items.length - 1 ? "" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

// Simpler line-by-line reveal
interface LineRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

export function LineReveal({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
}: LineRevealProps) {
  return (
    <div className={className}>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <motion.div
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={viewport}
            transition={{
              duration: 0.75,
              delay: delay + i * 0.12,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className={lineClassName}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
